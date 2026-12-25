// Skjermene: tegneboka, tegnebordet og fargeleggingsarket. Selve tegningen skjer i motor.js.
{
const $ = (q, el = document) => el.querySelector(q), $$ = (q, el = document) => [...el.querySelectorAll(q)];
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
const app = $('#app'), dlg = $('#dlg');
const IK = {
  tilbake: 'M15 5l-7 7 7 7', angre: 'M9 5L4 10l5 5M4 10h10a5.500 5.500 0 0 1 0 11h-3', gjenta: 'M15 5l5 5-5 5M20 10H10a5.500 5.500 0 0 0 0 11h3', speil: 'M12 3v18M8 7L3 17h5zM16 7l5 10h-5z', fyll: 'M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z',
  pluss: 'M12 5v14M5 12h14', ny: 'M20 11a8 8 0 1 0-2.300 5.700M20 5v6h-6', laas: 'M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3', lukk: 'M6 6l12 12M18 6L6 18', bok: 'M12 6c-2-1.700-5-2-8-1.500v14c3-.5 6-.2 8 1.500 2-1.700 5-2 8-1.500v-14C17 4 14 4.300 12 6zM12 6v14',
  bilde: 'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M15.500 9.500h.01', kamera: 'M4 8h3l2-3h6l2 3h3v11H4zM12 16.500a3.200 3.200 0 1 0 0-6.400 3.200 3.200 0 0 0 0 6.400', del: 'M12 15V4M8 7.500L12 3.500l4 4M6 11H5v9h14v-9h-1', slett: 'M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13', dra: 'M8 7l-5 5 5 5M16 7l5 5-5 5',
};
const ik = (n, s = 24) => `<svg class="ik" width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true"><path d="${IK[n]}"/></svg>`;
const LOGO = '<svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true"><path d="M21 3C32 1 33 9 38 13 45 19 41 27 36 30 33 33 34 41 26 41 20 41 19 36 13 35 4 34 1 27 4 20 7 14 10 5 21 3Z" fill="#FF7F4D"/><path d="M38 13C45 19 41 27 36 30 33 33 34 41 26 41 20 41 19 36 13 35 26 34 36 26 38 13Z" fill="#E2583A"/><circle cx="6" cy="39" r="3" fill="#FF7F4D"/><circle cx="16" cy="19" r="2.800" fill="#0A1F4D"/><circle cx="27" cy="19" r="2.800" fill="#0A1F4D"/><path d="M16 26q5.500 5 11 0" fill="none" stroke="#0A1F4D" stroke-width="2.600" stroke-linecap="round"/></svg>';
const FARGER = [['#F4476B', 'Rød'], ['#FF9A3D', 'Oransje'], ['#FFD23F', 'Gul'], ['#7CC656', 'Lysegrønn'], ['#1F9A6D', 'Grønn'], ['#4FC3E0', 'Turkis'], ['#2E6FE0', 'Blå'], ['#7A54D9', 'Lilla'], ['#FF93B4', 'Rosa'], ['#F6CBA6', 'Lys brun'], ['#A9683A', 'Brun'], ['#FFFFFF', 'Hvit'], ['#9AA7C7', 'Grå'], ['#1E2A5A', 'Mørkeblå']];
const ARK = [['#141B4D', 'Natt'], ['#FFFFFF', 'Hvitt'], ['#FFE3EA', 'Rosa'], ['#D9F2E4', 'Mint']];
const IDEER = ['et dyr på ferie', 'en katt som er konge', 'et hus i et tre', 'verdens høyeste kake', 'en rev på skateboard', 'en by under vann', 'et romskip fullt av is', 'en drage som er redd for mus', 'hagen til en mus', 'et monster som er snilt', 'en fisk med hatt', 'det du ser ut av vinduet', 'en fest på månen', 'et tre med rare frukter', 'en katt som lager pannekaker', 'en regnbue om natta', 'drømmerommet ditt', 'en ugle med briller', 'et slott av godteri', 'en hval i badekaret', 'en blomst som er større enn et hus', 'familien din som superhelter', 'en snømann på stranda', 'et dyr ingen har sett før', 'en buss med vinger', 'en bamse på fjelltur', 'skolen i år 3000', 'en hemmelig hule', 'to venner i regnet', 'en pizza med alt du liker'];
const EKSEMPLER = [['kattunge', 'Kattunge med lue'], ['valper', 'Valper'], ['lagune', 'Lagunen'], ['skater', 'Skater'], ['mandala', 'Mandala']];
const egenSide = location.protocol === 'https:' && window.top === window;

const S = { tegninger: [], ferdige: [], bruk: {}, varig: true, ide: 0, tegnet: null, tavle: null, sett: 'mine', skuff: false, foto: null, slettet: new Set() };
const V = { verktoy: 'tusj', farge: '#F4476B', str: 1, stemplStr: 0.45 }; // sist brukt
const ny = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h });
const lagreKv = (id, verdi) => Lager.lagre('kv', { id, verdi }).catch(() => {});
const url = (t) => t.url ??= URL.createObjectURL(new Blob([t.mini], { type: 'image/jpeg' }));
const fraData = (d) => Uint8Array.from(atob(d.slice(d.indexOf(',') + 1)), (c) => c.charCodeAt(0)).buffer;
// toBlob venter på ledig tid og kan bli hengende når siden er opptatt. Da tas bildet direkte.
const buffer = (c, type, q) => new Promise((ok, feil) => {
  let svart = false; const nod = setTimeout(() => { svart = true; try { ok(fraData(c.toDataURL(type, q))); } catch (e) { feil(e); } }, 1500);
  c.toBlob((b) => { if (svart) return; svart = true; clearTimeout(nod); b ? b.arrayBuffer().then(ok, feil) : feil(new Error('bilde')); }, type, q);
});
const tilBilde = (buf, type) => new Promise((ok, feil) => { const im = new Image(), u = URL.createObjectURL(new Blob([buf], { type })); im.onload = () => { ok(im); setTimeout(() => URL.revokeObjectURL(u), 1000); }; im.onerror = () => feil(new Error('bilde')); im.src = u; });
const lastSrc = (src) => new Promise((ok, feil) => { const im = new Image(); im.onload = () => ok(im); im.onerror = () => feil(new Error('bilde')); im.src = src; });
const ant = (n, en, flere) => n + ' ' + (n === 1 ? en : flere);

// ---- dialoger
let dlgSvar = null;
function dialog(html, klasse = '') { dlg.className = klasse; dlg.innerHTML = html; if (!dlg.open) dlg.showModal(); return new Promise((ok) => { dlgSvar = ok; }); }
function lukkDlg(v) { const f = dlgSvar; dlgSvar = null; if (dlg.open) dlg.close(); f?.(v); }
dlg.addEventListener('click', (e) => { if (e.target === dlg) return lukkDlg(null); const b = e.target.closest('[data-svar]'); if (b) lukkDlg(b.dataset.svar); });
dlg.addEventListener('cancel', (e) => { e.preventDefault(); lukkDlg(null); });
const beskjed = (t, p) => dialog(`<h2>${esc(t)}</h2><p>${esc(p)}</p><div class="rad slutt"><button class="knapp" data-svar="ok">Ok</button></div>`);

// ---- tegneboka
function hjem() {
  app.className = 'side'; const t = S.tegninger, siste = t[0];
  const start = (id, bilde, navn, om) => `<button type="button" class="start" data-start="${id}">${bilde}<span><b>${navn}</b><small>${om}</small></span></button>`;
  app.innerHTML = `<header class="topp"><span class="logo">${LOGO}Klatt</span>${t.length ? `<span class="pille">${ik('bok')}${ant(t.length, 'tegning', 'tegninger')}</span>` : ''}</header>
<main class="hjem">${S.varig ? '' : '<p class="varsel">Denne nettleseren kan ikke ta vare på tegningene. De forsvinner når du lukker siden.</p>'}
<div class="helt"><div class="forside"><img src="${siste ? url(siste) : 'img/ballong.jpg'}" alt="${siste ? esc(siste.navn) : 'En katt i luftballong over et landskap'}">
<div class="stripe"><h1>${siste ? esc(siste.navn) : 'Hva vil du tegne i dag?'}</h1><button type="button" class="knapp" ${siste ? `data-apne="${esc(siste.id)}"` : 'data-start="blank"'}>${siste ? 'Tegn videre' : 'Begynn'}</button></div></div>
<div class="starter">${start('blank', `<i class="blank">${ik('pluss', 40)}</i>`, 'Blankt ark', 'Tegn akkurat det du vil')}${start('speil', '<img src="img/speil.jpg" alt="">', 'Speiltegning', 'Én strek blir til mange')}${start('foto', '<img src="img/fargelegg.jpg" alt="">', 'Fargelegg et bilde', 'Lag ark av dine egne bilder')}</div></div>
<div class="ide"><img src="${STEMPLER.src('hval')}" alt=""><p><b>Trenger du en idé?</b> <span id="ide">Tegn ${esc(IDEER[S.ide])}.</span></p><button type="button" class="knapp blaa" data-ide>${ik('ny', 22)}Ny idé</button></div>
${t.length > 1 ? `<section><h2>Mine tegninger</h2><div class="hylle">${t.slice(1).map((d) => `<button type="button" data-apne="${esc(d.id)}"><img src="${url(d)}" alt="" loading="lazy"><b>${esc(d.navn)}</b></button>`).join('')}</div></section>` : ''}
${egenSide && !matchMedia('(display-mode: standalone)').matches && !navigator.standalone ? '<p class="tips">Trykk på Del i Safari og velg «Legg til på Hjem-skjerm», så blir Klatt en egen app. Gjør det før du begynner å tegne.</p>' : ''}</main>`;
}

// ---- nytt ark
const format = (r) => r > 1.55 ? [2112, 1152] : r > 1.12 ? [1824, 1368] : r > 0.88 ? [1536, 1536] : [1224, 1632];
const skjermForm = () => { const b = innerWidth, h = innerHeight; return format((b - 40) / Math.max(200, h - (b > h ? 240 : 330)) > 1.05 ? 1.8 : 0.7); };
const nyId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const nyttNavn = (n) => { const brukt = new Set(S.tegninger.map((t) => t.navn)); if (!brukt.has(n) && !/^Tegning$/.test(n)) return n; for (let i = 1; ; i++) if (!brukt.has(`${n} ${i}`)) return `${n} ${i}`; };
function nytt(o) { const [w, h] = o.str ?? skjermForm(); return apneTavle({ id: nyId(), navn: nyttNavn(o.navn ?? 'Tegning'), w, h, ark: o.ark ?? '#FFFFFF', speil: o.speil ?? 0, linjer: true, type: o.type ?? 'fri', ny: true }, null, o.strek ?? null); }
async function apne(id) {
  const t = S.tegninger.find((x) => x.id === id); if (!t) return; await koe.catch(() => {});
  try { const lag = await tilBilde(t.lag, 'image/png'); let strek = null; if (t.strek) { const im = await tilBilde(t.strek, 'image/png'); strek = ny(t.w, t.h); strek.getContext('2d').drawImage(im, 0, 0, t.w, t.h); } apneTavle(t, lag, strek); }
  catch { beskjed('Tegningen vil ikke åpne seg', 'Prøv en gang til. Hvis det ikke hjelper, lukk Klatt helt og åpne på nytt.'); }
}

// ---- tegnebordet
const fargeKnapper = () => FARGER.map(([c, n]) => `<button type="button" class="farge${c === '#1E2A5A' ? ' mork' : ''}" data-farge="${c}" aria-label="${n}" style="--c:${c}"></button>`).join('');
const strKnapper = () => ['Tynn', 'Middels', 'Tykk'].map((n, i) => `<button type="button" data-str="${i}" aria-label="${n} strek"><i></i></button>`).join('');
const speilvalg = () => `<h2>Speil</h2><div class="felter">${[2, 4, 8, 12].map((n) => `<button type="button" data-speil="${n}"><svg viewBox="-21 -21 42 42" aria-hidden="true"><circle r="18"/>${Array.from({ length: n / 2 }, (_, i) => `<path d="M0-18V18" transform="rotate(${i * 360 / n})"/>`).join('')}</svg>${n} felt</button>`).join('')}</div>`;
const arkvalg = (strek) => `${strek ? '' : `<h2>Ark</h2><div class="arkene">${ARK.map(([c, n]) => `<button type="button" data-ark="${c}"><i style="background:${c}"></i>${n}</button>`).join('')}</div>`}<label class="kryss"><input type="checkbox" id="linjer">Vis linjer</label>`;
function apneTavle(t, lag, strek) {
  S.skuff = false; S.sett = 'mine'; app.className = 'tegn'; const side = t.type === 'speil';
  app.innerHTML = `<header class="linje"><button type="button" class="ikon" data-tilbake aria-label="Tilbake til tegneboka">${ik('tilbake')}</button><h1>${esc(t.navn)}</h1>
<button type="button" class="ikon" data-angre aria-label="Angre">${ik('angre')}</button><button type="button" class="ikon" data-gjenta aria-label="Gjør om">${ik('gjenta')}</button>
<button type="button" class="knapp blaa bryter" data-fyll aria-label="Fyll">${ik('fyll', 22)}<span>Fyll</span></button><button type="button" class="knapp blaa bryter" data-speilknapp aria-label="Speil">${ik('speil', 22)}<span>Speil</span></button><button type="button" class="knapp" data-ferdig>Ferdig</button></header>
<div class="midt${side ? ' med-paneler' : ''}">${side ? `<section class="panel">${speilvalg()}</section>` : ''}<div class="felt"></div>${side ? `<section class="panel">${arkvalg(strek)}</section>` : ''}<div class="sprett" hidden>${speilvalg()}<button type="button" class="av" data-speil="0">Uten speil</button>${arkvalg(strek).replace('id="linjer"', 'id="linjer2"')}</div></div>
<div class="brett"><div class="penner" role="group" aria-label="Penner"></div><div class="str" role="group" aria-label="Tykkelse">${strKnapper()}</div><button type="button" class="strbytt" data-strbytt aria-label="Bytt tykkelse"><i></i></button><div class="farger" role="group" aria-label="Farger">${fargeKnapper()}</div><button type="button" class="stknapp" data-skuff><img src="${STEMPLER.src('stjerne')}" alt="">Stempler</button></div>
<div class="skuff" hidden></div>`;
  S.tegnet = t; S.endret = false;
  S.tavle = lagTavle($('.felt', app), { w: t.w, h: t.h, ark: t.ark, speil: t.speil, linjer: t.linjer !== false, tegning: lag, strek, endret: vedEndring, stempelEndret: (n) => { S.bruk[n] = (S.bruk[n] ?? 0) + 1; lagreKv('bruk', S.bruk); } });
  S.tavle.velg({ ...V }); S.strek = strek; S.sisteSpeil = t.speil || 8;
  visValg();
}
let lagretid = 0;
function vedEndring() { S.endret = true; visAngre(); clearTimeout(lagretid); lagretid = setTimeout(() => lagre().catch(() => {}), 1600); }
function visAngre() { const T = S.tavle; if (!T) return; $('[data-angre]', app).disabled = !T.kanAngre(); $('[data-gjenta]', app).disabled = !T.kanGjenta(); }
function visValg() {
  const T = S.tavle, s = T.st, paa = (el, v) => el.setAttribute('aria-pressed', v);
  $('.penner', app).innerHTML = PENNER.map(([p, n]) => `<button type="button" data-penn="${p}" aria-label="${n}" aria-pressed="${!s.fyll && !s.stempel && p === s.verktoy}">${pennSvg(p, s.farge)}</button>`).join('');
  $$('[data-farge]', app).forEach((b) => paa(b, b.dataset.farge === s.farge)); $$('[data-str]', app).forEach((b) => paa(b, +b.dataset.str === s.str));
  $('.strbytt i', app).style.setProperty('--s', [10, 18, 28][s.str] + 'px');
  $$('[data-speil]', app).forEach((b) => paa(b, +b.dataset.speil === s.speil)); $$('[data-ark]', app).forEach((b) => paa(b, b.dataset.ark === s.ark));
  $$('.kryss input', app).forEach((i) => { i.checked = s.linjer; });
  paa($('[data-fyll]', app), s.fyll); paa($('[data-speilknapp]', app), s.speil > 0);
  app.classList.toggle('stempler', S.skuff); $('.skuff', app).hidden = !S.skuff; visAngre();
}
const aapent = (s) => !s.krav || S.ferdige.length >= s.krav;
const mine = () => { const brukt = Object.entries(S.bruk).filter(([n]) => STEMPLER.finnes(n)).sort((a, b) => b[1] - a[1]).map(([n]) => n); return [...new Set([...brukt.slice(0, 8), ...STEMPLER.start])].slice(0, 16); };
function visSkuff() {
  const s = S.tavle.st, sett = STEMPLER.sett.find((x) => x.id === S.sett), alle = sett ? sett.alle : (S.mine ??= mine()), laast = sett && !aapent(sett), el = $('.skuff', app), rull = $('.faner', el)?.scrollLeft ?? 0;
  el.innerHTML = `<div class="skufftopp"><div class="faner" role="group" aria-label="Stempelsett">${[{ id: 'mine', navn: 'Mine favoritter' }, ...STEMPLER.sett].map((x) => `<button type="button" data-sett="${x.id}" aria-pressed="${x.id === S.sett}">${aapent(x) ? '' : ik('laas', 18)}${x.navn}</button>`).join('')}</div><button type="button" class="ikon" data-lukkskuff aria-label="Lukk stempler">${ik('lukk')}</button></div>
<div class="skuffinn"><div class="stemplene${laast ? ' laast' : ''}">${alle.map((n) => `<button type="button" data-stempel="${n}" aria-label="${STEMPLER.navn[n]}" aria-pressed="${n === s.stempel}" ${laast ? 'disabled' : ''}><img src="${STEMPLER.src(n)}" alt=""></button>`).join('')}</div>
<div class="stvalg">${laast ? `<p><b>${sett.navn} er låst.</b> Gjør ferdig ${ant(sett.krav - S.ferdige.length, 'tegning', 'tegninger')} til, så åpner det seg.</p>` : `<label class="skala"><span>Størrelse</span><input type="range" id="ststr" min="0" max="100" value="${Math.round(s.stemplStr * 100)}"></label><button type="button" class="stro" data-stro aria-pressed="${s.stro}"><svg width="46" height="40" viewBox="0 0 46 40" aria-hidden="true"><circle cx="8" cy="9" r="4"/><circle cx="22" cy="6" r="3"/><circle cx="36" cy="12" r="5"/><circle cx="14" cy="24" r="5"/><circle cx="29" cy="26" r="3.500"/><circle cx="41" cy="31" r="3"/><circle cx="7" cy="35" r="3"/></svg><span><b>Strø stempler</b><small>Dra fingeren over arket</small></span></button>`}</div></div>`;
  $('.faner', el).scrollLeft = rull;
}
function skuff(paa) { S.skuff = paa; S.mine = null; if (paa) { const n = S.tavle.st.stempel ?? mine()[0]; STEMPLER.last(n).catch(() => {}); S.tavle.velg({ stempel: n, fyll: false }); visSkuff(); } else S.tavle.velg({ stempel: null, stro: false }); visValg(); }

// ---- lagring: ett om gangen, og alltid med det siste som er tegnet
let koe = Promise.resolve();
function lagre() {
  clearTimeout(lagretid); const T = S.tavle, t = S.tegnet; if (!T || !t || !S.endret) return koe;
  S.endret = false; const lag = T.lag(), mini = T.sammen(1300), strek = S.strek, st = T.st;
  if (t.url?.startsWith('blob:')) { const u = t.url; setTimeout(() => URL.revokeObjectURL(u), 5000); }
  // Tegneboka kan vises med en gang, mens selve lagringen går ferdig i bakgrunnen
  Object.assign(t, { ark: st.ark, speil: st.speil, linjer: st.linjer, endret: Date.now(), url: mini.toDataURL('image/jpeg', 0.86) }); mini.width = 0; t.mini = fraData(t.url); delete t.ny;
  S.tegninger = [t, ...S.tegninger.filter((x) => x.id !== t.id)].sort((x, y) => y.endret - x.endret);
  koe = koe.catch(() => {}).then(async () => {
    t.lag = await buffer(lag, 'image/png'); lag.width = 0; if (strek && !t.strek) t.strek = await buffer(strek, 'image/png');
    if (S.slettet.has(t.id)) return; const { url: _, ...post } = t; await Lager.lagre('tegninger', post);
  });
  koe.catch(() => { if (!S.advart) { S.advart = true; beskjed('Tegningen ble ikke lagret', 'Det kan være lite plass på enheten. Slett noen gamle tegninger, og prøv igjen.'); } });
  return koe;
}
function lukkTavle() { const T = S.tavle; if (!T) return; T.fest(); lagre().catch(() => {}); T.lukk(); S.tavle = S.tegnet = S.strek = null; }
addEventListener('pagehide', () => lagre().catch(() => {})); document.addEventListener('visibilitychange', () => { if (document.hidden) lagre().catch(() => {}); });

// ---- ferdig
async function del(c, navn) {
  const blob = new Blob([await buffer(c, 'image/png')], { type: 'image/png' }), filnavn = (navn.replace(/[^\wæøåÆØÅ -]/g, '').trim() || 'Tegning') + '.png', fil = new File([blob], filnavn, { type: 'image/png' });
  if (window.claude?.use) { const d = await window.claude.use('downloads'); if (d) { try { await d.save({ filename: filnavn, data: blob }); } catch {} return; } }
  if (navigator.canShare?.({ files: [fil] })) { try { await navigator.share({ files: [fil] }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: filnavn }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
async function ferdig() {
  const T = S.tavle, t = S.tegnet; T.fest(); if (S.skuff) skuff(false);
  const tom = t.ny && !S.endret; if (tom) { lukkTavle(); return hjem(); }
  let nyeSett = []; if (!S.ferdige.includes(t.id)) { const foer = STEMPLER.sett.filter(aapent); S.ferdige.push(t.id); lagreKv('ferdige', S.ferdige); nyeSett = STEMPLER.sett.filter((s) => aapent(s) && !foer.includes(s)); }
  const c = T.sammen(), vis = T.sammen(900), neste = STEMPLER.sett.find((s) => !aapent(s));
  const svar = dialog(`<div class="ramme"><img id="visning" alt="Tegningen din"></div><label class="navn"><span>Hva heter tegningen?</span><input id="navn" type="text" maxlength="40" autocomplete="off" value="${esc(t.navn)}"></label>
${nyeSett.map((s) => `<div class="nytt"><div>${s.alle.slice(0, 5).map((n) => `<img src="${STEMPLER.src(n)}" alt="">`).join('')}</div><p><b>Du har åpnet ${s.navn}!</b> ${s.alle.length} nye stempler venter på deg.</p></div>`).join('')}
${!nyeSett.length && neste ? `<p class="neste">${ant(neste.krav - S.ferdige.length, 'tegning', 'tegninger')} til, så åpnes stempelsettet ${neste.navn}.</p>` : ''}
<div class="rad"><button type="button" class="knapp stille" id="del">${ik('del', 22)}Del eller lagre</button><button type="button" class="knapp stille" data-svar="slett">${ik('slett', 22)}Slett</button><button type="button" class="knapp" data-svar="bok" autofocus>Til tegneboka</button></div><button type="button" class="ikon kryssut" data-svar="mer" aria-label="Tegn mer">${ik('lukk')}</button>`, 'ferdig');
  $('#visning').src = vis.toDataURL('image/jpeg', 0.86);
  $('#del').onclick = () => del(c, $('#navn')?.value || t.navn).catch(() => {});
  const inn = $('#navn'); inn.oninput = () => { const n = inn.value.trim(); if (n && n !== t.navn) { t.navn = n; S.endret = true; $('.linje h1', app).textContent = n; } };
  inn.onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); inn.blur(); } };
  const v = await svar; c.width = vis.width = 0;
  if (v === 'bok') { lukkTavle(); hjem(); }
  else if (v === 'slett') {
    const ja = await dialog(`<h2>Vil du slette ${esc(t.navn)}?</h2><p>Den kan ikke hentes tilbake.</p><div class="rad slutt"><button type="button" class="knapp stille" data-svar="nei">Behold den</button><button type="button" class="knapp" data-svar="ja">Slett</button></div>`);
    if (ja === 'ja') { S.endret = false; clearTimeout(lagretid); S.slettet.add(t.id); T.lukk(); S.tavle = S.tegnet = S.strek = null; S.tegninger = S.tegninger.filter((x) => x.id !== t.id); hjem(); await koe.catch(() => {}); await Lager.slett('tegninger', t.id).catch(() => {}); }
  } else lagre().catch(() => {});
}

// ---- fargeleggingsark av et bilde
async function foto(kilde, navn) {
  let im; try { im = typeof kilde === 'string' ? await lastSrc(kilde) : kilde; } catch { return beskjed('Bildet kunne ikke åpnes', 'Prøv et annet bilde.'); }
  const [w, h] = format(im.naturalWidth / im.naturalHeight), b = ny(w, h), k = Math.max(w / im.naturalWidth, h / im.naturalHeight), g = b.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.imageSmoothingQuality = 'high';
  g.drawImage(im, (w - im.naturalWidth * k) / 2, (h - im.naturalHeight * k) / 2, im.naturalWidth * k, im.naturalHeight * k);
  if (S.foto) S.foto.bilde.width = 0; S.foto = { bilde: b, navn, w, h, lag: lagStreker(b, w, h), mengde: S.foto?.mengde ?? 0.6, del: 0.47 };
  app.className = 'foto'; app.innerHTML = `<header class="linje"><button type="button" class="ikon" data-tilbake aria-label="Tilbake til tegneboka">${ik('tilbake')}</button><h1>Lag et fargeleggingsark</h1></header>
<div class="fotofelt"><div class="foer" style="aspect-ratio:${w}/${h};--f:${w / h}"><div class="bildet"></div><button type="button" class="drag" aria-label="Dra for å sammenligne">${ik('dra', 30)}</button></div></div>
<div class="fotovalg"><button type="button" class="knapp blaa" data-bytt>${ik('bilde', 22)}Bytt bilde</button><button type="button" class="knapp blaa" data-kamera>${ik('kamera', 22)}Ta bilde</button><label class="skala"><span>Hvor mange streker?</span><span class="ender"><small>Få</small><input type="range" id="mengde" min="0" max="100" value="${S.foto.mengde * 100}"><small>Mange</small></span></label><button type="button" class="knapp stor" data-startfarge>Start fargelegging</button></div>`;
  $('.bildet', app).append(b); visStreker(); const F = $('.foer', app), sett = () => F.style.setProperty('--d', S.foto.del * 100 + '%'); sett();
  F.onpointerdown = (e) => { e.preventDefault(); F.setPointerCapture(e.pointerId); F.onpointermove(e); }; F.onpointermove = (e) => { if (!F.hasPointerCapture(e.pointerId)) return; const r = F.getBoundingClientRect(); S.foto.del = Math.max(0.02, Math.min(0.98, (e.clientX - r.left) / r.width)); sett(); };
  $('.drag', app).onkeydown = (e) => { const d = { ArrowLeft: -0.05, ArrowRight: 0.05 }[e.key]; if (d) { S.foto.del = Math.max(0.02, Math.min(0.98, S.foto.del + d)); sett(); } };
}
function visStreker() { const f = S.foto; if (f.strek) f.strek.width = 0; f.strek = f.lag(f.mengde); $('.foer .strek', app)?.remove(); f.strek.className = 'strek'; $('.foer', app).prepend(f.strek); }
const byttBilde = async () => {
  const v = await dialog(`<h2>Velg et bilde</h2><div class="eks">${EKSEMPLER.map(([id, n]) => `<button type="button" data-svar="${id}"><img src="img/${id}.jpg" alt=""><b>${n}</b></button>`).join('')}<button type="button" id="egne"><i class="blank">${ik('bilde', 36)}</i><b>Dine bilder</b></button></div><div class="rad slutt"><button type="button" class="knapp stille" data-svar="">Avbryt</button></div>`, 'bred');
  const e = EKSEMPLER.find((x) => x[0] === v); if (e) foto(`img/${e[0]}.jpg`, e[1]);
};
dlg.addEventListener('click', (e) => { if (e.target.closest('#egne')) { $('#fil').click(); lukkDlg(null); } });
for (const id of ['#fil', '#kamera']) $(id).addEventListener('change', async (e) => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; const u = URL.createObjectURL(f); await foto(u, 'Mitt bilde'); setTimeout(() => URL.revokeObjectURL(u), 2000); });

// ---- trykk
const kladd = (b, v) => b.dataset[v] !== undefined;
app.addEventListener('click', async (e) => {
  const sprett = $('.sprett', app); if (sprett && !sprett.hidden && !e.target.closest('.sprett,[data-speilknapp]')) sprett.hidden = true;
  const b = e.target.closest('button'); if (!b || b.disabled) return; const T = S.tavle, d = b.dataset;
  if (kladd(b, 'apne')) return apne(d.apne);
  if (kladd(b, 'ide')) { let n; do n = Math.floor(Math.random() * IDEER.length); while (n === S.ide); S.ide = n; $('#ide').textContent = `Tegn ${IDEER[n]}.`; return; }
  if (kladd(b, 'start')) { if (d.start === 'blank') return nytt({}); if (d.start === 'speil') return nytt({ type: 'speil', str: [1536, 1536], speil: 8, ark: '#141B4D', navn: 'Speiltegning' }); return foto('img/kattunge.jpg', 'Kattunge med lue'); }
  if (kladd(b, 'tilbake')) { if (T) lukkTavle(); if (S.foto) { S.foto.bilde.width = S.foto.strek.width = 0; S.foto = null; } return hjem(); }
  if (kladd(b, 'bytt')) return byttBilde(); if (kladd(b, 'kamera')) return $('#kamera').click();
  if (kladd(b, 'startfarge')) { const f = S.foto; S.foto = null; f.bilde.width = 0; f.strek.className = ''; return nytt({ type: 'farge', str: [f.w, f.h], strek: f.strek, navn: f.navn }); }
  if (!T) return;
  if (kladd(b, 'angre')) { T.angre(); return visAngre(); } if (kladd(b, 'gjenta')) { T.gjenta(); return visAngre(); }
  if (kladd(b, 'ferdig')) return ferdig();
  if (kladd(b, 'skuff')) return skuff(true); if (kladd(b, 'lukkskuff')) return skuff(false);
  if (kladd(b, 'sett')) { S.sett = d.sett; return visSkuff(); }
  if (kladd(b, 'stempel')) { STEMPLER.last(d.stempel).catch(() => {}); T.velg({ stempel: d.stempel }); $$('[data-stempel]', app).forEach((x) => x.setAttribute('aria-pressed', x === b)); return; }
  if (kladd(b, 'stro')) { T.velg({ stro: !T.st.stro }); b.setAttribute('aria-pressed', T.st.stro); return; }
  if (kladd(b, 'penn')) { V.verktoy = d.penn; T.velg({ verktoy: d.penn, fyll: false, stempel: null }); }
  else if (kladd(b, 'farge')) { V.farge = d.farge; T.velg({ farge: d.farge, ...(T.st.verktoy === 'visk' && !T.st.fyll && { verktoy: V.verktoy = 'tusj' }) }); }
  else if (kladd(b, 'str')) T.velg({ str: V.str = +d.str }); else if (kladd(b, 'strbytt')) T.velg({ str: V.str = (T.st.str + 1) % 3 });
  else if (kladd(b, 'fyll')) T.velg({ fyll: !T.st.fyll, stempel: null });
  else if (kladd(b, 'speil')) { T.velg({ speil: +d.speil }); if (+d.speil) S.sisteSpeil = +d.speil; vedEndring(); }
  else if (kladd(b, 'ark')) { T.velg({ ark: d.ark }); vedEndring(); }
  else if (kladd(b, 'speilknapp')) {
    if ($('.panel', app)?.offsetParent) { T.velg({ speil: T.st.speil ? 0 : S.sisteSpeil }); vedEndring(); }
    else { sprett.hidden = !sprett.hidden; if (!sprett.hidden && !T.st.speil) { T.velg({ speil: S.sisteSpeil }); vedEndring(); } }
  }
  if (kladd(b, 'fyll') && S.skuff) S.skuff = false;
  visValg();
});
app.addEventListener('input', (e) => { if (e.target.id === 'ststr') { V.stemplStr = e.target.value / 100; S.tavle.velg({ stemplStr: V.stemplStr }); } if (e.target.id === 'mengde') { S.foto.mengde = e.target.value / 100; S.fototid ??= setTimeout(() => { S.fototid = null; if (S.foto) visStreker(); }, 60); } });
app.addEventListener('change', (e) => { if (e.target.closest('.kryss')) { S.tavle.velg({ linjer: e.target.checked }); vedEndring(); visValg(); } });
addEventListener('keydown', (e) => { if (S.tavle && !dlg.open && (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); e.shiftKey ? S.tavle.gjenta() : S.tavle.angre(); visAngre(); } });
document.addEventListener('gesturestart', (e) => e.preventDefault()); // Safari: ingen klyping av hele siden
if (egenSide && 'serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});

(async () => {
  S.ide = Math.floor(Math.random() * IDEER.length); app.innerHTML = '<p class="laster">Åpner tegneboka</p>';
  try { S.varig = await Lager.start(); S.tegninger = (await Lager.alle('tegninger')).sort((a, b) => b.endret - a.endret); for (const { id, verdi } of await Lager.alle('kv')) S[id] = verdi; } catch { S.varig = false; }
  hjem();
})();
}
