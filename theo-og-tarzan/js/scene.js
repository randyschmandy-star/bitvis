// Stua: kamera, vær, lys, ting, bevegelse og partikler. Rommet er 1778 x 1000 enheter (16:9).
const VERDEN = { b: 1778, h: 1000 };
const STED = {
  mat: { x: 440, y: 935 }, vann: { x: 720, y: 862 }, do: { x: 172, y: 905 },
  seng: { theo: { x: 1530, y: 985 }, tarzan: { x: 1440, y: 768 } }, hjem: { theo: { x: 1180, y: 880 }, tarzan: { x: 925, y: 905 } },
};
const AVSTAND = 250; // fra skåla til midten av katten
const rolig = matchMedia('(prefers-reduced-motion: reduce)').matches;
const Scene = (() => {
  let lerret, x, rom, romNatt, B = 0, H = 0, D = 1, s = 1, tid = 0, natt = 0, lysT = 0;
  const kam = { x: 940, y: 500, z: 1, fri: null };
  const A = {}; const part = []; const fnugg = Array.from({ length: 70 }, (_, i) => ({ x: (i * 97) % 380, y: (i * 61) % 390, r: 1 + (i % 4) * 0.8, f: 14 + (i % 5) * 7, w: i }));
  const leke = { type: 'fjaer', x: 940, y: 640, vx: 0, vy: 0, r: 0, sist: 0 };
  const peker = { x: 0, y: 0, nede: false, sist: -9 };
  const naermere = (v, m, d) => v + klem(m - v, -d, d);
  const lagA = () => ({ x: 0, y: 0, mal: null, dir: 1, gang: 0, gar: 0, blunk: 2 + Math.random() * 3, kj: 0, sx: 0, sy: 0, hopp: 0, sprett: -1, ro: 0, gjesp: 0, mjau: 0, vask: 0, neste: 4 + Math.random() * 6, hale: Math.random() * 6, ov: 0, oh: 0, side: 0, mt: 0, bitNr: -1, rist: 0, vent: 0, skift: 0, form: '', len: 0, press: 0, blid: 0, stryk: null });
  const lerp = (a, b, t) => a + (b - a) * t;
  const ease = (dt, f) => 1 - Math.exp(-dt * f);

  function plasser() { // sett kattene der de var
    for (const id of IDER) { const k = S.katter[id], a = (A[id] = { ...lagA(), ...(A[id] || {}) }), p = maal(id, k.gjor) || (k.x ? { x: klem(k.x, 120, 1660), y: klem(k.y, 800, 930) } : STED.hjem[id]); a.x = p.x; a.y = p.y; a.mal = null; }
  }
  function maal(id, hva) {
    if (ved(hva)) { const P = STED[hva === 'spis' ? 'mat' : 'vann']; if (A[id]) A[id].side = -1; return { x: P.x - AVSTAND, y: P.y - 16 }; } // alltid til venstre, som i filmen
    if (hva === 'do') return { x: STED.do.x, y: STED.do.y - 74 };
    if (hva === 'sov') return { x: STED.seng[id].x, y: STED.seng[id].y - 52 };
    return null;
  }
  function gaTil(id, x1, y1, cb, fart = 250) { A[id].mal = { x: x1, y: y1, cb, fart }; }

  function storrelse(sceneH) {
    B = innerWidth; H = sceneH; D = Math.min(devicePixelRatio || 1, 2);
    lerret.width = B * D; lerret.height = H * D; lerret.style.width = B + 'px'; lerret.style.height = H + 'px';
    s = Math.max(H / VERDEN.h, B / VERDEN.b);
  }
  // kamera: midtpunkt i rommet, holdt innenfor kantene
  function kamera(dt, maalK) {
    const z = maalK.z, q = s * z, hb = B / 2 / q, hh = H / 2 / q;
    const mx = klem(maalK.x, hb, VERDEN.b - hb), my = klem(maalK.y, hh, VERDEN.h - hh), t = rolig ? 1 : ease(dt, 3.4);
    kam.x = lerp(kam.x, hb * 2 >= VERDEN.b ? VERDEN.b / 2 : mx, t); kam.y = lerp(kam.y, my, t); kam.z = lerp(kam.z, z, t);
  }
  const Q = () => { const q = s * kam.z, hb = B / 2 / q, hh = H / 2 / q; return [q, B / 2 - klem(kam.x, Math.min(hb, VERDEN.b / 2), Math.max(VERDEN.b - hb, VERDEN.b / 2)) * q, H / 2 - klem(kam.y, Math.min(hh, 500), Math.max(VERDEN.h - hh, 500)) * q]; };
  const tilRom = (px, py) => { const [q, tx, ty] = Q(); return { x: (px - tx) / q, y: (py - ty) / q }; };
  const tilSkjerm = (a, b) => { const [q, tx, ty] = Q(); return { x: a * q + tx, y: b * q + ty }; };

  // ---- lyset følger klokka, og det snør utenfor vinduet om vinteren
  function dognet() { const d = new Date(), t = d.getHours() + d.getMinutes() / 60; natt = 1 - klem(Math.min(t - 6.5, 19 - t) / 2.2, 0, 1); romNatt.style.opacity = natt; document.documentElement.style.setProperty('--natt', natt); }
  const RUTER = [[736, 112, 83, 118], [845, 112, 83, 118], [736, 242, 83, 118], [845, 242, 83, 118], [736, 371, 83, 90], [845, 371, 83, 90], [676, 160, 50, 70], [936, 160, 50, 70], [660, 242, 66, 118], [936, 242, 66, 118]];
  function snoing(dt) {
    const m = new Date().getMonth(); if (m > 2 && m < 10) return; x.save(); x.beginPath(); for (const [a, b, c, d] of RUTER) x.rect(a, b, c, d); x.clip(); x.fillStyle = `rgba(255,255,255,${0.95 - natt * 0.25})`; x.beginPath();
    for (const f of fnugg) { if (!rolig) { f.y += f.f * dt; f.x += Math.sin(tid * 0.7 + f.w) * 9 * dt; } if (f.y > 394) f.y = -4; const a = 650 + f.x, b = 100 + f.y, q = f.r * 0.62; x.moveTo(a + q, b); x.arc(a, b, q, 0, 7); } x.fill(); x.restore();
  }
  // ilden er malt i rommet; her flakker skinnet fra den
  function ild() {
    const T = rolig ? 1 : tid, fl = 0.5 + 0.28 * Math.sin(T * 7.3) * Math.sin(T * 3.1) + 0.22 * Math.sin(T * 11.7 + 1); x.save(); x.globalCompositeOperation = 'lighter';
    x.save(); x.beginPath(); x.rect(121, 278, 156, 188); x.clip(); let g = x.createRadialGradient(204 + Math.sin(T * 5) * 5, 432, 6, 204, 420, 100); g.addColorStop(0, `rgba(255,170,60,${0.12 + fl * 0.34})`); g.addColorStop(1, 'rgba(255,90,20,0)'); x.fillStyle = g; x.fillRect(110, 270, 180, 200);
    for (let i = 0; i < 9; i++) { const f = (T * 0.32 + i * 0.137) % 1; x.fillStyle = `rgba(255,190,90,${(1 - f) * 0.9})`; x.beginPath(); x.arc(172 + (i * 41) % 66 + Math.sin(f * 9 + i) * 8, 440 - f * 150, 1.5, 0, 7); x.fill(); } x.restore();
    g = x.createRadialGradient(200, 450, 60, 200, 520, 520); g.addColorStop(0, `rgba(255,130,50,${(0.05 + natt * 0.13) * (0.6 + fl * 0.8)})`); g.addColorStop(1, 'rgba(255,130,50,0)'); x.fillStyle = g; x.fillRect(0, 100, 760, 900); x.restore();
  }
  // tingene får kveldslys ved at en farget utgave lages når lyset har endret seg
  const farget = {}; const kveld = [0.72, 0.64, 0.74], lysNaa = () => kveld.map((v) => 1 - (1 - v) * natt);
  function ting(n) {
    const im = Bilder[n], steg_ = Math.round(natt * 6) / 6; if (!steg_) return im; const f = (farget[n] ??= {}); if (f.v === steg_ && f.im === im) return f.c; const c = f.c ?? document.createElement('canvas'); c.width = im.width; c.height = im.height; const y = c.getContext('2d');
    y.drawImage(im, 0, 0); y.globalCompositeOperation = 'multiply'; y.fillStyle = `rgb(${kveld.map((v) => Math.round(255 * (1 - (1 - v) * steg_)))})`; y.fillRect(0, 0, c.width, c.height); y.globalCompositeOperation = 'destination-in'; y.drawImage(im, 0, 0); Object.assign(f, { v: steg_, im, c }); return c;
  }
  // tegner en ting med bredde b og bunnen i (px, py)
  function sett(n, px, py, b, alfa = 1) { const im = ting(n), h = b * im.height / im.width; if (alfa < 1) x.globalAlpha = alfa; x.drawImage(im, px - b / 2, py - h, b, h); x.globalAlpha = 1; }
  const bilde = (n, a, b, w, h) => x.drawImage(Bilder[n], a, b, w, h);

  // ---- partikler
  const HJERTE = new Path2D('M0 9C-13 0 -14 -10 -7 -13C-3 -14 -1 -12 0 -8C1 -12 3 -14 7 -13C14 -10 13 0 0 9Z');
  function dryss(type, a, b, n = 1, o = {}) { if (rolig) n = Math.ceil(n / 3); for (let i = 0; i < n; i++) part.push({ type, x: a + (Math.random() - 0.5) * (o.br ?? 60), y: b + (Math.random() - 0.5) * (o.ho ?? 30), vx: (Math.random() - 0.5) * (o.v ?? 60), vy: -(o.opp ?? 60) - Math.random() * 50, g: o.g ?? 0, t: 0, liv: (o.liv ?? 1.4) * (0.8 + Math.random() * 0.4), s: (o.s ?? 1) * (0.7 + Math.random() * 0.6), r: Math.random() * 6, k: o.k, m: o.m }); }
  const dott = (k, b) => { const im = ting('dott-' + k), h = b * im.height / im.width; x.drawImage(im, -b / 2, -h / 2, b, h); };
  function tegnPart(dt) {
    for (let i = part.length - 1; i >= 0; i--) {
      const p = part[i]; p.t += dt; if (p.t > p.liv || (p.m && p.y > p.m)) { part.splice(i, 1); continue; }
      p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; const f = p.t / p.liv; x.save(); x.translate(p.x, p.y); x.globalAlpha = Math.min(1, (1 - f) * 2.4);
      if (p.type === 'hjerte') { x.scale(p.s * 1.5, p.s * 1.5); x.rotate(Math.sin(p.t * 4 + p.r) * 0.2); x.fillStyle = p.k || '#F0568F'; x.shadowColor = 'rgba(120,10,70,.35)'; x.shadowBlur = 5; x.fill(HJERTE); x.shadowBlur = 0; x.fillStyle = 'rgba(255,255,255,.65)'; x.beginPath(); x.ellipse(-5.5, -7.5, 3, 1.9, -0.6, 0, 7); x.fill(); }
      else if (p.type === 'stjerne') { x.rotate(p.r + p.t * 3); x.scale(p.s * 1.3, p.s * 1.3); x.fillStyle = '#FFD25E'; x.beginPath(); for (let j = 0; j < 8; j++) { const a = j * 0.785, r = j % 2 ? 4 : 12; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); } x.fill(); }
      else if (p.type === 'tuft') { x.rotate(p.r + Math.sin(p.t * 3 + p.r) * 0.8); x.scale(p.s, p.s); dott(p.k, 21); }
      else if (p.type === 'dott') { if (p.y > 930) { p.y = 930; p.vy *= -0.35; p.vx *= 0.7; } x.rotate(p.r + p.x * 0.02); x.scale(p.s, p.s); dott(p.k, 74); }
      else if (p.type === 'z') { x.scale(p.s, p.s); x.fillStyle = '#fff'; x.strokeStyle = '#6B4CC6'; x.lineWidth = 6; x.lineJoin = 'round'; x.font = '900 34px Gabarito,sans-serif'; x.strokeText('z', 0, 0); x.fillText('z', 0, 0); }
      else if (p.type === 'drape') { x.scale(p.s, p.s); x.fillStyle = '#7CC8FF'; x.beginPath(); x.moveTo(0, -13); x.bezierCurveTo(3, -5, 7, 0, 7, 4); x.bezierCurveTo(7, 12, -7, 12, -7, 4); x.bezierCurveTo(-7, 0, -3, -5, 0, -13); x.fill(); x.fillStyle = 'rgba(255,255,255,.8)'; x.beginPath(); x.ellipse(-2.4, 4, 1.6, 3, 0, 0, 7); x.fill(); }
      else { x.rotate(p.r + p.t * 5); x.scale(p.s, p.s); x.fillStyle = p.k; x.beginPath(); x.ellipse(0, 0, 7, 5.6, 0, 0, 7); x.fill(); x.fillStyle = 'rgba(255,240,210,.55)'; x.beginPath(); x.ellipse(-2, -2, 2.2, 1.2, 0, 0, 7); x.fill(); }
      x.restore();
    }
  }

  // ---- en katt: finn stilling og ansikt
  function flytt(id, dt, modus) {
    const a = A[id], k = S.katter[id]; a.gar = 0;
    if (a.sprett >= 0) { a.sprett += dt / 0.62; a.x = klem(a.x + a.dir * 190 * dt, 110, 1660); if (a.sprett >= 1) { a.sprett = -1; a.ro = 0.9; } return; }
    a.ro = Math.max(0, a.ro - dt);
    if (a.vent > 0) { a.vent -= dt; if (a.vent <= 0 && !k.gjor && !k.skal && !a.mal) gaTil(id, STED.hjem[id].x, STED.hjem[id].y); }
    if (a.mal) {
      const dx = a.mal.x - a.x, dy = a.mal.y - a.y, l = Math.hypot(dx, dy), st = a.mal.fart * dt;
      if (l <= st + 1) { a.x = a.mal.x; a.y = a.mal.y; const cb = a.mal.cb; a.mal = null; cb?.(); }
      else { a.x += dx / l * st; a.y += dy / l * st; a.gar = 1; a.gang += dt * a.mal.fart / 27; if (Math.abs(dx) > 4) a.dir = Math.sign(dx); }
    }
    if (!k.gjor) { k.x = Math.round(a.x); k.y = Math.round(a.y); }
  }
  const i0 = (id) => IDER.indexOf(id);
  // Kattene mjauer med ujevne mellomrom når de venter på noe: oftere, dypere og mer langtrukkent jo mer lei seg de er.
  // De tier mens noen spiser eller drikker, mens de blir stelt, når en boks er oppe, og når ingen har rørt spillet på tre minutter
  let sistMjau = -9;
  function mas(id, dt, tr) {
    const a = A[id], k = S.katter[id]; if (k.gjor || a.gar || !(k.ko || onske(id))) { a.klag = Math.max(a.klag ?? 0, 2 + Math.random() * 4); return; }
    if ((a.klag -= dt) > 0) return;
    if (tid - sistMjau < 2.2 || a.kj > 0 || peker.nede || tid - peker.sist < 2.5 || IDER.some((b) => ved(S.katter[b].gjor)) || !document.querySelector('#dlg').hidden) { a.klag = 0.8 + Math.random() * 2; return; }
    a.klag = Math.random() < 0.2 ? 2.4 : (24 - 17 * tr) * (0.6 + Math.random() * 1.2); a.mjau = 0.7; sistMjau = tid;
    if (Date.now() - S.aktiv < 180000) Lyd.spill('mjau', KATTER[id].stemme * (1 - 0.18 * tr) * (0.94 + Math.random() * 0.14));
  }
  function ansikt(id, dt, modus) {
    const a = A[id], k = S.katter[id], sover = k.gjor === 'sov' && !a.gar, e = ease(dt, 6);
    a.sorg = lerp(a.sorg ?? sorg(S, id), sorg(S, id), ease(dt, 1.6)); a.trost = lerp(a.trost || 0, a.kj > 0 ? 0.6 : modus === 'lek' ? 0.7 : 0, ease(dt, 3)); const tr = a.sorg * (1 - a.trost); // kos og lek trøster litt med en gang
    a.hale += dt * (a.kj > 0.2 ? 1.5 : modus === 'lek' ? 4 : 1.7); a.kj = Math.max(0, a.kj - dt * 0.8);
    a.blunk -= dt; if (a.blunk < -0.24) { a.blunk = Math.random() < 0.18 ? 0.12 : 2 + Math.random() * 4.5; if (k.sovn < 30) a.kos = 1.6; } // trøtte katter blunker langsomt
    a.neste -= dt;
    if (a.neste < 0 && !sover && !k.gjor && !a.gar && a.kj <= 0) {
      a.neste = 5 + Math.random() * 7; const v = Math.random();
      if (v < 0.5) { a.hell = 2.4; a.hv = Math.random() < 0.5 ? -1 : 1; } else if (v < 0.7) a.kos = 1.6; // heller på hodet, eller blunker sakte til deg
    }
    for (const q of ['gjesp', 'mjau', 'vask', 'hell', 'kos']) a[q] = Math.max(0, (a[q] || 0) - dt);
    mas(id, dt, tr);
    // blikk mot fingeren, leken eller litt rundt
    const hodeY = a.y - 290; let tx = Math.sin(tid * 0.31 + (id === 'theo' ? 2 : 0)) * Math.sin(tid * 0.17) * 0.8, ty = Math.sin(tid * 0.23 + 1) * 0.25;
    const se = modus === 'lek' ? leke : tid - peker.sist < 2.5 ? peker : null;
    if (se) { tx = klem((se.x - a.x) / 230, -1, 1); ty = klem((se.y - hodeY) / 230, -1, 1); }
    a.sx = lerp(a.sx, tx, e); a.sy = lerp(a.sy, ty, e);
    const rykk = (f) => { const u = Math.sin(tid * 1.3 + f) - 0.985; return u > 0 ? Math.sin(tid * 26) * 0.5 * Math.min(1, u * 160) : 0; }, i = id === 'theo' ? 0 : 2;
    const oreS = 1.35 * (1 - Math.min(1, a.uttr || 0)); // på de triste bildene henger ørene allerede
    a.ov = lerp(a.ov, rykk(1 + i) - tr * oreS - a.sx * 0.05, ease(dt, 16)); a.oh = lerp(a.oh, rykk(4 + i) + tr * oreS - a.sx * 0.05, ease(dt, 16));
    const ans = a.kj > 0.3 || a.kos > 0 || a.vask > 0 ? 0 : ansiktFor(tr); a.uttr = naermere(a.uttr ?? ans, ans, dt * 2.2); // med lukkede øyne og kos ser katten fornøyd ut en stund
    a.blid = lerp(a.blid, a.sorg < 0.02 || a.kj > 0 ? 1 : 0, ease(dt, 2.5));
    const p = { hr: a.sx * 0.05 + Math.sin(tid * 0.7 + i) * 0.014, hy: Math.sin(tid * 0.9 + i) * 1.5, sx: a.sx, sy: a.sy, apen: 1, halefase: a.hale, halekraft: 1, pust: Math.sin(tid * (sover ? 1.5 : 2.2) + i), oreV: a.ov, oreH: a.oh, band: k.band, blid: a.blid, sorg: tr, uttrykk: a.uttr, taare: klem((tr - 0.5) / 0.5, 0, 1), tid: tid + i * 0.8, lys: lysNaa() };
    p.hy += tr * 15; p.sy += tr * 0.3; p.halekraft = 1 - tr * 0.7; if (tr > 0.75 && !rolig) p.hy += Math.max(0, Math.sin(tid * 9)) * Math.max(0, Math.sin(tid * 0.9 + i)) * 5; // hikster
    if (a.blunk < 0) p.apen *= Math.abs(1 + a.blunk / 0.12);
    if (a.hell > 0) p.hr += a.hv * 0.13 * myk(Math.min(1, a.hell * 1.6, (2.4 - a.hell) * 2.2));
    if (a.kos > 0) p.apen = Math.min(p.apen, 1 - myk(Math.min(1, a.kos * 2.4, (1.6 - a.kos) * 2.4)));
    if (a.gjesp > 0) p.apen = Math.min(p.apen, 1 - myk(Math.sin(a.gjesp / 1.5 * Math.PI) * 1.4)); if (a.vask > 0) { p.apen = 0; p.sy = 0.7; }
    if (a.mjau > 0) { const m = Math.sin(a.mjau / 0.7 * Math.PI); p.hy -= m * 9; p.sy -= m * 0.7; }
    if (a.kj > 0) { const w = Math.min(1, a.kj * 1.6); p.apen = Math.min(p.apen, 1 - w); p.hr = lerp(p.hr, klem((peker.x - a.x) / 150, -1, 1) * 0.12 + Math.sin(tid * 3) * 0.03, w); p.halekraft = 0.7;
      // katten lener seg mot hånda, løfter haka eller dukker hodet under den
      const lx = (peker.x - a.x) / KS, ly = (peker.y - a.y) / KS; a.len = lerp(a.len, klem(lx / 190, -1, 1) * 0.06, ease(dt, 5)); const hake = ly > -600 && ly < -420 && Math.abs(lx) < 150 ? 1 : 0, topp = ly < -760 ? 1 : 0;
      a.press = lerp(a.press, hake ? -14 : topp ? 13 : 2, ease(dt, 6)); p.hy = a.press * w; p.sy = hake ? -0.9 : topp ? 0.6 : 0.2; if (hake) p.hr *= 0.4;
      p.oreV -= (lx < 0 && topp ? 0.35 : 0.1) * w; p.oreH += (lx > 0 && topp ? 0.35 : 0.1) * w;
    } else { a.len = lerp(a.len, 0, ease(dt, 4)); a.press = 0; }
    if (a.stryk) { a.stryk.w = Math.max(0, a.stryk.w - dt * 4); p.hand = a.stryk; if (a.stryk.w <= 0) a.stryk = null; }
    p.apen = klem((p.apen - 0.35) / 0.3, 0, 1); // halvlukkede øyne ser sinte ut, så lokkene går fort forbi midten
    if (sover) { p.apen = 0; p.halekraft = 0.4; if (Math.random() < dt * 0.55) dryss('z', a.x - 60, a.y - 150, 1, { br: 20, v: 20, opp: 26, liv: 2.6, s: 0.8 }); }
    return p;
  }
  const myk = (t) => { t = klem(t, 0, 1); return t * t * (3 - 2 * t); };
  // ---- ved skåla når det ikke vises film: katten ligger på huk og dupper med hodet
  const ringer = [];
  function maaltid(id, dt, spis) {
    const a = A[id], P = STED[spis ? 'mat' : 'vann'], v = a.side || 1; a.mt += dt; const n = Math.floor(a.mt / (spis ? 0.42 : 0.3)), T = 0.5 - 0.5 * Math.cos(a.mt / (spis ? 0.42 : 0.3) * Math.PI * 2);
    if (a.bitNr !== n) { a.bitNr = n; if (n % 6 !== 5) { if (!spis) ringer.push({ x: P.x + v * 20, t: 0, s: 1 }); } }
    return { dupp: n % 6 === 5 ? 0 : T };
  }
  function vannflate(dt) { // ringer som brer seg i vannet
    const V = STED.vann; x.save(); x.beginPath(); x.ellipse(V.x, V.y - 90, 66, 18, 0, 0, 7); x.clip();
    for (let i = ringer.length - 1; i >= 0; i--) { const r = ringer[i]; r.t += dt; if (r.t > 1.3) { ringer.splice(i, 1); continue; } for (const e of [0, 0.16]) { const t = r.t - e; if (t < 0) continue; x.strokeStyle = `rgba(255,255,255,${0.7 * (1 - r.t / 1.3)})`; x.lineWidth = 2 - r.t; x.beginPath(); x.ellipse(r.x, V.y - 90, 5 + t * 56 * r.s, 1.6 + t * 15 * r.s, 0, 0, 7); x.stroke(); } } x.restore();
  }

  // ---- hånda og børsten: pelsen følger med, og bustete pels blir glatt
  const borsten = { r: 0, fylt: 0, sq: 0, bust: 0 };
  const lokal = (id, p) => { const a = A[id], q = KS * dybde(a), y = (p.y - a.y) / q; return { x: (p.x - a.x) / q + a.len * y, y }; };
  function kjenn(id, p, dx, dy, kraft = 1) { const a = A[id], L = lokal(id, p), l = Math.hypot(dx, dy) || 1, o = a.stryk ?? { dx: 0, dy: 0, w: 0 }; a.stryk = { x: L.x, y: L.y, dx: lerp(o.dx, dx / l * 26 * kraft, 0.35), dy: lerp(o.dy, dy / l * 26 * kraft, 0.35), w: Math.min(1, o.w + 0.35) }; return L; }
  function borst(id, p, dx, dy) { // gir tilbake hvor bustete det var der børsten gikk
    const l = Math.hypot(dx, dy) || 1; borsten.r = lerp(borsten.r, klem(dx / l * 0.4 + (dy < 0 ? -0.15 : 0.1), -0.5, 0.5), 0.2); borsten.sq = 1; if (S.katter[id].gjor === 'sov') return 0; const L = kjenn(id, p, dx, dy, 0.8);
    const b = Pels.stryk(id, L.x, L.y, Math.min(0.34, l * 0.013)); borsten.fylt = Math.min(1, borsten.fylt + l * 0.00005 + b * l * 0.0007); borsten.k = id; return b;
  }
  function tegnBorste(dt) {
    const hvile = tid - peker.sist > 3 && !peker.nede, a = A[S.valgt], px = hvile ? a.x + 170 : peker.x, py = hvile ? a.y - 210 : peker.y; borsten.sq = Math.max(0, borsten.sq - dt * 5); if (hvile) borsten.r = lerp(borsten.r, Math.sin(tid * 1.6) * 0.1, ease(dt, 3));
    x.save(); x.translate(px, py); x.rotate(borsten.r); x.save(); x.shadowColor = 'rgba(40,16,30,.45)'; x.shadowBlur = 16; x.shadowOffsetY = 8; x.scale(1, 1 - borsten.sq * 0.05); x.drawImage(ting('borste'), -59, -125, 200, 150); x.restore();
    // håret som samler seg i busten
    const n = Math.round(borsten.fylt * 9); if (borsten.k) for (let i = 0; i < n; i++) { const q = 0.5 + borsten.fylt * 0.35 + (i % 3) * 0.08, t = ((i * 5) % 9) / 8; x.save(); x.translate(-46 + t * 92, 10 - t * 30 + (i % 2) * 5); x.rotate(i * 1.3); dott(borsten.k, 52 * q); x.restore(); } x.restore();
    if (borsten.fylt >= 1) { borsten.fylt = 0; dryss('dott', px, py + 10, 1, { g: 420, opp: 60, v: 60, liv: 2.2, s: 1.1, br: 4, ho: 4, k: borsten.k }); return true; } return false;
  }
  const dybde = (a) => 0.88 + (a.y - 640) / 300 * 0.16;
  function tegnEn(id, dt, modus) {
    const a = A[id], k = S.katter[id], p = ansikt(id, dt, modus), d = dybde(a); x.save(); x.translate(a.x, a.y); x.scale(KS * d, KS * d);
    Triks.steg(id, dt); const lb = Triks.labb(a, tid); if (lb) { p.labb = lb.v; p.vink = lb.vink; }
    const form = a.sprett >= 0 ? 'hopper' : a.gar ? 'gaar' : Triks.form(a) ? Triks.form(a) : k.gjor === 'sov' ? 'sover' : k.gjor === 'spis' || k.gjor === 'drikk' ? 'lurer' : modus === 'lek' && a.ro <= 0 && !a.mal && Math.abs(leke.x - a.x) > 120 ? 'lurer' : 'sitter';
    if (form !== a.form) { a.form = form; a.skift = 1; a.mt = 0; a.bitNr = -1; } a.skift = Math.max(0, a.skift - dt * 4.5); // lite kast når stillingen skifter
    if (a.skift > 0 && !rolig) { const v = Math.sin(a.skift * Math.PI) * 0.07; x.scale(1 + v * 0.6, 1 - v); }
    if (form === 'hopper') { const f = Math.sin(a.sprett * Math.PI); skyggeUnder(x, 330 - f * 90, 40, 0.4 - f * 0.2); x.translate(0, -f * 300 * (a.hoyt || 0.5)); x.scale(a.dir, 1); x.rotate(lerp(-0.22, 0.2, a.sprett)); tegnKatt(x, id, { ...p, form }); }
    else if (form === 'gaar') { x.scale(a.dir, 1); const g = a.gang * 0.46; x.translate(0, -Math.abs(Math.sin(g * Math.PI)) * 14); x.rotate(Math.sin(g * Math.PI) * 0.012); tegnKatt(x, id, { ...p, form: gangbilde(id, g) }); }
    else if (form === 'sover') { x.scale(1 / d, 1 / d); x.translate(0, 52 / KS); x.translate((STED.seng[id].x - a.x) / KS, 0); tegnKatt(x, id, { ...p, form }); }
    else if (form === 'lurer') { const spis = k.gjor === 'spis' || k.gjor === 'drikk', u = spis ? maaltid(id, dt, k.gjor === 'spis').dupp : 0; if (spis) x.scale(-(a.side || 1), 1); else { if (modus === 'lek') a.dir = Math.sign(leke.x - a.x) || 1; x.scale(a.dir, 1); x.translate(Math.sin(tid * 11) * 5, 0); } x.rotate(u * 0.03); tegnKatt(x, id, { ...p, form }); }
    else if (form === 'rull') { const u = Math.sin(a.tr.t * 7.5); x.translate(u * 26, 0); x.rotate(u * 0.045); tegnKatt(x, id, { ...p, form }); }
    else { tegnKatt(x, id, { ...p, form }); }
    x.restore();
  }
  const gangbilde = (id, g) => (Math.floor(g) % 2 ? 'gaar3' : 'gaar1');
  const IK = { mat: 'skaal-mat-full', vann: 'skaal-vann-full', kos: 'hjerte', lek: 'fjaer', pels: 'borste', sovn: 'seng-blaa', do: 'kattedo' };
  function onske(id) { const k = S.katter[id]; if (k.gjor || A[id].gar || k.skal) return null; return verst(S, id).b ?? (k.sovn < 30 ? 'sovn' : null); }
  const bobleSted = (id) => ({ x: A[id].x + (id === 'theo' ? 118 : -118), y: A[id].y - 402 });
  function boble(id) {
    const b = onske(id); if (!b) return; const q = bobleSted(id), v = id === 'theo' ? 1 : -1; x.save(); x.translate(q.x, q.y + (rolig ? 0 : Math.sin(tid * (2.2 + A[id].sorg * 4)) * (4 + A[id].sorg * 4))); x.shadowColor = 'rgba(46,31,117,.35)'; x.shadowBlur = 14; x.shadowOffsetY = 5; x.fillStyle = '#fff';
    x.beginPath(); x.ellipse(0, 0, 57, 47, 0, v > 0 ? 7 : 0, v > 0 ? 0 : 7, v > 0); /* samme vei rundt som spissen, ellers blir det hull der de møtes */ x.moveTo(-v * 34, 30); x.quadraticCurveTo(-v * 40, 58, -v * 62, 66); x.quadraticCurveTo(-v * 26, 64, -v * 8, 42); x.fill(); x.shadowColor = 'transparent';
    const im = Bilder[IK[b]], f = Math.min(76 / im.width, 62 / im.height); x.drawImage(im, -im.width * f / 2, -im.height * f / 2, im.width * f, im.height * f); x.restore();
  }

  // en bit av rommet tegnet på nytt, foran noe annet
  function romBit(a, b, w, h) { for (const [i, im] of [...rom.children].slice(0, 2).entries()) { const q = im.naturalWidth / VERDEN.b; if (i) x.globalAlpha = natt; if (!i || natt > 0.01) x.drawImage(im, a * q, b * q, w * q, h * q, a, b, w, h); } x.globalAlpha = 1; }
  // et bilde av det som vises akkurat nå: stua, filmen eller begge kattene, med den valgte katten i midten
  function foto() {
    const v = document.querySelector('#film video'), film = document.querySelector('#film').classList.contains('paa'), c = document.createElement('canvas'), y = c.getContext('2d'); c.width = 800; c.height = 600;
    if (film) { const q = Math.min(v.videoWidth / 4, v.videoHeight / 3); y.drawImage(v, klem(v.videoWidth * 0.45 - q * 2, 0, v.videoWidth - q * 4), v.videoHeight - q * 3, q * 4, q * 3, 0, 0, 800, 600); return c; }
    if (Eget.paa) { const g = Eget.paa.midt(), m = Eget.skjerm(g.x, g.y), h = Math.min(H, Eget.skjerm(0, g.h).y - Eget.skjerm(0, 0).y, B * 0.75), b = h * 4 / 3; y.drawImage(lerret, klem(m.x - b / 2, 0, B - b) * D, klem(m.y - h / 2, 0, H - h) * D, b * D, h * D, 0, 0, 800, 600); return c; }
    const [q, tx, ty] = Q(), a = A[S.valgt], m = tilSkjerm(a.x, a.y - 190); let h = klem(560 * q, Math.min(220, H), H), b = h * 4 / 3; if (b > B) { b = B; h = b * 3 / 4; }
    const X = klem(m.x - b / 2, 0, B - b), Y = klem(m.y - h / 2, 0, H - h), f = 800 / b; y.setTransform(f, 0, 0, f, -X * f, -Y * f);
    for (const [i, im] of [...rom.children].slice(0, 2).entries()) { if (i) y.globalAlpha = natt; if (!i || natt > 0.01) y.drawImage(im, tx, ty, VERDEN.b * q, VERDEN.h * q); } y.globalAlpha = 1; y.drawImage(lerret, 0, 0, B, H); return c;
  }

  function tegnLeke(dt) {
    const L = leke; if (L.type === 'fjaer') { x.strokeStyle = 'rgba(255,255,255,.75)'; x.lineWidth = 2; x.beginPath(); x.moveTo(L.x + 260, L.y - 420); x.quadraticCurveTo(L.x + 30 - L.vx * 0.05, L.y - 190, L.x, L.y - 20); x.stroke(); x.save(); x.strokeStyle = '#9A7748'; x.lineWidth = 9; x.lineCap = 'round'; x.beginPath(); x.moveTo(L.x + 260, L.y - 420); x.lineTo(L.x + 560, L.y - 560); x.stroke(); x.strokeStyle = '#E9CFA0'; x.lineWidth = 3; x.stroke(); x.restore(); }
    x.save(); x.translate(L.x, L.y); if (L.type !== 'fjaer') { x.save(); x.translate(0, 34); skyggeUnder(x, 56, 14); x.restore(); }
    L.r += (L.type === 'noste' ? L.vx * dt / 42 : 0); x.rotate(L.type === 'fjaer' ? klem(L.vx / 900, -1, 1) + Math.sin(tid * 4) * 0.08 : L.type === 'noste' ? L.r : 0);
    if (L.type === 'mus') { x.scale(L.vx > 20 ? (L.snu = 1) : L.vx < -20 ? (L.snu = -1) : L.snu || 1, 1); bilde('mus', -84, -36, 146, 80); } else if (L.type === 'noste') bilde('noste-rull', -50, -50, 100, 100); else bilde('fjaer-dott', -26, -24, 122, 158);
    x.restore();
  }

  function tegn(dt, modus, maalK, verktoy) {
    tid += dt; kamera(dt, maalK); if (tid - lysT > 5) { lysT = tid; dognet(); }
    const [q, tx, ty] = Q(); rom.style.transform = `translate(${tx}px,${ty}px) scale(${q})`;
    x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, lerret.width, lerret.height); x.setTransform(q * D, 0, 0, q * D, tx * D, ty * D);
    snoing(dt); ild();
    for (const id of IDER) { flytt(id, dt, modus); const pels = S.katter[id].pels, m = Math.round(klem((92 - pels) / 80, 0, 1) * 20) / 20; if (modus !== 'borst' && A[id].bust !== m) { A[id].bust = m; Pels.sett(id, m); } }
    const M = STED.mat, V = STED.vann, DO = STED.do, L = [], skygge = (P, b, h) => { x.save(); x.translate(P.x, P.y - 5); skyggeUnder(x, b, h, 0.5); x.restore(); };
    L.push([DO.y - 60, () => { skygge(DO, 150, 22); sett('kattedo', DO.x, DO.y, 270); }]);
    L.push([M.y, () => { skygge(M, 112, 17); const f = S.matskaal.mengde / 100; if (f < 1) sett('skaal-mat-tom', M.x, M.y, 190); if (f > 0.01) sett('skaal-mat-full', M.x, M.y, 190, klem(f * 2.2, 0, 1)); }]);
    L.push([V.y, () => { skygge(V, 112, 17); const f = S.vannskaal / 100; if (f < 1) sett('skaal-vann-tom', V.x, V.y, 190); if (f > 0.01) sett('skaal-vann-full', V.x, V.y, 190, klem(f * 2.2, 0, 1)); vannflate(dt); }]);
    const skjult = Gjemsel.skjult; Gjemsel.lag(x, L, dt, { tid, lys: lysNaa, rom: romBit }); Skatt.lag(x, L, { tid, ting });
    for (const id of IDER) { const P = STED.seng[id], sov = S.katter[id].gjor === 'sov' && !A[id].gar; if (!sov) L.push([P.y - 70, () => { skygge(P, 220, 28); sett(id === 'theo' ? 'seng-rosa' : 'seng-blaa', P.x, P.y, POSITUR.sover.b * KS); }]); if (id !== skjult) L.push([A[id].y + (sov ? -20 : 0), () => tegnEn(id, dt, modus)]); }
    L.sort((a, b) => a[0] - b[0]).forEach((l) => l[1]());
    if (modus === 'lek') tegnLeke(dt);
    tegnPart(dt);
    if (!modus) for (const id of IDER) boble(id);
    if (verktoy === 'borst' && tegnBorste(dt)) Lyd.spill('plopp');
  }
  const traff = (p) => { for (const id of [...IDER].sort((a, b) => A[b].y - A[a].y)) { const a = A[id], sov = S.katter[id].gjor === 'sov' && !a.gar, dx = Math.abs(p.x - a.x), dy = a.y - p.y; if (dx < (sov ? 200 : 118) && dy > -50 && dy < (sov ? 175 : 430)) return id; } return null; };
  const traffBoble = (p) => IDER.find((id) => { const b = bobleSted(id); return onske(id) && Math.hypot(p.x - b.x, p.y - b.y) < 62; });
  return {
    A, kam, leke, peker, plasser, maal, gaTil, storrelse, borst, kjenn, borsten, tegn, tilRom, tilSkjerm, dryss, traff, traffBoble, onske, foto, tegnPart, IK, get s() { return s; }, get bredde() { return B / s; }, get tid() { return tid; },
    start(l, r) { lerret = l; x = l.getContext('2d'); rom = r; romNatt = r.lastElementChild; Dukke.start(); dognet(); },
  };
})();
