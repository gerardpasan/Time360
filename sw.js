/* Time360 by GpM1978 — service worker: funciona sin conexión y se actualiza al publicar una versión nueva */
var VERSION = 't360-3.10.6-20261227013000';
var CORE = ['./', 'index.html', 'manifest.webmanifest', 'jspdf.umd.min.js', 'jspdf.plugin.autotable.min.js', 'pptxgen.bundle.js', 'uso360.js', 'aviso360.js', 'saludo360.js', 'saludo360.css', 'saludos.js', 'privacidad360.js', 'atras360.js', 'colores360.js', 'novedades.json', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(CORE); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('fetch', function (e) {
  var r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || /version\.json$/.test(u.pathname)) return; // Supabase, version.json: siempre a la red
  if (r.mode === 'navigate' || /\.html?$|\/$/.test(u.pathname)) {
    e.respondWith(fetch(r).then(function (res) { var cp = res.clone(); caches.open(VERSION).then(function (c) { c.put(r, cp); }); return res; }).catch(function () { return caches.match(r).then(function (m) { return m || caches.match('index.html'); }); }));
    return;
  }
  e.respondWith(caches.match(r).then(function (m) { return m || fetch(r).then(function (res) { if (res.ok) { var cp = res.clone(); caches.open(VERSION).then(function (c) { c.put(r, cp); }); } return res; }); }));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (cs) { for (var i = 0; i < cs.length; i++) if ('focus' in cs[i]) return cs[i].focus(); return self.clients.openWindow('./'); }));
});
