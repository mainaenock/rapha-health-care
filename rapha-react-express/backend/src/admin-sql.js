import { writeFileSync } from 'node:fs';
import { hashPassword } from './sessions.js';
import { validEmail } from './http.js';

const email = process.env.ADMIN_EMAIL?.trim().toLowerCase() ?? '';
const name = process.env.ADMIN_NAME?.trim();
const password = process.env.ADMIN_PASSWORD ?? '';
const destination = process.argv[2];
if (!destination || !name || !validEmail(email) || password.length < 12 || password.length > 1024) {
  console.error('Set ADMIN_NAME, ADMIN_EMAIL and ADMIN_PASSWORD (12–1024 characters), and pass a destination SQL file.');
  process.exitCode = 1;
} else {
  const literal = (value) => "'" + value.replaceAll("'", "''") + "'";
  const hash = await hashPassword(password);
  writeFileSync(destination, `INSERT INTO users (role_id, full_name, email, password_hash)
SELECT id, ${literal(name)}, ${literal(email)}, ${literal(hash)} FROM roles WHERE name='admin';
`, { flag: 'wx' });
  console.log('Administrator SQL generated.');
}
