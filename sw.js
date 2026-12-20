// KeyStudio service worker
// - app (index.html etc.) guardado por VERSÃO: abre na hora, mesmo sem internet, sempre com arquivos da mesma versão
// - versão nova: baixada em segundo plano e só aplicada quando o usuário toca em "Atualizar" (nunca no meio do show)
// - sons (ks-sons) nunca são apagados nas atualizações; ficam guardados depois de usados/baixados
const VERSION='v4-2026-12-20';
const APP='ks-app-'+VERSION,NEXT='ks-app-next',SONS='ks-sons';
const SHELL=['./','index.html','manifest.json','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png','sons/pacotes/index.js'];
const WATCH=['index.html','sons/pacotes/index.js','manifest.json']; // se algum mudar no servidor = nova versão
const DEV=/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname); // desenvolvimento: sempre busca da rede primeiro
const abs=u=>new URL(u,self.registration.scope).href;
const good=r=>r&&r.status===200&&(r.type==='basic'||r.type==='cors'||r.type==='default');

self.addEventListener('install',e=>e.waitUntil((async()=>{
  const c=await caches.open(APP);
  await c.addAll(SHELL.map(u=>new Request(abs(u),{cache:'reload'})));
})()));

self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k.startsWith('ks-app-')&&k!==APP)await caches.delete(k);
  await self.clients.claim();
})()));

self.addEventListener('message',e=>{
  const d=e.data||{};
  if(d.type==='SKIP_WAITING')self.skipWaiting();
  else if(d.type==='CHECK')e.waitUntil(checkShell(true));
  else if(d.type==='APPLY')e.waitUntil(applyNext().then(()=>e.source&&e.source.postMessage({type:'APPLIED'})));
});

// ---------- atualização do app sem trocar a versão do sw.js ----------
let lastCheck=0;
async function checkShell(force){
  if(DEV||(!force&&Date.now()-lastCheck<60e3))return;lastCheck=Date.now();
  try{
    const app=await caches.open(APP),fresh={};
    for(const u of WATCH){const r=await fetch(abs(u),{cache:'no-store'});if(!good(r))return;fresh[u]=r;}
    let changed=false;
    for(const u of WATCH){const t=await fresh[u].clone().text(),old=await app.match(abs(u));if(!old||await old.text()!==t)changed=true;}
    await caches.delete(NEXT);if(!changed)return;
    const n=await caches.open(NEXT);
    for(const u of SHELL){
      const src=fresh[u==='./'?'index.html':u];
      const r=src?src.clone():await fetch(abs(u),{cache:'no-store'});
      if(!good(r))return;await n.put(abs(u),r);
    }
    for(const c of await self.clients.matchAll({type:'window'}))c.postMessage({type:'SHELL_UPDATE'});
  }catch(e){}
}
async function applyNext(){
  if(!(await caches.has(NEXT)))return;
  const n=await caches.open(NEXT),keys=await n.keys();
  if(keys.length<SHELL.length)return caches.delete(NEXT);
  const app=await caches.open(APP);
  for(const k of keys)await app.put(k,await n.match(k));
  await caches.delete(NEXT);
}

// ---------- requisições ----------
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET'||req.headers.has('range')||req.cache==='no-store')return; // download manual / streaming: direto da rede
  const u=new URL(req.url),same=u.origin===location.origin;
  const sound=(same&&u.pathname.includes('/sons/')&&!u.pathname.endsWith('/sons/pacotes/index.js'))||u.hostname==='gleitz.github.io';
  if(sound)e.respondWith(soundFetch(e,req,same));
  else if(same)e.respondWith(appFetch(e,req,u));
});

async function soundFetch(e,req,same){
  const c=await caches.open(SONS);
  const hit=await c.match(req.url,{ignoreSearch:true});if(hit)return hit;
  let r;
  try{r=await fetch(same?req:new Request(req.url,{mode:'cors',credentials:'omit'}));}
  catch(err){return Response.error();}
  if(good(r))e.waitUntil(c.put(req.url,r.clone()).catch(()=>{})); // pacotes grandes (até 40 MB) ficam guardados no 1º uso
  return r;
}

async function appFetch(e,req,u){
  const nav=req.mode==='navigate';
  const scope=new URL(self.registration.scope).pathname;
  const isIndex=nav||u.pathname===scope||u.pathname===scope+'index.html';
  const key=isIndex?abs('index.html'):req.url;
  const inShell=isIndex||SHELL.some(s=>abs(s)===u.origin+u.pathname);
  const app=await caches.open(APP);
  const cached=()=>app.match(key,{ignoreSearch:true});
  const net=async()=>{const r=await fetch(req);if(good(r))e.waitUntil(app.put(isIndex?key:req,r.clone()).catch(()=>{}));return r;};
  if(inShell&&!DEV){
    const hit=await cached();
    if(hit){if(nav)e.waitUntil(checkShell(false));return hit;}
  }
  // outros arquivos (ou modo desenvolvimento): rede primeiro, cópia guardada como reserva offline
  try{return await net();}
  catch(err){const hit=await cached();if(hit)return hit;if(nav){const i=await app.match(abs('index.html'));if(i)return i;}return Response.error();}
}
