// Offline-first shell. Pages use the network first (so updates arrive) and fall back to the cache.
// Images and fonts load from the cache first and refresh in the background.
const V="3rd-floor-v2",SHELL=["./","index.html","manifest.json","icon-180.png","icon-192.png","icon-512.png"];
const ASSETS=["gear/band.jpg","gear/bangles.jpg","gear/blocks.jpg","gear/db.jpg","gear/kb.jpg","gear/mat.jpg","gear/peanut.jpg","gear/pullup.jpg","gear/roller.jpg","gear/spiky.jpg","gear/straps.jpg","gear/tubes.jpg","how/cablerow.jpg","how/chest.jpg","how/chinup.jpg","how/curl.jpg","how/dip.jpg","how/facepull.jpg","how/incline.jpg","how/knees.jpg","how/lateral.jpg","how/legcurl.jpg","how/legext.jpg","how/legpress.jpg","how/lunge.jpg","how/pallof.jpg","how/pecfly.jpg","how/pushdown.jpg","how/rdl.jpg","how/reardelt.jpg","how/row.jpg","how/smith.jpg","img/adjustable-bench.jpg","img/assisted-dip-chin.jpg","img/barbell-rack.jpg","img/dual-pulley.jpg","img/dumbbell-rack.jpg","img/leg-curl.jpg","img/leg-extension.jpg","img/leg-press.jpg","img/multi-press.jpg","img/pec-fly-rear-delt.jpg","img/seated-row.jpg","img/smith-machine.jpg","muscles/cablerow.jpg","muscles/chest.jpg","muscles/chinup.jpg","muscles/curl.jpg","muscles/dip.jpg","muscles/facepull.jpg","muscles/incline.jpg","muscles/knees.jpg","muscles/lateral.jpg","muscles/legcurl.jpg","muscles/legext.jpg","muscles/legpress.jpg","muscles/lunge.jpg","muscles/pallof.jpg","muscles/pecfly.jpg","muscles/plank.jpg","muscles/pushdown.jpg","muscles/rdl.jpg","muscles/reardelt.jpg","muscles/row.jpg","muscles/smith.jpg"];
const isAsset=u=>/\/(gear|how|img|muscles)\//.test(u.pathname)||u.hostname==="fonts.googleapis.com"||u.hostname==="fonts.gstatic.com";
self.addEventListener("install",e=>e.waitUntil((async()=>{
 const c=await caches.open(V);
 await c.addAll(SHELL);
 await Promise.all(ASSETS.map(a=>c.add(a).catch(()=>{})));
 await self.skipWaiting();
})()));
self.addEventListener("activate",e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k!==V)await caches.delete(k);
 await self.clients.claim();
})()));
const keep=r=>r&&(r.ok||r.type==="opaque");
self.addEventListener("fetch",e=>{
 const q=e.request,u=new URL(q.url);
 if(q.method!=="GET")return;
 if(isAsset(u)){
  e.respondWith(caches.open(V).then(async c=>{
   const hit=await c.match(q);
   const net=fetch(q).then(r=>{if(keep(r))c.put(q,r.clone());return r}).catch(()=>hit);
   return hit||net;
  }));
  return;
 }
 if(u.origin!==location.origin)return;
 e.respondWith(fetch(q).then(r=>{if(r.ok){const copy=r.clone();caches.open(V).then(c=>c.put(q,copy))}return r})
  .catch(()=>caches.match(q,{ignoreSearch:true}).then(r=>r||(q.mode==="navigate"?caches.match("index.html"):undefined))));
});
