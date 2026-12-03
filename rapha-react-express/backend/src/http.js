export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export function assert(condition, status, message) {
  if (!condition) throw new HttpError(status, message);
}

export function role(req, ...allowed) {
  assert(req.user, 401, 'Please log in to continue.');
  assert(!allowed.length || allowed.includes(req.user.role), 403, 'You are not authorized to perform this action.');
  return req.user;
}

export function ok(res, body = {}, status = 200) {
  res.status(status).json({ success: true, ...body });
}

export function text(value, fallback = '') {
  return typeof value === 'string' ? value.trim() : fallback;
}

export function id(value) {
  const parsed = Number(value);
  return Number.isSafeInteger(parsed) && parsed > 0 ? parsed : 0;
}

export function nonnegative(value) {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
}

export function validEmail(value) {
  return value.length <= 190 && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value);
}

export function notice(userId, title, message, type = 'general') {
  return ['INSERT INTO notifications (user_id, title, message, type) VALUES (?, ?, ?, ?)', userId, title, message, type];
}

export function actions(router, path, handlers, defaultAction = '') {
  router.all(path, async (req, res) => {
    const action = req.query.action ?? defaultAction;
    const handler = typeof action === 'string' && handlers[`${req.method} ${action}`];
    assert(handler, 404, 'Unknown action.');
    await handler(req, res);
  });
}
