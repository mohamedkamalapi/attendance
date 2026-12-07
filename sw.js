const CACHE='att-shell-v1-168',CDN='att-cdn-v1';
const SHELL=['./','./index.html','./app.js?v=141','./config.js?v=29','./manifest.webmanifest?v=141','./logo.jpg','./logo.png','./logo.jpg','./mark.png','./icon-v14-192.png','./icon-v14-512.png','./icon-v14-maskable.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>caches.open(CACHE)).then(c=>Promise.all(SHELL.map(u=>fetch(u,{cache:'reload'}).then(r=>{if(r.ok)return c.put(u,r)}).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k!==CDN).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const rq=e.request;if(rq.method!=='GET')return;const u=new URL(rq.url);
 if(u.origin===location.origin){
  if(rq.cache==='no-store'||u.searchParams.has('c'))return;
  e.respondWith((async()=>{const c=await caches.open(CACHE);const nav=rq.mode==='navigate';
   const hit=await c.match(rq,{ignoreSearch:nav})||(nav?await c.match('./index.html'):null);
   const net=fetch(rq,{cache:'no-store'}).then(r=>{if(r.ok)c.put(rq,r.clone());return r}).catch(()=>null);
   const r0=await net;if(r0&&r0.status<400)return r0;
   if(hit)return hit;
   const r=r0;
   if(nav){const f=await c.match('./index.html');if(f)return f;const f2=await fetch(rq,{cache:'reload'}).catch(()=>null);if(f2&&f2.ok)return f2;return new Response('<!doctype html><meta charset=utf-8><meta name=viewport content=width=device-width,initial-scale=1><title>حضور</title><body style=margin:0;height:100vh;display:flex;align-items:center;justify-content:center;background:#0a84ff;font-family:system-ui><a href=./ style=padding:16px 34px;border-radius:999px;background:#fff;color:#0a84ff;font-size:18px;font-weight:800;text-decoration:none>تحديث</a>',{headers:{'Content-Type':'text/html; charset=utf-8'}})}
   return r||new Response('',{status:504})})());return}
 if(u.hostname==='cdn.jsdelivr.net'){
  e.respondWith((async()=>{const c=await caches.open(CDN);const hit=await c.match(rq);if(hit)return hit;
   try{const r=await fetch(rq);if(r.ok||r.type==='opaque')c.put(rq,r.clone());return r}catch(_){return hit||Response.error()}})())}});
