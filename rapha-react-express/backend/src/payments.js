import { randomBytes, timingSafeEqual } from 'node:crypto';
import { actions, assert, id, ok, role, text } from './http.js';

async function requestJson(url, options) {
  try {
    const response = await fetch(url, { ...options, signal: AbortSignal.timeout(12_000) });
    return { ok: response.ok, body: await response.json() };
  } catch {
    return { ok: false, body: null };
  }
}

function postJson(url, token, body) {
  return requestJson(url, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

function darajaUrl(settings) {
  return settings.DARAJA_ENVIRONMENT === 'production'
    ? 'https://api.safaricom.co.ke'
    : 'https://sandbox.safaricom.co.ke';
}

async function darajaRequest(settings, path, fields) {
  const { DARAJA_CONSUMER_KEY: key, DARAJA_CONSUMER_SECRET: secret, DARAJA_SHORTCODE: code, DARAJA_PASSKEY: passkey } = settings;
  assert(key && secret && code && passkey, 503, 'Daraja credentials are not configured.');
  const base = darajaUrl(settings);
  const auth = await requestJson(`${base}/oauth/v1/generate?grant_type=client_credentials`, {
    headers: { Authorization: `Basic ${Buffer.from(`${key}:${secret}`).toString('base64')}` },
  });
  assert(auth.ok && auth.body?.access_token, 502, 'Unable to authenticate with Daraja.');
  const timestamp = new Date(Date.now() + 3 * 60 * 60 * 1000).toISOString().slice(0, 19).replace(/\D/g, '');
  return postJson(`${base}/mpesa/stkpush${path}`, auth.body.access_token, {
    BusinessShortCode: code,
    Password: Buffer.from(code + passkey + timestamp).toString('base64'),
    Timestamp: timestamp,
    ...fields,
  });
}

async function payable(req) {
  const user = role(req, 'patient');
  const appointmentId = id(req.body.appointment_id);
  assert(appointmentId, 422, 'Select an appointment to pay.');
  const appointment = await req.db.first('SELECT service_fee, status FROM appointments WHERE id=? AND patient_id=?',
    appointmentId, user.id);
  assert(appointment, 404, 'Appointment not found.');
  assert(appointment.service_fee > 0, 422, 'This appointment has no payable service fee.');
  assert(!['rejected', 'cancelled'].includes(appointment.status), 409, 'This appointment is not payable in its current status.');
  assert(!await req.db.first("SELECT id FROM payments WHERE appointment_id=? AND status='paid'", appointmentId),
    409, 'This appointment has already been paid.');
  return { user, appointmentId, amount: Number(appointment.service_fee) };
}

async function startRecord(db, method, { user, appointmentId, amount }) {
  const reference = `RAPHA-${method === 'mpesa' ? 'MP' : 'PY'}-${randomBytes(8).toString('hex').toUpperCase()}`;
  const { changes } = await db.run(`INSERT INTO payments (user_id, appointment_id, method, amount, reference)
    SELECT ?, ?, ?, ?, ? WHERE EXISTS (SELECT 1 FROM appointments WHERE id=? AND status NOT IN ('rejected', 'cancelled'))
    AND NOT EXISTS (SELECT 1 FROM payments WHERE appointment_id=? AND status='paid')`,
  user.id, appointmentId, method, amount, reference, appointmentId, appointmentId);
  assert(changes === 1, 409, 'This appointment is no longer payable.');
  return reference;
}

function failRecord(db, reference, response) {
  return db.run(`UPDATE payments SET status='failed', gateway_response=?, updated_at=CURRENT_TIMESTAMP
    WHERE reference=? AND status='pending'`, JSON.stringify(response), reference);
}

async function markPaid(req, record, gatewayReference, response, method) {
  const [updated] = await req.db.batch([
    [`UPDATE payments SET status='paid', gateway_reference=?, gateway_response=?, paid_at=CURRENT_TIMESTAMP,
      updated_at=CURRENT_TIMESTAMP WHERE id=? AND status<>'paid'`, gatewayReference, JSON.stringify(response), record.id],
    [`INSERT INTO notifications (user_id, title, message, type)
      SELECT ?, 'Payment successful', ?, 'payment' WHERE changes()=1`,
    record.user_id, `Your ${method} payment of KES ${Number(record.amount).toFixed(2)} was verified.`],
  ]);
  if ((updated.meta ?? updated).changes === 1) {
    await req.sendEmail(record.email, record.full_name, `${method} payment successful`, 'Your payment was verified successfully.');
  }
}

const paymentAndUser = 'SELECT p.*, u.email, u.full_name FROM payments p JOIN users u ON u.id=p.user_id';

export function payments(router) {
  actions(router, '/paystack', {
    'POST initialize': async (req, res) => {
      const payment = await payable(req);
      const { db, settings } = req;
      assert(settings.PAYSTACK_SECRET_KEY, 503, 'Paystack credentials are not configured.');
      const fallback = `${settings.APP_ORIGIN || `${req.protocol}://${req.get('host')}`}/dashboards/patient.html`;
      const reference = await startRecord(db, 'paystack', payment);
      const { ok: received, body } = await postJson('https://api.paystack.co/transaction/initialize',
        settings.PAYSTACK_SECRET_KEY, {
          email: payment.user.email, amount: Math.round(payment.amount * 100), currency: 'KES', reference,
          callback_url: settings.PAYSTACK_CALLBACK_URL || fallback,
          metadata: { appointment_id: payment.appointmentId, facility: 'Rapha Healthcare Facility' },
        });
      if (!received || body?.status !== true || !body.data?.authorization_url) {
        await failRecord(db, reference, body);
        assert(false, 502, 'Paystack initialization failed. Check the test secret key.');
      }
      const checkout = new URL(body.data.authorization_url);
      assert(checkout.protocol === 'https:' && checkout.hostname === 'checkout.paystack.com', 502, 'Paystack returned an invalid checkout URL.');
      await db.run('UPDATE payments SET gateway_reference=?, gateway_response=?, updated_at=CURRENT_TIMESTAMP WHERE reference=?',
        body.data.reference || reference, JSON.stringify(body), reference);
      ok(res, { amount: payment.amount, authorization_url: checkout.href, reference });
    },
    'POST verify': async (req, res) => {
      const user = role(req, 'patient');
      const reference = text(req.body.reference);
      assert(reference, 422, 'Payment reference is required.');
      const record = await req.db.first(`${paymentAndUser} WHERE p.reference=? AND p.user_id=? AND p.method='paystack'`, reference, user.id);
      assert(record, 404, 'Payment not found.');
      const message = 'Paystack payment verified and marked as paid.';
      if (record.status === 'paid') return ok(res, { message });
      assert(req.settings.PAYSTACK_SECRET_KEY, 503, 'Paystack credentials are not configured.');
      const result = await requestJson(`https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`, {
        headers: { Authorization: `Bearer ${req.settings.PAYSTACK_SECRET_KEY}` },
      });
      const transaction = result.body?.data;
      assert(result.ok && result.body?.status === true && transaction, 502, 'Unable to verify the Paystack transaction.');
      assert(transaction.reference === reference && Number(transaction.amount) === Math.round(record.amount * 100)
        && transaction.currency === 'KES' && transaction.status === 'success', 402,
      'Transaction did not match the saved amount, reference, currency, or success status.');
      await markPaid(req, record, reference, transaction, 'Paystack');
      ok(res, { message });
    },
  }, 'initialize');

  router.post('/mpesa', async (req, res) => {
    const payment = await payable(req);
    const { amount, user } = payment;
    const { settings, db } = req;
    const phone = text(req.body.phone ?? user.phone).replace(/\D/g, '');
    assert(/^254[17]\d{8}$/.test(phone), 422, 'Enter a Safaricom M-Pesa number in 2547XXXXXXXX or 2541XXXXXXXX format.');
    assert(Number.isInteger(amount), 422, 'M-Pesa payments require a whole-number KES fee. Use Paystack for fractional amounts.');
    assert(settings.DARAJA_CALLBACK_URL && settings.DARAJA_CALLBACK_TOKEN, 503, 'Daraja callback settings are not configured.');
    const callback = new URL(settings.DARAJA_CALLBACK_URL);
    assert(callback.protocol === 'https:', 503, 'Daraja requires a public HTTPS callback URL.');
    callback.searchParams.set('token', settings.DARAJA_CALLBACK_TOKEN);
    const reference = await startRecord(db, 'mpesa', payment);
    let result;
    try {
      result = await darajaRequest(settings, '/v1/processrequest', {
        TransactionType: 'CustomerPayBillOnline', Amount: amount, PartyA: phone,
        PartyB: settings.DARAJA_SHORTCODE, PhoneNumber: phone, CallBackURL: callback.href,
        AccountReference: reference.slice(-12), TransactionDesc: 'Rapha Healthcare payment',
      });
    } catch (error) {
      await failRecord(db, reference, null);
      throw error;
    }
    const { body } = result;
    if (!result.ok || String(body?.ResponseCode) !== '0' || !body?.CheckoutRequestID) {
      await failRecord(db, reference, body);
      assert(false, 502, 'Daraja could not start the STK Push.');
    }
    await db.run('UPDATE payments SET gateway_reference=?, gateway_response=?, updated_at=CURRENT_TIMESTAMP WHERE reference=?',
      body.CheckoutRequestID, JSON.stringify(body), reference);
    ok(res, { message: `M-Pesa prompt requested for KES ${amount.toFixed(2)}. Enter your PIN to complete payment.`,
      amount, reference, checkout_request_id: body.CheckoutRequestID });
  });

  router.post('/mpesa_callback', async (req, res) => {
    const { db, settings } = req;
    const token = Buffer.from(text(req.query.token));
    const expected = Buffer.from(settings.DARAJA_CALLBACK_TOKEN || '');
    assert(expected.length && token.length === expected.length && timingSafeEqual(token, expected), 403, 'Invalid Daraja callback token.');
    const callback = req.body.Body?.stkCallback;
    const checkoutId = text(callback?.CheckoutRequestID);
    assert(checkoutId && callback.ResultCode != null, 400, 'Invalid Daraja callback.');
    const record = await db.first(`${paymentAndUser} WHERE p.method='mpesa' AND p.gateway_reference=?`, checkoutId);
    assert(record, 404, 'Payment reference not found.');
    if (record.status === 'pending') {
      if (String(callback.ResultCode) === '0') {
        const fields = callback.CallbackMetadata?.Item;
        const items = new Map((Array.isArray(fields) ? fields : []).map(({ Name, Value }) => [Name, Value]));
        assert(Number(items.get('Amount')) === Number(record.amount) && items.get('MpesaReceiptNumber'), 422, 'Daraja callback amount or receipt is invalid.');
        const checked = await darajaRequest(settings, 'query/v1/query', { CheckoutRequestID: checkoutId });
        assert(checked.ok && String(checked.body?.ResultCode) === '0'
          && (!checked.body.CheckoutRequestID || checked.body.CheckoutRequestID === checkoutId),
        502, 'Daraja has not verified this payment.');
        await markPaid(req, record, checkoutId, { receipt: items.get('MpesaReceiptNumber'), callback }, 'M-Pesa');
      } else {
        await failRecord(db, record.reference, callback);
      }
    }
    res.json({ ResultCode: 0, ResultDesc: 'Accepted' });
  });
}
