// Offline-first shell. Pages use the network first (so updates arrive) and fall back to the cache.
// Images and fonts load from the cache first and refresh in the background.
const V="3rd-floor-v3",SHELL=["./","index.html","manifest.json","icon-180.png","icon-192.png","icon-512.png"];
const ASSETS=["coach/manifest.json","coach/008c80be46.mp3","coach/01ecd915f7.mp3","coach/04d85c8571.mp3","coach/056e7764e8.mp3","coach/09952008d1.mp3","coach/0aa2a405b5.mp3","coach/0d3d694853.mp3","coach/0d613109cc.mp3","coach/0e768a865a.mp3","coach/143dd46f7b.mp3","coach/16e018ece5.mp3","coach/1af263cefb.mp3","coach/1c272e4b83.mp3","coach/1e077c695f.mp3","coach/2049504249.mp3","coach/23ef7eb6d8.mp3","coach/272a4c415b.mp3","coach/2783e92169.mp3","coach/290d4d70f3.mp3","coach/2abd7e9481.mp3","coach/2cb4f4ec48.mp3","coach/2ecd388257.mp3","coach/35b70a596d.mp3","coach/364dfc5186.mp3","coach/3df9b829ff.mp3","coach/3f4eca6a3a.mp3","coach/433373a9f2.mp3","coach/46da65fc03.mp3","coach/48e39adef7.mp3","coach/48e6e11d1c.mp3","coach/492aeab4ce.mp3","coach/5020b8a8ed.mp3","coach/54f2480456.mp3","coach/55a90f6492.mp3","coach/56061a5016.mp3","coach/561d1527f5.mp3","coach/5a16a20feb.mp3","coach/61a7cc4942.mp3","coach/65e37be890.mp3","coach/663c6ecd51.mp3","coach/70d2864811.mp3","coach/75387b8a34.mp3","coach/75f3f06a9b.mp3","coach/7ce558caeb.mp3","coach/7e22f72775.mp3","coach/7eb3a144d2.mp3","coach/7eb81520df.mp3","coach/86393b2736.mp3","coach/86efe1848f.mp3","coach/87fcccea4a.mp3","coach/882c04dcf9.mp3","coach/88e9d19903.mp3","coach/89b0fc1f69.mp3","coach/8bac9bcd20.mp3","coach/8d10254af8.mp3","coach/8f915850a9.mp3","coach/901c1bb05d.mp3","coach/96204b1d4e.mp3","coach/964e0cda69.mp3","coach/98162b10e7.mp3","coach/9819cd9aa8.mp3","coach/9c48806d97.mp3","coach/9dab754c74.mp3","coach/a18d6eaa34.mp3","coach/a8708a8148.mp3","coach/a871cb5d7a.mp3","coach/a9fbdc802e.mp3","coach/aa1cb4d6ea.mp3","coach/ac86090ee8.mp3","coach/adfe9267cc.mp3","coach/b0a8ce3076.mp3","coach/b135633060.mp3","coach/b4c4cc09ff.mp3","coach/b58b5a8ced.mp3","coach/b8abc74266.mp3","coach/be3198f8b1.mp3","coach/beb7834050.mp3","coach/bee2fcd82d.mp3","coach/c1cea1e589.mp3","coach/c4b4b74cbb.mp3","coach/c502e81bb1.mp3","coach/c86e1693c2.mp3","coach/cccfc37021.mp3","coach/cdde733e9d.mp3","coach/ce916e3d31.mp3","coach/cfc3faf03f.mp3","coach/d083ef46f2.mp3","coach/d09e348815.mp3","coach/d32c59a4e3.mp3","coach/d352c51989.mp3","coach/d5ea118f73.mp3","coach/d608a0698c.mp3","coach/d711285878.mp3","coach/d798557371.mp3","coach/d824f8186c.mp3","coach/db2d79efbb.mp3","coach/dc0cc21e92.mp3","coach/e60316dbfb.mp3","coach/e60bc247f1.mp3","coach/e6126907ec.mp3","coach/e7bd25edd5.mp3","coach/ea1b661c03.mp3","coach/ee74cec7bb.mp3","coach/f16d32a5ca.mp3","coach/f3cd4632fc.mp3","coach/f43c78a98d.mp3","coach/fc6ce7d68c.mp3","gear/band.jpg","gear/bangles.jpg","gear/blocks.jpg","gear/db.jpg","gear/kb.jpg","gear/mat.jpg","gear/peanut.jpg","gear/pullup.jpg","gear/roller.jpg","gear/spiky.jpg","gear/straps.jpg","gear/tubes.jpg","how/cablerow.jpg","how/chest.jpg","how/chinup.jpg","how/curl.jpg","how/dip.jpg","how/facepull.jpg","how/incline.jpg","how/knees.jpg","how/lateral.jpg","how/legcurl.jpg","how/legext.jpg","how/legpress.jpg","how/lunge.jpg","how/pallof.jpg","how/pecfly.jpg","how/pushdown.jpg","how/rdl.jpg","how/reardelt.jpg","how/row.jpg","how/smith.jpg","img/adjustable-bench.jpg","img/assisted-dip-chin.jpg","img/barbell-rack.jpg","img/dual-pulley.jpg","img/dumbbell-rack.jpg","img/leg-curl.jpg","img/leg-extension.jpg","img/leg-press.jpg","img/multi-press.jpg","img/pec-fly-rear-delt.jpg","img/seated-row.jpg","img/smith-machine.jpg","muscles/cablerow.jpg","muscles/chest.jpg","muscles/chinup.jpg","muscles/curl.jpg","muscles/dip.jpg","muscles/facepull.jpg","muscles/incline.jpg","muscles/knees.jpg","muscles/lateral.jpg","muscles/legcurl.jpg","muscles/legext.jpg","muscles/legpress.jpg","muscles/lunge.jpg","muscles/pallof.jpg","muscles/pecfly.jpg","muscles/plank.jpg","muscles/pushdown.jpg","muscles/rdl.jpg","muscles/reardelt.jpg","muscles/row.jpg","muscles/smith.jpg"];
const isAsset=u=>/\/(gear|how|img|muscles|coach)\//.test(u.pathname)||u.hostname==="fonts.googleapis.com"||u.hostname==="fonts.gstatic.com";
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
