// Hvordan kattene har det over tid. Brukes både mens spillet er åpent og for å regne ut det som skjedde mens det var lukket.
const KATTER = {
  theo: { navn: 'Theo', liker: 'kylling', stemme: 1.05 },
  tarzan: { navn: 'Tarzan', liker: 'laks', stemme: 0.9 },
};
const IDER = ['theo', 'tarzan'];
const BEHOV = ['mat', 'vann', 'kos', 'lek', 'pels', 'sovn'];
const PER_TIME = { mat: 14, vann: 16, kos: 12, lek: 12, pels: 5, sovn: 6 }; // så mye går ned per time når de er våkne
const I_SOVNE = 0.12; // så mye av farten behovene har når kattene sover, så en natt ikke gjør dem ulykkelige
const SMAK = 8000; // en mett katt tar en smakebit så lenge (ms)
const GULV = 4, MAKS_BORTE = 30 * 24 * 60; // minutter
const klem = (v, a = 0, b = 100) => Math.max(a, Math.min(b, v));
const erNatt = (t) => { const d = new Date(t), h = d.getHours() + d.getMinutes() / 60; return h >= 19.5 || h < 7; };
const nyKatt = (o) => ({ mat: 46, vann: 52, kos: 60, lek: 40, pels: 55, sovn: 84, venn: 0, gjor: null, skal: null, lur: false, sidenDo: 120, x: 0, y: 0, band: { farge: 'roed', pynt: 'bjelle' }, ...o });
const nyttSpill = (naa) => ({
  v: 1, start: naa, sist: naa, aktiv: naa, lyd: true, sett: false, valgt: 'theo',
  matskaal: { type: 'torr', mengde: 0 }, vannskaal: 20, sand: [{ x: 30, y: 40 }, { x: 68, y: 62 }],
  katter: { theo: nyKatt({ x: 1104, y: 872, band: { farge: 'roed', pynt: 'bjelle' } }), tarzan: nyKatt({ x: 868, y: 900, mat: 40, lek: 52, pels: 62, band: { farge: 'blaa', pynt: 'bjelle' } }) },
  dagbok: [{ t: naa, tekst: 'Theo og Tarzan flyttet inn.' }],
});
const doVerdi = (S) => klem(100 - S.sand.length * 14, GULV);
const niva = (k) => { let n = 1; while (n < 10 && k.venn >= 10 * (n + 1) * n) n++; return n; };
// Hvor ulykkelig katten er: 0 så lenge alt er halvfullt eller mer, og så gradvis til 1 når noe er tomt
const verst = (S, id) => { let b = null, v = 50; for (const q of ['mat', 'vann', 'kos', 'lek', 'pels']) if (S.katter[id][q] < v) { v = S.katter[id][q]; b = q; } const d = doVerdi(S); if (d < v) { v = d; b = 'do'; } return { b, v }; };
const sorg = (S, id) => (S.katter[id].gjor === 'sov' ? 0 : klem((50 - verst(S, id).v) / 42, 0, 1));
const grad = (s) => (s <= 0 ? 0 : s < 0.25 ? 1 : s < 0.5 ? 2 : s < 0.8 ? 3 : 4); // glad, litt, trist, veldig trist, fortvilt
const humor = (S, id) => { const k = S.katter[id], v = [k.mat, k.vann, k.kos, k.lek, k.pels, doVerdi(S)]; return Math.min(100 - 94 * klem((50 - verst(S, id).v) / 42, 0, 1), Math.min(...v) * 0.4 + (v.reduce((a, b) => a + b, 0) / v.length) * 0.6); };
const HELT = 99.5; // fra hit regnes et behov som fullt
const nyKlump = (S) => { const i = S.sand.length; if (i < 7) S.sand.push({ x: 14 + ((i * 37 + S.start % 23) % 72), y: 22 + ((i * 29 + S.start % 17) % 56) }); };

// Det katten vil gjøre av seg selv akkurat nå
function vil(S, id, t) {
  const k = S.katter[id];
  if (k.gjor) return null;
  if (k.skal) return k.skal;
  if (k.sidenDo > 330) return 'do';
  if (k.mat < 45 && S.matskaal.mengde > 1) return 'spis';
  if (k.vann < 45 && S.vannskaal > 1) return 'drikk';
  if (erNatt(t) && t - S.aktiv > 180000) return 'sov';
  if (k.sovn < 15) return 'sov';
  return null;
}
function begynn(S, id, hva, t, si, lagt) { const k = S.katter[id]; k.gjor = hva; k.skal = null; if (hva !== 'spis' && hva !== 'drikk') k.smak = false; k.fra = t; k.lur = hva === 'sov' && !erNatt(t); if (hva === 'sov' && !lagt) k.lagt = false; if (lagt) k.lagt = true; si?.(id, hva, t); }
function slutt(S, id, t, si) { const k = S.katter[id], g = k.gjor; k.gjor = null; si?.(id, 'ferdig-' + g, t, (t - k.fra) / 60000); }

// Vises det film av måltidet, varer måltidet like lenge som filmen: { id, igjen: () => ms }
let filmet = null;
function filmFerdig(S, id, t, si) {
  const k = S.katter[id], mat = k.gjor === 'spis', b = mat ? 'mat' : 'vann', m = k.smak ? 0 : Math.max(0, Math.min(100 - k[b], (mat ? S.matskaal.mengde : S.vannskaal) * 2));
  filmet = null; if (!mat && k.gjor !== 'drikk') return; k[b] += m; k.venn += mat ? m / 14 * (S.matskaal.type === KATTER[id].liker ? 1.6 : 1) : m / 20;
  if (mat) { S.matskaal.mengde = klem(S.matskaal.mengde - m / 2); if (S.matskaal.mengde < 0.5) S.matskaal.mengde = 0; } else { S.vannskaal = klem(S.vannskaal - m / 2); if (S.vannskaal < 0.5) S.vannskaal = 0; }
  slutt(S, id, t, si); k.smak = false;
}

// Ett tidssteg på dt minutter
function steg(S, t, dt, si) {
  for (const id of IDER) {
    const k = S.katter[id], sover = k.gjor === 'sov', film = filmet?.id === id, del = film ? Math.min(1, dt * 60000 / Math.max(filmet.igjen(), 1)) : 0;
    for (const b of BEHOV) if (!(sover && b === 'sovn')) k[b] = klem(k[b] - PER_TIME[b] / 60 * dt * (sover ? I_SOVNE : 1), Math.min(GULV, k[b]));
    if (!sover) k.sidenDo += dt;
    if (sover) { k.sovn = klem(k.sovn + 24 / 60 * dt); if (!erNatt(t) && (k.sovn >= 99.9 || (k.lur && k.sovn >= 85 && t - k.fra > 20 * 60000 && !k.lagt))) { k.lagt = false; slutt(S, id, t, si); } }
    else if (k.smak && (k.gjor === 'spis' || k.gjor === 'drikk')) { // mett, men smaker likevel
      const mat = k.gjor === 'spis'; if (mat) S.matskaal.mengde = klem(S.matskaal.mengde - 60 * dt); else S.vannskaal = klem(S.vannskaal - 60 * dt);
      if (film) continue; if (t - k.fra >= SMAK || (mat ? S.matskaal.mengde : S.vannskaal) < 0.5) { slutt(S, id, t, si); k.smak = false; }
    } else if (k.gjor === 'spis') {
      const m = Math.min(film ? del * (100 - k.mat) : 400 * dt, 100 - k.mat, S.matskaal.mengde * 2);
      if (m > 0) { k.mat += m; S.matskaal.mengde = klem(S.matskaal.mengde - m / 2); k.venn += m / 14 * (S.matskaal.type === KATTER[id].liker ? 1.6 : 1); }
      if (!film && (k.mat >= 99.9 || S.matskaal.mengde < 0.5)) { if (S.matskaal.mengde < 0.5) S.matskaal.mengde = 0; slutt(S, id, t, si); }
    } else if (k.gjor === 'drikk') {
      const m = Math.min(film ? del * (100 - k.vann) : 420 * dt, 100 - k.vann, S.vannskaal * 2);
      if (m > 0) { k.vann += m; S.vannskaal = klem(S.vannskaal - m / 2); k.venn += m / 20; }
      if (!film && (k.vann >= 99.9 || S.vannskaal < 0.5)) { if (S.vannskaal < 0.5) S.vannskaal = 0; slutt(S, id, t, si); }
    } else if (k.gjor === 'do') { if (t - k.fra >= 7000) { k.sidenDo = 0; nyKlump(S); slutt(S, id, t, si); } }
  }
}
// Tar igjen all tid siden sist. Gir tilbake hva som skjedde.
function taIgjen(S, naa) {
  filmet = null;
  const sum = { min: 0, theo: { sov: 0, spis: 0, drikk: 0, do: 0 }, tarzan: { sov: 0, spis: 0, drikk: 0, do: 0 } };
  let igjen = Math.min((naa - S.sist) / 60000, MAKS_BORTE);
  if (!(igjen > 0)) { S.sist = naa; return sum; } // klokka er stilt tilbake
  sum.min = igjen; let t = naa - igjen * 60000;
  while (igjen > 0) {
    const dt = Math.min(1, igjen); t += dt * 60000; igjen -= dt;
    for (const id of IDER) { const v = vil(S, id, t); if (v) begynn(S, id, v, t, (i, h) => { if (h !== 'sov') sum[i][h]++; }); }
    steg(S, t, dt); for (const id of IDER) if (S.katter[id].gjor === 'sov') sum[id].sov += dt;
  }
  S.sist = naa; return sum;
}
if (typeof module !== 'undefined') module.exports = { nyttSpill, taIgjen, steg, vil, begynn, humor, sorg, grad, verst, niva, doVerdi, KATTER, IDER, BEHOV };
