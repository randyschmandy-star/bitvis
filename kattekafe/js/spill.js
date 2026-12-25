// Selve spillet: gjester, matlaging, innredning, kattebok og dagene.
const app = document.getElementById('app'), $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const ro = matchMedia('(prefers-reduced-motion: reduce)');
const tilf = (a) => a[Math.floor(Math.random() * a.length)], klem = (v, a, b) => Math.max(a, Math.min(b, v));
const nyttSpill = () => ({
  v: 1, mynter: 60, dag: 1, betjent: 0, tjent: 0, tips: 0, venn: {}, funnet: [], kjenner: ['tarzan', 'theo', 'tiko', 'lakris'], ny: null, forst: null, kveld: false, gaver: [], lyd: true, startet: false, sett: {},
  nr: 3, mobler: [{ id: 1, t: 'pute', x: 330, y: 520, f: 0 }, { id: 2, t: 'matte', x: 610, y: 580, f: 0 }], eid: ['vegg:lavendel', 'gulv:lilla', 'lys:rosa'], stil: { vegg: 'lavendel', gulv: 'lilla', lys: 'rosa' },
});
let S = { ...nyttSpill(), ...(Lager.les() || {}) };
const lagre = () => Lager.skriv(S);
const kvote = () => Math.min(8, 3 + S.dag), nivaa = (k) => NIVAA.filter((n) => (S.venn[k] || 0) >= n).length;
const iKafeen = () => S.mobler.filter((m) => !m.bort);

let skjerm = 'start', G = null, L = null, P = null, valgtKatt = 'tarzan', gruppe = 'mobler', ur = [];
const om = (ms, fn) => { const t = setTimeout(() => { ur = ur.filter((x) => x !== t); fn(); }, ms); ur.push(t); return t; };
const stopp = () => { ur.forEach(clearTimeout); ur = []; };

/* ---------- felles biter ---------- */
const ik = (d) => `<svg class="ik" aria-hidden="true" viewBox="0 0 24 24">${d}</svg>`;
const I = { pause: '<path d="M8 5V19M16 5V19"/>', tilbake: '<path d="M15 5L8 12L15 19"/>', sjekk: '<path d="M5 13L10 18L19 7"/>', laas: '<rect x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8 11V8A4 4 0 0 1 16 8V11"/>', snu: '<path d="M12 3V21M8 8L3 12L8 16M16 8L21 12L16 16"/>', stol: '<path d="M6 11V6A2 2 0 0 1 8 4H16A2 2 0 0 1 18 6V11M4 11V17H20V11M6 17V20M18 17V20"/>', bok: '<path d="M12 6C9 4 6 4 3 5V19C6 18 9 18 12 20C15 18 18 18 21 19V5C18 4 15 4 12 6ZM12 6V20"/>', kryss: '<path d="M6 6L18 18M18 6L6 18"/>', lyd: '<path d="M4 9V15H8L13 19V5L8 9ZM16.5 9C18 10.5 18 13.5 16.5 15"/>' };
const knapp = (gjor, inn, kl = '', navn = '') => `<button data-g="${gjor}" class="${kl}"${navn ? ` aria-label="${navn}"` : ''}>${inn}</button>`;
const ikon = (gjor, i, navn) => knapp(gjor, ik(I[i]), 'ikon', navn);
const penger = () => `<div class="penger" aria-label="${S.mynter} mynter">${mynt(38)}<span id="mynter">${S.mynter}</span></div>`;
const hjerter = (n, av = 3, w = 20) => `<span class="hjerter" role="img" aria-label="${n} av ${av} hjerter">${Array.from({ length: av }, (_, i) => hjerte(w, i < n ? '#D62F5F' : '#CFC6F1')).join('')}</span>`;
const hodebilde = (k, mood, w = 112) => svg(hode(K[k], mood), w, '-2 -14 204 172', w * 0.84);
const giMynter = (n) => { S.mynter += n; const e = $('#mynter'); if (e) { e.textContent = S.mynter; e.parentElement.classList.remove('hopp'); void e.offsetWidth; e.parentElement.classList.add('hopp'); } };
let sisteSi;
const si = (t) => { $('#si')?.remove(); const e = document.createElement('div'); e.id = 'si'; e.setAttribute('role', 'status'); e.textContent = t; document.body.append(e); clearTimeout(sisteSi); sisteSi = setTimeout(() => e.remove(), 2600); };
const regn = (x, y, lagd, n = 7) => { if (ro.matches) return; for (let i = 0; i < n; i++) { const e = document.createElement('div'); e.className = 'regn'; e.innerHTML = lagd; e.style.left = `${x}px`; e.style.top = `${y}px`; document.body.append(e); const v = -Math.PI / 2 + (i - (n - 1) / 2) * 0.36, r = 90 + Math.random() * 60; e.animate([{ transform: 'translate(-50%,-50%) scale(.3)', opacity: 1 }, { transform: `translate(calc(-50% + ${Math.cos(v) * r}px), calc(-50% + ${Math.sin(v) * r}px)) scale(1)`, opacity: 1, offset: 0.6 }, { transform: `translate(calc(-50% + ${Math.cos(v) * r * 1.2}px), calc(-50% + ${Math.sin(v) * r + 40}px)) scale(.8)`, opacity: 0 }], { duration: 1000 + i * 40, easing: 'ease-out' }).onfinish = () => e.remove(); } };
const midt = (e) => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
let dialogKo = [];
const dialog = (inn) => { dialogKo.push(inn); if (dialogKo.length === 1) visDialog(); };
const visDialog = () => { $('#dlg').innerHTML = dialogKo[0] ? `<div class="kort" role="dialog" aria-modal="true">${dialogKo[0]}</div>` : ''; $('#dlg').hidden = !dialogKo[0]; $('#dlg button')?.focus({ preventScroll: true }); };
const lukk = () => { dialogKo.shift(); visDialog(); };
const vis = (navn) => { stopp(); if (navn !== 'kveld') $('#si')?.remove(); skjerm = navn; P = null; app.className = navn; SKJERM[navn](); };
const ramme = () => { const r = app.getBoundingClientRect(), c = getComputedStyle(app); return [r.width - parseFloat(c.paddingLeft) - parseFloat(c.paddingRight), r.height - parseFloat(c.paddingTop) - parseFloat(c.paddingBottom)]; };

/* ---------- forsiden ---------- */
const start = () => {
  const [w, h] = [app.clientWidth, app.clientHeight], s = klem(Math.min(w / 640, h / 620), 0.5, 1.5), T = h - 200 * Math.min(1, h / 700);
  const n = w > 640 ? ['theo', 'tarzan', 'tiko'] : ['theo', 'tarzan', 'tiko'], mellom = Math.min(w / 3.1, 300 * s), ks = Math.min(1.35 * s, mellom / 190);
  const rad = n.map((k, i) => ({ k, x: w / 2 + (i - 1) * mellom, m: ['', 'glad', ''][i] }));
  app.innerHTML = fullSvg(w, h, vegg2(S.stil.vegg, 0, 0, w, h) + (h > w * 1.1 ? vindu(w * 0.2, h * 0.17, w * 0.6, h * 0.24) : '') + rad.map((r) => g(r.x - 100 * ks, T - 198 * ks, ks, katt(r.k, { mood: r.m, hel: false }))).join('') + disk2(w, T, h - T) + rad.map((r) => g(r.x - 100 * ks, T - 198 * ks, ks, poter(r.k))).join('') + markise(w, -4, klem(h * 0.1, 34, 84)))
    + `<div class="tittel" style="bottom:${h - T + 200 * ks}px"><h1>Kattekafé</h1></div><div class="startknapp" style="height:${h - T - 48}px">${knapp('spill', S.startet ? `Åpne kafeen, dag ${S.dag}` : 'Åpne kafeen', 'stor')}</div>`;
};

/* ---------- kafeen ---------- */
const nyDag = () => { G = { sete: [], valgt: 0, kommet: S.betjent }; };
const nyBestilling = (k) => {
  const apne = Object.keys(RETTER).filter((r) => RETTER[r].dag <= S.dag), n = S.dag >= 2 && Math.random() < Math.min(0.6, 0.2 + S.dag * 0.06) ? 2 : 1;
  const fav = KATT[k].fav, r1 = apne.includes(fav) && Math.random() < 0.4 ? fav : tilf(apne), ut = [r1];
  if (n === 2) ut.push(tilf(apne.filter((r) => r !== r1)));
  return ut.map((r) => {
    const R = RETTER[r], ant = Math.min(3, 1 + Math.floor(Math.random() * Math.min(3, 0.6 + S.dag * 0.45))), pl = [...R.p].sort(() => Math.random() - 0.5).slice(0, S.dag === 1 ? 1 : ant);
    return { r, a: tilf(Object.keys(R.a)), b: tilf(Object.keys(R.b)), p: REKKE.filter((x) => pl.includes(x)), ok: false };
  });
};
const slippInn = (i) => {
  if (G.kommet >= kvote() || G.sete[i]) return;
  const inne = G.sete.filter(Boolean).map((s) => s.k); let mulige = S.kjenner.filter((k) => !inne.includes(k)), k;
  if (S.forst && mulige.includes(S.forst)) { k = S.forst; S.forst = null; }
  else { const nylig = G.siste || []; const friske = mulige.filter((x) => !nylig.includes(x)); k = tilf(friske.length ? friske : mulige); }
  if (!k) return;
  G.siste = [...(G.siste || []), k].slice(-Math.max(1, S.kjenner.length - 4)); G.kommet++;
  G.sete[i] = { k, best: nyBestilling(k), hj: 3, mood: '', fase: 'inn' };
  if (!G.sete[G.valgt]) G.valgt = i;
  tegnSete(i); Lyd.spill('klokke'); om(650, () => { if (!G.sete[i]) return; G.sete[i].fase = 'vent'; tegnSete(i); });
};
const plasser = () => {
  const s = $('.scene'), w = s.clientWidth, h = s.clientHeight, n = w >= 640 ? 3 : 2, lav = h < 330, T = h - 48;
  const bw = lav ? 46 : w / n < 200 ? 56 : 80, bh = bw * 1.14 + (lav ? 34 : 52), hud = lav ? 8 : 66;
  const ks = klem(Math.min((T - hud - bh - 22) / 188, w / n / 205), 0.4, 1.45);
  return { w, h, n, T, ks, bw, x: Array.from({ length: n }, (_, i) => w * (n === 3 ? [0.18, 0.5, 0.82][i] : [0.27, 0.73][i])) };
};
const kafe = () => {
  if (!G) nyDag();
  if (S.kveld) return vis('kveld');
  app.innerHTML = `<div class="scene"></div><header class="hud"><div>${ikon('pause', 'pause', 'Pause')}${penger()}</div><div class="dag"></div><div>${knapp('innred', `${ik(I.stol)}<span>Innred</span>`, 'lys', 'Innred')}${knapp('bok', `${ik(I.bok)}<span>Kattebok</span>`, 'lys', 'Kattebok')}</div></header>
  <div class="meny">${Object.entries(RETTER).map(([r, R]) => R.dag <= S.dag ? knapp(`lag:${r}`, `${rett(r, eksempel(r), '100%')}<b>${R.navn}</b>`, 'rettk') : `<button class="rettk last" data-g="last:${R.dag}">${ik(I.laas)}<b>Dag ${R.dag}</b></button>`).join('')}</div>`;
  tegnScene(); tegnDag();
  // en gjest som alt har betalt da vi forlot kafeen, har gått hjem i mellomtiden
  G.sete.forEach((s, i) => { if (s?.betalt) { G.sete[i] = null; tegnSete(i); } else if (s?.fase === 'spis') s.fase = 'ferdig'; });
  const n = plasser().n; for (let i = 0; i < n; i++) if (!G.sete[i]) om(300 + i * 900, () => slippInn(i));
  G.sete.forEach((s, i) => { if (s?.fase === 'ferdig') ferdig(i); else if (s?.fase === 'inn') s.fase = 'vent'; });
  blunk();
};
const eksempel = (r) => ({ kakao: { a: 'rosa', b: 'kakao', p: ['krem', 'stro'] }, melk: { a: 'hoyt', b: 'jordbaer', p: ['krem', 'baer'] }, bolle: { a: 'snurr', b: 'kanel', p: ['perle'] }, vaffel: { a: 'rund', b: 'vanlig', p: ['sylte'] }, kake: { a: 'vanilje', b: 'rosa', p: ['baer'] }, fisk: { a: 'fisk', b: 'rosa', p: ['striper'] } })[r];
const tegnDag = () => { const e = $('.dag'); if (e) e.innerHTML = `<b>Dag ${S.dag}</b><span role="img" aria-label="${S.betjent} av ${kvote()} gjester">${Array.from({ length: kvote() }, (_, i) => pote(24, i < S.betjent ? '#FFC83A' : '#8370CC')).join('')}</span>`; };
const tegnScene = () => {
  const q = plasser(), s = $('.scene'), { w, h, T } = q, vw = Math.min(520, w * 0.72), vh = Math.min(290, T * 0.56), vy = Math.max(30, T - vh - 150 * Math.min(1, T / 560));
  s.innerHTML = fullSvg(w, h, vegg2(S.stil.vegg, 0, 0, w, h) + vindu((w - vw) / 2, vy, vw, vh) + (w > 900 ? lampe2(S.stil.lys, w * 0.035 + 30, T * 0.1, 0.7) + lampe2(S.stil.lys, w * 0.965 - 30, T * 0.1, 0.7) : '') + lys(-10, w + 10, Math.min(76, h * 0.14), Math.max(3, Math.round(w / 200))))
    + `<div class="bakdisk"></div>${fullSvg(w, h, disk2(w, T, h - T), 'style="z-index:2"')}<div class="foran"></div>`;
  G.sete.length = Math.max(G.sete.length, 0);
  for (let i = q.n; i < G.sete.length; i++) if (G.sete[i]) { const fri = [...Array(q.n).keys()].find((j) => !G.sete[j]); if (fri !== undefined) G.sete[fri] = G.sete[i]; else G.kommet--; G.sete[i] = null; }
  G.sete.length = Math.min(G.sete.length, q.n); if (!G.sete[G.valgt]) G.valgt = Math.max(0, G.sete.findIndex(Boolean));
  for (let i = 0; i < q.n; i++) tegnSete(i);
};
const tegnSete = (i) => {
  if (skjerm !== 'kafe' || !$('.scene')) return;
  $$(`[data-sete="${i}"]`).forEach((e) => e.remove()); const s = G.sete[i]; if (!s) return;
  const q = plasser(), { T, ks, x, bw, w } = q, stor = 200 * ks, inn = s.fase === 'inn' ? ' inn' : s.fase === 'ut' ? ' ut' : '';
  const bilde = (b, z) => `<div data-sete="${i}" class="sete ${z}${inn}" style="left:${x[i] - stor / 2}px;top:${T - 198 * ks}px;width:${stor}px;height:${270 * ks}px">${b}</div>`;
  $('.bakdisk').insertAdjacentHTML('beforeend', bilde(`<svg viewBox="0 0 200 270" class="full pust" data-k="${s.k}">${katt(s.k, { mood: s.mood, hel: false })}</svg>`, 'kropp'));
  let f = bilde(`<svg viewBox="0 0 200 270" class="full">${poter(s.k)}</svg>`, 'labb');
  f += `<button data-sete="${i}" data-g="velg:${i}" class="treff" aria-label="Velg ${K[s.k].navn}" style="left:${x[i] - stor / 2}px;top:${T - 188 * ks}px;width:${stor}px;height:${188 * ks + 44}px"></button><div data-sete="${i}" class="skilt" style="left:${x[i]}px;top:${T + 14}px">${K[s.k].navn}</div>`;
  if (s.fase === 'vent') {
    const bb = s.best.length * (bw + 8) + 28, bx = klem(x[i], bb / 2 + 8, w - bb / 2 - 8), v = G.valgt === i;
    f += `<button data-sete="${i}" data-g="velg:${i}" class="boble${v ? ' valgt' : ''}" style="left:${bx}px;bottom:${$('.scene').clientHeight - T + 188 * ks + 18}px;--p:${x[i] - bx}px" aria-label="${K[s.k].navn} vil ha ${s.best.map((b) => RETTER[b.r].navn.toLowerCase()).join(' og ')}"><span class="ting">${s.best.map((b) => `<span class="${b.ok ? 'ok' : ''}">${rett(b.r, b, `${bw}px`)}${b.ok ? `<i>${ik(I.sjekk)}</i>` : ''}</span>`).join('')}</span>${hjerter(s.hj, 3, bw < 60 ? 15 : 20)}</button>`;
  }
  $('.foran').insertAdjacentHTML('beforeend', f); hint();
};
const hint = () => { const s = G?.sete[G.valgt], b = s?.fase === 'vent' && s.best.find((x) => !x.ok); $$('.rettk').forEach((e) => e.classList.toggle('blink', !!b && S.dag <= 2 && e.dataset.g === `lag:${b.r}`)); };
const blunk = () => om(1600 + Math.random() * 2200, () => { const e = tilf($$('.pust[data-k]')), i = e && G.sete.findIndex((s) => s?.k === e.dataset.k), s = G.sete[i]; if (s && s.mood === '') { e.innerHTML = katt(s.k, { mood: 'sover', hel: false }); setTimeout(() => { if (e.isConnected && G.sete[i] === s && s.mood === '') e.innerHTML = katt(s.k, { hel: false }); }, 140); } blunk(); });
const velgRett = (r) => {
  const finn = (s) => s?.fase === 'vent' ? s.best.findIndex((b) => !b.ok && b.r === r) : -1;
  let i = G.valgt, n = finn(G.sete[i]);
  if (n < 0) { i = G.sete.findIndex((s) => finn(s) >= 0); n = i < 0 ? -1 : finn(G.sete[i]); }
  if (n < 0) { Lyd.spill('nei'); si('Ingen har bestilt det akkurat nå.'); return; }
  G.valgt = i; L = { i, n, r, steg: 0, a: null, b: null, p: [] }; Lyd.spill('trykk'); vis('lag');
};
const ferdig = (i) => {
  const s = G.sete[i]; s.fase = 'spis'; s.mood = 'glad'; tegnSete(i); G.valgt = Math.max(0, G.sete.findIndex((x) => x?.fase === 'vent'));
  om(350, () => {
    s.betalt = true;
    const e = $(`.kropp[data-sete="${i}"]`); if (e) { const [x, y] = midt(e); regn(x, y - 40, hjerte(30, '#D62F5F')); } Lyd.spill('bra'); om(500, () => Lyd.spill('mjau', stemme(s.k)));
    const tips = s.hj * 2 + nivaa(s.k); S.tips += tips; S.betjent++; giMynter(tips); om(900, () => Lyd.spill('mynt'));
    const for_ = nivaa(s.k); if (s.hj >= 2) S.venn[s.k] = (S.venn[s.k] || 0) + 1;
    if (!S.funnet.includes(s.k)) { S.funnet.push(s.k); om(700, () => si(`${K[s.k].navn} er med i katteboka!`)); }
    if (for_ < 5 && nivaa(s.k) === 5) gave(s.k);
    if (S.betjent >= kvote()) S.kveld = true;
    lagre(); tegnDag(); for (let j = 0; j < G.sete.length; j++) if (j !== i) tegnSete(j);
  });
  om(2300, () => { s.fase = 'ut'; tegnSete(i); }); om(2900, () => { G.sete[i] = null; tegnSete(i); if (S.kveld) om(500, () => { G = null; vis('kveld'); }); else slippInn(i); });
};
const enEt = (t) => `${['bord', 'klore', 'akvarium', 'bilde', 'neon', 'juletre', 'matte', 'garn'].includes(t) ? 'et' : 'en'} ${MOBLER[t].navn.toLowerCase()}`;
const stemme = (k) => 0.8 + (KATTER.findIndex((x) => x.id === k) * 7 % 10) / 16;
const gave = (k) => {
  const t = GAVER.find((x) => !S.mobler.some((m) => m.t === x)) || 'garn'; S.mobler.push({ id: S.nr++, t, x: 590, y: MOBLER[t].vegg ? 160 : 520, f: 0, bort: 1 }); S.gaver.push([k, t]);
  om(1500, () => dialog(`<div class="gave">${hodebilde(k, 'glad', 150)}${mobelbilde(t, 130)}</div><h2>Bestevenner!</h2><p>${K[k].navn} ga deg ${enEt(t)} i gave. Du finner gaven når du innreder.</p>${knapp('lukk', 'Tusen takk', 'stor')}`));
};
const mobelbilde = (t, w) => { const b = MOBLER[t].b, m = Math.max(b[2], b[3]); return `<svg aria-hidden="true" width="${w}" height="${w}" viewBox="${b[0] - (m - b[2]) / 2} ${b[1] - (m - b[3])} ${m} ${m}">${D[t]}</svg>`; };

/* ---------- lag bestillingen ---------- */
const best = () => G.sete[L.i].best[L.n];
const feil = () => { const b = best(), R = RETTER[L.r], ut = []; if (L.a !== b.a) ut.push(['a', R.a[b.a]]); if (L.b !== b.b) ut.push(['b', R.b[b.b]]); for (const p of b.p) if (!L.p.includes(p)) ut.push(['p', PYNT[p]]); for (const p of L.p) if (!b.p.includes(p)) ut.push(['x', PYNT[p]]); return ut; };
const lagSkjerm = () => {
  if (!L || !G?.sete[L.i]) return vis('kafe');
  const s = G.sete[L.i];
  app.innerHTML = `<div class="fliser"></div><header class="hud"><div>${ikon('tilbake', 'tilbake', 'Tilbake til kafeen')}</div><div class="steg"></div><div>${penger()}</div></header>
  <section class="lapp"></section><div class="kokekatt"><svg viewBox="0 0 200 212" class="full pust">${katt(s.k, { mood: s.mood, hel: false })}</svg><svg viewBox="0 0 200 212" class="full">${poter(s.k)}</svg></div><div class="tallerken"></div><section class="valg"><h2></h2><div class="ruter"></div><div class="ned"></div></section>`;
  tegnLag();
};
let flisN = '';
const tegnFliser = () => { const e = $('.fliser'), w = app.clientWidth, h = app.clientHeight, T = $('.tallerken .rett').getBoundingClientRect(), a = app.getBoundingClientRect(), y = Math.round(T.bottom - a.top - T.height * 0.17), n = `${w} ${h} ${y}`; if (n === flisN && e.firstChild) { plassKatt(y); return; } flisN = n; e.innerHTML = fullSvg(w, h, fliser2(w, y) + `<rect y="${y}" width="${w}" height="${h - y}" fill="#EBA863"/><rect y="${y}" width="${w}" height="11" fill="#F9CB90"/><path d="M0 ${y + 62}H${w}M0 ${y + 130}H${w}M0 ${y + 210}H${w}" stroke="#D88F48" stroke-width="4"/>`); plassKatt(y); };
// katten får plassen som er igjen mellom lappen og bordet
const plassKatt = (y) => { const k = $('.kokekatt'), l = $('.lapp').getBoundingClientRect(), a = app.getBoundingClientRect(), hoy = app.clientHeight > app.clientWidth, b = Math.min(230, app.clientWidth * (hoy ? 0.24 : 0.2), ((y - (l.bottom - a.top) - 4) / 0.9) * 0.94); k.style.width = `${b}px`; k.style.setProperty('--disk', `${y}px`); k.style.visibility = b < 70 ? 'hidden' : ''; };
const tegnLag = (ny) => {
  const R = RETTER[L.r], b = best(), s = G.sete[L.i], v = { a: L.a, b: L.b, p: L.p }, f = feil();
  $('.steg').innerHTML = R.steg.map((t, i) => { const gjort = [L.a, L.b, false][i]; return knapp(`steg:${i}`, `${gjort && i !== L.steg ? ik(I.sjekk) : ''}${t}`, i === L.steg ? 'paa' : '', t); }).join('');
  $$('.steg button').forEach((e, i) => { e.disabled = (i === 1 && !L.a) || (i === 2 && !L.b); });
  const linje = (t, ok, bilde) => `<li class="${ok ? 'ok' : ''}">${bilde}<span>${t}</span>${ok ? ik(I.sjekk) : ''}</li>`;
  $('.lapp').innerHTML = `<h1>${K[s.k].navn} vil ha</h1><ul>${linje(R.a[b.a], L.a === b.a, rett(L.r, { a: b.a }, '40px'))}${linje(R.b[b.b], L.b === b.b, rett(L.r, { a: b.a, b: b.b }, '40px'))}${b.p.map((p) => linje(PYNT[p], L.p.includes(p), svg(IK[p], 34))).join('')}</ul>${hjerter(s.hj, 3, 24)}`;
  $('.tallerken').innerHTML = rett(L.r, v, '100%', ny);
  $('.valg h2').textContent = `Velg ${R.steg[L.steg].toLowerCase()}`;
  const hjelp = S.dag === 1 && S.betjent < 2, rute = (gjor, bilde, t, paa, riktig) => knapp(gjor, `${bilde}<b>${t}</b>`, `rute${paa ? ' paa' : ''}${hjelp && riktig ? ' blink' : ''}`);
  $('.ruter').innerHTML = L.steg === 0 ? Object.entries(R.a).map(([k, t]) => rute(`a:${k}`, rett(L.r, { a: k }, '100%'), t, L.a === k, !L.a && b.a === k)).join('')
    : L.steg === 1 ? Object.entries(R.b).map(([k, t]) => rute(`b:${k}`, rett(L.r, { a: L.a, b: k }, '100%'), t, L.b === k, !L.b && b.b === k)).join('')
      : R.p.map((k) => rute(`p:${k}`, `<svg aria-hidden="true" viewBox="0 0 100 100">${IK[k]}</svg>`, PYNT[k], L.p.includes(k), b.p.includes(k) && !L.p.includes(k))).join('');
  $('.ruter').className = `ruter${L.steg < 2 ? ' tre' : ''}`;
  $('.ned').innerHTML = L.steg === 2 ? knapp('server', R.server, `stor${f.length ? '' : ' blink'}`) : '';
  if (ny) $('#si')?.remove();
  tegnFliser();
};
const velgSteg = (del, k) => { L[del] = k; Lyd.spill(del === 'b' ? 'hell' : 'plopp'); tegnLag(del); const fra = L.steg; $('.valg').inert = true; om(650, () => { $('.valg').inert = false; if (L.steg === fra) { L.steg++; tegnLag(); } }); };
const server = () => {
  const f = feil(), s = G.sete[L.i], b = best();
  if (f.length) {
    s.hj = Math.max(1, s.hj - 1); Lyd.spill('nei'); const [t, n] = f[0]; si(t === 'x' ? `Nesten! ${K[s.k].navn} vil ikke ha ${n.toLowerCase()}.` : `Nesten! ${K[s.k].navn} mangler ${n.toLowerCase()}.`);
    L.steg = t === 'a' ? 0 : t === 'b' ? 1 : 2; tegnLag(); $('.kokekatt').classList.remove('rist'); void $('.kokekatt').offsetWidth; $('.kokekatt').classList.add('rist'); return;
  }
  b.ok = true; const pris = 8 + 2 * b.p.length + (KATT[s.k].fav === b.r ? 3 : 0); S.tjent += pris; $('.valg').inert = true; $('.tallerken').classList.add('ut'); $('.kokekatt .pust').innerHTML = katt(s.k, { mood: 'glad', hel: false }); giMynter(pris); lagre(); Lyd.spill('mynt');
  const [x, y] = midt($('.penger')); regn(x, y + 30, mynt(26), 5);
  const i = L.i; om(750, () => { L = null; if (s.best.every((q) => q.ok)) s.fase = 'ferdig'; G.valgt = i; vis('kafe'); });
};

/* ---------- kvelden ---------- */
const nesteKatt = () => { const har = new Set([...S.kjenner]), staar = new Set(iKafeen().map((m) => m.t)); return KATTER.find((k) => !har.has(k.id) && ((k.mobel && staar.has(k.mobel)) || (k.dag && S.dag + 1 >= k.dag)))?.id || null; };
const kveld = () => {
  if (S.ny === null) { S.ny = nesteKatt() || ''; lagre(); Lyd.spill('dag'); }
  const rettNy = Object.values(RETTER).find((R) => R.dag === S.dag + 1), k = S.ny, n = Object.keys(KATT).length;
  const w = app.clientWidth, h = app.clientHeight, bred = w > 760 && w > h, bw = bred ? w * 0.52 : w, G0 = bred ? h * 0.76 : h * 0.3, sk = Math.min(1.5, bred ? bw / 600 : w / 600, h / 560), b0 = bred ? h * 0.93 : h * 0.395;
  const natt = `<rect width="${w}" height="${h}" fill="#372F88"/>${Array.from({ length: Math.ceil(w / 120) }, (_, i) => `<rect x="${i * 120}" width="60" height="${h}" fill="#40389A"/>`).join('')}<rect y="${G0}" width="${w}" height="${h}" fill="#2B236E"/><rect y="${G0 - 20}" width="${w}" height="20" fill="#231A5C"/>`;
  const vh = bred ? h * 0.36 : h * 0.17, vw = Math.min(bw * 0.8, vh * 1.7);
  app.innerHTML = fullSvg(w, h, natt + vindu((bw - vw) / 2, bred ? h * 0.14 : h * 0.05, vw, vh, 1) + lys(-10, w + 10, bred ? h * 0.06 : 14, Math.max(3, Math.round(w / 200)), 1)
    + g(bw / 2, b0 - 24 * sk, sk * 1.5, D.pute) + g(bw / 2 - 118 * sk, b0 - 184 * sk, sk, sover('tarzan')) + g(bw / 2 - 290 * sk, b0 - 190 * sk, sk * 0.72, katt('tiko', { mood: 'sover' })) + g(bw / 2 + 135 * sk, b0 - 215 * sk, sk * 0.82, katt('theo', { mood: 'sover' })))
    + `<section class="kvittering"><div><h1>Stengt for i dag</h1><p>Dag ${S.dag}. Alle gjestene gikk mette hjem.</p></div><div class="regnskap"><div><span>${S.betjent} gjester</span><b>${mynt(26)}${S.tjent}</b></div><div><span>Tips fra glade katter</span><b>${mynt(26)}${S.tips}</b></div><div class="sum"><span>Til sammen</span><b>${mynt(38)}${S.tjent + S.tips}</b></div></div>
    ${k ? `<div class="nytt">${hodebilde(k, 'glad', 104)}<div><b>${K[k].navn} kommer i morgen</b><span>${KATT[k].om}</span></div></div>` : `<div class="nytt">${hodebilde(S.funnet.at(-1) || 'tarzan', 'glad', 104)}<div><b>${S.funnet.length} av ${n} katter funnet</b><span>Noen katter kommer når de rette møblene er på plass.</span></div></div>`}
    ${rettNy ? `<p class="menynytt">I morgen kan du lage <b>${rettNy.navn.toLowerCase()}</b> også.</p>` : ''}<div class="to">${knapp('innred', 'Innred', 'stor mork')}${knapp('nestedag', 'Neste dag', 'stor')}</div></section>`;
};
const nesteDag = () => { if (S.ny) { S.kjenner.push(S.ny); S.forst = S.ny; } S.ny = null; S.kveld = false; S.dag++; S.betjent = S.tjent = S.tips = 0; G = null; lagre(); Lyd.spill('klokke'); vis('kafe'); };

/* ---------- innredning ---------- */
const RB = 1180, RH = 626;
let romS = 1, romY = 0;
const innred = () => {
  app.innerHTML = `<div class="rom"><div class="romi"></div></div><header class="hud"><div>${ikon('tilkafe', 'tilbake', 'Tilbake')}<h1 class="navn">Innred kafeen</h1></div><div>${penger()}</div></header><div class="flytt"></div><div class="butikk"><nav>${GRUPPER.map(([k, t]) => knapp(`grp:${k}`, t)).join('')}</nav><div class="varer"></div></div>`;
  tegnRom(true); tegnVarer(); gaa();
};
const tegnRom = (midtstill) => {
  const r = $('.rom'), w = r.clientWidth, h = r.clientHeight; romS = Math.max(w / RB, Math.min(h / RH, 1.05)); const synlig = h / romS; romY = RH - synlig;
  const e = $('.romi'), forrige = r.scrollLeft; e.style.width = `${RB * romS}px`; e.style.height = `${h}px`;
  e.innerHTML = `<svg class="full" aria-hidden="true" width="${RB * romS}" height="${h}" viewBox="0 ${romY} ${RB} ${synlig}">${vegg2(S.stil.vegg, 0, Math.min(-1, romY), RB, 432 - Math.min(-1, romY))}${gulv2(S.stil.gulv, RB, 430, 240)}${vindu(396, 112, 300, 200)}${lys(-10, RB + 10, Math.max(62, romY + 82), 6)}${lampe2(S.stil.lys, 200, 86, 0.95)}${lampe2(S.stil.lys, 880, 86, 0.95)}</svg><div class="ting"></div><div class="katter"></div>`;
  r.scrollLeft = midtstill ? (RB * romS - w) / 2 : forrige; tegnTing(); tegnKatter();
};
const pos = (x, y) => [x * romS, (y - romY) * romS];
const mobel = (m, ghost) => {
  const M0 = MOBLER[m.t], [bx, by, bw, bh] = M0.b, s = M0.k * romS, [x, y] = pos(m.x, m.y), z = M0.vegg ? 1 : M0.flat ? 2 : Math.round(m.y);
  return `<div class="mob${ghost ? ' ghost' : ''}" data-m="${m.id}" role="button" tabindex="0" aria-label="${M0.navn}" style="left:${x + (m.f ? -bx - bw : bx) * s}px;top:${y + by * s}px;width:${bw * s}px;height:${bh * s}px;z-index:${ghost ? 2000 : z}"><svg viewBox="${bx} ${by} ${bw} ${bh}"${m.f ? ' style="transform:scaleX(-1)"' : ''}>${M0.vegg || M0.flat ? '' : `<ellipse cx="${bx + bw / 2}" cy="-2" rx="${bw * 0.44}" ry="7" fill="#2E1F75" opacity=".2"/>`}${D[m.t]}</svg></div>`;
};
const tegnTing = () => { $('.ting').innerHTML = iKafeen().filter((m) => P?.id !== m.id).map((m) => mobel(m)).join('') + (P ? mobel(P, true) : ''); tegnFlytt(); };
const kattPlass = () => {
  const ut = [], folk = [...S.funnet].sort((a, b) => KATTER.findIndex((k) => k.id === a) - KATTER.findIndex((k) => k.id === b)); for (const k of ['tarzan', 'theo', 'tiko'].reverse()) { const i = folk.indexOf(k); if (i > 0) folk.splice(i, 1); if (i !== 0) folk.unshift(k); }
  const staar = iKafeen().filter((m) => !MOBLER[m.t].vegg && !MOBLER[m.t].flat);
  const plasser_ = iKafeen().filter((m) => P?.id !== m.id).flatMap((m) => (MOBLER[m.t].sitt || []).map((p) => ({ m, p })));
  folk.slice(0, 8).forEach((k, i) => { const q = plasser_.shift(); if (q) { const f = q.m.f ? -1 : 1, s = MOBLER[q.m.t].k; ut.push({ k, x: q.m.x + q.p.x * s * f, y: q.m.y + q.p.y * s, z: Math.round(q.m.y) + (q.p.bak ? -1 : 1), h: q.p.h, s: q.p.s || 1 }); } else { const fri = [760, 480, 930, 260, 610, 1060].find((x) => !staar.some((m) => Math.abs(m.x - x) < 125) && !ut.some((u) => u.gulv && Math.abs(u.x - x) < 120)); if (fri) ut.push({ k, gulv: 1, x: fri, y: 530 + (i * 37) % 60, h: 'sitt', s: 1 }); } });
  return ut;
};
const kattEl = (c) => {
  const [x, y] = pos(c.x, c.y);
  if (c.h === 'sov') { const s = 0.5 * c.s * romS; return `<button class="rk sov" data-g="klapp:${c.k}" data-k="${c.k}" aria-label="${K[c.k].navn}" style="left:${x - 120 * s}px;top:${y - 146 * s}px;width:${250 * s}px;height:${150 * s}px;z-index:${c.z}"><svg viewBox="-10 -10 250 160" class="full pust">${sover(c.k)}</svg></button>`; }
  const s = 0.76 * romS; return `<button class="rk${c.gulv ? ' gulvkatt' : ''}" data-g="klapp:${c.k}" data-k="${c.k}" aria-label="${K[c.k].navn}" style="left:${x - 100 * s}px;top:${y - 262 * s}px;width:${210 * s}px;height:${266 * s}px;z-index:${c.gulv ? Math.round(c.y) : c.z}"><svg viewBox="0 0 210 266" class="full pust">${katt(c.k, {})}</svg></button>`;
};
const tegnKatter = () => { $('.katter').innerHTML = kattPlass().map(kattEl).join(''); };
const gaa = () => om(3500 + Math.random() * 2500, () => { const e = tilf($$('.gulvkatt')); if (e && !P && !ro.matches) { const w = RB * romS, mx = klem(parseFloat(e.style.left) + (Math.random() - 0.5) * 420 * romS, 20, w - e.offsetWidth - 20); e.classList.add('gaar'); e.style.left = `${mx}px`; setTimeout(() => e.classList.remove('gaar'), 1700); } gaa(); });
const tegnFlytt = () => {
  const e = $('.flytt'); if (!P) { e.innerHTML = ''; return; } const M0 = MOBLER[P.t];
  e.innerHTML = `${knapp('snu', ik(I.snu), 'ikon hvit', 'Snu')}${knapp('sett', `${ik(I.sjekk)}Sett her${P.ny ? ` <span class="pris">${mynt(24)}${M0.pris}</span>` : ''}`, 'sett')}${knapp('angre', P.ny ? ik(I.kryss) : 'Legg bort', P.ny ? 'ikon hvit' : 'hvitk', P.ny ? 'Avbryt' : 'Legg bort')}`;
};
const tegnVarer = () => {
  const stil = STIL[gruppe], behold = $('.varer').scrollLeft; $$('.butikk nav button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.g === `grp:${gruppe}`));
  $('.varer').innerHTML = stil ? Object.entries(stil).map(([k, v]) => { const eid = S.eid.includes(`${gruppe}:${k}`), paa = S.stil[gruppe] === k; const b = gruppe === 'vegg' ? svg(vegg2(k, 0, 0, 160, 160), 76, '0 0 160 160') : gruppe === 'gulv' ? svg(`<g transform="translate(-60 -20)">${gulv2(k, 240, 20, 160).replace(/<rect y="-?\d+" width="240" height="(22|4)"[^>]*>/g, '')}</g>`, 76, '0 0 120 120') : svg(`<g transform="translate(75 -50)">${lampe2(k, 0, 0, 1)}</g>`, 76, '0 -30 150 150'); return knapp(`stil:${k}`, `<span class="prove">${b}</span><span class="om"><b>${v.navn}</b>${paa ? '<i>I bruk</i>' : eid ? '<i>Din</i>' : `<span class="pris">${mynt(22)}${v.pris}</span>`}</span>`, paa ? 'paa' : !eid && v.pris > S.mynter ? 'dyr' : ''); }).join('')
    : Object.entries(MOBLER).filter(([, m]) => m.grp === gruppe).map(([t, m]) => { const lagret = S.mobler.filter((x) => x.t === t && x.bort && x.id !== P?.id).length; return knapp(`vare:${t}`, `${mobelbilde(t, 78)}<span class="om"><b>${m.navn}</b>${lagret ? `<i>${lagret === 1 ? 'Har en' : `Har ${lagret}`}</i>` : `<span class="pris">${mynt(22)}${m.pris}</span>`}</span>`, P?.t === t ? 'paa' : !lagret && m.pris > S.mynter ? 'dyr' : ''); }).join('');
  $('.varer').scrollLeft = behold;
};
const vare = (t) => {
  const M0 = MOBLER[t], lagret = S.mobler.find((m) => m.t === t && m.bort); if (P && !P.ny) fullfor();
  if (!lagret && M0.pris > S.mynter) { Lyd.spill('nei'); si(`Du mangler ${M0.pris - S.mynter} mynter.`); return; }
  const r = $('.rom'), x = klem((r.scrollLeft + r.clientWidth / 2) / romS, 120, RB - 120), y = M0.vegg ? 150 : 540;
  P = lagret ? { ...lagret, x, y, fra: 1 } : { id: 'ny', t, x: M0.vegg ? klem(x + 200, 120, RB - 100) : x, y, f: 0, ny: 1 }; Lyd.spill('plopp'); tegnTing(); tegnKatter(); tegnVarer();
};
const fullfor = () => {
  if (!P) return; if (P.ny) { S.mobler.push({ id: S.nr++, t: P.t, x: P.x, y: P.y, f: P.f }); giMynter(-MOBLER[P.t].pris); Lyd.spill('mynt'); } else { Object.assign(S.mobler.find((m) => m.id === P.id), { x: P.x, y: P.y, f: P.f, bort: 0 }); Lyd.spill('plopp'); }
  P = null; lagre(); tegnTing(); tegnKatter(); tegnVarer();
};
const stil = (k) => { const n = `${gruppe}:${k}`, v = STIL[gruppe][k]; if (!S.eid.includes(n)) { if (v.pris > S.mynter) { Lyd.spill('nei'); si(`Du mangler ${v.pris - S.mynter} mynter.`); return; } S.eid.push(n); giMynter(-v.pris); Lyd.spill('mynt'); } else Lyd.spill('plopp'); S.stil[gruppe] = k; lagre(); tegnRom(); tegnVarer(); };
let drag = null;
document.addEventListener('pointerdown', (e) => {
  const m = e.target.closest?.('.mob'); if (!m || skjerm !== 'innred' || drag) return; e.preventDefault();
  if (!m.classList.contains('ghost')) { if (P) { if (P.ny) P = null; else fullfor(); } P = { ...S.mobler.find((x) => x.id === +m.dataset.m) }; Lyd.spill('trykk'); tegnTing(); tegnKatter(); tegnVarer(); }
  drag = { id: e.pointerId, x: e.clientX, y: e.clientY, px: P.x, py: P.y };
});
document.addEventListener('pointermove', (e) => {
  if (!drag || drag.id !== e.pointerId || !P) return; const M0 = MOBLER[P.t], hb = M0.b[2] * M0.k / 2;
  P.x = klem(drag.px + (e.clientX - drag.x) / romS, Math.min(hb, 200) * 0.8, RB - Math.min(hb, 200) * 0.8); const topp = Math.max(60, romY + 70); P.y = M0.vegg ? klem(drag.py + (e.clientY - drag.y) / romS, topp, 300) : klem(drag.py + (e.clientY - drag.y) / romS, 446, 614);
  const el = $('.ghost'), s = M0.k * romS, [x, y] = pos(P.x, P.y); if (el) { el.style.left = `${x + (P.f ? -M0.b[0] - M0.b[2] : M0.b[0]) * s}px`; el.style.top = `${y + M0.b[1] * s}px`; }
});
for (const t of ['pointerup', 'pointercancel']) document.addEventListener(t, (e) => { if (drag?.id === e.pointerId) drag = null; });

/* ---------- katteboka ---------- */
const bok = () => {
  if (!S.funnet.includes(valgtKatt)) valgtKatt = S.funnet[0] || null;
  app.innerHTML = `<header class="hud"><div>${ikon('tilkafe', 'tilbake', 'Tilbake')}<h1 class="navn bar">Katteboka</h1></div><div class="antall">${S.funnet.length} av ${KATTER.length} katter funnet</div></header><div class="album">${KATTER.map(({ id: k, mobel: m, dag }) => S.funnet.includes(k) ? knapp(`katt:${k}`, `${hodebilde(k, '', 104)}<b>${K[k].navn}</b>${hjerter(nivaa(k), 5, 17)}`, k === valgtKatt ? 'paa' : '') : `<div class="ukjent">${svg('<g fill="#6B4CC6"><path d="M36 82C27 50 29 22 38 13C41 10 45 10 49 13C62 21 76 34 86 48ZM164 82C173 50 171 22 162 13C159 10 155 10 151 13C138 21 124 34 114 48Z"/><path d="M100 38C140 38 172 62 173 99C174 130 142 145 100 145C58 145 26 130 27 99C28 62 60 38 100 38Z"/></g>', 104, '-2 -14 204 172', 87)}<b>Ukjent katt</b><span>${S.kjenner.includes(k) ? 'Kommer snart' : m ? `Liker ${{ akvarium: 'akvarier', platespiller: 'musikk', eske: 'pappesker', bokhylle: 'bøker', plante: 'planter', juletre: 'juletrær', garn: 'garn', sofa: 'sofaer', klokke: 'klokker', neon: 'neonlys' }[m]}` : `Kommer dag ${dag}`}</span></div>`).join('')}</div><aside class="blad"></aside>`;
  tegnBlad();
};
const tegnBlad = () => {
  const k = valgtKatt, e = $('.blad'); $$('.album button').forEach((b) => b.classList.toggle('paa', b.dataset.g === `katt:${k}`));
  if (!k) { e.innerHTML = '<div class="tom"><h2>Ingen katter ennå</h2><p>Server en gjest i kafeen, så dukker den opp her.</p></div>'; return; }
  const n = nivaa(k), gv = S.gaver.find((x) => x[0] === k), igjen = n < 5 ? NIVAA[n] - (S.venn[k] || 0) : 0, F = RETTER[KATT[k].fav];
  e.innerHTML = `<div class="topp"><h2>${K[k].navn}</h2>${hjerter(n, 5, 28)}</div><button class="helkatt" data-g="klapp:${k}" aria-label="Klapp ${K[k].navn}"><svg viewBox="-10 -16 230 286" class="pust">${katt(k, {})}</svg></button><div class="fakta"><p>${KATT[k].om}</p><div class="fav"><span>Favoritten</span>${rett(KATT[k].fav, eksempel(KATT[k].fav), '92px')}<b>${F.navn}</b></div></div><div class="venn">${gv ? mobelbilde(gv[1], 70) : hjerte(48, '#F0689B')}<div><b>${n === 5 ? 'Bestevenner!' : 'På vei til å bli venner'}</b><span>${gv ? `${K[k].navn} ga deg ${enEt(gv[1])}.` : igjen === 1 ? 'Ett godt besøk til neste hjerte.' : `${igjen} gode besøk til neste hjerte.`}</span></div></div>`;
};
const klapp = (e, k) => { Lyd.spill(Math.random() < 0.5 ? 'male' : 'mjau', stemme(k)); const [x, y] = midt(e); regn(x, y - 20, hjerte(24, '#F0509A'), 4); const s = $('.pust', e); if (s && !e.classList.contains('sov')) { s.innerHTML = katt(k, { mood: 'glad' }); setTimeout(() => { if (s.isConnected) s.innerHTML = katt(k, {}); }, 1100); } };

/* ---------- knapper ---------- */
const pause = () => dialog(`<h2>Pause</h2>${knapp('lukk', 'Spill videre', 'stor')}${knapp('lydbryter', `${ik(I.lyd)}<span>Lyd: ${S.lyd ? 'på' : 'av'}</span>`, 'stor lilla')}${knapp('forside', 'Til forsiden', 'stor lilla')}${knapp('nyttspm', 'Begynn på nytt', 'liten')}`);
const GJOR = {
  spill: () => { S.startet = true; lagre(); Lyd.start(); Lyd.spill('klokke'); vis('kafe'); },
  pause, lukk, forside: () => { lukk(); vis('start'); },
  lydbryter: (_, e) => { S.lyd = !S.lyd; lagre(); $('span', e).textContent = `Lyd: ${S.lyd ? 'på' : 'av'}`; Lyd.spill('plopp'); },
  nyttspm: () => { dialogKo = [`<h2>Vil du begynne på nytt?</h2><p>Da forsvinner myntene, møblene og kattene du har funnet.</p>${knapp('lukk', 'Nei, behold kafeen', 'stor')}${knapp('nytt', 'Ja, begynn på nytt', 'stor lilla')}`]; visDialog(); },
  nytt: () => { const lyd = S.lyd; S = { ...nyttSpill(), lyd }; G = L = null; valgtKatt = 'tarzan'; lagre(); dialogKo = []; visDialog(); vis('start'); },
  innred: () => { Lyd.spill('trykk'); vis('innred'); }, bok: () => { Lyd.spill('trykk'); vis('bok'); }, tilkafe: () => { if (P) { if (P.ny) P = null; else fullfor(); } Lyd.spill('trykk'); vis('kafe'); }, tilbake: () => { L = null; Lyd.spill('trykk'); vis('kafe'); },
  velg: (i) => { const s = G.sete[+i]; if (!s) return; if (s.fase === 'vent') { const for_ = G.valgt; G.valgt = +i; if (for_ !== +i) { tegnSete(for_); tegnSete(+i); } } Lyd.spill('mjau', stemme(s.k)); },
  lag: velgRett, last: (d) => { Lyd.spill('nei'); si(`Denne kommer på menyen dag ${d}.`); },
  steg: (i) => { L.steg = +i; Lyd.spill('trykk'); tegnLag(); }, a: (k) => velgSteg('a', k), b: (k) => velgSteg('b', k),
  p: (k) => { const har = L.p.includes(k); L.p = har ? L.p.filter((x) => x !== k) : [...L.p, k]; Lyd.spill(har ? 'av' : 'plopp'); tegnLag(har ? null : k); }, server,
  nestedag: nesteDag, grp: (k) => { gruppe = k; $('.varer').scrollLeft = 0; Lyd.spill('trykk'); tegnVarer(); }, vare, stil,
  snu: () => { P.f = P.f ? 0 : 1; Lyd.spill('trykk'); tegnTing(); }, sett: () => fullfor(),
  angre: () => { if (!P.ny) S.mobler.find((m) => m.id === P.id).bort = 1; P = null; lagre(); Lyd.spill('av'); tegnTing(); tegnKatter(); tegnVarer(); },
  katt: (k) => { valgtKatt = k; Lyd.spill('mjau', stemme(k)); tegnBlad(); $('.blad').scrollIntoView?.({ block: 'nearest' }); }, klapp: (k, e) => klapp(e, k),
};
const SKJERM = { start, kafe, lag: lagSkjerm, kveld, innred, bok };
document.addEventListener('click', (e) => { const b = e.target.closest('[data-g]'); if (!b || b.disabled) return; const [n, a] = b.dataset.g.split(':'); GJOR[n]?.(a, b); });
document.addEventListener('touchstart', () => {}, { passive: true });
document.addEventListener('gesturestart', (e) => e.preventDefault());
document.addEventListener('contextmenu', (e) => e.preventDefault());
document.addEventListener('visibilitychange', () => { if (document.hidden) { lagre(); Lyd.stille(); } });
let sistStr = '';
const nyStr = () => { const n = `${app.clientWidth}x${app.clientHeight}`; if (n === sistStr || !app.clientWidth) return; const forste = !sistStr; sistStr = n; if (forste) return; if (skjerm === 'kafe') tegnScene(); else if (skjerm === 'lag') tegnFliser(); else if (skjerm === 'innred') tegnRom(); else if (skjerm !== 'bok') SKJERM[skjerm](); };
new ResizeObserver(nyStr).observe(app);
vis('start');
document.fonts?.ready.then(() => { if (skjerm === 'start') start(); });
if ('serviceWorker' in navigator && location.protocol === 'https:' && !/claude/.test(location.hostname)) navigator.serviceWorker.register('sw.js').catch(() => {});
