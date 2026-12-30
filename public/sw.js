/* SAVELY — Service worker : cache applicatif, mode hors ligne et notifications push web */
const VERSION = "savely-v1";
const STATIC_CACHE = `${VERSION}-static`;
const STATIC_ASSETS = ["/offline", "/manifest.webmanifest", "/icons/icon-192.png", "/icons/icon-512.png", "/icons/apple-touch-icon.png"];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(STATIC_CACHE).then((cache) => cache.addAll(STATIC_ASSETS)).catch(() => undefined).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => !k.startsWith(VERSION)).map((k) => caches.delete(k)))).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/api/") || url.pathname.startsWith("/auth/")) return;

  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req).then((res) => {
        const copy = res.clone();
        if (res.ok) caches.open(STATIC_CACHE).then((cache) => cache.put(req, copy)).catch(() => undefined);
        return res;
      }).catch(async () => (await caches.match(req)) || (await caches.match("/offline")) || Response.error())
    );
    return;
  }

  if (url.pathname.startsWith("/_next/static/") || url.pathname.startsWith("/icons/")) {
    event.respondWith(
      caches.match(req).then((cached) => cached || fetch(req).then((res) => {
        if (res.ok) { const copy = res.clone(); caches.open(STATIC_CACHE).then((cache) => cache.put(req, copy)).catch(() => undefined); }
        return res;
      }))
    );
  }
});

self.addEventListener("push", (event) => {
  let payload = { title: "SAVELY", body: "Nouvelle notification", url: "/notifications", tag: "savely" };
  try { if (event.data) payload = Object.assign(payload, event.data.json()); } catch (e) { payload.body = event.data ? event.data.text() : payload.body; }
  event.waitUntil(self.registration.showNotification(payload.title, {
    body: payload.body,
    icon: "/icons/icon-192.png",
    badge: "/icons/icon-192.png",
    tag: payload.tag || "savely",
    data: { url: payload.url || "/notifications" },
    vibrate: [80, 40, 80]
  }));
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const target = (event.notification.data && event.notification.data.url) || "/notifications";
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((clients) => {
      for (const client of clients) {
        if ("focus" in client) { client.navigate(new URL(target, self.location.origin).href).catch(() => undefined); return client.focus(); }
      }
      return self.clients.openWindow(target);
    })
  );
});
