// Saugo tik programos failus darbui be interneto. Asmeninių duomenų neliečia.
const P='finansai-',C=P+'c41d7f0a2e9b';
const FILES=["index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png"].map(f=>new URL(f,self.registration.scope).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(u=>new Request(u,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith(P)&&n!==C).map(n=>caches.delete(n))))));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);u.search='';u.hash='';
const key=r.mode==='navigate'&&u.href===self.registration.scope?self.registration.scope+'index.html':u.href;
if(r.method!=='GET'||!FILES.includes(key)){e.respondWith(new Response('',{status:403}));return}
e.respondWith(caches.open(C).then(c=>c.match(key)).then(x=>x||fetch(r)))});
