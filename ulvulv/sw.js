// Gjør at spillet virker uten nett. Nett først, så en ny versjon kommer med en gang. Musikken spilles bare med nett, og går utenom lageret.
const LAGER = 'ulvulv-9';
const FILER = ["./", "manifest.json", "stil.css", "gater.js", "klikk.js", "motor.js", "ulvulv.js", "font/alegreya-sans-latin-400-normal.woff2", "font/alegreya-sans-latin-700-normal.woff2", "font/im-fell-english-latin-400-normal.woff2", "font/special-elite-latin-400-normal.woff2", "img/aapen.webp", "img/gitar.webp", "img/ikon-180.png", "img/ikon-192.png", "img/ikon.png", "img/kvinne.webp", "img/mann.webp", "img/mynt.webp", "img/ror.webp", "img/skum.webp", "img/skum-tid.webp", "img/lekk.webp", "img/maaler.webp", "img/skumark.webp", "img/maske-aapen.webp", "img/maske.webp", "img/maskin.webp", "img/papir.webp", "img/plate1.webp", "img/plate2.webp", "img/plate3.webp", "img/rom.webp", "img/safe.webp", "img/sikring.webp", "img/speil.webp", "img/spiller-paa.webp", "img/spiller.webp", "img/ting.webp", "img/ulvulv.webp", "img/uv.webp", "lyd/bryter1.wav", "lyd/bryter2.wav"];
self.addEventListener('install', (e) => e.waitUntil(caches.open(LAGER).then((c) => c.addAll(FILER)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((n) => Promise.all(n.filter((k) => k.startsWith('ulvulv-') && k !== LAGER).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('.mp3')) return;
  e.respondWith((async () => {
    const c = await caches.open(LAGER);
    try {
      const svar = await fetch(e.request);
      if (svar.ok) { const kopi = svar.clone(); e.waitUntil(c.put(e.request, kopi)); }
      return svar;
    } catch { return (await c.match(e.request, { ignoreSearch: true })) ?? (e.request.mode === 'navigate' ? await c.match('./') : undefined) ?? Response.error(); }
  })());
});
