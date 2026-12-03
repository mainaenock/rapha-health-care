import { actions, assert, id, nonnegative, ok, role, text, validEmail } from './http.js';
import { accountById, authenticate, endSession, hashPassword, startSession } from './sessions.js';

export function accounts(router) {
  actions(router, '/auth', {
    'POST register': async (req, res) => {
      const { db, body, sendEmail } = req;
      const name = text(body.full_name);
      const email = text(body.email).toLowerCase();
      const { password } = body;
      assert(name && validEmail(email) && typeof password === 'string' && password.length >= 8 && password.length <= 1024,
        422, 'Enter a valid name, email, and password of at least 8 characters.');
      assert(!await db.first('SELECT id FROM users WHERE email=?', email), 409, 'An account already exists for this email.');
      const hash = await hashPassword(password);
      await db.batch([
        [`INSERT INTO users (role_id, full_name, email, phone, password_hash)
          SELECT id, ?, ?, ?, ? FROM roles WHERE name='patient'`, name, email, text(body.phone), hash],
        ['INSERT INTO patient_profiles (user_id) SELECT id FROM users WHERE email=?', email],
        [`INSERT INTO notifications (user_id, title, message, type)
          SELECT id, 'Welcome to Rapha', 'Your patient account was created successfully.', 'registration'
          FROM users WHERE email=?`, email],
      ]);
      const { id: userId } = await db.first('SELECT id FROM users WHERE email=?', email);
      const user = await accountById(db, userId);
      await startSession(req, res, user.id);
      await sendEmail(email, name, 'Welcome to Rapha Healthcare Facility', 'Your patient account has been created.');
      ok(res, { message: 'Registration successful.', user }, 201);
    },
    'POST login': async (req, res) => {
      const user = await authenticate(req.db, text(req.body.email).toLowerCase(), req.body.password);
      await startSession(req, res, user.id);
      ok(res, { message: 'Login successful.', user });
    },
    'GET me': (req, res) => ok(res, { user: role(req) }),
    'POST profile': async (req, res) => {
      const { id: userId, role: userRole } = role(req);
      const { body, db } = req;
      const name = text(body.full_name);
      assert(name, 422, 'Full name is required.');
      const updates = [['UPDATE users SET full_name=?, phone=?, updated_at=CURRENT_TIMESTAMP WHERE id=?', name, text(body.phone), userId]];
      if (userRole === 'patient') {
        const gender = text(body.gender) || null;
        assert(!gender || ['female', 'male', 'other', 'prefer_not_to_say'].includes(gender), 422, 'Select a valid gender.');
        updates.push([`UPDATE patient_profiles SET date_of_birth=?, gender=?, blood_group=?, address=?,
          emergency_contact=?, medical_history=?, allergies=?, updated_at=CURRENT_TIMESTAMP WHERE user_id=?`,
        text(body.date_of_birth) || null, gender, text(body.blood_group), text(body.address),
        text(body.emergency_contact), text(body.medical_history), text(body.allergies), userId]);
      }
      if (userRole === 'doctor') {
        updates.push([`UPDATE doctor_profiles SET specialization=?, qualifications=?, experience_years=?,
          consultation_fee=?, availability=?, bio=?, updated_at=CURRENT_TIMESTAMP WHERE user_id=?`,
        text(body.specialization, 'General Practice'), text(body.qualifications), Math.trunc(nonnegative(body.experience_years)),
        nonnegative(body.consultation_fee), text(body.availability), text(body.bio), userId]);
      }
      await db.batch(updates);
      ok(res, { message: 'Profile updated.', user: await accountById(db, userId) });
    },
  });

  router.post('/logout', async (req, res) => {
    await endSession(req, res);
    ok(res, { message: 'Logged out.' });
  });
}

async function createStaff(req, res) {
  role(req, 'admin');
  const { db, body, sendEmail } = req;
  const name = text(body.full_name);
  const email = text(body.email).toLowerCase();
  const license = text(body.license_number);
  const password = body.password;
  const staffRole = body.role ?? 'doctor';
  assert(['doctor', 'admin'].includes(staffRole), 422, 'Choose Doctor or Administrator.');
  assert(name && validEmail(email) && (staffRole !== 'doctor' || license), 422,
    staffRole === 'doctor' ? 'Name, email, and license number are required.' : 'Name and email are required.');
  assert(typeof password === 'string' && password.length >= 8 && password.length <= 1024,
    422, 'Enter a password of at least 8 characters.');
  const hash = await hashPassword(password);
  const label = staffRole === 'doctor' ? 'Doctor' : 'Administrator';
  const statements = [
    [`INSERT INTO users (role_id, full_name, email, phone, password_hash)
      SELECT id, ?, ?, ?, ? FROM roles WHERE name=?`, name, email, text(body.phone), hash, staffRole],
    [`INSERT INTO notifications (user_id, title, message, type)
      SELECT id, ?, ?, 'admin' FROM users WHERE email=?`, `${label} account created`,
    `Your Rapha ${label.toLowerCase()} account is ready.`, email],
  ];
  if (staffRole === 'doctor') {
    statements.push([`INSERT INTO doctor_profiles (user_id, specialization, license_number, qualifications, consultation_fee, availability, bio)
      SELECT id, ?, ?, '', ?, ?, '' FROM users WHERE email=?`, text(body.specialization) || 'General Practice',
    license, nonnegative(body.consultation_fee), text(body.availability), email]);
  }
  await db.batch(statements);
  await sendEmail(email, name, `Rapha ${label.toLowerCase()} account`, 'Your account was created. Contact the administrator for your sign-in details.');
  ok(res, { message: `${label} account created.` }, 201);
}

export function dashboard(router) {
  actions(router, '/dashboard', {
    'GET summary': async (req, res) => {
      const user = role(req);
      const { db } = req;
      const filter = user.role === 'admin' ? '' : `WHERE ${user.role === 'patient' ? 'patient_id' : 'doctor_id'}=?`;
      const counts = await db.first(`SELECT COUNT(*) AS appointments,
        COUNT(CASE WHEN status='pending' THEN 1 END) AS pending,
        COUNT(CASE WHEN status='completed' THEN 1 END) AS completed FROM appointments ${filter}`,
      ...(filter ? [user.id] : []));
      const summary = { appointments: counts.appointments };
      if (user.role !== 'admin') summary.pending = counts.pending;
      if (user.role === 'doctor') summary.completed = counts.completed;
      if (user.role === 'patient') {
        summary.payments = (await db.first('SELECT COUNT(*) AS total FROM payments WHERE user_id=?', user.id)).total;
      }
      if (user.role === 'admin') {
        const totals = await db.first(`SELECT
          (SELECT COUNT(*) FROM users) AS users,
          COUNT(*) AS payments, COALESCE(SUM(CASE WHEN status='paid' THEN amount ELSE 0 END), 0) AS paid_total
          FROM payments`);
        Object.assign(summary, totals);
      }
      ok(res, { summary });
    },
    'GET profile': async (req, res) => {
      const user = role(req);
      const table = user.role === 'patient' ? 'patient_profiles' : 'doctor_profiles';
      ok(res, { profile: await req.db.first(`SELECT * FROM ${table} WHERE user_id=?`, user.id) });
    },
    'GET patient-data': async (req, res) => {
      const user = role(req, 'patient');
      const { db } = req;
      const [records, prescriptions, payments] = await Promise.all([
        db.all(`SELECT mr.*, u.full_name AS doctor_name FROM medical_records mr
          LEFT JOIN users u ON u.id=mr.doctor_id WHERE mr.patient_id=? ORDER BY mr.recorded_at DESC, mr.id DESC`, user.id),
        db.all(`SELECT pr.*, u.full_name AS doctor_name FROM prescriptions pr JOIN users u ON u.id=pr.doctor_id
          WHERE pr.patient_id=? ORDER BY pr.created_at DESC, pr.id DESC`, user.id),
        db.all(`SELECT id, method, amount, currency, reference, gateway_reference, status, paid_at, created_at
          FROM payments WHERE user_id=? ORDER BY created_at DESC, id DESC`, user.id),
      ]);
      ok(res, { records, prescriptions, payments });
    },
    'GET doctor-data': async (req, res) => {
      const user = role(req, 'doctor');
      const records = await req.db.all(`SELECT mr.id, mr.patient_id, mr.appointment_id, mr.diagnosis, mr.notes, mr.recorded_at,
        u.full_name AS patient_name FROM medical_records mr JOIN users u ON u.id=mr.patient_id
        WHERE mr.doctor_id=? ORDER BY mr.recorded_at DESC, mr.id DESC`, user.id);
      ok(res, { records });
    },
    'GET admin-users': async (req, res) => {
      role(req, 'admin');
      const users = await req.db.all(`SELECT u.id, u.full_name, u.email, u.phone, u.status, u.created_at, r.name AS role
        FROM users u JOIN roles r ON r.id=u.role_id ORDER BY u.created_at DESC, u.id DESC`);
      ok(res, { users });
    },
    'GET admin-services': async (req, res) => {
      role(req, 'admin');
      ok(res, { services: await req.db.all('SELECT * FROM services ORDER BY name') });
    },
    'GET admin-payments': async (req, res) => {
      role(req, 'admin');
      ok(res, { payments: await req.db.all(`SELECT p.id, p.method, p.amount, p.currency, p.reference, p.status,
        p.paid_at, p.created_at, u.full_name AS patient_name FROM payments p JOIN users u ON u.id=p.user_id
        ORDER BY p.created_at DESC, p.id DESC`) });
    },
    'POST manage-user': async (req, res) => {
      const admin = role(req, 'admin');
      const userId = id(req.body.id);
      const status = text(req.body.status);
      assert(userId && ['active', 'disabled'].includes(status), 422, 'Invalid user status.');
      assert(userId !== admin.id, 422, 'You cannot change your own account status.');
      await req.db.batch([
        ['UPDATE users SET status=?, updated_at=CURRENT_TIMESTAMP WHERE id=?', status, userId],
        ...(status === 'disabled' ? [['DELETE FROM sessions WHERE user_id=?', userId]] : []),
      ]);
      ok(res, { message: 'User status updated.' });
    },
    'POST create-user': createStaff,
    'POST save-service': async (req, res) => {
      role(req, 'admin');
      const { db, body } = req;
      const serviceId = id(body.id);
      const name = text(body.name);
      assert(name, 422, 'Service name is required.');
      const enabled = Number([true, 1, '1', 'on', 'true'].includes(body.is_enabled));
      const fields = [name, text(body.description), nonnegative(body.fee), enabled];
      if (serviceId) {
        await db.run('UPDATE services SET name=?, description=?, fee=?, is_enabled=?, updated_at=CURRENT_TIMESTAMP WHERE id=?',
          ...fields, serviceId);
      } else {
        await db.run('INSERT INTO services (name, description, fee, is_enabled) VALUES (?, ?, ?, ?)', ...fields);
      }
      ok(res, { message: 'Service saved.' });
    },
  }, 'summary');
}
