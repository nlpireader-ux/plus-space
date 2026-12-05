/* 離線快取：第一次連網開啟時，把整個導覽（含照片、影片）存到平板裡，之後沒網路也能使用。
   更新內容後，請把下面的 VERSION 改成新的值（例如日期），平板下次連網開啟時就會自動更新。 */
const VERSION = "plus-space-20261205-2121";
const FILES = [
  "./",
  "index.html",
  "data.js",
  "manifest.webmanifest",
  "icon-180.png",
  "icon-192.png",
  "icon-512.png",
  "lib/qrcode.js",
  "assets/hero-1.jpg",
  "assets/hero-2.jpg",
  "assets/hero-3.jpg",
  "assets/hero.jpg",
  "assets/partner-1.png",
  "assets/partner-2.png",
  "assets/partner-3.png",
  "assets/partner-4.png",
  "assets/partner-5.png",
  "assets/partner-6.png",
  "assets/video-poster.jpg",
  "assets/xmas-main-portrait.jpg",
  "assets/xmas-main.jpg",
  "assets/xmas/site-1.jpg",
  "assets/xmas/site-2.jpg",
  "assets/xmas/site-3.jpg",
  "assets/xmas/site-4.jpg",
  "assets/exhibits/moheng.jpg",
  "assets/exhibits/panorama.jpg",
  "assets/exhibits/puzzle.jpg",
  "assets/exhibits/theme.jpg",
  "assets/exhibits/timemachine.jpg",
  "assets/exhibits/window.jpg",
  "assets/fairs/fair-1.jpg",
  "assets/fairs/fair-2.jpg",
  "assets/fairs/fair-3.jpg",
  "assets/fairs/fair-4.jpg",
  "assets/fairs/fair-5.jpg",
  "assets/books/book-1.jpg",
  "assets/books/book-2.jpg",
  "assets/books/book-3.jpg",
  "assets/books/book-4.jpg",
  "assets/books/book-5.jpg",
  "assets/books/book-6.jpg",
  "assets/books/book-7.jpg",
  "assets/books/book-8.jpg",
  "videos/hero.mp4",
  "videos/xmas-portrait.mp4",
  "videos/xmas.mp4"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => encodeURI(f)))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

/* 影片需要支援「分段讀取」（Range），iPad 才播得出快取裡的影片 */
async function rangeResponse(req, res) {
  const range = req.headers.get("range"); if (!range) return res;
  const buf = await res.arrayBuffer(), size = buf.byteLength;
  const m = /bytes=(\d*)-(\d*)/.exec(range) || [];
  const start = m[1] ? parseInt(m[1]) : 0, end = m[2] ? Math.min(parseInt(m[2]), size - 1) : size - 1;
  return new Response(buf.slice(start, end + 1), { status: 206, headers: {
    "Content-Type": res.headers.get("Content-Type") || "video/mp4",
    "Content-Range": `bytes ${start}-${end}/${size}`, "Content-Length": String(end - start + 1), "Accept-Ranges": "bytes" } });
}

self.addEventListener("fetch", e => {
  const req = e.request; if (req.method !== "GET") return;
  const url = new URL(req.url); if (url.origin !== location.origin) return;   // 外部網站（YouTube、書展等）不快取
  e.respondWith((async () => {
    const cache = await caches.open(VERSION);
    const hit = await cache.match(req, { ignoreSearch: true, ignoreVary: true });
    if (hit) return rangeResponse(req, hit);
    try {
      const res = await fetch(req);
      if (res.ok && !req.headers.get("range")) cache.put(req, res.clone());
      return res;
    } catch (err) {
      if (req.mode === "navigate") return (await cache.match("./")) || (await cache.match("index.html"));
      throw err;
    }
  })());
});
