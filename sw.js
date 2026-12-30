const C='planner-v1',V='https://www.gstatic.com/firebasejs/12.0.0/firebase-';
const BASE=['./','index.html','manifest.webmanifest','icon-192.png',V+'app.js',V+'auth.js',V+'firestore.js'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(BASE)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('planner-')&&n!=C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
if(e.request.method!='GET'||![location.host,'www.gstatic.com','fonts.googleapis.com','fonts.gstatic.com'].includes(u.host))return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const x=r.clone();caches.open(C).then(c=>c.put(e.request,x))}return r}).catch(()=>caches.match(e.request)))});
