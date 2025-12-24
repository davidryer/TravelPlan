/* TravelPlan: minimal offline-friendly asset cache.
   Intentionally small + predictable (no runtime routing). */

const CACHE_NAME = 'travelplan-static-v1';

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      // Best-effort pre-cache: app shell. (Hash-named assets will be cached on first fetch.)
      await cache.addAll(['/']);
      self.skipWaiting();
    })(),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)));
      self.clients.claim();
    })(),
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match(req);
      if (cached) return cached;

      try {
        const res = await fetch(req);
        // Cache successful same-origin GETs.
        if (res.ok && new URL(req.url).origin === self.location.origin) {
          cache.put(req, res.clone());
        }
        return res;
      } catch (err) {
        // Offline fallback: try root shell.
        const fallback = await cache.match('/');
        if (fallback) return fallback;
        throw err;
      }
    })(),
  );
});

