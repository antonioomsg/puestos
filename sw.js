// Guarda la aplicación para abrirla sin cobertura. El mapa y el relieve van en IndexedDB.
const V = 'puestos-41183514fde4';
const FICHEROS = ['./','index.html','app.6e923d312093.bin','manifest.webmanifest','icons/icono-192.png','icons/icono-512.png'];
const PIEZA = 'app.6e923d312093.bin';
self.addEventListener('install', (e) => e.waitUntil((async () => {
  const c = await caches.open(V);
  await c.addAll(FICHEROS.map((f) => new Request(f, { cache: 'reload' })));
  // Si el servidor mezcla versiones, no se instala: se queda la anterior entera.
  for (const f of ['./', 'index.html']) if (!(await (await c.match(f)).text()).includes(PIEZA)) { await caches.delete(V); throw new Error('versiones mezcladas'); }
  await self.skipWaiting();
})()));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('puestos-') && k !== V).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true, cacheName: V }).then((r) => r || fetch(e.request)));
});
