const CACHE='elite-demain-v15';
const FILES=['./','./index.html','./questions.js','./francais.js','./francais2.js','./anglais.js','./culture.js','./figures.js','./explications.js','./pieges.js','./pieges2.js','./portails.js','./manifest.webmanifest','./icone-192.png','./icone-512.png','./icone-masque-512.png','./elite-de-demain-accueil.webp'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('elite-demain-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
// Réseau d'abord (les mises à jour arrivent), cache si hors ligne
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('./index.html'))))});
