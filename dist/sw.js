const version = "silentpay-v3";
const files = [
  "./",
  "./app.js",
  "./app.webmanifest",
  "./icon.svg",
  "./192.png",
  "./512.png",
];
self.addEventListener("install", (event) =>
  event.waitUntil(caches.open(version).then((cache) => cache.addAll(files))),
);
self.addEventListener("activate", (event) =>
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys())
        if (key.startsWith("silentpay-") && key !== version)
          await caches.delete(key);
      await self.clients.claim();
    })(),
  ),
);
self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (
    request.method !== "GET" ||
    new URL(request.url).pathname.startsWith(new URL("demo/", self.registration.scope).pathname) ||
    new URL(request.url).origin !== location.origin
  )
    return;
  event.respondWith(
    (async () => {
      const cache = await caches.open(version);
      const hit = await cache.match(
        request.mode === "navigate" ? "./" : request,
      );
      return hit || fetch(request);
    })(),
  );
});
