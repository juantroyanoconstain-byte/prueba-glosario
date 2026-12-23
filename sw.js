// Guarda la página de prueba para usarla sin internet. Solo toca su propia caché.
const CACHE = "prueba-fase0-pagina-271625a26d", ARCHIVOS = ["./","assets/index-CSQ_-6MJ.js","assets/sqlite3-1OfyVWLO.wasm","assets/sqlite3-opfs-async-proxy-DZfWh9lZ.js","assets/trabajador-DD5jJMSU.js","assets/trabajador-DlDGVyyM.js","assets/worker-BK7FsCed.js","estilos.css","icono-180.png","icono-192.png","icono-512.png","icono.svg","manifest.webmanifest"]
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARCHIVOS.map((a) => new Request(a, { cache: 'reload' })))).then(() => self.skipWaiting())) })
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ns) => Promise.all(ns.filter((n) => n.startsWith('prueba-fase0-pagina') && n !== CACHE).map((n) => caches.delete(n)))).then(() => self.clients.claim())) })
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return
  e.respondWith(caches.match(e.request, { ignoreSearch: true, cacheName: CACHE }).then((r) => r ?? fetch(e.request)))
})
