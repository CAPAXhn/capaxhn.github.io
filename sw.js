// CAPAX · avisos en el teléfono (v2.68) y app guardada (v2.95): abre desde la copia del teléfono, sin esperar la señal.
// Solo se guarda la pantalla (index.html), nunca datos. La copia la cambia index.html cuando hay versión nueva. Para borrarla: abrir con ?limpio=1
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),b=new URL(self.registration.scope).pathname;
  if(e.request.mode!=='navigate'||e.request.method!=='GET'||u.origin!==self.location.origin||(u.pathname!==b&&u.pathname!==b+'index.html'))return;
  if(/[?&]limpio/.test(u.search)){e.respondWith(caches.delete('capax-app').then(()=>fetch(b,{cache:'reload'})));return}
  e.respondWith(caches.open('capax-app').then(c=>c.match('app')).catch(()=>null).then(r=>r||fetch(e.request)))});
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{let d={};try{d=e.data?e.data.json():{}}catch(x){}
  e.waitUntil(self.registration.showNotification(d.t||'CAPAX',{body:d.b||'Tenés un aviso nuevo.',icon:'aviso-192.png',badge:'aviso-silueta.png',tag:'capax-'+(d.k||'aviso'),lang:'es',data:{o:d.o||'avisos'}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const o=String((e.notification.data||{}).o||'avisos');
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(async l=>{
    const c=l.find(x=>new URL(x.url).pathname===new URL(self.registration.scope).pathname&&!/[?&]d=/.test(x.url));
    if(c){try{const f=await c.focus();(f||c).postMessage({nt:o});return}catch(x){}}
    return self.clients.openWindow('./#n='+encodeURIComponent(o))}))});
