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
const NOKKEL = 'skattejakt', NY = () => ({ v: 1, stj: {}, her: 'fyr', seil: 'rod', sett: {}, paa: {}, lyd: true });
let G = NY();
try { G = { ...G, ...JSON.parse(localStorage.getItem(NOKKEL) ?? '{}') }; } catch { /* starter på nytt */ }
if (!OYER.some((o) => o.id === G.her)) G.her = 'fyr';
const lagre = () => { try { localStorage.setItem(NOKKEL, JSON.stringify(G)); } catch { /* spillet virker uten lagring */ } };
Lyd.sett(G.lyd);
const oy = (id) => OYER.find((o) => o.id === id);
const apen = (i) => i === 0 || OYER[i - 1].id in G.stj;
const sum = () => Object.values(G.stj).reduce((a, b) => a + b, 0);
const poeng = () => `<div class="pille" role="img" aria-label="${sum()} stjerner">${stjerne(24)}<span>${sum()}</span></div>`;

// ---- en runde på en øy: tre gåter og to staveoppgaver, helst noen hun ikke har hatt før
function runde(o) {
  const r = G.paa[o.id];
  if (r && r.liste?.length === REKKE.length && r.liste.every((id) => finn(o, id))) return r;
  const velg = (type, antall) => stokk(antall.map((_, i) => type + i)).sort((a, b) => (G.sett[o.id + a] ?? 0) - (G.sett[o.id + b] ?? 0));
  const k = { G: velg('G', o.gater), S: velg('S', o.staving) };
  return G.paa[o.id] = { liste: [...REKKE].map((t) => k[t].shift()), nr: 0, hint: 0, feil: 0 };
}
const finn = (o, id) => (id[0] === 'G' ? o.gater : o.staving)[id.slice(1)];

let S = { skjerm: 'kart' }; // det som vises nå
let O = null; // bokstavoppgaven som løses nå: { fasit, brett: [bokstav], svar: [plass i brettet eller null], fast: antall låst }
const forsteTomme = () => O.svar.indexOf(null);

// ---- bakgrunner
function strand(hz, sj, foran = '') {
  const W = innerWidth, H = innerHeight, h = H * hz, s = H * sj, k = Math.max(.6, Math.min(W, H) / 820);
  const linje = (d) => `M0 ${s + d}C${W * .2} ${s + d - 44 * k} ${W * .36} ${s + d + 32 * k} ${W * .55} ${s + d + 4}S${W * .86} ${s + d - 34 * k} ${W} ${s + d + 6}V${H}H0Z`;
  return `<svg class="bak" viewBox="0 0 ${W} ${H}" aria-hidden="true"><defs><linearGradient id="him" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#1653B3"/><stop offset="1" stop-color="#7DB8F7"/></linearGradient><linearGradient id="sjo" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#2F7FE0"/><stop offset="1" stop-color="#0D3A94"/></linearGradient><linearGradient id="sand" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#FBE5AE"/><stop offset="1" stop-color="#EDC277"/></linearGradient></defs>
<rect width="${W}" height="${h + 4}" fill="url(#him)"/>${foran === 'straaler' ? straaler(W * (staaende() ? .5 : .32), h, W + H) : ''}${sett(T.sky, W * .84, h * .4, k)}${sett(T.sky, W * .16, h * .52, k * .75)}
<path d="M0 ${h + 2}Q${W * .16} ${h - 52 * k} ${W * .4} ${h + 2}ZM${W * .66} ${h + 2}Q${W * .86} ${h - 58 * k} ${W} ${h - 20 * k}V${h + 2}Z" fill="#4C8DE0"/><rect y="${h}" width="${W}" height="${H - h}" fill="url(#sjo)"/>
${bolger([[.1, .3], [.36, .55], [.62, .3], [.8, .6]].map(([x, y]) => [W * x, h + (s - h) * y]))}<path d="${linje(-24 * k)}" fill="#8CC6F8"/><path d="${linje(-8 * k)}" fill="#fff" opacity=".8"/><path d="${linje(0)}" fill="url(#sand)"/>
${sett(T.palme, W * .06, s + 60 * k, 1.9 * k)}${sett(T.palme, W * .95, s + 34 * k, 1.5 * k, -1)}${sett(T.stjernefisk, W * .4, H - 40 * k, k)}${sett(T.stein, W * .93, H - 60 * k, k)}</svg>`;
}
const bolger = (p) => `<g fill="none" stroke="#7DB2F5" stroke-width="4" stroke-linecap="round" opacity=".55">${p.map(([x, y]) => `<path d="M${x} ${y}q9-10 18 0t18 0"/>`).join('')}</g>`;
const straaler = (x, y, r) => `<path fill="#fff" opacity=".14" d="${Array.from({ length: 14 }, (_, i) => { const a = Math.PI * i / 7, b = a + Math.PI / 14; return `M${x} ${y}L${x + r * Math.cos(a)} ${y + r * Math.sin(a)}L${x + r * Math.cos(b)} ${y + r * Math.sin(b)}Z`; }).join('')}"/>`;
const figur = (t, vb, navn, k = '', pos = 'xMidYMax') => `<div class="figur ${k}"><svg viewBox="${vb}" preserveAspectRatio="${pos} meet" role="img" aria-label="${navn}">${t}</svg></div>`;
const lunde = () => figur(T.lunde, '-162 -190 324 432', 'Lundefuglen med gul sydvest', 'lunde');

// ---- kartet
const KART = {
  bred: { vb: '0 95 1180 560', s: 1.02, pos: [[165, 520], [345, 275], [590, 480], [760, 235], [955, 500], [1035, 250]], baat: [[128, 14], [-128, 22], [-132, 22], [-132, 30], [-132, 20], [-126, 40]], buk: [-60, 40, -50, 50, 70] },
  hoy: { vb: '0 34 390 700', s: .74, pos: [[98, 640], [288, 555], [106, 440], [286, 335], [102, 232], [286, 128]], baat: [[108, 10], [-112, 20], [112, 18], [-112, 16], [112, 16], [-112, 20]], buk: [30, -30, 30, -30, 30] },
};
const kartet = () => staaende() ? KART.hoy : KART.bred;
const baatplass = (i) => { const k = kartet(); return [k.pos[i][0] + k.baat[i][0], k.pos[i][1] + k.baat[i][1]]; };
const vei = (i) => { const { pos, buk } = kartet(), [a, b] = [pos[i], pos[i + 1]]; return { a, m: [(a[0] + b[0]) / 2 + buk[i], (a[1] + b[1]) / 2 + (staaende() ? 0 : buk[i] / 2)], b }; };
function kart(fra) {
  Lyd.stopp(); S = { skjerm: 'kart' };
  const k = kartet(), hoy = staaende(), z = hoy ? .86 : 1, her = OYER.findIndex((o) => o.id === G.her), o = OYER[her];
  let t = bolger(hoy ? [[30, 330], [200, 180], [330, 440], [30, 540], [210, 655], [180, 70]] : [[60, 300], [230, 160], [480, 170], [420, 590], [720, 590], [560, 300], [880, 360], [1100, 610], [900, 130], [60, 640]]);
  for (let i = 0; i < 5; i++) { const v = vei(i); t += `<path d="M${v.a}Q${v.m} ${v.b}" fill="none" stroke="${apen(i + 1) ? '#fff' : '#7DB2F5'}" stroke-width="${7 * z}" stroke-linecap="round" stroke-dasharray="2 ${19 * z}"/>`; }
  OYER.forEach((q, i) => {
    const [x, y] = k.pos[i], aapen = apen(i), st = G.stj[q.id], valgt = i === her, b = q.navn.length * 11 + (aapen ? 34 : 64);
    t += `<g class="oy" data-gjor="oy:${i}" tabindex="0" role="button" aria-label="${q.navn}${aapen ? st ? `, ${st} av 3 stjerner` : '' : ', låst'}">${sett(T['oy_' + q.id], x, y, k.s)}`;
    if (!aapen && !apen(i - 1)) t += sett(T.sky, x - 44 * k.s, y - 24 * k.s, .8 * k.s) + sett(T.sky, x + 58 * k.s, y + 10 * k.s, .62 * k.s);
    t += `<g transform="translate(${x} ${y + 67 * k.s}) scale(${z})"><rect class="navn" x="${-b / 2}" y="-19" width="${b}" height="38" rx="14" fill="${valgt ? '#FF7F4D' : aapen ? '#EAF2FD' : '#0A2358'}"/>${aapen ? '' : `<path transform="translate(${-b / 2 + 13} -11) scale(.92)" d="${IK.laas}" fill="none" stroke="#DCE9FC" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>`}<text x="${aapen ? 0 : 13}" y="7" text-anchor="middle" font-size="21" font-weight="700" fill="${aapen ? '#0A1F4D' : '#DCE9FC'}">${q.navn}</text>
${st ? [0, 1, 2].map((n) => `<path transform="translate(${(n - 1.5) * 25} 22)" d="${STJ}" fill="${n < st ? '#FFCB3D' : '#0A2358'}" stroke="${n < st ? '#FFCB3D' : '#7DB2F5'}" stroke-width="1.4" stroke-linejoin="round"/>`).join('') : ''}</g></g>`;
  });
  const [bx, by] = baatplass(her);
  t += `<g id="baat" style="pointer-events:none">${sett(baat(G.seil), bx, by, hoy ? .55 : .8, k.baat[her][0] > 0 ? -1 : 1)}</g>`;
  const r = G.paa[o.id], n = r?.nr ?? 0, ferdig = o.id in G.stj, alle = OYER.every((q) => q.id in G.stj), igjen = 5 - n;
  const tekst = n === 5 ? 'Du har alle bokstavene. Åpne kista!' : n ? `${['', 'Én bokstav', 'To bokstaver', 'Tre bokstaver', 'Fire bokstaver'][igjen]} til, så kan du åpne kista` : ferdig ? (alle ? 'Alle skattene er dine! Spill gjerne en øy til' : 'Skatten er funnet. Du kan spille øya igjen') : 'Løs fem oppgaver og finn skatten';
  app.innerHTML = `<div class="side"><header><h1>Skattejakt på ord</h1>${rund(G.lyd ? 'lyd' : 'stille', G.lyd ? 'Slå av lydene' : 'Slå på lydene', 'lydbryter')}${poeng()}${knapp('Skattkammer', 'kammer', { foran: 'kiste', k: 'mork kunik' })}</header>
<div class="kart"><svg viewBox="${k.vb}" role="group" aria-label="Sjøkart med seks øyer">${t}</svg></div>
<div class="kartpanel"><div><h2>${o.navn}</h2><p>${tekst}</p></div>${samlet(o, n, 'bokst')}${knapp(n === 5 ? 'Til kista' : n ? 'Fortsett' : ferdig ? 'Spill igjen' : 'Gå i land', 'land', { i: 'pil' })}</div>${installer()}</div>`;
  if (fra != null && fra !== her) seil(fra, her);
}
let seiling = 0;
function seil(fra, til) {
  if (rolig()) return;
  const id = ++seiling, steg = Math.sign(til - fra), pkt = [baatplass(fra)];
  for (let i = fra; i !== til; i += steg) { const v = vei(Math.min(i, i + steg)); pkt.push([v.m[0], v.m[1] + 20]); if (i + steg !== til) pkt.push([(baatplass(i + steg)[0]), baatplass(i + steg)[1]]); }
  pkt.push(baatplass(til));
  const lengder = pkt.slice(1).map((p, i) => Math.hypot(p[0] - pkt[i][0], p[1] - pkt[i][1])), tot = lengder.reduce((a, b) => a + b), tid = Math.min(3200, 900 + tot * 2), start = performance.now(), g = $('#baat');
  const slutt = g.innerHTML, sk = staaende() ? .55 : .8;
  const tegnbaat = (na) => {
    if (id !== seiling || !g.isConnected) return;
    const p = Math.min(1, (na - start) / tid), e = p < .5 ? 2 * p * p : 1 - (2 - 2 * p) ** 2 / 2;
    if (p === 1) { g.innerHTML = slutt; return; }
    let d = e * tot, i = 0; while (i < lengder.length - 1 && d > lengder[i]) d -= lengder[i++];
    const [a, b] = [pkt[i], pkt[i + 1]], q = Math.min(1, d / (lengder[i] || 1));
    g.innerHTML = sett(baat(G.seil), a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q + Math.sin(na / 160) * 3, sk, b[0] < a[0] ? -1 : 1);
    requestAnimationFrame(tegnbaat);
  };
  requestAnimationFrame(tegnbaat);
}

// ---- bokstavbrikker
const ABC = 'AEIOKLMNRSTDGBPFVHJUYÅØ';
function nyBokstav(fasit, ekstra) {
  const andre = stokk([...ABC].filter((b) => !fasit.includes(b))).slice(0, ekstra);
  let brett = stokk([...fasit, ...andre]);
  for (let i = 0; i < 20 && brett.join('').includes(fasit); i++) brett = stokk(brett);
  O = { fasit, brett, svar: Array(fasit.length).fill(null), fast: 0 };
}
const svarrad = () => { const n = forsteTomme(); return `<div class="svar"><div class="rad" style="--n:${O.fasit.length}">${O.svar.map((b, i) => b == null ? hull(i === n ? 'naa' : '', `data-plass="${i}"`) : flis(O.brett[b], `data-svar="${i}" data-plass="${i}"${i < O.fast ? ' disabled' : ''}`, i < O.fast ? 'fast' : '')).join('')}</div></div>`; };
const brettrad = () => { const n = O.brett.length; return `<div class="brett"><div class="rad" style="--n:${n};--g:8px;--p:${n > 8 || n === 5 ? 5 : n > 6 ? 4 : 3}">${O.brett.map((b, i) => O.svar.includes(i) ? hull() : flis(b, `data-brett="${i}"`)).join('')}</div></div>`; };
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
  if (r.nr >= REKKE.length) kiste(); else oppgave();
}
function oppgave() {
  const o = oy(G.her), r = runde(o), id = r.liste[r.nr];
  S = { skjerm: 'oppgave', oy: o.id, id, klar: false, valgt: null, ute: [] };
  if (id[0] === 'G') { const f = finn(o, id)[0]; nyBokstav(f, f.length > 6 ? 1 : f.length < 4 ? 3 : 2); } else S.valg = stokk([finn(o, id)[2], ...finn(o, id)[4]]);
  tegnOppgave();
}
const topp = (o, tekst, hoyre) => `<header>${rund('tilbake', 'Tilbake til kartet', 'kart')}<h1>${tekst}</h1>${hoyre}</header>`;
function tegnOppgave() {
  const o = oy(S.oy), r = runde(o), q = finn(o, S.id), nr = S.klar ? r.nr : r.nr + 1, gate = S.id[0] === 'G';
  const hode = topp(o, innerWidth < 700 ? `Oppgave ${nr} av 5` : `${o.navn}, oppgave ${nr} av 5`, samlet(o, r.nr));
  const vunnet = () => `<div class="belonn">${visflis(o.bokstaver[r.nr - 1])}<div><h2>${S.ros}</h2><p>Du fikk bokstaven ${o.bokstaver[r.nr - 1]}. Svaret er ${ordet(q, gate)}.</p></div>${knapp(r.nr === 5 ? 'Til kista' : 'Neste', 'neste', { i: 'pil' })}</div>`;
  let midt;
  if (gate) midt = `<div class="scene gate">${lunde()}<div class="kort ${S.klar ? 'vunnet' : ''}"><svg class="snabel" viewBox="0 0 44 54" aria-hidden="true"><path d="M44 0V54C30 50 12 42 0 44C16 34 28 18 34 0Z" fill="#EAF2FD"/></svg><div class="inne">${S.klar ? vunnet() : `<div class="sporsmal"><p>${q[1].replace(/ (Hva er \S+)$/, ' <span>$1</span>')}</p>${rund('lyd', 'Hør gåten', 'les', 'bla')}</div>${svarrad()}<div class="strek"></div>${brettrad()}<div class="valgrad">${knapp('Hint', 'hint', { foran: 'hint', k: 'svak' })}${knapp('Angre', 'angre', { foran: 'visk', k: 'svak kunik' })}<span class="fyll"></span>${knapp('Svar', 'svar', { i: 'pil', k: 'svarknapp' })}</div>`}</div></div></div>`;
  else {
    const n = q[1].length + q[3].length + 1.75;
    midt = `<div class="scene stave">${figur(tegning(q[0]), '-165 -134 330 268', S.klar ? ordet(q, false) : 'Tegning av ordet du skal stave')}<div class="kort"><div class="inne">${S.klar ? vunnet() : `<div class="sporsmal"><p>Hvilke bokstaver mangler?</p>${rund('lyd', 'Hør ordet', 'les', 'bla')}</div><div class="rad" style="--n:${n};--g:7px;--maks:76px">${[...q[1]].map((b) => `<span class="fastb">${b}</span>`).join('')}<span class="lucke ${S.valgt ? 'full' : ''}">${S.valgt ?? ''}</span>${[...q[3]].map((b) => `<span class="fastb">${b}</span>`).join('')}</div><div class="alt">${S.valg.map((v) => `<button data-gjor="velg:${v}" class="${S.valgt === v ? 'valgt' : ''}" aria-pressed="${S.valgt === v}"${S.ute.includes(v) ? ' disabled' : ''}>${v}</button>`).join('')}</div><div class="valgrad">${knapp('Hint', 'hint', { foran: 'hint', k: 'svak', av: S.ute.length > 1 })}<span class="fyll"></span>${knapp('Svar', 'svar', { i: 'pil', k: 'svarknapp' })}</div>`}</div></div></div>`;
  }
  app.innerHTML = (gate ? strand(.4, .64) : staaende() ? strand(.34, .46) : strand(.27, .38)) + `<div class="side opp">${hode}${midt}</div>`;
}
const ordet = (q, gate) => gate ? q[0] : q[1] + q[2] + q[3];
function riktig() {
  const o = oy(S.oy), r = runde(o);
  G.sett[o.id + S.id] = (G.sett[o.id + S.id] ?? 0) + 1; r.nr++; lagre();
  S.klar = true; S.ros = stokk(['Riktig!', 'Så flink!', 'Helt rett!', 'Kjempebra!'])[0];
  $('#beskjed').classList.remove('vis'); Lyd.stopp(); Lyd.spill('riktig'); tegnOppgave(); $('.figur')?.classList.add('hopp'); $('.belonn .knapp').focus({ preventScroll: true, focusVisible: false });
}

// ---- kista
function kiste() {
  const o = oy(G.her); S = { skjerm: 'kiste', oy: o.id };
  O = { fasit: o.kode, brett: [...o.bokstaver], svar: Array(o.kode.length).fill(null), fast: 0 }; tegnKiste();
}
function tegnKiste() {
  const o = oy(S.oy);
  app.innerHTML = (staaende() ? strand(.34, .46) : strand(.27, .4)) + `<div class="side opp">${topp(o, `Kista på ${o.navn}`, poeng())}<div class="scene kiste">${figur(T.kiste, '-200 -165 400 295', 'En låst skattekiste')}<div class="kort mork"><div class="inne"><div><h2>Finn kodeordet</h2><p class="hint">${o.spor}</p></div>${svarrad()}${brettrad()}<div class="valgrad">${knapp('Hint', 'hint', { foran: 'hint', k: 'svak' })}${knapp('Åpne kista', 'svar', { k: 'svarknapp' })}</div></div></div></div></div>`;
}
function skatt() {
  const o = oy(S.oy), r = runde(o), p = r.hint + r.feil, st = p <= 2 ? 3 : p <= 5 ? 2 : 1, for_ = sum();
  const forste = !(o.id in G.stj); G.stj[o.id] = Math.max(st, G.stj[o.id] ?? 0); delete G.paa[o.id]; lagre();
  S = { skjerm: 'skatt', oy: o.id, st, hint: r.hint, feil: r.feil, forste, seil: SEIL.filter((s) => s[4] > for_ && s[4] <= sum()).at(-1)?.[0] };
  Lyd.stopp(); Lyd.spill('skatt'); tegnSkatt(true);
}
function tegnSkatt(fest) {
  const o = oy(S.oy), i = OYER.indexOf(o), neste = OYER[i + 1], alle = OYER.every((q) => q.id in G.stj);
  const ord = (n, en, fl) => n === 0 ? `ingen ${fl}` : n === 1 ? `én ${en}` : `${n} ${fl}`;
  const farger = ['#FF7F4D', '#FFCB3D', '#fff', '#8CC6F8'], konf = fest ? `<g class="konf">${Array.from({ length: 34 }, (_, n) => { const x = -230 + (n * 137) % 460, y = -330 + (n * 71) % 270; return `<rect x="${x}" y="${y}" width="14" height="9" rx="2" fill="${farger[n % 4]}" style="animation-delay:${n * 25}ms" transform="rotate(${n * 47} ${x} ${y})"/>`; }).join('')}</g>` : '';
  const inni = T.kisteapen.replace('SKATT', sett(T[o.skatt], 0, o.skatt === 'perle' ? -88 : -122, 1.25));
  const tekst = `${ord(S.feil, 'feil', 'feil')}, ${ord(S.hint, 'hint', 'hint')}`;
  app.innerHTML = strand(.48, .68, 'straaler') + `<div class="side"><div class="scene funn">${figur(inni + konf, '-210 -235 420 365', `En åpen skattekiste med ${o.skattnavn.toLowerCase()} og gullmynter`)}<div class="kort"><div class="inne"><h1>${o.fant}</h1><div class="rad" style="--n:${o.kode.length}">${[...o.kode].map(visflis).join('')}</div>
<div class="stj3"><span role="img" aria-label="${S.st} av 3 stjerner">${[0, 1, 2].map((n) => stjerne(40, n < S.st)).join('')}</span>${tekst[0].toUpperCase() + tekst.slice(1)}</div>
${S.seil ? `<div class="nytt"><svg viewBox="-78 -112 156 150" aria-hidden="true">${baat(S.seil)}</svg><div><h2>Nytt seil</h2><p>Heis det i skattkammeret</p></div></div>` : ''}
<div class="knapper">${neste ? knapp(`Seil til ${neste.navn}`, 'videre', { i: 'pil' }) : knapp(alle ? 'Alle skattene er funnet!' : 'Til kartet', alle ? 'kammer' : 'kart', { i: 'pil' })}${knapp('Se skattkammeret', 'kammer', { k: 'svak' })}</div></div></div></div></div>`;
}

// ---- skattkammeret
function kammer() {
  Lyd.stopp(); S = { skjerm: 'kammer' };
  const n = Object.keys(G.stj).length;
  const seilikon = (a, b) => `<svg class="b" viewBox="-60 -96 130 100" aria-hidden="true"><path d="M-3 4V-92h6V4Z" fill="#7A4A2B"/><path d="M6-86C44-66 56-34 54-8H6Z" fill="${a}"/><path d="M6-60C28-58 42-54 47-46C52-34 54-20 54-8H48C36-24 20-32 6-34Z" fill="${b}"/><path d="M-6-74C-30-52-40-30-42-8H-6Z" fill="${a}"/></svg>`;
  app.innerHTML = `<div class="side"><header>${rund('tilbake', 'Tilbake til kartet', 'kart')}<h1>Skattkammeret</h1>${poeng()}</header><div class="kammer"><div class="hyller"><h2>${n} av 6 skatter funnet</h2><div>${OYER.map((o) => { const f = o.id in G.stj; return `<div class="skatt ${f ? '' : 'nei'}"><svg viewBox="-85 -92 170 150" aria-hidden="true">${sett(T[o.skatt], 0, { perle: 10, krone: 14, ring: -2 }[o.skatt] ?? -6, { perle: 1.05, kompass: .92, nokkel: .86 }[o.skatt] ?? 1)}</svg><i></i><h3>${f ? o.skattnavn : 'Ikke funnet'}</h3><p>${o.navn}</p></div>`; }).join('')}</div>${n || Object.keys(G.paa).length ? '<button class="nullstill" data-gjor="spornull">Begynn på nytt</button>' : ''}</div>
<div class="seil"><svg viewBox="0 0 424 280" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Båten din"><defs><linearGradient id="kh" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#1653B3"/><stop offset="1" stop-color="#7DB8F7"/></linearGradient></defs><rect width="424" height="216" fill="url(#kh)"/>${sett(T.sky, 86, 70, .6)}<rect y="210" width="424" height="70" fill="#2468CC"/>${sett(baat(G.seil), 212, 202, 1.55)}${bolger([[40, 256], [340, 248]])}</svg><div><h2>Velg seil til båten</h2><div class="seilvalg">${SEIL.map(([id, navn, a, b, krav]) => { const ok = sum() >= krav, paa = G.seil === id; return `<button data-gjor="seil:${id}" class="${paa ? 'paa' : ok ? '' : 'laast'}" aria-label="${navn} seil, ${paa ? 'i bruk' : ok ? 'heis' : `krever ${krav} stjerner`}">${seilikon(a, b)}<span>${paa ? 'I bruk' : ok ? 'Heis' : stjerne(20) + krav}</span></button>`; }).join('')}</div></div></div></div></div>`;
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
  kart: () => kart(), kammer, land,
  oy(i) { i = +i; if (!apen(i)) { Lyd.spill('feil'); beskjed(`Åpne kista på ${OYER[i - 1].navn} først`); return; } const fra = OYER.findIndex((o) => o.id === G.her); if (fra === i) return land(); G.her = OYER[i].id; lagre(); Lyd.spill('brikke'); kart(fra); },
  videre() { const fra = OYER.findIndex((o) => o.id === S.oy); G.her = OYER[fra + 1].id; lagre(); kart(fra); },
  lydbryter() { G.lyd = !G.lyd; Lyd.sett(G.lyd); lagre(); Lyd.spill('brikke'); kart(); },
  les() { const q = finn(oy(S.oy), S.id); if (!Lyd.les(S.id[0] === 'G' ? q[1] : ordet(q, false).toLowerCase())) beskjed('Denne enheten har ingen norsk stemme'); },
  velg(v) { S.valgt = v; Lyd.spill('brikke'); tegnOppgave(); },
  angre() { const p = O.svar.findLastIndex((b, i) => b != null && i >= O.fast); if (p >= 0) taBort(p); },
  hint() {
    if (S.skjerm === 'kiste' || S.id[0] === 'G') { if (O.fast >= O.fasit.length) return; runde(oy(S.oy)).hint++; lagre(); return bokstavhint(); }
    const r = finn(oy(S.oy), S.id)[2], ut = S.valg.find((v) => v !== r && !S.ute.includes(v));
    if (!ut) return;
    runde(oy(S.oy)).hint++; lagre(); S.ute.push(ut); if (S.valgt === ut) S.valgt = null; Lyd.spill('brikke'); tegnOppgave();
  },
  svar() {
    if (S.skjerm === 'kiste') { if (sjekkOrd()) skatt(); return; }
    if (S.id[0] === 'G') { if (sjekkOrd()) riktig(); return; }
    if (!S.valgt) return beskjed('Velg bokstaver først');
    if (S.valgt === finn(oy(S.oy), S.id)[2]) return riktig();
    S.ute.push(S.valgt); S.valgt = null; tegnOppgave(); feil('Ikke helt. Prøv en gang til!');
  },
  neste: () => land(),
  seil(id) { const s = SEIL.find((x) => x[0] === id); if (sum() < s[4]) return beskjed(`Du trenger ${s[4]} stjerner til dette seilet`); G.seil = id; lagre(); Lyd.spill('brikke'); const y = $('.kammer').scrollTop; kammer(); $('.kammer').scrollTop = y; },
  spornull() { const d = $('#dlg'); d.innerHTML = `<h2>Begynne på nytt?</h2><p>Alle skatter, stjerner og seil blir borte.</p><div class="knapper">${knapp('Nei, behold alt', 'lukk')}${knapp('Ja, slett alt', 'null', { k: 'svak' })}</div>`; d.showModal(); },
  lukk: () => $('#dlg').close(),
  null() { $('#dlg').close(); G = { ...NY(), lyd: G.lyd, skjul: G.skjul }; lagre(); kart(); },
  skjul() { G.skjul = true; lagre(); kart(); },
};
// Trykk behandles når fingeren slippes. Nettleseren kan droppe klikket rett etter at en brikke er dratt, så klikk brukes bare for tastatur og hjelpemidler.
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
  if (e.ctrlKey || e.metaKey || e.altKey || !(S.skjerm === 'kiste' || S.skjerm === 'oppgave' && !S.klar && S.id[0] === 'G')) return;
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

const tegn = () => ({ kart: () => kart(), oppgave: tegnOppgave, kiste: tegnKiste, skatt: () => tegnSkatt(false), kammer })[S.skjerm]();
let storrelse = innerWidth + 'x' + innerHeight;
addEventListener('resize', () => { const n = innerWidth + 'x' + innerHeight; if (n === storrelse) return; storrelse = n; D?.kopi?.remove(); D = null; tegn(); });
window.speechSynthesis?.getVoices();
const start = (d) => { if (d?.S?.skjerm) { S = d.S; O = d.O; } tegn(); };
window.claude?.hot?.snapshot?.(() => ({ S, O }));
if (window.claude?.hot?.ready) window.claude.hot.ready(start); else start(window.claude?.hot?.data);
