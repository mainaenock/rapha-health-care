import { actions, assert, id, notice, ok, role, text, validEmail } from './http.js';

function contacts(db, user) {
  const appointmentCondition = user.role === 'patient'
    ? "r.name='doctor' AND a.patient_id=? AND a.doctor_id=u.id"
    : "r.name='patient' AND a.doctor_id=? AND a.patient_id=u.id";
  const access = user.role === 'admin'
    ? ''
    : `AND (r.name='admin' OR EXISTS (SELECT 1 FROM appointments a WHERE ${appointmentCondition}))`;
  return db.all(`SELECT u.id, u.full_name, r.name AS role,
    (SELECT COUNT(*) FROM messages WHERE sender_id=u.id AND recipient_id=? AND read_at IS NULL) AS unread_count
    FROM users u JOIN roles r ON r.id=u.role_id WHERE u.id<>? AND u.status='active' ${access} ORDER BY u.full_name`,
  user.id, user.id, ...(access ? [user.id] : []));
}

export function communications(router) {
  actions(router, '/messages', {
    'GET contacts': async (req, res) => ok(res, { contacts: await contacts(req.db, role(req)) }),
    'GET thread': async (req, res) => {
      const user = role(req);
      const contact = id(req.query.user_id);
      const { db } = req;
      assert(contact && (await contacts(db, user)).some((item) => item.id === contact),
        403, 'You cannot access this conversation.');
      await db.run('UPDATE messages SET read_at=CURRENT_TIMESTAMP WHERE sender_id=? AND recipient_id=? AND read_at IS NULL', contact, user.id);
      const messages = await db.all(`SELECT id, sender_id, recipient_id, message, sent_at, read_at FROM messages
        WHERE (sender_id=? AND recipient_id=?) OR (sender_id=? AND recipient_id=?)
        ORDER BY sent_at DESC, id DESC LIMIT 100`, user.id, contact, contact, user.id);
      ok(res, { messages: messages.reverse() });
    },
    'POST send': async (req, res) => {
      const user = role(req);
      const { db, body } = req;
      const recipientId = id(body.recipient_id);
      const message = text(body.message);
      assert(recipientId && message && [...message].length <= 4000, 422, 'Choose a contact and enter a message of up to 4,000 characters.');
      assert((await contacts(db, user)).some((item) => item.id === recipientId),
        403, 'You can only message administrators or users connected through an appointment.');
      await db.batch([
        ['INSERT INTO messages (sender_id, recipient_id, message) VALUES (?, ?, ?)', user.id, recipientId, message],
        notice(recipientId, 'New message', `${user.full_name} sent you a message.`, 'message'),
      ]);
      ok(res, { message: 'Message sent.' }, 201);
    },
  }, 'contacts');

  actions(router, '/notifications', {
    'GET list': async (req, res) => {
      const user = role(req);
      ok(res, { notifications: await req.db.all(`SELECT id, title, message, type, is_read, created_at
        FROM notifications WHERE user_id=? ORDER BY created_at DESC, id DESC LIMIT 50`, user.id) });
    },
    'POST read': async (req, res) => {
      const user = role(req);
      const notificationId = id(req.body.id);
      if (notificationId) {
        await req.db.run('UPDATE notifications SET is_read=1 WHERE user_id=? AND id=?', user.id, notificationId);
      } else {
        await req.db.run('UPDATE notifications SET is_read=1 WHERE user_id=?', user.id);
      }
      ok(res, { message: 'Notifications updated.' });
    },
  }, 'list');

  router.post('/contact', async (req, res) => {
    const { db, body, sendEmail } = req;
    const name = text(body.name);
    const email = text(body.email);
    const subject = text(body.subject);
    const message = text(body.message);
    assert(name && validEmail(email) && subject && message.length >= 10, 422, 'Please complete all required fields.');
    await db.run('INSERT INTO contact_messages (name, email, phone, subject, message) VALUES (?, ?, ?, ?, ?)',
      name, email, text(body.phone), subject, message);
    await sendEmail(email, name, 'We received your message', 'Thank you for contacting Rapha Healthcare Facility.');
    ok(res, { message: 'Your message has been received.' }, 201);
  });
}
