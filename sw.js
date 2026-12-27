/* ==========================================================================
   VG.GAMING — Service Worker (sw.js)
   Zorgt ervoor dat de website als echte app geïnstalleerd kan worden (PWA)
   en ook offline blijft werken.
   ========================================================================== */

const CACHE_NAME = "vg-gaming-v2";

// Bestanden die bij installatie in de cache worden bewaard
const APP_ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./script.js",
  "./manifest.json",
  "./PXL_20261227_174501298.jpg",
  "./icons/icon.svg",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png"
];

// 1. Installatie: sla de basisbestanden van de website op
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_ASSETS))
  );
  self.skipWaiting();
});

// 2. Activatie: ruim eventuele oudere caches automatisch op
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

// 3. Netwerkverzoeken: haal eerst de nieuwste versie op, val offline terug op cache
self.addEventListener("fetch", (event) => {
  // Alleen GET-verzoeken van dezelfde website cachen (laat bijv. Formspree POST met rust)
  if (event.request.method !== "GET") {
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then((networkResponse) => {
        // Sla een verse kopie op als het een geldig antwoord van onze eigen site is
        if (
          networkResponse &&
          networkResponse.status === 200 &&
          event.request.url.startsWith(self.location.origin)
        ) {
          const responseClone = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseClone);
          });
        }
        return networkResponse;
      })
      .catch(() => caches.match(event.request))
  );
});
