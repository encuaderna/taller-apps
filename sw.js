/* Generado por herramientas/armar_sw.py. Versión 61a127eba9 */
const CACHE = "taller-apps-61a127eba9";
const ARCHIVOS = ["./",
  "./encuadernacion/app.js",
  "./encuadernacion/datos.js",
  "./encuadernacion/icon-192.png",
  "./encuadernacion/icon-512.png",
  "./encuadernacion/icon.svg",
  "./encuadernacion/index.html",
  "./encuadernacion/manifest.webmanifest",
  "./index.html",
  "./kit/fonts/atkinson-hyperlegible-latin-400-italic.woff2",
  "./kit/fonts/atkinson-hyperlegible-latin-400-normal.woff2",
  "./kit/fonts/atkinson-hyperlegible-latin-700-normal.woff2",
  "./kit/fonts/opendyslexic-latin-400-normal.woff2",
  "./kit/fonts/opendyslexic-latin-700-normal.woff2",
  "./kit/kit.css",
  "./kit/kit.js",
  "./telares/app.js",
  "./telares/datos.js",
  "./telares/icon-192.png",
  "./telares/icon-512.png",
  "./telares/icon.svg",
  "./telares/img/bastidor.jpg",
  "./telares/img/calcetines.jpg",
  "./telares/img/carton.jpg",
  "./telares/img/circular.jpg",
  "./telares/img/huck.jpg",
  "./telares/img/peine.jpg",
  "./telares/index.html",
  "./telares/manifest.webmanifest"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("taller-apps-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request).then(resp => {
    if (resp.ok) { const copia = resp.clone(); caches.open(CACHE).then(c => c.put(e.request, copia)); }
    return resp;
  })));
});
