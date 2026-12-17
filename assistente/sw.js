// Guarda a tela inicial para o app abrir mesmo sem internet boa; o resto vem sempre da rede.
const CACHE = "assistente-v2";
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(["./", "index.html", "icone.svg", "manifest.json"]))); self.skipWaiting(); });
self.addEventListener("activate", e => self.clients.claim());
self.addEventListener("fetch", e => {
  if (e.request.mode === "navigate") e.respondWith(fetch(e.request).catch(() => caches.match("index.html")));
});
