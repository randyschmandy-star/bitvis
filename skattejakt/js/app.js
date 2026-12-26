// Skjermene og spillets gang. Alt lagres på enheten, ingenting sendes noe sted.
const $ = (s) => document.querySelector(s), app = $('#app');
const IK = { pil: 'M5 12h14M13 6l6 6-6 6', tilbake: 'M19 12H5M11 6l-6 6 6 6', lyd: 'M4 9.5v5h3.5L12 18.5V5.5L7.5 9.5zM15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11', stille: 'M4 9.5v5h3.5L12 18.5V5.5L7.5 9.5zM16 9.5l5 5M21 9.5l-5 5', hint: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.1 1 1.900h5c0-.8.4-1.4 1-1.900A6 6 0 0 0 12 3z', laas: 'M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3', kiste: 'M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v9H4zM4 12h16M12 11v4', visk: 'M9 5h11v14H9l-6-7zM12.5 9.5l5 5M17.5 9.5l-5 5' };
const ik = (n, s = 26) => `<svg class="ik" width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true"><path d="${IK[n]}"/></svg>`;
const STJ = 'M12 2.6l2.9 6 6.6.900-4.8 4.6 1.2 6.500L12 17.500l-5.9 3.1 1.2-6.500L2.5 9.500l6.6-.900z';
const stjerne = (s, paa = true) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true" style="flex:none"><path d="${STJ}" fill="${paa ? '#FFCB3D' : '#0A2358'}" stroke="${paa ? '#FFCB3D' : '#7DB2F5'}" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
const knapp = (t, gjor, { i = '', foran = '', k = '', av = false } = {}) => `<button class="knapp ${k}" data-gjor="${gjor}"${av ? ' disabled' : ''}${k.includes('kunik') ? ` aria-label="${t}"` : ''}>${foran && ik(foran, 24)}<span>${t}</span>${i && ik(i, 24)}</button>`;
const rund = (i, navn, gjor, k = '') => `<button class="rund ${k}" data-gjor="${gjor}" aria-label="${navn}">${ik(i)}</button>`;
const flis = (b, attr = '', k = '') => `<button class="flis ${k}" ${attr}>${b}</button>`;
const visflis = (b) => `<span class="flis">${b}</span>`;
const hull = (k = '', attr = '') => `<span class="hull ${k}" ${attr}></span>`;
const samlet = (o, n, k = 'samlet') => `<div class="${k}" role="img" aria-label="${n} av ${o.bokstaver.length} bokstaver samlet: ${o.bokstaver.slice(0, n).split('').join(' ')}">${[...o.bokstaver].map((b, i) => i < n ? visflis(b) : hull()).join('')}</div>`;
const stokk = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const rolig = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const staaende = () => innerHeight > innerWidth;

// ---- lagring
const NOKKEL = 'skattejakt', NY = () => ({ v: 1, stj: {}, her: 'fyr', seil: 'rod', skrog: 'tre', flagg: 'vimpel', mann: 'ingen', trinn: 1, sett: {}, paa: {}, lyd: true });
let G = NY();
try { G = { ...G, ...JSON.parse(localStorage.getItem(NOKKEL) ?? '{}') }; } catch { /* starter på nytt */ }
if (!OYER.some((o) => o.id === G.her)) G.her = 'fyr';
const lagre = () => { try { localStorage.setItem(NOKKEL, JSON.stringify(G)); } catch { /* spillet virker uten lagring */ } };
Lyd.sett(G.lyd);
const oy = (id) => OYER.find((o) => o.id === id);
const apen = (i) => i === 0 || OYER[i - 1].id in G.stj;
const sum = () => Object.values(G.stj).reduce((a, b) => a + b, 0);
// Verdenene: seks øyer i hver, og båten har ett trinn for hver verden som er ferdig, pluss det første.
const verden = (v) => OYER.slice(v * 6, v * 6 + 6), ferdigVerden = (v) => verden(v).every((o) => o.id in G.stj);
const trinn = () => 1 + VERDENER.filter((_, v) => ferdigVerden(v)).length;
const gratis = (r) => Math.max(0, trinn() - 1 - (r.gratis ?? 0)); // hint fra båten som ikke er brukt på denne øya
const TALL = ['ingen', 'én', 'to', 'tre', 'fire', 'fem', 'seks'];
const stor = (t) => t[0].toUpperCase() + t.slice(1);
const visVerden = (v) => { document.documentElement.dataset.v = v + 1; };
const poeng = () => `<div class="pille" role="img" aria-label="${sum()} stjerner">${stjerne(24)}<span>${sum()}</span></div>`;

// ---- en runde på en øy: bilder å skrive og ord med hull etter verdenens rekke, helst noen hun ikke har hatt før
function runde(o) {
  const r = G.paa[o.id];
  if (r?.liste?.length === o.rekke.length && r.liste.every((id, i) => id[0] === o.rekke[i] && finn(o, id))) return r;
  const velg = (type, antall) => stokk(antall.map((_, i) => type + i)).sort((a, b) => (G.sett[o.id + a] ?? 0) - (G.sett[o.id + b] ?? 0));
  const k = { B: velg('B', o.bilder), S: velg('S', o.staving) };
  return G.paa[o.id] = { nr: 0, hint: 0, feil: 0, ...r, liste: [...o.rekke].map((t) => k[t].shift()) };
}
const finn = (o, id) => (id[0] === 'B' ? o.bilder : o.staving)[id.slice(1)];

let S = { skjerm: 'kart' }; // det som vises nå
let O = null; // bokstavoppgaven som løses nå: { fasit, brett: [bokstav], svar: [plass i brettet eller null], fast: antall låst }
const forsteTomme = () => O.svar.indexOf(null);

// ---- bakgrunner
function strand(hz, sj, foran = '', v = OYER.findIndex((o) => o.id === G.her) / 6 | 0) {
  const F = VERDENER[v], tre = T[F.tre], rom = v === 4, ts = rom ? 1.5 : F.tre === 'gran' ? 1.4 : 1, grad = (id, [a, b]) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  visVerden(v);
  const W = innerWidth, H = innerHeight, h = H * hz, s = H * sj, k = Math.max(.6, Math.min(W, H) / 820);
  const linje = (d) => `M0 ${s + d}C${W * .2} ${s + d - 44 * k} ${W * .36} ${s + d + 32 * k} ${W * .55} ${s + d + 4}S${W * .86} ${s + d - 34 * k} ${W} ${s + d + 6}V${H}H0Z`;
  return `<svg class="bak" viewBox="0 0 ${W} ${H}" aria-hidden="true"><defs>${grad('him', F.him)}${grad('sjo', F.sjo)}${grad('sand', F.sand)}</defs>
<rect width="${W}" height="${h + 4}" fill="url(#him)"/>${foran === 'straaler' ? straaler(W * (staaende() ? .5 : .32), h, W + H) : ''}${rom ? stjernehimmel(W, h) : sett(T.sky, W * .84, h * .4, k) + sett(T.sky, W * .16, h * .52, k * .75)}
<path d="M0 ${h + 2}Q${W * .16} ${h - 52 * k} ${W * .4} ${h + 2}ZM${W * .66} ${h + 2}Q${W * .86} ${h - 58 * k} ${W} ${h - 20 * k}V${h + 2}Z" fill="${F.aas}"/><rect y="${h}" width="${W}" height="${H - h}" fill="url(#sjo)"/>
${bolger([[.1, .3], [.36, .55], [.62, .3], [.8, .6]].map(([x, y]) => [W * x, h + (s - h) * y]))}<path d="${linje(-24 * k)}" fill="${F.skum}"/><path d="${linje(-8 * k)}" fill="#fff" opacity=".8"/><path d="${linje(0)}" fill="url(#sand)"/>
${sett(tre, W * .06, s + 60 * k, 1.9 * k * ts)}${sett(tre, W * .95, s + 34 * k, 1.5 * k * ts, -1)}${v === 2 || rom ? '' : sett(T.stjernefisk, W * .4, H - 40 * k, k)}${sett(T.stein, W * .93, H - 60 * k, k)}</svg>`;
}
const bolger = (p) => `<g fill="none" stroke="#7DB2F5" stroke-width="4" stroke-linecap="round" opacity=".55">${p.map(([x, y]) => `<path d="M${x} ${y}q9-10 18 0t18 0"/>`).join('')}</g>`;
const stjernehimmel = (W, H) => `<g fill="#fff">${Array.from({ length: 46 }, (_, i) => `<circle cx="${(i * i * 37.7 + i * 197.3 + 31) % W}" cy="${(i * i * 23.9 + i * 89.7 + 13) % H}" r="${1.2 + (i % 4) * .7}" opacity="${.45 + (i % 5) * .12}"/>`).join('')}</g>`;
const straaler = (x, y, r) => `<path fill="#fff" opacity=".14" d="${Array.from({ length: 14 }, (_, i) => { const a = Math.PI * i / 7, b = a + Math.PI / 14; return `M${x} ${y}L${x + r * Math.cos(a)} ${y + r * Math.sin(a)}L${x + r * Math.cos(b)} ${y + r * Math.sin(b)}Z`; }).join('')}"/>`;
const figur = (t, vb, navn, k = '', pos = 'xMidYMax') => `<div class="figur ${k}"><svg viewBox="${vb}" preserveAspectRatio="${pos} meet" role="img" aria-label="${navn}">${t}</svg></div>`;
const lunde = () => figur(T.lunde, '-162 -190 324 432', 'Lundefuglen med gul sydvest', 'lunde');

// ---- kartet
const KART = {
  bred: { vb: '0 95 1180 560', s: 1.02, pos: [[165, 520], [345, 275], [590, 480], [760, 235], [955, 500], [1035, 250]], baat: [[128, 14], [-128, 22], [-132, 22], [-132, 30], [-132, 20], [-126, 40]], buk: [-60, 40, -50, 50, 70] },
  hoy: { vb: '0 34 390 700', s: .74, pos: [[98, 640], [288, 555], [106, 440], [286, 335], [102, 232], [286, 128]], baat: [[108, 10], [-112, 20], [112, 18], [-112, 16], [112, 16], [-112, 20]], buk: [30, -30, 30, -30, 30] },
};
// Annenhver verden er speilvendt, så kartene ikke blir like.
for (const k of Object.values(KART)) {
  const hoy = k === KART.hoy, [vx, vy, vw, vh] = k.vb.split(' ').map(Number), mx = 2 * vx + vw, my = 2 * vy + vh - 20;
  k.speil = { ...k, pos: k.pos.map(([x, y]) => hoy ? [mx - x, y] : [x, my - y + 25]), baat: k.baat.map(([x, y]) => hoy ? [-x, y] : [x, y]), buk: k.buk.map((b) => -b) };
}
const herNr = () => OYER.findIndex((o) => o.id === G.her), herV = () => OYER[herNr()].v;
const kartet = () => { const k = staaende() ? KART.hoy : KART.bred; return herV() % 2 ? k.speil : k; };
const baatplass = (i) => { const k = kartet(); return [k.pos[i][0] + k.baat[i][0], k.pos[i][1] + k.baat[i][1]]; };
const baatmaal = () => (staaende() ? .55 : .8) * [1, .9, .82, .78, .72, .7][trinn() - 1];
const vei = (i) => { const { pos, buk } = kartet(), [a, b] = [pos[i], pos[i + 1]]; return { a, m: [(a[0] + b[0]) / 2 + buk[i], (a[1] + b[1]) / 2 + (staaende() ? 0 : buk[i] / 2)], b }; };
const verdensvalg = (v) => `<nav class="verdener" aria-label="Verdener">${VERDENER.map((w, i) => { const aapen = apen(i * 6); return `<button data-gjor="verden:${i}" class="${i === v ? 'naa' : aapen ? '' : 'laast'}" aria-label="Verden ${i + 1}, ${w.navn}${i === v ? ', du er her' : aapen ? '' : ', låst'}">${aapen ? i + 1 : ik('laas', 22)}</button>`; }).join('')}</nav>`;
// fra: øya båten seiler fra, som nummer på kartet (0 til 5)
function kart(fra) {
  if (trinn() > (G.trinn ?? 1)) return utvikling();
  Lyd.stopp(); S = { skjerm: 'kart' };
  const k = kartet(), hoy = staaende(), z = hoy ? .86 : 1, v = herV(), her = herNr() % 6, oyer = verden(v), o = oyer[her], rom = v === 4, [, , vw, vh] = k.vb.split(' ').map(Number);
  visVerden(v);
  let t = rom ? `<g transform="translate(0 ${k.vb.split(' ')[1]})">${stjernehimmel(vw, vh)}</g>` : bolger(hoy ? [[30, 330], [200, 180], [330, 440], [30, 540], [210, 655], [180, 70]] : [[60, 300], [230, 160], [480, 170], [420, 590], [720, 590], [560, 300], [880, 360], [1100, 610], [900, 130], [60, 640]]);
  if (v === 2) t += (hoy ? [[200, 500], [40, 330], [350, 230], [200, 80]] : [[300, 150], [500, 360], [880, 400], [420, 610], [1120, 400]]).map(([x, y], i) => `<path transform="translate(${x} ${y}) scale(${(i % 2 ? .8 : 1.1) * z})" d="M-34 4L-20-10L8-14L30-4L36 8L10 16L-22 14Z" fill="#fff" opacity=".9"/><path transform="translate(${x} ${y}) scale(${(i % 2 ? .8 : 1.1) * z})" d="M-34 4L-22 14L10 16L36 8V14L10 23L-22 21L-34 10Z" fill="#A9CDF2"/>`).join('');
  for (let i = 0; i < 5; i++) { const w = vei(i); t += `<path d="M${w.a}Q${w.m} ${w.b}" fill="none" stroke="${apen(v * 6 + i + 1) ? '#fff' : '#7DB2F5'}" stroke-width="${7 * z}" stroke-linecap="round" stroke-dasharray="2 ${19 * z}"/>`; }
  oyer.forEach((q, i) => {
    const nr = v * 6 + i, [x, y] = k.pos[i], aapen = apen(nr), st = G.stj[q.id], valgt = i === her, b = q.navn.length * 11 + (aapen ? 34 : 64);
    t += `<g class="oy" data-gjor="oy:${nr}" tabindex="0" role="button" aria-label="${q.navn}${aapen ? st ? `, ${st} av 3 stjerner` : '' : ', låst'}">${sett(T['oy_' + q.id], x, y, k.s)}`;
    if (!aapen && !apen(nr - 1)) t += sett(T.sky, x - 44 * k.s, y - 24 * k.s, .8 * k.s) + sett(T.sky, x + 58 * k.s, y + 10 * k.s, .62 * k.s);
    t += `<g transform="translate(${x} ${y + 67 * k.s}) scale(${z})"><rect class="navn" x="${-b / 2}" y="-19" width="${b}" height="38" rx="14" fill="${valgt ? '#FF7F4D' : aapen ? '#EAF2FD' : '#0A2358'}"/>${aapen ? '' : `<path transform="translate(${-b / 2 + 13} -11) scale(.92)" d="${IK.laas}" fill="none" stroke="#DCE9FC" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>`}<text x="${aapen ? 0 : 13}" y="7" text-anchor="middle" font-size="21" font-weight="700" fill="${aapen ? '#0A1F4D' : '#DCE9FC'}">${q.navn}</text>
${st ? [0, 1, 2].map((n) => `<path transform="translate(${(n - 1.5) * 25} 22)" d="${STJ}" fill="${n < st ? '#FFCB3D' : '#0A2358'}" stroke="${n < st ? '#FFCB3D' : '#7DB2F5'}" stroke-width="1.4" stroke-linejoin="round"/>`).join('') : ''}</g></g>`;
  });
  const [bx, by] = baatplass(her);
  t += `<g id="baat" style="pointer-events:none">${sett(baat(G, trinn()), bx, by, baatmaal(), k.baat[her][0] > 0 ? -1 : 1)}</g>`;
  const r = G.paa[o.id], n = r?.nr ?? 0, tot = o.rekke.length, ferdig = o.id in G.stj, alle = OYER.every((q) => q.id in G.stj), igjen = tot - n;
  const tekst = n === tot ? 'Du har alle bokstavene. Åpne kista!' : n ? `${stor(TALL[igjen])} ${igjen === 1 ? 'bokstav' : 'bokstaver'} til, så kan du åpne kista` : ferdig ? (alle ? 'Alle skattene er dine! Spill gjerne en øy til' : 'Skatten er funnet. Du kan spille øya igjen') : `Løs ${TALL[tot]} oppgaver og finn skatten`;
  app.innerHTML = `<div class="side"><header class="karthode"><h1>${VERDENER[v].navn}</h1>${verdensvalg(v)}${rund(G.lyd ? 'lyd' : 'stille', G.lyd ? 'Slå av lydene' : 'Slå på lydene', 'lydbryter')}${poeng()}${knapp('Skattkammer', 'kammer', { foran: 'kiste', k: 'mork kunik' })}</header>
<div class="kart"><svg viewBox="${k.vb}" role="group" aria-label="Sjøkart over ${VERDENER[v].navn} med seks øyer">${t}</svg></div>
<div class="kartpanel"><div><h2>${o.navn}</h2><p>${tekst}</p></div>${samlet(o, n, 'bokst')}${knapp(n === tot ? 'Til kista' : n ? 'Fortsett' : ferdig ? 'Spill igjen' : 'Gå i land', 'land', { i: 'pil' })}</div>${installer()}</div>`;
  if (fra != null && fra !== her) seil(fra, her);
}
let seiling = 0;
function seil(fra, til) {
  if (rolig()) return;
  const id = ++seiling, steg = Math.sign(til - fra), pkt = [baatplass(fra)];
  for (let i = fra; i !== til; i += steg) { const v = vei(Math.min(i, i + steg)); pkt.push([v.m[0], v.m[1] + 20]); if (i + steg !== til) pkt.push([(baatplass(i + steg)[0]), baatplass(i + steg)[1]]); }
  pkt.push(baatplass(til));
  const lengder = pkt.slice(1).map((p, i) => Math.hypot(p[0] - pkt[i][0], p[1] - pkt[i][1])), tot = lengder.reduce((a, b) => a + b), tid = Math.min(3200, 900 + tot * 2), start = performance.now(), g = $('#baat');
  const slutt = g.innerHTML, sk = baatmaal(), t = trinn();
  const tegnbaat = (na) => {
    if (id !== seiling || !g.isConnected) return;
    const p = Math.min(1, (na - start) / tid), e = p < .5 ? 2 * p * p : 1 - (2 - 2 * p) ** 2 / 2;
    if (p === 1) { g.innerHTML = slutt; return; }
    let d = e * tot, i = 0; while (i < lengder.length - 1 && d > lengder[i]) d -= lengder[i++];
    const [a, b] = [pkt[i], pkt[i + 1]], q = Math.min(1, d / (lengder[i] || 1));
    g.innerHTML = sett(baat(G, t), a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q + Math.sin(na / 160) * 3, sk, b[0] < a[0] ? -1 : 1);
    requestAnimationFrame(tegnbaat);
  };
  requestAnimationFrame(tegnbaat);
}

// ---- bokstavbrikker
const ABC = 'AEIOKLMNRSTDGBPFVHUÅ', ABC2 = ABC + 'ÆØJY';
function nyBokstav(fasit, ekstra) {
  const andre = stokk([...ekstra > 2 ? ABC2 : ABC].filter((b) => !fasit.includes(b))).slice(0, ekstra);
  let brett = stokk([...fasit, ...andre]);
  for (let i = 0; i < 20 && brett.join('').includes(fasit); i++) brett = stokk(brett);
  O = { fasit, brett, svar: Array(fasit.length).fill(null), fast: 0 };
}
const svarrad = () => { const n = forsteTomme(); return `<div class="svar"><div class="rad" style="--n:${O.fasit.length}${O.fasit.length > 7 ? ';--g:5px' : ''}">${O.svar.map((b, i) => b == null ? hull(i === n ? 'naa' : '', `data-plass="${i}"`) : flis(O.brett[b], `data-svar="${i}" data-plass="${i}"${i < O.fast ? ' disabled' : ''}`, i < O.fast ? 'fast' : '')).join('')}</div></div>`; };
const brettrad = () => { const n = O.brett.length; return `<div class="brett"><div class="rad" style="--n:${n};--g:${n > 10 ? 6 : 8}px;--p:${n > 10 ? 6 : n > 8 || n === 5 ? 5 : n > 6 || n === 4 ? 4 : 3}">${O.brett.map((b, i) => O.svar.includes(i) ? hull() : flis(b, `data-brett="${i}"`)).join('')}</div></div>`; };
function legg(i, plass = forsteTomme()) { if (plass < 0 || plass < O.fast) return; O.svar[plass] = i; Lyd.spill('brikke'); tegnBokst(); }
function taBort(p) { if (p < O.fast || O.svar[p] == null) return; O.svar[p] = null; Lyd.spill('tilbake'); tegnBokst(); }
// Hint låser neste riktige bokstav på plass.
function bokstavhint() {
  let p = O.fast; O.svar = O.svar.map((b, i) => i < p ? b : null);
  O.svar[p] = O.brett.findIndex((b, i) => b === O.fasit[p] && !O.svar.includes(i)); O.fast++;
  Lyd.spill('brikke'); tegnBokst();
}
function sjekkOrd() {
  if (O.svar.includes(null)) { beskjed('Fyll alle rutene først'); return false; }
  const ord = O.svar.map((b) => O.brett[b]).join('');
  if (ord === O.fasit) return true;
  O.svar = O.svar.map((b, i) => O.brett[b] === O.fasit[i] ? b : null);
  tegnBokst(); feil(O.svar.some((b) => b != null) ? 'Nesten! Bokstavene som står igjen, er riktige' : 'Ikke helt. Prøv en gang til!');
  return false;
}
const tegnBokst = () => S.skjerm === 'kiste' ? tegnKiste() : tegnOppgave();
function feil(t) { runde(oy(S.oy)).feil++; lagre(); Lyd.spill('feil'); beskjed(t); const k = $('.kort'); k.classList.remove('rist'); void k.offsetWidth; k.classList.add('rist'); }

// ---- oppgavene
function land() {
  const o = oy(G.her), r = runde(o); lagre();
  if (r.nr >= o.rekke.length) kiste(); else oppgave();
}
function oppgave() {
  const o = oy(G.her), r = runde(o), id = r.liste[r.nr];
  S = { skjerm: 'oppgave', oy: o.id, id, klar: false, valgt: null, ute: [] };
  if (id[0] === 'B') nyBokstav(finn(o, id)[1], Math.max(1, Math.min(o.ekstra, 12 - finn(o, id)[1].length))); else S.valg = stokk([finn(o, id)[2], ...finn(o, id)[4]]);
  tegnOppgave();
}
const topp = (o, tekst, hoyre) => `<header>${rund('tilbake', 'Tilbake til kartet', 'kart')}<h1>${tekst}</h1>${hoyre}</header>`;
function tegnOppgave() {
  const o = oy(S.oy), r = runde(o), q = finn(o, S.id), nr = S.klar ? r.nr : r.nr + 1, bilde = S.id[0] === 'B';
  const hode = topp(o, innerWidth < 700 ? `Oppgave ${nr}` : `${o.navn}, oppgave ${nr} av ${o.rekke.length}`, samlet(o, r.nr));
  const hint = hintknapp(r, { foran: 'hint', k: 'svak', av: !bilde && !S.klar && S.ute.length > 1 }), svar = knapp('Svar', 'svar', { i: 'pil', k: 'svarknapp' });
  const spor = (t) => `<div class="sporsmal"><p>${t}</p>${rund('lyd', 'Hør ordet', 'les', 'bla')}</div>`, faste = (t) => [...t].map((b) => `<span class="fastb">${b}</span>`).join('');
  let inne;
  if (S.klar) inne = `<div class="belonn">${visflis(o.bokstaver[r.nr - 1])}<div><h2>${S.ros}</h2><p>${ordet(q)} er rett. Du fikk bokstaven ${o.bokstaver[r.nr - 1]}.</p></div>${knapp(r.nr === o.rekke.length ? 'Til kista' : 'Neste', 'neste', { i: 'pil' })}</div>`;
  else if (bilde) inne = `${spor('Skriv hva du ser på bildet')}${svarrad()}${brettrad()}<div class="valgrad">${hint}${knapp('Angre', 'angre', { foran: 'visk', k: 'svak kunik' })}<span class="fyll"></span>${svar}</div>`;
  else inne = `${spor('Hvilke bokstaver mangler?')}<div class="rad" style="--l:${q[2].length > 3 ? 2.4 : 1.75};--n:${q[1].length + q[3].length + (q[2].length > 3 ? 2.4 : 1.75)};--g:${ordet(q).length > 8 ? 4 : 7}px;--maks:76px">${faste(q[1])}<span class="lucke ${S.valgt ? 'full' : ''}">${S.valgt ?? ''}</span>${faste(q[3])}</div><div class="alt ${S.valg.length > 3 ? 'fire' : ''}">${S.valg.map((v) => `<button data-gjor="velg:${v}" class="${S.valgt === v ? 'valgt' : ''}" aria-pressed="${S.valgt === v}"${S.ute.includes(v) ? ' disabled' : ''}>${v}</button>`).join('')}</div><div class="valgrad">${hint}<span class="fyll"></span>${svar}</div>`;
  app.innerHTML = (staaende() ? strand(.34, .46) : strand(.27, .38)) + `<div class="side opp">${hode}<div class="scene stave"><div class="motiv">${figur(tegning(q[0]), '-165 -134 330 268', S.klar ? ordet(q) : 'Bildet av ordet')}${lunde()}</div><div class="kort"><div class="inne">${inne}</div></div></div></div>`;
}
const hintknapp = (r, valg) => knapp('Hint', 'hint', valg).replace('</button>', gratis(r) ? `<i class="gratis" aria-label="${gratis(r)} gratis fra båten">${gratis(r)}</i></button>` : '</button>');
const brukHint = (r) => { if (gratis(r)) r.gratis = (r.gratis ?? 0) + 1; else r.hint++; lagre(); };
const ordet = (q) => q.length === 2 ? q[1] : q[1] + q[2] + q[3];
function riktig() {
  const o = oy(S.oy), r = runde(o);
  G.sett[o.id + S.id] = (G.sett[o.id + S.id] ?? 0) + 1; r.nr++; lagre();
  S.klar = true; S.ros = stokk(['Riktig!', 'Så flink!', 'Helt rett!', 'Kjempebra!'])[0];
  $('#beskjed').classList.remove('vis'); Lyd.stopp(); Lyd.spill('riktig'); tegnOppgave(); for (const f of document.querySelectorAll('.figur')) f.classList.add('hopp'); $('.belonn .knapp').focus({ preventScroll: true, focusVisible: false });
}

// ---- kista
function kiste() {
  const o = oy(G.her); S = { skjerm: 'kiste', oy: o.id };
  O = { fasit: o.kode, brett: [...o.bokstaver], svar: Array(o.kode.length).fill(null), fast: 0 }; tegnKiste();
}
function tegnKiste() {
  const o = oy(S.oy);
  app.innerHTML = (staaende() ? strand(.34, .46) : strand(.27, .4)) + `<div class="side opp">${topp(o, `Kista på ${o.navn}`, poeng())}<div class="scene kiste">${figur(T.kiste, '-200 -165 400 295', 'En låst skattekiste')}<div class="kort mork"><div class="inne"><div class="kode"><svg viewBox="-150 -134 300 268" role="img" aria-label="Bildet av kodeordet">${tegning(o.bilde)}</svg><div><h2>Finn kodeordet</h2><p class="hint">Lag ordet som passer til bildet</p></div></div>${svarrad()}${brettrad()}<div class="valgrad">${hintknapp(runde(o), { foran: 'hint', k: 'svak' })}${knapp('Åpne kista', 'svar', { k: 'svarknapp' })}</div></div></div></div></div>`;
}
function skatt() {
  const o = oy(S.oy), r = runde(o), p = r.hint + r.feil, raad = VERDENER[o.v].raad, st = p <= raad ? 3 : p <= raad + 3 ? 2 : 1, for_ = sum();
  const forste = !(o.id in G.stj); G.stj[o.id] = Math.max(st, G.stj[o.id] ?? 0); delete G.paa[o.id]; lagre();
  S = { skjerm: 'skatt', oy: o.id, st, hint: r.hint, feil: r.feil, forste, gratis: r.gratis ?? 0, nytt: Object.entries(UTSTYR).flatMap(([slag, u]) => u.valg.filter((x) => x[3] > for_ && x[3] <= sum()).map((x) => [slag, x[0]])) };
  Lyd.stopp(); Lyd.spill('skatt'); tegnSkatt(true);
}
function tegnSkatt(fest) {
  const o = oy(S.oy), i = OYER.indexOf(o), neste = OYER[i + 1], utvikles = trinn() > (G.trinn ?? 1), nytt = S.nytt.map(([slag]) => UTSTYR[slag].nytt).join(' og '), alle = OYER.every((q) => q.id in G.stj);
  const ord = (n, en, fl) => n === 0 ? `ingen ${fl}` : n === 1 ? `én ${en}` : `${n} ${fl}`;
  const farger = ['#FF7F4D', '#FFCB3D', '#fff', '#8CC6F8'], konf = fest ? `<g class="konf">${Array.from({ length: 34 }, (_, n) => { const x = -230 + (n * 137) % 460, y = -330 + (n * 71) % 270; return `<rect x="${x}" y="${y}" width="14" height="9" rx="2" fill="${farger[n % 4]}" style="animation-delay:${n * 25}ms" transform="rotate(${n * 47} ${x} ${y})"/>`; }).join('')}</g>` : '';
  const inni = T.kisteapen.replace('SKATT', skattbilde(o, 0, o.skatt === 'perle' ? -88 : -122, 1.25));
  const tekst = `${ord(S.feil, 'feil', 'feil')}, ${ord(S.hint + S.gratis, 'hint', 'hint')}`;
  app.innerHTML = strand(.48, .68, 'straaler', o.v) + `<div class="side"><div class="scene funn">${figur(inni + konf, '-210 -235 420 365', `En åpen skattekiste med ${o.skattnavn.toLowerCase()} og gullmynter`)}<div class="kort"><div class="inne"><h1>${o.fant}</h1><div class="rad" style="--n:${o.kode.length}">${[...o.kode].map(visflis).join('')}</div>
<div class="stj3"><span role="img" aria-label="${S.st} av 3 stjerner">${[0, 1, 2].map((n) => stjerne(40, n < S.st)).join('')}</span>${tekst[0].toUpperCase() + tekst.slice(1)}</div>
${S.nytt.length ? `<div class="nytt"><svg viewBox="-125 -160 270 215" aria-hidden="true">${baat({ ...G, ...Object.fromEntries(S.nytt) }, G.trinn ?? 1)}</svg><div><h2>${stor(nytt)}</h2><p>Prøv det i skattkammeret</p></div></div>` : ''}
<div class="knapper">${utvikles ? knapp('Se hva som skjer med båten', 'kart', { i: 'pil' }) : neste ? knapp(`Seil til ${neste.navn}`, 'videre', { i: 'pil' }) : knapp(alle ? 'Alle skattene er funnet!' : 'Til kartet', alle ? 'kammer' : 'kart', { i: 'pil' })}${utvikles ? '' : knapp('Se skattkammeret', 'kammer', { k: 'svak' })}</div></div></div></div></div>`;
}

// ---- båten utvikler seg, ett trinn om gangen
const BAATVB = '-155 -160 315 215';
const kraftbar = (t, for_) => `<dl class="kraft">${['Fart', 'Styrke', 'Magi'].map((n, i) => { const k = TRINN[t - 1].kraft[i], f = for_ ? TRINN[for_ - 1].kraft[i] : k; return `<div><dt>${n}</dt><dd role="img" aria-label="${k} av 6">${Array.from({ length: 6 }, (_, j) => `<i class="${j < f ? 'paa' : j < k ? 'paa ny' : ''}"></i>`).join('')}</dd></div>`; }).join('')}</dl>`;
const gratistekst = (t) => t < 2 ? '' : `${TRINN[t - 1].ny} hjelper deg: ${TALL[t - 1]} gratis hint på hver øy`;
function utvikling() {
  Lyd.stopp(); const til = (G.trinn ?? 1) + 1;
  S = { skjerm: 'utvikling', til }; tegnUtvikling(true); Lyd.spill('utvikling');
}
function tegnUtvikling(fest) {
  const { til } = S, t = TRINN[til - 1], v = Math.min(til - 1, VERDENER.length - 1), neste = VERDENER[til - 1];
  app.innerHTML = strand(.48, .8, 'straaler', v) + `<div class="side"><div class="scene funn utvikling ${fest ? 'fest' : ''}"><div class="skifte">${figur(baat(G, til - 1), BAATVB, '', 'gammel', 'xMidYMid')}${figur(baat(G, til), BAATVB, `Båten har blitt til ${t.best}`, 'ny', 'xMidYMid')}</div><div class="kort"><div class="inne"><p class="over">Båten utvikler seg!</p><h1>${stor(TRINN[til - 2].best)} ble til ${t.best}</h1>
<ul class="deler">${t.nytt.map((d) => `<li>${d}</li>`).join('')}</ul>${kraftbar(til, til - 1)}<p>${gratistekst(til)}</p>
<div class="knapper">${knapp(neste ? `Seil til ${neste.navn}` : 'Se båten i skattkammeret', 'utviklet', { i: 'pil' })}</div></div></div></div></div>`;
  $('.kort .knapp').focus({ preventScroll: true, focusVisible: false });
}

// ---- skattkammeret
const SMAA = { perle: 10, krone: 14, ring: -2 }, SMAASK = { perle: 1.05, kompass: .92, nokkel: .86 };
// Skattene i verden 1 er tegnet små, resten er ordbilder i full størrelse.
const skattbilde = (o, x, y, s) => o.v === 0 ? sett(T[o.skatt], x, y, s) : sett(tegning(o.skatt), x, y, s * .52);
function valgikon(slag, [id, , d]) {
  if (slag === 'seil') return `<svg class="b" viewBox="-60 -96 130 100" aria-hidden="true"><path d="M-3 4V-92h6V4Z" fill="#7A4A2B"/><path d="M6-86C44-66 56-34 54-8H6Z" fill="${d[0]}"/><path d="M6-60C28-58 42-54 47-46C52-34 54-20 54-8H48C36-24 20-32 6-34Z" fill="${d[1]}"/><path d="M-6-74C-30-52-40-30-42-8H-6Z" fill="${d[0]}"/></svg>`;
  if (slag === 'skrog') return `<svg class="b" viewBox="-80 -36 160 90" aria-hidden="true"><path d="M-62 0H68C62 22 48 34 32 34H-36C-52 34-60 20-62 0Z" fill="${d[0]}"/><path d="M-59 14H63C56 27 45 34 32 34H-36C-49 34-56 26-59 14Z" fill="${d[1]}"/><path d="M-64-4H70V5H-64Z" fill="${d[2]}"/></svg>`;
  if (slag === 'flagg') return `<svg class="b" viewBox="-42 -34 62 46" aria-hidden="true"><path d="M1 12V-28h4V12Z" fill="#7A4A2B"/>${flagg(id, 0, 0)}</svg>`;
  return `<svg class="b" viewBox="-165 -134 330 268" aria-hidden="true">${d ? tegning(d) : '<path d="M-50-50L50 50M50-50L-50 50" stroke="#7C9CCB" stroke-width="22" stroke-linecap="round"/>'}</svg>`;
}
function kammer(kv, fane = S.fane ?? 'seil') {
  Lyd.stopp(); kv = +(kv ?? S.kv ?? herV()); S = { skjerm: 'kammer', kv, fane }; visVerden(herV());
  const n = OYER.filter((o) => o.id in G.stj).length, t = Math.min(trinn(), G.trinn ?? 1), u = UTSTYR[fane], valgt = utstyr(fane, G[fane])[0], F = VERDENER[herV()];
  app.innerHTML = `<div class="side"><header>${rund('tilbake', 'Tilbake til kartet', 'kart')}<h1>Skattkammeret</h1>${poeng()}</header><div class="kammer"><div class="hyller"><div class="hylletopp"><h2>${n} av ${OYER.length} skatter funnet</h2><nav class="verdener" aria-label="Skatter fra hver verden">${VERDENER.map((w, i) => `<button data-gjor="hylle:${i}" class="${i === kv ? 'naa' : ''}" aria-label="Skatter fra ${w.navn}">${i + 1}</button>`).join('')}</nav></div><div>${verden(kv).map((o) => { const f = o.id in G.stj; return `<div class="skatt ${f ? '' : 'nei'}"><svg viewBox="-85 -92 170 150" aria-hidden="true">${skattbilde(o, 0, o.v ? -6 : SMAA[o.skatt] ?? -6, o.v ? 1 : SMAASK[o.skatt] ?? 1)}</svg><i></i><h3>${f ? o.skattnavn : 'Ikke funnet'}</h3><p>${apen(kv * 6) ? o.navn : VERDENER[kv].navn}</p></div>`; }).join('')}</div>${n || Object.keys(G.paa).length ? '<button class="nullstill" data-gjor="spornull">Begynn på nytt</button>' : ''}</div>
<div class="seil"><div class="baatbilde" style="--h1:${F.him[0]};--h2:${F.him[1]};--h3:${F.sjo[0]}"><svg viewBox="-155 -166 315 226" role="img" aria-label="Båten din, ${TRINN[t - 1].best}">${sett(T.sky, -215, -96, .6)}${sett(T.sky, 205, -118, .45)}${baat(G, t)}${bolger([[-200, 46], [150, 50]])}</svg></div>
<div class="om"><div class="navnrad"><h2>${TRINN[t - 1].navn}</h2><span>Trinn ${t} av ${TRINN.length}</span></div>${kraftbar(t)}<div class="trinn">${TRINN.map((x, i) => `<svg viewBox="${BAATVB}" class="${i + 1 === t ? 'naa' : i < t ? '' : 'skygge'}" role="img" aria-label="${i < t ? x.navn : 'Ukjent båt'}">${baat(G, i + 1)}</svg>`).join('')}</div>
<div class="faner" role="group" aria-label="Pynt båten">${Object.entries(UTSTYR).map(([slag, x]) => `<button data-gjor="fane:${slag}" class="${slag === fane ? 'naa' : ''}" aria-pressed="${slag === fane}">${x.navn}</button>`).join('')}</div>
<div class="seilvalg">${u.valg.map((x) => { const [id, navn, , krav] = x, ok = sum() >= krav, paa = valgt === id; return `<button data-gjor="utstyr:${fane}:${id}" class="${paa ? 'paa' : ok ? '' : 'laast'}" aria-label="${u.navn}: ${navn}, ${paa ? 'i bruk' : ok ? 'velg' : `krever ${krav} stjerner`}">${valgikon(fane, x)}<span>${paa ? 'I bruk' : ok ? navn : stjerne(20) + krav}</span></button>`; }).join('')}</div></div></div></div></div>`;
}

// ---- beskjeder og Hjem-skjermen
let bt = 0;
function beskjed(t) { const b = $('#beskjed'); b.textContent = t; b.classList.add('vis'); clearTimeout(bt); bt = setTimeout(() => b.classList.remove('vis'), 2600); }
const egenSide = window.top === window && location.protocol.startsWith('http') && !/claude/.test(location.hostname);
const erApp = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const installer = () => egenSide && !erApp && !G.skjul && !Object.keys(G.stj).length ? `<div class="installer"><img src="ikon/ikon-192.png" alt="" width="52" height="52" style="border-radius:12px"><p><b>Legg spillet på Hjem-skjermen</b>Trykk på Del i Safari, og velg «Legg til på Hjem-skjerm».</p>${knapp('Skjul', 'skjul', { k: 'mork' })}</div>` : '';
if (egenSide && 'serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});

// ---- trykk
const GJOR = {
  kart: () => kart(), kammer: () => trinn() > (G.trinn ?? 1) ? utvikling() : kammer(), land,
  oy(i) { i = +i; if (!apen(i)) { Lyd.spill('feil'); beskjed(`Åpne kista på ${OYER[i - 1].navn} først`); return; } const fra = herNr(); if (fra === i) return land(); G.her = OYER[i].id; lagre(); Lyd.spill('brikke'); kart(fra % 6); },
  verden(v) { v = +v; if (v === herV()) return; if (!apen(v * 6)) { Lyd.spill('feil'); return beskjed(`Finn alle skattene i ${VERDENER[v - 1].navn} først`); } G.her = (verden(v).find((o) => !(o.id in G.stj)) ?? verden(v)[0]).id; lagre(); Lyd.spill('brikke'); kart(); },
  videre() { const fra = OYER.findIndex((o) => o.id === S.oy); G.her = OYER[fra + 1].id; lagre(); kart(OYER[fra + 1].v === OYER[fra].v ? fra % 6 : undefined); },
  utviklet() { G.trinn = S.til; if (S.til <= VERDENER.length && !verden(S.til - 1).some((o) => o.id === G.her)) G.her = verden(S.til - 1)[0].id; lagre(); if (S.til > VERDENER.length) kammer(); else kart(); },
  lydbryter() { G.lyd = !G.lyd; Lyd.sett(G.lyd); lagre(); Lyd.spill('brikke'); kart(); },
  les() { if (!Lyd.les(ordet(finn(oy(S.oy), S.id)).toLowerCase())) beskjed('Denne enheten har ingen norsk stemme'); },
  velg(v) { S.valgt = v; Lyd.spill('brikke'); tegnOppgave(); },
  angre() { const p = O.svar.findLastIndex((b, i) => b != null && i >= O.fast); if (p >= 0) taBort(p); },
  hint() {
    if (S.skjerm === 'kiste' || S.id[0] === 'B') { if (O.fast >= O.fasit.length) return; brukHint(runde(oy(S.oy))); return bokstavhint(); }
    const r = finn(oy(S.oy), S.id)[2], ut = S.valg.find((v) => v !== r && !S.ute.includes(v));
    if (!ut) return;
    brukHint(runde(oy(S.oy))); S.ute.push(ut); if (S.valgt === ut) S.valgt = null; Lyd.spill('brikke'); tegnOppgave();
  },
  svar() {
    if (S.skjerm === 'kiste') { if (sjekkOrd()) skatt(); return; }
    if (S.id[0] === 'B') { if (sjekkOrd()) riktig(); return; }
    if (!S.valgt) return beskjed('Velg bokstaver først');
    if (S.valgt === finn(oy(S.oy), S.id)[2]) return riktig();
    S.ute.push(S.valgt); S.valgt = null; tegnOppgave(); feil('Ikke helt. Prøv en gang til!');
  },
  neste: () => land(),
  utstyr(slag, id) { const x = utstyr(slag, id); if (sum() < x[3]) return beskjed(`Du trenger ${x[3]} stjerner til dette`); G[slag] = id; lagre(); Lyd.spill('brikke'); tegnKammer(); },
  fane(f) { S.fane = f; tegnKammer(); },
  hylle(v) { S.kv = v; tegnKammer(); },
  spornull() { const d = $('#dlg'); d.innerHTML = `<h2>Begynne på nytt?</h2><p>Alle skatter, stjerner og alt på båten blir borte.</p><div class="knapper">${knapp('Nei, behold alt', 'lukk')}${knapp('Ja, slett alt', 'null', { k: 'svak' })}</div>`; d.showModal(); },
  lukk: () => $('#dlg').close(),
  null() { $('#dlg').close(); G = { ...NY(), lyd: G.lyd, skjul: G.skjul }; lagre(); kart(); },
  skjul() { G.skjul = true; lagre(); kart(); },
};
// Trykk behandles når fingeren slippes. Nettleseren kan droppe klikket rett etter at en brikke er dratt, så klikk brukes bare for tastatur og hjelpemidler.
const tegnKammer = () => { const y = $('.kammer').scrollTop; kammer(); $('.kammer').scrollTop = y; };
const TRYKKBAR = '[data-brett],[data-svar],[data-gjor]';
let sist = -1e4;
function trykk(b) {
  if (!b || b.disabled) return;
  if (b.dataset.brett) return legg(+b.dataset.brett);
  if (b.dataset.svar) return taBort(+b.dataset.svar);
  const [n, ...a] = b.dataset.gjor.split(':'); GJOR[n](...a);
}
addEventListener('click', (e) => { if (performance.now() - sist > 700 || e.detail === 0) trykk(e.target.closest(TRYKKBAR)); });
addEventListener('keydown', (e) => {
  if ((e.key === 'Enter' || e.key === ' ') && e.target.closest?.('.oy')) { e.preventDefault(); const [n, a] = e.target.closest('.oy').dataset.gjor.split(':'); return GJOR[n](a); }
  if (e.ctrlKey || e.metaKey || e.altKey || !(S.skjerm === 'kiste' || S.skjerm === 'oppgave' && !S.klar && S.id[0] === 'B')) return;
  if (e.key === 'Backspace') return GJOR.angre();
  const i = O.brett.findIndex((b, j) => b === e.key.toUpperCase() && !O.svar.includes(j)); if (i >= 0) legg(i);
});
// Brikkene kan også dras. Et kort trykk legger dem i første ledige rute.
let D = null;
addEventListener('pointerdown', (e) => {
  if (!e.isPrimary || e.button) return;
  D?.kopi?.remove(); const f = e.target.closest(TRYKKBAR); D = null; if (!f || f.disabled) return;
  D = { f, x: e.clientX, y: e.clientY, id: e.pointerId };
});
addEventListener('pointermove', (e) => {
  if (!D || e.pointerId !== D.id) return;
  const dx = e.clientX - D.x, dy = e.clientY - D.y;
  if (!D.kopi) {
    if (D.f.dataset.gjor || Math.hypot(dx, dy) < 9) return;
    const r = D.f.getBoundingClientRect(); D.r = r; D.kopi = D.f.cloneNode(true); D.kopi.className = 'flis drar';
    D.kopi.style.cssText = `left:${r.left}px;top:${r.top}px;--f:${r.width}px`; document.body.append(D.kopi); D.f.classList.add('borte');
  }
  D.kopi.style.left = D.r.left + dx + 'px'; D.kopi.style.top = D.r.top + dy + 'px';
});
const slipp = (e) => {
  if (!D || e.pointerId !== D.id) return;
  const { f, kopi, x, y } = D; D = null; sist = performance.now();
  if (!kopi) { if (e.type === 'pointerup' && f.isConnected && Math.hypot(e.clientX - x, e.clientY - y) < 24) trykk(f); return; }
  kopi.remove(); f.classList.remove('borte'); if (e.type === 'pointercancel' || !f.isConnected) return;
  // Nærmeste rute vinner, så hun ikke må treffe nøyaktig.
  let best = null, av = 90;
  for (const p of document.querySelectorAll('[data-plass]')) { const r = p.getBoundingClientRect(), d = Math.hypot(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2); if (d < av && !p.disabled) { av = d; best = +p.dataset.plass; } }
  if (f.dataset.brett) { if (best != null) legg(+f.dataset.brett, best); return; }
  const fra = +f.dataset.svar; if (best == null) return taBort(fra);
  [O.svar[fra], O.svar[best]] = [O.svar[best], O.svar[fra]]; Lyd.spill('brikke'); tegnBokst();
};
addEventListener('pointerup', slipp); addEventListener('pointercancel', slipp);
// iPadOS kan ellers zoome når hun trykker raskt eller bruker to fingre.
document.addEventListener('gesturestart', (e) => e.preventDefault());

const tegn = () => ({ kart: () => kart(), oppgave: tegnOppgave, kiste: tegnKiste, skatt: () => tegnSkatt(false), utvikling: () => tegnUtvikling(false), kammer: () => kammer() })[S.skjerm]();
let storrelse = innerWidth + 'x' + innerHeight;
addEventListener('resize', () => { const n = innerWidth + 'x' + innerHeight; if (n === storrelse) return; storrelse = n; D?.kopi?.remove(); D = null; tegn(); });
window.speechSynthesis?.getVoices();
const start = (d) => { if (d?.S?.skjerm && d.S.id?.[0] !== 'G') { S = d.S; O = d.O; } tegn(); };
window.claude?.hot?.snapshot?.(() => ({ S, O }));
if (window.claude?.hot?.ready) window.claude.hot.ready(start); else start(window.claude?.hot?.data);
