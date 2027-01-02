// Gjør at spillet virker uten nett. Nett først, så en ny versjon kommer med en gang. Musikken spilles bare med nett, og går utenom lageret.
const LAGER = 'viking-10';
const FILER = ["./", "img/plate1.webp", "img/plate2.webp", "img/plate3.webp", "font/alegreya-sans-latin-400-normal.woff2", "font/alegreya-sans-latin-700-normal.woff2", "font/im-fell-english-latin-400-normal.woff2", "font/almendra-latin-700-normal.woff2", "font/runer.woff2", "font/special-elite-latin-400-normal.woff2", "gater.js", "img/aapen.webp", "img/brett.webp", "img/emne.webp", "img/froy.webp", "img/hammer.webp", "img/ikon-180.png", "img/ikon-192.png", "img/ikon.png", "img/kalv.webp", "img/konge.webp", "img/ku.webp", "img/kvinne.webp", "img/lyre.webp", "img/mann.webp", "img/maske-aapen.webp", "img/maske.webp", "img/mynt.webp", "img/odin.webp", "img/pergament.webp", "img/ravn.webp", "img/rom.webp", "img/scener.webp", "img/sjo.webp", "img/slaa.webp", "img/stein.webp", "img/strek-slutt.webp", "img/strek-start.webp", "img/teppe.webp", "img/ting.webp", "img/tonner.webp", "img/tor.webp", "img/ulvulv.webp", "index.html", "klikk.js", "lyd/bryter1.wav", "lyd/bryter2.wav", "manifest.json", "motor.js", "orm.js", "img/knust.webp", "img/kutt.webp", "img/boy.png", "img/orm-kropp.webp", "img/orm-hode.webp", "stil.css", "viking.js"];
self.addEventListener('install', (e) => e.waitUntil(caches.open(LAGER).then((c) => c.addAll(FILER)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((n) => Promise.all(n.filter((k) => k.startsWith('viking-') && k !== LAGER).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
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
