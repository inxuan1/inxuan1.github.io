const cacheName='wordmole-2.3-online';
const shell=['./','./index.html','./manifest.webmanifest','./icon192.png','./icon512.png','./apple.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(shell)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==cacheName).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const req=e.request;
 if(req.method!=='GET'||new URL(req.url).origin!==self.location.origin)return;
 if(req.url.includes('.apk'))return;
 e.respondWith(caches.open(cacheName).then(async c=>{
  const hit=await c.match(req,{ignoreSearch:true});
  if(hit)return hit;
  const res=await fetch(req);
  if(res.ok&&/english-\d+\.bin|vosk\.js/.test(new URL(req.url).pathname))c.put(req,res.clone());
  return res;
 }));
});
