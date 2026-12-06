const PREFIX='leclub:'+self.registration.scope+':';const CACHE=PREFIX+'ad370768cfa7';
const FILES=["./THIRD-PARTY-NOTICES.txt","./apple-touch-icon.png","./assets/index-B_qf4Foi.css","./assets/index-D_kQaos9.js","./assets/mapped_spraywall_preview-BsGrF2Pz.jpg","./icon-192.png","./icon-512.png","./icon-maskable-512.png","./index.html","./manifest.webmanifest","./mapped-spraywall/holds.tsv","./mapped-spraywall/wall.jpg"];
const INDEX=new URL('index.html',self.registration.scope).href;
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  try {
    await cache.addAll(FILES.map(path=>new Request(new URL(path,self.registration.scope),{cache:'reload'})));
    if (!(await (await cache.match(INDEX)).text()).includes('<meta name="routes-build" content="ad370768cfa7" />')) throw Error('Routes deployment is not yet consistent');
  } catch(error) { await caches.delete(CACHE); throw error; }
})()));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  e.respondWith(caches.open(CACHE).then(async c=>{
    let hit=await c.match(e.request,{ignoreSearch:true});
    if(!hit&&e.request.mode==='navigate'&&new URL(e.request.url).pathname===new URL(self.registration.scope).pathname)hit=await c.match(INDEX);
    return hit||fetch(e.request);
  }));
});