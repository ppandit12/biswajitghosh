import path from 'node:path';
import fs from 'node:fs';
import { randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import express from 'express';
import multer from 'multer';
import { SCHEMA, SECTION_TYPES } from './schema.js';

const ADMIN_DIR = fileURLToPath(new URL('./admin', import.meta.url));
const COOKIE = 'cms_session';
const UPLOAD_TYPES = {
  'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif',
  'video/mp4': 'mp4', 'video/webm': 'webm',
};

function rateLimit(max, windowMs) {
  const hits = new Map();
  return (req, res, next) => {
    const now = Date.now();
    if (hits.size > 5000) for (const [k, v] of hits) if (v.until < now) hits.delete(k);
    let hit = hits.get(req.ip);
    if (!hit || hit.until < now) hits.set(req.ip, (hit = { count: 0, until: now + windowMs }));
    hit.count += 1;
    if (hit.count > max) return res.status(429).json({ error: 'Too many attempts. Please try again in a few minutes.' });
    next();
  };
}

const field = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const oneLine = (v, max) => field(v, max).replace(/[\r\n\t]+/g, ' ');

export function createApp({ db, sendMail, dataDir, origins = [], secureCookies = false, maxUploadMb = 200, siteUrl = '' }) {
  const uploadsDir = path.join(dataDir, 'uploads');
  fs.mkdirSync(uploadsDir, { recursive: true });

  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 'loopback'); // Caddy runs on the same machine
  app.use((req, res, next) => {
    res.set({ 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'strict-origin-when-cross-origin' });
    next();
  });

  // ---- Public API, called by the website from another domain ----
  const cors = (req, res, next) => {
    res.vary('Origin');
    if (origins.includes(req.headers.origin)) {
      res.set({ 'Access-Control-Allow-Origin': req.headers.origin, 'Access-Control-Allow-Headers': 'Content-Type' });
    }
    if (req.method === 'OPTIONS') return res.sendStatus(204);
    next();
  };
  app.use(['/api/content', '/api/contact'], cors);

  app.get('/api/health', (req, res) => res.json({ ok: true }));
  app.get('/api/content', (req, res) => {
    res.set('Cache-Control', 'no-cache').json(db.getContent().content);
  });

  app.post('/api/contact', rateLimit(5, 10 * 60 * 1000), express.json({ limit: '32kb' }), (req, res) => {
    const b = req.body || {};
    // "website" is hidden from people; only bots fill it in.
    if (b.website) return res.json({ ok: true });
    const enquiry = {
      name: oneLine(b.name, 120), company: oneLine(b.company, 160), email: oneLine(b.email, 200),
      phone: oneLine(b.phone, 40), message: field(b.message, 5000),
    };
    if (!enquiry.name || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(enquiry.email)) {
      return res.status(400).json({ error: 'Please enter your name and a valid email address.' });
    }
    const id = db.addEnquiry(enquiry);
    res.json({ ok: true });

    if (!sendMail) return db.setEmailStatus(id, 'not configured');
    sendMail(enquiry).then(
      () => db.setEmailStatus(id, 'sent'),
      (err) => {
        console.error(`Email for enquiry ${id} failed:`, err.message);
        db.setEmailStatus(id, 'failed');
      }
    );
  });

  app.use('/uploads', express.static(uploadsDir, { index: false, immutable: true, maxAge: '1y' }));

  // ---- Admin panel and admin API, same domain only ----
  app.use('/admin', (req, res, next) => {
    res.set({
      'Content-Security-Policy':
        "default-src 'self'; style-src 'self' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' https: data:; media-src 'self' https:; object-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'",
      'Cache-Control': 'no-cache',
    });
    next();
  }, express.static(ADMIN_DIR));
  app.get('/', (req, res) => res.redirect('/admin/'));

  const admin = express.Router();
  app.use('/api/admin', admin);
  admin.use((req, res, next) => {
    res.set('Cache-Control', 'no-store');
    // Other sites cannot send this header without CORS permission, which blocks forged requests.
    if (req.method !== 'GET' && req.get('X-CMS') !== '1') return res.status(403).json({ error: 'Request blocked.' });
    next();
  });
  const cookieOptions = { httpOnly: true, sameSite: 'strict', secure: secureCookies, path: '/api/admin' };
  const startSession = (res, email) => {
    const { token, maxAge } = db.createSession(email);
    res.cookie(COOKIE, token, { ...cookieOptions, maxAge });
  };
  const json = express.json({ limit: '2mb' });

  admin.post('/login', rateLimit(10, 15 * 60 * 1000), json, (req, res) => {
    const email = db.checkLogin(field(req.body?.email, 200), typeof req.body?.password === 'string' ? req.body.password.slice(0, 200) : '');
    if (!email) return res.status(401).json({ error: 'Wrong email or password.' });
    startSession(res, email);
    res.json({ email });
  });

  // Everything below needs a signed-in admin.
  admin.use((req, res, next) => {
    const token = (req.headers.cookie || '').split(/;\s*/).find((c) => c.startsWith(`${COOKIE}=`))?.slice(COOKIE.length + 1);
    const session = token && db.getSession(token);
    if (!session) return res.status(401).json({ error: 'Please sign in.' });
    req.admin = { email: session.email, token };
    next();
  });

  admin.get('/start', (req, res) =>
    res.json({ email: req.admin.email, schema: SCHEMA, sectionTypes: SECTION_TYPES, siteUrl, maxUploadMb, emailReady: Boolean(sendMail), ...db.getContent() }));
  admin.post('/logout', (req, res) => {
    db.deleteSession(req.admin.token);
    res.clearCookie(COOKIE, cookieOptions).json({ ok: true });
  });
  admin.post('/password', rateLimit(10, 15 * 60 * 1000), json, (req, res) => {
    const { current, next: fresh } = req.body || {};
    if (typeof current !== 'string' || !db.checkLogin(req.admin.email, current)) return res.status(400).json({ error: 'Your current password is wrong.' });
    if (typeof fresh !== 'string' || fresh.length < 12 || fresh.length > 200) return res.status(400).json({ error: 'Use at least 12 characters.' });
    db.setAdmin(req.admin.email, fresh);
    startSession(res, req.admin.email);
    res.json({ ok: true });
  });

  admin.put('/content', json, (req, res) => {
    const { version, content } = req.body || {};
    if (!content || typeof content !== 'object' || Object.keys(SCHEMA).some((k) => !(k in content))) {
      return res.status(400).json({ error: 'The content is incomplete, so nothing was saved.' });
    }
    if (version !== db.getContent().version) {
      return res.status(409).json({ error: 'Someone else saved changes after you opened this page. Reload to get them.' });
    }
    res.json(db.saveContent(content));
  });
  admin.get('/versions', (req, res) => res.json(db.listVersions()));
  admin.post('/versions/:id/restore', (req, res) => {
    const restored = db.restoreVersion(Number(req.params.id) || 0);
    if (!restored) return res.status(404).json({ error: 'That version no longer exists.' });
    res.json(restored);
  });

  admin.get('/enquiries', (req, res) => res.json(db.listEnquiries()));
  admin.patch('/enquiries/:id', json, (req, res) => {
    if (!db.markEnquiry(Number(req.params.id) || 0, req.body?.read === true)) return res.status(404).json({ error: 'Not found.' });
    res.json({ ok: true });
  });
  admin.delete('/enquiries/:id', (req, res) => {
    if (!db.deleteEnquiry(Number(req.params.id) || 0)) return res.status(404).json({ error: 'Not found.' });
    res.json({ ok: true });
  });

  const upload = multer({
    storage: multer.diskStorage({
      destination: uploadsDir,
      filename: (req, file, cb) => cb(null, `${randomUUID()}.${UPLOAD_TYPES[file.mimetype]}`),
    }),
    limits: { fileSize: maxUploadMb * 1024 * 1024, files: 1 },
    fileFilter: (req, file, cb) =>
      Object.hasOwn(UPLOAD_TYPES, file.mimetype)
        ? cb(null, true)
        : cb(Object.assign(new Error('Use a JPG, PNG, WebP or GIF image, or an MP4 or WebM video.'), { status: 400 })),
  });
  admin.post('/upload', upload.single('file'), (req, res) => {
    if (!req.file) return res.status(400).json({ error: 'No file was received.' });
    res.json({ url: `/uploads/${req.file.filename}` });
  });

  app.use('/api', (req, res) => res.status(404).json({ error: 'Not found.' }));
  app.use((err, req, res, next) => {
    if (res.headersSent) return next(err);
    if (err.code === 'LIMIT_FILE_SIZE') return res.status(413).json({ error: `That file is over ${maxUploadMb} MB. For long videos, use a YouTube or Vimeo link.` });
    const status = err.status || (err instanceof multer.MulterError ? 400 : 500);
    if (status >= 500) console.error(err);
    res.status(status).json({ error: status >= 500 ? 'Something went wrong on the server.' : err.message });
  });
  return app;
}
