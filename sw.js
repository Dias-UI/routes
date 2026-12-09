const PREFIX='leclub:'+self.registration.scope+':';const CACHE=PREFIX+'6e1e17d5d86c';
const FILES=["./SOURCE-OFFER.txt","./THIRD-PARTY-NOTICES.txt","./apple-touch-icon.png","./assets/ai-worker-CR4aMuTU.js","./assets/index-CzLV5DHN.css","./assets/index-DmJjYGK_.js","./assets/mapped_spraywall_preview-BsGrF2Pz.jpg","./google-sign-in.png","./icon-192.png","./icon-512.png","./icon-maskable-512.png","./index.html","./licenses/AGPL-3.0.txt","./licenses/COMPONENT-NOTICES.md","./licenses/ONNXRuntime-LICENSE.txt","./licenses/ONNXRuntime-ThirdPartyNotices.txt.txt","./licenses/ORT-ATTRIBUTION.md","./licenses/Vite-6.4.5-MIT.txt","./licenses/abseil_cpp-LICENSE.txt","./licenses/date-LICENSE.txt.txt","./licenses/eigen3-COPYING.APACHE.txt","./licenses/eigen3-COPYING.BSD.txt","./licenses/eigen3-COPYING.MINPACK.txt","./licenses/eigen3-COPYING.MPL2.txt","./licenses/eigen3-COPYING.README.txt","./licenses/eigen3-LICENSE.txt","./licenses/emscripten-LICENSE.txt","./licenses/emscripten-system-lib-compiler-rt-LICENSE.TXT.txt","./licenses/emscripten-system-lib-libcxx-LICENSE.TXT.txt","./licenses/emscripten-system-lib-libcxxabi-LICENSE.TXT.txt","./licenses/emscripten-system-lib-libunwind-LICENSE.TXT.txt","./licenses/emscripten-system-lib-mimalloc-LICENSE.txt","./licenses/flatbuffers-LICENSE.txt","./licenses/googletest-LICENSE.txt","./licenses/gsl-LICENSE.txt","./licenses/gsl-ThirdPartyNotices.txt.txt","./licenses/llvm-LICENSE.TXT.txt","./licenses/llvm-compiler-rt-LICENSE.TXT.txt","./licenses/llvm-libcxx-LICENSE.TXT.txt","./licenses/llvm-libcxxabi-LICENSE.TXT.txt","./licenses/nlohmann_json-LICENSE.MIT.txt","./licenses/onnx-LICENSE.txt","./licenses/protobuf-LICENSE.txt","./licenses/re2-LICENSE.txt","./licenses/safeint-LICENSE.txt","./manifest.webmanifest","./mapped-spraywall/holds.tsv","./mapped-spraywall/wall.jpg","./models/cf6157365a3a0e7c76a60aa3f5329fa1850511a36a1afb2b0fd1300894020ada.onnx","./ort/f654a21731a266d2ba5f540e84121669dfd4d229d899f63e87319f70549c96d2/ort-wasm-simd-threaded.mjs","./ort/f654a21731a266d2ba5f540e84121669dfd4d229d899f63e87319f70549c96d2/ort-wasm-simd-threaded.wasm"];
const INTEGRITY={"./assets/ai-worker-CR4aMuTU.js":"sha256-cK8Dtm9ngMNwAilmF8SAcvWeaajax975l2QsHfwut0I=","./models/cf6157365a3a0e7c76a60aa3f5329fa1850511a36a1afb2b0fd1300894020ada.onnx":"sha256-z2FXNlo6Dnx2pgqj9TKfoYUFEaNqGvsrD9EwCJQCCto=","./ort/f654a21731a266d2ba5f540e84121669dfd4d229d899f63e87319f70549c96d2/ort-wasm-simd-threaded.mjs":"sha256-oBLg4ctWRYxy4Sa1nwK55erxJav+c2SeUkUehRP+Lgc=","./ort/f654a21731a266d2ba5f540e84121669dfd4d229d899f63e87319f70549c96d2/ort-wasm-simd-threaded.wasm":"sha256-J81V2W6O3MN6QAE8Hav9QGMeXdsPgxxo7l5zB5haRXc="};
const INDEX=new URL('index.html',self.registration.scope).href;
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  try {
    await cache.addAll(FILES.map(path=>new Request(new URL(path,self.registration.scope),{cache:'reload',integrity:INTEGRITY[path]||''})));
    if (!(await (await cache.match(INDEX)).text()).includes('<meta name="routes-build" content="6e1e17d5d86c" />')) throw Error('Routes deployment is not yet consistent');
  } catch(error) { await caches.delete(CACHE); throw error; }
})()));
self.addEventListener('message',e=>{
  const port=e.ports[0];
  if(!port||!e.source?.url.startsWith(self.registration.scope))return;
  if(e.data?.type==='routes-version')port.postMessage({version:'6e1e17d5d86c'});
  if(e.data?.type==='routes-activate')e.waitUntil((async()=>{
    const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true});
    if(windows.some(w=>w.id!==e.source.id&&w.url.startsWith(self.registration.scope))){
      port.postMessage({reason:'Save and close other Routes windows, then try again.'});return;
    }
    await self.skipWaiting();
    port.postMessage({ok:true});
  })());
});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  e.respondWith(caches.open(CACHE).then(async c=>{
    let hit=await c.match(e.request,{ignoreSearch:true});
    if(!hit&&e.request.mode==='navigate'&&new URL(e.request.url).pathname===new URL(self.registration.scope).pathname)hit=await c.match(INDEX);
    return hit||fetch(e.request);
  }));
});