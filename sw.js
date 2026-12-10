// Guarda el juego en el móvil para jugar sin conexión. Cambia VERSION al publicar cambios.
const VERSION='audio-v4';
const FILES=["./", "./index.html", "./manifest.json", "./icon-180.png", "./icon-512.png", "./audio/melafo.mp3", "./img/heroe-quieto.png", "./img/heroe-andar1.png", "./img/heroe-andar2.png", "./img/heroe-andar3.png", "./img/heroe-andar4.png", "./img/heroe-lanzar.png", "./img/heroe-golpe.png", "./img/grafitero-andar1.png", "./img/grafitero-andar2.png", "./img/grafitero-andar3.png", "./img/grafitero-ataque.png", "./img/grafitero-golpe.png", "./img/punki-andar1.png", "./img/punki-andar2.png", "./img/punki-andar3.png", "./img/punki-ataque.png", "./img/punki-golpe.png", "./img/maton-andar1.png", "./img/maton-andar2.png", "./img/maton-andar3.png", "./img/maton-ataque.png", "./img/maton-golpe.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
