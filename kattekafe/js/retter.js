// Rettene: hva hun kan velge, og hvordan maten ser ut med akkurat de valgene.
const RETTER = {
  kakao: { navn: 'Kakao', dag: 1, steg: ['Kopp', 'Fyll', 'Pynt'], server: 'Server kakaoen',
    a: { rosa: 'Rosa kopp', blaa: 'Blå kopp', gul: 'Gul kopp' }, b: { kakao: 'Varm kakao', karamell: 'Varm karamell', mynte: 'Varm mynte' },
    p: ['krem', 'stro', 'mallow', 'baer', 'kanel', 'kjeks'] },
  melk: { navn: 'Milkshake', dag: 1, steg: ['Glass', 'Fyll', 'Pynt'], server: 'Server milkshaken',
    a: { hoyt: 'Høyt glass', krukke: 'Krukke', stett: 'Glass med stett' }, b: { jordbaer: 'Jordbærshake', blaabaer: 'Blåbærshake', banan: 'Bananshake' },
    p: ['krem', 'stro', 'baer', 'kjeks', 'mallow', 'sjoko'] },
  bolle: { navn: 'Bolle', dag: 1, steg: ['Form', 'Fyll', 'Pynt'], server: 'Server bollen',
    a: { snurr: 'Snurr', hjerte: 'Hjerte', pote: 'Pote' }, b: { kanel: 'Kanelfyll', sjokolade: 'Sjokoladefyll', bringebaer: 'Bringebærfyll' },
    p: ['glasur', 'perle', 'stro', 'sjoko', 'baer', 'krem'] },
  vaffel: { navn: 'Vaffel', dag: 2, steg: ['Form', 'Røre', 'Pynt'], server: 'Server vaffelen',
    a: { rund: 'Rund', hjerte: 'Hjerte', firkant: 'Firkant' }, b: { vanlig: 'Vanlig røre', sjokolade: 'Sjokoladerøre', jordbaer: 'Jordbærrøre' },
    p: ['sylte', 'brunost', 'krem', 'blaa', 'baer', 'sirup'] },
  kake: { navn: 'Kake', dag: 3, steg: ['Bunn', 'Krem', 'Pynt'], server: 'Server kaken',
    a: { vanilje: 'Vaniljebunn', sjokolade: 'Sjokoladebunn', bringebaer: 'Bringebærbunn' }, b: { hvit: 'Hvit krem', rosa: 'Rosa krem', blaa: 'Blå krem' },
    p: ['baer', 'blaa', 'stro', 'lys', 'sjoko', 'krem'] },
  fisk: { navn: 'Kjeks', dag: 4, steg: ['Form', 'Glasur', 'Pynt'], server: 'Server kjeksen',
    a: { fisk: 'Fisk', mus: 'Bjørn', stjerne: 'Stjerne' }, b: { rosa: 'Rosa glasur', blaa: 'Blå glasur', gul: 'Gul glasur' },
    p: ['striper', 'prikker', 'stro', 'hjerter', 'perle', 'sjoko'] },
};
const PYNT = { krem: 'Krem', stro: 'Strøssel', mallow: 'Marshmallow', baer: 'Jordbær', kanel: 'Kanelstang', kjeks: 'Fiskekjeks', glasur: 'Rosa glasur', perle: 'Perlesukker', sjoko: 'Sjokoladesaus', sylte: 'Syltetøy', brunost: 'Brunost', blaa: 'Blåbær', sirup: 'Sirup', lys: 'Kakelys', striper: 'Striper', prikker: 'Prikker', hjerter: 'Hjerter' };

const BAER = `<path d="M50 96C20 80 8 52 18 34C30 20 70 20 82 34C92 52 80 80 50 96Z" fill="#D62F5F"/><path d="M82 34C92 52 80 80 50 96C66 76 72 50 64 25C72 26 78 29 82 34Z" fill="#AE1B45"/><path d="M50 30C36 40 26 34 20 24C32 24 38 18 40 8C46 14 54 14 60 8C62 18 68 24 80 24C74 34 64 40 50 30Z" fill="#4E9A48"/><g fill="#FFD9A0"><ellipse cx="34" cy="50" rx="2.6" ry="4"/><ellipse cx="52" cy="48" rx="2.6" ry="4"/><ellipse cx="42" cy="66" rx="2.6" ry="4"/><ellipse cx="60" cy="66" rx="2.6" ry="4"/><ellipse cx="70" cy="48" rx="2.6" ry="4"/><ellipse cx="50" cy="82" rx="2.6" ry="4"/></g>`;
const BLAA = (x, y, r = 17) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#4B4FC4"/><path d="M${x + r * 0.5} ${y - r * 0.86}A${r} ${r} 0 0 1 ${x - r * 0.3} ${y + r * 0.95}A${r * 1.4} ${r * 1.4} 0 0 0 ${x + r * 0.5} ${y - r * 0.86}Z" fill="#373A9E"/><circle cx="${x - r * 0.1}" cy="${y - r * 0.3}" r="${r * 0.32}" fill="#2A2C80"/>`;
const KANEL = `<rect x="20" y="12" width="20" height="78" rx="9" fill="#A85B26" transform="rotate(-12 30 50)"/><rect x="42" y="8" width="20" height="82" rx="9" fill="#C67830"/><path d="M52 14V84" stroke="#8A4419" stroke-width="4"/><rect x="62" y="12" width="20" height="78" rx="9" fill="#A85B26" transform="rotate(12 72 50)"/><path d="M18 58C40 68 62 68 82 58" stroke="#D62F5F" stroke-width="8" fill="none"/>`;
const MALLOW = `<rect x="10" y="50" width="38" height="34" rx="10" fill="#FFF5F7" stroke="#DDA3B3" stroke-width="3"/><rect x="51" y="50" width="38" height="34" rx="10" fill="#FFB3C2" stroke="#DD7F97" stroke-width="3"/><rect x="30" y="17" width="40" height="34" rx="10" fill="#FFF5F7" stroke="#DDA3B3" stroke-width="3"/>`;
// bunnen av krema ligger i (0, 0)
const KREM = `<path d="M-106 -2C-118 -42 -72 -52 -62 -54C-68 -88 -28 -98 -22 -102C-22 -126 6 -136 18 -152C22 -126 46 -118 40 -94C72 -86 74 -62 66 -52C104 -46 116 -24 104 0C64 24 -66 24 -106 -2Z" fill="#fff" stroke="#E3C3D2" stroke-width="3"/><path d="M18 -152C22 -126 46 -118 40 -94C72 -86 74 -62 66 -52C104 -46 116 -24 104 0C86 12 50 17 14 18C62 0 70 -20 32 -34C64 -52 50 -70 14 -74C38 -90 26 -120 18 -152Z" fill="#F3D9E6"/><path d="M-72 -24C-40 -10 20 -12 50 -28M-46 -66C-24 -58 6 -60 22 -70" stroke="#F3D9E6" stroke-width="7" stroke-linecap="round" fill="none"/>`;
const FARGER = ['#D62F5F', '#FFC83A', '#4A72E0', '#8E5BD0', '#4E9A48', '#6B3420'];
const strossel = (pkt) => `<g stroke-width="8.5" stroke-linecap="round">${pkt.map(([x, y], i) => { const v = i * 2.4; return `<path d="M${x - 5.5 * Math.cos(v)} ${y - 5.5 * Math.sin(v)}L${x + 5.5 * Math.cos(v)} ${y + 5.5 * Math.sin(v)}" stroke="${FARGER[i % 6]}"/>`; }).join('')}</g>`;
const SPREDT = [[-62, -44], [-20, -70], [30, -62], [68, -30], [-80, 6], [-38, -14], [8, -28], [46, 6], [84, 22], [-58, 46], [-16, 28], [22, 48], [60, 56], [-30, 74], [6, 84]];
const flatPynt = {
  krem: () => g(0, 34, 0.62, KREM),
  stro: () => strossel(SPREDT),
  perle: () => SPREDT.map(([x, y], i) => `<rect x="${-y - 8}" y="${x * 0.9 - 7}" width="16" height="14" rx="4" fill="#fff" stroke="#D9CFE0" stroke-width="2" transform="rotate(${i * 37} ${-y} ${x * 0.9})"/>`).join(''),
  baer: () => g(-66, -62, 0.78, BAER) + g(4, -34, 0.66, BAER),
  blaa: () => BLAA(38, -46) + BLAA(66, -22) + BLAA(-52, 42) + BLAA(-24, 58) + BLAA(36, 52, 15),
  sylte: () => '<path d="M-62 0C-70 -44 -20 -34 -6 -54C24 -70 62 -36 52 -4C66 30 20 56 -8 44C-40 58 -66 34 -62 0Z" fill="#C2183F"/><path d="M-40 -12C-36 -24 -24 -24 -14 -30" stroke="#FF8FA6" stroke-width="9" stroke-linecap="round" fill="none"/>',
  brunost: () => '<g stroke="#8A4419" stroke-width="3"><rect x="-58" y="-44" width="78" height="66" rx="5" fill="#C67F3E" transform="rotate(-10 -20 -10)"/><rect x="-16" y="-20" width="78" height="66" rx="5" fill="#D8944F" transform="rotate(8 22 12)"/></g>',
  sirup: () => '<path d="M-96 -34C-50 -70 -40 10 0 -34C36 -72 50 16 96 -30M-84 38C-46 6 -30 70 6 34C40 2 54 68 86 34" stroke="#E08A12" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M-92 -38C-50 -72 -40 6 0 -38" stroke="#FFD27A" stroke-width="4" fill="none" stroke-linecap="round"/>',
  sjoko: () => '<path d="M-96 -50L-50 40L-18 -66L18 62L50 -60L92 38" stroke="#5B2A17" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  glasur: () => '<path d="M-92 -20C-90 -72 -40 -92 0 -92C44 -92 90 -70 92 -20C92 2 72 6 66 -10C60 -22 46 -16 46 6C46 40 18 40 18 10C18 -8 0 -10 -4 8C-8 60 -40 58 -40 16C-40 -8 -56 -12 -62 2C-70 16 -92 8 -92 -20Z" fill="#F78FB5"/><path d="M-66 -46C-54 -66 -34 -72 -14 -74" stroke="#FFD6E5" stroke-width="9" stroke-linecap="round" fill="none"/>',
  striper: () => '<path d="M-60 -90V90M-20 -96V96M20 -96V96M60 -90V90" stroke="#fff" stroke-width="13" stroke-linecap="round"/>',
  prikker: () => SPREDT.filter((_, i) => i % 2 === 0).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11" fill="#fff"/>`).join(''),
  hjerter: () => [[-52, -34, 0.46], [14, -52, 0.4], [-14, 18, 0.5], [44, 26, 0.42]].map(([x, y, s]) => g(x - 50 * s + 10, y - 40 * s, s, `<path d="${HJ}" fill="#D62F5F"/>`)).join(''),
};
// pynt oppå noe med en flat topp; r er halve bredden
const toppPynt = (x, y, s, har) => {
  const k = har('krem');
  return {
    kanel: g(x + 34 * s, y - 138 * s, 1.35 * s, `<g transform="rotate(18 50 50)">${KANEL}</g>`),
    kjeks: g(x - 124 * s, y - 118 * s, 1.15 * s, `<g transform="rotate(-24 50 50)">${M.fisk.replace(/<ellipse[^>]*>/, '')}</g>`),
    krem: g(x, y, s, KREM),
    mallow: g(x + (k ? 6 : -56) * s, y - (k ? 70 : 74) * s, 0.92 * s, MALLOW),
    sjoko: k ? g(x, y, s, '<path d="M-74 -34C-44 -18 -30 -50 -8 -36C14 -22 30 -52 62 -36M-34 -82C-18 -70 4 -92 30 -82" stroke="#5B2A17" stroke-width="12" stroke-linecap="round" fill="none"/>') : g(x, y, s, '<path d="M-92 0C-60 -16 -40 16 -6 0C26 -14 50 14 92 -2" stroke="#5B2A17" stroke-width="13" stroke-linecap="round" fill="none"/>'),
    stro: g(x, y, s, strossel(k ? [[-46, -32], [6, -84], [-20, -4], [30, -58], [44, -42], [-14, -48], [-72, -16], [26, -10], [70, -20], [-2, -112]] : [[-80, 0], [-46, 8], [-14, -8], [20, 8], [52, -6], [84, 2]])),
    baer: g(x + (k ? -28 : 2) * s, y - (k ? 196 : 80) * s, 0.86 * s, BAER),
    blaa: g(x, y, s, k ? BLAA(-46, -62) + BLAA(-70, -34) + BLAA(-38, -30) : BLAA(-60, -14) + BLAA(-28, -16) + BLAA(-44, -40)),
    lys: g(x + 8 * s, y - (k ? 130 : 4) * s, s, '<rect x="-8" y="-86" width="16" height="88" rx="4" fill="#fff"/><path d="M-8 -66L8 -78M-8 -44L8 -56M-8 -22L8 -34M-8 0L8 -12" stroke="#F0689B" stroke-width="6"/><path d="M0 -92C-16 -108 -4 -122 0 -136C6 -122 16 -108 0 -92Z" fill="#FFC83A"/><path d="M0 -94C-7 -102 -2 -110 0 -116C3 -110 7 -102 0 -94Z" fill="#F08A3C"/>'),
  };
};
const REKKE = ['kanel', 'kjeks', 'lys', 'glasur', 'striper', 'prikker', 'krem', 'sylte', 'brunost', 'sirup', 'sjoko', 'mallow', 'stro', 'perle', 'hjerter', 'blaa', 'baer'];
const underlag = '<ellipse cx="200" cy="394" rx="176" ry="24" fill="#A9BDF0"/><ellipse cx="200" cy="387" rx="168" ry="21" fill="#DCE5FC"/>';

const KOPP = { rosa: ['#F0689B', '#CF4A80', '#FBB4CF', '#F78FB5'], blaa: ['#4A72E0', '#2F56C8', '#A9C0FA', '#6E92F2'], gul: ['#FFC83A', '#E09E12', '#FFEBB0', '#FFD866'] };
const VARM = { kakao: '#6B3420', karamell: '#C77B34', mynte: '#8CD0A8' };
const SHAKE = { jordbaer: ['#FF9DB5', '#EE7596'], blaabaer: ['#9D90EE', '#7C6CD8'], banan: ['#FFE08A', '#F2C452'] };
const GLASS = { hoyt: ['M118 118H282L262 384H138Z', 96], krukke: ['M106 150C106 134 114 130 124 126V108H276V126C286 130 294 134 294 150V360C294 378 284 386 268 386H132C116 386 106 378 106 360Z', 92], stett: ['M100 118H300C304 214 262 276 214 286V354C214 364 262 366 262 386H138C138 366 186 364 186 354V286C138 276 96 214 100 118Z', 108] };
const POTE = '<path d="M200 214C262 214 306 280 292 328C278 366 238 344 200 344C162 344 122 366 108 328C94 280 138 214 200 214Z"/><ellipse cx="88" cy="214" rx="36" ry="46" transform="rotate(-18 88 214)"/><ellipse cx="158" cy="146" rx="38" ry="50"/><ellipse cx="242" cy="146" rx="38" ry="50"/><ellipse cx="312" cy="214" rx="36" ry="46" transform="rotate(18 312 214)"/>';
const HJERTE = '<path d="M200 372C70 290 40 210 72 154C104 100 176 112 200 170C224 112 296 100 328 154C360 210 330 290 200 372Z"/>';
const FORM = {
  snurr: '<circle cx="200" cy="236" r="136"/>', hjerte: HJERTE, pote: POTE,
  firkant: '<rect x="74" y="108" width="252" height="252" rx="34"/>',
  fisk: '<path d="M48 240C84 150 190 144 256 218L336 150C354 182 348 214 330 240C348 266 354 298 336 330L256 262C190 336 84 330 48 240Z"/>',
  mus: '<circle cx="106" cy="142" r="54"/><circle cx="294" cy="142" r="54"/><path d="M200 128C290 128 334 200 322 264C308 332 246 372 200 372C154 372 92 332 78 264C66 200 110 128 200 128Z"/>',
  stjerne: '<path d="M200 94L241 180L336 192L266 258L284 352L200 306L116 352L134 258L64 192L159 180Z" stroke-linejoin="round"/>',
};
const DEIG = { kanel: '#8A4419', sjokolade: '#4F2413', bringebaer: '#C2255C' };
const ROERE = { vanlig: ['#EDAE55', '#BF7625'], sjokolade: ['#8A5236', '#5B2F1B'], jordbaer: ['#F59BB0', '#CF5F80'] };
const BUNN = { vanilje: ['#FFE3B0', '#EBC27C'], sjokolade: ['#7A432B', '#5B2F1B'], bringebaer: ['#F59BB5', '#DB6F92'] };
const KREMF = { hvit: ['#FFFFFF', '#E6DCEE'], rosa: ['#FFC2D6', '#EE93B3'], blaa: ['#B9CCFB', '#8FA9EE'] };
const GLASURF = { rosa: '#FF9DBB', blaa: '#8FB2FA', gul: '#FFD866' };

// v = {a, b, p: []}. Det som ikke er valgt ennå, vises tomt. ny = det siste som ble lagt på.
function lag(r, v, ny) {
  const p = v.p || [], har = (x) => p.includes(x), sist = (navn, inn) => `<g${ny === navn ? ' class="ny"' : ''}>${inn}</g>`;
  const legg = (kart) => REKKE.filter((x) => har(x) && kart[x]).map((x) => sist(x, typeof kart[x] === 'function' ? kart[x]() : kart[x])).join('');
  let o = underlag;
  if (r === 'kakao') {
    const [c, s, l, k] = KOPP[v.a || 'rosa'], t = toppPynt(200, 172, 1, har), bak = ['kanel', 'kjeks'];
    if (!v.a) return o + '<path d="M56 170H344C344 300 306 382 250 382H150C94 382 56 300 56 170Z" fill="none" stroke="#B4B3F6" stroke-width="6" stroke-dasharray="16 14"/>';
    o += `<path d="M318 214C420 190 420 332 296 326" fill="none" stroke="${s}" stroke-width="30"/><ellipse cx="200" cy="170" rx="144" ry="32" fill="${k}"/><ellipse cx="200" cy="173" rx="130" ry="25" fill="${s}"/>`;
    if (v.b) o += sist('b', `<ellipse cx="200" cy="173" rx="130" ry="25" fill="${VARM[v.b]}"/>`);
    o += bak.filter(har).map((x) => sist(x, t[x])).join('');
    const kropp = `<path d="M56 170C64 212 336 212 344 170C344 300 306 382 250 382H150C94 382 56 300 56 170Z" fill="${c}"/><path d="M344 170C342 186 316 194 285 199C288 268 266 340 214 382H250C306 382 344 300 344 170Z" fill="${s}"/><path d="M92 226C96 262 108 300 126 326" stroke="${l}" stroke-width="13" stroke-linecap="round" fill="none"/>`;
    const mrk = `<g fill="${v.a === 'gul' ? '#F0689B' : '#FFC83A'}" transform="translate(162 232) scale(.76)"><path d="M50 48C66 48 78 66 74 78C70 88 60 82 50 82C40 82 30 88 26 78C22 66 34 48 50 48Z"/><ellipse cx="20" cy="46" rx="9" ry="12"/><ellipse cx="39" cy="28" rx="9.5" ry="13"/><ellipse cx="61" cy="28" rx="9.5" ry="13"/><ellipse cx="80" cy="46" rx="9" ry="12"/></g>`;
    if (v.b) o += `<path d="M70 173C76 206 324 206 330 173A130 25 0 0 1 70 173Z" fill="${VARM[v.b]}"/>`;
    o += kropp + mrk;
    return o + REKKE.filter((x) => har(x) && !bak.includes(x)).map((x) => sist(x, t[x])).join('');
  }
  if (r === 'melk') {
    if (!v.a) return o + '<path d="M118 118H282L262 384H138Z" fill="none" stroke="#B4B3F6" stroke-width="6" stroke-dasharray="16 14"/>';
    const [d, b] = GLASS[v.a], i = id(), t = toppPynt(200, 126, 0.82, har), bak = ['kjeks'];
    o += `<path d="M268 130L306 -14" stroke="#4B35A6" stroke-width="15" stroke-linecap="round"/>` + bak.filter(har).map((x) => sist(x, t[x])).join('');
    o += `<clipPath id="${i}"><path d="${d}"/></clipPath><path d="${d}" fill="#EEF1FF"/>`;
    if (v.b) o += `<g clip-path="url(#${i})">${sist('b', `<rect x="80" y="132" width="240" height="${v.a === 'stett' ? 156 : 240}" fill="${SHAKE[v.b][0]}"/><path d="M${200 + b * 0.45} 132H320V400H${200 + b * 0.1}C${200 + b * 0.5} 300 ${200 + b * 0.6} 210 ${200 + b * 0.45} 132Z" fill="${SHAKE[v.b][1]}"${v.a === 'stett' ? ' opacity=".7"' : ''}/>`)}</g>`;
    o += `<path d="${d}" fill="none" stroke="#C3C9EE" stroke-width="6" stroke-linejoin="round"/><path d="M${200 - b * 0.62} 160L${200 - b * 0.5} ${v.a === 'stett' ? 226 : 330}" stroke="#fff" stroke-opacity=".75" stroke-width="13" stroke-linecap="round"/>`;
    return o + REKKE.filter((x) => har(x) && !bak.includes(x)).map((x) => sist(x, t[x])).join('');
  }
  if (r === 'kake') {
    if (!v.a) return o + '<path d="M56 206H344V384H56Z" fill="none" stroke="#B4B3F6" stroke-width="6" stroke-dasharray="16 14"/>';
    const [c, s] = BUNN[v.a], [k, ks] = v.b ? KREMF[v.b] : [c, s];
    o += `<path d="M50 214C50 200 60 194 76 194H324C340 194 350 200 350 214V384H50Z" fill="${c}"/><path d="M286 194H324C340 194 350 200 350 214V384H286Z" fill="${s}"/>`;
    if (v.b) o += sist('b', `<path d="M50 282H350V306H50Z" fill="${k}"/><path d="M286 282H350V306H286Z" fill="${ks}"/><path d="M42 200C42 160 90 146 200 146C310 146 358 160 358 200V232C346 256 322 252 318 228C306 262 272 262 262 228C250 256 216 258 206 228C194 262 160 262 150 228C138 254 106 256 98 228C90 254 54 256 42 232Z" fill="${k}" stroke="${ks}" stroke-width="4"/><ellipse cx="200" cy="176" rx="140" ry="22" fill="${ks}" opacity=".45"/>`);
    return o + legg(toppPynt(200, 178, 0.8, har));
  }
  // resten ligger rett mot oss
  const form = r === 'vaffel' && v.a === 'rund' ? FORM.snurr : FORM[v.a];
  o = `<ellipse cx="200" cy="396" rx="186" ry="18" fill="#2E1F75" opacity=".1"/><circle cx="200" cy="230" r="184" fill="#A9BDF0"/><circle cx="200" cy="226" r="182" fill="#DCE5FC"/><circle cx="200" cy="226" r="152" fill="#EEF2FF"/>`;
  if (!v.a) return o;
  const i = id(); let base, linje;
  if (r === 'bolle') [base, linje] = ['#E39A4E', '#B96B27']; else if (r === 'vaffel') [base, linje] = ROERE[v.b] || ['#FBE3B8', '#E3BE82']; else [base, linje] = ['#E9A85C', '#BF7625'];
  o += `<g fill="${linje}" transform="translate(0 9)">${form}</g><g fill="${base}">${form}</g><clipPath id="${i}">${form}</clipPath>`;
  let inn = '';
  if (r === 'bolle') {
    inn = `<path d="M260 90C360 160 350 320 220 380H400V90Z" fill="#C67830" opacity=".5"/>`;
    if (v.b) inn += sist('b', v.a === 'snurr' ? `<path d="M298 236C298 150 214 126 154 158C94 194 104 292 190 296C258 296 268 214 208 206C178 204 164 232 184 250" fill="none" stroke="${DEIG[v.b]}" stroke-width="24" stroke-linecap="round"/>`
      : v.a === 'hjerte' ? `<g fill="none" stroke="${DEIG[v.b]}" stroke-width="22" stroke-linejoin="round"><g transform="translate(50 62) scale(.75)" stroke-width="29">${form}</g><g transform="translate(112 138) scale(.44)" stroke-width="48">${form}</g></g>`
        : `<g fill="${DEIG[v.b]}"><g transform="translate(60 98) scale(.7)"><path d="M200 214C262 214 306 280 292 328C278 366 238 344 200 344C162 344 122 366 108 328C94 280 138 214 200 214Z"/></g><ellipse cx="88" cy="214" rx="19" ry="27" transform="rotate(-18 88 214)"/><ellipse cx="158" cy="146" rx="20" ry="30"/><ellipse cx="242" cy="146" rx="20" ry="30"/><ellipse cx="312" cy="214" rx="19" ry="27" transform="rotate(18 312 214)"/></g>`);
  } else if (r === 'vaffel') {
    inn = `<path d="${[...Array(13)].map((_, n) => `M${20 + n * 32} 60V400M20 ${76 + n * 32}H400`).join('')}" stroke="${linje}" stroke-width="7" opacity=".75"/>`;
    if (v.a === 'rund') inn += `<g stroke="${linje}" stroke-width="12">${[0, 72, 144, 216, 288].map((d) => `<path d="M200 236V90" transform="rotate(${d} 200 236)"/>`).join('')}</g>`;
    if (v.b) inn = sist('b', inn);
  } else {
    if (v.b) inn += sist('b', `<g fill="${GLASURF[v.b]}" transform="translate(${v.a === 'fisk' ? 22 : 24} ${v.a === 'mus' ? 26 : 30}) scale(.88)">${form}</g>`);
  }
  o += `<g clip-path="url(#${i})">${inn}</g>`;
  const fri = ['krem', 'baer', 'brunost'], c = [r === 'fisk' && v.a === 'fisk' ? 164 : 200, r === 'bolle' && v.a === 'pote' ? 270 : 238];
  const sk = r === 'fisk' ? 0.86 : 1;
  o += REKKE.filter((x) => har(x) && !fri.includes(x)).map((x) => `<g clip-path="url(#${i})">${sist(x, g(c[0], c[1], sk, flatPynt[x]()))}</g>`).join('');
  o += REKKE.filter((x) => har(x) && fri.includes(x)).map((x) => sist(x, g(c[0], c[1], 1, flatPynt[x]()))).join('');
  if (r === 'fisk') {
    if (v.a === 'fisk') o += `<circle cx="104" cy="222" r="11" fill="${INK}"/>`;
    if (v.a === 'mus') o += `<circle cx="154" cy="226" r="13" fill="${INK}"/><circle cx="246" cy="226" r="13" fill="${INK}"/><ellipse cx="200" cy="278" rx="17" ry="13" fill="#D62F5F"/><path d="M200 292V310M200 310C190 326 172 322 168 312M200 310C210 326 228 322 232 312" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  }
  return o;
}
const rett = (r, v, w, ny) => `<svg aria-hidden="true" viewBox="-6 -44 412 470" style="width:${w}" class="rett">${lag(r, v, ny)}</svg>`;

const IK = {
  krem: '<path d="M34 96L22 42H78L66 96Z" fill="#fff" stroke="#D3CBF2" stroke-width="2"/><path d="M54 96L60 42H78L66 96Z" fill="#F3D9E6"/><path d="M20 30H80V46H20Z" fill="#D62F5F"/><path d="M40 30C38 14 48 12 50 2C54 12 62 14 60 30Z" fill="#fff" stroke="#E3C3D2" stroke-width="3"/><circle cx="48" cy="70" r="10" fill="#FFC83A"/>',
  stro: '<path d="M26 34H74L80 90C80 98 20 98 20 90Z" fill="#CFE0FF"/><path d="M24 58H76L80 90C80 98 20 98 20 90Z" fill="#fff"/><path d="M26 34V20C26 6 74 6 74 20V34Z" fill="#4A72E0"/><g fill="#fff"><circle cx="40" cy="20" r="3"/><circle cx="50" cy="17" r="3"/><circle cx="60" cy="20" r="3"/></g><g stroke-width="5" stroke-linecap="round"><path d="M32 70L38 66M60 84L66 86" stroke="#D62F5F"/><path d="M48 72L54 76M30 86L36 88" stroke="#F2AE12"/><path d="M64 68L70 72M46 88L50 84" stroke="#2F56C8"/></g>',
  mallow: MALLOW, baer: BAER, kanel: KANEL, kjeks: M.fisk.replace(/<ellipse[^>]*>/, ''),
  glasur: '<path d="M14 40C14 20 32 12 50 12C68 12 86 20 86 40V60C86 72 72 72 72 60C72 50 60 50 60 62V82C60 96 44 96 44 82V64C44 54 32 54 32 66C32 78 14 78 14 66Z" fill="#F78FB5"/><path d="M28 34C32 26 40 24 48 24" stroke="#FFD6E5" stroke-width="6" stroke-linecap="round" fill="none"/>',
  perle: '<path d="M16 46H84L74 90H26Z" fill="#8E7BE8"/><path d="M60 46H84L74 90H54Z" fill="#7562CF"/><g fill="#fff" stroke="#D3CBF2" stroke-width="2"><rect x="24" y="32" width="16" height="15" rx="4"/><rect x="42" y="34" width="16" height="15" rx="4"/><rect x="60" y="31" width="16" height="15" rx="4"/><rect x="34" y="18" width="16" height="15" rx="4"/><rect x="52" y="18" width="16" height="15" rx="4"/></g>',
  sjoko: '<path d="M34 34H66L72 88C72 96 28 96 28 88Z" fill="#7A432B"/><path d="M54 34H66L72 88C72 94 60 94 50 94C60 76 60 54 54 34Z" fill="#5B2A17"/><path d="M32 24H68V38H32Z" fill="#F0689B"/><path d="M44 24L48 4H52L56 24Z" fill="#CF4A80"/><rect x="34" y="54" width="30" height="20" rx="4" fill="#fff"/>',
  sylte: '<path d="M20 36C20 30 80 30 80 36V84C80 94 20 94 20 84Z" fill="#D62F5F"/><path d="M62 32C74 32 80 33 80 36V84C80 90 70 92 58 92C66 72 66 52 62 32Z" fill="#AE1B45"/><rect x="16" y="16" width="68" height="18" rx="6" fill="#FFC83A"/><rect x="28" y="50" width="36" height="24" rx="4" fill="#fff"/>',
  brunost: '<path d="M10 50L70 30L92 42V74L32 92L10 80Z" fill="#B86E34"/><path d="M10 50L70 30L92 42L32 62Z" fill="#DDA061"/><path d="M32 62L92 42V74L32 92Z" fill="#C67F3E"/>',
  blaa: BLAA(34, 62, 22) + BLAA(68, 60, 22) + BLAA(51, 32, 22),
  sirup: '<path d="M30 40C22 50 20 60 20 72C20 90 80 90 80 72C80 60 78 50 70 40V22H30Z" fill="#E08A12"/><path d="M60 22H70V40C78 50 80 60 80 72C80 82 66 86 52 86C66 66 66 42 60 22Z" fill="#B86A06"/><rect x="28" y="10" width="44" height="14" rx="5" fill="#4B35A6"/><path d="M34 58V70" stroke="#FFD27A" stroke-width="6" stroke-linecap="round"/>',
  lys: '<rect x="42" y="36" width="16" height="60" rx="4" fill="#fff" stroke="#D3CBF2" stroke-width="2"/><path d="M42 54L58 42M42 74L58 62M42 92L58 82" stroke="#F0689B" stroke-width="6"/><path d="M50 32C36 20 46 10 50 0C56 10 64 20 50 32Z" fill="#FFC83A"/>',
  striper: '<circle cx="50" cy="50" r="42" fill="#FF9DBB"/><path d="M30 18V82M50 10V90M70 18V82" stroke="#fff" stroke-width="9" stroke-linecap="round"/>',
  prikker: '<circle cx="50" cy="50" r="42" fill="#FF9DBB"/><g fill="#fff"><circle cx="34" cy="34" r="8"/><circle cx="64" cy="32" r="8"/><circle cx="50" cy="54" r="8"/><circle cx="28" cy="62" r="8"/><circle cx="70" cy="66" r="8"/></g>',
  hjerter: g(4, 10, 0.5, `<path d="${HJ}" fill="#D62F5F"/>`) + g(48, 4, 0.44, `<path d="${HJ}" fill="#F0689B"/>`) + g(32, 48, 0.48, `<path d="${HJ}" fill="#D62F5F"/>`),
};
