// Opens the saved copy at once, then refreshes it from this site in the background, so a change shows the next time the map is opened.
const V='silverstar-4',FILES=['./','index.html','style.css','app.js','offline.js','lib/three.min.js','lib/OrbitControls.js','fonts/overpass-latin.woff2','map/heights.js','map/runs.js','map/nordic.js','map/topo.js','manifest.webmanifest','icon.svg'];
const KNOWN=new Set(FILES.map(f=>new URL(f,self.registration.scope).href));
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('silverstar-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);u.search=u.hash='';if(e.request.method!=='GET'||!KNOWN.has(u.href))return;
 const fresh=caches.open(V).then(c=>fetch(u.href,{cache:'no-cache'}).then(n=>n.ok&&!n.redirected&&n.type==='basic'?c.put(u.href,n.clone()).then(()=>n):n));
 fresh.catch(()=>{});e.waitUntil(fresh.catch(()=>{}));
 e.respondWith(caches.open(V).then(c=>c.match(u.href)).then(r=>r||fresh))});
