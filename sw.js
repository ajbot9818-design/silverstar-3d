// Saves the whole map on the device. Change V whenever any file changes.
const V='silverstar-1',FILES=['./','index.html','app.js','lib/three.min.js','lib/OrbitControls.js','data/heights.js','data/runs.js','data/topo.js','manifest.webmanifest','icon.svg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('silverstar-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const font=/fonts\.(googleapis|gstatic)\.com$/.test(new URL(e.request.url).hostname);
 e.respondWith(caches.match(e.request,{ignoreSearch:!font}).then(r=>r||fetch(e.request).then(n=>{if(font){const c=n.clone();caches.open(V).then(k=>k.put(e.request,c))}return n})))});
