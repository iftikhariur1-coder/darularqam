const C='madrasa-v1',F=['./','index.html','manifest.json','logo.png','sign.png','icon192.png','icon512.png'];
self.oninstall=e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)));
self.onfetch=e=>e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)));
