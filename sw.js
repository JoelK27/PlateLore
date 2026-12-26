// Gym-Logbuch: Offline-Cache. Bei jeder neuen Version VERSION erhöhen.
const VERSION='gym-v2';
const CORE=['./','./index.html','./app.js','./uebungen.js','./archivo.woff2','./manifest.json','./icon-180.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('gym-')&&k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
// Alles aus einem Guss aus dem Cache: startet sofort, auch bei schlechtem Empfang im Studio.
// Neue Versionen kommen über eine geänderte sw.js und sind beim nächsten Öffnen da.
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(caches.open(VERSION).then(c=>c.match(r.mode==='navigate'?'./index.html':r,{ignoreSearch:true})).then(h=>h||fetch(r)));
});
