/* keeps the whole app on the iPhone, so it opens without internet */
const V='sales-34-7d9a702402',F=['./','config.js','logo.webp','a.woff2','b.woff2','zx.js','zx.wasm','icon.png','manifest.json'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('sales-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data==='go')self.skipWaiting()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),s=new URL(self.registration.scope);if(e.request.method!=='GET'||u.origin!==s.origin||!u.pathname.startsWith(s.pathname))return;
 const p=u.pathname===s.pathname+'index.html'||e.request.mode==='navigate'?s.pathname:u.pathname;e.respondWith(caches.open(V).then(c=>c.match(p,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
