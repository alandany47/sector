// red primero, caché si no hay internet
const CACHE = 'sector-v2';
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
  const local = new URL(e.request.url).origin === location.origin;
  // sin no-cache el navegador sirve CSS/JS viejos de su caché HTTP
  e.respondWith(fetch(e.request, local ? { cache: 'no-cache' } : undefined).then(r => {
    if (r.ok && local) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
