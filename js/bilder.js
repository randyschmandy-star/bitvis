// Bildene som følger med spillet. Legg en ny fil i img/ og en linje her for å legge til flere.
// foto og kilde er bare for bilder som må krediteres.
// x og y (0 til 1) flytter startutsnittet når motivet ikke er midt i bildet.
// bred: true gir et puslespill i 16:9, så hele bildet blir med. Da gjelder x bare de små kortene.
const BILDER = [
  { id: 'valper', navn: 'Valpehaugen', src: 'img/valper.jpg' },
  { id: 'eventyrhage', navn: 'I eventyrhagen', src: 'img/eventyrhage.jpg', bred: true },
  { id: 'isslott', navn: 'Klem ved isslottet', src: 'img/isslott.jpg', bred: true },
  { id: 'jungel', navn: 'Jungeleventyret', src: 'img/jungel.jpg', bred: true },
  { id: 'safari', navn: 'Sammen på safari', src: 'img/safari.jpg', bred: true },
  { id: 'havbunn', navn: 'Under havet', src: 'img/havbunn.jpg', bred: true, y: 0 },
  { id: 'nordlys', navn: 'Under nordlyset', src: 'img/nordlys.jpg', bred: true, x: 0.3 },
  { id: 'savanne', navn: 'Solnedgang på savannen', src: 'img/savanne.jpg', bred: true, x: 0.55 },
  { id: 'lagune', navn: 'Den tropiske lagunen', src: 'img/lagune.jpg', bred: true, x: 0.15 },
  { id: 'bekk', navn: 'Eventyr ved bekken', src: 'img/bekk.jpg', bred: true, x: 0.15 },
  { id: 'skater', navn: 'Skater i solnedgang', src: 'img/skater.jpg', x: 0.22 },
  { id: 'jente', navn: 'Jente med kattunge', src: 'img/jente.jpg' },
  { id: 'mandala', navn: 'Juvelmandala', src: 'img/mandala.jpg' },
  { id: 'kattunge', navn: 'Kattunge med lue', src: 'img/kattunge.jpg' },
  { id: 'bat', navn: 'Båtene i havna', src: 'img/bat.jpg', foto: 'Francesco Sgroi', kilde: 'https://www.flickr.com/photos/artistica2004/6108664241' },
  { id: 'corgi', navn: 'Tassen i hagen', src: 'img/corgi.jpg', foto: 'mary klimova', kilde: 'https://www.flickr.com/photos/yma_ma/15137986367' },
  { id: 'rev', navn: 'Revene', src: 'img/rev.jpg', foto: 'shrinkin’violet', kilde: 'https://www.flickr.com/photos/samuir/8430822100' },
  { id: 'bygg', navn: 'Byen på hylla', src: 'img/bygg.jpg', foto: 'summer park', kilde: 'https://www.flickr.com/photos/allypark/5686315156' },
  { id: 'katt', navn: 'Mango', src: 'img/katt.jpg', foto: 'Sergey Vladimirov', kilde: 'https://www.flickr.com/photos/vlsergey/4195986266' },
  { id: 'fyr', navn: 'Fyret', src: 'img/fyr.jpg', foto: 'Bengt Nyman', kilde: 'https://www.flickr.com/photos/bnsd/9296435600' },
];
