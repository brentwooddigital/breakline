/* Breakline offline copy (Dec 21, 2026). The network always comes first for the page and its data, so an old
   number is only ever shown when there is no connection (the page says so). Fonts, icons and the chart
   library rarely change, so those come from the saved copy. */
const V='bl-1', FIXED=/\/(fonts|vendor|img)\/|\/icon-\d+\.png$/;
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>Promise.all(['./','data.json','plan.json','splash.js'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x.startsWith('bl-')).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request, u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==location.origin)return;
 u.search='';u.hash='';const key=u.href;
 const save=x=>{if(x&&x.ok&&x.status===200){const y=x.clone();e.waitUntil(caches.open(V).then(c=>c.put(key,y)))}return x};
 if(FIXED.test(u.pathname)){e.respondWith(caches.match(key).then(h=>h||fetch(r).then(save)));return}
 e.respondWith(fetch(r).then(save).catch(()=>caches.match(key).then(h=>h||(r.mode==='navigate'?caches.match(new URL('./',self.registration.scope).href):null)||Response.error())));
});
