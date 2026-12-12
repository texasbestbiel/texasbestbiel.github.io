/* Minimaler Service Worker, damit die Stempelkarte als App installiert werden kann.
   Er speichert nichts zwischen: die Stempel kommen immer frisch vom Server. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () {});
