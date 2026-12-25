// Garde l'appli disponible sans réseau. Change le numéro à chaque mise à jour.
const V = "roue-3", F = ["./","index.html","style.css","titre.woff2","texte.woff2","dessins.js","appli.js","themes-1.js","themes-2.js","themes-3.js","themes-4.js","liens.js","manifest.json","icone-180.png","icone-192.png","icone-512.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(V).then(c => c.addAll(F)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k.startsWith("roue-") && k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => { if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return; e.respondWith(fetch(e.request).then(r => { if (r.ok) { const x = r.clone(); caches.open(V).then(c => c.put(e.request, x)); } return r; }).catch(() => caches.match(e.request).then(r => r || caches.match("index.html")))); });
