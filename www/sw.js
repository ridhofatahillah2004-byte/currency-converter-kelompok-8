// Service Worker sederhana — cache file lokal agar aplikasi bisa dibuka offline.
// Bendera (flagcdn.com) dan API kurs (open.er-api.com) TIDAK di-cache di sini:
// kalau offline, aplikasi tetap jalan dengan rate cadangan di script.js.
const CACHE_NAME = "cc-kel8-v1";
const ASSETS = [
  "./",
  "./index.html",
  "./style.css",
  "./script.js",
  "./manifest.json",
  "./icons/icon-192.png",
  "./icons/icon-512.png"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(ASSETS);
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.filter(function (key) { return key !== CACHE_NAME; })
            .map(function (key) { return caches.delete(key); })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener("fetch", function (event) {
  if (event.request.method !== "GET") return;

  event.respondWith(
    caches.match(event.request).then(function (cached) {
      // Cache dulu, kalau tidak ada ambil dari jaringan.
      return cached || fetch(event.request);
    }).catch(function () {
      // Kalau keduanya gagal dan yang diminta halaman utama, kembalikan cache.
      if (event.request.mode === "navigate") {
        return caches.match("./index.html");
      }
      return Promise.reject(new Error("Offline dan tidak ada di cache."));
    })
  );
});
