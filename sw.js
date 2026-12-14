const C="bkb-v1",A=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const keep=(q,r)=>{if(r&&r.ok){const c=r.clone();caches.open(C).then(x=>x.put(q,c))}return r};
self.addEventListener("fetch",e=>{const q=e.request;if(q.method!=="GET")return;
  if(q.mode==="navigate"){e.respondWith(fetch(q).then(r=>keep("index.html",r)).catch(()=>caches.match("index.html")));return}
  const u=new URL(q.url);if(u.origin!==location.origin&&!/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return;
  e.respondWith(caches.match(q).then(m=>m||fetch(q).then(r=>keep(q,r))))});
