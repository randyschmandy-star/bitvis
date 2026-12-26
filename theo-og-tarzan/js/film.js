// Filmsnutter over stua mens den valgte katten spiser eller drikker. Mangler en snutt, brukes de tegnede kattene i stedet.
// x er hvor i bildet (0-1) katt og skål har midten, så utsnittet blir riktig på telefon. Snutten spilles én gang og er ferdig etter slutt sekunder.
// knas og slurp er sekundene i snutten der munnen lukkes og der tunga tar vann, så lydene treffer bildet.
const FILMER = {
  'theo-spis': { fil: 'film/theo-spiser.mp4', x: 0.42, slutt: 7.2, knas: [0.95, 1.2, 1.45, 2, 2.35, 2.6, 3.15, 3.7, 3.9, 4.4, 5, 5.55] },
  'theo-drikk': { fil: 'film/theo-drikker.mp4', x: 0.42, slutt: 6, slurp: [1.3, 1.7, 2.1, 2.5, 2.75, 3.05, 3.4, 3.65] },
  'tarzan-spis': { fil: 'film/tarzan-spiser.mp4', x: 0.42, slutt: 7.2, knas: [0.85, 1.1, 1.35, 2.1, 2.55, 2.8, 3.15, 3.55, 3.9, 4.3, 4.8, 5.25] },
  'tarzan-drikk': { fil: 'film/tarzan-drikker.mp4', x: 0.42, slutt: 6.4, slurp: [1.25, 1.5, 1.9, 2.25, 2.6, 2.95, 3.25, 3.6, 3.95] },
};
const Film = (() => {
  const boks = document.querySelector('#film'), v = boks.querySelector('video'); let vil = null, naa = null, url = {}, sett = 0, fra = 0;
  v.muted = true; v.loop = false; v.playsInline = true;
  // hele fila hentes på forhånd, for Safari spiller ikke av film fra lageret bit for bit
  function hent(n) { return (url[n] ??= fetch(FILMER[n].fil).then((r) => { if (!r.ok) throw new Error(r.status); return r.blob(); }).then((b) => URL.createObjectURL(b)).catch(() => { delete url[n]; return null; })); }
  async function vis(n, speil) {
    if (!FILMER[n]) n = null; if (n === vil) return; vil = n;
    if (!n) { boks.classList.remove('paa'); setTimeout(() => { if (!vil) { v.pause(); naa = null; } }, 500); return; }
    const u = await hent(n); if (vil !== n) return; if (!u) { vil = null; return; }
    boks.style.setProperty('--x', FILMER[n].x * 100 + '%');
    v.style.transform = speil ? 'scaleX(-1)' : ''; // ligger katten på den andre siden av skåla, snus snutten
    if (naa !== n) { boks.classList.remove('paa'); v.src = u; naa = n; } else v.currentTime = 0;
    sett = 0; fra = performance.now();
    try { await v.play(); } catch { vil = null; return; } // får vi ikke spille av, vises den tegnede katten
    if (vil === n) boks.classList.add('paa');
  }
  // kalles for hvert bilde: spiller lydene som hører til, og sier fra når snutten er ferdig
  function folg() {
    if (!vil || vil !== naa || !boks.classList.contains('paa')) return false;
    const F = FILMER[vil], t = v.currentTime; for (const l of ['knas', 'slurp']) if (F[l]?.some((s) => s > sett && s <= t)) Lyd.spill(l);
    sett = Math.max(sett, t); return v.ended || t >= F.slutt || performance.now() - fra > 15000; // står den fast, går spillet videre likevel
  }
  const forbered = () => Object.keys(FILMER).reduce((p, n) => p.then(() => hent(n)), Promise.resolve());
  document.addEventListener('visibilitychange', () => { if (!naa) return; if (document.hidden) v.pause(); else if (vil) v.play().catch(() => vis(null)); });
  return { vis, folg, forbered, get vil() { return !!vil; }, get igjen() { return Math.max(0, (FILMER[vil]?.slutt ?? 0) - v.currentTime) * 1000; }, get paa() { return boks.classList.contains('paa'); } };
})();
