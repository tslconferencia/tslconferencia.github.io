// Guarda la "cáscara" de la app para que abra rápido. Los audios NO se guardan aquí.
const VERSION = "v17";
const COVERS = "portadas-v2";   // portadas de los álbumes (se conservan entre versiones)
const SHELL = ["./", "./index.html", "./config.js?v=17", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== COVERS).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  // Portadas (imágenes de los Releases): se muestran al instante desde lo guardado y se actualizan en segundo plano
  if (e.request.method === "GET" && url.hostname === "github.com" && /\/releases\/download\/.+\.(jpe?g|png|webp|gif)$/i.test(url.pathname)) {
    e.respondWith(caches.open(COVERS).then(async c => {
      const key = e.request.url, mark = key + (key.includes("?") ? "&" : "?") + "guardada=1";
      const hit = await c.match(key);
      const fresh = async () => {
        const r = await fetch(e.request);   // misma petición de la imagen (así el navegador la acepta)
        if (r.type === "opaque" || r.ok) { await c.put(key, r.clone()); await c.put(mark, new Response(String(Date.now()))); }
        return r;
      };
      if (!hit) return fresh().catch(() => Response.error());
      // revisa si cambió la portada como máximo una vez cada 3 días (para no gastar datos)
      const m = await c.match(mark), at = m ? +(await m.text()) : 0;
      if (Date.now() - at > 3 * 864e5) e.waitUntil(fresh().catch(() => {}));
      return hit;
    }));
    return;
  }
  if (e.request.method !== "GET" || url.origin !== location.origin) return; // los audios van directo
  // Primero la red (para ver siempre la última versión); si no hay red, lo guardado.
  e.respondWith(
    fetch(e.request, { cache: "no-cache" }).then(r => {   // siempre pregunta si hay versión nueva
      const copy = r.clone();
      caches.open(VERSION).then(c => c.put(e.request, copy));
      return r;
    }).catch(() => caches.match(e.request).then(r => r || caches.match("./index.html")))
  );
});
