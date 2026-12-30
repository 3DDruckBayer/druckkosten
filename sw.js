const C='druckkosten-v1',F=["./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "poppins-Bold.woff2", "poppins-Medium.woff2", "poppins-Regular.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('druckkosten-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Sofort aus dem Speicher starten, neue Version im Hintergrund holen (gilt beim naechsten Start)
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
 const key=e.request.mode==='navigate'?'./':e.request;
 const neu=caches.open(C).then(async c=>{const r=await fetch(e.request.url,{cache:'no-cache'});if(r.ok)await c.put(key,r.clone());return r});
 e.waitUntil(neu.catch(()=>{}));e.respondWith(caches.open(C).then(c=>c.match(key)).then(m=>m||neu))});
