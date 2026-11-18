// Service Worker for Kỷ Yếu A1 Digital Yearbook
const CACHE_NAME = 'a1-yearbook-v3';

const PRECACHE_URLS = [
  './',
  './index.html',
  './main.html',
  './main.css',
  './main.js',
  './swarm-cursors.js',
  './gallery.css',
  './gallery.js',
  './manifest.webmanifest',
  './data/members.json',
  './data/timeline.json',
  './data/memories.json',
  './assets/Logolop.jpeg',
  './assets/Lop.jpg'
];

// Install: precache core app shell
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(PRECACHE_URLS).catch((err) => {
        console.warn('[SW] Precache partial error:', err);
      });
    }).then(() => self.skipWaiting())
  );
});

// Activate: clean up older caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch: Network-First for app shell & code files, Stale-While-Revalidate for heavy static media
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // Bypass external APIs (Firebase RTDB, Turnstile) and cross-origin requests
  if (
    url.hostname.includes('firebase') ||
    url.hostname.includes('turnstile') ||
    url.hostname.includes('challenges.cloudflare.com') ||
    url.origin !== self.location.origin
  ) {
    return;
  }

  // Only handle GET requests
  if (event.request.method !== 'GET') return;
  if (event.request.cache === 'only-if-cached' && event.request.mode !== 'same-origin') return;

  const isAppShellOrCode =
    event.request.mode === 'navigate' ||
    url.pathname === '/' ||
    url.pathname.endsWith('/') ||
    /\.(html|css|js|json|webmanifest)$/i.test(url.pathname);

  if (isAppShellOrCode) {
    const networkFetch = event.request.mode === 'navigate'
      ? fetch(event.request.url, { cache: 'no-cache' })
      : fetch(event.request, { cache: 'no-cache' });

    event.respondWith(
      networkFetch
        .then((networkResponse) => {
          if (event.request.mode === 'navigate' && networkResponse.redirected) {
            return Response.redirect(networkResponse.url, 302);
          }
          if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
            const responseToCache = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, responseToCache);
            });
          }
          return networkResponse;
        })
        .catch(() => caches.match(event.request, { ignoreSearch: true }))
    );
    return;
  }

  const isStaticMedia = url.pathname.includes('/assets/') || url.pathname.includes('/A1/');

  if (isStaticMedia) {
    event.respondWith(
      caches.match(event.request, { ignoreSearch: true }).then((cachedResponse) => {
        const fetchPromise = fetch(event.request).then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
            const responseToCache = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, responseToCache);
            });
          }
          return networkResponse;
        }).catch(() => cachedResponse);

        return cachedResponse || fetchPromise;
      })
    );
  }
});
