import { createServer } from 'node:http';
import { httpServerHandler } from 'cloudflare:node';
import { env } from 'cloudflare:workers';
import { createApp } from './app.js';
import { d1Database } from './db.js';

async function sendEmail(to, name, subject, body) {
  if (!env.RESEND_API_KEY || !env.EMAIL_FROM) return;
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: env.EMAIL_FROM, to, subject, text: body }),
      signal: AbortSignal.timeout(8000),
    });
    await response.body?.cancel();
    if (!response.ok) throw new Error('Email rejected');
  } catch {
    console.error(JSON.stringify({ event: 'email_delivery_failed', transport: 'resend' }));
  }
}

const app = createApp({ database: d1Database(env.DB), settings: env, sendEmail });
export default httpServerHandler(createServer(app));
