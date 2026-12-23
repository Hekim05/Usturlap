const VERSION = '2026.12.23-10';
const CACHE = 'app-usturlap-' + VERSION;
const DOSYA = ["./", "./alan.js", "./app.js", "./assets/earth.jpg", "./assets/glyphs.woff2", "./assets/jupiter.jpg", "./assets/kaya.glb", "./assets/mars.jpg", "./assets/mars_n.jpg", "./assets/mercury.jpg", "./assets/mercury_n.jpg", "./assets/moon.jpg", "./assets/moon_n.jpg", "./assets/neptune.jpg", "./assets/pluto.jpg", "./assets/pluto_n.jpg", "./assets/poster.jpg", "./assets/ring.glb", "./assets/saturn.jpg", "./assets/sky.jpg", "./assets/sun.jpg", "./assets/uranus.jpg", "./assets/venus.jpg", "./asteroit.js", "./astro.js", "./ayrinti.js", "./icon-192.png", "./icon-512.png", "./index.html", "./lib/addons/controls/OrbitControls.js", "./lib/addons/environments/RoomEnvironment.js", "./lib/addons/loaders/GLTFLoader.js", "./lib/addons/utils/BufferGeometryUtils.js", "./lib/alegreya-sans-latin-400-normal.woff2", "./lib/alegreya-sans-latin-700-normal.woff2", "./lib/alegreya-sans-latin-ext-400-normal.woff2", "./lib/alegreya-sans-latin-ext-700-normal.woff2", "./lib/astronomy.browser.min.js", "./lib/marcellus-latin-400-normal.woff2", "./lib/marcellus-latin-ext-400-normal.woff2", "./lib/three.module.min.js", "./manifest.webmanifest", "./metin.js", "./rapor.js", "./sahne.js", "./ses.js", "./sinastri.js", "./sinref.js", "./yildiz.js"];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(DOSYA.map(f => new Request(f, { cache: 'reload' }))))); });
// Aynı alan adındaki diğer uygulamaların önbelleğine dokunmaz
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('app-usturlap-') && x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (e.request.mode === 'navigate') e.respondWith(fetch(e.request).catch(() => caches.open(CACHE).then(c => c.match('./'))));
  else e.respondWith(caches.open(CACHE).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
