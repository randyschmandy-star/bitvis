// Gjør at spillet virker uten nett. Nett først, så en ny versjon kommer med en gang. Musikken spilles bare med nett, og går utenom lageret.
const LAGER = 'forbudstiden-8';
const FILER = ["./", "font/alegreya-sans-latin-400-normal.woff2", "font/alegreya-sans-latin-700-normal.woff2", "font/im-fell-english-latin-400-normal.woff2", "font/special-elite-latin-400-normal.woff2", "forbudstiden.js", "gater.js", "img/aapen.webp", "img/avis-lav.webp", "img/avis.webp", "img/dor.webp","img/flasker.webp", "img/gramofon-plate.webp", "img/gramofon.webp", "img/ikon-180.png", "img/ikon-192.png", "img/ikon.png", "img/kiste.webp", "img/klokke.webp", "img/kvinne.webp", "img/luke.webp", "img/lytter.webp", "img/mann.webp", "img/maske-aapen.webp", "img/maske.webp", "img/mynt.webp", "img/papir.webp", "img/piano.webp", "img/plakat-lav.webp", "img/plakat.webp", "img/plate1.webp", "img/plate2.webp", "img/plate3.webp", "img/pult.webp", "img/rom.webp", "img/speiler.webp", "img/svart.webp", "img/sveiv.webp", "img/telefon.webp", "img/tier.webp", "img/ting.webp", "img/ulvulv.webp", "img/vekt-arm.webp", "img/vekt-skaal1.webp", "img/vekt-skaal2.webp", "img/vekt-tom.webp", "img/vekt.webp", "klikk.js", "lyd/bryter1.wav", "lyd/bryter2.wav", "lyd/r92.wav", "lyd/r99.wav", "manifest.json", "motor.js", "stil.css"];
self.addEventListener('install', (e) => e.waitUntil(caches.open(LAGER).then((c) => c.addAll(FILER)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((n) => Promise.all(n.filter((k) => k.startsWith('forbudstiden-') && k !== LAGER).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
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
