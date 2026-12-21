// 한 번 받으면 인터넷 없이 켜지게 파일을 휴대폰에 보관한다. 바깥으로 보내는 것은 없다.
const V='sea-202612211516',FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!=V).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
// 먼저 보관한 것을 쓰고, 인터넷이 되면 조용히 새 판으로 바꿔 둔다
self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true}).then(hit=>{const net=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r}).catch(()=>hit);return hit||net})))});