// Pynte stua: hele stua i nye farger. Nye utgaver åpnes når vennskapet vokser.
const STUER = [['rosa', 'Rosa blomster', 1, 'rom'], ['blaa', 'Blå himmel', 2, 'rom-blaa'], ['skog', 'Soppskog', 4, 'rom-skog']];
const Stue = (() => {
  const nivaa = () => Math.max(...IDER.map((id) => niva(S.katter[id]))), fil = (t, naar) => `img/${(STUER.find((q) => q[0] === t) || STUER[0])[3]}-${naar}.webp`;
  // settes før spillet starter; bildene ligger i index.html fra før når stua er rosa
  function start() { const t = S.moro.rom; if (t && t !== 'rosa') [...$('#rom').children].forEach((im, i) => { im.src = fil(t, i ? 'kveld' : 'dag'); }); }
  async function velg_(t) {
    if ((S.moro.rom || 'rosa') === t) return lukk(); const L = ['dag', 'kveld'].map((n) => { const i = new Image(); i.src = fil(t, n); return i; });
    try { await Promise.all(L.map((i) => i.decode())); } catch { return si('Fikk ikke hentet stua. Sjekk nettet og prøv igjen.'); }
    lukk(); const s = $('#stedbytte'); s.classList.remove('paa'); void s.offsetWidth; s.classList.add('paa'); S.moro.rom = t; [...$('#rom').children].forEach((im, i) => { im.src = L[i].src; }); Lyd.spill('dag'); const n = STUER.find((q) => q[0] === t)[1]; skriv(`Stua ble pyntet: ${n}.`); lagre(); for (const id of IDER) if (!S.katter[id].gjor) Scene.dryss('stjerne', Scene.A[id].x, Scene.A[id].y - 330, 5, { br: 200, v: 160, opp: 80 });
  }
  function vis() {
    const n = nivaa(), naa = S.moro.rom || 'rosa', naar = erNatt(NAA()) ? 'kveld' : 'dag';
    dialog(`<h2>Pynt stua</h2><div class="stuer">${STUER.map(([t, navn, l]) => `<button class="stue" data-stue="${t}" aria-pressed="${t === naa}" ${l > n ? 'disabled' : ''}><img src="${fil(t, naar)}" alt=""><b>${navn}</b>${l > n ? `<small>Kommer når en av kattene er på nivå ${l}</small>` : ''}</button>`).join('')}</div><button class="ferdig" data-g="lukk">Lukk</button>`, 'bred');
  }
  return { start, velg: velg_, vis, fil };
})();
MORO.splice(MORO.findIndex((q) => q[0] === 'band'), 0, ['stue', 'Pynt stua', () => `<img class="stuebilde" src="${Stue.fil('blaa', 'dag')}" alt="">`]);
MORO_GJOR.stue = () => Stue.vis();
