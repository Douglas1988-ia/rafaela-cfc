const CACHE = "rafaela-cfc-v3";
const ARQ = ["./","index.html","style.css","app.js","logo.js","sons.js","sons_dados.js","questoes.js","extra_calculos.js","extra_etica.js","extra_auditoria.js","extra_pericia.js","extra_publica.js","extra_direito.js","extra_portugues.js","extra_diversas.js","extra_lote2.js","resumos.js","manifest.json",
  "fonts/pacifico-latin.woff2","fonts/pacifico-latin-ext.woff2","fonts/quicksand-latin.woff2","fonts/quicksand-latin-ext.woff2",
  "icons/icon-192.png","icons/apple-touch-icon.png","icons/icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQ))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(ca => ca.put(e.request, c)); return r; }).catch(() => caches.match(e.request)));
});
