const V='madarek-v21',CDNC='madarek-cdn',A=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png'],CDN=/^https:\/\/(cdn\.jsdelivr\.net|unpkg\.com|cdnjs\.cloudflare\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)\//;
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.allSettled(A.map(u=>c.add(u)))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x!==CDNC).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
 if(CDN.test(r.url)){e.respondWith(caches.match(r).then(h=>h||fetch(r).then(n=>{if(n.ok||n.type==='opaque'){const c=n.clone();caches.open(CDNC).then(x=>x.put(r,c))}return n})));return}
 if(!r.url.startsWith(self.location.origin))return;
 e.respondWith(fetch(r).then(n=>{if(n.ok){const c=n.clone();caches.open(V).then(x=>x.put(r,c))}return n}).catch(()=>caches.match(r).then(x=>x||caches.match('./index.html'))))});
