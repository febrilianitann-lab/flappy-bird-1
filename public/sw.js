// Network first, cache as fallback: online players always get the latest deploy,
// offline players get the last copy. Bump CACHE only to drop old files.
const CACHE = "doodle-rocket-v1";
const ASSETS = [
  "/",
  "/manifest.webmanifest",
  "/fonts/caveat-latin-700-normal.woff2",
  "/fonts/patrick-hand-latin-400-normal.woff2",
  "/icons/favicon-32.png",
  "/icons/apple-touch-icon.png",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/icons/maskable-512.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  const key = req.mode === "navigate" ? "/" : req;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const network = fetch(req).then((res) => {
      if (res.ok) event.waitUntil(cache.put(key, res.clone()));
      return res;
    });
    // on a very slow connection, fall back to the saved copy after 3 seconds
    const timeout = new Promise((resolve) => setTimeout(resolve, 3000));
    try {
      const first = await Promise.race([network, timeout]);
      if (first && first.ok) return first;
      return (await cache.match(key)) || (await network);
    } catch (err) {
      const hit = await cache.match(key);
      if (hit) return hit;
      throw err;
    }
  })());
});
