const C='classeur-eps-8fa82d9b22aa';const F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
const nav=e.request.mode==='navigate',key=nav?'index.html':e.request;
e.respondWith(caches.open(C).then(c=>c.match(key,{ignoreSearch:true}).then(hit=>{
const net=fetch(nav?new Request(e.request.url,{cache:'no-cache'}):e.request).then(r=>{if(r&&r.ok)c.put(key,r.clone());return r;});
if(hit){e.waitUntil(net.catch(()=>{}));return hit;}
return net.catch(()=>c.match('index.html'));})));});
