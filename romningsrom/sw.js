// Gjør at spillet virker uten nett. Nett først, så en ny versjon kommer med en gang; lageret brukes når nettet er borte.
// Den første verdenen lagres med en gang. Resten hentes stille etterpå, når siden sier fra (se start.js).
const LAGER = 'romningsrom-12';
const FORST = ['pirat', 'loft', 'heks', 'leke', 'rom', 'ubaat', 'museum', 'sirkus', 'slott', 'vinter'];
const SIDEN = ['bakeri', 'gard', 'post', 'tog', 'fyr', 'pyramide', 'drivhus', 'bibliotek', 'detektiv', 'gruve', 'film', 'lab', 'tempel', 'robot', 'spokelse', 'luftskip', 'klokke', 'bank', 'trollmann', 'drage'];
const rom = (r) => [`img/${r}.webp`, `img/${r}-gulv.webp`, `js/tale/${r}.json`];
const FILER = ['./', 'manifest.json', 'css/style.css', 'font/patrickhand.woff2', 'img/ikon-192.png', 'img/ikon-180.png', 'img/felles.webp', 'img/jente.webp', 'js/tale/felles.json', ...FORST.flatMap(rom), ...['maal', 'lyd', 'opplesing', 'verdener', 'jenta', 'motor', 'gater', 'gater2', 'gater3', 'gater4', 'feiring', 'piratkahytten', 'loftet', 'heksekjokkenet', 'lekebutikken', 'romstasjonen', 'ubaaten', 'museet', 'sirkuset', 'slottet', 'vinterhytta', 'pyramiden', 'bakeriet', 'nattoget', 'bondegarden', 'detektivkontoret', 'postkontoret', 'fyret', 'drivhuset', 'biblioteket', 'gruva', 'filmstudioet', 'laboratoriet', 'jungeltempelet', 'robotfabrikken', 'spokelseshuset', 'luftskipet', 'klokketaarnet', 'bankhvelvet', 'trollmannstaarnet', 'dragehula', 'start'].map((n) => `js/${n}.js`)];
let henter = null;
const resten = () => henter ??= (async () => { const c = await caches.open(LAGER); for (const f of SIDEN.flatMap(rom)) if (!await c.match(f)) await c.add(f); })().catch(() => { henter = null; });
self.addEventListener('message', (e) => { if (e.data === 'resten') e.waitUntil(resten()); });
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
