// Gjør at spillet virker uten nett. Nett først, så en ny versjon kommer med en gang. Musikken spilles bare med nett, og går utenom lageret.
const LAGER = 'stormflo-10';
const FILER = ["./", "font/alegreya-sans-latin-400-normal.woff2", "font/alegreya-sans-latin-700-normal.woff2", "font/im-fell-english-latin-400-normal.woff2", "font/special-elite-latin-400-normal.woff2", "gater.js", "img/aapen-lys.webp", "img/aapen.webp", "img/ark-torr.webp", "img/ark-vaat.webp", "img/dor-lukket.webp", "img/dyp.webp", "img/ikon-180.png", "img/ikon-192.png", "img/ikon.png", "img/karm.webp", "img/kvinne.webp", "img/mann.webp", "img/maske-aapen.webp", "img/maske.webp", "img/mork.webp", "img/mynt.webp", "img/plate1.webp", "img/plate2.webp", "img/plate3.webp", "img/pumpe.webp", "img/radio.webp", "img/ratt.webp", "img/rom.webp", "img/sluk.webp", "img/spiller-paa.webp", "img/spiller.webp", "img/ting.webp", "img/torr.webp", "img/ulvulv.webp", "img/vegg.webp", "img/ventiler.webp", "img/verktoy.webp", "klikk.js", "lyd/bryter1.wav", "lyd/bryter2.wav", "manifest.json", "motor.js", "stil.css", "stormflo.js", "img/sekker.webp"];
self.addEventListener('install', (e) => e.waitUntil(caches.open(LAGER).then((c) => c.addAll(FILER)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((n) => Promise.all(n.filter((k) => k.startsWith('stormflo-') && k !== LAGER).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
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
