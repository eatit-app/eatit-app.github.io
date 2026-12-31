// Réseau d'abord, pour toujours avoir la dernière version ; copie locale si le réseau manque.
const CACHE = "eatit-2";
const FILES = ["./", "manifest.webmanifest", "icone-192.png", "icone-512.png", "conditions.html", "confidentialite.html", "mentions-legales.html", "credits-photos.html", "lang/en.js", "lang/es.js", "lang/it.js", "lang/legal.js"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  const key = u.pathname === "/" || u.pathname === "/index.html" ? "./" : u.pathname;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const stop = new AbortController(), t = setTimeout(() => stop.abort(), 5000);
    try {
      const r = await fetch(e.request, { signal: stop.signal });
      if (r.ok) e.waitUntil(cache.put(key, r.clone()));
      return r;
    } catch (x) {
      return (await cache.match(key)) || Response.error();
    } finally { clearTimeout(t); }
  })());
});
