/* SAVELY 2 — service worker : application hors ligne */
const VERSION = 'savely-v4.8.2';
const CORE = [
  './', './index.html', './abonnements.html', './achats.html', './documents.html', './garanties.html',
  './promotions.html', './notifications.html', './aide-ia.html', './parametres.html', './confidentialite.html', './404.html',
  './assets/app.css?v=4.8.2', './assets/app.js?v=4.8.2', './manifest.webmanifest?v=4.8.2', './favicon.ico',
  './assets/heic-converter.html?v=3.4.0', './assets/vendor/heic2any.min.js', './assets/vendor/pdf.min.js', './assets/vendor/pdf.worker.min.js',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './icons/apple-touch-icon.png'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(VERSION).then(function (cache) { return cache.addAll(CORE); }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k.indexOf('savely-') === 0 && k !== VERSION; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.indexOf('/savely/') === -1 && url.pathname !== new URL('./', self.location.href).pathname) return;

  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req).then(function (res) {
        if (res && res.ok) { var copy = res.clone(); caches.open(VERSION).then(function (cache) { cache.put(req, copy); }).catch(function () {}); }
        return res;
      }).catch(function () {
        return caches.match(req).then(function (cached) { return cached || caches.match('./index.html'); });
      })
    );
    return;
  }

  event.respondWith(
    caches.match(req).then(function (cached) {
      var network = fetch(req).then(function (res) {
        if (res && res.ok) { var copy = res.clone(); caches.open(VERSION).then(function (cache) { cache.put(req, copy); }).catch(function () {}); }
        return res;
      }).catch(function () { return cached; });
      return cached || network;
    })
  );
});

self.addEventListener('notificationclick', function (event) {
  event.notification.close();
  var target = (event.notification.data && event.notification.data.url) || './notifications.html';
  if (!/^https:\/\/dev-app91\.github\.io\/savely\//.test(target) && !/^\.\//.test(target)) target = './notifications.html';
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
      for (var i = 0; i < list.length; i++) {
        if (list[i].url.indexOf(self.registration.scope) === 0 && 'focus' in list[i]) return list[i].focus();
      }
      if (self.clients.openWindow) return self.clients.openWindow(target);
    })
  );
});

self.addEventListener('push', function (event) {
  var data = {};
  try { data = event.data ? event.data.json() : {}; } catch (e) { try { data = { title: 'SAVELY', body: event.data ? event.data.text() : '' }; } catch (e2) {} }
  var title = typeof data.title === 'string' && data.title ? data.title.slice(0, 120) : 'SAVELY';
  var body = typeof data.body === 'string' ? data.body.slice(0, 360) : '';
  var url = typeof data.url === 'string' ? data.url : './notifications.html';
  var allowed = /^https:\/\/dev-app91\.github\.io\/savely\//.test(url) || /^\.\//.test(url);
  if (!allowed) url = './notifications.html';
  event.waitUntil(self.registration.showNotification(title, {
    body: body,
    icon: './icons/icon-192.png',
    badge: './icons/icon-192.png',
    tag: (typeof data.tag === 'string' && data.tag) ? data.tag.slice(0, 120) : undefined,
    lang: 'fr',
    data: { url: url }
  }));
});

self.addEventListener('pushsubscriptionchange', function (event) {
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
      for (var i = 0; i < list.length; i++) {
        try { list[i].postMessage({ type: 'savely-push-resubscribe' }); } catch (e) {}
      }
    })
  );
});
