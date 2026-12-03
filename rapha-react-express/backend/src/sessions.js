import { createHash, randomBytes, timingSafeEqual } from 'node:crypto';
import { assert } from './http.js';

const cookieName = 'rapha_session';
const sessionSeconds = 60 * 60 * 24 * 7;
const iterations = 100_000;
const userColumns = 'u.id, u.full_name, u.email, u.phone, r.name AS role';
const digest = (token) => createHash('sha256').update(token).digest('hex');
const encoder = new TextEncoder();

async function derivePassword(password, salt) {
  const key = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, ['deriveBits']);
  return Buffer.from(await crypto.subtle.deriveBits({
    name: 'PBKDF2', hash: 'SHA-256', salt, iterations,
  }, key, 256));
}

export async function hashPassword(password) {
  const salt = randomBytes(16);
  const output = await derivePassword(password, salt);
  return `pbkdf2$${salt.toString('hex')}$${output.toString('hex')}`;
}

async function verifyPassword(password, hash) {
  if (!/^pbkdf2\$[a-f\d]{32}\$[a-f\d]{64}$/.test(hash)) return false;
  const [, salt, expected] = hash.split('$');
  const actual = await derivePassword(password, Buffer.from(salt, 'hex'));
  return timingSafeEqual(actual, Buffer.from(expected, 'hex'));
}

export function accountById(db, id) {
  return db.first(`SELECT ${userColumns} FROM users u JOIN roles r ON r.id=u.role_id
    WHERE u.id=? AND u.status='active'`, id);
}

export async function authenticate(db, email, password) {
  assert(typeof password === 'string' && password.length <= 1024, 401, 'Invalid credentials or disabled account.');
  const row = await db.first(`SELECT ${userColumns}, u.password_hash, u.status
    FROM users u JOIN roles r ON r.id=u.role_id WHERE u.email=?`, email);
  const matches = await verifyPassword(password, row?.password_hash ?? `pbkdf2$${'0'.repeat(32)}$${'0'.repeat(64)}`);
  assert(matches && row?.status === 'active', 401, 'Invalid credentials or disabled account.');
  const { password_hash, status, ...user } = row;
  return user;
}

function cookieOptions(req) {
  return { httpOnly: true, sameSite: 'lax', secure: req.secure || req.settings.SECURE_COOKIES === 'true', path: '/' };
}

export async function loadSession(req, res, next) {
  const cookie = req.get('cookie') ?? '';
  const token = cookie.match(/(?:^|;\s*)rapha_session=([a-f\d]{64})(?:;|$)/)?.[1];
  req.sessionHash = token ? digest(token) : null;
  req.user = req.sessionHash ? await req.db.first(`SELECT ${userColumns}
    FROM sessions s JOIN users u ON u.id=s.user_id JOIN roles r ON r.id=u.role_id
    WHERE s.token_hash=? AND s.expires_at>? AND u.status='active'`,
  req.sessionHash, Math.floor(Date.now() / 1000)) : null;
  next();
}

export async function startSession(req, res, userId) {
  const token = randomBytes(32).toString('hex');
  const now = Math.floor(Date.now() / 1000);
  await req.db.batch([
    ['DELETE FROM sessions WHERE expires_at<=? OR token_hash=?', now, req.sessionHash],
    ['INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)', digest(token), userId, now + sessionSeconds],
  ]);
  res.cookie(cookieName, token, { ...cookieOptions(req), maxAge: sessionSeconds * 1000 });
}

export async function endSession(req, res) {
  if (req.sessionHash) await req.db.run('DELETE FROM sessions WHERE token_hash=?', req.sessionHash);
  res.clearCookie(cookieName, cookieOptions(req));
}
