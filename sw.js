var V="inv-1.19.0";
var CORE=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","apple-touch-icon.png"];
var CDN=["https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js","https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js","https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@300;400;600;700&family=Noto+Sans:wght@300;400;600;700&family=IBM+Plex+Sans+Arabic:wght@300;400;700&family=Cairo:wght@300;400;700&family=Tajawal:wght@300;400;700&family=Almarai:wght@300;400;700&family=Readex+Pro:wght@300;400;700&family=Amiri:wght@400;700&family=Noto+Naskh+Arabic:wght@400;700&family=Reem+Kufi:wght@400;700&family=IBM+Plex+Mono:wght@400;700&display=swap"];
self.addEventListener("install",function(e){
 e.waitUntil(caches.open(V).then(function(c){
  return c.addAll(CORE).then(function(){return Promise.all(CDN.map(function(u){return c.add(u).catch(function(){})}))});
 }).then(function(){return self.skipWaiting()}));
});
self.addEventListener("activate",function(e){
 e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==V}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}));
});
function nf(r){
 return new Promise(function(ok){
  var done=false;
  function fin(v){if(!done){done=true;ok(v)}}
  var t=setTimeout(function(){caches.match(r,{ignoreSearch:true}).then(function(m){if(m)fin(m)})},3500);
  fetch(r).then(function(res){
   clearTimeout(t);
   if(res&&res.ok){var cp=res.clone();caches.open(V).then(function(c){c.put(r,cp)})}
   fin(res);
  }).catch(function(){
   clearTimeout(t);
   caches.match(r,{ignoreSearch:true}).then(function(m){fin(m||(r.mode==="navigate"?caches.match("index.html"):Response.error()))});
  });
 });
}
self.addEventListener("fetch",function(e){
 var r=e.request,u=new URL(r.url);
 if(r.method!=="GET"||u.protocol.indexOf("http")!==0)return;
 if(u.hostname==="generativelanguage.googleapis.com")return;
 if(u.origin===location.origin){
  e.respondWith(nf(r));
 }else{
  e.respondWith(caches.match(r).then(function(m){
   var n=fetch(r).then(function(res){
    if(res&&(res.ok||res.type==="opaque")){var cp=res.clone();caches.open(V).then(function(c){c.put(r,cp)})}
    return res;
   }).catch(function(){return m});
   return m||n;
  }));
 }
});
