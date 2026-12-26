// Steder utenfor stua, tegnet på samme lerret: her ligger kameraet og hentingen av bilder. Hvert sted har start, slutt, tegn, ned, flytt og opp.
const Eget = (() => {
  const steder = {}; let naa = null, x = null, tid = 0, mal = [1, 0, 0];
  const hent = (L) => Promise.all(L.map((n) => Bilder[n] || lastBilde(n)));
  async function gaa(navn, bilder) { // bytter sted når bildene er klare
    si('Vent litt ...', 9000); try { await hent(bilder); } catch { si('Fikk ikke hentet bildene. Sjekk nettet og prøv igjen.'); return false; } $('#si').hidden = true; if (modus) return false;
    x = lerret.getContext('2d'); naa = steder[navn]; tid = 0; $('#stedbytte').classList.remove('paa'); void $('#stedbytte').offsetWidth; $('#stedbytte').classList.add('paa'); settModus(navn); return true;
  }
  const slutt = () => { naa?.slutt?.(); naa = null; };
  // k: { x, y, z } i verdenen på 1778 x 1000, som i stua
  function kamera(k) {
    const D = lerret.width / lerret.clientWidth, B = lerret.width / D, H = lerret.height / D, q = Math.max(H / 1000, B / 1778) * k.z, hb = B / 2 / q, hh = H / 2 / q, X = klem(k.x, Math.min(hb, 889), Math.max(1778 - hb, 889)), Y = klem(k.y, Math.min(hh, 500), Math.max(1000 - hh, 500));
    mal = [q, B / 2 - X * q, H / 2 - Y * q]; x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, lerret.width, lerret.height); x.setTransform(q * D, 0, 0, q * D, mal[1] * D, mal[2] * D); return { b: B / q, h: H / q, x0: X - hb, y0: Y - hh };
  }
  const rom = (px, py) => ({ x: (px - mal[1]) / mal[0], y: (py - mal[2]) / mal[0] }), skjerm = (a, b) => ({ x: a * mal[0] + mal[1], y: b * mal[0] + mal[2] });
  function tegn(dt) { tid += dt; naa.tegn(x, dt, tid); }
  // en ting med midten i (a, b) og største side s
  const ting = (n, a, b, s, r = 0) => { const im = Bilder[n], f = s / Math.max(im.width, im.height); x.save(); x.translate(a, b); x.rotate(r); x.drawImage(im, -im.width * f / 2, -im.height * f / 2, im.width * f, im.height * f); x.restore(); };
  return { steder, gaa, slutt, kamera, rom, skjerm, tegn, ting, hent, get paa() { return naa; }, get tid() { return tid; } };
})();

// ---- dyrlegen: hør på hjertet, se i ørene, puss tennene, stell en pote og få medalje. Bare når barnet vil; det trengs aldri
const Lege = (() => {
  const UKE = 7 * 86400000, X = 885, Y = 716, M = 0.58;
  const TRINN = [
    { t: 'stetoskop', s: 190, tupp: [0.13, 0.26], hva: (n) => `Hold stetoskopet på brystet til ${n}`, sier: (n) => `Dunk, dunk! ${n} har et sterkt hjerte.` },
    { t: 'orelykt', s: 170, tupp: [0.12, 0.08], hva: (n) => `Lys inn i begge ørene til ${n}`, sier: () => 'Ørene er rene og fine!' },
    { t: 'tannborste', s: 175, tupp: [0.72, 0.16], hva: (n) => `Puss tennene til ${n}. Dra fram og tilbake.`, sier: () => 'Tennene skinner!' },
    { t: 'plaster', s: 100, tupp: [0.5, 0.5], hva: (n) => `${n} har en liten rift på poten. Sett på plaster.`, sier: () => 'Plasteret sitter godt!' },
    { t: 'salve', s: 150, tupp: [0.3, 0.18], hva: (n) => `${n} har tørre poter. Smør på litt potesalve.`, sier: () => 'Nå er potene myke igjen.' },
    { t: 'medalje', s: 130, tupp: [0.5, 0.1], hva: (n) => `${n} er helt frisk! Heng på medaljen.`, sier: (n) => `${n} er kjempeflink og helt frisk!` },
  ];
  let id, plan, i, f, ferdig_, v, sist, slag, plaster, medalje, pause, glans, traff;
  const n = () => KATTER[id].navn, trinn = () => TRINN[plan[i]];
  function sporr() {
    const t = S.moro.lege?.[S.valgt], d = t ? Math.floor((NAA() - t) / 86400000) : 99; if (!t || NAA() - t >= UKE) return start();
    dialog(`<div class="funn">${bilde('medalje')}</div><h2>${N()} er frisk!</h2><p>${N()} var hos dyrlegen ${d < 1 ? 'i dag' : d === 1 ? 'for en dag siden' : `for ${d} dager siden`}, og trenger ikke time nå. Dere kan ta en tur likevel.</p><div class="rad"><button class="ferdig hvit" data-g="lukk">Lukk</button><button class="ferdig" data-moro="legen">Ta en tur</button></div>`);
  }
  async function start() {
    lukk(); id = S.valgt; if (['spis', 'drikk'].includes(K().gjor)) return si(`${n()} må spise ferdig først.`); vekk(id); stopp(); plan = [0, 1, 2, (S.moro.legeN || 0) % 2 ? 4 : 3, 5]; i = 0; f = [0, 0]; ferdig_ = false; sist = null; slag = 0; plaster = medalje = false; pause = 0; glans = 0; traff = false; v = { x: X + 300, y: Y - 60, nede: false };
    await Eget.gaa('lege', ['dyrlege-rom', ...TRINN.map((t) => t.t)]);
  }
  // punkter på katten, målt i bildet av den
  const pkt = (px, py) => { const s = SITT[id], E = HOYDE / (s.fot - s.topp) * M; return { x: X + (px - s.cx) * E, y: Y + (py - s.fot) * E }; };
  const maal = () => { const s = SITT[id]; return { stetoskop: [pkt(s.cx - 10, s.hals + 190)], orelykt: [pkt(s.cx - 150, s.topp + 120), pkt(s.cx + 150, s.topp + 120)], tannborste: [pkt(s.cx, s.munn - 6)], plaster: [pkt(s.cx - 72, s.fot - 52)], salve: [pkt(s.cx - 72, s.fot - 46), pkt(s.cx + 72, s.fot - 46)], medalje: [pkt(s.cx, s.hals + 40)] }[trinn().t]; };
  const krav = () => ({ stetoskop: 2.6, orelykt: 1.3, tannborste: 900, plaster: 0.25, salve: 420, medalje: 0.2 })[trinn().t];
  const del = () => { const L = maal(); return L.reduce((a, _, j) => a + Math.min(1, f[j] / krav()), 0) / L.length; };
  function nesteTrinn() {
    const T = trinn(); si(T.sier(n()), 2600); Lyd.spill('bra'); const g = maal()[0]; Scene.dryss('stjerne', g.x, g.y, 9, { br: 120, ho: 70, v: 170, opp: 70 }); if (T.t === 'plaster') plaster = true; if (T.t === 'medalje') medalje = true; pause = 1.7; v.nede = false; bar();
  }
  function videre() {
    v.x = hvile().x; v.y = hvile().y; f = [0, 0]; if (++i < plan.length) return bar(); i = plan.length - 1; ferdig_ = true; (S.moro.lege ??= {})[id] = NAA(); S.moro.legeN = (S.moro.legeN || 0) + 1; const m = (S.moro.medaljer ??= {}); m[id] = (m[id] || 0) + 1; K().venn += 4; skriv(`${n()} var hos dyrlegen og fikk medalje.`); lagre();
    Lyd.spill('dag'); Scene.dryss('hjerte', X, Y - 420, 14, { br: 260, ho: 120, v: 120, opp: 80, liv: 2 }); bar();
  }
  let bredde = 1778; const hvile = () => ({ x: X + Math.min(330, bredde / 2 - 165), y: Y - 70 });
  const flytt = (p) => { if (pause > 0 || ferdig_) return; const d = v.nede && sist ? Math.hypot(p.x - sist.x, p.y - sist.y) : 0; v.x = p.x; v.y = p.y; v.nede = true; sist = p; const T = trinn().t; traff = false;
    maal().forEach((g, j) => { if (Math.hypot(p.x - g.x, p.y - g.y) > (T === 'tannborste' ? 85 : 72)) return; traff = true; if (T === 'tannborste' || T === 'salve') { f[j] += Math.min(d, 60); if ((glans += d) > 130) { glans = 0; Lyd.spill('borst'); Scene.dryss('kule', p.x, p.y, 2, { k: T === 'salve' ? '#FFE3F0' : '#FFFFFF', liv: 0.7, v: 70, g: 160, s: 0.8, br: 40 }); } } }); };
  function tegn(x, dt, tid) {
    const smal = lerret.clientWidth < 760, lav = lerret.clientHeight < 440, K_ = Eget.kamera({ x: X, y: lav ? 478 : 455, z: lav ? 1 : smal ? 1.08 : 1.24 }); bredde = K_.b; const im = Bilder['dyrlege-rom']; x.drawImage(im, 0, 0, 1778, 1000);
    if (pause > 0 && (pause -= dt) <= 0) { pause = 0; videre(); } const T = trinn(), G = maal(), q = krav();
    if (v.nede && traff && !pause) { if (['stetoskop', 'orelykt', 'plaster', 'medalje'].includes(T.t)) G.forEach((g, j) => { if (Math.hypot(v.x - g.x, v.y - g.y) < 72) f[j] += dt; }); if (T.t === 'stetoskop' && (slag -= dt) < 0) { slag = 0.82; Lyd.spill('hjerte'); Scene.dryss('hjerte', G[0].x + 60, G[0].y - 30, 1, { br: 30, opp: 70, liv: 1.1 }); } }
    if (!pause && !ferdig_ && v.nede && del() >= 1) nesteTrinn(); if (!v.nede && !pause) { const h = hvile(); v.x += (h.x - v.x) * (1 - Math.exp(-dt * 7)); v.y += (h.y - v.y) * (1 - Math.exp(-dt * 7)); }
    // katten følger tingen med blikket, dupper mot den og lukker øynene når det kiler
    const her = v.nede && traff, sx = klem((v.x - X) / 220, -1, 1), sy = klem((v.y - (Y - 380)) / 220, -1, 1), kos = ferdig_ || pause > 0.3 || (her && T.t === 'tannborste') || (tid % 4.3) < 0.14; a.apen += ((kos ? 0 : 1) - a.apen) * (1 - Math.exp(-dt * 14)); a.sx += (sx * 0.8 - a.sx) * (1 - Math.exp(-dt * 5)); a.sy += (sy * 0.7 - a.sy) * (1 - Math.exp(-dt * 5));
    x.save(); x.translate(X, Y); x.scale(M, M); tegnKatt(x, id, { ...NOYTRAL, apen: klem((a.apen - 0.35) / 0.3, 0, 1), blid: 1, sx: a.sx, sy: a.sy, hr: a.sx * 0.05 + (her && T.t === 'tannborste' ? Math.sin(tid * 9) * 0.03 : Math.sin(tid) * 0.012), oreV: her && T.t === 'orelykt' && v.x < X ? Math.sin(tid * 18) * 0.25 : 0, oreH: her && T.t === 'orelykt' && v.x > X ? Math.sin(tid * 18) * 0.25 : 0, pust: Math.sin(tid * 2.2), halefase: tid * 2, band: S.katter[id].band }); x.restore();
    const p0 = pkt(SITT[id].cx - 72, SITT[id].fot - 52); if (plan.includes(3) && !plaster && plan[i] === 3) { x.save(); x.translate(p0.x, p0.y); x.rotate(-0.5); x.strokeStyle = '#D9486A'; x.lineWidth = 4; x.lineCap = 'round'; x.beginPath(); x.moveTo(-13, 0); x.lineTo(13, 0); x.moveTo(-5, -5); x.lineTo(-5, 5); x.moveTo(5, -5); x.lineTo(5, 5); x.stroke(); x.restore(); } if (plaster) Eget.ting('plaster', p0.x, p0.y, 58, 0.5);
    if (medalje) { const g = pkt(SITT[id].cx, SITT[id].hals + 40); Eget.ting('medalje', g.x, g.y + 52, 118, Math.sin(tid * 1.6) * 0.03); }
    if (!ferdig_ && !pause) {
      G.forEach((g, j) => { if (f[j] >= q) return; const r = 44 + Math.sin(tid * 4) * 4; x.lineWidth = 6; x.strokeStyle = 'rgba(255,255,255,.9)'; x.shadowColor = 'rgba(80,30,110,.5)'; x.shadowBlur = 8; x.setLineDash([13, 11]); x.lineDashOffset = -tid * 26; x.beginPath(); x.arc(g.x, g.y, r, 0, 7); x.stroke(); x.setLineDash([]); if (f[j] > 0) { x.strokeStyle = '#FFCB45'; x.beginPath(); x.arc(g.x, g.y, r, -1.57, -1.57 + 6.283 * f[j] / q); x.stroke(); } x.shadowBlur = 0; });
      const b = Bilder[T.t], s = T.s / Math.max(b.width, b.height), vink = v.nede ? 0 : Math.sin(tid * 3) * 5; x.save(); x.shadowColor = 'rgba(60,20,70,.4)'; x.shadowBlur = 14; x.shadowOffsetY = 8;
      if (T.t === 'orelykt' && v.nede) { const g = x.createRadialGradient(v.x, v.y, 2, v.x, v.y, 60); g.addColorStop(0, 'rgba(255,248,200,.85)'); g.addColorStop(1, 'rgba(255,248,200,0)'); x.fillStyle = g; x.beginPath(); x.arc(v.x, v.y, 60, 0, 7); x.fill(); }
      const speil = T.t === 'orelykt' && v.nede && v.x < X ? -1 : 1; // lykta holdes alltid fra utsiden av katten
      x.translate(v.x, v.y + vink); x.scale(speil, 1); x.drawImage(b, -b.width * s * T.tupp[0], -b.height * s * T.tupp[1], b.width * s, b.height * s); x.restore();
    }
    Scene.tegnPart(dt); if (((sek += dt) > 0.2)) { sek = 0; const m = $('#bar .legemal i'); if (m) m.style.width = Math.round(del() * 100) + '%'; }
  }
  const a = { apen: 1, sx: 0, sy: 0 }; let sek = 0;
  const knapper = () => (ferdig_ ? `<p class="hint">${n()} har fått ${S.moro.medaljer[id] === 1 ? 'sin første medalje' : `${S.moro.medaljer[id]} medaljer`}!</p><button class="ferdig" data-g="ferdig">Hjem igjen</button>` : `<p class="hint">${pause > 0 ? trinn().sier(n()) : trinn().hva(n())}</p><span class="mw legemal"><span class="mal bra"><i style="width:${Math.round(pause > 0 ? 100 : 0)}%"></i></span></span><button class="ferdig hvit" data-g="ferdig">Gå hjem</button>`);
  const nokkel = () => [i, pause > 0, ferdig_].join('/');
  Eget.steder.lege = { tegn, ned: flytt, flytt: (p) => v.nede && flytt(p), opp() { v.nede = false; traff = false; }, slutt() { v.nede = false; }, midt: () => ({ x: X, y: Y - 290, h: 640 }), tekst: () => `${n()} hos dyrlegen`, knapper, nokkel };
  return { sporr, start, maal, get trinn() { return plan && TRINN[plan[i]].t; }, get ferdig() { return ferdig_; }, get pause() { return pause; }, andel: (j) => f[j] / krav() };
})();
MORO.splice(MORO.findIndex((q) => q[0] === 'album'), 0, ['lege', 'Dyrlege', () => bilde('stetoskop')]);
Object.assign(MORO_GJOR, { lege: () => Lege.sporr(), legen: () => Lege.start() });
