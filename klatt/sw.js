// Gjør at spillet virker uten nett. Nett først, så en ny versjon kommer med en gang; lageret brukes når nettet er borte.
const LAGER = 'klatt-1';
const FILER = ['./', 'manifest.json', 'css/style.css', 'font/gabarito.woff2', 'ikon/ikon-192.png', 'ikon/apple-touch-icon.png',
  ...['stempler', 'penner', 'lager', 'strek', 'motor', 'app'].map((n) => `js/${n}.js`),
  ...['ballong', 'speil', 'fargelegg', 'kattunge', 'valper', 'skater', 'mandala', 'lagune'].map((n) => `img/${n}.jpg`)];
self.addEventListener('install', (e) => e.waitUntil(caches.open(LAGER).then((c) => c.addAll(FILER)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((n) => Promise.all(n.filter((k) => k.startsWith('klatt-') && k !== LAGER).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const lagret = () => caches.open(LAGER).then((c) => c.match(e.request, { ignoreSearch: true }).then((s) => s ?? (e.request.mode === 'navigate' ? c.match('./') : undefined)));
  if (/\.(jpg|png|woff2)$/.test(u.pathname)) { e.respondWith(lagret().then((s) => s ?? fetch(e.request))); return; }
  e.respondWith((async () => {
    try {
      const styr = new AbortController(), t = setTimeout(() => styr.abort(), 4000), svar = await fetch(e.request, { signal: styr.signal }); clearTimeout(t);
      if (svar.ok) { const kopi = svar.clone(); e.waitUntil(caches.open(LAGER).then((c) => c.put(e.request, kopi))); }
      return svar;
    } catch { return (await lagret()) ?? Response.error(); }
  })());
});
