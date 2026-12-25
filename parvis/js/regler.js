// Reglene for spillet. Rene funksjoner uten skjerm eller lagring.
const STORRELSER = [
  { antall: 12, navn: 'Lett', trekk: 12, rad: 3 },
  { antall: 20, navn: 'Passe', trekk: 22, rad: 4 },
  { antall: 30, navn: 'Vrient', trekk: 36, rad: 5 },
];
const TALL = ['null', 'ett', 'to', 'tre', 'fire', 'fem', 'seks', 'sju', 'åtte', 'ni', 'ti', 'elleve', 'tolv', 'tretten', 'fjorten', 'femten'];
const BAKSIDER = [
  { id: 'par', navn: 'Par', ved: 0 }, { id: 'pote', navn: 'Poter', ved: 0 }, { id: 'bolge', navn: 'Bølger', ved: 3 }, { id: 'natt', navn: 'Natt', ved: 7 },
  { id: 'strikk', navn: 'Strikk', ved: 12 }, { id: 'blomst', navn: 'Blomster', ved: 18 }, { id: 'brett', navn: 'Brett', ved: 25 }, { id: 'regnbue', navn: 'Regnbue', ved: 33 },
];
const Regler = {
  stokk(a, tilfeldig = Math.random) { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(tilfeldig() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
  // Har stokken flere bilder enn det trengs, trekkes et nytt utvalg hver gang.
  nytt(kort, antall, modus, tilfeldig) {
    const valgt = Regler.stokk(kort, tilfeldig).slice(0, antall / 2);
    return { antall, modus, kort: Regler.stokk([...valgt, ...valgt], tilfeldig), eier: Array(antall).fill(null), aapne: [], trekk: 0, rad: 0, lengst: 0, tur: 0, par: [[], []] };
  },
  // Snur kort i. Svarer med hva som skjedde: null, 'ett', 'par' eller 'bom'.
  snu(s, i) {
    if (s.eier[i] !== null || s.aapne.includes(i) || s.aapne.length > 1) return null;
    s.aapne.push(i);
    if (s.aapne.length === 1) return 'ett';
    const [a, b] = s.aapne; s.trekk++;
    if (s.kort[a] !== s.kort[b]) { s.rad = 0; return 'bom'; }
    s.eier[a] = s.eier[b] = s.tur; s.par[s.tur].push(s.kort[a]); s.rad++; s.lengst = Math.max(s.lengst, s.rad);
    return 'par';
  },
  // Rydder de to åpne kortene. Etter bom går turen videre når to spiller.
  lukk(s) {
    if (s.aapne.length < 2) return;
    const par = s.kort[s.aapne[0]] === s.kort[s.aapne[1]]; s.aapne = [];
    if (!par && s.modus === 'to') s.tur = 1 - s.tur;
  },
  titt(s) { s.trekk += 2; s.rad = 0; },
  funnet: (s) => s.par[0].length + s.par[1].length,
  ferdig: (s) => Regler.funnet(s) * 2 === s.antall,
  maal(s) { const n = STORRELSER.find((x) => x.antall === s.antall); return [Regler.ferdig(s), Regler.ferdig(s) && s.trekk <= n.trekk, s.lengst >= n.rad]; },
  // Alene gir én stjerne for hvert mål. To sammen gir én stjerne for et fullført spill.
  stjerner: (s) => !Regler.ferdig(s) ? 0 : s.modus === 'to' ? 1 : Regler.maal(s).filter(Boolean).length,
  neste: (n) => BAKSIDER.find((b) => b.ved > n),
  // Finner det antallet kolonner som gir størst kort på flaten.
  rutenett(antall, b, h, luft) {
    let best = { s: 0 };
    for (let c = 2; c <= antall; c++) { if (antall % c) continue; const r = antall / c, s = Math.floor(Math.min((b - luft * (c - 1)) / c, (h - luft * (r - 1)) / r)); if (s > best.s) best = { s, c, r }; }
    return best;
  },
};
if (typeof module !== 'undefined') module.exports = { STORRELSER, BAKSIDER, Regler };
