const CACHE='skillup-champions-v15';
const ASSETS=['./','./index.html','./styles.css','./curriculum.js','./exam-bank.js','./spreadsheet-bank.js','./cohort5-expansion-bank.js','./cohort5-final-questions.js','./graphic-design-final-questions.js','./graphic-design-source.js','./cohort5-complete-question-bank.js','./cohort5-final-100-bank.js','./video-photo-source.js','./app.js','./manifest.webmanifest'];
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(ASSETS);await self.skipWaiting();})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(key=>key.startsWith('skillup-champions-')&&key!==CACHE).map(key=>caches.delete(key)));await self.clients.claim();})()));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return;
 const url=new URL(event.request.url);
 const isAppAsset=url.origin===self.location.origin&&(event.request.mode==='navigate'||/\\.(?:js|css)$/.test(url.pathname));
 if(isAppAsset){
  event.respondWith((async()=>{try{const response=await fetch(event.request,{cache:'no-store'});if(response&&response.ok){const cache=await caches.open(CACHE);cache.put(event.request,response.clone());}return response;}catch(error){const cached=await caches.match(event.request);return cached||caches.match('./index.html');}})());
  return;
 }
 event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request).then(response=>{if(response&&response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy));}return response;}).catch(()=>caches.match('./index.html'))));
});
