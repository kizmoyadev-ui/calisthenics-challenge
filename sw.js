const CACHE_NAME = 'calisthenics-15m-v13';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './src/data/program.js',
  './src/data/kettlebell.js',
  './src/data/lumbar_fatburn.js',
  './src/bw_extra_animations.js',
  './src/kb_animations.js',
  './src/storage.js',
  './src/animator.js',
  './src/app.js',
  './styles.css',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
  './icons/icon.svg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Network-First with Offline Cache Fallback:
// Always loads latest updates immediately when online, while staying 100% offline-capable.
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(event.request, { ignoreSearch: true }).then((c) => c || caches.match('./index.html')))
  );
});
