// CAPAX · notificaciones en el teléfono (v2.68). Solo muestra avisos y abre la app: no guarda páginas ni datos.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{let d={};try{d=e.data?e.data.json():{}}catch(x){}
  e.waitUntil(self.registration.showNotification(d.t||'CAPAX',{body:d.b||'Tenés un aviso nuevo.',icon:'aviso-192.png',badge:'aviso-silueta.png',tag:'capax-'+(d.k||'aviso'),lang:'es',data:{o:d.o||'avisos'}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const o=String((e.notification.data||{}).o||'avisos');
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(async l=>{
    const c=l.find(x=>new URL(x.url).pathname===new URL(self.registration.scope).pathname&&!/[?&]d=/.test(x.url));
    if(c){try{const f=await c.focus();(f||c).postMessage({nt:o});return}catch(x){}}
    return self.clients.openWindow('./#n='+encodeURIComponent(o))}))});
