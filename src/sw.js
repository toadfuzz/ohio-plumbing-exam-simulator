// ============================================================
// Ohio Contractor Plumbing Exam Simulator — Offline Service Worker
// Cache-first precache of 100% of app shell, icons, scripts, & question banks
// ============================================================

const PREFIX = "ohio-plumbing:" + self.registration.scope + ":";
const CACHE_NAME = PREFIX + "install-2.0.1";

const PRECACHE_ASSETS = [
  "./index.html",
  "./js/offline-status.js",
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
    event.waitUntil(self.skipWaiting());
  }
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith(PREFIX) && key !== CACHE_NAME)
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

  const scope = self.registration.scope;
  if (!url.href.startsWith(scope)) return;
  url.hash = "";
  url.search = "";
  if (url.href === scope) url.pathname += "index.html";
  if (!PRECACHE_ASSETS.some(path => new URL(path, scope).href === url.href)) return;
  event.respondWith(caches.open(CACHE_NAME).then(async cache => {
    const hit = await cache.match(url.href);
    return hit || fetch(request);
  }));
});
