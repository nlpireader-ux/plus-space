/* 離線快取：第一次連網開啟時，把整個導覽（含照片、影片）存到平板裡，之後沒網路也能使用。
   更新內容後，請把下面的 VERSION 改成新的值（例如日期），平板下次連網開啟時就會自動更新。 */
const VERSION = "plus-space-20261212-1140";
const FILES = [
  "./",
  "index.html",
  "data.js",
  "manifest.webmanifest",
  "icon-180.png",
  "icon-192.png",
  "icon-512.png",
  "lib/qrcode.js",
  "assets/curator-site-1.jpg",
  "assets/curator-site-2.jpg",
  "assets/curator-site-3.jpg",
  "assets/curator-site-4.jpg",
  "assets/curator-site-5.jpg",
  "assets/curator-site-6.jpg",
  "assets/curator-site-7.jpg",
  "assets/goldenpin.png",
  "assets/hero-1.jpg",
  "assets/hero-2.jpg",
  "assets/hero-3.jpg",
  "assets/hero.jpg",
  "assets/ilib-app-qr.png",
  "assets/nlpi-logo-white.png",
  "assets/nlpi-logo.png",
  "assets/video-poster.jpg",
  "assets/xmas-main-portrait.jpg",
  "assets/xmas-main.jpg",
  "assets/xmas/site-1.jpg",
  "assets/xmas/site-2.jpg",
  "assets/xmas/site-3.jpg",
  "assets/xmas/site-4.jpg",
  "assets/xmas/site-5.jpg",
  "assets/xmas/site-6.jpg",
  "assets/exhibits/moheng.jpg",
  "assets/exhibits/panorama.jpg",
  "assets/exhibits/puzzle.jpg",
  "assets/exhibits/theme.jpg",
  "assets/exhibits/timemachine.jpg",
  "assets/exhibits/window.jpg",
  "assets/fairs/188.jpg",
  "assets/fairs/189.jpg",
  "assets/fairs/190.jpg",
  "assets/fairs/191.jpg",
  "assets/fairs/196.jpg",
  "assets/fairs/208.jpg",
  "assets/fairs/214.jpg",
  "assets/fairs/216.jpg",
  "assets/fairs/219.jpg",
  "assets/fairs/225.jpg",
  "assets/fairs/230.jpg",
  "assets/fairs/fair-1.jpg",
  "assets/fairs/fair-4.jpg",
  "assets/covers/18466.jpg",
  "assets/covers/35097.jpg",
  "assets/covers/37306.jpg",
  "assets/covers/38264.jpg",
  "assets/covers/38486.jpg",
  "assets/covers/38624.jpg",
  "assets/covers/38659.jpg",
  "assets/covers/39802.jpg",
  "assets/covers/44254.jpg",
  "assets/covers/44741.jpg",
  "assets/covers/45269.jpg",
  "assets/covers/45654.jpg",
  "assets/covers/47144.jpg",
  "assets/covers/47461.jpg",
  "assets/covers/48618.jpg",
  "assets/covers/48693.jpg",
  "assets/covers/48726.jpg",
  "assets/covers/48814.jpg",
  "assets/covers/49884.jpg",
  "assets/covers/50060.jpg",
  "assets/covers/50207.jpg",
  "assets/covers/50876.jpg",
  "assets/covers/51207.jpg",
  "assets/covers/51231.jpg",
  "assets/covers/52431.jpg",
  "assets/covers/53150.jpg",
  "assets/covers/53981.jpg",
  "assets/covers/54162.jpg",
  "assets/covers/54579.jpg",
  "assets/covers/55111.jpg",
  "assets/covers/55430.jpg",
  "assets/reno/r1.jpg",
  "assets/reno/r2.jpg",
  "assets/reno/r3.jpg",
  "assets/reno/r4.jpg",
  "assets/reno/r5.jpg",
  "assets/reno/r6.jpg",
  "videos/hero.mp4",
  "videos/intro.mp4",
  "videos/xmas-portrait.mp4",
  "videos/xmas.mp4"
];

self.addEventListener("install", e => {
  /* 一個一個存：就算某個檔案沒上傳成功，其他檔案仍會存好，不會整批失敗 */
  e.waitUntil(caches.open(VERSION).then(c => Promise.allSettled(FILES.map(f => c.add(encodeURI(f))))).then(() => self.skipWaiting()));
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
