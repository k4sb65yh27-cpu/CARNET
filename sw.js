const V='carnet-v3.0.0';
// visuels d'exercices : fichiers fixes, gardés d'une version à l'autre
const X='carnet-ex3d-1';
const ASSETS=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(ASSETS.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x!==X).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const q=e.request;
  if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
  if(new URL(q.url).pathname.includes('/ex/')){
    e.respondWith(caches.open(X).then(c=>c.match(q).then(m=>m||fetch(q).then(r=>{if(r.ok&&r.type==='basic')c.put(q,r.clone());return r}))));
    return}
  e.respondWith(
    fetch(q,{cache:'no-cache'}).then(r=>{
      // seules les réponses 200 du site sont mises en cache : une page de connexion ou une erreur ne remplace jamais un fichier
      if(r.ok&&r.type==='basic'){const c=r.clone();caches.open(V).then(x=>x.put(q,c))}
      return r})
      .catch(()=>caches.match(q,{ignoreSearch:true}).then(r=>r||(q.mode==='navigate'?caches.match('./index.html'):Response.error())))
  );
});
