// Hvordan kattene har det over tid. Brukes både mens spillet er åpent og for å regne ut det som skjedde mens det var lukket.
const KATTER = {
  theo: { navn: 'Theo', stemme: 1.05 },
  tarzan: { navn: 'Tarzan', stemme: 0.9 },
};
const IDER = ['theo', 'tarzan'];
const BEHOV = ['mat', 'vann', 'kos', 'lek', 'pels', 'sovn'];
const PER_TIME = { mat: 14, vann: 16, kos: 12, lek: 12, pels: 5, sovn: 6 }; // så mye går ned per time når de er våkne
const I_SOVNE = 0.12; // så mye av farten behovene har når kattene sover, så en natt ikke gjør dem ulykkelige
const HVIL = 60; // så mye uthvilt per minutt blir en katt som sover mens spillet er åpent
const MAALTID = 7000; // så lenge varer et måltid når det ikke vises film av det (ms)
const GULV = 4, MAKS_BORTE = 30 * 24 * 60; // minutter
const klem = (v, a = 0, b = 100) => Math.max(a, Math.min(b, v));
const erNatt = (t) => { const d = new Date(t), h = d.getHours() + d.getMinutes() / 60; return h >= 19.5 || h < 7; };
const nyKatt = (o) => ({ mat: 46, vann: 52, kos: 60, lek: 40, pels: 55, sovn: 84, venn: 0, gjor: null, skal: null, lur: false, sidenDo: 120, x: 0, y: 0, band: { farge: 'roed', pynt: 'bjelle' }, ...o });
const nyttSpill = (naa) => ({
  v: 1, start: naa, sist: naa, aktiv: naa, lyd: true, musikk: true, moro: { funnet: {}, triks: {}, skatter: [] }, sett: false, valgt: 'theo',
  matskaal: { mengde: 0 }, vannskaal: 0, sand: [{ x: 30, y: 40 }, { x: 68, y: 62 }],
  katter: { theo: nyKatt({ x: 1104, y: 872, band: { farge: 'roed', pynt: 'bjelle' } }), tarzan: nyKatt({ x: 868, y: 900, mat: 40, lek: 52, pels: 62, band: { farge: 'blaa', pynt: 'bjelle' } }) },
  dagbok: [{ t: naa, tekst: 'Theo og Tarzan flyttet inn.' }],
});
const doVerdi = (S) => klem(100 - S.sand.length * 14, GULV);
const niva = (k) => { let n = 1; while (n < 10 && k.venn >= 10 * (n + 1) * n) n++; return n; };
// Hvor ulykkelig katten er: 0 så lenge alt er halvfullt eller mer, og så gradvis til 1 når noe er tomt
const verst = (S, id) => { let b = null, v = 50; for (const q of ['mat', 'vann', 'kos', 'lek', 'pels']) if (S.katter[id][q] < v) { v = S.katter[id][q]; b = q; } const d = doVerdi(S); if (d < v) { v = d; b = 'do'; } return { b, v }; };
// hvilket bilde katten har: 0 vanlig, 1 trist, 2 fortvilt
const ansiktFor = (s) => (s >= 0.72 ? 2 : s >= 0.3 ? 1 : 0);
const sorg = (S, id) => (S.katter[id].gjor === 'sov' ? 0 : klem((50 - verst(S, id).v) / 42, 0, 1));
const grad = (s) => (s <= 0 ? 0 : s < 0.25 ? 1 : s < 0.5 ? 2 : s < 0.8 ? 3 : 4); // glad, litt, trist, veldig trist, fortvilt
const humor = (S, id) => { const k = S.katter[id], v = [k.mat, k.vann, k.kos, k.lek, k.pels, doVerdi(S)]; return Math.min(100 - 94 * klem((50 - verst(S, id).v) / 42, 0, 1), Math.min(...v) * 0.4 + (v.reduce((a, b) => a + b, 0) / v.length) * 0.6); };
const HELT = 99.5; // fra hit regnes et behov som fullt
const nyKlump = (S) => { const i = S.sand.length; if (i < 7) S.sand.push({ x: 14 + ((i * 37 + S.start % 23) % 72), y: 22 + ((i * 29 + S.start % 17) % 56) }); };

// Runden: et stell gir katten lyst på noe nytt, men bare én gang. Lek gjør den tørst og rufsete, børsting gir lyst på kos,
// og kos gjør den sulten. Har den fått alt, er den fornøyd og trøtt. Da er runden over, og ingenting nytt kommer
// før et behov har sunket under halvfullt av seg selv, og det tar noen timer.
const RUNDE = { lek: { vann: 43, pels: 46 }, pels: { kos: 45 }, kos: { mat: 45 }, mat: {}, vann: {} };
// kalles når et stell er ferdig. Gir tilbake 'nytt' når katten fikk lyst på noe, og 'ferdig' når runden er over
function utfort(S, id, b) {
  const k = S.katter[id]; if (k.fornoyd) return null; const g = (k.gjort ??= {}), brukt = (k.virket ??= {}), nytt = !brukt[b]; g[b] = brukt[b] = true;
  if (nytt) for (const [q, v] of Object.entries(RUNDE[b])) { k[q] = Math.min(k[q], v); g[q] = false; }
  if (!Object.keys(RUNDE).every((q) => g[q] && k[q] >= 50)) return nytt ? 'nytt' : null;
  k.fornoyd = true; k.gjort = {}; k.virket = {}; for (const q in RUNDE) k[q] = 100; k.sovn = Math.min(k.sovn, 26); return 'ferdig';
}

const ved = (h) => h === 'spis' || h === 'drikk';
const opptatt = (S, id) => IDER.some((b) => b !== id && (ved(S.katter[b].gjor) || ved(S.katter[b].skal)));
const iSkaal = (S, mat, v) => { if (mat) S.matskaal.mengde = v; else S.vannskaal = v; };

// Det katten vil gjøre av seg selv akkurat nå
function vil(S, id, t) {
  const k = S.katter[id];
  if (k.gjor) return null;
  if (k.skal) return k.skal;
  // mat og vann får katten bare når noen gir den det, og bare én katt ligger ved skålene om gangen
  if (k.ko) return opptatt(S, id) ? null : k.ko;
  if (k.sidenDo > 330) return 'do';
  if (erNatt(t) && t - S.aktiv > 180000) return 'sov';
  if (k.sovn < 15) return 'sov';
  return null;
}
function begynn(S, id, hva, t, si, lagt) { const k = S.katter[id]; k.gjor = hva; k.skal = null; if (ved(hva)) { k.ko = null; iSkaal(S, hva === 'spis', 100); } k.fra = t; k.lur = hva === 'sov' && !erNatt(t); if (hva === 'sov' && !lagt) k.lagt = false; if (lagt) k.lagt = true; si?.(id, hva, t); }
function slutt(S, id, t, si) { const k = S.katter[id], g = k.gjor; k.gjor = null; si?.(id, 'ferdig-' + g, t, (t - k.fra) / 60000); }

// Vises det film av måltidet, varer måltidet like lenge som filmen: { id, igjen: () => ms }
let filmet = null;
function filmFerdig(S, id, t, si) { filmet = null; if (ved(S.katter[id].gjor)) maaltidFerdig(S, id, t, si); }
// etter måltidet er katten helt mett og skåla tom
function maaltidFerdig(S, id, t, si) { const k = S.katter[id], mat = k.gjor === 'spis'; spis(S, k, mat, 1); iSkaal(S, mat, 0); slutt(S, id, t, si); }
function spis(S, k, mat, del) { const b = mat ? 'mat' : 'vann', m = del * (100 - k[b]); k[b] += m; k.venn += m / (mat ? 14 : 20); iSkaal(S, mat, (mat ? S.matskaal.mengde : S.vannskaal) * (1 - del)); }

const del = (dt, igjen) => Math.min(1, dt * 60000 / Math.max(igjen, 1));
// Ett tidssteg på dt minutter
function steg(S, t, dt, si, aapent = false) {
  for (const id of IDER) {
    const k = S.katter[id], sover = k.gjor === 'sov', film = filmet?.id === id;
    for (const b of BEHOV) if (!(sover && b === 'sovn')) k[b] = klem(k[b] - PER_TIME[b] / 60 * dt * (sover ? I_SOVNE : 1), Math.min(GULV, k[b]));
    if (!sover) k.sidenDo += dt;
    if (k.fornoyd && Object.keys(RUNDE).some((q) => k[q] < 50)) k.fornoyd = false; // tid for en ny runde
    if (sover) { k.sovn = klem(k.sovn + (aapent ? HVIL : 24 / 60) * dt); if (!erNatt(t) && (k.sovn >= 99.9 || (k.lur && k.sovn >= 85 && t - k.fra > 20 * 60000 && !k.lagt))) { k.lagt = false; if (aapent) k.sidenDo = 999; slutt(S, id, t, si); } }
    else if (ved(k.gjor)) {
      const igjen = film ? filmet.igjen() : k.fra + MAALTID - t; if (!film && igjen <= 0) maaltidFerdig(S, id, t, si); else spis(S, k, k.gjor === 'spis', del(dt, igjen));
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
if (typeof module !== 'undefined') module.exports = { utfort, nyttSpill, taIgjen, steg, vil, begynn, humor, sorg, grad, verst, niva, doVerdi, KATTER, IDER, BEHOV };
