// Keeps a copy of the app on the phone so it opens with no internet.
// Change the number whenever any app file changes, and phones fetch the new version.
const V = 'impact-gym-1.1.0';
const FILES = ['./', 'index.html', 'style.css', 'figure.js', 'exercises.js', 'poses.js', 'library.js', 'library2.js', 'library3.js', 'store.js', 'opening.js', 'app.js', 'crown.png', 'logo.png', 'clank-20.wav', 'clank-15.wav', 'clank-10.wav', 'clank-rack.wav', 'icon-192.png', 'icon-512.png', 'manifest.webmanifest'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('impact-gym-') && k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(V).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
