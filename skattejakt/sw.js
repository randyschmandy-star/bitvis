// Gjør at spillet virker uten nett. Nett først, så en ny versjon kommer med en gang; lageret brukes når nettet er borte.
const LAGER = 'skattejakt-3';
const FILER = ['./', 'manifest.json', 'css/style.css', 'font/gabarito.woff2', 'ikon/ikon-192.png', 'ikon/apple-touch-icon.png',
  ...['oppgaver', 'tegn', 'tegn2', 'baat', 'lyd', 'app'].map((n) => `js/${n}.js`)];
self.addEventListener('install', (e) => e.waitUntil(caches.open(LAGER).then((c) => c.addAll(FILER)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((n) => Promise.all(n.filter((k) => k.startsWith('skattejakt-') && k !== LAGER).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const lagret = () => caches.match(e.request, { ignoreSearch: true }).then((s) => s ?? (e.request.mode === 'navigate' ? caches.match('./') : undefined));
  if (/\.(jpg|png|woff2)$/.test(u.pathname)) { e.respondWith(lagret().then((s) => s ?? fetch(e.request))); return; }
  e.respondWith((async () => {
    try {
      const svar = await fetch(e.request, { signal: AbortSignal.timeout(4000) });
      if (svar.ok) { const kopi = svar.clone(); e.waitUntil(caches.open(LAGER).then((c) => c.put(e.request, kopi))); }
      return svar;
    } catch { return (await lagret()) ?? Response.error(); }
  })());
});
