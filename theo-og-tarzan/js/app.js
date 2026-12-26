// Knapper, berøring og alt barnet kan gjøre med kattene
const $ = (q, r = document) => r.querySelector(q);
const NAA = () => Date.now();
let modus = null, sisteTikk = 0, forrige = 0, lagreTid = 0, toastT = 0, chipT = 0, borte = null, klar = false;
const FORT = [
  ['mat', 'Mat', 'skaal-mat-full'], ['vann', 'Vann', 'skaal-vann-full'], ['kos', 'Kos', 'hjerte'], ['lek', 'Lek', 'fjaer'],
  ['pels', 'Børst', 'borste'], ['sovn', 'Sov', 'sover'], ['do', 'Kattedo', 'kattedo'], ['moro', 'Moro', 'noste'],
];
const FARGER = [['roed', 'Rødt', 1], ['blaa', 'Blått', 1], ['gul', 'Gult', 2], ['lilla', 'Lilla', 3], ['rosa', 'Rosa', 4], ['mint', 'Mint', 5]];
const PYNT = [['bjelle', 'Bjelle', 1], ['sloyfe', 'Sløyfe', 2], ['hjerte', 'Hjerte', 4]];
const TING = ['kattedo', 'skaal-mat-full', 'skaal-mat-tom', 'skaal-vann-full', 'skaal-vann-tom', 'seng-rosa', 'seng-blaa'];
const LEKER = [['fjaer', 'Fjær'], ['noste', 'Garnnøste'], ['mus', 'Lekemus']];
const K = () => S.katter[S.valgt], N = () => KATTER[S.valgt].navn, andre = () => (S.valgt === 'theo' ? 'tarzan' : 'theo');
const NIVA = [0, 0, 20, 60, 120, 200, 300, 420, 560, 720, 900];
const ord = (h) => (h < 30 ? 'lav' : h < 60 ? 'middels' : 'bra');

function si(t, ms = 2800) { const e = $('#si'); e.textContent = t; e.hidden = false; toastT = performance.now() + ms; }
function skriv(t) { S.dagbok.unshift({ t: NAA(), tekst: t }); S.dagbok.length = Math.min(S.dagbok.length, 40); }
function lagre() { Lager.lagre(); }
function brukt() { S.aktiv = NAA(); }

// vennskap: nytt nivå gir fest og av og til nytt til halsbåndet
const nivaSett = {};
function sjekkNiva() {
  for (const id of IDER) {
    const n = niva(S.katter[id]); if (nivaSett[id] === undefined) nivaSett[id] = n; if (n <= nivaSett[id]) continue; nivaSett[id] = n;
    const nytt = [...FARGER, ...PYNT].filter((f) => f[2] === n).map((f) => f[1].toLowerCase()), stue = STUER.find((q) => q[2] === n && !IDER.some((b) => b !== id && niva(S.katter[b]) >= n)); const a = Scene.A[id];
    Scene.dryss('hjerte', a.x, a.y - 300, 16, { br: 220, ho: 160, v: 160, opp: 90, liv: 2 }); Scene.dryss('stjerne', a.x, a.y - 300, 10, { br: 220, ho: 160, v: 200, opp: 80, liv: 1.8 }); Lyd.spill('dag');
    si(`${KATTER[id].navn} og du er bestevenner på nivå ${n}!` + (nytt.length ? ` Nytt til halsbåndet: ${nytt.join(' og ')}.` : '') + (stue ? ` Ny stue under Moro: ${stue[1]}.` : ''), 5200); skriv(`Vennskapet med ${KATTER[id].navn} kom til nivå ${n}.`); lagre(); if (modus === 'band') bar();
  }
}

// ---- hendelser fra tiden
// ---- runden: når et stell er over, kommer neste ønske
const innsats = { theo: {}, tarzan: {} }; // hvor mye katten har fått av hvert stell siden sist
const NOK = { lek: 18, kos: 12, pels: 24 };
const EFFEKT = { lek: (n) => `${n} ble tørst og rufsete av all leken.`, pels: (n) => `${n} er fin i pelsen og vil gjerne ha kos.`, kos: (n) => `All kosen gjorde ${n} sulten.`, mat: () => '', vann: () => '' };
function ferdigMed(ider, b) {
  const L = ider.map((id) => [id, utfort(S, id, b)]), nye = L.filter((q) => q[1] === 'nytt').map((q) => KATTER[q[0]].navn), trott = L.filter((q) => q[1] === 'ferdig').map((q) => q[0]);
  const t = !nye.length ? '' : nye.length > 1 && b === 'lek' ? `${nye.join(' og ')} ble tørste og rufsete av all leken.` : EFFEKT[b](nye[0]); if (t) si(t, 3600);
  for (const id of trott) { const a = Scene.A[id]; a.gjesp = 1.5; Scene.dryss('hjerte', a.x, a.y - 300, 16, { br: 230, ho: 160, v: 140, opp: 90, liv: 2 }); Scene.dryss('stjerne', a.x, a.y - 300, 8, { br: 230, ho: 160, v: 160, opp: 80, liv: 1.7 }); Lyd.spill('dag'); si(`${KATTER[id].navn} har fått alt og er god og trøtt. Legg ${KATTER[id].navn} i senga, så er du ferdig.`, 5000); }
  lagre(); bar(true); chips();
}
// kos, lek og børsting er over når fingeren er løftet og knapperaden er tilbake
function sjekkInnsats() {
  if (modus || Scene.peker.nede) return;
  for (const b of ['lek', 'pels', 'kos']) { const F = IDER.filter((id) => innsats[id][b] >= NOK[b]); if (F.length) { for (const id of F) innsats[id][b] = 0; return ferdigMed(F, b); } }
}
// når begge har fått alt og er lagt, er det trygt å legge fra seg spillet
function alleFerdige() {
  const alle = doVerdi(S) >= 50 && IDER.every((id) => { const k = S.katter[id]; return k.fornoyd && (k.gjor === 'sov' || (k.sovn > 60 && !k.gjor)); });
  if (!IDER.every((id) => S.katter[id].fornoyd)) { S.ferdigVist = false; return; }
  if (!alle || S.ferdigVist || modus || !$('#dlg').hidden) return; S.ferdigVist = true; lagre(); skriv('Theo og Tarzan fikk alt de trengte.'); Lyd.spill('dag');
  dialog('<div class="par"></div><h2>Alt er gjort!</h2><p>Theo og Tarzan har fått alt de trenger, og har det fint i noen timer.</p><p>Nå kan du legge fra deg spillet.</p><button class="ferdig" data-g="lukk">Ha det, katter!</button>'); par();
}
function hendte(id, hva, t, min) {
  const k = S.katter[id], n = KATTER[id].navn, a = Scene.A[id];
  if (hva === 'ferdig-spis') { Lyd.spill('bra'); Scene.dryss('hjerte', a.x, a.y - 220, 5, { br: 120 }); skriv(`${n} har spist opp maten.`); etterpaa(a); ferdigMed([id], 'mat'); }
  if (hva === 'ferdig-drikk') { Scene.dryss('drape', a.x, a.y - 180, 4, { g: 300, liv: 0.8 }); etterpaa(a); ferdigMed([id], 'vann'); }
  if (hva === 'ferdig-do') { hjem(id); if (S.sand.length === 4) si('Kattedoen begynner å bli full.'); }
  if (hva === 'ferdig-sov') { a.gjesp = 1.5; skriv(`${n} våknet etter å ha sovet i ${tidOrd(min)}.`); hjem(id); if (!erNatt(t)) si(`${n} er uthvilt og har det helt fint.`, 3600); }
  if (hva.startsWith('ferdig')) { lagre(); bar(true); }
}
// etter maten vasker katten seg i ansiktet før den går
function etterpaa(a) { if (IDER.some((b) => S.katter[b].ko)) return hjem(IDER.find((b) => Scene.A[b] === a)); a.vask = 2.6; a.vs = a.side || 1; a.vent = 3; }
const hjem = (id) => { const h = STED.hjem[id]; Scene.gaTil(id, h.x, h.y); };
function sendTil(id, hva, lagt, fart) {
  const k = S.katter[id]; k.skal = hva; const m = Scene.maal(id, hva);
  Scene.gaTil(id, m.x, m.y, () => { if (k.skal !== hva) return; begynn(S, id, hva, NAA(), hendte, lagt); lagre(); bar(true); }, fart || 280);
}
function vekk(id) { const k = S.katter[id]; if (k.gjor !== 'sov') return; k.lagt = false; k.gjor = null; Scene.A[id].gjesp = 1.5; hjem(id); }
function tidOrd(m) { m = Math.round(m); if (m < 1) return 'et lite øyeblikk'; if (m === 1) return 'ett minutt'; if (m < 60) return `${m} minutter`; const t = Math.round(m / 60); if (t < 48) return t === 1 ? 'en time' : `${t} timer`; return `${Math.round(m / 1440)} dager`; }

// ---- det barnet gjør
const GJOR = {
  mat() { gi('spis'); },
  vann() { gi('drikk'); },
  kos() { stopp(); settModus('kos'); },
  pels() { // en katt som sover setter seg opp, og det er alltid noen floker å finne
    vekk(S.valgt); stopp(); settModus('borst'); const b = Math.max(0.3, klem((92 - K().pels) / 80, 0, 1)); Pels.sett(S.valgt, b); Scene.borsten.bust = Pels.andel(S.valgt); Scene.borsten.fra = K().pels;
  },
  lek() {
    const v = K(); if (v.sovn < 12) return si(`${N()} er for trøtt til å leke. Legg ${N()} i senga først.`);
    if (v.gjor === 'sov') { vekk(S.valgt); }
    S.katter[S.valgt].skal = null; settModus('lek'); const L = Scene.leke; L.x = klem(Scene.A[S.valgt].x + 150, 200, 1500); L.y = lekeY(700); L.sist = Scene.tid;
  },
  sovn() {
    const v = K(); if (v.gjor === 'sov') { vekk(S.valgt); si(`God morgen, ${N()}!`); Lyd.spill('mjau', KATTER[S.valgt].stemme); }
    else if (v.sovn >= HELT && !erNatt(NAA())) si(`${N()} er lys våken og vil ikke legge seg.`); else { v.gjor = null; sendTil(S.valgt, 'sov', true); si(`Sov godt, ${N()}.`); } ferdig(); bar();
  },
  do() { doDialog(); },
  band() { stopp(); settModus('band'); },
  moro() { moroMeny(); },
};
// mat og vann gis til den valgte katten. Ligger den andre ved skålene, venter denne på tur
function gi(hva) {
  const id = S.valgt, v = K(), n = N(), b = hva === 'spis' ? 'mat' : 'vann'; if (v.gjor === hva || v.skal === hva) return;
  const sov = v.gjor === 'sov'; vekk(id); v.gjor = null; v.skal = null; v.ko = null;
  if (opptatt(S, id)) { v.ko = hva; si(`${n} venter til ${KATTER[andre()].navn} er ferdig.`); }
  else { si(v[b] >= HELT ? (b === 'mat' ? `${n} er helt mett, men spiser gjerne litt til.` : `${n} er helt utørst, men tar gjerne en slurk.`) : sov ? (b === 'mat' ? `${n} våknet av matlukta.` : `${n} våknet og vil ha en slurk.`) : b === 'mat' ? `${n} får mat.` : `${n} får friskt, kaldt vann.`); server(id, hva); }
  ferdig(); bar();
}
function server(id, hva) {
  const a = Scene.A[id], mat = hva === 'spis', P = mat ? STED.mat : STED.vann; a.vask = 0; a.vent = 0; iSkaal(S, mat, 100); S.katter[id].ko = null;
  Scene.dryss(mat ? 'kule' : 'drape', P.x, P.y - 300, mat ? 26 : 22, { br: mat ? 80 : 60, ho: 120, v: mat ? 30 : 20, opp: -160, g: 900, liv: 1, k: '#B87840', m: P.y - (mat ? 84 : 78) });
  if (mat) { Lyd.spill('knas'); setTimeout(() => Lyd.spill('knas'), 160); } else Lyd.spill('hell'); sendTil(id, hva);
}
function stopp() { const v = K(); v.ko = null; if (v.gjor !== 'sov') { v.gjor = null; v.skal = null; if (Scene.A[S.valgt].x < 700) hjem(S.valgt); } }
function ferdig() { brukt(); sjekkNiva(); lagre(); }
const lekeY = (y) => (Scene.leke.type === 'fjaer' ? klem(y, 300, 850) : klem(y, 800, 935));
function settModus(m) { if (Eget.steder[modus] && m !== modus) { Eget.slutt(); hjem(S.valgt); } if (modus === 'gjemsel' && m !== 'gjemsel') { Gjemsel.slutt(); for (const id of IDER) if (!S.katter[id].gjor && !S.katter[id].skal) hjem(id); } if (modus === 'triks' && m !== 'triks') Triks.slutt(); if (['lek', 'triks'].includes(modus) && m !== modus) for (const id of IDER) if (!S.katter[id].gjor && !S.katter[id].skal) hjem(id); modus = m; Lyd.purr(false); Scene.kam.fri = null; document.body.dataset.modus = m || ''; bar(); lagre(); }
function velg(id, stille) { if ((modus === 'triks' || Eget.paa) && id !== S.valgt) settModus(null); if (modus === 'gjemsel' && id !== S.valgt) settModus(null); if (S.valgt !== id) { S.valgt = id; if (!stille) Lyd.spill('trykk'); } Scene.kam.fri = null; bar(); chips(); lagre(); }

// ---- knapperaden nederst
const maler = (v) => `<span class="mal ${ord(v)}"><i style="width:${Math.round(v)}%"></i></span>`;
const verdi = (b) => (b === 'do' ? doVerdi(S) : b === 'moro' ? null : K()[b]);
const bilde = (n) => `<img src="img/${n}.webp" alt="" draggable="false">`;
let barNokkel = '';
function bar(bareTall) {
  const el = $('#bar'), sov = K().gjor === 'sov';
  const nokkel = [modus, S.valgt, sov, JSON.stringify(K().band), niva(K()), S.lyd, Gjemsel.trinn, Eget.paa?.nokkel()].join();
  if (bareTall && nokkel === barNokkel) { for (const m of el.querySelectorAll('[data-m]')) { const v = verdi(m.dataset.m); m.firstElementChild.className = 'mal ' + ord(v); m.firstElementChild.firstElementChild.style.width = Math.round(v) + '%'; const b = m.closest('button'); if (b) b.setAttribute('aria-label', `${b.dataset.navn}, ${Math.round(v)} av 100`); } return; }
  barNokkel = nokkel; let h = '';
  const tall = (b) => `<span class="mw" data-m="${b}">${maler(verdi(b))}</span>`;
  if (!modus) h = FORT.map(([b, t, i]) => { const n = b === 'sovn' && sov ? 'Vekk' : t, v = verdi(b); return `<button class="knapp" data-g="${b}" data-navn="${n}" aria-label="${n}${v === null ? '' : `, ${Math.round(v)} av 100`}">${bilde(i === 'sover' ? `${S.valgt}-sover` : i)}<b>${n}</b>${v === null ? `<span class="venn">Nivå ${niva(K())}</span>` : tall(b)}</button>`; }).join('');
  else if (modus === 'kos') h = `<p class="hint">Stryk ${N()} med fingeren</p>${tall('kos')}<button class="ferdig" data-g="ferdig">Ferdig</button>`;
  else if (modus === 'borst') h = `<p class="hint">Børst pelsen til ${N()} glatt</p>${tall('pels')}<button class="ferdig" data-g="ferdig">Ferdig</button>`;
  else if (modus === 'lek') h = LEKER.map(([l, t]) => `<button class="knapp leke" data-leke="${l}" aria-pressed="${Scene.leke.type === l}">${bilde(l)}<b>${t}</b></button>`).join('') + `<div class="midt"><p class="hint">Dra leken rundt</p>${tall('lek')}</div><button class="ferdig" data-g="ferdig">Ferdig</button>`;
  else if (modus === 'band') { const n = niva(K()), b = K().band; h = `<div class="valg">${FARGER.map(([f, t, l]) => `<button class="farge" style="--c:${BAND[f][0]};--d:${BAND[f][1]}" data-farge="${f}" aria-pressed="${b.farge === f}" ${l > n ? 'disabled' : ''} aria-label="${t}${l > n ? `, kommer på nivå ${l}` : ''}">${l > n ? `<small>Nivå ${l}</small>` : ''}</button>`).join('')}</div><div class="valg">${PYNT.map(([p, t, l]) => `<button class="pynt" data-pynt="${p}" aria-pressed="${b.pynt === p}" ${l > n ? 'disabled' : ''}>${t}${l > n ? `<small>Nivå ${l}</small>` : ''}</button>`).join('')}</div><button class="ferdig" data-g="ferdig">Ferdig</button>`; }
  else if (modus === 'gjemsel') h = Gjemsel.knapper();
  else if (modus === 'triks') h = Triks.knapper();
  else if (Eget.paa) h = Eget.paa.knapper();
  el.innerHTML = h; el.className = 'm-' + (modus === 'gjemsel' || Eget.paa ? 'kos' : modus === 'triks' ? 'lek triks' : modus || 'alt');
}

// ---- katteportrettene øverst
// ett ord for hver grad: litt, trist, veldig trist, fortvilt
const TILSTAND = { mat: ['Litt sulten', 'Sulten', 'Skrubbsulten'], vann: ['Litt tørst', 'Tørst', 'Kjempetørst'], kos: ['Vil ha kos', 'Savner kos', 'Ensom og trist'], lek: ['Vil leke', 'Kjeder seg', 'Veldig trist'], pels: ['Litt bustete', 'Bustete', 'Full av floker'], do: ['Doen er full', 'Doen er full', 'Doen er skitten'] };
const uttrykk = (id) => { const s = sorg(S, id); return { apen: S.katter[id].gjor === 'sov' ? 0 : 1, blid: s > 0 ? 0 : 1, sorg: s, uttrykk: ansiktFor(s), taare: klem((s - 0.5) / 0.5), tid: NAA() / 1000 % 1000, oreV: ansiktFor(s) ? 0 : -s * 1.35, oreH: ansiktFor(s) ? 0 : s * 1.35, sy: s * 0.3 }; };
function tilstand(id) { const k = S.katter[id]; if (k.gjor === 'sov') return 'Sover'; if (k.gjor === 'spis') return 'Spiser'; if (k.gjor === 'drikk') return 'Drikker'; if (k.gjor === 'do') return 'På do'; if (k.ko) return 'Venter på tur'; const g = grad(sorg(S, id)); return g === 4 ? 'Fortvilt' : g ? TILSTAND[verst(S, id).b][g - 1] : k.sovn < 30 ? 'Trøtt' : ['mat', 'vann', 'kos', 'lek', 'pels'].every((b) => k[b] >= 95) && doVerdi(S) > 80 ? 'Helt fornøyd' : 'Har det fint'; }
function chips() {
  const w = $('#katter');
  if (!w.children.length) w.innerHTML = IDER.map((id) => `<button class="chip" data-katt="${id}"><canvas width="144" height="144"></canvas><span><b>${KATTER[id].navn}</b><em></em></span></button>`).join('');
  for (const id of IDER) {
    const e = $(`[data-katt="${id}"]`, w), k = S.katter[id], h = humor(S, id), t = tilstand(id), sov = k.gjor === 'sov'; e.setAttribute('aria-pressed', S.valgt === id); $('em', e).textContent = t; e.setAttribute('aria-label', `${KATTER[id].navn}: ${t}`); e.style.setProperty('--h', Math.round(h * 3.6) + 'deg'); e.dataset.h = ord(h + 8);
    const c = $('canvas', e), x = c.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, 144, 144); portrett(x, id, 72, 72, 58, uttrykk(id));
  }
}

// ---- dialoger
function dialog(html, kl = '') { const d = $('#dlg'); d.innerHTML = `<div class="kort ${kl}" role="dialog" aria-modal="true" tabindex="-1">${html}</div>`; d.hidden = false; $('.kort', d).focus({ preventScroll: true }); }
function lukk() { $('#dlg').hidden = true; $('#dlg').innerHTML = ''; lagre(); }
function doDialog() {
  brukt(); if (S.sand.length === 0) return si('Kattedoen er helt ren.');
  dialog(`<h2>Rens kattedoen</h2><p>Trykk på klumpene, så tar spaden dem.</p><div class="sand">${S.sand.map((k, i) => `<button class="klump" data-klump="${i}" style="left:${k.x}%;top:${k.y}%" aria-label="Klump">${bilde('klump')}</button>`).join('')}<img class="spade" src="img/spade.webp" alt=""></div><button class="ferdig" data-g="lukk">Lukk</button>`, 'bred');
}
function ta(b) {
  if (b.classList.contains('vekk')) return; const sp = $('.spade'); sp.style.left = b.style.left; sp.style.top = b.style.top; sp.classList.remove('graver'); void sp.offsetWidth; sp.classList.add('graver'); b.classList.add('vekk'); Lyd.spill('skrap');
  S.sand.pop(); for (const id of IDER) S.katter[id].venn += 1.2; lagre();
  if (S.sand.length === 0) setTimeout(() => { lukk(); si('Kattedoen er ren og fin!'); Lyd.spill('bra'); for (const id of IDER) Scene.dryss('stjerne', STED.do.x, STED.do.y - 120, 6, { br: 220 }); ferdig(); bar(); }, 650);
}
function dagbok() {
  const dager = Math.floor((NAA() - S.start) / 86400000) + 1, f = new Intl.DateTimeFormat('nb-NO', { weekday: 'short', hour: '2-digit', minute: '2-digit' });
  dialog(`<h2>Katteboka</h2><div class="venner">${IDER.map((id) => { const k = S.katter[id], n = niva(k), a = NIVA[n], b = NIVA[n + 1]; return `<section><h3>${KATTER[id].navn}</h3><p>Vennskap, nivå ${n}</p><span class="mal bra"><i style="width:${b ? Math.round((k.venn - a) / (b - a) * 100) : 100}%"></i></span></section>`; }).join('')}</div><p>Dere har bodd sammen i ${dager === 1 ? 'én dag' : dager + ' dager'}.</p><ul class="logg">${S.dagbok.slice(0, 14).map((d) => `<li><time>${f.format(d.t)}</time>${d.tekst}</li>`).join('')}</ul><button class="ferdig" data-g="lukk">Lukk</button>`, 'bred');
}
function velkommen() { dialog(`<div class="par"></div><h2>Theo og Tarzan har flyttet inn!</h2><p>De trenger mat, vann, kos, lek og søvn hver dag. Trykk på en katt øverst for å velge hvem du steller. Tiden går for dem også når spillet er lukket, så kom innom og se hvordan de har det.</p><button class="ferdig" data-g="hei">Hei, katter!</button>`); par(); }
function tilbake(r) {
  const liste = (a) => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' og ' + a.at(-1));
  const l = IDER.map((id) => { const q = r[id], d = []; if (q.sov > 20) d.push(`sov i ${tidOrd(q.sov)}`); if (q.spis) d.push(q.spis === 1 ? 'spiste ett måltid' : `spiste ${q.spis} måltider`); if (q.drikk) d.push('drakk vann'); if (q.do) d.push('var på do'); return `<p><b>${KATTER[id].navn}</b> ${d.length ? liste(d) : 'ventet på deg'}.</p>`; });
  const m = new Set(); for (const id of IDER) for (const b of BEHOV) if (S.katter[id][b] < (b === 'sovn' ? 30 : 50)) m.add({ mat: 'mat', vann: 'vann', kos: 'kos', lek: 'lek', pels: 'børsting', sovn: 'søvn' }[b]); if (doVerdi(S) < 50) m.add('ren do');
  const sorger = IDER.map((id) => [KATTER[id].navn, grad(sorg(S, id))]).filter((q) => q[1] > 1), ord_ = ['', '', 'lei seg', 'veldig trist', 'helt fortvilt'];
  dialog(`<div class="par"></div><h2>Hei igjen!</h2><p>Du var borte i ${tidOrd(r.min)}.</p>${l.join('')}${sorger.map(([n, g]) => `<p><b>${n}</b> er ${ord_[g]}.</p>`).join('')}<p>${m.size ? `Nå trenger de ${liste([...m])}.` : 'De har det fint.'}</p><button class="ferdig" data-g="hei">Hei, katter!</button>`); par();
  skriv(`Du kom tilbake etter ${tidOrd(r.min)}.`);
}
function par() { const c = document.createElement('canvas'); c.width = 640; c.height = 330; $('.par').append(c); const x = c.getContext('2d'); IDER.forEach((id, i) => { portrett(x, id, 180 + i * 280, 168, 150, uttrykk(id)); }); }

// ---- trykk
// et trykk i stua kan åpne en boks, og skal ikke også treffe knappen i den
let trykketPaa = null; document.addEventListener('pointerdown', (e) => { trykketPaa = e.target; }, true);
document.addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b || !klar || (e.detail && trykketPaa === lerret)) return; const d = b.dataset; brukt();
  if (d.katt) return velg(d.katt); if (d.klump) return ta(b); if (d.moro) { Lyd.spill('trykk'); return MORO_GJOR[d.moro](); } if (d.stue) return Stue.velg(d.stue); if (d.triks) return Triks.be(d.triks); if (d.foto) return Foto.vis(+d.foto); if (d.slett) return Foto.slett(+d.slett, b); if (d.g === 'kamera') return Foto.ta();
  if (d.leke) { Scene.leke.type = d.leke; Scene.leke.y = lekeY(Scene.leke.y); barNokkel = ''; Lyd.spill('plopp'); return bar(); }
  if (d.farge || d.pynt) { K().band = { ...K().band, ...(d.farge ? { farge: d.farge } : { pynt: d.pynt }) }; Lyd.spill(d.pynt === 'bjelle' ? 'klokke' : 'plopp'); lagre(); return bar(); }
  if (d.g === 'ferdig') { Lyd.spill('trykk'); return settModus(null); } if (d.g === 'lukk') return lukk();
  if (d.g === 'hei') { S.sett = true; lukk(); Lyd.spill('mjau', 1); for (const id of IDER) if (!S.katter[id].gjor) Scene.A[id].mjau = 0.7; return Skatt.hint(); }
  if (d.g === 'dagbok') return dagbok(); if (d.g === 'lyd') { S.lyd = !S.lyd; if (!S.lyd) Lyd.purr(false); lydKnapp(); lagre(); return Lyd.spill('trykk'); }
  if (d.g === 'musikk') { if (S.lyd && S.musikk) S.musikk = false; else S.lyd = S.musikk = true; lydKnapp(); lagre(); return Lyd.spill('trykk'); } // er alt stille, slår noten på lyden også
  if (GJOR[d.g]) { Lyd.spill('trykk'); GJOR[d.g](); }
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { if (!$('#dlg').hidden) { if ($('[data-g=hei]')) $('[data-g=hei]').click(); else lukk(); } else if (modus) settModus(null); } });
function lydKnapp() { const b = $('[data-g=lyd]'); b.setAttribute('aria-label', S.lyd ? 'Slå av lyden' : 'Slå på lyden'); b.classList.toggle('av', !S.lyd); const m = $('[data-g=musikk]'), p = S.lyd && S.musikk; m.setAttribute('aria-label', p ? 'Slå av musikken' : 'Slå på musikken'); m.classList.toggle('av', !p); }

const lerret = $('#lerret'); let grep = null;
lerret.addEventListener('pointerdown', (e) => {
  if (!klar) return; brukt(); Lyd.start(); try { lerret.setPointerCapture(e.pointerId); } catch { /* greit */ } if (Eget.paa) { grep = null; return Eget.paa.ned(Eget.rom(e.clientX, e.clientY)); } const p = Scene.tilRom(e.clientX, e.clientY), P = Scene.peker; Object.assign(P, p, { nede: true, sist: Scene.tid });
  if (modus === 'lek') { grep = { t: 'lek' }; dra(p); return; }
  if (modus === 'gjemsel') { grep = { t: 'rom', sx: e.clientX, fra: Scene.kam.x, let: p }; return; }
  const o = !modus && Scene.traffBoble(p); if (o) { const b = Scene.onske(o); velg(o, true); grep = null; Lyd.spill('trykk'); GJOR[b](); return; }
  if (!modus && !Film.paa && Skatt.traff(p)) { grep = null; return Skatt.ta(); }
  const id = Scene.traff(p); grep = id ? { t: 'katt', id, x: p.x, y: p.y, l: 0 } : { t: 'rom', sx: e.clientX, fra: Scene.kam.x };
});
lerret.addEventListener('pointermove', (e) => {
  if (Eget.paa) return Eget.paa.flytt(Eget.rom(e.clientX, e.clientY));
  const p = Scene.tilRom(e.clientX, e.clientY), P = Scene.peker, dx = p.x - P.x, dy = p.y - P.y, l = Math.hypot(dx, dy); Object.assign(P, p, { sist: Scene.tid }); if (!grep || !klar) return;
  if (grep.t === 'lek') return dra(p);
  if (grep.t === 'rom') { if (!modus || modus === 'gjemsel') Scene.kam.fri = grep.fra - (e.clientX - grep.sx) / Scene.s; return; }
  const id = Scene.traff(p); if (!id || (modus && id !== S.valgt)) return; const k = S.katter[id], a = Scene.A[id]; grep.l += l; if (a.gar || k.gjor === 'spis' || k.gjor === 'drikk' || k.gjor === 'do') return;
  const d = Math.min(l, 60); grep.teller = (grep.teller || 0) + d;
  if (modus === 'borst') {
    const b = Scene.borst(id, p, dx, dy), for_ = k.pels, B = Scene.borsten; a.kj = Math.max(a.kj, 0.75); Lyd.purr(true);
    const igjen = Pels.maal(id) / Math.max(B.bust, 0.01), glatt = igjen < 0.08; k.pels = klem(Math.max(k.pels, B.fra + (100 - B.fra) * (glatt ? 1 : 1 - igjen))); k.venn += (k.pels - for_) * 0.2; if (B.bust > 0) innsats[id].pels = Math.max(innsats[id].pels || 0, 60 * (1 - igjen));
    if (b > 0.35 && (grep.dott = (grep.dott || 0) + d) > 45) { grep.dott = 0; Scene.dryss('tuft', p.x, p.y, 2, { k: id, g: 110, opp: 50, liv: 1.7, br: 40, v: 110, s: 0.95 }); }
    if (glatt && B.bust > 0) { B.bust = 0; Pels.sett(id, 0); Scene.dryss('stjerne', a.x, a.y - 220, 14, { br: 230, ho: 320, liv: 1.6 }); Lyd.spill('bra'); si(`${KATTER[id].navn} skinner!`); }
    if (grep.teller > 90) { grep.teller = 0; Lyd.spill('borst'); }
  }
  else if (grep.l > 24) { if (k.gjor !== 'sov') Scene.kjenn(id, p, dx, dy); if (k.kos < 100) k.venn += d * 0.0028; k.kos = klem(k.kos + d * 0.011); innsats[id].kos = (innsats[id].kos || 0) + d * 0.011; a.kj = 1.4; a.mal = k.skal ? a.mal : null; Lyd.purr(true); if (grep.teller > 210) { grep.teller = 0; Scene.dryss('hjerte', a.x + (Math.random() < 0.5 ? -1 : 1) * 120, a.y - (S.katter[id].gjor === 'sov' ? 120 : 330), 1, { br: 50, opp: 70, liv: 1.7, k: Math.random() < 0.5 ? '#F0568F' : '#FF8DB8' }); } }
});
const slipp = (e) => { if (Eget.paa) return Eget.paa.opp(); const P = Scene.peker; P.nede = false; if (grep?.let && e?.type === 'pointerup' && Math.abs(e.clientX - grep.sx) < 12) Gjemsel.trykk(grep.let); if (grep?.t === 'katt') { if (grep.l < 16 && !modus) { const id = grep.id, a = Scene.A[id]; velg(id, true); if (S.katter[id].gjor !== 'sov') { a.mjau = 0.7; Lyd.spill('mjau', KATTER[id].stemme * (sorg(S, id) > 0.4 ? 0.82 : 1) * (0.95 + Math.random() * 0.12)); } else Scene.dryss('hjerte', a.x, a.y - 150, 2); } else ferdig(); } grep = null; Lyd.purr(false); };
lerret.addEventListener('pointerup', slipp); lerret.addEventListener('pointercancel', slipp);
function dra(p) { const L = Scene.leke; L.mx = klem(p.x, 130, 1570); L.my = lekeY(p.y); L.sist = Scene.tid; }

// ---- lek: begge kattene jakter
function jakt(dt) {
  const L = Scene.leke; if (Scene.tid - L.sist > 2.2) { const t = Scene.tid; L.mx = klem(Scene.A[S.valgt].x + Math.sin(t * 1.4) * 150, 150, 1550); L.my = lekeY(690 + Math.sin(t * 2.3) * 90); }
  const nx = L.x + ((L.mx ?? L.x) - L.x) * (1 - Math.exp(-dt * 11)), ny2 = L.y + ((L.my ?? L.y) - L.y) * (1 - Math.exp(-dt * 11)); L.vx = (nx - L.x) / Math.max(dt, 0.001); L.vy = (ny2 - L.y) / Math.max(dt, 0.001); L.x = nx; L.y = ny2;
  for (const id of IDER) {
    const k = S.katter[id], a = Scene.A[id]; if (k.gjor || k.skal || (id !== S.valgt && k.sovn < 25) || a.sprett >= 0) continue;
    const v = id === S.valgt ? 0 : id === 'theo' ? 190 : -190, dx = L.x + v - a.x, gulv = L.type === 'fjaer' ? 895 : klem(L.y + 6, 830, 930);
    if (a.ro <= 0 && Math.abs(L.x - a.x) < 260 && Math.abs(L.x - a.x) > 30) {
      a.dir = Math.sign(L.x - a.x); a.mal = null; a.sprett = 0; a.hoyt = klem((a.y - L.y) / 330, 0.15, 1); a.y = Math.max(a.y, 860); Lyd.spill('sprett'); const m = id === S.valgt ? 6 : 3.5; if (k.lek < 100) k.venn += m * 0.12; k.lek = klem(k.lek + m); innsats[id].lek = (innsats[id].lek || 0) + m; k.sovn = klem(k.sovn - 0.5, GULV); a.ro = 1;
      setTimeout(() => { if (modus === 'lek') { Scene.dryss('stjerne', Scene.leke.x, Scene.leke.y, 3, { br: 80, liv: 0.8 }); L.my = lekeY(L.y - 60); } }, 330); bar(true); sjekkNiva();
      if (k.sovn < 12 && id === S.valgt) { si(`${KATTER[id].navn} er sliten etter all leken.`); setTimeout(() => modus === 'lek' && settModus(null), 900); }
    } else if (Math.abs(dx) > 170) Scene.gaTil(id, klem(L.x + v - Math.sign(dx) * 120, 120, 1580), gulv, null, 430); else if (!a.mal && a.ro > 0.2 && a.vask <= 0) { a.vask = 0; }
  }
}

// ---- løkka
function maalKamera() {
  const a = Scene.A[S.valgt], sov = S.katter[S.valgt].gjor === 'sov', smal = Scene.bredde < 900;
  // hele katten skal få plass, også når telefonen ligger
  const hoy = $('#lerret').clientHeight, plass = hoy / Math.max(hoy / VERDEN.h, Scene.bredde / VERDEN.b) / 590, lav = plass < 1.2;
  if (modus === 'kos' || modus === 'borst' || modus === 'band') return { x: a.x, y: a.y - (sov ? 90 : lav ? 245 : 215), z: klem(modus === 'band' ? (smal ? 1.4 : 1.9) : smal ? 1.25 : 1.6, 1, lav ? Math.max(1, plass) : 9) };
  if (modus === 'triks') return { x: smal ? a.x : 930, y: a.y - (lav ? 245 : 215), z: klem(smal ? 1 : 1.35, 1, lav ? Math.max(1, plass) : 9) };
  if (modus === 'lek') return { x: smal ? (a.x * 0.6 + Scene.leke.x * 0.4) : VERDEN.b / 2, y: 1000, z: 1 };
  if (modus === 'gjemsel') return { x: Scene.kam.fri ?? (Gjemsel.trinn === 'funnet' ? a.x : VERDEN.b / 2), y: 500, z: 1 };
  const g = S.katter[S.valgt].gjor; if ((g === 'spis' || g === 'drikk') && !a.gar && Scene.kam.fri === null) { const P = STED[g === 'spis' ? 'mat' : 'vann']; return { x: P.x + (a.side || 1) * (smal ? 70 : 30), y: P.y - 130, z: smal ? 1.12 : 1.7 }; }
  if (Scene.kam.fri !== null) return { x: Scene.kam.fri, y: 1000, z: 1 };
  return { x: a.x, y: 1000, z: 1 };
}
// når alt er halvfullt igjen, viser katten at den er glad
const varLei = {};
function glede() {
  for (const id of IDER) { const s = sorg(S, id), a = Scene.A[id]; if (s > 0.25) varLei[id] = true; else if (varLei[id] && s === 0 && !S.katter[id].gjor) { varLei[id] = false; Scene.dryss('hjerte', a.x, a.y - 300, 12, { br: 220, ho: 140, v: 120, opp: 90, liv: 1.8 }); Lyd.spill('bra'); si(`${KATTER[id].navn} er glad igjen!`); } }
}
let ledig = 0; // den tomme skåla får stå litt før nestemann får mat
function tikk() {
  const naa = NAA(), gap = naa - S.sist;
  if (IDER.some((id) => ved(S.katter[id].gjor))) ledig = naa + 1800;
  if (gap > 20000 || gap < 0) { const r = taIgjen(S, naa); Scene.plasser(); bar(); chips(); if (r.min > 30 && S.sett) { if (modus) settModus(null); if ($('#dlg').hidden || $('[data-g=hei]')) tilbake(r); } lagre(); return; }
  for (const id of IDER) { const k = S.katter[id], a = Scene.A[id]; if (k.gjor || k.skal || a.sprett >= 0 || (modus && (id === S.valgt || modus === 'lek'))) continue; const v = vil(S, id, naa); if (ved(v)) { if (naa > ledig) server(id, v); } else if (v) sendTil(id, v, false, 200); }
  for (const mat of [true, false]) if (!IDER.some((id) => [S.katter[id].gjor, S.katter[id].skal].includes(mat ? 'spis' : 'drikk'))) iSkaal(S, mat, 0); // rester blir ikke stående
  steg(S, naa, gap / 60000, hendte, true); S.sist = naa; sjekkInnsats(); alleFerdige(); sjekkNiva(); glede(); Skatt.sjekk(); bar(true);
}
let hvil = 0, hopp = 0, spart = 0;
function visFilm() {
  const n = `${S.valgt}-${K().gjor}`, f = FILMER[n], a = Scene.A[S.valgt];
  Film.vis(f && !modus && !a.gar && Scene.kam.fri === null ? n : null);
  filmet = Film.paa && f ? { id: S.valgt, igjen: () => Film.igjen } : null;
  if (Film.folg()) { filmFerdig(S, S.valgt, NAA(), hendte); Film.vis(null); }
  // uten film følger lyden den tegnede katten
  const g = K().gjor; Lyd.maaltid(Film.paa && Film.vil ? n : ved(g) && !a.gar && !Film.vil ? n : null, Film.vil ? Film.tid : (NAA() - K().fra) / 1000);
  Lyd.musikk(erNatt(NAA()) ? 'kveld' : 'dag');
}
function lokke(t) {
  requestAnimationFrame(lokke); const dt = Math.min((t - forrige) / 1000, 0.05); forrige = t; if (!klar || document.hidden) return;
  if (t - sisteTikk > 250) { sisteTikk = t; tikk(); } if (t - lagreTid > 4000) { lagreTid = t; lagre(); } if (t - chipT > 900) { chipT = t; chips(); }
  if (modus === 'lek') jakt(dt); if (toastT && t > toastT) { $('#si').hidden = true; toastT = 0; }
  visFilm(); hvil = Film.paa ? hvil + dt : 0; if (hvil > 0.6 && innerWidth > innerHeight && ++hopp % 3) { spart += dt; return; } // filmen dekker stua, så den kan tegnes sjeldnere
  const d = Math.min(dt + spart, 0.15); spart = 0; if (Eget.paa) return Eget.tegn(d); Scene.tegn(d, modus, maalKamera(), modus === 'borst' ? 'borst' : null);
}
function maaling() { const h = $('#bar').getBoundingClientRect().height; Scene.storrelse(innerHeight - h + 22); document.documentElement.style.setProperty('--scene', innerHeight - h + 22 + 'px'); }
addEventListener('resize', () => klar && maaling());
addEventListener('pagehide', () => klar && lagre()); document.addEventListener('visibilitychange', () => { if (!klar) return; if (document.hidden) { lagre(); Lyd.purr(false); Lyd.stille(); } else { tikk(); } });
// Er spillet åpent i to faner, gjelder den som ble brukt sist
addEventListener('storage', (e) => { if (e.key !== NOKKEL || !e.newValue || !document.hidden) return; try { const d = JSON.parse(e.newValue); if (Lager.gyldig(d) && d.sist > S.sist) { S = d; Scene.plasser(); bar(); chips(); } } catch { /* behold vår egen */ } });
for (const h of ['gesturestart', 'contextmenu', 'dragstart']) document.addEventListener(h, (e) => e.preventDefault());

(async () => {
  S = Lager.hent(NAA()); navigator.storage?.persist?.().catch(() => {});
  const navn = [...IDER.flatMap((k) => [...POSITURER.map((d) => `${k}-${d}`), 'dott-' + k]), ...TING, 'klump', 'borste', 'hjerte', 'fjaer', 'halsband', 'fjaer-dott', 'noste', 'noste-rull', 'mus', 'spade'];
  let n = 0; const rom = $('#rom'); Stue.start();
  try { await Promise.all([...navn.map((b) => lastBilde(b).then(() => { $('#last i').style.width = Math.round(++n / (navn.length + 1) * 100) + '%'; })), ...[...rom.children].map((r) => (r.decode ? r.decode() : Promise.reject()).catch(() => new Promise((ok, nei) => { if (r.complete && r.naturalWidth) ok(); else { r.onload = ok; r.onerror = nei; } }))), document.fonts?.load('800 20px Gabarito').catch(() => {})]); }
  catch { $('#last p').textContent = 'Fikk ikke hentet alle bildene. Sjekk nettet og åpne siden på nytt.'; return; }
  Scene.start(lerret, rom); const r = taIgjen(S, NAA()); Scene.plasser(); bar(); chips(); lydKnapp(); maaling(); Scene.kam.x = Scene.A[S.valgt].x;
  klar = true; document.body.classList.add('klar'); if (!S.sett) velkommen(); else if (r.min > 30) tilbake(r); lagre(); if (Lager.feil) si('Nettleseren lar ikke spillet lagre. Slå av privat modus, så husker kattene deg.', 7000);
  for (const id of IDER) { const k = S.katter[id]; if (k.skal && !k.gjor) sendTil(id, k.skal); } requestAnimationFrame(lokke); Film.forbered();
})();
if ('serviceWorker' in navigator && /^http/.test(location.protocol) && window.top === window) navigator.serviceWorker.register('sw.js').catch(() => {});
