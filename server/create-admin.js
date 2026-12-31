// Creates an admin, or resets the password if the email already exists.
import path from 'node:path';
import { randomBytes } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { openDb } from './db.js';

const email = process.argv[2];
if (!email || !email.includes('@')) {
  console.error('Usage: npm run create-admin -- you@example.com');
  process.exit(1);
}
const password = randomBytes(12).toString('base64url');
const db = openDb(path.resolve(fileURLToPath(new URL('.', import.meta.url)), process.env.DATA_DIR || 'data'));
db.setAdmin(email, password);
db.close();
console.log(`Admin:    ${email}\nPassword: ${password}\nChange it under Account after signing in.`);
