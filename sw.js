const CACHE='career-wellness-local-shell-v5.1-white';
const SHELL=['index.html','style.css','app.js','extras.js','career-plan.js','pwa-install.js','manifest.webmanifest','icon-192.png','icon-512.png'].map(p=>new URL(p,self.registration.scope).href);
function valid(response,url){
 if(!response.ok||response.redirected)return false;
 const path=new URL(url).pathname,type=response.headers.get('content-type')||'';
 if(path.endsWith('.js'))return /javascript|ecmascript/i.test(type);
 if(path.endsWith('.css'))return type.includes('text/css');
 if(path.endsWith('.png'))return type.includes('image/png');
 if(path.endsWith('.webmanifest'))return /json/i.test(type);
 return type.includes('text/html');
}
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 // The worker can install even when a single public shell asset is unavailable.
 await Promise.allSettled(SHELL.map(async url=>{
  const response=await fetch(url,{credentials:'same-origin',cache:'reload'});
  if(valid(response,url))await cache.put(url,response);
 }));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const keys=await caches.keys();
 await Promise.all(keys.filter(k=>k.startsWith('career-wellness-local-shell-')&&k!==CACHE).map(k=>caches.delete(k)));
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const req=event.request; if(req.method!=='GET')return;
 const url=new URL(req.url); if(url.origin!==location.origin||!SHELL.includes(url.href))return;
 event.respondWith((async()=>{
  try{
   const response=await fetch(req);
   if(valid(response,url.href)){
    const cache=await caches.open(CACHE);
    await cache.put(req,response.clone());
   }
   return response;
  }catch{
   return (await caches.match(req))||Response.error();
  }
 })());
});
