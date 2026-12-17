// Service worker: works offline after first visit; updates in background.
const CACHE = 'eye-ear-test-v7';
const FILES = ['./', './index.html', './ear.html', './eye.html', './manifest.json', './support-khqr.jpg', './fonts/kantumruy-pro-khmer-400-normal.woff2', './fonts/kantumruy-pro-latin-400-normal.woff2', './fonts/kantumruy-pro-khmer-600-normal.woff2', './fonts/kantumruy-pro-latin-600-normal.woff2', './fonts/kantumruy-pro-khmer-700-normal.woff2', './fonts/kantumruy-pro-latin-700-normal.woff2',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './icons/apple-touch-icon.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(caches.match(r, {ignoreSearch: true}).then(hit => {
    const net = fetch(r).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(r, copy)); }
      return res;
    }).catch(() => hit || (r.mode === 'navigate' ? caches.match('./index.html') : undefined));
    return hit || net;
  }));
});
