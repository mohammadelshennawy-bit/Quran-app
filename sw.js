const C='mushaf-1.8.1-abc5d41',F=['./','./index.html','./download.html','./manifest.json','./icon-192.png','./favicon-32.png','./favicon.ico','./icon-512.png','./fonts/q1.ttf','./fonts/q2.ttf','./fonts/q3.ttf','./fonts/q4.ttf','./fonts/q5.ttf'];
const FAHD_CACHE = 'mishkat-fahd-pages-v1';
const FAHD_PATH = new URL('fahd-pages/',self.registration.scope).pathname;
self.addEventListener('install',event=>event.waitUntil(
 caches.open(C).then(cache=>cache.addAll(F.map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting())
));
self.addEventListener('activate',event=>event.waitUntil(
 caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('mushaf-') && key!==C).map(key=>caches.delete(key)))).then(()=>self.clients.claim())
));
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url);
 if(event.request.method!=='GET' || url.origin!==location.origin)return;
 const cacheName=url.pathname.startsWith(FAHD_PATH)?FAHD_CACHE:C;
 event.respondWith(caches.match(event.request,{cacheName}).then(response=>response || fetch(event.request)));
});
