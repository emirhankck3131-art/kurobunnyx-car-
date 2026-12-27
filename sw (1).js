const F=['./','index.html','manifest.json','icon-192.png','icon-512.png','https://cdn.jsdelivr.net/npm/three@0.149.0/build/three.min.js'];
self.oninstall=e=>e.waitUntil(caches.open('kar-1').then(c=>c.addAll(F)));
self.onfetch=e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
