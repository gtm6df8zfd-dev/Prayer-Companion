// Sursum service worker.
// IMPORTANT: when you change any file, change the number below (v1 -> v2) so phones pick up the update.
const CACHE = 'prayer-companion-v35';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE && k !== 'sursum-art'; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  var sameOrigin = url.origin === self.location.origin;
  var fonts = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com' || url.hostname === 'cdn.jsdelivr.net';
  if (url.hostname === 'commons.wikimedia.org') {
    // Paintings from Wikimedia Commons: fetched once, then kept for offline use.
    e.respondWith(caches.open('sursum-art').then(function (cache) {
      return cache.match(req.url).then(function (hit) {
        return hit || fetch(req).then(function (res) {
          if (res.ok || res.type === 'opaque') cache.put(req.url, res.clone());
          return res;
        });
      });
    }));
    return;
  }
  if (!sameOrigin && !fonts) return;

  if (req.mode === 'navigate') {
    // App page: use the saved copy first so it opens instantly, even offline.
    e.respondWith(caches.match('./index.html').then(function (hit) { return hit || fetch(req); }));
    return;
  }
  // Everything else (icons, fonts): saved copy first, refresh in the background.
  e.respondWith(
    caches.open(CACHE).then(function (cache) {
      return cache.match(req).then(function (hit) {
        var net = fetch(req).then(function (res) {
          if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone());
          return res;
        }).catch(function () { return hit; });
        return hit || net;
      });
    })
  );
});
