// Farol: service worker mínimo para o celular reconhecer o atalho como app instalável.
// Não guarda nada: tudo vem sempre da rede (o Farol mostra dados do dia).
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", function (e) { e.respondWith(fetch(e.request)); });
