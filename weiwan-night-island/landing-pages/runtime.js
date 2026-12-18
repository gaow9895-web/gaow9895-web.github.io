// Serve the five r165 modules from this site without changing the authored import map.
const prefix='https://cdn.jsdelivr.net/npm/three@0.165.0/';
const paths=['build/three.module.js','examples/jsm/controls/OrbitControls.js','examples/jsm/environments/RoomEnvironment.js','examples/jsm/geometries/RoundedBoxGeometry.js','examples/jsm/lights/RectAreaLightUniformsLib.js'];
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const path=paths.find(p=>prefix+p===e.request.url);
 if(path)e.respondWith(fetch(new URL('vendor/'+path.split('/').pop(),self.location.href)));
});
