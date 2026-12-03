INSERT INTO users (role_id, full_name, email, phone, password_hash)
SELECT r.id, 'Demo Administrator', 'admin@rapha.local', '254700000001', 'pbkdf2$11542f6673c66a145849399d85789301$08feb6abc7138e6bd93c25af2ad86cb5af2a84440236b90c0a75b30f8db02112'
FROM roles r WHERE r.name='admin'
  AND NOT EXISTS (SELECT 1 FROM users WHERE email='admin@rapha.local');
INSERT INTO users (role_id, full_name, email, phone, password_hash)
SELECT r.id, 'Dr. Sarah Njeri', 'doctor@rapha.local', '254700000002', 'pbkdf2$11542f6673c66a145849399d85789301$08feb6abc7138e6bd93c25af2ad86cb5af2a84440236b90c0a75b30f8db02112'
FROM roles r WHERE r.name='doctor'
  AND NOT EXISTS (SELECT 1 FROM users WHERE email='doctor@rapha.local');
INSERT INTO users (role_id, full_name, email, phone, password_hash)
SELECT r.id, 'Demo Patient', 'patient@rapha.local', '254700000003', 'pbkdf2$11542f6673c66a145849399d85789301$08feb6abc7138e6bd93c25af2ad86cb5af2a84440236b90c0a75b30f8db02112'
FROM roles r WHERE r.name='patient'
  AND NOT EXISTS (SELECT 1 FROM users WHERE email='patient@rapha.local');

INSERT INTO doctor_profiles (user_id, specialization, license_number, qualifications, experience_years, consultation_fee, availability, bio)
SELECT u.id, 'General Practice', 'RPC-DEMO-001', 'MBChB, MMed Family Medicine', 12, 2500.00, 'Mon-Fri 8:00 AM-5:00 PM', 'Experienced clinician focused on preventive and family care.'
FROM users u
WHERE u.email='doctor@rapha.local'
  AND NOT EXISTS (SELECT 1 FROM doctor_profiles dp WHERE dp.user_id=u.id);

INSERT INTO patient_profiles (user_id, date_of_birth, gender, blood_group, address)
SELECT u.id, '1995-04-18', 'female', 'O+', 'Nairobi, Kenya'
FROM users u
WHERE u.email='patient@rapha.local'
  AND NOT EXISTS (SELECT 1 FROM patient_profiles pp WHERE pp.user_id=u.id);

