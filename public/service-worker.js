const CACHE_NAME = "pwa-cache-v1";
const OFFLINE_PAGE = "/offline.html";

// List of URLs to cache during install

const ASSETS_TO_CACHE = [
  "/",
  "/index.html",
  OFFLINE_PAGE,
  "/manifest.json",
  "/favicon.ico",
  "/mask_icon.png",
];

// Install event: cache required assets
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
  self.skipWaiting();
});

// Activate event: cleanup old caches
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Fetch event: serve from cache or network
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    fetch(event.request)
      .then((networkResponse) => {
        // Clone response and store in cache
        if (networkResponse && networkResponse.status === 200) {
          const responseClone = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseClone);
          });
        }
        return networkResponse;
      })
      .catch(() => {
        // If network fails, try cache
        return caches.match(event.request).then((cachedResponse) => {
          if (cachedResponse) {
            return cachedResponse;
          }
          // Fallback to offline page for navigations
          if (event.request.mode === "navigate") {
            return caches.match(OFFLINE_PAGE);
          }
          // Return a valid empty Response to avoid errors
          return new Response("Offline", {
            status: 503,
            statusText: "Offline",
          });
        });
      })
  );
});
