import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import nodemailer from 'nodemailer';
import { createApp } from './app.js';
import { openLocalDatabase } from './local-db.js';

const settings = process.env;
const demo = settings.NODE_ENV !== 'production' && settings.SEED_DEMO !== 'false';
const backendRoot = fileURLToPath(new URL('../', import.meta.url));
const filename = resolve(backendRoot, settings.SQLITE_PATH || 'data/rapha.sqlite');
const database = openLocalDatabase(filename, { demo });
const staticFiles = fileURLToPath(new URL('../../frontend/dist', import.meta.url));
const smtp = settings.SMTP_HOST && settings.SMTP_USERNAME && settings.SMTP_PASSWORD
  ? nodemailer.createTransport({
      host: settings.SMTP_HOST, port: Number(settings.SMTP_PORT || 587),
      secure: settings.SMTP_ENCRYPTION === 'ssl',
      auth: { user: settings.SMTP_USERNAME, pass: settings.SMTP_PASSWORD },
      connectionTimeout: 5000, greetingTimeout: 5000, socketTimeout: 10000,
    })
  : null;

async function sendEmail(to, name, subject, body) {
  if (!smtp) return;
  try {
    await smtp.sendMail({
      from: { name: settings.SMTP_FROM_NAME || 'Rapha Healthcare Facility', address: settings.SMTP_FROM_EMAIL || settings.SMTP_USERNAME },
      to: { name, address: to }, subject, text: body,
    });
  } catch {
    console.error(JSON.stringify({ event: 'email_delivery_failed', transport: 'smtp' }));
  }
}

const port = Number(settings.PORT || 3001);
createApp({ database, settings, sendEmail, staticFiles }).listen(port, '127.0.0.1', (error) => {
  if (error) {
    console.error(`Rapha could not listen on port ${port}: ${error.message}`);
    process.exitCode = 1;
    return;
  }
  console.log(`Rapha API listening at http://127.0.0.1:${port}`);
});
