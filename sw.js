const CACHE_NAME = "purbo-atakora-v1";

const FILES_TO_CACHE = [
  "/purbo-atakora-app/",
  "/purbo-atakora-app/index.html",
  "/purbo-atakora-app/manifest.json",
  "/purbo-atakora-app/icon-192(1).png",
  "/purbo-atakora-app/icon-512(1).png",
  "/purbo-atakora-app/purbo-atakora-village(1).jpg"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(FILES_TO_CACHE);
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys
          .filter(key => key !== CACHE_NAME)
          .map(key => caches.delete(key))
      );
    })
  );
  self.clients.claim();
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    caches.match(event.request).then(cached => {
      if (cached) return cached;

      return fetch(event.request).then(response => {
        return response;
      });
    })
  );
});
