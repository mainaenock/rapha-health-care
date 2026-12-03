INSERT INTO services (name, description, fee)
SELECT 'General Consultation', 'Assessment and routine medical advice.', 2500.00
WHERE NOT EXISTS (SELECT 1 FROM services WHERE name='General Consultation');
INSERT INTO services (name, description, fee)
SELECT 'Maternal Care', 'Prenatal and postnatal care.', 3500.00
WHERE NOT EXISTS (SELECT 1 FROM services WHERE name='Maternal Care');
INSERT INTO services (name, description, fee)
SELECT 'Pediatrics', 'Primary healthcare for infants and children.', 2200.00
WHERE NOT EXISTS (SELECT 1 FROM services WHERE name='Pediatrics');
INSERT INTO services (name, description, fee)
SELECT 'Laboratory Tests', 'Routine diagnostic laboratory services.', 1800.00
WHERE NOT EXISTS (SELECT 1 FROM services WHERE name='Laboratory Tests');
INSERT INTO services (name, description, fee)
SELECT 'Radiology', 'Ultrasound and imaging services.', 4200.00
WHERE NOT EXISTS (SELECT 1 FROM services WHERE name='Radiology');