import React, { createContext, useContext, useEffect, useState } from 'react';
import defaults from '../../shared/defaultContent.json';

export const API_URL = (
  import.meta.env.VITE_API_URL || (import.meta.env.DEV ? 'http://localhost:4000' : '')
).replace(/\/$/, '');

const CACHE_KEY = 'site-content';
const MAX_WAIT_MS = 2500;
const ContentContext = createContext(defaults);

// Same top-level parts as the defaults, so an outdated cache or a wrong
// response can never leave a component without its data.
const isContent = (c) => Boolean(c) && Object.keys(defaults).every((k) => c[k]);

function readCache() {
  try {
    const cached = JSON.parse(localStorage.getItem(CACHE_KEY));
    return isContent(cached) ? cached : null;
  } catch {
    return null;
  }
}

export function ContentProvider({ children }) {
  const [content, setContent] = useState(() => (API_URL ? readCache() : defaults));

  useEffect(() => {
    if (!API_URL) return undefined;
    let active = true;
    // If the backend is slow or down, show the content built into the site.
    const timer = setTimeout(() => setContent((c) => c || defaults), MAX_WAIT_MS);
    fetch(`${API_URL}/api/content`)
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(`HTTP ${res.status}`))))
      .then((fresh) => {
        if (!isContent(fresh)) throw new Error('Unexpected content');
        if (!active) return;
        setContent(fresh);
        try {
          localStorage.setItem(CACHE_KEY, JSON.stringify(fresh));
        } catch {
          // Storage is full or blocked; the site works without the cache.
        }
      })
      .catch(() => active && setContent((c) => c || defaults));
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, []);

  if (!content) return null;
  return <ContentContext.Provider value={content}>{children}</ContentContext.Provider>;
}

export const useContent = () => useContext(ContentContext);

export const mediaUrl = (url) => (url && url.startsWith('/uploads/') ? `${API_URL}${url}` : url);

export async function sendEnquiry(form) {
  if (!API_URL) throw new Error('The form is not available right now.');
  const res = await fetch(`${API_URL}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(form),
  }).catch(() => {
    throw new Error('We could not send your message.');
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || 'We could not send your message.');
  }
}
