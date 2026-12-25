// Skjermer, bilder og fremgang. Motoren bak selve spillet ligger i motor.js.
{
const $ = (q, el = document) => el.querySelector(q), $$ = (q, el = document) => [...el.querySelectorAll(q)];
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
const app = $('#app'), dlg = $('#dlg');
const IK = {
  tilbake: 'M15 5l-7 7 7 7', frem: 'M9 5l7 7-7 7', opp: 'M12 16V4M7 9l5-5 5 5M4 16v4h16v-4', kamera: 'M4 8h3l2-3h6l2 3h3v11H4zM12 16.5a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4',
  oye: 'M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6', hint: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.6.5.9 1.1.9 1.9h5.4c0-.8.3-1.400.9-1.900A6 6 0 0 0 12 3z',
  kant: 'M4 4h16v16H4zM8.5 8.5h7v7h-7z', zoom: 'M10.500 17a6.500 6.500 0 1 0 0-13 6.500 6.500 0 0 0 0 13zM15.500 15.500L21 21M10.500 8v5M8 10.500h5', pause: 'M8 5v14M16 5v14',
  pluss: 'M12 5v14M5 12h14', bilder: 'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M15.5 9.5h.01',
  hake: 'M5 12.500l4.500 4.500L19 7.500', laas: 'M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3', pil: 'M5 12h14M13 6l6 6-6 6', slett: 'M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13', lyd: 'M4 9.500v5h4l5 4v-13l-5 4zM16.500 9a4.500 4.500 0 0 1 0 6', stille: 'M4 9.500v5h4l5 4v-13l-5 4zM17 9.500l4 5M21 9.500l-4 5',
};
const ik = (n, s = 24) => `<svg class="ik" width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true"><path d="${IK[n]}"/></svg>`;
const stj = (paa = true, s = 22) => `<svg class="stj ${paa ? 'paa' : ''}" width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.900 6 6.600.900-4.800 4.600 1.200 6.500L12 17.500l-5.900 3.100 1.200-6.500L2.500 9.500l6.600-.900z"/></svg>`;
const LOGO = '<svg width="32" height="32" viewBox="0 0 30 30" aria-hidden="true"><path d="M3 9h7.500c1 0 1.200-1 .7-1.700a3.700 3.700 0 1 1 5.900 0c-.5.700-.3 1.700.7 1.700H24v19H3v-6.500c0-1 1-1.200 1.700-.7a3.300 3.300 0 1 0 0-5.300c-.7.500-1.700.300-1.700-.7z" fill="#FF7F4D"/></svg>';
const tid = (s) => { s = Math.floor(s); const m = Math.floor(s / 60); return String(m).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
const ant = (n, en, flere) => n + ' ' + (n === 1 ? en : flere);

const S = { egne: [], spill: [], beste: {}, utseende: { ...STANDARD }, lyd: true, varig: true, klar: false, skjulInstaller: false, skjerm: 'hjem', oppsett: null, aktiv: null, resultat: null };
let motor = null;
const stjerner = () => Regler.tell(S.beste);

// ---- bilder
const cache = new Map();
const bildeInfo = (id) => BILDER.find((b) => b.id === id) ?? S.egne.find((b) => b.id === id);
const lastBilde = (id) => {
  if (!cache.has(id)) cache.set(id, new Promise((ok, feil) => {
    const b = bildeInfo(id), im = new Image(); if (!b) return feil(new Error('mangler'));
    im.onload = () => ok(im); im.onerror = () => { cache.delete(id); feil(new Error('bilde')); };
    im.src = b.src ?? (b.url ??= URL.createObjectURL(new Blob([b.data], { type: 'image/jpeg' })));
  }));
  return cache.get(id);
};
// Et bilde kan ha eget startutsnitt (x og y fra 0 til 1) når motivet ikke er midt i bildet.
const startUtsnitt = (id) => { const b = bildeInfo(id); return { x: b?.x ?? 0.5, y: b?.y ?? 0.5, z: 1, ...(b?.bred && { bred: true }) }; };
function utsnitt(im, u) {
  const A = u.bred ? 16 / 9 : im.naturalHeight > im.naturalWidth ? 3 / 4 : 4 / 3, sw = Math.min(im.naturalWidth, im.naturalHeight * A) / u.z, sh = sw / A;
  return { A, sw, sh, sx: (im.naturalWidth - sw) * u.x, sy: (im.naturalHeight - sh) * u.y };
}
function skjaer(im, u, lang = 1600) {
  const q = utsnitt(im, u), c = document.createElement('canvas');
  c.width = Math.round(q.A > 1 ? lang : lang * q.A); c.height = Math.round(q.A > 1 ? lang / q.A : lang);
  const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(im, q.sx, q.sy, q.sw, q.sh, 0, 0, c.width, c.height);
  return c;
}
// Tegner et puslespill inn i et <canvas>. lagt = null betyr alle bitene.
async function malPuslespill(c, { bilde, utsnitt: u = startUtsnitt(bilde), nivaa, seed = 7, form = 'klassisk', lagt = null, kutt = true }) {
  let im; try { im = await lastBilde(bilde); } catch { return; }
  const b = c.clientWidth || 300, dpr = Math.min(2, devicePixelRatio || 1), q = utsnitt(im, u), full = c.dataset.passe === '1';
  const W = Math.round((full && q.A < 1 ? b * 0.5625 : b) * dpr), H = Math.round(W / q.A);
  if (!c.isConnected) return;
  c.width = full ? Math.round(b * dpr) : W; c.height = full && !u.bred ? Math.round(b * 0.75 * dpr) : H;
  c.style.objectPosition = u.bred ? `${(bildeInfo(bilde)?.x ?? 0.5) * 100}% 50%` : ''; // små kort viser et 4:3-utsnitt av brede bilder
  const g = c.getContext('2d'); g.translate((c.width - W) / 2, 0);
  if (lagt) { g.fillStyle = '#0A2358'; g.fillRect(0, 0, W, H); if (lagt.length < 6) { g.globalAlpha = 0.28; g.drawImage(im, q.sx, q.sy, q.sw, q.sh, 0, 0, W, H); g.globalAlpha = 1; } }
  const n = NIVAA[nivaa ?? 0], hoy = q.A < 1, k = lagKutt(hoy ? n.r : n.c, hoy ? n.c : n.r, W, H, seed, form), alle = lagt ?? Array.from({ length: k.antall }, (_, i) => i);
  if (!kutt || alle.length === k.antall) g.drawImage(im, q.sx, q.sy, q.sw, q.sh, 0, 0, W, H);
  else if (alle.length) { g.save(); g.clip(new Path2D(alle.map(k.sti).join(''))); g.drawImage(im, q.sx, q.sy, q.sw, q.sh, 0, 0, W, H); g.restore(); }
  if (kutt && alle.length) {
    const p = new Path2D(alle.map(k.sti).join('')); g.lineWidth = Math.max(0.7, Math.min(1.3, k.w / 40)) * dpr * 0.8;
    g.save(); g.translate(dpr * 0.7, dpr * 0.7); g.strokeStyle = 'rgba(255,255,255,0.3)'; g.stroke(p); g.restore(); g.strokeStyle = 'rgba(4,14,45,0.62)'; g.stroke(p);
  }
}
async function lesBilde(fil, nr) {
  const url = URL.createObjectURL(fil);
  try {
    const im = await new Promise((ok, feil) => { const i = new Image(); i.onload = () => ok(i); i.onerror = feil; i.src = url; });
    if (Math.min(im.naturalWidth, im.naturalHeight) < 200) throw new Error('lite');
    const f = Math.min(1, 2400 / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement('canvas');
    c.width = Math.round(im.naturalWidth * f); c.height = Math.round(im.naturalHeight * f); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
    const blob = await new Promise((ok) => c.toBlob(ok, 'image/jpeg', 0.9)); c.width = c.height = 0; // Safari frigir ikke minnet av seg selv
    if (!blob) throw new Error('tomt');
    // Lagres som ArrayBuffer, fordi Safari ikke alltid kan lagre Blob i IndexedDB
    const laget = Date.now() + nr;
    return { id: 'eget-' + laget, navn: 'Mitt bilde', data: await blob.arrayBuffer(), laget, bred: im.naturalWidth / im.naturalHeight >= 1.6 };
  } finally { URL.revokeObjectURL(url); }
}
// Ett bilde går rett til valg av vanskelighetsgrad. Flere bilder legges i «Mine bilder».
async function mottaBilder(filer) {
  if (!filer.length) return;
  const nye = []; let lite = false;
  for (const [i, fil] of filer.entries()) {
    henter(filer.length > 1 ? `Henter bilde ${i + 1} av ${filer.length}` : 'Henter bildet');
    try { const b = await lesBilde(fil, i); nye.push(b); S.egne.unshift(b); lagreBilde(b); } catch (e) { lite ||= e.message === 'lite'; }
  }
  dlg.close();
  if (nye.length === 1) visOppsett(nye[0].id); else if (nye.length) { visHjem(); $('#mine').scrollIntoView({ block: 'center' }); }
  const feil = filer.length - nye.length;
  if (feil) beskjed(feil === 1 ? 'Ett bilde kunne ikke brukes' : `${feil} bilder kunne ikke brukes`, lite ? 'Bilder må være minst 200 piksler høye og brede.' : 'Prøv et annet bilde.');
}

// ---- lagring
async function lagreTrygt(hvor, v) {
  try { await Lager.lagre(hvor, v); } catch { if (S.varig) { S.varig = false; beskjed('Lagringen er full', 'Slett noen puslespill for å få plass. Det du gjør nå, blir ikke husket.'); } }
}
const lagreBilde = ({ id, navn, data, laget, bred }) => lagreTrygt('bilder', { id, navn, data, laget, bred });
const lagreKv = (id, verdi) => lagreTrygt('kv', { id, verdi });
let venter = null;
function lagreSpill(spill, straks) {
  clearTimeout(venter); const gjor = () => { venter = null; lagreTrygt('spill', structuredClone(spill)); };
  if (straks) gjor(); else venter = setTimeout(gjor, 250);
}

// ---- lyd
let lydkort = null;
// iOS stopper lyden når appen legges bort, og den kan bare vekkes av et trykk
function vekkLyd() { try { lydkort ??= new AudioContext(); if (lydkort.state !== 'running') lydkort.resume().catch(() => {}); } catch {} }
for (const t of ['touchend', 'click']) document.addEventListener(t, vekkLyd, { capture: true, passive: true });
function lyd(type) {
  if (!S.lyd) return;
  try {
    vekkLyd(); const t = lydkort.currentTime;
    const tone = (f, start, varighet, styrke, form = 'triangle') => {
      const o = lydkort.createOscillator(), g = lydkort.createGain(); o.type = form; o.frequency.value = f;
      g.gain.setValueAtTime(styrke, t + start); g.gain.exponentialRampToValueAtTime(0.0001, t + start + varighet); o.connect(g).connect(lydkort.destination); o.start(t + start); o.stop(t + start + varighet);
    };
    if (type === 'fest') { tone(210, 0, 0.05, 0.25, 'square'); tone(640 + Math.random() * 60, 0.025, 0.09, 0.14); }
    if (type === 'stjerne') { tone(660, 0, 0.18, 0.12); tone(990, 0.07, 0.28, 0.12); }
    if (type === 'ferdig') [392, 523, 659, 784].forEach((f, i) => tone(f, i * 0.1, 0.4, 0.13));
  } catch {}
}

// ---- dialoger
function beskjed(tittel, tekst) { dlg.innerHTML = `<h2>${esc(tittel)}</h2><p>${esc(tekst)}</p><div class="rad"><button class="knapp" data-gjor="lukk">Greit</button></div>`; if (!dlg.open) dlg.showModal(); }
function henter(tekst) { dlg.innerHTML = `<h2>${esc(tekst)} …</h2>`; if (!dlg.open) dlg.showModal(); }
function spor(tittel, tekst, ja, svar) {
  dlg.innerHTML = `<h2>${esc(tittel)}</h2><p>${esc(tekst)}</p><div class="rad"><button class="knapp stille" data-gjor="lukk">Avbryt</button><button class="knapp" id="ja">${esc(ja)}</button></div>`;
  $('#ja').onclick = () => { dlg.close(); svar(); }; dlg.showModal();
}

// ---- skjermer
function vis(skjerm, html) {
  if (motor) { motor.stopp(); motor = null; window.bitvis.motor = null; }
  S.skjerm = skjerm; document.body.dataset.skjerm = skjerm; document.body.dataset.bord = S.utseende.bord;
  app.innerHTML = html; scrollTo(0, 0);
}
const pille = () => `<button class="pille" data-gjor="belonninger" aria-label="${ant(stjerner(), 'stjerne', 'stjerner')}, se belønninger">${stj()}<span>${stjerner()}</span></button>`;
const topp = (aktiv) => `<header class="topp"><div class="logo">${LOGO}<span>Bitvis</span></div>
<nav><button data-gjor="hjem" ${aktiv === 'hjem' ? 'aria-current="page"' : ''}>Mine puslespill</button><button data-gjor="belonninger" ${aktiv === 'bel' ? 'aria-current="page"' : ''}>Belønninger</button></nav>${pille()}</header>`;
const beroring = matchMedia('(any-pointer: coarse)').matches;

// ---- installering på Hjem-skjermen. Vises bare når spillet kjører på egen adresse, ikke innebygd i en annen side.
let ledetekst = null;
const erApp = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const iOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const egenSide = window.top === window;
function installer() {
  if (erApp || !egenSide || S.skjulInstaller || !(iOS || ledetekst)) return '';
  return `<section class="installer"><img src="ikon/ikon-192.png" alt=""><div><h2>Legg Bitvis på Hjem-skjermen</h2><p>${ledetekst ? 'Da får du fullskjerm og kan spille uten nett.' : 'Trykk på Del i Safari, og velg «Legg til på Hjem-skjerm». Gjør det før du begynner, for appen har sin egen lagring.'}</p></div>${ledetekst ? '<button class="knapp" data-gjor="installer">Installer</button>' : ''}<button class="knapp blaa" data-gjor="skjulinstaller">Ikke nå</button></section>`;
}
addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); ledetekst = e; if (S.skjerm === 'hjem' && S.klar) visHjem(); });
addEventListener('appinstalled', () => { ledetekst = null; if (S.skjerm === 'hjem') visHjem(); });
if (egenSide && 'serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});

function visHjem() {
  const naa = S.spill.filter((s) => !s.ferdig).sort((a, b) => b.endret - a.endret), helt = naa[0];
  const ferdige = []; for (const s of S.spill.filter((s) => s.ferdig).sort((a, b) => b.endret - a.endret)) if (!ferdige.some((f) => f.bilde === s.bilde)) ferdige.push(s);
  const forslag = BILDER.filter((b) => !S.spill.some((s) => s.bilde === b.id));
  const kort = (d, tittel, under, gjor, slett) => `<div class="kort"><button class="flate" data-gjor="${gjor}"><canvas data-mal='${esc(JSON.stringify(d))}' data-passe="1"></canvas><span class="kt"><b>${esc(tittel)}</b><span>${under}</span></span></button>${slett ? `<button class="slett" data-gjor="${slett}" aria-label="Slett ${esc(tittel)}">${ik('slett', 20)}</button>` : ''}</div>`;
  const mal = (s, alle) => ({ bilde: s.bilde, utsnitt: s.utsnitt, nivaa: s.nivaa, seed: s.seed, form: s.form, lagt: alle ? null : s.lagt });
  const start = forslag[0] ?? BILDER[0];
  vis('hjem', `${topp('hjem')}<main class="hjem">
<section class="eget"><span class="merke">${ik('bilder', 34)}</span><div><h2>Lag puslespill av dine egne bilder</h2><p>${S.varig ? 'Hent dem fra fotobiblioteket. De blir bare lagret på denne enheten.' : 'Nettleseren husker ikke puslespillene når siden lukkes.'}</p></div><div class="rad"><button class="knapp" data-gjor="lastopp">${ik('bilder')}Velg bilder</button>${beroring ? `<button class="knapp lys" data-gjor="tabilde">${ik('kamera')}Ta bilde</button>` : ''}</div></section>
<section class="helt"><button class="bilde" data-gjor="${helt ? 'fortsett:' + helt.id : 'oppsett:' + start.id}" aria-label="${helt ? 'Legg videre' : 'Start'}"><canvas data-passe="1" data-mal='${esc(JSON.stringify(helt ? mal(helt) : { bilde: start.id, nivaa: 2, seed: 3, lagt: Array.from({ length: 48 }, (_, i) => i).filter((i) => ![12, 13, 14, 19, 20, 21, 22, 27, 28, 29, 30, 35, 36, 37, 42, 43, 44].includes(i)) }))}'></canvas></button>
<div class="side"><div class="om"><h1>${esc(helt ? helt.navn : start.navn)}</h1><p>${helt ? `${ant(NIVAA[helt.nivaa].antall - helt.lagt.length, 'bit', 'biter')} igjen av ${NIVAA[helt.nivaa].antall}` : 'Velg hvor mange biter bildet skal deles i'}</p>
<div class="rad"><button class="knapp" data-gjor="${helt ? 'fortsett:' + helt.id : 'oppsett:' + start.id}">${helt ? 'Legg videre' : 'Start med dette'}${ik('pil')}</button>${helt ? `<button class="ikon" data-gjor="slettspill:${helt.id}" aria-label="Slett ${esc(helt.navn)}">${ik('slett')}</button>` : ''}</div></div></div></section>
${S.egne.length ? `<section id="mine"><h2>Mine bilder</h2><div class="rutenett">${S.egne.map((b) => kort({ bilde: b.id, kutt: false }, b.navn, '', 'oppsett:' + b.id, 'slettbilde:' + b.id)).join('')}<div class="kort"><button class="flate" data-gjor="lastopp"><span class="nytt">${ik('pluss', 40)}</span><span class="kt"><b>Legg til bilder</b></span></button></div></div></section>` : ''}
${installer()}${naa.length > 1 ? `<section><h2>Påbegynte puslespill</h2><div class="rutenett">${naa.slice(1).map((s) => kort(mal(s), s.navn, `${s.lagt.length} av ${NIVAA[s.nivaa].antall}`, 'fortsett:' + s.id, 'slettspill:' + s.id)).join('')}</div></section>` : ''}
${ferdige.length ? `<section><h2>Ferdige puslespill</h2><div class="rutenett">${ferdige.map((s) => { const m = Regler.maal(s); return kort(mal(s, true), s.navn, `${NIVAA[s.nivaa].antall} biter`, 'oppsett:' + s.bilde, 'slettspill:' + s.id).replace('</span></span></button>', `</span></span><span class="ks">${m.map((x) => stj(x, 20)).join('')}</span></button>`); }).join('')}</div></section>` : ''}
${forslag.length ? `<section><h2>Bilder du kan starte med</h2><div class="rutenett">${forslag.filter((b) => helt || b !== start).map((b) => kort({ bilde: b.id, kutt: false }, b.navn, '', 'oppsett:' + b.id)).join('')}</div></section>` : ''}
${BILDER.some((b) => b.foto) ? `<p class="foto">Foto: ${BILDER.filter((b) => b.foto).map((b) => `<a href="${b.kilde}">${esc(b.navn)}, ${esc(b.foto)}</a>`).join('; ')}. Beskåret, <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>.</p>` : ''}
</main>`);
  $$('canvas[data-mal]').forEach((c) => malPuslespill(c, JSON.parse(c.dataset.mal)));
}

function visOppsett(id, nivaa) {
  const b = bildeInfo(id); if (!b) return visHjem();
  const best = Math.max(-1, ...Object.entries(S.beste).filter(([k]) => k.startsWith(id + '|')).map(([, v]) => v.nivaa));
  S.oppsett = { id, nivaa: nivaa ?? (best >= 0 ? Math.min(4, best + 1) : 1), u: startUtsnitt(id), navn: b.navn };
  const bit = (i) => { const n = NIVAA[i], k = lagKutt(n.c, n.r, 240, 180, i + 3), p = n.c + 1, m = k.midt(p); return `<svg width="56" height="56" viewBox="0 0 64 64" aria-hidden="true"><path transform="translate(${32 - m.x} ${32 - m.y})" d="${k.sti(p)}"/></svg>`; };
  vis('oppsett', `<header class="topp smal"><button class="ikon" data-gjor="hjem" aria-label="Tilbake">${ik('tilbake')}</button><h1>Hvor vanskelig skal det være?</h1>${pille()}</header>
<main class="oppsett"><section class="forh"><div class="lerret"><canvas id="forh" aria-label="Forhåndsvisning av puslespillet"></canvas></div>
<div class="under"><label class="felt">Navn<input id="navn" maxlength="28" value="${esc(b.navn)}" autocomplete="off"></label><label class="felt">Zoom inn på bildet<input id="utz" type="range" min="1" max="3" step="0.05" value="1"></label><button class="knapp lys" data-gjor="lastopp">${ik('bilder')}Bytt bilde</button></div></section>
<section class="valg"><div class="nivaer" role="radiogroup" aria-label="Vanskelighetsgrad">${NIVAA.map((n, i) => `<button role="radio" data-gjor="nivaa:${i}">${bit(i)}<b>${n.navn}</b><span>${n.antall} biter<small>${n.verdi * 3} stjerner</small></span></button>`).join('')}</div><div class="maal"></div><button class="knapp stor" data-gjor="start"></button></section></main>`);
  const c = $('#forh'); let drag = null;
  c.onpointerdown = (e) => { drag = { x: e.clientX, y: e.clientY, u: { ...S.oppsett.u } }; c.setPointerCapture(e.pointerId); };
  c.onpointermove = async (e) => {
    if (!drag) return; const q = utsnitt(await lastBilde(id), S.oppsett.u), im = await lastBilde(id), f = q.sw / c.clientWidth; if (!drag) return;
    const kl = (v) => Math.max(0, Math.min(1, v)), rx = im.naturalWidth - q.sw, ry = im.naturalHeight - q.sh;
    S.oppsett.u.x = rx > 1 ? kl(drag.u.x - (e.clientX - drag.x) * f / rx) : 0.5; S.oppsett.u.y = ry > 1 ? kl(drag.u.y - (e.clientY - drag.y) * f / ry) : 0.5; forhaand();
  };
  c.onpointerup = c.onpointercancel = () => { drag = null; };
  $('#utz').oninput = (e) => { S.oppsett.u.z = +e.target.value; forhaand(); };
  $('#navn').oninput = (e) => { S.oppsett.navn = e.target.value; };
  tegnOppsett();
}
async function forhaand() {
  const o = S.oppsett, c = $('#forh'); if (!c) return;
  try { const im = await lastBilde(o.id), hoy = im.naturalHeight > im.naturalWidth; c.parentElement.classList.toggle('hoy', hoy); c.parentElement.classList.toggle('bred', !!o.u.bred); } catch { return beskjed('Bildet kunne ikke åpnes', 'Velg et annet bilde.'); }
  malPuslespill(c, { bilde: o.id, utsnitt: o.u, nivaa: o.nivaa, seed: o.nivaa + 3, form: S.utseende.form });
}
function tegnOppsett() {
  const o = S.oppsett, n = NIVAA[o.nivaa], har = S.beste[o.id + '|' + o.nivaa]?.maal ?? [];
  $$('.nivaer button').forEach((b, i) => b.setAttribute('aria-checked', i === o.nivaa));
  $('.maal').innerHTML = ['Fullfør puslespillet', `Bruk høyst ${n.hint} hint`, `Bli ferdig på under ${n.min} minutter`].map((t, i) => `<div>${stj(true, 24)}<span>${t}</span><b>${har[i] ? 'Tatt' : '+' + n.verdi}</b></div>`).join('');
  $('.stor').textContent = `Start med ${n.antall} biter`; forhaand();
}

async function startNytt() {
  const o = S.oppsett, b = bildeInfo(o.id), navn = o.navn.trim() || b.navn;
  if (b.data && navn !== b.navn) { b.navn = navn; lagreBilde(b); }
  const spill = Motor.nytt({ id: 'spill-' + Date.now(), bilde: o.id, nivaa: o.nivaa, utsnitt: { ...o.u }, navn, form: S.utseende.form });
  S.spill.push(spill); lagreSpill(spill, true); visSpill(spill);
}

async function visSpill(spill) {
  let im; try { im = await lastBilde(spill.bilde); } catch { return beskjed('Bildet mangler', 'Bildet til dette puslespillet finnes ikke lenger på enheten.'); }
  const n = NIVAA[spill.nivaa];
  const verk = (g, i, t) => `<button data-gjor="${g}"><span>${ik(i, 26)}</span>${t}</button>`;
  vis('spill', `<div class="spill"><canvas id="brett" aria-label="Puslespillbrett. Dra bitene fra skuffen nederst og opp på brettet."></canvas>
<header><button class="ikon" data-gjor="hjem" aria-label="Tilbake til mine puslespill">${ik('tilbake')}</button><h1>${esc(spill.navn)}</h1><span class="klokke" aria-label="Tid brukt"></span><button class="ikon" data-gjor="lyd" aria-label="Lyd"></button><button class="ikon" data-gjor="pause" aria-label="Pause">${ik('pause')}</button></header>
<div class="verktoy">${verk('se', 'oye', 'Se bildet')}${verk('hint', 'hint', 'Hint')}${verk('kant', 'kant', 'Kantbiter')}${verk('zoom', 'zoom', 'Zoom')}</div>
<div class="feltet"></div>
<div class="status"><div class="teller"><b></b><span>av ${n.antall} biter</span></div><div class="mal"></div></div>
<div class="skuff"><div class="skuffrom"></div><button class="bla v" data-gjor="bla:-1" aria-label="Bla til venstre">${ik('tilbake')}</button><button class="bla h" data-gjor="bla:1" aria-label="Bla til høyre">${ik('frem')}</button></div></div>`);
  S.aktiv = spill;
  await new Promise(requestAnimationFrame); if (S.skjerm !== 'spill' || !$('#brett')) return;
  motor = new Motor($('#brett'), $('.feltet'), $('.skuffrom'), {
    bilde: skjaer(im, spill.utsnitt), spill, utseende: S.utseende,
    hendelser: {
      sekund: (s) => { status(); if (s && s % 10 === 0) lagreSpill(spill); }, endret: () => { status(); lagreSpill(spill, spill.ferdig); }, festet: () => lyd('fest'),
      kant: (paa) => $('[data-gjor=kant]')?.setAttribute('aria-pressed', paa), zoom: (z) => $('[data-gjor=zoom]')?.setAttribute('aria-pressed', z > 1), ferdig: () => fullfort(spill),
    },
  });
  window.bitvis.motor = motor; ['se', 'kant', 'zoom'].forEach((g) => $(`[data-gjor=${g}]`).setAttribute('aria-pressed', 'false')); lydknapp(); status();
  if (spill.lagt.length === n.antall) fullfort(spill);
}
const lydknapp = () => { const k = $('[data-gjor=lyd]'); if (k) { k.innerHTML = ik(S.lyd ? 'lyd' : 'stille'); k.setAttribute('aria-pressed', S.lyd); } };
function status() {
  const s = S.aktiv, n = NIVAA[s.nivaa]; if (S.skjerm !== 'spill') return;
  $('.klokke').textContent = tid(s.tid); $('.teller b').textContent = s.lagt.length;
  const [, h, t] = Regler.maal(s), html = [[s.ferdig, 'Fullfør', ant(n.antall - s.lagt.length, 'bit', 'biter') + ' igjen'], [h, `Høyst ${n.hint} hint`, s.hint + ' brukt'], [t, `Under ${n.min} min`, tid(s.tid)]].map(([paa, m, v]) => `<div>${stj(paa, 26)}<span><b>${v}</b><small>${m}</small></span></div>`).join('');
  const el = $('.mal'); if (el.dataset.h !== html) { el.innerHTML = html; el.dataset.h = html; }
}
function pause(paa) {
  if (!motor || motor.spill.ferdig) return; motor.pause = paa; $('.dekke')?.remove(); if (!paa) return;
  $('.spill').insertAdjacentHTML('beforeend', `<div class="dekke"><h2>Pause</h2><p>${tid(motor.spill.tid)}</p><button class="knapp" data-gjor="videre">Spill videre</button><button class="knapp blaa" data-gjor="hjem">Mine puslespill</button></div>`); $('.dekke .knapp').focus();
}

function fullfort(spill) {
  if (spill.regnet) return visHjem();
  const for_ = stjerner(), r = Regler.registrer(S.beste, spill, !!bildeInfo(spill.bilde)?.data);
  S.beste = r.beste; spill.regnet = true; lagreKv('beste', S.beste); lagreSpill(spill, true);
  const etter = stjerner(); S.resultat = { spill, naa: r.naa, nye: r.nye, for_, etter, aapnet: BELONNINGER.filter((b) => b.ved > for_ && b.ved <= etter) };
  visFerdig();
}
function visFerdig() {
  const { spill, naa, nye, for_, etter, aapnet } = S.resultat, n = NIVAA[spill.nivaa], neste = Regler.neste(etter), opp = NIVAA[spill.nivaa + 1];
  const forrige = [...BELONNINGER].reverse().find((b) => b.ved <= etter)?.ved ?? 0, del = neste ? (etter - forrige) / (neste.ved - forrige) * 100 : 100;
  const linje = (i, t, u) => `<div class="tatt" style="--n:${i}">${stj(naa[i], 44)}<span><b>${t}</b><small>${u}</small></span><em>${nye[i] ? '+' + n.verdi : naa[i] ? 'Tatt før' : ''}</em></div>`;
  vis('ferdig', `<main class="ferdig"><section><div class="ramme"><canvas id="ferdigbilde"></canvas></div>
${aapnet.map((b) => `<div class="aapnet">${prove(b)}<div><h2>Du låste opp ${esc(b.navn.toLowerCase())}</h2><p>${b.slag} for puslespillene dine</p></div><button class="knapp mork" data-gjor="bruk:${b.id}">Bruk</button></div>`).join('')}</section>
<section class="res"><div><h1>Siste bit på plass!</h1><p>${esc(spill.navn)}, ${n.antall} biter</p></div><div class="liste">${linje(0, 'Fullført', `Alle ${n.antall} bitene`)}${linje(1, spill.hint + ' hint brukt', `Høyst ${n.hint} hint`)}${linje(2, tid(spill.tid), `Under ${n.min} minutter`)}</div>
<div class="sum"><p><b>${etter}</b> ${etter === 1 ? 'stjerne' : 'stjerner'} totalt</p><div class="bar"><i style="width:${del}%"></i></div><small>${neste ? `${ant(neste.ved - etter, 'stjerne', 'stjerner')} til ${esc(neste.navn.toLowerCase())}` : 'Alle belønninger er låst opp'}</small></div>
<div class="knapper"><button class="knapp" data-gjor="${opp ? `oppsett:${spill.bilde}:${spill.nivaa + 1}` : 'lastopp'}">${opp ? `Prøv med ${opp.antall} biter` : 'Velg et nytt bilde'}${ik('pil')}</button><button class="knapp blaa" data-gjor="hjem">Mine puslespill</button></div></section></main>`);
  malPuslespill($('#ferdigbilde'), spill && { bilde: spill.bilde, utsnitt: spill.utsnitt, nivaa: spill.nivaa, seed: spill.seed, form: spill.form });
  $('.ramme')?.classList.toggle('bred', !!spill.utsnitt?.bred);
  lastBilde(spill.bilde).then((im) => $('.ramme')?.classList.toggle('hoy', im.naturalHeight > im.naturalWidth), () => {});
  lyd('ferdig'); if (etter > for_) setTimeout(() => lyd('stjerne'), 600); konfetti();
}
function konfetti() {
  if (rolig.matches) return;
  const k = lagKutt(3, 3, 66, 66, 5), m = k.midt(4), c = ['#FFCB3D', '#FF7F4D', '#7DB2F5', '#EAF2FD', '#2FA06E'], el = document.createElement('div'); el.className = 'konfetti'; el.setAttribute('aria-hidden', 'true');
  el.innerHTML = Array.from({ length: 36 }, (_, i) => `<svg width="34" height="34" viewBox="-17 -17 34 34" style="left:${Math.random() * 100}%;--v:${(Math.random() * 2 - 1).toFixed(2)};animation-delay:${(Math.random() * 0.7).toFixed(2)}s"><path transform="translate(${-m.x} ${-m.y})" fill="${c[i % 5]}" d="${k.sti(4)}"/></svg>`).join('');
  document.body.append(el); setTimeout(() => el.remove(), 4200);
}

function prove(b) {
  const k = lagKutt(3, 3, 210, 210, 5, b.id === 'bolge' ? 'bolge' : 'klassisk'), m = k.midt(4);
  return `<span class="prove"><i class="${b.id}" style="clip-path:path('${k.sti(4).replace(/-?[\d.]+/g, (n) => (n - 45).toFixed(1))}')"></i></span>`;
}
function visBelonninger() {
  const s = stjerner(), neste = Regler.neste(s);
  vis('belonninger', `${topp('bel')}<main class="bel"><div class="hode"><h1>${neste ? `${ant(neste.ved - s, 'stjerne', 'stjerner')} til ${esc(neste.navn.toLowerCase())}` : 'Du har låst opp alt'}</h1><p>Vanskeligere puslespill gir flere stjerner</p></div>
<div class="stige">${BELONNINGER.map((b) => { const har = s >= b.ved, paa = S.utseende[b.type] === b.id; return `<div class="${har ? 'har' : ''}">${prove(b)}<span class="ved">${stj(true, 18)}${b.ved}</span><b>${b.navn}</b><small>${b.slag}</small>${har ? `<button data-gjor="bruk:${b.id}" aria-pressed="${paa}">${paa ? ik('hake', 20) + 'I bruk' : 'Bruk'}</button>` : `<span class="til">${ik('laas', 18)}${b.ved - s} til</span>`}</div>`; }).join('')}</div>
<section><h2>Merker</h2><div class="merker">${Regler.merker(S.beste).map((m) => `<div class="${m.har >= m.av ? 'har' : ''}"><h3>${m.navn}${m.har >= m.av ? ik('hake') : ''}</h3><p>${m.tekst}</p><small>${m.har} av ${m.av}</small><div class="bar"><i style="width:${m.har / m.av * 100}%"></i></div></div>`).join('')}</div></section></main>`);
}

// ---- handlinger
const slettSpill = (id) => { S.spill = S.spill.filter((s) => s.id !== id); Lager.slett('spill', id).catch(() => {}); };
function slettBilde(id) { const b = bildeInfo(id); if (b?.url) URL.revokeObjectURL(b.url); cache.delete(id); S.egne = S.egne.filter((x) => x.id !== id); Lager.slett('bilder', id).catch(() => {}); S.spill.filter((s) => s.bilde === id).forEach((s) => slettSpill(s.id)); }
const GJOR = {
  async installer() { const l = ledetekst; ledetekst = null; await l?.prompt(); visHjem(); }, skjulinstaller() { S.skjulInstaller = true; lagreKv('skjulInstaller', true); visHjem(); },
  hjem() { if (motor) lagreSpill(motor.spill, true); visHjem(); }, belonninger: visBelonninger, lukk: () => dlg.close(),
  lastopp: () => $('#fil').click(), tabilde: () => $('#kamera').click(),
  oppsett: (id, n) => visOppsett(id, n === undefined ? undefined : +n), nivaa: (i) => { S.oppsett.nivaa = +i; tegnOppsett(); }, start: startNytt,
  fortsett: (id) => visSpill(S.spill.find((s) => s.id === id)),
  slettspill(id) {
    const s = S.spill.find((x) => x.id === id), eget = !!bildeInfo(s.bilde)?.data;
    spor(`Slette ${s.navn}?`, (eget ? 'Bildet og puslespillene som er laget av det, fjernes fra spillet.' : 'Puslespillet fjernes.') + ' Du beholder stjernene.', 'Slett', () => { if (eget) slettBilde(s.bilde); else if (s.ferdig) S.spill.filter((x) => x.ferdig && x.bilde === s.bilde).forEach((x) => slettSpill(x.id)); else slettSpill(id); visHjem(); });
  },
  slettbilde: (id) => spor('Slette bildet?', S.spill.some((s) => s.bilde === id) ? 'Bildet og puslespillene som er laget av det, fjernes fra spillet. Du beholder stjernene.' : 'Bildet fjernes fra spillet.', 'Slett', () => { slettBilde(id); visHjem(); }),
  se(_, k) { if (!motor || motor.pause) return; motor.vis = !motor.vis; motor.maa = true; k.setAttribute('aria-pressed', motor.vis); },
  hint: () => { if (motor && !motor.pause && !motor.vis) motor.hint(); },
  kant(_, k) { if (motor) k.setAttribute('aria-pressed', motor.bareKant(!motor.kunKant)); },
  zoom: () => motor?.settZoom(motor.zoom > 1 ? 1 : 2), pause: () => pause(true), videre: () => pause(false),
  bla: (d) => { if (motor) { motor.rull += d * motor.S.w * 0.7; motor.klemRull(); motor.maa = true; } },
  lyd() { S.lyd = !S.lyd; lagreKv('lyd', S.lyd); lydknapp(); },
  bruk(id) { const b = BELONNINGER.find((x) => x.id === id); if (stjerner() < b.ved) return; S.utseende[b.type] = S.utseende[b.type] === id && S.skjerm === 'belonninger' ? STANDARD[b.type] : id; lagreKv('utseende', S.utseende); visBelonninger(); },
};
document.addEventListener('click', (e) => {
  const k = e.target.closest('[data-gjor]'); if (!k) return;
  const [navn, ...arg] = k.dataset.gjor.split(':'); if (arg.length) GJOR[navn](...arg); else GJOR[navn](undefined, k);
});
for (const id of ['#fil', '#kamera']) $(id).addEventListener('change', async (e) => { await mottaBilder([...e.target.files]); e.target.value = ''; });
addEventListener('dragover', (e) => e.preventDefault());
addEventListener('drop', (e) => { e.preventDefault(); if (S.skjerm !== 'spill') mottaBilder([...e.dataTransfer.files].filter((f) => f.type.startsWith('image/'))); });
document.addEventListener('visibilitychange', () => { if (document.hidden && motor && !motor.spill.ferdig) { lagreSpill(motor.spill, true); pause(true); } });
addEventListener('pagehide', () => { if (motor) lagreSpill(motor.spill, true); });
let bredde = innerWidth;
addEventListener('resize', () => { if (innerWidth === bredde) return; bredde = innerWidth; if (S.skjerm === 'hjem') $$('canvas[data-mal]').forEach((c) => malPuslespill(c, JSON.parse(c.dataset.mal))); if (S.skjerm === 'oppsett') forhaand(); });

window.bitvis = { S, motor: null };
async function start(d) {
  app.innerHTML = '<p class="laster">Henter puslespillene …</p>'; S.varig = await Lager.start();
  try {
    const [bilder, spill, kv] = await Promise.all(['bilder', 'spill', 'kv'].map(Lager.alle));
    for (const b of bilder) if (b.blob && !b.data) { b.data = await b.blob.arrayBuffer(); delete b.blob; lagreBilde(b); } // eldre lagring
    S.egne = bilder.sort((a, b) => b.laget - a.laget); S.spill = spill;
    for (const { id, verdi } of kv) if (id === 'utseende') S.utseende = { ...STANDARD, ...verdi }; else if (id in S) S[id] = verdi;
  } catch { S.varig = false; }
  S.klar = true; const s = d?.spill && S.spill.find((x) => x.id === d.spill && !x.ferdig); if (s) visSpill(s); else visHjem();
}
window.claude?.hot?.snapshot?.(() => ({ spill: S.skjerm === 'spill' ? S.aktiv?.id : null }));
if (window.claude?.hot?.ready) window.claude.hot.ready(start); else start(window.claude?.hot?.data);
}
