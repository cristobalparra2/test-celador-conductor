// Service worker de la PWA «Test Celador Conductor».
// La app en sí vive en ../www/ (la misma que llevan el APK y el IPA):
// esta PWA la carga desde ahí, así que cualquier cambio publicado en www
// se refleja solo en la PWA al abrirla con internet, sin reinstalar nada.
// Sin internet funciona desde la caché tras la primera carga.
const CACHE = 'tcc-pwa-v1';
const PRECACHE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon.svg',
  './icon-maskable.svg',
  '../www/index.html',
  '../www/sync-config.js',
  '../www/data/preguntas.js',
  '../www/data/examenes.js',
  '../www/data/derogadas-sindicatos.js',
  '../www/data/anuladas-por-tema.js',
  '../www/data/previsibles.js',
  '../www/data/temario.js',
  '../www/data/tarjetas.js'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    // Uno a uno: si un archivo falla, el resto sigue quedando en caché.
    await Promise.allSettled(PRECACHE.map(url => cache.add(url)));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

function esRedPrimero(url, request) {
  // La carcasa PWA, la app (www/index.html) y la config de sincronización:
  // siempre la versión más reciente si hay internet.
  return request.mode === 'navigate'
    || url.pathname.endsWith('/app/')
    || url.pathname.endsWith('/app/index.html')
    || url.pathname.endsWith('/www/index.html')
    || url.pathname.endsWith('/www/sync-config.js');
}

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  // Solo mismo origen: Supabase y el resto van directos a la red.
  if (url.origin !== self.location.origin) return;
  // Solo la PWA y la app compartida; reset.html y demás, sin tocar.
  if (!url.pathname.includes('/app/') && !url.pathname.includes('/www/')) return;

  if (esRedPrimero(url, request)) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const fresh = await fetch(request);
        if (fresh.ok) cache.put(request, fresh.clone());
        return fresh;
      } catch (e) {
        const cached = await cache.match(request, { ignoreSearch: true })
          || await cache.match('./index.html');
        if (cached) return cached;
        throw e;
      }
    })());
    return;
  }

  // Datos e iconos: caché primero y actualización en segundo plano
  // (stale-while-revalidate). Al abrir la siguiente vez ya está lo nuevo.
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(request, { ignoreSearch: true });
    const network = fetch(request).then(fresh => {
      if (fresh.ok) cache.put(request, fresh.clone());
      return fresh;
    }).catch(() => null);
    if (cached) {
      event.waitUntil(network);
      return cached;
    }
    const fresh = await network;
    if (fresh) return fresh;
    throw new Error('Sin conexión y sin copia en caché: ' + url.pathname);
  })());
});
