const version='wj-shell-v6-1',assets=['index.html','open-v6.js','journal-v6.js','scenes/bridge.webp','book0.txt','book1.txt','icon192.png','icon512.png','A.webmanifest','B.webmanifest'];
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(assets)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('wj-shell-')&&k!==version).map(k=>caches.delete(k)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);if(e.request.method!=='GET'||!u.href.startsWith(self.registration.scope))return;
 const path=u.pathname.slice(new URL(self.registration.scope).pathname.length)||'index.html';
 const scene=/^scenes\/[a-z0-9]+\.webp$/.test(path);if(!assets.includes(path)&&!scene)return;
 e.respondWith((async()=>{
  const c=await caches.open(version);
  if(scene){const hit=await c.match(path);if(hit)return hit}
  try{const r=await fetch(e.request);if(r.ok)await c.put(path,r.clone());return r}catch{return (await c.match(path))||Response.error()}
 })())
})
