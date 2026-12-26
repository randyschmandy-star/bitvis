// Moro: frivillige aktiviteter til når stellet er gjort. Ingenting her er et behov som synker.

// ---- gjemsel. Hvert gjemmested er målt i rommet. (x, y) er der katten sitter når den titter fram, og (dx, dy) hvor langt den trekker seg unna.
// klipp er det av katten som kan synes, etter gir ting som skal tegnes foran, s er størrelsen, og (hx, hy, hr) er der man trykker
const sti = (x, L) => { x.beginPath(); L.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.closePath(); };
const GJEMMESTEDER = [
  { navn: 'bak gardinen', x: 612, y: 654, s: 0.3, dx: -78, dy: 0, hx: 570, hy: 500, hr: 110, klipp: (x) => sti(x, [[582, 300], [582, 352], [589, 400], [598, 450], [604, 500], [609, 620], [609, 670], [900, 670], [900, 300]]) },
  { navn: 'bak gardinen', x: 1050, y: 654, s: 0.3, dx: 80, dy: 0, snu: true, hx: 1100, hy: 500, hr: 100, klipp: (x) => sti(x, [[1078, 300], [1078, 352], [1069, 400], [1063, 450], [1056, 500], [1052, 620], [1052, 670], [800, 670], [800, 300]]) },
  { navn: 'bak garnkurven', x: 1226, y: 752, s: 0.3, dx: 0, dy: 84, hx: 1226, hy: 610, hr: 85, klipp: (x) => sti(x, [[1100, 300], [1100, 598], [1166, 598], [1170, 588], [1180, 579], [1195, 577], [1203, 582], [1206, 572], [1216, 564], [1228, 562], [1240, 569], [1245, 580], [1258, 577], [1273, 580], [1283, 592], [1288, 598], [1350, 598], [1350, 300]]) },
  { navn: 'i hula i klatretreet', x: 1667, y: 745, s: 0.21, dx: 0, dy: 6, morkt: true, hx: 1667, hy: 600, hr: 80, klipp: (x) => { x.beginPath(); x.ellipse(1667.5, 599, 43, 48, 0, 0, 7); } },
  { navn: 'øverst i klatretreet', x: 1532, y: 338, s: 0.28, dx: 0, dy: 64, hx: 1532, hy: 160, hr: 95, klipp: (x) => sti(x, [[1380, 0], [1380, 146], [1467, 146], [1482, 172], [1530, 174], [1584, 171], [1597, 146], [1690, 146], [1690, 0]]) },
  { navn: 'bak den blå senga', x: 1395, y: 752, s: 0.36, dx: 0, dy: 100, z: 690, hx: 1440, hy: 660, hr: 120 },
  { navn: 'bak den rosa senga', x: 1590, y: 965, s: 0.4, dx: 0, dy: 112, z: 905, hx: 1530, hy: 880, hr: 130 },
  { navn: 'bak lampa', x: 463, y: 652, s: 0.3, dx: 0, dy: 0, lampe: true, hx: 462, hy: 520, hr: 100, etter: (x, rom) => { x.save(); x.beginPath(); x.rect(456, 340, 12, 318); x.ellipse(462, 670, 56, 17, 0, 0, 7); x.clip(); rom(400, 335, 125, 360); x.restore(); } },
];
const Gjemsel = (() => {
  let trinn = null, id = null, sted = null, forrige = null, tom = 0, ut = 0, teller = 0, klokke = null, ventet = 0;
  const lett = () => klem(1 - (S.moro.funnet[id] || 0) / 10, 0.25, 1); // de første gangene titter katten oftere fram
  function start() {
    id = S.valgt; const k = S.katter[id]; if (k.sovn < 12) return si(`${N()} er for trøtt til å gjemme seg.`);
    vekk(id); stopp(); if (modus !== 'gjemsel') settModus('gjemsel'); gjem();
  }
  function gjem() {
    trinn = 'teller'; teller = 3; const valg = GJEMMESTEDER.filter((g) => g !== forrige); sted = forrige = valg[Math.floor(Math.random() * valg.length)]; ut = 0; tom = 2.5; ventet = 0;
    const e = $('#tell'); e.hidden = false; const vis = () => { e.innerHTML = `<p>Ikke kikk!</p><b>${teller}</b><p>${KATTER[id].navn} gjemmer seg</p>`; Lyd.spill('plopp'); }; vis(); clearInterval(klokke);
    klokke = setInterval(() => { if (--teller > 0) return vis(); clearInterval(klokke); e.hidden = true; if (trinn !== 'teller') return; trinn = 'let'; Scene.kam.fri = null; Lyd.spill('mjau', KATTER[id].stemme); bar(); }, 900); bar();
  }
  function slutt() { clearInterval(klokke); $('#tell').hidden = true; trinn = null; sted = null; id = null; }
  function trykk(p) {
    if (trinn !== 'let') return; const d = Math.hypot(p.x - sted.hx, p.y - sted.hy);
    if (d < sted.hr) return funnet();
    const annen = Scene.traff(p); if (annen && annen !== id) { Scene.A[annen].mjau = 0.7; Lyd.spill('mjau', KATTER[annen].stemme); return si(`${KATTER[annen].navn} vet det, men sier ingenting.`); }
    Lyd.spill('trykk'); Scene.dryss('kule', p.x, p.y, 3, { k: '#CDBBF5', liv: 0.5, v: 90 }); si(d < 260 ? 'Veldig varmt!' : d < 520 ? 'Litt varmere!' : d < 900 ? 'Kaldt!' : 'Brrr, iskaldt!', 1500);
  }
  function funnet() {
    const a = Scene.A[id], n = KATTER[id].navn; trinn = 'funnet'; S.moro.funnet[id] = (S.moro.funnet[id] || 0) + 1; const k = S.katter[id]; k.lek = klem(k.lek + 14); k.venn += 1.5; innsats[id].lek = (innsats[id].lek || 0) + 14;
    a.x = klem(sted.x, 300, 1500); a.y = 850; a.mal = null; a.dir = a.x < 900 ? 1 : -1; a.sprett = 0; a.hoyt = 0.6; Scene.dryss('stjerne', sted.hx, sted.hy, 12, { br: 120, ho: 80, v: 220, opp: 90 }); Scene.dryss('hjerte', a.x, a.y - 280, 8, { br: 150, opp: 90 }); Lyd.spill('bra'); Lyd.spill('mjau', KATTER[id].stemme * 1.08);
    si(`Der var ${n}, ${sted.navn}!`, 3600); sted = null; ferdig(); bar();
  }
  // tegnes sammen med tingene i stua, i rekkefølge bakfra
  function lag(x, L, dt, h) {
    if (!sted || trinn !== 'let') return; const g = sted; ventet += dt; tom -= dt;
    if (tom < 0) { const fram = ut < 0.5; ut = fram ? 1 : 0; tom = fram ? 0.9 + Math.random() * 0.8 : (2.2 + Math.random() * 3) / lett(); if (fram && ventet > 9 && Math.random() < 0.6) Lyd.spill('mjau', KATTER[id].stemme * 1.05); }
    g.t = (g.t ?? 0) + (ut - (g.t ?? 0)) * (1 - Math.exp(-dt * 7)); const t = g.t, titt = 0.75 * lett() + 0.25;
    L.push([g.z ?? 0, () => {
      x.save(); if (g.klipp) { g.klipp(x); x.clip(); } const inne = 1 - t * titt; x.translate(g.x + g.dx * inne, g.y + g.dy * inne); x.scale(g.snu ? -g.s : g.s, g.s);
      const m = g.morkt ? 0.1 + 0.75 * t : g.lampe ? 1 : 0.92, l = h.lys(); Dukke.tegn(x, id, 'sitter', { ...NOYTRAL, apen: g.lampe ? (t > 0.5 ? 1 : 0) : (h.tid % 3.7) < 0.14 ? 0 : 1, blid: 1, hr: Math.sin(h.tid * 1.7) * 0.02, halefase: h.tid * 3, pust: Math.sin(h.tid * 2), band: S.katter[id].band, lys: l.map((v) => v * m) }); x.restore();
      if (g.morkt && t < 0.6 && (h.tid % 3.7) > 0.14) { x.save(); x.globalAlpha = 1 - t / 0.6; for (const e of [-1, 1]) { x.fillStyle = '#C9D94A'; x.shadowColor = '#D9F06A'; x.shadowBlur = 8; x.beginPath(); x.ellipse(1667 + e * 13.5, 594, 5.6, 6.4, 0, 0, 7); x.fill(); x.shadowBlur = 0; x.fillStyle = '#17121f'; x.beginPath(); x.ellipse(1667 + e * 13.5, 594, 2.3, 5, 0, 0, 7); x.fill(); } x.restore(); }
      g.etter?.(x, h.rom);
    }]);
  }
  const knapper = () => (trinn === 'funnet' ? `<button class="ferdig hvit" data-moro="igjen">En gang til</button><button class="ferdig" data-g="ferdig">Ferdig</button>` : `<p class="hint">${trinn === 'let' ? Scene.bredde < 1300 ? `Hvor er ${KATTER[id].navn}? Dra i rommet og let.` : `Hvor er ${KATTER[id].navn}? Trykk der du tror.` : `${KATTER[id]?.navn ?? ''} gjemmer seg ...`}</p><button class="ferdig" data-g="ferdig">Ferdig</button>`);
  const prov = (i, t) => { id = S.valgt; sted = GJEMMESTEDER[i]; trinn = 'let'; ut = t; sted.t = t; tom = 99; }; // for testen: ett bestemt sted, skjult (0) eller tittende (1)
  return { start, gjem, slutt, trykk, lag, knapper, prov, get skjult() { return trinn === 'let' || trinn === 'teller' ? id : null; }, get trinn() { return trinn; }, get sted() { return sted; } };
})();

// ---- fotoalbum. Bildene ligger i IndexedDB på enheten, for de er for store til localStorage
const Foto = (() => {
  const MAKS = 60; let db = null;
  const apne = () => (db ??= new Promise((ok, nei) => { const r = indexedDB.open('theo-og-tarzan', 1); r.onupgradeneeded = () => r.result.createObjectStore('bilder', { keyPath: 't' }); r.onsuccess = () => ok(r.result); r.onerror = () => nei(r.error); }).catch((e) => { db = null; throw e; }));
  const gjor = async (m, f) => { const d = await apne(); return new Promise((ok, nei) => { const t = d.transaction('bilder', m), r = f(t.objectStore('bilder')); t.oncomplete = () => ok(r.result); t.onerror = t.onabort = () => nei(t.error); }); };
  const alle = () => gjor('readonly', (s) => s.getAll()).then((L) => L.sort((a, b) => b.t - a.t));
  function tekst() {
    const g = IDER.map((id) => [KATTER[id].navn, Scene.A[id], S.katter[id]]), n = N(), k = K(), a = Scene.A[S.valgt];
    if (k.gjor === 'spis') return `${n} spiser`; if (k.gjor === 'drikk') return `${n} drikker`; if (g.every((q) => q[2].gjor === 'sov')) return 'Begge sover'; if (k.gjor === 'sov') return `${n} sover`;
    if (a.sprett >= 0) return `${n} i hopp`; if (modus === 'lek') return `${n} leker`; if (modus === 'kos') return `${n} får kos`; if (modus === 'borst') return `${n} blir børstet`; if (modus === 'band') return `${n} med fint halsbånd`; if (Eget.paa) return Eget.paa.tekst(); if (modus === 'triks') return `${n} øver på triks`; if (modus === 'gjemsel' && Gjemsel.skjult) return `Hvor er ${n}?`;
    return 'Theo og Tarzan';
  }
  let opptatt_ = false;
  async function ta() {
    if (opptatt_) return; opptatt_ = true; const e = $('#blits'); e.classList.remove('paa'); void e.offsetWidth; e.classList.add('paa'); Lyd.spill('kamera');
    try {
      const c = Scene.foto(), t = NAA(), tk = tekst(), url = c.toDataURL('image/jpeg', 0.85); await gjor('readwrite', (s) => s.put({ t, tekst: tk, url }));
      const L = await alle(); for (const b of L.slice(MAKS)) await gjor('readwrite', (s) => s.delete(b.t));
      const f = $('#fly'); f.innerHTML = `<img src="${url}" alt="">`; f.classList.remove('paa'); void f.offsetWidth; f.classList.add('paa');
      if (L.length === 1) si('Bildet ligger i albumet under Moro.', 3600);
    } catch { si('Fikk ikke lagret bildet.'); } finally { opptatt_ = false; }
  }
  const dato = (t) => new Intl.DateTimeFormat('nb-NO', { day: 'numeric', month: 'long' }).format(t);
  async function album() {
    let L = []; try { L = await alle(); } catch { /* tomt album */ }
    dialog(`<h2>Fotoalbum</h2>${L.length ? `<div class="album">${L.map((b) => `<button class="polaroid" data-foto="${b.t}"><img src="${b.url}" alt=""><b>${b.tekst}</b></button>`).join('')}</div>` : '<p>Trykk på kameraet øverst når kattene gjør noe søtt, så havner bildet her.</p>'}<button class="ferdig" data-g="lukk">Lukk</button>`, 'bred');
  }
  async function vis(t) {
    const b = (await alle()).find((q) => q.t === t); if (!b) return album();
    dialog(`<div class="polaroid stor"><img src="${b.url}" alt=""><b>${b.tekst}</b><small>${dato(b.t)}</small></div><div class="rad"><button class="ferdig hvit" data-slett="${t}">Slett</button><button class="ferdig" data-moro="album">Tilbake</button></div>`, 'bred');
  }
  async function slett(t, knapp) { if (!knapp.dataset.sikker) { knapp.dataset.sikker = 1; knapp.textContent = 'Helt sikker?'; return; } await gjor('readwrite', (s) => s.delete(t)); album(); }
  return { ta, album, vis, slett, alle };
})();

// ---- menyen
const MORO = [['gjemsel', 'Gjemsel', () => bilde(`${S.valgt}-lurer`)], ['album', 'Fotoalbum', () => `<span class="mini">${bilde(`${S.valgt}-glad`)}</span>`], ['band', 'Halsbånd', () => bilde('halsband')]];
function moroMeny() { dialog(`<h2>Moro med ${N()}</h2><div class="ruter">${MORO.map(([k, t, b]) => `<button class="rute" data-moro="${k}">${b()}<b>${t}</b></button>`).join('')}</div><button class="ferdig" data-g="lukk">Lukk</button>`, 'bred'); }
const MORO_GJOR = { gjemsel() { lukk(); Gjemsel.start(); }, igjen() { Gjemsel.start(); }, album() { Foto.album(); }, band() { lukk(); GJOR.band(); } };
