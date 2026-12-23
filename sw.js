const CACHE='radar-economic-general-68';
const ROOT=new URL('./',self.location.href);
const SHELL=['./','index.html','app.js','systemic-view.js?v=5','stress-view.js?v=preview66','stress-current.js?v=preview66','stress-preview.html','stress-history-data.js','stress-history-home.js?v=general65','stress-clifs-data.js','stress-v6.html','manifest.webmanifest','icon-192.png','icon-512.png'].map(p=>new URL(p,ROOT).href);
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('radar-economic-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url);
 if(req.method!=='GET'||u.origin!==ROOT.origin||!u.pathname.startsWith(ROOT.pathname))return;
 if(req.mode!=='navigate'&&!SHELL.includes(u.href)&&u.pathname!==new URL('data.json',ROOT).pathname)return;
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  try{const response=await fetch(req);if(response.ok){try{await cache.put(req,response.clone());}catch(e){}return response;}throw Error('Network response unavailable');}
  catch(e){return await cache.match(req)|| (req.mode==='navigate'?await cache.match(new URL('index.html',ROOT).href):null)||new Response('Indisponibil offline',{status:503});}
 })());
});
