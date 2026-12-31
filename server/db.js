import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { randomBytes, scryptSync, timingSafeEqual, createHash } from 'node:crypto';
import { cleanContent } from './schema.js';

const DEFAULTS = JSON.parse(fs.readFileSync(new URL('../shared/defaultContent.json', import.meta.url), 'utf8'));
const KEEP_VERSIONS = 50;
const SESSION_MS = 7 * 24 * 60 * 60 * 1000;

const sha256 = (s) => createHash('sha256').update(s).digest('hex');

export function hashPassword(password) {
  const salt = randomBytes(16);
  return `${salt.toString('hex')}:${scryptSync(password, salt, 64).toString('hex')}`;
}
// Checked when the email is unknown, so both cases take the same time.
const DUMMY_HASH = hashPassword(randomBytes(16).toString('hex'));

function passwordMatches(password, stored) {
  const [salt, hash] = stored.split(':');
  return timingSafeEqual(scryptSync(password, Buffer.from(salt, 'hex'), 64), Buffer.from(hash, 'hex'));
}

export function openDb(dataDir) {
  fs.mkdirSync(dataDir, { recursive: true });
  const db = new DatabaseSync(path.join(dataDir, 'cms.db'));
  db.exec(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS versions (
      id INTEGER PRIMARY KEY AUTOINCREMENT, content TEXT NOT NULL, saved_at TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS admins (
      email TEXT PRIMARY KEY, password TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS sessions (
      token TEXT PRIMARY KEY, email TEXT NOT NULL, expires INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS enquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, company TEXT NOT NULL,
      email TEXT NOT NULL, phone TEXT NOT NULL, message TEXT NOT NULL, created_at TEXT NOT NULL,
      is_read INTEGER NOT NULL DEFAULT 0, email_status TEXT NOT NULL DEFAULT 'pending');
  `);

  const api = {
    close: () => db.close(),

    getContent() {
      const row = db.prepare('SELECT id, content FROM versions ORDER BY id DESC LIMIT 1').get();
      // Defaults fill in any top-level part added to the schema after this version was saved.
      return { version: row.id, content: cleanContent({ ...DEFAULTS, ...JSON.parse(row.content) }) };
    },
    saveContent(content) {
      const { lastInsertRowid } = db
        .prepare('INSERT INTO versions (content, saved_at) VALUES (?, ?)')
        .run(JSON.stringify(cleanContent(content)), new Date().toISOString());
      db.prepare('DELETE FROM versions WHERE id <= ?').run(Number(lastInsertRowid) - KEEP_VERSIONS);
      return api.getContent();
    },
    listVersions: () => db.prepare('SELECT id, saved_at FROM versions ORDER BY id DESC').all(),
    restoreVersion(id) {
      const row = db.prepare('SELECT content FROM versions WHERE id = ?').get(id);
      return row ? api.saveContent({ ...DEFAULTS, ...JSON.parse(row.content) }) : null;
    },

    setAdmin(email, password) {
      const e = email.trim().toLowerCase();
      db.prepare('INSERT INTO admins VALUES (?, ?) ON CONFLICT(email) DO UPDATE SET password = excluded.password')
        .run(e, hashPassword(password));
      db.prepare('DELETE FROM sessions WHERE email = ?').run(e);
    },
    checkLogin(email, password) {
      const e = email.trim().toLowerCase();
      const row = db.prepare('SELECT password FROM admins WHERE email = ?').get(e);
      const ok = passwordMatches(password, row ? row.password : DUMMY_HASH);
      return row && ok ? e : null;
    },
    createSession(email) {
      const token = randomBytes(32).toString('base64url');
      db.prepare('DELETE FROM sessions WHERE expires < ?').run(Date.now());
      db.prepare('INSERT INTO sessions VALUES (?, ?, ?)').run(sha256(token), email, Date.now() + SESSION_MS);
      return { token, maxAge: SESSION_MS };
    },
    getSession: (token) =>
      db.prepare('SELECT email FROM sessions WHERE token = ? AND expires > ?').get(sha256(token), Date.now()),
    deleteSession: (token) => db.prepare('DELETE FROM sessions WHERE token = ?').run(sha256(token)),

    addEnquiry: (e) => Number(
      db.prepare('INSERT INTO enquiries (name, company, email, phone, message, created_at) VALUES (?, ?, ?, ?, ?, ?)')
        .run(e.name, e.company, e.email, e.phone, e.message, new Date().toISOString()).lastInsertRowid),
    setEmailStatus: (id, status) => db.prepare('UPDATE enquiries SET email_status = ? WHERE id = ?').run(status, id),
    listEnquiries: () => db.prepare('SELECT * FROM enquiries ORDER BY id DESC LIMIT 1000').all(),
    markEnquiry: (id, read) => db.prepare('UPDATE enquiries SET is_read = ? WHERE id = ?').run(read ? 1 : 0, id).changes,
    deleteEnquiry: (id) => db.prepare('DELETE FROM enquiries WHERE id = ?').run(id).changes,
  };

  if (!db.prepare('SELECT 1 FROM versions LIMIT 1').get()) api.saveContent(DEFAULTS);
  return api;
}
