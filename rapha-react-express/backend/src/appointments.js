import { actions, assert, id, ok, role, text } from './http.js';

const statuses = ['pending', 'approved', 'rejected', 'completed', 'cancelled'];
const patientAndDoctor = `FROM appointments a
  JOIN users p ON p.id=a.patient_id JOIN users d ON d.id=a.doctor_id`;

export function appointments(router) {
  actions(router, '/appointments', {
    'GET options': async (req, res) => {
      role(req);
      const { db } = req;
      const [doctors, services] = await Promise.all([
        db.all(`SELECT u.id, u.full_name, dp.specialization, dp.consultation_fee, dp.availability
          FROM users u JOIN roles r ON r.id=u.role_id JOIN doctor_profiles dp ON dp.user_id=u.id
          WHERE r.name='doctor' AND u.status='active' ORDER BY u.full_name`),
        db.all('SELECT id, name, description, fee FROM services WHERE is_enabled=1 ORDER BY name'),
      ]);
      ok(res, { doctors, services });
    },
    'GET list': async (req, res) => {
      const user = role(req);
      const filter = user.role === 'admin' ? '' : `WHERE a.${user.role === 'patient' ? 'patient_id' : 'doctor_id'}=?`;
      const appointments = await req.db.all(`SELECT a.*, p.full_name AS patient_name, p.email AS patient_email,
        p.phone AS patient_phone, d.full_name AS doctor_name, s.name AS service_name,
        (SELECT 'paid' FROM payments WHERE appointment_id=a.id AND status='paid' LIMIT 1) AS payment_status
        ${patientAndDoctor} LEFT JOIN services s ON s.id=a.service_id ${filter}
        ORDER BY a.appointment_date DESC, a.appointment_time DESC, a.id DESC`, ...(filter ? [user.id] : []));
      ok(res, { appointments });
    },
    'POST book': async (req, res) => {
      const patient = role(req, 'patient');
      const { body, db, sendEmail } = req;
      const doctorId = id(body.doctor_id);
      const serviceId = id(body.service_id);
      const date = text(body.appointment_date);
      const time = text(body.appointment_time);
      const reason = text(body.reason_for_visit);
      assert(doctorId && serviceId && date && time && reason, 422, 'Complete the doctor, service, date, time, and visit reason fields.');
      assert(/^\d{4}-\d{2}-\d{2}$/.test(date) && Number.isFinite(Date.parse(date)) &&
        new Date(date).toISOString().slice(0, 10) === date && /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?$/.test(time),
      422, 'Enter a valid appointment date and time.');
      const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Nairobi', dateStyle: 'short' }).format(new Date());
      assert(date >= today, 422, 'Appointment date cannot be in the past.');
      const [doctor, service] = await Promise.all([
        db.first(`SELECT u.id, u.full_name, u.email FROM users u JOIN roles r ON r.id=u.role_id
          WHERE u.id=? AND r.name='doctor' AND u.status='active'`, doctorId),
        db.first('SELECT id FROM services WHERE id=? AND is_enabled=1', serviceId),
      ]);
      assert(doctor, 422, 'Please choose an active doctor.');
      assert(service, 422, 'Please choose an active service.');
      const results = await db.batch([
        [`INSERT INTO appointments (patient_id, doctor_id, service_id, service_fee, appointment_date, appointment_time, reason_for_visit)
          SELECT ?, ?, id, fee, ?, ?, ? FROM services WHERE id=? AND is_enabled=1 AND EXISTS
            (SELECT 1 FROM users WHERE id=? AND status='active')`,
        patient.id, doctorId, date, time.length === 5 ? `${time}:00` : time, reason, serviceId, doctorId],
        [`INSERT INTO notifications (user_id, title, message, type)
          SELECT ?, 'Appointment submitted', 'Your appointment is awaiting doctor approval.', 'booking' WHERE changes()=1`, patient.id],
        [`INSERT INTO notifications (user_id, title, message, type)
          SELECT ?, 'New appointment request', ?, 'booking' WHERE changes()=1`, doctorId, `${patient.full_name} requested an appointment.`],
      ]);
      const inserted = results[0].meta ?? results[0];
      assert(inserted.changes === 1, 409, 'The doctor or service is no longer available.');
      await sendEmail(doctor.email, doctor.full_name, 'New appointment request', `${patient.full_name} requested an appointment on ${date} at ${time}.`);
      ok(res, { message: 'Appointment submitted.', appointment_id: Number(inserted.last_row_id ?? inserted.lastInsertRowid) }, 201);
    },
    'POST decision': async (req, res) => {
      const user = role(req, 'patient', 'doctor', 'admin');
      const { body, db, sendEmail } = req;
      const appointmentId = id(body.appointment_id);
      const status = text(body.status);
      assert(appointmentId && statuses.includes(status), 422, 'Invalid appointment status.');
      const appointment = await db.first(`SELECT a.*, p.full_name AS patient_name, p.email AS patient_email,
        d.full_name AS doctor_name, d.email AS doctor_email ${patientAndDoctor} WHERE a.id=?`, appointmentId);
      assert(appointment, 404, 'Appointment not found.');
      if (user.role === 'doctor') {
        assert(appointment.doctor_id === user.id, 403, 'This appointment is not assigned to you.');
        const allowed = { pending: ['approved', 'rejected'], approved: ['completed', 'cancelled'] };
        assert(allowed[appointment.status]?.includes(status), 409, 'That status change is not available for this appointment.');
      }
      const patientCancel = user.role === 'patient';
      if (patientCancel) {
        assert(appointment.patient_id === user.id && status === 'cancelled' && ['pending', 'approved'].includes(appointment.status),
          403, 'You can only cancel your own pending or approved appointments.');
      }
      const { doctor_id: doctorId, patient_id: patientId, patient_name: patientName } = appointment;
      const notices = patientCancel
        ? [[doctorId, 'Appointment cancelled', `${patientName} cancelled an appointment.`]]
        : [[patientId, `Appointment ${status}`, `Your appointment status has changed to ${status}.`]];
      if (user.role === 'admin') notices.push([doctorId, `Appointment ${status}`, `An administrator changed an assigned appointment to ${status}.`]);
      const notes = patientCancel ? appointment.doctor_notes : text(body.doctor_notes, appointment.doctor_notes ?? '');
      const [updated] = await db.batch([
        [`UPDATE appointments SET status=?, doctor_notes=?, updated_at=CURRENT_TIMESTAMP
          WHERE id=? AND status=?`, status, notes, appointmentId, appointment.status],
        ...notices.map((noticeFields) => [`INSERT INTO notifications (user_id, title, message, type)
          SELECT ?, ?, ?, 'appointment' WHERE changes()=1`, ...noticeFields]),
      ]);
      assert((updated.meta ?? updated).changes === 1, 409, 'This appointment changed. Refresh and try again.');
      if (patientCancel) {
        await sendEmail(appointment.doctor_email, appointment.doctor_name, 'Appointment cancelled',
          `${patientName} cancelled an appointment scheduled for ${appointment.appointment_date} at ${appointment.appointment_time}.`);
      } else {
        await sendEmail(appointment.patient_email, patientName, `Appointment status: ${status}`, `Your appointment has been ${status}.`);
      }
      ok(res, { message: 'Appointment status updated.' });
    },
    'POST consultation': async (req, res) => {
      const doctor = role(req, 'doctor');
      const { body, db } = req;
      const appointmentId = id(body.appointment_id);
      const diagnosis = text(body.diagnosis);
      const notes = text(body.notes);
      const medication = text(body.medication);
      assert(diagnosis, 422, 'Enter the diagnosis before saving the consultation.');
      const appointment = await db.first('SELECT patient_id, status FROM appointments WHERE id=? AND doctor_id=?', appointmentId, doctor.id);
      assert(appointment, 404, 'Assigned appointment not found.');
      assert(['approved', 'completed'].includes(appointment.status), 409, 'Approve this appointment before saving a consultation.');
      const patientId = appointment.patient_id;
      const [updated] = await db.batch([
        [`UPDATE appointments SET status='completed', doctor_notes=?, updated_at=CURRENT_TIMESTAMP
          WHERE id=? AND doctor_id=? AND status IN ('approved', 'completed')
          AND NOT EXISTS (SELECT 1 FROM medical_records WHERE appointment_id=?)`, notes, appointmentId, doctor.id, appointmentId],
        [`INSERT INTO medical_records (patient_id, doctor_id, appointment_id, diagnosis, notes)
          SELECT ?, ?, ?, ?, ? WHERE changes()=1`, patientId, doctor.id, appointmentId, diagnosis, notes],
        ...(medication ? [[`INSERT INTO prescriptions (appointment_id, patient_id, doctor_id, medication, dosage, instructions)
          SELECT ?, ?, ?, ?, ?, ? WHERE changes()=1`, appointmentId, patientId, doctor.id, medication, text(body.dosage), text(body.instructions)]] : []),
        [`INSERT INTO notifications (user_id, title, message, type)
          SELECT ?, 'Consultation complete', 'Your doctor saved the consultation record and prescription.', 'consultation' WHERE changes()=1`, patientId],
      ]);
      assert((updated.meta ?? updated).changes === 1, 409, 'A consultation has already been saved or the appointment changed.');
      ok(res, { message: 'Consultation record saved.' });
    },
  });
}
