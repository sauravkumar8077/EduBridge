const CACHE_NAME = 'edubridge-cache-v1';
const urlsToCache = [
  './',
  './index.html',
  './index.tsx',
  './manifest.json',
  // Google Fonts
  'https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap',
  // Favicon/Icon
  'https://fonts.gstatic.com/s/e/googlematerialsymbols/24/gm_grey/round_lightbulb_auto_fill_wght400_grad0_opsz24.svg',
  // Tailwind CSS CDN
  'https://cdn.tailwindcss.com',
  // ESM.sh imports from importmap
  'https://esm.sh/react@^19.2.3/',
  'https://esm.sh/react@^19.2.3',
  'https://esm.sh/react-dom@^19.2.3/',
  'https://esm.sh/react-router-dom@^7.12.0',
  // Placeholder images for courses (picsum.photos) - these are random, so caching them
  // directly is tricky for consistent images. We'll cache them dynamically.
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Opened cache');
        return cache.addAll(urlsToCache);
      })
      .catch((error) => {
        console.error('Failed to cache during install:', error);
      })
  );
});

self.addEventListener('fetch', (event) => {
  // Only cache GET requests
  if (event.request.method !== 'GET') {
    return;
  }

  // Intercept requests for images from picsum.photos for dynamic caching
  const picsumUrl = 'https://picsum.photos/';
  if (event.request.url.startsWith(picsumUrl)) {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const cachedResponse = await cache.match(event.request);
        if (cachedResponse) {
          return cachedResponse;
        }
        const networkResponse = await fetch(event.request);
        // Only cache successful responses
        if (networkResponse && networkResponse.ok) {
          cache.put(event.request, networkResponse.clone());
        }
        return networkResponse;
      }).catch(() => {
        // Fallback for image could be a generic offline image
        // For simplicity, we're not providing a specific image fallback here
        // The browser will show a broken image icon if offline and not cached.
        console.warn('Network request failed for picsum.photos image and not in cache:', event.request.url);
        return new Response(null, { status: 503, statusText: 'Service Unavailable' });
      })
    );
    return;
  }

  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // Cache hit - return response
        if (response) {
          return response;
        }

        // No cache hit - fetch from network
        return fetch(event.request).then((networkResponse) => {
          // Check if we received a valid response
          if (!networkResponse || networkResponse.status !== 200 || networkResponse.type !== 'basic') {
            return networkResponse;
          }

          // IMPORTANT: Clone the response. A response is a stream
          // and can only be consumed once. We must consume it once to cache it
          // and once to return it to the browser.
          const responseToCache = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseToCache);
          });
          return networkResponse;
        });
      })
      .catch((error) => {
        console.error('Fetch failed for:', event.request.url, error);
        // Provide a fallback for offline experience for main documents
        if (event.request.mode === 'navigate') {
          return caches.match('./index.html'); // Serve offline page for navigation requests
        }
        // For other types of requests, you might return a generic error or null
        return new Response('Offline Content Not Available', { status: 503, statusText: 'Service Unavailable' });
      })
  );
});

self.addEventListener('activate', (event) => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            console.log('Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});