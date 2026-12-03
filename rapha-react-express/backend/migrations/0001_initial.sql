CREATE TABLE roles (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL UNIQUE
);

CREATE TABLE users (
  id INTEGER PRIMARY KEY,
  role_id INTEGER NOT NULL,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL COLLATE NOCASE UNIQUE,
  phone TEXT NULL,
  password_hash TEXT NOT NULL,
  status TEXT CHECK (status IN ('active','disabled')) NOT NULL DEFAULT 'active',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_users_role FOREIGN KEY (role_id) REFERENCES roles(id)
);

CREATE TABLE patient_profiles (
  id INTEGER PRIMARY KEY,
  user_id INTEGER NOT NULL UNIQUE,
  date_of_birth TEXT NULL,
  gender TEXT CHECK (gender IN ('female','male','other','prefer_not_to_say')) NULL,
  blood_group TEXT NULL,
  address TEXT NULL,
  emergency_contact TEXT NULL,
  medical_history TEXT NULL,
  allergies TEXT NULL,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_patient_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE doctor_profiles (
  id INTEGER PRIMARY KEY,
  user_id INTEGER NOT NULL UNIQUE,
  specialization TEXT NOT NULL,
  license_number TEXT NOT NULL UNIQUE,
  qualifications TEXT NULL,
  experience_years INTEGER NOT NULL DEFAULT 0,
  consultation_fee NUMERIC NOT NULL DEFAULT 0,
  availability TEXT NULL,
  bio TEXT NULL,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_doctor_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE services (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT NULL,
  fee NUMERIC NOT NULL DEFAULT 0,
  is_enabled INTEGER NOT NULL DEFAULT TRUE,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE appointments (
  id INTEGER PRIMARY KEY,
  patient_id INTEGER NOT NULL,
  doctor_id INTEGER NOT NULL,
  service_id INTEGER NULL,
  service_fee NUMERIC NULL DEFAULT NULL,
  appointment_date TEXT NOT NULL,
  appointment_time TEXT NOT NULL,
  status TEXT CHECK (status IN ('pending','approved','rejected','completed','cancelled')) NOT NULL DEFAULT 'pending',
  reason_for_visit TEXT NULL,
  doctor_notes TEXT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_appointment_patient FOREIGN KEY (patient_id) REFERENCES users(id),
  CONSTRAINT fk_appointment_doctor FOREIGN KEY (doctor_id) REFERENCES users(id),
  CONSTRAINT fk_appointment_service FOREIGN KEY (service_id) REFERENCES services(id) ON DELETE SET NULL
);

CREATE TABLE medical_records (
  id INTEGER PRIMARY KEY,
  patient_id INTEGER NOT NULL,
  doctor_id INTEGER NULL,
  appointment_id INTEGER NULL,
  diagnosis TEXT NULL,
  notes TEXT NULL,
  recorded_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_record_patient FOREIGN KEY (patient_id) REFERENCES users(id),
  CONSTRAINT fk_record_doctor FOREIGN KEY (doctor_id) REFERENCES users(id),
  CONSTRAINT fk_record_appointment FOREIGN KEY (appointment_id) REFERENCES appointments(id) ON DELETE SET NULL
);

CREATE TABLE prescriptions (
  id INTEGER PRIMARY KEY,
  appointment_id INTEGER NOT NULL,
  patient_id INTEGER NOT NULL,
  doctor_id INTEGER NOT NULL,
  medication TEXT NOT NULL,
  dosage TEXT NULL,
  instructions TEXT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_prescription_appointment FOREIGN KEY (appointment_id) REFERENCES appointments(id) ON DELETE CASCADE,
  CONSTRAINT fk_prescription_patient FOREIGN KEY (patient_id) REFERENCES users(id),
  CONSTRAINT fk_prescription_doctor FOREIGN KEY (doctor_id) REFERENCES users(id)
);

CREATE TABLE payments (
  id INTEGER PRIMARY KEY,
  user_id INTEGER NOT NULL,
  appointment_id INTEGER NULL,
  method TEXT CHECK (method IN ('mpesa','paystack')) NOT NULL,
  amount NUMERIC NOT NULL,
  currency TEXT NOT NULL DEFAULT 'KES',
  reference TEXT NOT NULL UNIQUE,
  gateway_reference TEXT NULL,
  status TEXT CHECK (status IN ('pending','paid','failed','cancelled')) NOT NULL DEFAULT 'pending',
  gateway_response TEXT NULL,
  paid_at TEXT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_payment_user FOREIGN KEY (user_id) REFERENCES users(id),
  CONSTRAINT fk_payment_appointment FOREIGN KEY (appointment_id) REFERENCES appointments(id) ON DELETE SET NULL
);

CREATE TABLE notifications (
  id INTEGER PRIMARY KEY,
  user_id INTEGER NOT NULL,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  type TEXT NOT NULL DEFAULT 'general',
  is_read INTEGER NOT NULL DEFAULT FALSE,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_notification_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE messages (
  id INTEGER PRIMARY KEY,
  sender_id INTEGER NOT NULL,
  recipient_id INTEGER NOT NULL,
  message TEXT NOT NULL,
  sent_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  read_at TEXT NULL,
  CONSTRAINT fk_message_sender FOREIGN KEY (sender_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_message_recipient FOREIGN KEY (recipient_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE contact_messages (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NULL,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_users_role_status ON users (role_id, status);

CREATE INDEX idx_services_enabled ON services (is_enabled);

CREATE INDEX idx_appointment_patient_status ON appointments (patient_id, status);

CREATE INDEX idx_appointment_doctor_date ON appointments (doctor_id, appointment_date);

CREATE INDEX idx_appointment_status_date ON appointments (status, appointment_date);

CREATE INDEX idx_record_patient_date ON medical_records (patient_id, recorded_at);

CREATE INDEX idx_prescription_patient ON prescriptions (patient_id);

CREATE INDEX idx_payment_status ON payments (status);

CREATE INDEX idx_payment_user_date ON payments (user_id, created_at);

CREATE INDEX idx_notification_user_read ON notifications (user_id, is_read);

CREATE INDEX idx_message_thread_time ON messages (sender_id, recipient_id, sent_at);

CREATE INDEX idx_message_unread ON messages (recipient_id, read_at);

CREATE INDEX idx_contact_created ON contact_messages (created_at);

INSERT INTO roles (name) VALUES ('patient'), ('doctor'), ('admin');

CREATE TABLE sessions (
  token_hash TEXT PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at INTEGER NOT NULL
);
CREATE INDEX idx_sessions_expiry ON sessions (expires_at);
CREATE INDEX idx_sessions_user ON sessions (user_id);
CREATE INDEX idx_payment_gateway ON payments (method, gateway_reference);
