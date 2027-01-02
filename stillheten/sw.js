// Gjør at spillet virker uten nett. Nett først, så en ny versjon kommer med en gang. Musikken spilles bare med nett, og går utenom lageret.
const LAGER = 'stillheten-7';
const FILER = ["./", "font/alegreya-sans-latin-400-normal.woff2", "font/alegreya-sans-latin-700-normal.woff2", "font/im-fell-english-latin-400-normal.woff2", "font/special-elite-latin-400-normal.woff2", "gater.js", "img/aapen-lys.webp", "img/aapen.webp", "img/bjelke1.webp", "img/bjelke3.webp", "img/bord.webp", "img/foto.webp", "img/globus-lys.webp", "img/globus-naer.webp", "img/globus.webp", "img/gramofon-plate.webp", "img/gramofon.webp", "img/gulv.webp", "img/ikon-180.png", "img/ikon-192.png", "img/ikon.png", "img/kjetting.webp", "img/kvinne-maske.webp", "img/kvinne.webp", "img/laas.webp", "img/lag-grus.webp", "img/lag-klut.webp", "img/lag-kull.webp", "img/lag-sand.webp", "img/lag-stein.webp", "img/lys.webp", "img/mann-maske.webp", "img/mann.webp", "img/maske-aapen.webp", "img/maske.webp", "img/mynt.webp", "img/papir-bred.webp", "img/papir.webp", "img/plate1.webp", "img/plate2.webp", "img/plate3.webp", "img/radio.webp", "img/rom.webp", "img/skap.webp", "img/sprekker-lys.webp", "img/sprekker.webp", "img/sprekktid.png", "img/sveiv.webp", "img/ting.webp", "img/ulvulv.webp", "img/vann.webp", "img/vegg.webp", "kart.js", "klikk.js", "lyd/bryter1.wav", "lyd/bryter2.wav", "lyd/r92.wav", "lyd/r99.wav", "manifest.json", "motor.js", "stil.css", "stillheten.js"];
self.addEventListener('install', (e) => e.waitUntil(caches.open(LAGER).then((c) => c.addAll(FILER)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((n) => Promise.all(n.filter((k) => k.startsWith('stillheten-') && k !== LAGER).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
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
