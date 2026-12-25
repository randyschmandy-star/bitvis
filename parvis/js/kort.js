// Bildene og kortstokkene som følger med. Legg en ny fil i img/ (kvadratisk) og en linje her for å legge til flere.
// foto og kilde er bare for bilder som må krediteres.
const F = 'https://www.flickr.com/photos/';
const KORT = {
  jente: { navn: 'Jenta og pusen' }, pus: { navn: 'Pusen' }, kattunge: { navn: 'Kattungen' }, valper: { navn: 'Valpene' }, vinterpus: { navn: 'Vinterpusen' },
  loveunge: { navn: 'Løveungen' }, elefant: { navn: 'Elefantene' }, reinsdyr: { navn: 'Reinsdyret' }, snomann: { navn: 'Snømannen' },
  nordlys: { navn: 'Nordlyset' }, savanne: { navn: 'Savannen' }, lagune: { navn: 'Lagunen' }, bekk: { navn: 'Ved bekken' }, skater: { navn: 'Skateren' },
  slott: { navn: 'Slottet' }, isslott: { navn: 'Isslottet' }, lovefjell: { navn: 'Løvefjellet' }, kano: { navn: 'Seilbåten' },
  skateboard: { navn: 'Skateboardet' }, mandala: { navn: 'Mandalaen' }, bru: { navn: 'Brua' }, blomst: { navn: 'Blomsten' }, foss: { navn: 'Fossen' },
  bat: { navn: 'Fiskebåten', foto: 'Francesco Sgroi', kilde: F + 'artistica2004/6108664241' }, corgi: { navn: 'Corgien', foto: 'mary klimova', kilde: F + 'yma_ma/15137986367' },
  rev: { navn: 'Reven', foto: 'shrinkin’violet', kilde: F + 'samuir/8430822100' }, mango: { navn: 'Mango', foto: 'Sergey Vladimirov', kilde: F + 'vlsergey/4195986266' },
  fyr: { navn: 'Fyret', foto: 'Bengt Nyman', kilde: F + 'bnsd/9296435600' }, giraff: { navn: 'Giraffen', foto: 'summer park', kilde: F + 'allypark/5686315156' },
  klosseslott: { navn: 'Klosseslottet', foto: 'summer park', kilde: F + 'allypark/5686315156' }, taarn: { navn: 'Tårnet', foto: 'summer park', kilde: F + 'allypark/5686315156' },
};
const STOKKER = [
  { id: 'dyra', navn: 'Dyra', kort: ['corgi', 'rev', 'valper', 'kattunge', 'mango', 'pus', 'loveunge', 'reinsdyr', 'vinterpus', 'elefant'] },
  { id: 'eventyr', navn: 'Eventyr', kort: ['lagune', 'bekk', 'nordlys', 'savanne', 'skater', 'slott', 'isslott', 'snomann', 'lovefjell', 'kano'] },
  { id: 'steder', navn: 'Steder og ting', kort: ['bat', 'fyr', 'giraff', 'klosseslott', 'taarn', 'skateboard', 'mandala', 'bru', 'blomst', 'foss'] },
  { id: 'alt', navn: 'Alt sammen', kort: ['jente', ...Object.keys(KORT).filter((k) => k !== 'jente')] },
].map((s) => ({ ...s, kort: s.kort.map((id) => ({ id, navn: KORT[id].navn })) }));
