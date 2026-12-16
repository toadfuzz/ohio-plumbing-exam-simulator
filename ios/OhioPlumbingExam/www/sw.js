// ============================================================
// Ohio Contractor Plumbing Exam Simulator — Offline Service Worker
// Cache-first precache of 100% of app shell, icons, scripts, & question banks
// ============================================================

const CACHE_NAME = "ohio-plumbing-sim-v2.1.0";

const PRECACHE_ASSETS = [
  "./index.html",
  "./style.css",
  "./manifest.webmanifest",
  "./questions.js",
  "./icons/icon-180.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-512-maskable.png",
  "./data/questions-business-law.js",
  "./data/questions-core-1.js",
  "./data/questions-core-2.js",
  "./data/questions-isometrics.js",
  "./data/questions-math-safety.js",
  "./data/questions-ohio-amendments.js",
  "./js/app.js",
  "./js/calculators.js",
  "./js/storage.js",
  "./js/svg-isometrics.js"
];

self.addEventListener("install", (event) => {
  const isFreshInstall = !self.registration || !self.registration.active;
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) =>
        cache.addAll(PRECACHE_ASSETS.map((url) => new Request(url, { cache: "reload" })))
      )
      .then(() => {
        if (isFreshInstall) {
          return self.skipWaiting();
        }
      })
  );
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Let the browser manage sw.js updates outside CacheStorage
  if (url.pathname.endsWith("/sw.js")) return;

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;

      return caches.match(request, { ignoreSearch: true }).then((ignoredSearchCached) => {
        if (ignoredSearchCached) return ignoredSearchCached;

        if (request.mode === "navigate" || url.pathname.endsWith("/")) {
          return caches.match("./index.html").then((indexCached) => {
            if (indexCached) return indexCached;
            return fetch(request);
          });
        }

        return fetch(request).then((networkResponse) => {
          if (networkResponse && networkResponse.ok && networkResponse.type === "basic") {
            const copy = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)).catch(() => {});
          }
          return networkResponse;
        });
      });
    })
  );
});
