import express from 'express';
import { accounts, dashboard } from './accounts.js';
import { appointments } from './appointments.js';
import { communications } from './communications.js';
import { payments } from './payments.js';
import { assert, HttpError, ok } from './http.js';
import { loadSession } from './sessions.js';

export function createApp({ database, settings, sendEmail = async () => {}, staticFiles }) {
  const app = express();
  const api = express.Router();
  app.disable('x-powered-by');
  api.use((req, res, next) => {
    res.set('Cache-Control', 'no-store');
    res.set('X-Content-Type-Options', 'nosniff');
    const origin = req.get('origin');
    if (req.method === 'POST' && origin) {
      const sameOrigin = settings.APP_ORIGIN
        ? origin === settings.APP_ORIGIN
        : origin === `http://${req.get('host')}` || origin === `https://${req.get('host')}`;
      assert(sameOrigin, 403, 'This request must come from the Rapha website.');
    }
    req.settings = settings;
    req.db = database;
    req.sendEmail = sendEmail;
    next();
  });
  api.use(express.json({ limit: '32kb' }));
  api.use((req, res, next) => {
    req.body ??= {};
    assert(req.body && typeof req.body === 'object' && !Array.isArray(req.body), 400, 'Send a JSON object.');
    next();
  });
  api.get('/health', async (req, res) => {
    await req.db.first('SELECT id FROM roles LIMIT 1');
    ok(res, { database: 'connected' });
  });
  api.use(loadSession);
  accounts(api);
  dashboard(api);
  appointments(api);
  communications(api);
  payments(api);
  api.use((req, res) => res.status(404).json({ success: false, message: 'Unknown API endpoint.' }));
  app.use('/api', api);

  if (staticFiles) {
    app.use(express.static(staticFiles));
    app.get('/{*path}', (req, res) => res.sendFile('index.html', { root: staticFiles }));
  }
  app.use((error, req, res, next) => {
    if (res.headersSent) return next(error);
    const conflict = /UNIQUE constraint failed/.test(error.cause?.message ?? error.message);
    const status = error instanceof HttpError ? error.status
      : error.type === 'entity.parse.failed' ? 400 : error.type === 'entity.too.large' ? 413 : conflict ? 409 : 500;
    const message = error instanceof HttpError ? error.message
      : ({ 400: 'Invalid JSON request.', 413: 'The request is too large.', 409: 'A record with those details already exists.' })[status]
        ?? 'Unable to process this request.';
    if (status === 500) console.error(JSON.stringify({ event: 'api_error', method: req.method, path: req.path, error: error.name }));
    res.status(status).json({ success: false, message });
  });
  return app;
}
