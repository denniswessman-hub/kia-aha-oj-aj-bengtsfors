const CACHE_PREFIX = "kia-bengtsfors-v";
const CACHE_NAME = CACHE_PREFIX + "4";
const SCOPE_PATH = new URL(self.registration.scope).pathname;
const APP_SHELL = [
  "./",
  "./index.html",
  "./talmanus.html",
  "./css/style.css?v=4",
  "./js/config.js",
  "./js/app.js",
  "./manifest.webmanifest",
  "./assets/logo/bengtsfors-kommun.png"
];

self.addEventListener("install", function (event) {
  event.waitUntil(caches.open(CACHE_NAME).then(function (cache) {
    return cache.addAll(APP_SHELL);
  }).then(function () {
    return self.skipWaiting();
  }));
});

self.addEventListener("activate", function (event) {
  event.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (key) {
      return key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME;
    }).map(function (key) {
      return caches.delete(key);
    }));
  }).then(function () {
    return self.clients.claim();
  }));
});

self.addEventListener("fetch", function (event) {
  if (event.request.method !== "GET") return;
  var url = new URL(event.request.url);
  if (url.origin !== self.location.origin || !url.pathname.startsWith(SCOPE_PATH)) return;

  event.respondWith(caches.open(CACHE_NAME).then(function (cache) {
    return cache.match(event.request).then(function (cached) {
      if (cached) return cached;
      return fetch(event.request).then(function (response) {
        var relativePath = url.pathname.slice(SCOPE_PATH.length);
        var shouldCache = /^(css|js|assets\/logo)\//.test(relativePath) || relativePath === "manifest.webmanifest";
        if (shouldCache && response.ok && response.type === "basic") {
          event.waitUntil(cache.put(event.request, response.clone()).catch(function () {}));
        }
        return response;
      }).catch(function (error) {
        if (event.request.mode === "navigate") return cache.match("./index.html");
        throw error;
      });
    });
  }));
});
