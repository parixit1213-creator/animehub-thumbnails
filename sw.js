const CACHE = 'animehub-creator-os-v7';
const CORE = [
  './',
  './index.html',
  './assets/style.css',
  './assets/live-channel.css',
  './assets/command-center.css',
  './assets/app.js',
  './assets/command-center.js',
  './assets/live-channel.js',
  './assets/intelligence.js',
  './assets/anime-universe.js',
  './manifest.webmanifest',
  './data/analytics-snapshot.json',
  './data/channel-performance-snapshot.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then(async (cache) => {
      await Promise.all(CORE.map(async (url) => {
        try { await cache.add(url); } catch (error) { /* Keep install resilient if one optional asset is unavailable. */ }
      }));
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request).then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put('./index.html', copy));
        }
        return response;
      }).catch(() => caches.match('./index.html'))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(request, copy));
        }
        return response;
      });
    })
  );
});
