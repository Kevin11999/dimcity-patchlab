// Keeps the viewer page on the phone so it opens without internet. The data of a QR is in the link after the #, which never reaches this file.
const V = 'patchlab-qr-v1', FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon.svg', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('patchlab-qr-') && k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
// the saved page first (works offline), the network in the background to keep it fresh
self.addEventListener('fetch', e => {
  const r = e.request; if(r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(caches.open(V).then(async c => {
    const hit = await c.match(r, { ignoreSearch:true }) || (r.mode === 'navigate' ? await c.match('index.html') : null);
    const net = fetch(r).then(res => { if(res && res.ok) c.put(r, res.clone()); return res; }).catch(() => null);
    return hit || (await net) || new Response('Offline', { status:503 });
  }));
});
