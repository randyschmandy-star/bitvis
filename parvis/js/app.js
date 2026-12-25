// Skjermer, kortstokker og selve spillbrettet.
{
const $ = (q, el = document) => el.querySelector(q), $$ = (q, el = document) => [...el.querySelectorAll(q)];
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
const app = $('#app'), dlg = $('#dlg');
const IK = {
  tilbake: 'M15 5l-7 7 7 7', pluss: 'M12 5v14M5 12h14', pause: 'M9 5v14M15 5v14', hake: 'M5 13l4.5 4.5L19 7', stopp: 'M7 7h10v10H7z', lukk: 'M6 6l12 12M18 6L6 18',
  bilder: 'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M15.5 9.5h.01', kamera: 'M4 8h3l2-3h6l2 3h3v11H4zM12 16.500a3.200 3.200 0 1 0 0-6.400 3.200 3.200 0 0 0 0 6.400',
  mik: 'M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5 11a7 7 0 0 0 14 0M12 18v3', lyd: 'M4 9.500v5h4l5 4v-13l-5 4zM16.500 9a4.500 4.500 0 0 1 0 6', stille: 'M4 9.500v5h4l5 4v-13l-5 4zM17 9.500l4 5M21 9.500l-4 5',
  en: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-5 3-8 8-8s8 3 8 8', to: 'M8 11.500a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM17 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM2 20c0-4 2-7 6-7s6 3 6 7M16 14.500c4 0 6 2 6 5.500',
  oye: 'M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6', laas: 'M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3', slett: 'M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13', igjen: 'M4 12a8 8 0 1 0 2.500-5.800M4 4v5h5', spill: 'M8 5l11 7-11 7z',
};
const ik = (n, s = 24) => `<svg class="ik" width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true"><path d="${IK[n]}"/></svg>`;
const stj = (paa = true, s = 22) => `<svg class="stj ${paa ? 'paa' : ''}" width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.800 5.900 6.400.800-4.700 4.400 1.200 6.400L12 17.200l-5.700 3.100 1.200-6.400L2.800 9.500l6.400-.800z"/></svg>`;
const LOGO = '<svg width="46" height="34" viewBox="0 0 46 34" aria-hidden="true"><rect x="3" y="4" width="25" height="25" rx="6" fill="#FF7F4D" transform="rotate(-8 15 17)"/><rect x="18" y="5" width="25" height="25" rx="6" fill="#FFCB3D" transform="rotate(8 30 17)"/><path d="M30.500 23.500c-5-3.400-6.600-5.400-6.600-7.800 0-3.400 4.600-4.400 6.600-1.200 2-3.200 6.600-2.200 6.600 1.200 0 2.400-1.600 4.400-6.600 7.800z" fill="#0A1F4D"/></svg>';
const ant = (n, en, flere) => n + ' ' + (n === 1 ? en : flere);
const rolig = matchMedia('(prefers-reduced-motion: reduce)'), beroring = matchMedia('(any-pointer: coarse)').matches;

const S = { stokker: [], bilder: new Map(), lyder: new Map(), stjerner: 0, sett: 0, bak: 'pote', rekord: {}, lyd: true, lesopp: true, navn: ['Meg', 'Pappa'], sist: { stokk: 'dyra', antall: 12, modus: 'alene' }, spill: null, skjulInstaller: false, varig: true, klar: false, skjerm: 'hjem', valg: null, rediger: null };
const lyd = (n) => S.lyd && Lyd.effekt(n);

// ---- kortstokker og bilder
const alleStokker = () => [...S.stokker, ...STOKKER];
const finnStokk = (id) => alleStokker().find((s) => s.id === id);
const url = (id) => { if (KORT[id]) return `img/${id}.jpg`; const b = S.bilder.get(id); return b ? (b.url ??= URL.createObjectURL(new Blob([b.flis], { type: 'image/jpeg' }))) : ''; };
const kortnavn = (id) => KORT[id]?.navn ?? S.stokker.flatMap((s) => s.kort).find((k) => k.id === id)?.navn ?? '';
const stokknavn = (s) => s.navn.trim() || 'Uten navn';
const foto = (id, alt = '') => `<img class="foto" src="${url(id)}" alt="${esc(alt)}" draggable="false">`;
const bak = (id, alt = '') => `<img class="bak" src="bak/${id}.svg" alt="${alt}" draggable="false">`;
const storst = (s) => STORRELSER.filter((x) => x.antall / 2 <= s.kort.length).at(-1);

async function lagreTrygt(hvor, v) {
  try { await Lager.lagre(hvor, v); } catch { if (S.varig) { S.varig = false; beskjed('Lagringen er full', 'Slett en kortstokk eller noen bilder for å få plass. Det du gjør nå, blir ikke husket.'); } }
}
const lagreKv = (...navn) => navn.forEach((id) => lagreTrygt('kv', { id, verdi: S[id] }));
const lagreStokk = ({ id, navn, laget, kort }) => lagreTrygt('stokker', { id, navn, laget, kort });
const lagreBilde = ({ id, data, flis, x, y, z }) => lagreTrygt('bilder', { id, data, flis, x, y, z });
const tilData = async (c, q) => { const b = await new Promise((ok) => c.toBlob(ok, 'image/jpeg', q)); c.width = c.height = 0; if (!b) throw new Error('tomt'); return b.arrayBuffer(); };
const lastFra = async (blob, bruk) => { const u = URL.createObjectURL(blob); try { const im = await new Promise((ok, feil) => { const i = new Image(); i.onload = () => ok(i); i.onerror = feil; i.src = u; }); return await bruk(im); } finally { URL.revokeObjectURL(u); } };
function skjaer(im, { x, y, z }) {
  const c = document.createElement('canvas'), q = Math.min(im.naturalWidth, im.naturalHeight) / z; c.width = c.height = 520;
  const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(im, (im.naturalWidth - q) * x, (im.naturalHeight - q) * y, q, q, 0, 0, 520, 520);
  return tilData(c, 0.86);
}
const lesBilde = (fil, nr) => lastFra(fil, async (im) => {
  if (Math.min(im.naturalWidth, im.naturalHeight) < 200) throw new Error('lite');
  const b = { id: `e${Date.now()}-${nr}`, x: 0.5, y: im.naturalHeight > im.naturalWidth ? 0.35 : 0.5, z: 1 }, f = Math.min(1, 1600 / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement('canvas');
  c.width = Math.round(im.naturalWidth * f); c.height = Math.round(im.naturalHeight * f); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
  b.flis = await skjaer(im, b); b.data = await tilData(c, 0.86); return b;
});
async function mottaBilder(filer) {
  const s = S.rediger; if (!s || !filer.length) return;
  let feil = 0, lite = false, forste = null;
  for (const [i, fil] of filer.entries()) {
    henter(filer.length > 1 ? `Henter bilde ${i + 1} av ${filer.length}` : 'Henter bildet');
    try { const b = await lesBilde(fil, i); S.bilder.set(b.id, b); await lagreBilde(b); s.kort.push({ id: b.id, navn: '' }); forste ??= b.id; } catch (e) { feil++; lite ||= e.message === 'lite'; }
  }
  if (S.varig) dlg.close();
  if (forste) { if (!S.stokker.includes(s)) S.stokker.unshift(s); lagreStokk(s); }
  visRediger(s, filer.length === 1 ? forste : null);
  if (feil) beskjed(feil === 1 ? 'Ett bilde kunne ikke brukes' : `${feil} bilder kunne ikke brukes`, lite ? 'Bilder må være minst 200 piksler høye og brede.' : 'Prøv et annet bilde.');
}
function glemKort(id) {
  const b = S.bilder.get(id); if (b?.url) URL.revokeObjectURL(b.url);
  S.bilder.delete(id); S.lyder.delete(id); Lager.slett('bilder', id).catch(() => {}); Lager.slett('lyder', id).catch(() => {});
  if (S.spill?.kort.includes(id)) glemSpill();
}
const glemSpill = () => { S.spill = null; Lager.slett('kv', 'spill').catch(() => {}); };
// Sier navnet på kortet: opptaket hvis det finnes, ellers leser enheten opp
function siNavn(id) { if (!S.lesopp || !S.lyd) return; const d = S.lyder.get(id); if (d) Lyd.spill(d).catch(() => Lyd.les(kortnavn(id))); else Lyd.les(kortnavn(id)); }

// ---- dialoger
const apneDlg = () => { if (!dlg.open) dlg.showModal(); };
function beskjed(tittel, tekst) { dlg.innerHTML = `<h2>${esc(tittel)}</h2><p>${esc(tekst)}</p><div class="rad"><button class="knapp" data-gjor="lukk">Greit</button></div>`; apneDlg(); }
function henter(tekst) { dlg.innerHTML = `<h2>${esc(tekst)} …</h2>`; apneDlg(); }
function spor(tittel, tekst, ja, svar) {
  dlg.innerHTML = `<h2>${esc(tittel)}</h2><p>${esc(tekst)}</p><div class="rad"><button class="knapp stille" data-gjor="lukk">Avbryt</button><button class="knapp" id="ja">${esc(ja)}</button></div>`;
  $('#ja').onclick = () => { dlg.close(); svar(); }; apneDlg();
}

// ---- skjermer
function vis(skjerm, html) {
  stoppSpill(); avbrytOpptak(); $('.konfetti')?.remove(); Lyd.stans(); S.skjerm = skjerm; document.body.dataset.skjerm = skjerm; app.innerHTML = html; scrollTo(0, 0);
}
const pille = () => `<button class="pille" data-gjor="baksider" aria-label="${ant(S.stjerner, 'stjerne', 'stjerner')}, se kortbaksidene">${stj(true, 24)}<span>${S.stjerner}</span></button>`;
const topp = (aktiv) => { const n = Regler.neste(S.sett), ny = n && n.ved <= S.stjerner; return `<header class="topp"><div class="logo">${LOGO}<span>Parvis</span></div><nav><button data-gjor="hjem" ${aktiv === 'hjem' ? 'aria-current="page"' : ''}>Spill</button><button data-gjor="baksider" ${aktiv === 'bak' ? 'aria-current="page"' : ''}>Kortbaksider${ny ? '<i class="ny">Ny</i>' : ''}</button></nav>${pille()}</header>`; };
const hode = (tittel, gjor, resten = '') => `<header class="topp smal"><button class="ikon" data-gjor="${gjor}" aria-label="Tilbake">${ik('tilbake')}</button><h1>${esc(tittel)}</h1>${resten}</header>`;

let ledetekst = null;
const erApp = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const iOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const egenSide = window.top === window;
function installer() {
  if (erApp || !egenSide || S.skjulInstaller || !(iOS || ledetekst)) return '';
  return `<section class="installer"><img src="ikon/ikon-192.png" alt=""><div><h2>Legg Parvis på Hjem-skjermen</h2><p>${ledetekst ? 'Da får du fullskjerm og kan spille uten nett.' : 'Trykk på Del i Safari, og velg «Legg til på Hjem-skjerm». Gjør det før du lager kortstokker, for appen har sin egen lagring.'}</p></div>${ledetekst ? '<button class="knapp" data-gjor="installer">Installer</button>' : ''}<button class="knapp blaa" data-gjor="skjulinstaller">Ikke nå</button></section>`;
}
addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); ledetekst = e; if (S.skjerm === 'hjem' && S.klar) visHjem(); });
addEventListener('appinstalled', () => { ledetekst = null; if (S.skjerm === 'hjem') visHjem(); });
if (egenSide && 'serviceWorker' in navigator && /^http/.test(location.protocol)) navigator.serviceWorker.register('sw.js').catch(() => {});

const bunke = (s) => `<span class="bunke">${[2, 1, 0].map((i) => s.kort[i] ? foto(s.kort[i].id) : bak(S.bak)).join('')}</span>`;
function visHjem() {
  const s = finnStokk(S.sist.stokk) ?? STOKKER[0], v = s.kort.length >= 3 ? s.kort : STOKKER[0].kort, p = S.spill;
  const ny = `<button class="nystokk" data-gjor="nystokk"><span>${ik('pluss', 30)}</span><b>Lag med egne bilder</b></button>`;
  const kort = (s) => { const st = Object.entries(S.rekord).filter(([k]) => k.startsWith(s.id + '|')).reduce((n, [, r]) => n + r.maal.filter(Boolean).length, 0); return `<button class="stokk" data-gjor="${s.kort.length < 6 ? 'rediger' : 'oppsett'}:${s.id}">${bunke(s)}<b>${esc(stokknavn(s))}</b><span class="under">${ant(s.kort.length, 'bilde', 'bilder')} ${s.kort.length < 6 ? '' : stj(st > 0, 17) + st}</span></button>`; };
  const kred = [...new Map(Object.values(KORT).filter((k) => k.foto).map((k) => [k.kilde, k])).values()];
  vis('hjem', `${topp('hjem')}<main class="hjem">
<section class="helt"><div class="om"><h1>Hvor er den andre?</h1><p>${p ? `Du er midt i et spill med ${esc(stokknavn(finnStokk(p.stokk)))}.` : 'Snu to kort og finn bildene som hører sammen.'}</p>
<div class="to">${p ? `<button class="knapp hel" data-gjor="fortsett">${ik('spill')}Fortsett spillet</button>` : ''}<button class="knapp ${p ? 'blaa' : ''}" data-gjor="ny:alene">${ik('en')}Spill alene</button><button class="knapp gul" data-gjor="ny:to">${ik('to')}Spill to</button></div></div>
<div class="vifte" aria-hidden="true">${bak(S.bak)}${foto(v[2].id)}${foto(v[0].id)}${foto(v[1].id)}${bak(S.bak)}</div></section>
${installer()}<section><h2>Kortstokkene dine</h2><div class="stokker">${S.stokker.length ? '' : ny}${alleStokker().map(kort).join('')}${S.stokker.length ? ny : ''}</div></section>
<p class="fotnote">Foto: ${kred.map((k) => `<a href="${k.kilde}" target="_blank" rel="noopener">${esc(k.foto)}</a>`).join(', ')} (<a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noopener">CC BY 2.0</a>, beskåret).</p></main>`);
}

// ---- nytt spill
function visOppsett(id, modus) {
  const s = finnStokk(id) ?? STOKKER[0], maks = storst(s); if (!maks) return visRediger(s);
  S.valg = { stokk: s.id, modus: modus ?? S.sist.modus, antall: Math.min(S.sist.antall, maks.antall) }; tegnOppsett();
}
function tegnOppsett() {
  const v = S.valg, s = finnStokk(v.stokk), n = STORRELSER.find((x) => x.antall === v.antall), r = S.rekord[s.id + '|' + v.antall], egen = S.stokker.includes(s), rull = scrollY;
  const g = { 12: [4, 3], 20: [5, 4], 30: [6, 5] }[v.antall], aapne = { 12: [1, 6, 8], 20: [1, 8, 14], 30: [2, 13, 22, 27] }[v.antall];
  const paa = (b) => `aria-pressed="${!!b}"`, maal = [['Finn alle parene', 0], [`Bruk høyst ${n.trekk} trekk`, 1], [`Finn ${TALL[n.rad]} par på rad`, 2]];
  vis('oppsett', `${hode(stokknavn(s), 'hjem', pille())}<main class="oppsett">
<section class="forh"><div class="mini" style="grid-template-columns:repeat(${g[0]},minmax(0,1fr))">${Array.from({ length: v.antall }, (_, i) => aapne.includes(i) ? foto(s.kort[aapne.indexOf(i)].id) : bak(S.bak)).join('')}</div>
<div class="mellom"><span>${v.antall} kort, ${v.antall / 2} par</span>${egen ? `<button class="knapp blaa liten" data-gjor="rediger:${s.id}">${ik('bilder')}Endre bildene</button>` : ''}</div>
${v.modus === 'to' ? '<p class="dus">Finner du et par, får du prøve en gang til. Den med flest par vinner.</p>' : `<div class="maal">${maal.map(([t, i]) => `<div>${stj(!!r?.maal[i])}${t}</div>`).join('')}</div>`}</section>
<section class="valg">
<div><h2>Hvor mange kort?</h2><div class="tre">${STORRELSER.map((x) => { const f = x.antall / 2 - s.kort.length; return `<button class="velg" data-gjor="antall:${x.antall}" ${paa(x === n)} ${f > 0 ? 'disabled' : ''}><b class="tall">${x.antall}</b>${f > 0 ? (egen ? ant(f, 'bilde til', 'bilder til') : 'For få bilder') : x.navn}</button>`; }).join('')}</div></div>
<div><h2>Hvem spiller?</h2><div class="to"><button class="velg" data-gjor="modus:alene" ${paa(v.modus === 'alene')}>${ik('en', 32)}<b>Alene</b></button><button class="velg" data-gjor="modus:to" ${paa(v.modus === 'to')}>${ik('to', 32)}<b>To sammen</b></button></div>
${v.modus === 'to' ? `<div class="to navn">${[0, 1].map((i) => `<label class="felt">Spiller ${i + 1}<input id="spiller${i}" data-spiller="${i}" maxlength="14" autocomplete="off" value="${esc(S.navn[i])}"></label>`).join('')}</div>` : ''}</div>
<div><h2>Kortbakside</h2><div class="baker">${BAKSIDER.filter((b) => b.ved <= S.stjerner).map((b) => `<button data-gjor="bak:${b.id}" aria-label="${b.navn}" ${paa(b.id === S.bak)}>${bak(b.id)}</button>`).join('')}</div></div>
<button class="bryter" role="switch" aria-checked="${S.lesopp}" data-gjor="lesopp">${ik('lyd', 28)}<span>Si navnet når du finner et par</span><i></i></button>
<button class="knapp stor" data-gjor="start">Start spillet</button></section></main>`);
  scrollTo(0, rull);
}

// ---- egne kortstokker
let valgt = null, opptak = null, stokkTid = null;
const smal = matchMedia('(max-width: 1000px)');
function visRediger(s, id) {
  S.rediger = s; valgt = id ?? (smal.matches ? null : s.kort[0]?.id ?? null);
  const n = s.kort.length, neste = STORRELSER.find((x) => x.antall / 2 > n), slots = ['Noen du er glad i', 'Et sted dere har vært', 'Noe som er gøy', 'Et kjæledyr', 'En fin tur', 'Yndlingsleken'];
  vis('rediger', `${hode(n ? 'Kortstokken din' : 'Ny kortstokk', 'hjem', n >= 6 ? `<button class="knapp" data-gjor="oppsett:${s.id}">${ik('spill')}Spill</button>` : '')}<main class="rediger">
<section class="liste"><div class="linje"><label class="felt">Navn på kortstokken<input id="stokknavn" maxlength="24" autocomplete="off" placeholder="For eksempel Familien" value="${esc(s.navn)}"></label><button class="knapp ${n ? 'blaa' : ''}" data-gjor="velgbilder">${ik('bilder')}Velg bilder</button>${beroring ? `<button class="knapp blaa" data-gjor="tabilde">${ik('kamera')}Ta bilde</button>` : ''}</div>
<div class="fliser">${s.kort.map((k) => `<button class="flis" data-gjor="kort:${k.id}" aria-pressed="${k.id === valgt}" aria-label="${esc(k.navn || 'Kort uten navn')}">${foto(k.id)}${S.lyder.has(k.id) ? `<i class="harlyd">${ik('lyd', 16)}</i>` : ''}<span>${esc(k.navn) || '<em>Gi navn</em>'}</span></button>`).join('')}${slots.slice(0, Math.max(1, Math.min(6, 6 - n), (5 - n % 5) % 5)).map((t) => `<button class="tomt" data-gjor="velgbilder">${ik('pluss', 26)}${t}</button>`).join('')}</div>
<div class="mengde"><div><b>${ant(n, 'bilde', 'bilder')}</b><span>${neste ? `${neste.antall / 2 - n} til, så kan du spille med ${neste.antall} kort` : 'Nok til alle størrelsene'}</span></div><div class="bar"><i style="width:${Math.min(100, n / 15 * 100)}%"></i></div><div class="merker"><span style="left:40%">12 kort</span><span style="left:66.700%">20 kort</span><span style="right:0">30 kort</span></div></div>
<div class="bunn"><p class="dus">${S.varig ? 'Bildene og opptakene blir liggende på denne enheten.' : 'Nettleseren husker ikke kortstokken når siden lukkes.'}</p>${n ? `<button class="knapp blaa liten" data-gjor="slettstokk">${ik('slett')}Slett kortstokken</button>` : ''}</div></section>
<aside class="panel" id="panel"></aside></main>`);
  tegnPanel();
}
function tegnPanel() {
  const p = $('#panel'), k = S.rediger.kort.find((x) => x.id === valgt), b = S.bilder.get(valgt); p.classList.toggle('apen', !!k);
  $$('.flis').forEach((f) => f.setAttribute('aria-pressed', f.dataset.gjor === 'kort:' + valgt));
  if (!k || !b) { p.innerHTML = '<div class="tomtpanel"><h2>Slik gjør dere</h2><ol><li>Velg minst seks bilder.</li><li>Trykk på et bilde for å gi det et navn og flytte utsnittet.</li><li>Ta opp en stemme som sier navnet, hvis dere vil. Den spilles av når paret er funnet.</li></ol></div>'; return; }
  p.innerHTML = `<div class="ark"><div class="arktopp"><h2>Kortet</h2><button class="ikon" data-gjor="lukkpanel" aria-label="Lukk">${ik('lukk')}</button></div><div class="ramme" id="ramme"><img alt="" draggable="false"></div>
<label class="felt">Dra i bildet for å flytte. Zoom her<input id="zoom" type="range" min="1" max="4" step="0.01" value="${b.z}"></label>
<label class="felt">Hva heter kortet?<input id="kortnavn" maxlength="24" autocomplete="off" placeholder="For eksempel Mormor" value="${esc(k.navn)}"></label><div class="opptak" id="opptak"></div>
<button class="knapp lys liten" data-gjor="slettkort">${ik('slett')}Fjern bildet</button></div>`;
  tegnOpptak(); utsnitt(b);
}
function tegnOpptak(tar = false) {
  const o = $('#opptak'); if (!o) return;
  if (!Lyd.kanTaOpp) { o.innerHTML = ''; return; }
  o.innerHTML = tar ? `<button class="knapp rod" data-gjor="opptak">${ik('stopp')}Stopp opptaket</button>` : S.lyder.has(valgt)
    ? `<button class="knapp mork" data-gjor="hor">${ik('spill')}Hør</button><button class="knapp lys" data-gjor="opptak" aria-label="Ta opp på nytt">${ik('mik')}</button><button class="knapp lys" data-gjor="slettlyd" aria-label="Slett opptaket">${ik('slett')}</button>`
    : `<button class="knapp mork" data-gjor="opptak">${ik('mik')}Ta opp stemmen</button>`;
}
function avbrytOpptak() { if (opptak) { opptak.avbrutt = true; opptak.stopp?.(); opptak = null; } }
async function taOpp() {
  if (opptak) { opptak.stopp?.(); return; }
  const id = valgt, denne = opptak = {};
  try {
    const r = await Lyd.taOpp((data) => {
      if (opptak === denne) opptak = null; if (denne.avbrutt || !S.bilder.has(id)) return;
      if (data) { S.lyder.set(id, data); lagreTrygt('lyder', { id, data }); const f = $(`.flis[data-gjor="kort:${id}"]`); if (f && !$('.harlyd', f)) $('.foto', f).insertAdjacentHTML('afterend', `<i class="harlyd">${ik('lyd', 16)}</i>`); }
      if (valgt === id) tegnOpptak(); if (data && valgt === id) Lyd.spill(data).catch(() => {});
    });
    denne.stopp = r.stopp; if (denne.avbrutt) r.stopp(); else tegnOpptak(true);
  } catch (e) { if (opptak === denne) opptak = null; tegnOpptak(); beskjed('Mikrofonen er ikke tilgjengelig', egenSide ? 'Tillat mikrofonen for denne siden i innstillingene på enheten, og prøv igjen.' : 'Opptak virker når spillet ligger på Hjem-skjermen. Du kan bruke navn uten opptak her.'); }
}
// Flytter og zoomer utsnittet med én eller to fingre
function utsnitt(b) {
  const r = $('#ramme'), im = $('img', r), zoom = $('#zoom'), pek = new Map(); let avstand = 0, tid;
  const kilde = URL.createObjectURL(new Blob([b.data], { type: 'image/jpeg' }));
  const legg = () => { const q = r.clientWidth, k = q / Math.min(im.naturalWidth, im.naturalHeight) * b.z, w = im.naturalWidth * k, h = im.naturalHeight * k; im.style.cssText = `width:${w}px;height:${h}px;transform:translate(${-(w - q) * b.x}px,${-(h - q) * b.y}px)`; return [w - q, h - q]; };
  const klem = (v) => Math.max(0, Math.min(1, v));
  const lagre = () => { clearTimeout(tid); tid = setTimeout(async () => {
    try { b.flis = await skjaer(im, b); } catch { return; } if (!S.bilder.has(b.id)) return;
    if (b.url) URL.revokeObjectURL(b.url); b.url = null; lagreBilde(b); const f = $(`.flis[data-gjor="kort:${b.id}"] .foto`); if (f) f.src = url(b.id);
  }, 200); };
  im.onload = () => { legg(); URL.revokeObjectURL(kilde); }; im.src = kilde;
  const sett = (z) => { b.z = Math.max(1, Math.min(4, z)); zoom.value = b.z; legg(); };
  zoom.oninput = () => { sett(+zoom.value); lagre(); };
  r.onpointerdown = (e) => { r.setPointerCapture(e.pointerId); pek.set(e.pointerId, [e.clientX, e.clientY]); avstand = 0; };
  r.onpointermove = (e) => {
    const f = pek.get(e.pointerId); if (!f) return; const n = pek.size; pek.set(e.pointerId, [e.clientX, e.clientY]);
    const [mx, my] = legg(); if (mx > 1) b.x = klem(b.x - (e.clientX - f[0]) / n / mx); if (my > 1) b.y = klem(b.y - (e.clientY - f[1]) / n / my);
    if (n === 2) { const [p, q] = [...pek.values()], a = Math.hypot(p[0] - q[0], p[1] - q[1]); if (avstand) sett(b.z * a / avstand); avstand = a; }
    legg();
  };
  r.onpointerup = r.onpointercancel = (e) => { if (pek.delete(e.pointerId)) lagre(); avstand = 0; };
}

// ---- spillet
let brett = null;
function stoppSpill() { if (!brett) return; clearTimeout(brett.tid); clearTimeout(brett.tid2); brett.ro.disconnect(); if (brett.s.aapne.length === 2) { Regler.lukk(brett.s); lagreSpill(); } brett = null; }
const lagreSpill = () => { if (S.spill) lagreTrygt('kv', { id: 'spill', verdi: structuredClone(S.spill) }); };
function startNytt() {
  const v = S.valg, s = finnStokk(v.stokk); S.sist = { ...v }; lagreKv('sist', 'navn');
  S.spill = { ...Regler.nytt(s.kort.map((k) => k.id), v.antall, v.modus), stokk: s.id }; if (v.modus === 'to') S.spill.navn = S.navn.map((n, i) => n.trim() || `Spiller ${i + 1}`);
  lagreSpill(); visSpill(true);
}
const lite = (id) => `<span class="lite">${foto(id)}${foto(id, kortnavn(id))}</span>`;
function visSpill(del) {
  const s = S.spill, to = s.modus === 'to', n = STORRELSER.find((x) => x.antall === s.antall);
  const knapper = [`<button class="ikon" data-gjor="pause" aria-label="Pause">${ik('pause')}</button>`, to ? `<button class="ikon" data-gjor="lyd" id="lydknapp"></button>` : `<button class="ikon" data-gjor="titt" aria-label="Titt på alle kortene. Koster to trekk">${ik('oye')}</button>`];
  const spiller = (i) => `<section class="spiller" id="sp${i}"><span class="ansikt">${esc([...s.navn[i]][0].toUpperCase())}</span><b>${esc(s.navn[i])}</b><strong></strong><small>par</small><div class="haug"></div><span class="tur">Din tur</span></section>`;
  vis('spill', `<div class="spill ${to ? 'duo' : 'solo'}"><div class="felt0"><div class="brett" id="brett">${s.kort.map((id, i) => `<button class="kort" data-kort="${i}"><span class="inn">${bak(S.bak)}${foto(id)}</span></button>`).join('')}</div><div class="rop" id="rop" aria-live="polite"></div></div>
${to ? `<div class="overst">${knapper[0]}<h1 id="hva"></h1>${knapper[1]}</div>${spiller(0)}${spiller(1)}` : `<aside class="status"><div class="knapper">${knapper.join('')}</div><div class="teller"><b id="antall"></b><span> av ${s.antall / 2}</span><small> par funnet</small></div><div class="haug"></div><div class="maal">${['Alle parene', '<span id="trekk"></span>', `${TALL[n.rad][0].toUpperCase() + TALL[n.rad].slice(1)} på rad`].map((t, i) => `<div data-maal="${i}">${stj(false, 26)}<span>${t}</span></div>`).join('')}</div></aside>`}
<div class="dekke" id="dekke" hidden></div></div>`);
  const felt = $('.felt0'), el = $('#brett');
  brett = { s, el, felt, kort: $$('.kort', el), pause: false, titter: false };
  // En sent lastet flis skal ikke avsløre noe, så bildene hentes før kortene kan snus
  $$('.foto', el).forEach((i) => i.decode?.().catch(() => {}));
  const passe = () => { const luft = Math.max(6, Math.min(14, felt.clientWidth / 60)), g = Regler.rutenett(s.antall, felt.clientWidth - 12, felt.clientHeight - 12, luft); if (g.s > 0) el.style.cssText = `--s:${g.s}px;gap:${luft}px;grid-template-columns:repeat(${g.c},${g.s}px)`; };
  brett.ro = new ResizeObserver(passe); brett.ro.observe(felt); passe();
  s.kort.forEach((id, i) => { if (s.eier[i] !== null) brett.kort[i].classList.add('borte'); }); s.aapne.forEach((i) => brett.kort[i].classList.add('oppe'));
  for (const i of [0, 1]) s.par[i].forEach((id) => haug(i).insertAdjacentHTML('beforeend', lite(id)));
  if (del && !rolig.matches) brett.kort.forEach((k, i) => k.animate([{ transform: 'translateY(-60px) scale(.6)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 260, delay: i * 28, easing: 'cubic-bezier(.2,1.2,.4,1)', fill: 'backwards' }));
  // pointerdown gir raskere svar enn click på iPad. Tastatur går via click.
  el.addEventListener('pointerdown', (e) => { if (e.button) return; const k = e.target.closest('.kort'); if (k) { brett.sist = e.timeStamp; snu(+k.dataset.kort); } });
  el.addEventListener('click', (e) => { const k = e.target.closest('.kort'); if (k && e.detail === 0) snu(+k.dataset.kort); });
  tegnStatus(); lydknapp();
}
const haug = (i) => brett.s.modus === 'to' ? $(`#sp${i} .haug`) : $('.haug');
function lydknapp() { const k = $('#lydknapp'); if (k) { k.innerHTML = ik(S.lyd ? 'lyd' : 'stille'); k.setAttribute('aria-label', S.lyd ? 'Slå av lyden' : 'Slå på lyden'); } }
function tegnStatus() {
  const { s, kort } = brett;
  kort.forEach((k, i) => { const oppe = s.aapne.includes(i); k.disabled = s.eier[i] !== null && !oppe; k.setAttribute('aria-label', s.eier[i] !== null && !oppe ? 'Tom plass' : `Kort ${i + 1}${oppe ? ': ' + (kortnavn(s.kort[i]) || 'uten navn') : ''}`); });
  if (s.modus === 'to') {
    for (const i of [0, 1]) { const p = $('#sp' + i); p.classList.toggle('aktiv', s.tur === i); $('strong', p).textContent = s.par[i].length; }
    $('#hva').textContent = s.aapne.length === 1 ? 'Snu et kort til' : `${s.navn[s.tur]} snur`;
  } else {
    $('#antall').textContent = Regler.funnet(s); const n = STORRELSER.find((x) => x.antall === s.antall), m = Regler.maal(s);
    $('#trekk').textContent = s.trekk <= n.trekk ? `${s.trekk} av ${n.trekk} trekk` : `${s.trekk} trekk`; $$('[data-maal]').forEach((d, i) => { $('.stj', d).classList.toggle('paa', m[i]); d.classList.toggle('tapt', i === 1 && s.trekk > n.trekk); });
  }
}
function snu(i) {
  const b = brett; if (!b || b.pause || b.titter || b.slutt) return;
  if (b.s.aapne.length === 2) { if (b.s.aapne.includes(i)) return; rydd(); if (!brett || b.slutt) return; }
  const svar = Regler.snu(b.s, i); if (!svar) return;
  b.kort[i].classList.add('oppe'); lyd('snu'); tegnStatus();
  if (svar === 'ett') return lagreSpill();
  const [p, q] = b.s.aapne, id = b.s.kort[i];
  if (svar === 'par') {
    b.tid2 = setTimeout(() => { if (brett !== b) return; for (const x of [p, q]) b.kort[x].classList.add('par'); lyd('par'); rop(id, i); setTimeout(() => brett === b && siNavn(id), 260); }, 300);
    b.tid = setTimeout(rydd, 1500);
  } else { b.tid2 = setTimeout(() => brett === b && lyd('bom'), 420); b.tid = setTimeout(rydd, 1500); }
  lagreSpill();
}
function rop(id, i) {
  const r = $('#rop'), k = brett.kort[i].getBoundingClientRect(), f = brett.felt.getBoundingClientRect(), navn = kortnavn(id) || 'Et par'; r.textContent = navn + '!'; r.style.fontSize = Math.max(16, Math.min(25, k.width * 0.16)) + 'px'; r.classList.add('paa');
  const b = r.offsetWidth; r.style.left = Math.max(4, Math.min(f.width - b - 4, k.left - f.left + k.width / 2 - b / 2)) + 'px'; r.style.top = Math.min(f.height - r.offsetHeight - 2, k.bottom - f.top - r.offsetHeight * 0.35) + 'px';
}
function rydd() {
  const b = brett, s = b.s; clearTimeout(b.tid); clearTimeout(b.tid2); if (s.aapne.length < 2) return;
  const [p, q] = s.aapne, id = s.kort[p], par = id === s.kort[q], eier = s.eier[p]; Regler.lukk(s); $('#rop').classList.remove('paa');
  if (!par) { for (const x of [p, q]) b.kort[x].classList.remove('oppe'); }
  else {
    const h = haug(eier); h.insertAdjacentHTML('beforeend', lite(id)); const ny = h.lastElementChild; h.scrollTop = 1e5; h.scrollLeft = 1e5; const m = ny.getBoundingClientRect();
    for (const x of [p, q]) {
      const k = b.kort[x], r = k.getBoundingClientRect(); k.classList.remove('par');
      if (rolig.matches) { k.classList.add('borte'); continue; }
      k.classList.add('flyr'); k.animate([{ transform: 'none' }, { transform: `translate(${m.left + m.width / 2 - r.left - r.width / 2}px,${m.top + m.height / 2 - r.top - r.height / 2}px) scale(${m.width / r.width})` }], { duration: 420, easing: 'cubic-bezier(.4,0,.3,1)' }).onfinish = () => { k.classList.remove('flyr'); k.classList.add('borte'); };
    }
    if (!rolig.matches) ny.animate([{ opacity: 0 }, { opacity: 0, offset: 0.9 }, { opacity: 1 }], { duration: 430 });
  }
  tegnStatus(); lagreSpill();
  if (Regler.ferdig(s)) { b.slutt = true; setTimeout(() => brett === b && ferdig(), rolig.matches ? 200 : 700); }
}
function titt() {
  const b = brett; if (!b || b.pause || b.titter || b.slutt) return; if (b.s.aapne.length === 2) rydd(); if (b.slutt) return;
  b.titter = true; Regler.titt(b.s); lyd('snu'); b.kort.forEach((k) => k.classList.add('oppe'));
  setTimeout(() => { if (brett !== b) return; b.kort.forEach((k, i) => k.classList.toggle('oppe', b.s.aapne.includes(i))); b.titter = false; tegnStatus(); lagreSpill(); }, 1900); tegnStatus();
}
function pause(paa) {
  const b = brett; if (!b || b.slutt) return; if (paa && b.s.aapne.length === 2) { rydd(); if (b.slutt) return; }
  b.pause = paa; const d = $('#dekke'); d.hidden = !paa;
  if (paa) { d.innerHTML = `<h2>Pause</h2><button class="knapp" data-gjor="videre">${ik('spill')}Fortsett</button><button class="knapp blaa" data-gjor="omstart">${ik('igjen')}Start på nytt</button><button class="knapp blaa" data-gjor="lydpause">${ik(S.lyd ? 'lyd' : 'stille')}${S.lyd ? 'Lyden er på' : 'Lyden er av'}</button><button class="knapp blaa" data-gjor="hjem">Avslutt</button>`; $('.knapp', d).focus({ preventScroll: true }); }
}

// ---- ferdig
function ferdig() {
  const s = S.spill, to = s.modus === 'to', maal = Regler.maal(s), n = STORRELSER.find((x) => x.antall === s.antall), for_ = S.stjerner, nokkel = s.stokk + '|' + s.antall, r = S.rekord[nokkel];
  S.stjerner += Regler.stjerner(s);
  const rekord = !to && r?.trekk && s.trekk < r.trekk;
  if (!to) { S.rekord[nokkel] = { maal: maal.map((m, i) => m || !!r?.maal[i]), trekk: Math.min(s.trekk, r?.trekk ?? 1e9) }; lagreKv('rekord'); }
  lagreKv('stjerner'); glemSpill();
  const ny = BAKSIDER.filter((b) => b.ved > for_ && b.ved <= S.stjerner).at(-1), neste = Regler.neste(S.stjerner), [a, b] = s.par.map((p) => p.length);
  const tittel = !to ? `Du fant alle ${TALL[s.antall / 2]} parene!` : a === b ? 'Det ble uavgjort!' : `${s.navn[a > b ? 0 : 1]} vant!`;
  const alle = [...s.par[a >= b ? 0 : 1], ...s.par[a >= b ? 1 : 0]].slice(0, 7), linje = (paa, t, u, i) => `<div class="tatt" style="--n:${i}">${stj(paa, 46)}<div><b>${t}</b><small>${u}</small></div></div>`;
  S.valg = { stokk: s.stokk, modus: s.modus, antall: s.antall };
  vis('ferdig', `<main class="ferdig"><div class="collage" aria-hidden="true">${alle.map((id) => foto(id)).join('')}</div><section class="res"><h1>${esc(tittel)}</h1><div class="liste2">${to
    ? [0, 1].map((i) => `<div class="tatt"><span class="ansikt p${i}">${esc([...s.navn[i]][0].toUpperCase())}</span><div><b>${esc(s.navn[i])}</b><small>${ant(s.par[i].length, 'par', 'par')}</small></div></div>`).join('') + linje(true, 'Én stjerne', 'For et spill sammen', 2)
    : linje(true, 'Alle parene', `${s.antall} av ${s.antall} kort`, 0) + linje(maal[1], `Høyst ${n.trekk} trekk`, `Du brukte ${s.trekk}${rekord ? '. Ny rekord!' : ''}`, 1) + linje(maal[2], `${TALL[n.rad][0].toUpperCase() + TALL[n.rad].slice(1)} par på rad`, `Det beste var ${s.lengst}`, 2)}</div>
<div class="to"><button class="knapp" data-gjor="start">${ik('igjen')}Spill igjen</button><button class="knapp blaa" data-gjor="hjem">Ny kortstokk</button></div></section>
<section class="aapnet">${ny ? `${bak(ny.id)}<div><h2>Ny kortbakside: ${ny.navn}</h2><p>Du har ${ant(S.stjerner, 'stjerne', 'stjerner')}.${neste ? ` Neste kommer på ${neste.ved}.` : ' Nå har du alle!'}</p></div><button class="knapp mork" data-gjor="brukny:${ny.id}">Bruk den</button>`
    : neste ? `<span class="hemmelig">${bak(neste.id)}${ik('laas', 30)}</span><div><h2>${ant(neste.ved - S.stjerner, 'stjerne', 'stjerner')} til ${neste.navn}</h2><div class="bar"><i style="width:${S.stjerner / neste.ved * 100}%"></i></div></div>` : `${bak(S.bak)}<div><h2>Du har ${S.stjerner} stjerner</h2><p>Alle kortbaksidene er dine.</p></div>`}</section></main>`);
  lyd('ferdig'); if (ny) setTimeout(() => lyd('stjerne'), 900); konfetti();
}
function konfetti() {
  if (rolig.matches) return; const f = ['#FFCB3D', '#FF7F4D', '#7DB2F5', '#EAF2FD', '#F58ABB'], el = document.createElement('div'); el.className = 'konfetti'; el.setAttribute('aria-hidden', 'true');
  el.innerHTML = Array.from({ length: 34 }, (_, i) => `<i style="left:${Math.random() * 100}%;background:${f[i % 5]};--v:${(Math.random() * 2 - 1).toFixed(2)};animation-delay:${(Math.random() * 0.8).toFixed(2)}s"></i>`).join('');
  document.body.append(el); setTimeout(() => el.remove(), 4200);
}

// ---- kortbaksider
function visBaksider() {
  const n = Regler.neste(S.stjerner), igjen = n && n.ved - S.stjerner, tall = (x) => { const t = TALL[x] ?? String(x); return t[0].toUpperCase() + t.slice(1); };
  const nye = BAKSIDER.filter((b) => b.ved > S.sett && b.ved <= S.stjerner).map((b) => b.id);
  vis('baksider', `${topp('bak')}<main class="bel"><div class="hode"><h1>${n ? `${igjen === 1 ? 'Én stjerne' : tall(igjen) + ' stjerner'} til ${n.navn}` : 'Alle baksidene er dine!'}</h1><p>Du får opptil tre stjerner i hvert spill.</p></div>
<div class="alle">${BAKSIDER.map((b) => { const har = b.ved <= S.stjerner, bruk = b.id === S.bak; return `<div class="side ${har ? '' : 'last'} ${bruk ? 'bruk' : ''}"><div class="bilde">${bak(b.id)}${har ? '' : `<span class="laas">${ik('laas', 30)}</span>`}${nye.includes(b.id) ? '<i class="ny">Ny</i>' : ''}</div><div class="mellom"><b>${b.navn}</b>${bruk ? `<span class="ibruk">${ik('hake', 20)}I bruk</span>` : har ? `<button class="knapp blaa liten" data-gjor="brukbak:${b.id}">Bruk</button>` : `<span class="ved">${stj(true, 20)}${b.ved}</span>`}</div></div>`; }).join('')}</div></main>`);
  if (S.sett !== S.stjerner) { S.sett = S.stjerner; lagreKv('sett'); }
}

// ---- handlinger
const settBak = (id) => { if (BAKSIDER.find((b) => b.id === id).ved <= S.stjerner) { S.bak = id; lagreKv('bak'); } };
const lagreNavn = () => { clearTimeout(stokkTid); const s = S.rediger; if (s && S.stokker.includes(s)) stokkTid = setTimeout(() => lagreStokk(s), 300); };
const GJOR = {
  async installer() { const l = ledetekst; ledetekst = null; await l?.prompt(); visHjem(); }, skjulinstaller() { S.skjulInstaller = true; lagreKv('skjulInstaller'); visHjem(); },
  hjem: visHjem, baksider: visBaksider, lukk: () => dlg.close(), ny: (modus) => visOppsett(S.sist.stokk, modus), oppsett: (id) => visOppsett(id), fortsett: () => visSpill(),
  antall(n) { S.valg.antall = +n; tegnOppsett(); }, modus(m) { S.valg.modus = m; tegnOppsett(); }, bak(id) { settBak(id); tegnOppsett(); }, brukbak(id) { settBak(id); visBaksider(); }, brukny(id) { settBak(id); visOppsett(S.valg.stokk); },
  lesopp() { S.lesopp = !S.lesopp; lagreKv('lesopp'); tegnOppsett(); }, start: startNytt,
  titt, pause: () => pause(true), videre: () => pause(false), lyd() { S.lyd = !S.lyd; if (!S.lyd) Lyd.stans(); lagreKv('lyd'); lydknapp(); }, lydpause() { GJOR.lyd(); pause(true); },
  omstart() { const s = S.spill; S.valg = { stokk: s.stokk, modus: s.modus, antall: s.antall }; startNytt(); },
  nystokk: () => visRediger({ id: 'min-' + Date.now(), navn: '', laget: Date.now(), kort: [] }), rediger: (id) => visRediger(finnStokk(id)),
  velgbilder: () => $('#fil').click(), tabilde: () => $('#kamera').click(),
  kort(id) { avbrytOpptak(); valgt = id; tegnPanel(); }, lukkpanel() { avbrytOpptak(); valgt = null; tegnPanel(); }, opptak: taOpp,
  hor: () => Lyd.spill(S.lyder.get(valgt)).catch(() => beskjed('Opptaket kunne ikke spilles av', 'Ta det opp på nytt.')),
  slettlyd() { S.lyder.delete(valgt); Lager.slett('lyder', valgt).catch(() => {}); $(`.flis[data-gjor="kort:${valgt}"] .harlyd`)?.remove(); tegnOpptak(); },
  slettkort() { const s = S.rediger, id = valgt; spor('Fjerne bildet?', 'Bildet og opptaket fjernes fra kortstokken.', 'Fjern', () => { s.kort = s.kort.filter((k) => k.id !== id); lagreStokk(s); glemKort(id); visRediger(s); }); },
  slettstokk() { const s = S.rediger; spor(`Slette ${stokknavn(s)}?`, 'Bildene og opptakene fjernes fra spillet. Du beholder stjernene.', 'Slett', () => {
    clearTimeout(stokkTid); S.stokker = S.stokker.filter((x) => x !== s); s.kort.forEach((k) => glemKort(k.id)); Lager.slett('stokker', s.id).catch(() => {}); for (const k in S.rekord) if (k.startsWith(s.id + '|')) delete S.rekord[k]; lagreKv('rekord'); if (S.spill?.stokk === s.id) glemSpill(); S.rediger = null; visHjem(); }); },
};
document.addEventListener('click', (e) => { const k = e.target.closest('[data-gjor]'); if (!k) return; const [navn, ...arg] = k.dataset.gjor.split(':'); GJOR[navn](...arg); });
document.addEventListener('input', (e) => {
  const t = e.target;
  if (t.dataset.spiller) S.navn[t.dataset.spiller] = t.value;
  else if (t.id === 'stokknavn') { S.rediger.navn = t.value; lagreNavn(); }
  else if (t.id === 'kortnavn') { const k = S.rediger.kort.find((x) => x.id === valgt); k.navn = t.value; const f = $(`.flis[data-gjor="kort:${valgt}"]`); f.lastElementChild.innerHTML = esc(k.navn) || '<em>Gi navn</em>'; f.setAttribute('aria-label', k.navn || 'Kort uten navn'); lagreNavn(); }
});
document.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.matches('input')) e.target.blur(); });
for (const id of ['#fil', '#kamera']) $(id).addEventListener('change', async (e) => { const f = [...e.target.files]; e.target.value = ''; await mottaBilder(f); });
document.addEventListener('visibilitychange', () => { if (document.hidden) { avbrytOpptak(); tegnOpptak(); if (brett) pause(true); } });
for (const t of ['gesturestart', 'dblclick']) document.addEventListener(t, (e) => { if (S.skjerm === 'spill') e.preventDefault(); });

window.parvis = { S, get brett() { return brett; } };
async function start(d) {
  app.innerHTML = '<p class="laster">Henter kortene …</p>'; S.varig = await Lager.start();
  try {
    const [stokker, bilder, lyder, kv] = await Promise.all(['stokker', 'bilder', 'lyder', 'kv'].map(Lager.alle));
    bilder.forEach((b) => S.bilder.set(b.id, b)); lyder.forEach((l) => S.lyder.set(l.id, l.data));
    S.stokker = stokker.sort((a, b) => b.laget - a.laget).map((s) => ({ ...s, kort: s.kort.filter((k) => S.bilder.has(k.id)) }));
    for (const { id, verdi } of kv) if (id in S) S[id] = verdi;
    if (S.spill && (!finnStokk(S.spill.stokk) || S.spill.kort.some((k) => !KORT[k] && !S.bilder.has(k)))) glemSpill();
    if (S.spill?.aapne.length === 2) Regler.lukk(S.spill);
    if (S.spill && Regler.ferdig(S.spill)) { S.klar = true; return ferdig(); }
  } catch { S.varig = false; }
  S.klar = true; if (d?.spill && S.spill) visSpill(); else visHjem();
}
window.claude?.hot?.snapshot?.(() => ({ spill: S.skjerm === 'spill' }));
if (window.claude?.hot?.ready) window.claude.hot.ready(start); else start(window.claude?.hot?.data);
}
