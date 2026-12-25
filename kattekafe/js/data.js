// Alt innholdet i spillet: katter, møbler, farger og hva som låses opp når.
Object.assign(K, {
  rosin: { navn: 'Rosin', c: '#7C6A92', s: '#5F4F75', l: '#CDBEE0', st: '#5F4F75', pat: 'pels', eye: '#8CCB6A', acc: 'rosett' },
  disko: { navn: 'Disko', c: '#F6C7A0', s: '#DBA277', l: '#FFF1E2', st: '#B9713D', pat: 'spett', eye: '#4C9A6A', acc: 'hodetelefoner' },
  snofnugg: { navn: 'Snøfnugg', c: '#F7F8FF', s: '#CDD3EC', l: '#FFFFFF', st: '#CDD3EC', pat: 'pels', eye: '#5AA7EC', acc: 'skjerf' },
  notte: { navn: 'Nøtte', c: '#B8A08A', s: '#94806C', l: '#EFE3D6', st: '#6E5A48', pat: 'stripe', eye: '#8CCB6A', acc: '' },
  kaptein: { navn: 'Kapteinen', c: '#D8763A', s: '#B0551F', l: '#FFE3C8', st: '#8E3F12', pat: 'pels', eye: '#4C90E4', acc: 'lue' },
  perle: { navn: 'Perle', c: '#D9DCE8', s: '#B4B9CC', l: '#FFFFFF', st: '#8389A0', pat: '', eye: '#5AA7EC', acc: 'krone' },
  brownie: { navn: 'Brownie', c: '#5C3A2B', s: '#43271B', l: '#C08A68', st: '#2F1A11', pat: 'stripe', eye: '#FFC83A', acc: 'halsbånd' },
  domino: { navn: 'Domino', m: 1, hvit: 1, oi: '#A8707C', c: '#34303F', s: '#211E2A', l: '#fff', st: '#211E2A', pat: 'smoking', eye: '#5AA7EC', acc: 'briller' },
  pepper: { navn: 'Pepper', c: '#C9CEDC', s: '#A3A9BC', l: '#F6F7FB', st: '#7E859B', pat: 'stripe', eye: '#5FA544', acc: 'briller' },
  flekk: { navn: 'Flekk', c: '#FFFFFF', s: '#D8D5E6', l: '#FFFFFF', st: '#34303F', pat: 'spett', eye: '#4C9A6A', acc: 'halsbånd' },
  honning: { navn: 'Honning', hvit: 1, c: '#F2B544', s: '#D0901F', l: '#fff', st: '#B97812', pat: 'stripe', eye: '#5FA544', acc: 'blomst' },
  mokka: { navn: 'Mokka', c: '#E9DCCB', s: '#C8B59D', l: '#FFF8EE', st: '#4A342B', pat: 'siam', eye: '#5AA7EC', acc: 'sløyfe' },
  lavendel: { navn: 'Lavendel', c: '#C6B4EA', s: '#A28DD0', l: '#F1EAFF', st: '#8B74BF', pat: 'stripe', eye: '#4B7FD8', acc: 'blomst' },
  skygge: { navn: 'Skygge', m: 1, c: '#2E2A44', s: '#1D1A2E', l: '#3F3A5C', st: '#1D1A2E', pat: 'pels', eye: '#8CE0C0', acc: 'skjerf' },
  karamell: { navn: 'Karamell', c: '#FFF4EA', s: '#E6CFC4', l: '#FFFFFF', st: '#D98B4A', st2: '#8A5238', pat: 'flekk', eye: '#A9A04A', acc: 'sløyfe' },
});

// fav: favorittrett. dag: kommer tidligst denne dagen. mobel: kommer når møbelet står i kafeen.
const KATTER = [
  { id: 'tarzan', fav: 'bolle', om: 'Alltid først ved disken, og alltid sulten.' },
  { id: 'theo', fav: 'melk', om: 'Pen i tøyet. Helt til det er melk på snuten.' },
  { id: 'tiko', fav: 'fisk', om: 'Hører lyden av kjeks fra tre rom unna.' },
  { id: 'lakris', fav: 'kakao', om: 'Rolig og litt mystisk. Sover helst høyt oppe.' },
  { id: 'trulte', fav: 'kake', dag: 2, om: 'Ler av alt, også sine egne vitser.' },
  { id: 'vanilje', fav: 'vaffel', dag: 3, om: 'Leser en bok til hver eneste vaffel.' },
  { id: 'taake', fav: 'fisk', mobel: 'akvarium', om: 'Kan se på fisk i timevis.' },
  { id: 'disko', fav: 'melk', mobel: 'platespiller', om: 'Danser med halen når ingen ser på.' },
  { id: 'notte', fav: 'bolle', mobel: 'eske', om: 'Mener at alle esker er senger.' },
  { id: 'sjoko', fav: 'kakao', dag: 4, om: 'Vil ha ekstra av alt på toppen.' },
  { id: 'honning', fav: 'vaffel', dag: 5, om: 'Hilser på alle, også på møblene.' },
  { id: 'pepper', fav: 'kake', mobel: 'bokhylle', om: 'Har lest hele hylla to ganger.' },
  { id: 'rosin', fav: 'bolle', mobel: 'plante', om: 'Snakker med plantene. De svarer visst.' },
  { id: 'flekk', fav: 'melk', dag: 7, om: 'Søler alltid litt. Derav navnet.' },
  { id: 'snofnugg', fav: 'kakao', mobel: 'juletre', om: 'Gleder seg til jul hele året.' },
  { id: 'karamell', fav: 'kake', dag: 9, om: 'Kan ikke velge, og tar gjerne to.' },
  { id: 'brownie', fav: 'fisk', mobel: 'garn', om: 'Har aldri tapt mot et garnnøste.' },
  { id: 'domino', fav: 'vaffel', dag: 11, om: 'Vinner alltid i brettspill.' },
  { id: 'lavendel', fav: 'melk', mobel: 'sofa', om: 'Lukter av sommer og liker myke puter.' },
  { id: 'kaptein', fav: 'fisk', dag: 13, om: 'Har seilt over hele badekaret.' },
  { id: 'mokka', fav: 'kakao', mobel: 'klokke', om: 'Kommer presis klokka tre. Hver dag.' },
  { id: 'skygge', fav: 'bolle', mobel: 'neon', om: 'Kommer helst når lyset er dempet.' },
  { id: 'perle', fav: 'kake', dag: 16, om: 'Er kanskje en ekte prinsesse.' },
  { id: 'hemmelig', fav: 'vaffel', dag: 20, om: 'Ingen vet hvor den kommer fra.' },
];
K.hemmelig = { navn: 'Regnbue', c: '#8FD0F5', s: '#7A9BEA', l: '#FFF3FA', st: '#F0689B', pat: 'stripe', eye: '#B06BE0', acc: 'krone' };
const KATT = Object.fromEntries(KATTER.map((k) => [k.id, k]));

// Flere møbler. Origo er på gulvet i midten, eller øverst i midten for ting på veggen.
Object.assign(D, {
  sofa: `<path d="M-128 -12L-132 0M128 -12L132 0" stroke="#6E3A1C" stroke-width="12" stroke-linecap="round"/><path d="M-130 -60V-120C-130 -144 -112 -150 -96 -150H96C112 -150 130 -144 130 -120V-60Z" fill="#8E7BE8"/><path d="M90 -150H96C112 -150 130 -144 130 -120V-60H96C104 -90 104 -124 90 -150Z" fill="#7562CF"/><path d="M-156 -78C-156 -104 -122 -104 -122 -78V-54H122V-78C122 -104 156 -104 156 -78V-12H-156Z" fill="#7C68DA"/><path d="M122 -78C122 -104 156 -104 156 -78V-12H122Z" fill="#6450BF"/><rect x="-122" y="-70" width="120" height="28" rx="12" fill="#A797F2"/><rect x="2" y="-70" width="120" height="28" rx="12" fill="#A797F2"/><rect x="-112" y="-116" width="52" height="46" rx="12" fill="#F78FB5" transform="rotate(-8 -86 -93)"/>`,
  bord: `<path d="M-6 -88H6V-8H-6Z" fill="#8A4C1E"/><ellipse cx="0" cy="-6" rx="46" ry="9" fill="#8A4C1E"/><ellipse cx="0" cy="-88" rx="88" ry="17" fill="#B86E34"/><ellipse cx="0" cy="-94" rx="88" ry="17" fill="#EBA863"/><path d="M-18 -112H18L13 -92H-13Z" fill="#fff"/><path d="M0 -112C-6 -132 -4 -144 0 -152" stroke="#3B8040" stroke-width="4" fill="none"/>${[0, 72, 144, 216, 288].map((r) => `<ellipse cx="0" cy="-10" rx="7" ry="9" fill="#F0689B" transform="translate(0 -156) rotate(${r})"/>`).join('')}<circle cx="0" cy="-156" r="6" fill="#FFC83A"/>`,
  bokhylle: `<rect x="-76" y="-236" width="152" height="236" rx="8" fill="#B86E34"/><rect x="-64" y="-224" width="128" height="62" fill="#7A431B"/><rect x="-64" y="-150" width="128" height="62" fill="#7A431B"/><rect x="-64" y="-76" width="128" height="62" fill="#7A431B"/>${[[-162, ['#F0689B', '#FFC83A', '#4A72E0', '#fff', '#8E7BE8']], [-88, ['#4E9A48', '#D62F5F', '#FFC83A', '#7FB0FF']], [-14, ['#4B35A6', '#F78FB5', '#4A72E0', '#FFC83A', '#D62F5F', '#fff']]].map(([y, f]) => f.map((c, i) => `<rect x="${-60 + i * 18}" y="${y - 44 - (i * 7) % 12}" width="15" height="${44 + (i * 7) % 12}" rx="2" fill="${c}"/>`).join('')).join('')}`,
  juletre: `<rect x="-12" y="-34" width="24" height="30" fill="#8A4C1E"/><path d="M-34 -12H34L28 0H-28Z" fill="#D62F5F"/><path d="M-86 -32C-50 -50 -40 -76 -34 -96H34C40 -76 50 -50 86 -32C40 -20 -40 -20 -86 -32Z" fill="#3B8040"/><path d="M-66 -88C-40 -104 -30 -130 -26 -150H26C30 -130 40 -104 66 -88C30 -76 -30 -76 -66 -88Z" fill="#4E9A48"/><path d="M-46 -142C-22 -164 -10 -190 0 -218C10 -190 22 -164 46 -142C20 -132 -20 -132 -46 -142Z" fill="#67B257"/><path d="M0 -244L7 -228L24 -226L12 -214L15 -197L0 -206L-15 -197L-12 -214L-24 -226L-7 -228Z" fill="#FFC83A"/>${[[-50, -40, '#F0689B'], [0, -34, '#FFC83A'], [48, -42, '#7FB0FF'], [-24, -92, '#FFC83A'], [28, -96, '#F0689B'], [-8, -148, '#7FB0FF'], [16, -166, '#FFC83A']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="8" fill="${c}"/>`).join('')}`,
  eske: `<path d="M-74 -74H74V0H-74Z" fill="#D9A566"/><path d="M40 -74H74V0H40Z" fill="#C08A4A"/><path d="M-74 -74L-104 -52L-98 -44L-70 -62ZM74 -74L104 -52L98 -44L70 -62Z" fill="#E8BD85"/>${g(-26, -66, 0.52, `<path d="${HJ}" fill="#A8712F"/>`)}`,
  garn: `<circle cx="0" cy="-32" r="32" fill="#F0689B"/><path d="M-26 -48C-6 -60 14 -56 26 -44M-32 -32C-10 -46 14 -44 32 -28M-28 -18C-8 -32 10 -30 24 -14M-10 -62C-22 -40 -20 -20 -8 -2M10 -62C0 -40 2 -18 14 -4" stroke="#CF4A80" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M26 -14C50 0 60 -20 84 -4" stroke="#F0689B" stroke-width="5" fill="none" stroke-linecap="round"/>`,
  skaal: `<path d="M-46 -30H46L36 0H-36Z" fill="#4A72E0"/><ellipse cx="0" cy="-30" rx="46" ry="11" fill="#6E92F2"/><ellipse cx="0" cy="-32" rx="38" ry="10" fill="#A85B26"/><circle cx="-14" cy="-37" r="8" fill="#C67830"/><circle cx="4" cy="-40" r="8" fill="#B86E34"/><circle cx="19" cy="-36" r="7" fill="#C67830"/>${g(-13, -27, 0.26, `<path d="${HJ}" fill="#fff"/>`)}`,
  klokke: `<circle cx="0" cy="56" r="56" fill="#F0689B"/><circle cx="0" cy="56" r="44" fill="#fff"/><path d="M0 56V28M0 56H22" stroke="#2A1A52" stroke-width="7" stroke-linecap="round"/><circle cx="0" cy="56" r="5" fill="#2A1A52"/><g fill="#B4B3F6"><circle cx="0" cy="18" r="4"/><circle cx="38" cy="56" r="4"/><circle cx="0" cy="94" r="4"/><circle cx="-38" cy="56" r="4"/></g><path d="M-44 14L-36 -10L-16 6ZM44 14L36 -10L16 6Z" fill="#F0689B"/>`,
  hylle: g(-125, 84, 1, hylle(0, 0, 250)),
  neon: `<path d="M0 104C-68 58 -74 26 -58 8C-42 -8 -14 -2 0 24C14 -2 42 -8 58 8C74 26 68 58 0 104Z" fill="none" stroke="#FFD0E2" stroke-width="22" stroke-linejoin="round"/><path d="M0 104C-68 58 -74 26 -58 8C-42 -8 -14 -2 0 24C14 -2 42 -8 58 8C74 26 68 58 0 104Z" fill="none" stroke="#F0509A" stroke-width="10" stroke-linejoin="round"/>`,
  staalampe: `<ellipse cx="0" cy="-6" rx="36" ry="8" fill="#4B35A6"/><path d="M0 -8V-196" stroke="#4B35A6" stroke-width="8"/><path d="M-50 -178L-30 -248H30L50 -178Z" fill="#FFC83A"/><path d="M22 -248H30L50 -178H26C32 -204 30 -230 22 -248Z" fill="#E9A60F"/><ellipse cx="0" cy="-178" rx="50" ry="8" fill="#FFF0C2"/>`,
});

// b: tegnerutens plass [x, y, bredde, høyde]. k: størrelse i rommet. sitt: hvor kattene kan være.
const MOBLER = {
  stol: { navn: 'Lenestol', pris: 180, grp: 'mobler', k: 1.08, b: [-100, -182, 200, 186], sitt: [{ x: 0, y: -77, h: 'sitt' }] },
  sofa: { navn: 'Sofa', pris: 280, grp: 'mobler', k: 1.05, b: [-162, -156, 324, 160], sitt: [{ x: -58, y: -62, h: 'sitt' }, { x: 62, y: -62, h: 'sitt' }] },
  bord: { navn: 'Bord', pris: 90, grp: 'mobler', k: 1.05, b: [-92, -176, 184, 180] },
  bokhylle: { navn: 'Bokhylle', pris: 260, grp: 'mobler', k: 1.05, b: [-80, -240, 160, 244], sitt: [{ x: 0, y: -234, h: 'sov' }] },
  platespiller: { navn: 'Platespiller', pris: 420, grp: 'mobler', k: 1, b: [-66, -126, 132, 130] },
  plante: { navn: 'Plante', pris: 60, grp: 'mobler', k: 1, b: [-82, -190, 164, 194] },
  matte: { navn: 'Teppe', pris: 110, grp: 'mobler', k: 1.2, b: [-212, -42, 424, 84], flat: 1 },
  juletre: { navn: 'Juletre', pris: 150, grp: 'mobler', k: 1.15, b: [-90, -248, 180, 252] },
  klore: { navn: 'Klatretre', pris: 320, grp: 'katter', k: 1.12, b: [-102, -208, 208, 212], sitt: [{ x: -42, y: -200, h: 'sov' }] },
  akvarium: { navn: 'Akvarium', pris: 240, grp: 'katter', k: 1.05, b: [-88, -182, 176, 186] },
  pute: { navn: 'Kattepute', pris: 45, grp: 'katter', k: 1.05, b: [-82, -50, 164, 56], sitt: [{ x: 0, y: -22, h: 'sov', s: 1.25 }] },
  eske: { navn: 'Pappeske', pris: 20, grp: 'katter', k: 1.05, b: [-108, -78, 216, 82], sitt: [{ x: 0, y: 0, h: 'sitt', bak: 1 }] },
  garn: { navn: 'Garnnøste', pris: 25, grp: 'katter', k: 0.95, b: [-36, -68, 124, 72] },
  skaal: { navn: 'Matskål', pris: 30, grp: 'katter', k: 0.95, b: [-50, -52, 100, 56] },
  bilde: { navn: 'Bilde', pris: 70, grp: 'pynt', k: 1.1, b: [-66, -4, 132, 104], vegg: 1 },
  hylle: { navn: 'Vegghylle', pris: 110, grp: 'pynt', k: 0.95, b: [-130, 0, 260, 122], vegg: 1 },
  klokke: { navn: 'Klokke', pris: 90, grp: 'pynt', k: 1, b: [-60, -14, 120, 130], vegg: 1 },
  neon: { navn: 'Neonhjerte', pris: 200, grp: 'pynt', k: 1.05, b: [-82, -18, 164, 142], vegg: 1 },
  staalampe: { navn: 'Stålampe', pris: 130, grp: 'pynt', k: 1.05, b: [-54, -252, 108, 256] },
};
const GRUPPER = [['mobler', 'Møbler'], ['katter', 'Til kattene'], ['pynt', 'Pynt'], ['vegg', 'Vegger'], ['gulv', 'Gulv'], ['lys', 'Lys']];
const STIL = {
  vegg: {
    lavendel: { navn: 'Lavendel', pris: 0, a: '#B4B3F6', b: '#C3C2FA', m: 'striper' },
    himmel: { navn: 'Himmel', pris: 120, a: '#A9CBFA', b: '#D6E7FF', m: 'prikker' },
    syrin: { navn: 'Syrin', pris: 150, a: '#D6B8F4', b: '#E6D0FA', m: 'ruter' },
    hjerter: { navn: 'Hjerter', pris: 220, a: '#BDB4F8', b: '#F7B6D2', m: 'hjerter' },
    natt: { navn: 'Stjernenatt', pris: 300, a: '#4A44A8', b: '#FFE28A', m: 'stjerner' },
    rosa: { navn: 'Rosa', pris: 150, a: '#F9A9C4', b: '#FBBDD2', m: 'striper' },
  },
  gulv: {
    lilla: { navn: 'Lilla ruter', pris: 0, a: '#E4E1FE', b: '#A596EE' },
    blaa: { navn: 'Blå ruter', pris: 100, a: '#E3EEFF', b: '#8DB4F2' },
    rosa: { navn: 'Rosa ruter', pris: 100, a: '#FFE6EF', b: '#F3A0BF' },
    tre: { navn: 'Tregulv', pris: 160, a: '#E9B27A', b: '#DFA367' },
  },
  lys: {
    rosa: { navn: 'Rosa lamper', pris: 0, f: ['#F0689B', '#CF4A80'] },
    gul: { navn: 'Gule lamper', pris: 90, f: ['#FFC83A', '#E09E12'] },
    blaa: { navn: 'Blå lamper', pris: 90, f: ['#4A72E0', '#2F56C8'] },
    hvit: { navn: 'Hvite lamper', pris: 90, f: ['#FFFFFF', '#D9D5F2'] },
  },
};
const GAVER = ['platespiller', 'klokke', 'bilde', 'juletre', 'staalampe', 'garn', 'skaal', 'plante', 'pute', 'hylle', 'bord', 'neon'];
const NIVAA = [1, 2, 4, 6, 9]; // så mange gode besøk til hvert hjerte
