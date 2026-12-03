const CACHE_PREFIX = "lingora-shell-";

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(SHELL)));
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
      .map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (request.mode === "navigate" && url.href === new URL("./", self.registration.scope).href) {
    event.respondWith((async () => {
      // Keep each HTML document paired with the assets precached by its worker.
      const cache = await caches.open(CACHE_NAME);
      return await cache.match(new URL("index.html", self.registration.scope)) ?? fetch(request);
    })());
    return;
  }
  if (SHELL.some((path) => new URL(path, self.registration.scope).href === url.href)) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      return await cache.match(request) ?? fetch(request);
    })());
  }
});
