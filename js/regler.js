// Nivåer, stjerner, belønninger og merker. Rene funksjoner uten skjerm eller lagring.
const NIVAA = [
  { navn: 'Lett', c: 4, r: 3, min: 3, hint: 2 },
  { navn: 'Middels', c: 6, r: 4, min: 6, hint: 2 },
  { navn: 'Vrien', c: 8, r: 6, min: 15, hint: 2 },
  { navn: 'Ekspert', c: 12, r: 9, min: 40, hint: 3 },
  { navn: 'Mester', c: 16, r: 12, min: 90, hint: 3 },
].map((n, i) => ({ ...n, antall: n.c * n.r, verdi: i + 1 }));

const BELONNINGER = [
  { ved: 10, id: 'filt', type: 'bord', navn: 'Grønn filt', slag: 'Bord' },
  { ved: 20, id: 'bolge', type: 'form', navn: 'Bølgesnitt', slag: 'Bitform' },
  { ved: 36, id: 'tre', type: 'brikke', navn: 'Trebrikker', slag: 'Brikketype' },
  { ved: 50, id: 'skifer', type: 'bord', navn: 'Skiferbord', slag: 'Bord' },
  { ved: 75, id: 'glass', type: 'brikke', navn: 'Glassbiter', slag: 'Brikketype' },
  { ved: 100, id: 'gull', type: 'ramme', navn: 'Gullkant', slag: 'Ramme' },
];
const STANDARD = { bord: 'blaa', form: 'klassisk', brikke: 'papp', ramme: 'ingen' };

const Regler = {
  maal(spill, ferdig = true) {
    const n = NIVAA[spill.nivaa];
    return [ferdig, spill.hint <= n.hint, spill.tid < n.min * 60];
  },
  // beste: { 'bilde|nivå': { maal: [b,b,b], nivaa, eget } }. Et mål som er tatt én gang, forblir tatt.
  tell: (beste) => Object.values(beste).reduce((s, b) => s + b.maal.filter(Boolean).length * NIVAA[b.nivaa].verdi, 0),
  registrer(beste, spill, eget) {
    const nokkel = spill.bilde + '|' + spill.nivaa, naa = Regler.maal(spill), for_ = beste[nokkel]?.maal ?? [false, false, false];
    const maal = naa.map((m, i) => m || for_[i]);
    const nye = maal.map((m, i) => m && !for_[i]);
    return { beste: { ...beste, [nokkel]: { maal, nivaa: spill.nivaa, eget } }, naa, nye };
  },
  neste: (stjerner) => BELONNINGER.find((b) => b.ved > stjerner),
  merker(beste) {
    const alle = Object.entries(beste), antall = (f) => alle.filter(f).length;
    const egne = new Set(alle.filter(([, b]) => b.eget).map(([k]) => k.split('|')[0])).size;
    return [
      { navn: 'Over hundre', tekst: 'Fullfør et puslespill med 108 biter', har: antall(([, b]) => b.nivaa >= 3), av: 1 },
      { navn: 'Full pott', tekst: 'Ta alle tre målene på tre puslespill', har: antall(([, b]) => b.maal.every(Boolean)), av: 3 },
      { navn: 'Eget galleri', tekst: 'Fullfør ti puslespill med egne bilder', har: egne, av: 10 },
      { navn: 'Mester', tekst: 'Fullfør et puslespill med 192 biter', har: antall(([, b]) => b.nivaa === 4), av: 1 },
    ].map((m) => ({ ...m, har: Math.min(m.har, m.av) }));
  },
};
if (typeof module !== 'undefined') module.exports = { NIVAA, BELONNINGER, Regler };
