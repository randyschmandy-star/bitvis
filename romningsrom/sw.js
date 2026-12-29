// Gjør at spillet virker uten nett. Nett først, så en ny versjon kommer med en gang; lageret brukes når nettet er borte.
const LAGER = 'romningsrom-3';
const ROM = ['pirat', 'loft', 'heks', 'leke', 'rom', 'ubaat', 'museum', 'sirkus', 'slott', 'vinter', 'pyramide', 'bakeri', 'tog', 'gard', 'detektiv'];
const FILER = ['./', 'manifest.json', 'css/style.css', 'font/patrickhand.woff2', 'img/ikon-192.png', 'img/ikon-180.png', 'img/felles.webp', 'js/tale/felles.json', ...ROM.flatMap((r) => [`img/${r}.webp`, `img/${r}-gulv.webp`, `js/tale/${r}.json`]), ...['maal', 'lyd', 'opplesing', 'motor', 'gater', 'gater2', 'gater3', 'piratkahytten', 'loftet', 'heksekjokkenet', 'lekebutikken', 'romstasjonen', 'ubaaten', 'museet', 'sirkuset', 'slottet', 'vinterhytta', 'pyramiden', 'bakeriet', 'nattoget', 'bondegarden', 'detektivkontoret', 'start'].map((n) => `js/${n}.js`)];
self.addEventListener('install', (e) => e.waitUntil(caches.open(LAGER).then((c) => c.addAll(FILER)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((n) => Promise.all(n.filter((k) => k.startsWith('romningsrom-') && k !== LAGER).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const lagret = () => caches.open(LAGER).then((c) => c.match(e.request, { ignoreSearch: true }).then((s) => s ?? (e.request.mode === 'navigate' ? c.match('./') : undefined)));
  e.respondWith((async () => {
    try {
      const styr = new AbortController(), t = setTimeout(() => styr.abort(), 4000), svar = await fetch(e.request, { signal: styr.signal }); clearTimeout(t);
      if (svar.ok) { const kopi = svar.clone(); e.waitUntil(caches.open(LAGER).then((c) => c.put(e.request, kopi))); }
      return svar;
    } catch { return (await lagret()) ?? Response.error(); }
  })());
});
