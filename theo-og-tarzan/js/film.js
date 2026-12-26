// Filmsnutter over stua mens den valgte katten spiser eller drikker. Mangler en snutt, brukes de tegnede kattene i stedet.
// x er hvor i bildet (0-1) katt og skål har midten, så utsnittet blir riktig på telefon. Snutten spilles én gang og er ferdig etter slutt sekunder.
const FILMER = {
  'theo-spis': { fil: 'film/theo-spiser.mp4', x: 0.42, slutt: 7.2 },
  'theo-drikk': { fil: 'film/theo-drikker.mp4', x: 0.42, slutt: 6 },
  'tarzan-spis': { fil: 'film/tarzan-spiser.mp4', x: 0.42, slutt: 7.2 },
  'tarzan-drikk': { fil: 'film/tarzan-drikker.mp4', x: 0.42, slutt: 6.4 },
};
const Film = (() => {
  const boks = document.querySelector('#film'), v = boks.querySelector('video'); let vil = null, naa = null, url = {}, fra = 0, nei = null; // nei = snutt som ikke lar seg vise i dette måltidet
  v.muted = true; v.loop = false; v.playsInline = true;
  // hele fila hentes på forhånd, for Safari spiller ikke av film fra lageret bit for bit
  function hent(n) { return (url[n] ??= fetch(FILMER[n].fil).then((r) => { if (!r.ok) throw new Error(r.status); return r.blob(); }).then((b) => URL.createObjectURL(b)).catch(() => { delete url[n]; return null; })); }
  async function vis(n) {
    if (!FILMER[n]) n = null; if (n !== nei) nei = null; if (n === vil || (n && n === nei)) return; vil = n;
    if (!n) { boks.classList.remove('paa'); setTimeout(() => { if (!vil) { v.pause(); naa = null; } }, 500); return; }
    const u = await hent(n); if (vil !== n) return; if (!u) { vil = null; nei = n; return; }
    boks.style.setProperty('--x', FILMER[n].x * 100 + '%');
    if (naa !== n) { boks.classList.remove('paa'); v.src = u; naa = n; } else v.currentTime = 0;
    fra = performance.now();
    try { await v.play(); } catch { if (vil === n) { vil = null; nei = n; } return; } // får vi ikke spille av, vises den tegnede katten
    if (vil === n) boks.classList.add('paa');
  }
  // sier fra når snutten er ferdig
  function folg() {
    if (!vil || vil !== naa || !boks.classList.contains('paa')) return false;
    const F = FILMER[vil], t = v.currentTime; return v.ended || t >= F.slutt || performance.now() - fra > 15000; // står den fast, går spillet videre likevel
  }
  const forbered = () => Object.keys(FILMER).reduce((p, n) => p.then(() => hent(n)), Promise.resolve());
  document.addEventListener('visibilitychange', () => { if (!naa) return; if (document.hidden) v.pause(); else if (vil) v.play().catch(() => vis(null)); });
  return { vis, folg, forbered, get vil() { return !!vil; }, get tid() { return v.currentTime; }, get igjen() { return Math.max(0, (FILMER[vil]?.slutt ?? 0) - v.currentTime) * 1000; }, get paa() { return boks.classList.contains('paa'); } };
})();
