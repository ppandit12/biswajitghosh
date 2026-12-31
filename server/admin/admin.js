const app = document.getElementById('app');
const toastEl = document.getElementById('toast');
let state = null; // { email, schema, sectionTypes, version, content, ... }
let view = 'enquiries';
let dirty = false;
let nextId = 0;
const openItems = new WeakSet();

// Builds elements with textContent only, so saved text can never run as HTML.
function h(tag, props = {}, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v === undefined || v === null || v === false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'class') el.className = v;
    else if (k in el && k !== 'list') el[k] = v;
    else el.setAttribute(k, v);
  }
  el.append(...children.flat().filter((c) => c !== null && c !== undefined && c !== false));
  return el;
}

function toast(message, bad = false) {
  toastEl.textContent = message;
  toastEl.className = `show${bad ? ' bad' : ''}`;
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => { toastEl.className = ''; }, bad ? 7000 : 3000);
}

async function api(method, url, body) {
  const res = await fetch(`/api/admin${url}`, {
    method,
    headers: { 'X-CMS': '1', ...(body ? { 'Content-Type': 'application/json' } : {}) },
    body: body && JSON.stringify(body),
  }).catch(() => { throw new Error('Could not reach the server.'); });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(data.error || 'Something went wrong.'), { status: res.status });
  return data;
}
const attempt = (fn) => async (...args) => {
  try { return await fn(...args); } catch (err) { toast(err.message, true); }
};

function setDirty(value) {
  dirty = value;
  const save = document.getElementById('save');
  if (save) { save.disabled = !value; save.textContent = value ? 'Save changes' : 'Saved'; }
}
window.addEventListener('beforeunload', (e) => { if (dirty) e.preventDefault(); });

// ---- Form fields ----
const blank = (field) => {
  switch (field.type) {
    case 'bool': return false;
    case 'lines': case 'list': case 'sections': return [];
    case 'group': return blankFields(field.fields);
    case 'select': case 'color': return field.default;
    default: return '';
  }
};
const blankFields = (fields) => Object.fromEntries(Object.entries(fields).map(([k, f]) => [k, blank(f)]));

function fieldEl(field, obj, key) {
  if (field.type === 'group') {
    return h('fieldset', { class: 'group' }, h('legend', {}, field.label), fieldsEl(field.fields, obj[key]));
  }
  if (field.type === 'list') return listEl(field, obj[key]);
  if (field.type === 'sections') return sectionsEl(field, obj[key]);

  const id = `f${(nextId += 1)}`;
  const help = field.help && h('p', { class: 'help', id: `${id}h` }, field.help);
  const set = (v) => { obj[key] = v; setDirty(true); };
  const aria = help ? { 'aria-describedby': `${id}h` } : {};
  const label = h('label', { htmlFor: id }, field.label);
  let input;
  switch (field.type) {
    case 'bool':
      return h('div', { class: 'field check' },
        h('input', { id, type: 'checkbox', checked: obj[key], onchange: (e) => set(e.target.checked) }), label);
    case 'textarea':
      input = h('textarea', { id, value: obj[key], rows: obj[key].length > 160 ? 5 : 2, ...aria, oninput: (e) => set(e.target.value) });
      break;
    case 'lines':
      input = h('textarea', { id, value: obj[key].join('\n'), rows: Math.max(3, obj[key].length + 1), ...aria, oninput: (e) => set(e.target.value.split('\n')) });
      break;
    case 'select':
      input = h('select', { id, ...aria, onchange: (e) => set(e.target.value) },
        field.options.map((o) => h('option', { value: o, selected: o === obj[key] }, o.replace(/^tile_/, '').replace(/_/g, ' '))));
      break;
    case 'color':
      input = h('input', { id, type: 'color', value: obj[key], oninput: (e) => set(e.target.value) });
      break;
    case 'image': case 'video':
      input = mediaEl(field, id, obj, key, set, aria);
      break;
    default:
      input = h('input', { id, type: 'text', value: obj[key], ...aria, oninput: (e) => set(e.target.value) });
  }
  return h('div', { class: 'field' }, label, input, help);
}
const fieldsEl = (fields, obj) => Object.entries(fields).map(([k, f]) => fieldEl(f, obj, k));

function mediaEl(field, id, obj, key, set, aria) {
  const isVideo = field.type === 'video';
  const preview = h('div', { class: 'media' });
  const showPreview = () => {
    const url = obj[key];
    if (url && isVideo && url.startsWith('/uploads/')) preview.replaceChildren(h('video', { src: url, controls: true, preload: 'metadata' }));
    else if (url && !isVideo) preview.replaceChildren(h('img', { src: url, alt: 'Current image' }));
    else preview.replaceChildren();
  };
  const input = h('input', {
    id, type: 'text', value: obj[key], placeholder: 'https://…', ...aria,
    oninput: (e) => set(e.target.value.trim()), onchange: showPreview,
  });
  const button = h('button', { type: 'button', onclick: () => file.click() }, 'Upload file');
  const file = h('input', {
    type: 'file', hidden: true, accept: isVideo ? 'video/mp4,video/webm' : 'image/jpeg,image/png,image/webp,image/gif',
    onchange: attempt(async () => {
      if (!file.files[0]) return;
      button.disabled = true;
      try {
        const { url } = await upload(file.files[0], (pct) => { button.textContent = `Uploading ${pct}%`; });
        input.value = url;
        set(url);
        showPreview();
        toast('Uploaded. Save changes to publish it.');
      } finally {
        button.disabled = false;
        button.textContent = 'Upload file';
        file.value = '';
      }
    }),
  });
  showPreview();
  return h('div', { class: 'items' }, input, h('div', { class: 'row' }, button, file, h('span', { class: 'help' }, `Up to ${state.maxUploadMb} MB`)), preview);
}

// XMLHttpRequest because fetch cannot report upload progress.
function upload(file, onProgress) {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    const body = new FormData();
    body.append('file', file);
    xhr.open('POST', '/api/admin/upload');
    xhr.setRequestHeader('X-CMS', '1');
    xhr.responseType = 'json';
    xhr.upload.onprogress = (e) => { if (e.lengthComputable) onProgress(Math.round((e.loaded / e.total) * 100)); };
    xhr.onload = () => (xhr.status === 200 ? resolve(xhr.response) : reject(new Error(xhr.response?.error || 'Upload failed.')));
    xhr.onerror = () => reject(new Error('Upload failed. Check your connection.'));
    xhr.send(body);
  });
}

// A reorderable list of collapsible items. `redraw` replaces only this list.
function itemsEl(arr, { title, body, extra }, redraw) {
  return arr.map((item, i) => {
    const name = title(item) || 'Untitled';
    const open = openItems.has(item);
    const change = (fn) => () => { fn(); setDirty(true); redraw(); };
    const move = (to) => change(() => arr.splice(to, 0, arr.splice(i, 1)[0]));
    return h('div', { class: `item${item.visible === false ? ' off' : ''}` },
      h('div', { class: 'head' },
        h('button', {
          type: 'button', class: 'toggle', 'aria-expanded': String(open),
          onclick: () => { if (open) openItems.delete(item); else openItems.add(item); redraw(); },
        }, `${open ? '▾' : '▸'} ${name}`),
        extra && extra(item, change),
        h('button', { type: 'button', disabled: i === 0, onclick: move(i - 1), 'aria-label': `Move ${name} up` }, '↑'),
        h('button', { type: 'button', disabled: i === arr.length - 1, onclick: move(i + 1), 'aria-label': `Move ${name} down` }, '↓'),
        h('button', {
          type: 'button', class: 'danger', 'aria-label': `Delete ${name}`,
          onclick: () => { if (confirm(`Delete “${name}”?`)) change(() => arr.splice(i, 1))(); },
        }, 'Delete')),
      open && h('div', { class: 'inner' }, body(item)));
  });
}

function listEl(field, arr) {
  const box = h('div', { class: 'items' });
  const draw = () => box.replaceChildren(
    h('div', { class: 'label' }, field.label),
    ...itemsEl(arr, { title: (it) => it[field.titleKey], body: (it) => fieldsEl(field.fields, it) }, draw),
    h('div', { class: 'add' }, h('button', {
      type: 'button',
      onclick: () => { const it = blankFields(field.fields); arr.push(it); openItems.add(it); setDirty(true); draw(); },
    }, '+ Add')));
  draw();
  return box;
}

function sectionsEl(field, arr) {
  const box = h('div', { class: 'items' });
  const types = state.sectionTypes;
  const draw = () => {
    const select = h('select', { 'aria-label': 'Type of section to add' },
      Object.entries(types).map(([k, t]) => h('option', { value: k }, t.label)));
    box.replaceChildren(
      h('p', { class: 'muted' }, 'Sections appear on the page in this order.'),
      ...itemsEl(arr, {
        title: (s) => {
          const text = (s.heading || s.headline || '').replace(/\*\*/g, '').replace(/\s+/g, ' ');
          return types[s.type].label + (text ? `: ${text}` : '');
        },
        body: (s) => (Object.keys(types[s.type].fields).length
          ? fieldsEl(types[s.type].fields, s)
          : h('p', { class: 'muted' }, 'This section fills itself from the lists in the menu.')),
        extra: (s, change) => h('button', { type: 'button', onclick: change(() => { s.visible = !s.visible; }) }, s.visible ? 'Hide' : 'Show'),
      }, draw),
      h('div', { class: 'add' }, select, h('button', {
        type: 'button',
        onclick: () => {
          const s = { id: `s-${Date.now()}`, type: select.value, visible: true, ...blankFields(types[select.value].fields) };
          arr.push(s); openItems.add(s); setDirty(true); draw();
        },
      }, '+ Add section')));
  };
  draw();
  return box;
}

// ---- Screens ----
function menu() {
  const { schema } = state;
  const items = [['enquiries', 'Enquiries']];
  for (const [k, p] of Object.entries(schema.pages.fields)) items.push([`pages.${k}`, p.label]);
  items.push(null);
  for (const [k, f] of Object.entries(schema)) if (k !== 'pages') items.push([k, f.label]);
  items.push(null, ['history', 'History'], ['account', 'Account']);
  return items;
}

const save = attempt(async () => {
  const button = document.getElementById('save');
  button.disabled = true;
  try {
    Object.assign(state, await api('PUT', '/content', { version: state.version, content: state.content }));
    setDirty(false);
    render();
    toast('Saved. The website is updated.');
  } catch (err) {
    button.disabled = false;
    throw err;
  }
});

function render() {
  const items = menu();
  const title = items.find((i) => i && i[0] === view)[1];
  const body = h('div', { class: 'body' });
  const editing = !['enquiries', 'history', 'account'].includes(view);
  app.replaceChildren(h('div', { class: 'layout' },
    h('nav', { class: 'side', 'aria-label': 'CMS' },
      h('strong', {}, state.content.site.fullName || 'Website'),
      items.map((i) => (i
        ? h('button', { type: 'button', class: i[0] === view ? 'on' : '', 'aria-current': i[0] === view ? 'page' : null, onclick: () => { view = i[0]; render(); scrollTo(0, 0); } }, i[1])
        : h('hr'))),
      state.siteUrl && h('a', { href: state.siteUrl, target: '_blank', rel: 'noopener' }, 'View website ↗')),
    h('main', { class: 'main' },
      h('div', { class: 'bar' }, h('h1', {}, title),
        (editing || dirty) && h('button', { type: 'button', id: 'save', class: 'primary', onclick: save })),
      body)));
  setDirty(dirty);

  if (view === 'enquiries') return enquiries(body);
  if (view === 'history') return history(body);
  if (view === 'account') return account(body);
  const [key, sub] = view.split('.');
  body.append(sub
    ? fieldEl(state.schema.pages.fields[sub], state.content.pages, sub)
    : fieldEl(state.schema[key], state.content, key));
}

const when = (iso) => new Date(iso).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' });

const enquiries = attempt(async (body) => {
  const rows = await api('GET', '/enquiries');
  const notes = { pending: 'Email: sending', sent: 'Email: sent', failed: 'Email: failed to send', 'not configured': 'Email: not set up' };
  const reload = (fn) => attempt(async () => { await fn(); body.replaceChildren(); await enquiries(body); });
  body.append(
    ...(state.emailReady ? [] : [h('p', { class: 'error' }, 'Email is not set up on the server, so enquiries are only saved here.')]),
    ...(rows.length ? [] : [h('p', { class: 'muted' }, 'No enquiries yet. Messages from the website form will appear here.')]),
    ...rows.map((r) => h('article', { class: `item enquiry${r.is_read ? '' : ' unread'}` },
      h('div', {}, h('strong', {}, r.name), r.company && ` · ${r.company}`),
      h('div', { class: 'row' }, h('a', { href: `mailto:${encodeURIComponent(r.email)}` }, r.email), r.phone && h('span', {}, r.phone)),
      r.message && h('p', {}, r.message),
      h('div', { class: 'row' },
        h('span', { class: r.email_status === 'failed' ? 'error' : 'muted' }, `${when(r.created_at)} · ${notes[r.email_status] || r.email_status}`),
        h('button', { type: 'button', onclick: reload(() => api('PATCH', `/enquiries/${r.id}`, { read: !r.is_read })) }, r.is_read ? 'Mark unread' : 'Mark read'),
        h('button', { type: 'button', class: 'danger', onclick: () => { if (confirm(`Delete the enquiry from ${r.name}?`)) reload(() => api('DELETE', `/enquiries/${r.id}`))(); } }, 'Delete')))));
});

const history = attempt(async (body) => {
  const rows = await api('GET', '/versions');
  body.append(
    h('p', { class: 'muted' }, 'Every save is kept here (the latest 50). Restoring publishes that version straight away.'),
    ...rows.map((v, i) => h('div', { class: 'item head' },
      h('span', { class: 'toggle' }, when(v.saved_at)),
      i === 0 ? h('span', { class: 'muted' }, 'Live now') : h('button', {
        type: 'button',
        onclick: attempt(async () => {
          if (!confirm(`Restore the version from ${when(v.saved_at)}?${dirty ? ' Your unsaved changes will be lost.' : ''}`)) return;
          Object.assign(state, await api('POST', `/versions/${v.id}/restore`));
          dirty = false;
          render();
          toast('Restored. The website is updated.');
        }),
      }, 'Restore'))));
});

function account(body) {
  const current = h('input', { id: 'cur', type: 'password', autocomplete: 'current-password', required: true });
  const next = h('input', { id: 'new', type: 'password', autocomplete: 'new-password', required: true, minLength: 12 });
  body.append(
    h('p', {}, `Signed in as ${state.email}`),
    h('form', {
      class: 'group',
      onsubmit: attempt(async (e) => {
        e.preventDefault();
        await api('POST', '/password', { current: current.value, next: next.value });
        e.target.reset();
        toast('Password changed.');
      }),
    },
    h('div', { class: 'field' }, h('label', { htmlFor: 'cur' }, 'Current password'), current),
    h('div', { class: 'field' }, h('label', { htmlFor: 'new' }, 'New password (at least 12 characters)'), next),
    h('div', {}, h('button', { class: 'primary' }, 'Change password'))),
    h('div', {}, h('button', {
      type: 'button',
      onclick: attempt(async () => {
        if (dirty && !confirm('Sign out and lose your unsaved changes?')) return;
        await api('POST', '/logout');
        dirty = false;
        login();
      }),
    }, 'Sign out')));
}

let stopLogin = () => {}; // removes the login page's pointer listener

function login() {
  state = null;
  stopLogin();
  const art = (id) => document.getElementById(id).content.cloneNode(true);
  const email = h('input', { id: 'email', type: 'email', autocomplete: 'username', required: true });
  const password = h('input', { id: 'password', type: 'password', autocomplete: 'current-password', required: true });
  const error = h('p', { class: 'error', role: 'alert', hidden: true });
  const button = h('button', { class: 'primary' }, 'Sign in');
  const peek = h('button', {
    type: 'button', class: 'peek', 'aria-pressed': 'false', 'aria-label': 'Show password',
    onclick: () => {
      const show = password.type === 'password';
      password.type = show ? 'text' : 'password';
      peek.textContent = show ? 'Hide' : 'Show';
      peek.setAttribute('aria-pressed', String(show));
      password.focus();
      react();
    },
  }, 'Show');
  const form = h('form', {
    class: 'login',
    onsubmit: async (e) => {
      e.preventDefault();
      error.hidden = true;
      button.disabled = true;
      button.textContent = 'Signing in…';
      try {
        await api('POST', '/login', { email: email.value, password: password.value });
        mood('happy');
        await Promise.all([start(), new Promise((done) => { setTimeout(done, still ? 0 : 700); })]);
        stopLogin();
        render();
      } catch (err) {
        error.textContent = err.message;
        error.hidden = false;
        button.disabled = false;
        button.textContent = 'Sign in';
        mood('sad');
        password.select();
      }
    },
  },
  art('login-tv'),
  h('h1', {}, 'Welcome back'),
  h('p', { class: 'muted' }, 'Sign in to edit your website.'),
  h('div', { class: 'field' }, h('label', { htmlFor: 'email' }, 'Email'), email),
  h('div', { class: 'field' }, h('label', { htmlFor: 'password' }, 'Password'), h('div', { class: 'secret' }, password, peek)),
  error,
  button);
  const page = h('div', { class: 'welcome' }, art('login-art'), h('span', { class: 'brand' }, 'Biswajit.'), form);

  // The TV watches the pointer and the email field, and looks away from the password.
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tv = form.querySelector('.tv');
  const pupils = tv.querySelectorAll('.pupil');
  const floats = page.querySelectorAll('.float');
  const look = (x, y) => pupils.forEach((p) => { p.style.transform = `translate(${x * 4}px, ${y * 4}px)`; });
  const mood = (name) => {
    tv.classList.remove('sad', 'happy');
    void tv.getBoundingClientRect(); // restarts the animation if the mood repeats
    if (name) tv.classList.add(name);
  };
  const react = () => {
    const secret = document.activeElement === password;
    tv.classList.toggle('shy', secret && password.type === 'password');
    tv.classList.toggle('wink', secret && password.type === 'text');
    if (document.activeElement === email) look(Math.min(email.value.length / 14, 2) - 1, 1);
    else if (secret) look(0, 1);
  };
  form.addEventListener('focusin', react);
  form.addEventListener('focusout', () => setTimeout(react));
  form.addEventListener('input', () => { mood(); react(); });

  const onMove = (e) => {
    const box = tv.getBoundingClientRect();
    const dx = e.clientX - (box.left + box.width * 0.42);
    const dy = e.clientY - (box.top + box.height * 0.55);
    const far = Math.max(Math.hypot(dx, dy), 60);
    look(dx / far, dy / far);
    if (still) return;
    const mx = (e.clientX / innerWidth - 0.5) * 2;
    const my = (e.clientY / innerHeight - 0.5) * 2;
    floats.forEach((f) => { f.style.translate = `${mx * f.dataset.depth}px ${my * f.dataset.depth}px`; });
  };
  window.addEventListener('pointermove', onMove);
  stopLogin = () => window.removeEventListener('pointermove', onMove);

  app.replaceChildren(page);
  email.focus();
}

async function start() {
  state = await api('GET', '/start');
}
start().then(render).catch((err) => { login(); if (err.status !== 401) toast(err.message, true); });
