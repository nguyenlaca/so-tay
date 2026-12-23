// Ưu tiên bản mới trên mạng, mất mạng thì dùng bản đã lưu.
const CACHE = 'so-tay-3';
const FILES = ['./','index.html','style.css','app.js','manifest.webmanifest','icons/icon-192.png','fonts/lora-latin-600.woff2','fonts/lora-vietnamese-600.woff2','fonts/hand-latin-400.woff2','fonts/hand-vietnamese-400.woff2','fonts/latin-400.woff2','fonts/latin-600.woff2','fonts/vietnamese-400.woff2','fonts/vietnamese-600.woff2'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('so-tay-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const c = r.clone(); e.waitUntil(caches.open(CACHE).then(x => x.put(e.request, c))); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
