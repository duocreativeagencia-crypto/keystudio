// KeyStudio service worker: app funciona offline; sons ficam guardados depois de usados/baixados
const V='ks-app-v2',SONS='ks-sons';
const SHELL=['./','index.html','manifest.json','icons/icon-192.png','icons/icon-512.png','sons/pacotes/index.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!==SONS).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET')return;
  const u=new URL(req.url);
  const sound=(u.origin===location.origin&&u.pathname.includes('/sons/')&&!u.pathname.endsWith('/pacotes/index.js'))||u.hostname==='gleitz.github.io';
  if(sound){
    e.respondWith(caches.open(SONS).then(async c=>{
      const hit=await c.match(req.url);if(hit)return hit;
      const r=await fetch(req.url,{mode:'cors'});if(r.ok)c.put(req.url,r.clone());return r;
    }));return;
  }
  if(u.origin===location.origin){
    e.respondWith(fetch(req).then(r=>{if(r.ok){const cl=r.clone();caches.open(V).then(c=>c.put(req,cl));}return r;})
      .catch(()=>caches.match(req,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));
  }
});
