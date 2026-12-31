import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createApp } from './app.js';
import { openDb } from './db.js';
import { createMailer } from './mailer.js';

const env = process.env;
const production = env.NODE_ENV === 'production';
const dataDir = path.resolve(fileURLToPath(new URL('.', import.meta.url)), env.DATA_DIR || 'data');
const port = Number(env.PORT || 4000);
const sendMail = createMailer(env);

const app = createApp({
  db: openDb(dataDir),
  sendMail,
  dataDir,
  origins: (env.FRONTEND_ORIGINS || 'http://localhost:5173').split(',').map((s) => s.trim().replace(/\/$/, '')).filter(Boolean),
  secureCookies: production,
  maxUploadMb: Number(env.MAX_UPLOAD_MB || 200),
  siteUrl: env.SITE_URL || (production ? '' : 'http://localhost:5173'),
});

// Only reachable from this machine; Caddy handles HTTPS and the public side.
app.listen(port, '127.0.0.1', () => {
  console.log(`CMS running at http://localhost:${port}/admin/`);
  if (!sendMail) console.warn('Email is not configured: enquiries are saved but not emailed. See .env.example.');
});
