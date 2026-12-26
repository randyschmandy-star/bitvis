// Båten. Den har seks trinn og utvikler seg når alle skattene i en verden er funnet. Seil, skrog, flagg og mannskap velges i skattkammeret.
// Valgene: [id, navn, farger eller tegning, stjerner som trengs]
const UTSTYR = {
  seil: { navn: 'Seil', nytt: 'nytt seil', valg: [['rod', 'Rødt', ['#FFFFFF', '#E5484D'], 0], ['bla', 'Blått', ['#FFFFFF', '#2A6FD0'], 3], ['gull', 'Gull', ['#FFCB3D', '#E39A1C'], 6], ['natt', 'Mørkt', ['#1D3468', '#FF7F4D'], 9], ['rosa', 'Rosa', ['#F7A9B4', '#B9566C'], 13], ['gronn', 'Grønt', ['#7CCB7F', '#1E6E4C'], 18]] },
  skrog: { navn: 'Skrog', nytt: 'nytt skrog', valg: [['tre', 'Tre', ['#B5652F', '#8A4720', '#E39A55'], 0], ['rod', 'Rødt', ['#E5484D', '#B52A35', '#FFCB3D'], 15], ['bla', 'Blått', ['#2A6FD0', '#14408F', '#DCE9FC'], 26], ['rosa', 'Rosa', ['#F08BA5', '#C25478', '#FFF1DC'], 38], ['lilla', 'Lilla', ['#8A6BD1', '#5A3FA0', '#FFCB3D'], 50], ['gull', 'Gull', ['#FFCB3D', '#D9901A', '#FFF3B8'], 66]] },
  flagg: { navn: 'Flagg', nytt: 'nytt flagg', valg: [['vimpel', 'Gul vimpel', null, 0], ['hjerte', 'Hjerte', null, 11], ['stjerne', 'Stjerne', null, 22], ['katt', 'Katt', null, 32], ['sjorover', 'Sjørøver', null, 44], ['regnbue', 'Regnbue', null, 60]] },
  mann: { navn: 'Mannskap', nytt: 'en ny venn om bord', valg: [['ingen', 'Ingen', null, 0], ['katt', 'Katt', 'katt', 5], ['kanin', 'Kanin', 'kanin', 20], ['pingvin', 'Pingvin', 'pingvin', 35], ['rev', 'Rev', 'rev', 55], ['astronaut', 'Astronaut', 'astronaut', 75]] },
};
// Trinnene: kraft er de tre egenskapene (fart, styrke, magi) fra 1 til 6. Hvert trinn etter det første gir ett gratis hint til på hver øy.
const TRINN = [
  { navn: 'Jolla', best: 'jolla', kraft: [1, 1, 1], nytt: [], ny: '' },
  { navn: 'Skuta', best: 'skuta', kraft: [2, 2, 1], nytt: ['Større skrog', 'Hytte', 'Lykt'], ny: 'Lykta' },
  { navn: 'Isbryteren', best: 'Isbryteren', kraft: [3, 4, 2], nytt: ['Baug av stål', 'To master', 'Skorstein'], ny: 'Stålbaugen' },
  { navn: 'Seilskipet', best: 'Seilskipet', kraft: [4, 5, 3], nytt: ['Tre master', 'Høy hekk', 'Sjøhest i baugen'], ny: 'Sjøhesten' },
  { navn: 'Stjerneskipet', best: 'Stjerneskipet', kraft: [5, 5, 5], nytt: ['Vinger', 'Stjernemotor', 'Kan fly'], ny: 'Vingene' },
  { navn: 'Drageskipet', best: 'Drageskipet', kraft: [6, 6, 6], nytt: ['Dragehode', 'Dragevinger', 'Dragehale'], ny: 'Dragen' },
];
const utstyr = (slag, id) => UTSTYR[slag].valg.find((x) => x[0] === id) ?? UTSTYR[slag].valg[0];

// Flagget vaier mot venstre fra toppen av masta.
function flagg(id, x, y, s = 1) {
  const f = (c) => `<path d="M3-2V-24C-6-28-14-20-30-25V-3C-14 2-6-6 3-2Z" fill="${c}"/>`;
  const g = {
    vimpel: '<path d="M3 0L-22-8L3-16Z" fill="#FFCB3D"/>',
    hjerte: f('#fff') + '<path d="M-14-6C-24-13-21-21-14-17C-7-21-4-13-14-6Z" fill="#E5484D"/>',
    stjerne: f('#2A6FD0') + `<path transform="translate(-23.5 -23) scale(.8)" d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5l-5.9 3.1 1.2-6.5L2.5 9.5l6.6-.9z" fill="#FFCB3D"/>`,
    katt: f('#FFCB3D') + '<path d="M-22-21L-17-18H-11L-6-21V-11Q-8-5-14-5T-22-11Z" fill="#0A1F4D"/><circle cx="-17" cy="-12" r="1.6" fill="#fff"/><circle cx="-11" cy="-12" r="1.6" fill="#fff"/>',
    sjorover: f('#0A1F4D') + '<path d="M-20-8L-8-8M-20-5L-8-10" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><circle cx="-14" cy="-15" r="5.5" fill="#fff"/><circle cx="-16" cy="-15" r="1.4" fill="#0A1F4D"/><circle cx="-12" cy="-15" r="1.4" fill="#0A1F4D"/>',
    regnbue: ['#E5484D', '#FFCB3D', '#5DBB78', '#2A6FD0'].map((c, i) => `<path d="M3 ${-24 + i * 5.5}C-6 ${-28 + i * 5.5}-14 ${-20 + i * 5.5}-30 ${-25 + i * 5.5}v5.7C-14 ${-14.3 + i * 5.5}-6 ${-22.3 + i * 5.5} 3 ${-18.3 + i * 5.5}Z" fill="${c}"/>`).join(''),
  };
  return sett(g[id] ?? g.vimpel, x, y, s);
}

// valg: { seil, skrog, flagg, mann }. Baugen peker mot høyre, vannlinja er på omtrent y = 30.
function baat(valg, trinn) {
  const [a, b] = utstyr('seil', valg.seil)[2], [h1, h2, h3] = utstyr('skrog', valg.skrog)[2], venn = utstyr('mann', valg.mann)[2];
  const p = (c, d) => `<path fill="${c}" d="${d}"/>`, mast = (x, y, til = 0) => `<rect x="${x - 3}" y="${y}" width="6" height="${til - y}" fill="#7A4A2B"/>`;
  const bel = (x, t, u, w) => { const h = u - t; return p(a, `M${x + 3} ${t}C${x + w * .75} ${t + h * .22} ${x + w * 1.05} ${t + h * .65} ${x + w} ${u}H${x + 3}Z`) + p(b, `M${x + 3} ${t + h * .34}C${x + w * .5} ${t + h * .36} ${x + w * .8} ${t + h * .44} ${x + w * .9} ${t + h * .54}C${x + w} ${t + h * .7} ${x + w * 1.01} ${t + h * .86} ${x + w} ${u}H${x + w * .9}C${x + w * .68} ${t + h * .8} ${x + w * .35} ${t + h * .7} ${x + 3} ${t + h * .68}Z`); };
  const fokk = (x, t, u, w) => p(a, `M${x - 3} ${t}C${x - w * .6} ${t + (u - t) * .34} ${x - w * .95} ${t + (u - t) * .68} ${x - w} ${u}H${x - 3}Z`);
  const raa = (x, y, w, h) => `<rect x="${x - w - 2}" y="${y - 4}" width="${2 * w + 4}" height="5" rx="2" fill="#7A4A2B"/>` + p(a, `M${x - w} ${y}H${x + w}C${x + w + 9} ${y + h * .4} ${x + w + 7} ${y + h * .8} ${x + w + 2} ${y + h}Q${x} ${y + h * .78} ${x - w - 2} ${y + h}C${x - w + 7} ${y + h * .6} ${x - w + 5} ${y + h * .3} ${x - w} ${y}Z`) + p(b, `M${x - w + 4} ${y + h * .3}H${x + w + 5}Q${x + w + 8} ${y + h * .5} ${x + w + 6} ${y + h * .65}Q${x} ${y + h * .5} ${x - w + 5} ${y + h * .65}Q${x - w + 6} ${y + h * .45} ${x - w + 4} ${y + h * .3}Z`);
  const vindu = (...x) => x.map(([cx, cy, r = 5]) => `<circle cx="${cx}" cy="${cy}" r="${r + 2}" fill="${h3}"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="#FFE391"/>`).join('');
  const vann = (w) => `<ellipse cy="33" rx="${w}" ry="9" fill="#fff" opacity=".35"/>`, glod = (w) => `<ellipse cy="46" rx="${w}" ry="8" fill="#FFE391" opacity=".45"/>`;
  const gjest = (x, y, s = .19) => venn ? sett(tegning(venn), x, y - 100 * s, s) : '';
  const lykt = (x, y) => `<circle cx="${x}" cy="${y + 7}" r="13" fill="#FFE391" opacity=".45"/><path d="M${x} 0V${y}" stroke="#7A4A2B" stroke-width="3"/><rect x="${x - 5}" y="${y}" width="10" height="14" rx="3" fill="#FFCB3D"/><path d="M${x - 7} ${y}h14l-7-7z" fill="#0A1F4D"/>`;
  const fly = (i) => `<path transform="translate(${[-104, -118, -96][i]} ${[2, 22, 34][i]}) scale(${[.8, .5, .6][i]})" d="M0-12L3-3L12 0L3 3L0 12L-3 3L-12 0L-3-3Z" fill="#FFE391"/>`;
  let t;
  if (trinn <= 1) return jolle(a, b).replaceAll('#B5652F', h1).replaceAll('#8A4720', h2).replaceAll('#E39A55', h3).replace('<path d="M3-92L-22-100L3-108Z" fill="#FFCB3D"></path>', flagg(valg.flagg, 0, -92)).replace('<path d="M-62 0H68', gjest(-50, 4) + '<path d="M-62 0H68');
  if (trinn === 2) t = vann(86) + mast(4, -112) + bel(4, -106, -10, 58) + fokk(4, -96, -10, 44) + flagg(valg.flagg, 4, -110) + `<path d="M74-6L104-20" stroke="#7A4A2B" stroke-width="5" stroke-linecap="round"/>` + gjest(-60, -24, .17)
    + p('#fff', 'M-76-26H-40V-4H-76Z') + p(h2, 'M-82-32H-36V-25H-82Z') + vindu([-58, -14, 4]) + lykt(-86, -34) + p(h1, 'M-82-4H90C82 20 66 36 46 36H-50C-70 36-80 18-82-4Z') + p(h2, 'M-78 14H81C73 28 62 36 46 36H-50C-66 36-74 28-78 14Z') + p(h3, 'M-86-8H92V2H-86Z') + vindu([-30, 13], [0, 13], [30, 13]);
  else if (trinn === 3) t = vann(98) + mast(-24, -106) + mast(34, -122) + bel(34, -116, -12, 52) + fokk(34, -104, -12, 32) + bel(-24, -100, -30, 34) + flagg(valg.flagg, 34, -120) + `<rect x="-60" y="-62" width="16" height="34" fill="#E5484D"/><rect x="-60" y="-54" width="16" height="7" fill="#fff"/><g fill="#fff" opacity=".85"><circle cx="-56" cy="-74" r="7"/><circle cx="-68" cy="-86" r="10"/></g>` + gjest(-82, -4, .18)
    + p('#fff', 'M-70-30H-12V-4H-70Z') + p(h2, 'M-76-36H-6V-29H-76Z') + vindu([-56, -16, 4], [-40, -16, 4], [-24, -16, 4]) + p(h1, 'M-96-6H104C98 20 82 38 58 38H-62C-84 38-94 16-96-6Z') + p(h2, 'M-91 14H98C90 30 76 38 58 38H-62C-78 38-87 30-91 14Z')
    + p('#DCE9FC', 'M56-6H110C108 18 88 40 58 38C66 24 64 8 56-6Z') + p('#9DBCE8', 'M62 16H102C94 32 78 40 58 38C64 30 64 22 62 16Z') + [[70, 4], [86, 4], [72, 24]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.5" fill="#5E7FB5"/>`).join('') + p(h3, 'M-100-10H58V0H-100Z') + p('#fff', 'M56-11H112L108 0H58Z') + vindu([-66, 15], [-38, 15], [-10, 15], [18, 15]);
  else {
    const drage = trinn === 6, fl = trinn >= 5;
    t = fl ? glod(94) + fly(0) + fly(1) + fly(2) : vann(104);
    if (fl) t += `<g opacity=".8">` + (drage ? p(h2, 'M-14-10C-6-60 30-104 84-112C70-92 74-80 86-68C66-66 60-54 64-40C44-44 32-30 30-6Z') : p('#C8DCF8', 'M-10-8C0-54 40-92 92-96C84-84 80-76 78-68C70-60 66-50 58-44C50-30 40-16 26-6Z')) + '</g>';
    if (drage) t += p(h1, 'M-84 4C-120 0-128-34-112-62C-108-50-104-40-94-34C-84-26-76-22-70-16Z') + p('#FFCB3D', 'M-112-62L-130-66L-116-88L-102-68Z');
    t += mast(-50, -102, -20) + mast(4, -130) + mast(54, -104) + raa(-50, -96, 17, 30) + raa(4, -122, 24, 34) + raa(4, -82, 29, 42) + raa(54, -98, 17, 30) + raa(54, -62, 20, 34) + flagg(valg.flagg, 4, -128) + gjest(-76, -42, .19);
    if (!drage) t += `<path d="M82-14L124-34" stroke="#7A4A2B" stroke-width="6" stroke-linecap="round"/>` + sett(T.sjohest, 112, -12, .2, -1);
    else t += p(h1, 'M70-6C88-18 86-46 96-66C102-82 124-90 138-78L150-66C152-58 144-54 134-56L122-56C118-40 122-10 100 14Z') + p(h2, 'M96-66C88-70 84-78 84-88C94-86 102-84 108-82ZM88-44C80-46 76-52 74-60C82-60 88-60 93-58ZM84-24C76-26 72-32 70-38C78-40 82-40 87-40Z') + p('#fff', 'M126-56L130-48L134-56ZM138-56L141-49L145-57Z') + '<circle cx="122" cy="-72" r="5" fill="#fff"/><circle cx="123.5" cy="-72" r="2.6" fill="#0A1F4D"/>' + p('#FFCB3D', 'M108-82L100-102L118-86Z');
    t += p(h1, 'M-104-46H-54L-46-10H70L102-18C96 18 80 40 54 40H-62C-88 40-100 2-104-46Z') + p(h2, 'M-97 12H92C84 32 72 40 54 40H-62C-82 40-92 28-97 12Z') + p(h3, 'M-110-50H-50L-42-14H72L106-24L103-13L74-4H-50L-58-41H-109Z') + vindu([-84, -24, 5], [-68, -24, 5], [-60, 6], [-32, 6], [-4, 6], [24, 6], [52, 6]);
    if (fl) t += drage ? p(h2, 'M-20 8C-26-24-60-64-108-76C-100-58-104-46-116-36C-98-34-92-22-96-8C-80-14-66-4-62 14C-50 4-36 6-20 8Z') + `<path d="M-22 6C-50-30-76-56-106-74M-34-8C-60-22-90-32-114-36M-44-2C-64-8-84-8-95-8" stroke="${h3}" stroke-width="4" fill="none" stroke-linecap="round"/>`
      : p('#fff', 'M-14 10C-20-24-62-60-114-60C-104-50-98-42-96-34C-88-28-82-20-74-14C-64 2-44 14-14 10Z') + `<path d="M-30-2C-50-26-76-42-100-48M-38 4C-56-10-74-20-90-26" stroke="#9DBCE8" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    if (trinn === 5) t += p('#FFCB3D', 'M-100 8H-114V28H-94Z') + p('#FF7F4D', 'M-114 10C-128 12-136 18-142 18C-136 20-128 26-114 26Z');
  }
  return `<g>${t}</g>`;
}
