const CACHE_NAME = "kia-bengtsfors-v3";
const APP_SHELL = [
  "./",
  "./index.html",
  "./talmanus.html",
  "./css/style.css?v=3",
  "./js/config.js",
  "./js/app.js",
  "./manifest.webmanifest",
  "./assets/logo/bengtsfors-kommun.png"
];

self.addEventListener("install", function (event) {
  event.waitUntil(caches.open(CACHE_NAME).then(function (cache) {
    return cache.addAll(APP_SHELL);
  }));
  self.skipWaiting();
});

self.addEventListener("activate", function (event) {
  event.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (key) {
      return key !== CACHE_NAME;
    }).map(function (key) {
      return caches.delete(key);
    }));
  }));
  self.clients.claim();
});

self.addEventListener("fetch", function (event) {
  if (event.request.method !== "GET") return;
  var url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(caches.match(event.request).then(function (cached) {
    if (cached) return cached;
    return fetch(event.request).then(function (response) {
      if (!response || response.status !== 200 || response.type !== "basic") return response;
      var relativePath = url.pathname.slice(new URL(self.registration.scope).pathname.length);
      var shouldCache = /^(css|js|assets\/logo)\//.test(relativePath) || relativePath === "manifest.webmanifest";
      if (shouldCache) {
        var copy = response.clone();
        caches.open(CACHE_NAME).then(function (cache) { cache.put(event.request, copy); });
      }
      return response;
    }).catch(function () {
      if (event.request.mode === "navigate") return caches.match("./index.html");
      throw new Error("Resursen är inte tillgänglig offline.");
    });
  }));
});
