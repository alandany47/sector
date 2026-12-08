// Guarda la app completa para usarla sin internet. Con internet siempre pide la versión nueva.
const CACHE = 'sector-v1';
self.addEventListener('install', e => e.waitUntil((async () => {
  const files = await (await fetch('files.json')).json();
  await (await caches.open(CACHE)).addAll(files);
  self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k);
  self.clients.claim();
})()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok && new URL(e.request.url).origin === location.origin) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
