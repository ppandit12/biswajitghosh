import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createApp } from '../app.js';
import { openDb } from '../db.js';

const ORIGIN = 'https://site.test';

async function start(t, sendMail = null) {
  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'cms-'));
  const db = openDb(dataDir);
  db.setAdmin('admin@site.test', 'correct horse battery');
  const app = createApp({ db, sendMail, dataDir, origins: [ORIGIN], maxUploadMb: 1 });
  const server = await new Promise((r) => { const s = app.listen(0, '127.0.0.1', () => r(s)); });
  t.after(async () => {
    server.closeAllConnections();
    await new Promise((r) => server.close(r));
    db.close();
    fs.rmSync(dataDir, { recursive: true, force: true });
  });
  const base = `http://127.0.0.1:${server.address().port}`;
  let cookie = '';
  const call = (method, url, body, headers = {}) =>
    fetch(base + url, {
      method,
      headers: { cookie, 'X-CMS': '1', ...(body && !(body instanceof FormData) ? { 'Content-Type': 'application/json' } : {}), ...headers },
      body: body instanceof FormData ? body : body && JSON.stringify(body),
    });
  const login = async () => {
    const res = await call('POST', '/api/admin/login', { email: 'Admin@site.test', password: 'correct horse battery' });
    assert.equal(res.status, 200);
    cookie = res.headers.get('set-cookie').split(';')[0];
  };
  return { db, call, login };
}

test('public content is served, with CORS only for the website', async (t) => {
  const { call } = await start(t);
  const res = await call('GET', '/api/content', null, { origin: ORIGIN });
  assert.equal(res.headers.get('access-control-allow-origin'), ORIGIN);
  assert.equal((await res.json()).site.fullName, 'Biswajit Ghosh');
  const other = await call('GET', '/api/content', null, { origin: 'https://evil.test' });
  assert.equal(other.headers.get('access-control-allow-origin'), null);
});

test('admin API needs a sign-in and the CMS header', async (t) => {
  const { call, login } = await start(t);
  for (const url of ['/start', '/enquiries', '/versions']) assert.equal((await call('GET', `/api/admin${url}`)).status, 401);
  assert.equal((await call('PUT', '/api/admin/content', {})).status, 401);
  assert.equal((await call('POST', '/api/admin/upload', new FormData())).status, 401);
  assert.equal((await call('POST', '/api/admin/login', { email: 'admin@site.test', password: 'nope' })).status, 401);
  await login();
  assert.equal((await call('GET', '/api/admin/start')).status, 200);
  assert.equal((await call('POST', '/api/admin/logout', null, { 'X-CMS': '' })).status, 403);
  await call('POST', '/api/admin/logout');
  assert.equal((await call('GET', '/api/admin/start')).status, 401);
});

test('edits are saved, cleaned, protected from overwrites and can be restored', async (t) => {
  const { call, login } = await start(t);
  await login();
  const { version, content } = await (await call('GET', '/api/admin/start')).json();
  content.pages.home.push({ type: 'video', heading: 'Showreel', video: 'javascript:alert(1)' }, { type: 'bogus' });
  content.caseStudies.push({ title: 'My New Film' });
  const saved = await call('PUT', '/api/admin/content', { version, content });
  assert.equal(saved.status, 200);

  const live = await (await call('GET', '/api/content')).json();
  const added = live.pages.home.at(-1);
  assert.equal(added.heading, 'Showreel');
  assert.equal(added.video, '');
  assert.equal(live.caseStudies.at(-1).slug, 'my-new-film');
  assert.deepEqual(live.caseStudies.at(-1).tools, []);

  assert.equal((await call('PUT', '/api/admin/content', { version, content })).status, 409);
  assert.equal((await call('PUT', '/api/admin/content', { version: version + 1, content: {} })).status, 400);
  assert.equal((await call('POST', `/api/admin/versions/${version}/restore`)).status, 200);
  assert.equal((await (await call('GET', '/api/content')).json()).caseStudies.length, 6);
});

test('enquiries are stored and emailed; bots and bad input are not', async (t) => {
  const sent = [];
  const { call, db } = await start(t, async (e) => { sent.push(e); });
  assert.equal((await call('POST', '/api/contact', { name: 'A', email: 'bad' })).status, 400);
  assert.equal((await call('POST', '/api/contact', { name: 'Bot', email: 'b@b.co', website: 'x' })).status, 200);
  assert.equal((await call('POST', '/api/contact', { name: 'Asha\r\nBcc: x', email: 'asha@example.com', message: 'Hi' })).status, 200);
  await new Promise((r) => setTimeout(r, 20));
  assert.equal(sent.length, 1);
  assert.equal(sent[0].name, 'Asha Bcc: x');
  assert.equal(db.listEnquiries()[0].email_status, 'sent');
});

test('a failed email keeps the enquiry', async (t) => {
  t.mock.method(console, 'error', () => {});
  const { call, db } = await start(t, async () => { throw new Error('smtp down'); });
  assert.equal((await call('POST', '/api/contact', { name: 'Asha', email: 'asha@example.com' })).status, 200);
  await new Promise((r) => setTimeout(r, 20));
  assert.equal(db.listEnquiries()[0].email_status, 'failed');
});

test('contact form and login are rate limited', async (t) => {
  const { call } = await start(t);
  const run = async (n, url, body) => { let s; for (let i = 0; i < n; i += 1) s = (await call('POST', url, body)).status; return s; };
  assert.equal(await run(6, '/api/contact', { name: 'A', email: 'a@a.co' }), 429);
  assert.equal(await run(11, '/api/admin/login', { email: 'a@a.co', password: 'x' }), 429);
});

test('uploads accept media only, within the size limit', async (t) => {
  const { call, login } = await start(t);
  await login();
  const send = (type, size) => {
    const fd = new FormData();
    fd.append('file', new Blob([new Uint8Array(size)], { type }), 'x.html');
    return call('POST', '/api/admin/upload', fd);
  };
  const ok = await send('video/mp4', 2000);
  const { url } = await ok.json();
  assert.match(url, /^\/uploads\/[\w-]+\.mp4$/);
  assert.equal((await call('GET', url, null, { Range: 'bytes=0-99' })).status, 206);
  assert.equal((await send('text/html', 10)).status, 400);
  assert.equal((await send('image/png', 1024 * 1024 + 1)).status, 413);
});

test('changing the password needs the current one', async (t) => {
  const { call, login, db } = await start(t);
  await login();
  assert.equal((await call('POST', '/api/admin/password', { current: 'wrong', next: 'a much longer one' })).status, 400);
  assert.equal((await call('POST', '/api/admin/password', { current: 'correct horse battery', next: 'short' })).status, 400);
  assert.equal((await call('POST', '/api/admin/password', { current: 'correct horse battery', next: 'a much longer one' })).status, 200);
  assert.ok(db.checkLogin('admin@site.test', 'a much longer one'));
});
