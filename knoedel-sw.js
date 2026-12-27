// Knödel Krawall: startet auch ohne oder mit schlechtem Netz.
// Zuerst immer die neueste Fassung aus dem Netz, nur wenn das nicht klappt, die zuletzt geladene.
const C='knoedel-1',SEITE='./knoedel-krawall.html';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.add(new Request(SEITE,{cache:'no-cache'}))).catch(()=>{}).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url),schrift=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
 if(schrift){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(a=>{const k=a.clone();caches.open(C).then(c=>c.put(r,k)).catch(()=>{});return a})));return}
 if(r.mode!=='navigate'||!u.pathname.endsWith('/knoedel-krawall.html'))return;
 e.respondWith((async()=>{const c=await caches.open(C),netz=fetch(r.url,{cache:'no-cache',...(AbortSignal.timeout?{signal:AbortSignal.timeout(15000)}:{})}).then(async a=>{if(a.ok)await c.put(SEITE,a.clone());return a}),alt=await c.match(SEITE);if(!alt)return netz;e.waitUntil(netz.catch(()=>{}));
  return Promise.race([netz.then(a=>a.ok?a:alt),new Promise(f=>setTimeout(()=>f(alt),4000))]).catch(()=>alt)})())});
