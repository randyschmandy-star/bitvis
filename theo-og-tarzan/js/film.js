// Filmsnutter over stua mens den valgte katten spiser eller drikker. Mangler en snutt, brukes de tegnede kattene i stedet.
// x er hvor i bildet (0-1) katt og skål har midten, så utsnittet blir riktig på telefon.
const FILMER = {
  'theo-spis': { fil: 'film/theo-spiser.mp4', x: 0.42 },
  'theo-drikk': { fil: 'film/theo-drikker.mp4', x: 0.42 },
  'tarzan-spis': { fil: 'film/tarzan-spiser.mp4', x: 0.42 },
  'tarzan-drikk': { fil: 'film/tarzan-drikker.mp4', x: 0.42 },
};
const Film = (() => {
  const boks = document.querySelector('#film'), v = boks.querySelector('video'); let vil = null, naa = null, url = {};
  v.muted = true; v.loop = true; v.playsInline = true;
  // hele fila hentes på forhånd, for Safari spiller ikke av film fra lageret bit for bit
  function hent(n) { return (url[n] ??= fetch(FILMER[n].fil).then((r) => { if (!r.ok) throw new Error(r.status); return r.blob(); }).then((b) => URL.createObjectURL(b)).catch(() => { delete url[n]; return null; })); }
  async function vis(n) {
    if (!FILMER[n]) n = null; if (n === vil) return; vil = n;
    if (!n) { boks.classList.remove('paa'); setTimeout(() => { if (!vil) { v.pause(); naa = null; } }, 500); return; }
    const u = await hent(n); if (vil !== n) return; if (!u) { vil = null; return; }
    boks.style.setProperty('--x', FILMER[n].x * 100 + '%');
    if (naa !== n) { boks.classList.remove('paa'); v.src = u; naa = n; }
    try { await v.play(); } catch { vil = null; return; } // får vi ikke spille av, vises den tegnede katten
    if (vil === n) boks.classList.add('paa');
  }
  const forbered = () => Object.keys(FILMER).reduce((p, n) => p.then(() => hent(n)), Promise.resolve());
  document.addEventListener('visibilitychange', () => { if (!naa) return; if (document.hidden) v.pause(); else if (vil) v.play().catch(() => vis(null)); });
  return { vis, forbered, get paa() { return boks.classList.contains('paa'); } };
})();
