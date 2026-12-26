/* Offline support: network first, cache as the offline fallback. */
const V='em2-1798262185';
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(['./','index.html','assets/lab.css','assets/lab.js','assets/widgets.js','assets/old/base.css','assets/old/mobile.css','assets/old/dark-mode.css','assets/old/theme.js','assets/old/mobile.js','assets/old/whiteboard.js','content/catalog.js','content/ch04.js','content/ch05.js','content/ch06.js','content/ch07.js','content/ch08.js','content/ch09.js','content/ch15.js','content/ch16.js','content/ch17.js','content/ch18.js','content/ch19.js','content/ch20.js','content/ch21.js','content/ch22.js','content/ch23.js','assets/katex/katex.min.css','assets/katex/katex.min.js','assets/katex/contrib/auto-render.min.js'])).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET') return;
  if(u.origin!==location.origin && !u.hostname.includes('fonts.g')) return;
  if(e.request.mode==='navigate'){ e.respondWith(fetch(e.request).then(r=>{const cl=r.clone(); caches.open(V).then(c=>c.put('index.html',cl)); return r;}).catch(()=>caches.match('index.html'))); return; }
  if(u.origin!==location.origin){ e.respondWith(caches.open(V).then(async c=>{ const hit=await c.match(e.request); if(hit) return hit; const r=await fetch(e.request); c.put(e.request,r.clone()); return r; })); return; }
  /* site files: always try the network first so a new version shows at once; fall back to the cache offline */
  e.respondWith(fetch(e.request).then(r=>{ if(r.ok){ const cl=r.clone(); caches.open(V).then(c=>c.put(e.request,cl)); } return r; })
    .catch(()=>caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true}))));
});
