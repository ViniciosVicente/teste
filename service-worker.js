const CACHE_NAME = "pwa-teste-v8";
const FILES_TO_CACHE = [
  "./",
  "manifest.json",
  "/icons/Cdemu_192x192.png",
  "/icons/Icon_Pinguin_1_512x512.png"
];

// Instala e faz cache inicial
self.addEventListener("install", (event) => {
  console.log("Service Worker: Instalando...");
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(FILES_TO_CACHE))
  );
  self.skipWaiting();
});

// Ativa e limpa caches antigos
self.addEventListener("activate", (event) => {
  console.log("Service Worker: Ativado!");
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

// Intercepta requisições e responde do cache ou da rede
self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => response || fetch(event.request))
  );
});
