/* Service worker: always asks the server for the newest copy; cached copy only if offline. */
var C='ae-app-v4';
self.addEventListener('install',function(e){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==C}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
 var r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(fetch(r,{cache:'no-cache'}).then(function(res){var c=res.clone();caches.open(C).then(function(k){k.put(r,c)});return res}).catch(function(){return caches.match(r)}));
});
