// Guarda la app completa para usarla sin internet. Cambia CACHE al publicar cambios.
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
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});
