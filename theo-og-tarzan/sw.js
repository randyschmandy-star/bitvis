// Gjør at spillet virker uten nett. Nett først, så en ny versjon kommer med en gang; lageret brukes når nettet er borte.
const LAGER = 'theo-og-tarzan-19';
const FILER = ['./', ...['theo-spiser', 'theo-drikker', 'tarzan-spiser', 'tarzan-drikker'].map((n) => `film/${n}.mp4`), ...['musikk-dag', 'musikk-kveld', 'theo-spis', 'theo-drikk', 'tarzan-spis', 'tarzan-drikk'].map((n) => `lyd/${n}.mp3`), 'manifest.json', 'css/style.css', 'font/gabarito.woff2', 'ikon/ikon-192.png', 'ikon/apple-touch-icon.png', ...['tid', 'lager', 'lyd', 'katt', 'scene', 'film', 'moro', 'skatt', 'triks', 'eget', 'fugler', 'pynte', 'app'].map((n) => `js/${n}.js`),
  ...Array.from({ length: 12 }, (_, i) => `img/skatt-${i}.webp`), ...['theo', 'tarzan'].flatMap((k) => ['labb', 'rull', 'bakfra'].map((f) => `img/${k}-${f}.webp`)), ...['dompap', 'blaameis', 'kjottmeis', 'rodstrupe', 'graspurv', 'skjaere', 'flaggspett', 'notteskrike', 'spettmeis', 'bokfink', 'gronnfink', 'sidensvans'].flatMap((n) => [`img/fugl-${n}.webp`, `img/fugl-${n}-flyr.webp`]), ...['vindu-dag', 'vindu-kveld', 'rom-blaa-dag', 'rom-blaa-kveld', 'rom-skog-dag', 'rom-skog-kveld', 'dyrlege-rom', 'stetoskop', 'orelykt', 'tannborste', 'plaster', 'salve', 'borste', 'do', 'dott-tarzan', 'dott-theo', 'fjaer', 'fjaer-dott', 'halsband', 'hjerte', 'kattedo', 'klump', 'mus', 'noste', 'noste-rull', 'rom-dag', 'rom-kveld', 'sand', 'seng-blaa', 'seng-rosa', 'skaal-mat-full', 'skaal-mat-tom', 'skaal-vann-full', 'skaal-vann-tom', 'spade', 'tarzan-bustete', 'tarzan-fortvilt', 'tarzan-trist', 'tarzan-gaar1', 'tarzan-gaar3', 'tarzan-glad', 'tarzan-hopper', 'tarzan-lukket', 'tarzan-lurer', 'tarzan-sitter', 'tarzan-sover', 'theo-bustete', 'theo-fortvilt', 'theo-trist', 'theo-gaar1', 'theo-gaar3', 'theo-glad', 'theo-hopper', 'theo-lukket', 'theo-lurer', 'theo-sitter', 'theo-sover', 'vann'].map((n) => `img/${n}.webp`)];
self.addEventListener('install', (e) => e.waitUntil(caches.open(LAGER).then((c) => c.addAll(FILER)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((n) => Promise.all(n.filter((k) => k.startsWith('theo-og-tarzan-') && k !== LAGER).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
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
