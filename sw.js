/* Bestiario Maple Classic — service worker
   App shell + datos: cache-first con actualización en segundo plano,
   para consultar sin conexión lo ya cargado. */
const CACHE = 'bestiario-v12';
const CORE = [
  './', './index.html', './app.js', './manifest.json',
  './assets/icon-192.png', './assets/icon-512.png', './assets/banner.jpg',
  './data/monsters.json', './data/items.json', './data/monster_drops.json',
  './data/maps.json', './data/monster_maps.json', './data/regions.json',
  './data/market_prices.json', './data/sources.json', './data/locations.json'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(
    ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  const isDoc = e.request.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('index.html');
  if (isDoc) {
    /* Documentos: red primero — el encabezado y la app nunca se quedan viejos. */
    e.respondWith(
      fetch(e.request).then(r => {
        if (r && r.ok && url.origin === location.origin) {
          const copy = r.clone();
          caches.open(CACHE).then(c => c.put(e.request, copy));
        }
        return r;
      }).catch(() => caches.match(e.request))
    );
    return;
  }
  e.respondWith(
    caches.match(e.request).then(hit => {
      const net = fetch(e.request).then(r => {
        if (r && r.ok && url.origin === location.origin) {
          const copy = r.clone();
          caches.open(CACHE).then(c => c.put(e.request, copy));
        }
        return r;
      }).catch(() => hit);
      return hit || net;
    })
  );
});
