// Gjør at spillet virker uten nett. Nett først, så en ny versjon kommer med en gang; lageret brukes når nettet er borte.
const LAGER = 'theo-og-tarzan-2';
const FILER = ['./', 'film/theo-spiser.mp4', 'manifest.json', 'css/style.css', 'font/gabarito.woff2', 'ikon/ikon-192.png', 'ikon/apple-touch-icon.png', ...['tid', 'lager', 'lyd', 'katt', 'scene', 'film', 'app'].map((n) => `js/${n}.js`),
  ...['borste', 'do', 'fjaer', 'i-band', 'i-borst', 'i-do', 'i-kos', 'i-kylling', 'i-laks', 'i-lek', 'i-sov', 'i-torr', 'i-vann', 'i-vat', 'klump', 'mat-kylling', 'mat-laks', 'mat-torr', 'mat-vat', 'mus', 'noste', 'rom', 'sand', 'sengB1', 'sengB2', 'sengF1', 'sengF2', 'skaalB1', 'skaalB2', 'skaalF1', 'skaalF2', 'spade', 'tarzan-beinb', 'tarzan-beinf', 'tarzan-fbeinh', 'tarzan-fbeinv', 'tarzan-floke', 'tarzan-h1', 'tarzan-h2', 'tarzan-h3', 'tarzan-hode', 'tarzan-huk', 'tarzan-kjeve', 'tarzan-krull', 'tarzan-lokk', 'tarzan-nakke', 'tarzan-ore', 'tarzan-pote', 'tarzan-profil', 'tarzan-side', 'tarzan-sitt', 'tarzan-snute', 'theo-beinb', 'theo-beinf', 'theo-fbeinh', 'theo-fbeinv', 'theo-floke', 'theo-h1', 'theo-h2', 'theo-h3', 'theo-hode', 'theo-huk', 'theo-kjeve', 'theo-krull', 'theo-lokk', 'theo-nakke', 'theo-ore', 'theo-pote', 'theo-profil', 'theo-side', 'theo-sitt', 'theo-snute', 'vann'].map((n) => `img/${n}.webp`)];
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
