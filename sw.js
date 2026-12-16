const core=[
 "index.html",
 "manifest.webmanifest",
 "favicon.webp",
 "favicon.ico",
 "icon-192.png",
 "icon-180.png",
 "icon-512.png",
 "media/b1a37eba49afc50f.png",
 "media/photos/benzene.svg",
 "assets/draft-v4.css",
 "assets/pop-panels.css",
 "assets/lobby-pages.js",
 "assets/salt-water.webp",
 "assets/game.css",
 "assets/lobby-background-portrait.webp",
 "assets/salt-keep.webp",
 "assets/guide.js",
 "assets/lobby-background.webp",
 "assets/reaction-reader.js",
 "assets/draft-ui.js",
 "assets/specimens.js",
 "assets/draft-rules.js",
 "assets/lobby-pages.css",
 "assets/AP_Ver4_config.js",
 "assets/languages.js",
 "assets/home-guide.js",
 "assets/light.css",
 "assets/game.js",
 "assets/pop-ui.css"
];
const prefix='nekeme-chemistry-ap-', version=prefix+'1';
const root=new URL(self.registration.scope);
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(version);
 await cache.addAll(core.map(p=>new Request(new URL(p,root),{cache:'reload'})));
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==version)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==root.origin||!u.pathname.startsWith(root.pathname)||r.headers.has('range'))return;
 const path=u.pathname.slice(root.pathname.length)||'index.html';
 if(!core.includes(path)&&!/^(media|stamps)\/.+\.(png|jpe?g|webp|svg|gif)$/i.test(path))return;
 const key=new URL(path,root).href;
 e.respondWith((async()=>{
  const cache=await caches.open(version);
  try{
   const response=await fetch(r);
   if(response.status===200&&!response.redirected)await cache.put(key,response.clone()).catch(()=>{});
   return response;
  }catch(err){
   const saved=await cache.match(key);
   if(saved)return saved;
   throw err;
  }
 })());
});
