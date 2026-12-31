// Gjør at oversikten virker uten nett. Nett først, lageret når nettet er borte.
const LAGER = 'spill-1';
const FILER = ['./', 'style.css', 'manifest.json', '../font/gabarito.woff2', 'ikon/ikon-192.png', '../ikon/ikon-512.png', '../romningsrom/img/ikon.png',
  ...['dyphavet', 'theo-og-tarzan', 'skattejakt', 'kattekafe', 'klatt', 'parvis'].map((n) => `../${n}/ikon/ikon-512.png`)];
self.addEventListener('install', (e) => e.waitUntil(caches.open(LAGER).then((c) => c.addAll(FILER)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((n) => Promise.all(n.filter((k) => k.startsWith('spill-') && k !== LAGER).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const lager = await caches.open(LAGER);
    try {
      const svar = await fetch(e.request, { signal: AbortSignal.timeout(4000) });
      if (svar.ok) e.waitUntil(lager.put(e.request, svar.clone()));
      return svar;
    } catch { return (await lager.match(e.request, { ignoreSearch: true })) ?? Response.error(); }
  })());
});
