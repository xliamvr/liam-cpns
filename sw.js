/* Naikkan versi cache ini setiap rilis agar HP mengambil data terbaru.
   Strategi network-first: online selalu ambil versi terbaru dari GitHub Pages,
   offline memakai salinan terakhir. Progres belajar di localStorage tidak disentuh. */
const CACHE = "liam-cpns-v13.0.0-ingesti";
const ASSETS = ["./", "index.html", "css/style.css", "js/questions.js", "js/ingest.js", "data/bank-tambahan.json", "js/app.js", "assets/icon.svg", "manifest.webmanifest"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request))
  );
});
