// Stua: kamera, himmel, ild, møbler, bevegelse og partikler. Rommet er 1700 x 1000 enheter.
const VERDEN = { b: 1700, h: 1000 };
const STED = {
  mat: { x: 408, y: 925 }, vann: { x: 696, y: 940 }, do: { x: 165, y: 905 },
  seng: { theo: { x: 1475, y: 955 }, tarzan: { x: 1262, y: 806 } }, hjem: { theo: { x: 1104, y: 872 }, tarzan: { x: 868, y: 900 } },
};
const rolig = matchMedia('(prefers-reduced-motion: reduce)').matches;
const Scene = (() => {
  let lerret, x, himmel, hx, rom, B = 0, H = 0, D = 1, s = 1, tid = 0, natt = 0;
  const kam = { x: 940, y: 500, z: 1, fri: null };
  const A = {}; const part = []; const fnugg = Array.from({ length: 70 }, (_, i) => ({ x: (i * 97) % 380, y: (i * 61) % 390, r: 1 + (i % 4) * 0.8, f: 14 + (i % 5) * 7, w: i }));
  const leke = { type: 'fjaer', x: 940, y: 640, vx: 0, vy: 0, r: 0, sist: 0 };
  const peker = { x: 0, y: 0, nede: false, sist: -9 };
  const lagA = () => ({ x: 0, y: 0, mal: null, dir: 1, gang: 0, gar: 0, blunk: 2 + Math.random() * 3, kj: 0, sx: 0, sy: 0, hopp: 0, sprett: -1, ro: 0, gjesp: 0, mjau: 0, vask: 0, neste: 4 + Math.random() * 6, hale: Math.random() * 6, ov: 0, oh: 0, spis: 0, ligg: 0 });
  const lerp = (a, b, t) => a + (b - a) * t;
  const ease = (dt, f) => 1 - Math.exp(-dt * f);

  function plasser() { // sett kattene der de var
    for (const id of IDER) { const k = S.katter[id], a = (A[id] = { ...lagA(), ...(A[id] || {}) }), p = maal(id, k.gjor) || (k.x ? { x: klem(k.x, 120, 1600), y: klem(k.y, 800, 930) } : STED.hjem[id]); a.x = p.x; a.y = p.y; a.mal = null; }
  }
  function maal(id, hva) {
    const v = id === 'theo' ? 1 : -1;
    if (hva === 'spis') return { x: STED.mat.x + v * 104, y: STED.mat.y - 38 };
    if (hva === 'drikk') return { x: STED.vann.x + v * 104, y: STED.vann.y - 38 };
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
  const Q = () => { const q = s * kam.z, hb = B / 2 / q, hh = H / 2 / q; return [q, B / 2 - klem(kam.x, Math.min(hb, 850), Math.max(VERDEN.b - hb, 850)) * q, H / 2 - klem(kam.y, Math.min(hh, 500), Math.max(VERDEN.h - hh, 500)) * q]; };
  const tilRom = (px, py) => { const [q, tx, ty] = Q(); return { x: (px - tx) / q, y: (py - ty) / q }; };
  const tilSkjerm = (a, b) => { const [q, tx, ty] = Q(); return { x: a * q + tx, y: b * q + ty }; };

  // ---- himmelen utenfor vinduet følger klokka
  let bakgr = null, bakMin = -1;
  function malHimmel(d) {
    const t = d.getHours() + d.getMinutes() / 60, m = d.getMonth(), vinter = m >= 10 || m <= 2; bakMin = d.getHours() * 60 + d.getMinutes();
    const dag = klem((Math.min(t - 6.5, 19 - t)) / 2.2, 0, 1), skum = klem(1 - Math.abs(dag - 0.42) / 0.42, 0, 1); natt = 1 - dag;
    const mix = (a, b, f) => a.map((v, i) => v + (b[i] - v) * f), rgb = (c) => `rgb(${c.map(Math.round)})`;
    const c = document.createElement('canvas'); c.width = 760; c.height = 780; const y = c.getContext('2d'); y.scale(2, 2);
    const topp = mix(mix([18, 20, 66], [92, 152, 232], dag), [98, 82, 176], skum * 0.5), bunn = mix(mix([74, 66, 142], [214, 234, 255], dag), [255, 168, 176], skum * 0.7);
    const g = y.createLinearGradient(0, 0, 0, 270); g.addColorStop(0, rgb(topp)); g.addColorStop(1, rgb(bunn)); y.fillStyle = g; y.fillRect(0, 0, 380, 390);
    if (dag < 0.6) { for (let i = 0; i < 80; i++) { y.fillStyle = `rgba(255,250,225,${(0.6 - dag) * (0.5 + (i % 5) * 0.25)})`; y.beginPath(); y.arc((i * 131) % 380, (i * 73) % 210, 0.6 + (i % 3) * 0.45, 0, 7); y.fill(); }
      const mg = y.createRadialGradient(262, 78, 10, 262, 78, 90); mg.addColorStop(0, `rgba(255,244,205,${0.5 * (1 - dag)})`); mg.addColorStop(1, 'rgba(255,244,205,0)'); y.fillStyle = mg; y.fillRect(170, 0, 210, 180); y.globalAlpha = klem(1.2 - dag * 2, 0, 1); y.fillStyle = '#FFF6D8'; y.beginPath(); y.arc(262, 78, 23, 0, 7); y.fill(); y.fillStyle = 'rgba(214,196,160,.5)'; for (const [a, b, r] of [[255, 72, 5], [270, 84, 4], [266, 68, 2.6], [254, 86, 3]]) { y.beginPath(); y.arc(a, b, r, 0, 7); y.fill(); } y.globalAlpha = 1; }
    for (const [a, b, r] of [[80, 70, 1], [230, 110, 0.7], [330, 52, 0.8]]) { y.fillStyle = `rgba(255,${240 - skum * 30},${250 - skum * 20},${0.16 + dag * 0.6})`; for (const [p, q, w] of [[-34, 6, 17], [-12, -5, 23], [15, -1, 20], [36, 7, 14]]) { y.beginPath(); y.arc(a + p * r, b + q * r, w * r, 0, 7); y.fill(); } }
    const lys = 0.34 + dag * 0.66, f = (r, gg, b) => rgb(mix([28, 26, 78], [r, gg, b], lys));
    y.fillStyle = f(168, 188, 232); y.beginPath(); y.moveTo(0, 240); y.lineTo(70, 172); y.lineTo(120, 214); y.lineTo(196, 146); y.lineTo(268, 218); y.lineTo(322, 184); y.lineTo(380, 226); y.lineTo(380, 390); y.lineTo(0, 390); y.fill();
    y.fillStyle = f(240, 246, 255); for (const p of ['M70 172L46 196L62 192L72 200L84 190L96 194Z', 'M196 146L160 180L178 176L194 188L208 176L230 181Z', 'M322 184L300 198L316 196L326 202L340 195Z']) y.fill(new Path2D(p));
    const mark = vinter ? [236, 242, 255] : [150, 200, 130], gran = vinter ? [70, 110, 128] : [66, 130, 96];
    const tre = (a, b, h) => { for (let i = 0; i < 5; i++) { const w = h * (0.13 + i * 0.075), t0 = b - h + i * h * 0.17; y.fillStyle = f(...gran); y.beginPath(); y.moveTo(a, t0); y.quadraticCurveTo(a + w * 0.4, t0 + h * 0.2, a + w, t0 + h * 0.3); y.quadraticCurveTo(a, t0 + h * 0.36, a - w, t0 + h * 0.3); y.quadraticCurveTo(a - w * 0.4, t0 + h * 0.2, a, t0); y.fill(); if (vinter) { y.fillStyle = f(246, 250, 255); y.beginPath(); y.moveTo(a, t0); y.quadraticCurveTo(a + w * 0.4, t0 + h * 0.2, a + w, t0 + h * 0.3); y.quadraticCurveTo(a + w * 0.3, t0 + h * 0.2, a, t0 + h * 0.2); y.quadraticCurveTo(a - w * 0.2, t0 + h * 0.2, a - w * 0.5, t0 + h * 0.2); y.quadraticCurveTo(a - w * 0.2, t0 + h * 0.12, a, t0); y.fill(); } } };
    y.fillStyle = f(...mark.map((v) => v * 0.93)); y.beginPath(); y.moveTo(0, 262); y.bezierCurveTo(90, 226, 200, 268, 380, 236); y.lineTo(380, 390); y.lineTo(0, 390); y.fill();
    for (let i = 0; i < 11; i++) tre(12 + i * 37, 268 - (i % 3) * 7, 46 + (i * 17) % 26);
    // hytta
    y.fillStyle = f(196, 74, 88); y.fillRect(150, 246, 74, 46); y.strokeStyle = f(150, 48, 66); y.lineWidth = 1; for (let i = 0; i < 9; i++) { y.beginPath(); y.moveTo(158 + i * 8, 246); y.lineTo(158 + i * 8, 292); y.stroke(); } y.fillStyle = f(84, 62, 100); y.fillRect(202, 208, 11, 24); y.fillStyle = f(...(vinter ? [248, 251, 255] : [96, 72, 112])); y.beginPath(); y.moveTo(140, 250); y.lineTo(187, 214); y.lineTo(234, 250); y.lineTo(226, 254); y.lineTo(187, 226); y.lineTo(148, 254); y.fill();
    y.fillStyle = dag < 0.75 ? '#FFD977' : f(190, 220, 250); y.fillRect(162, 260, 17, 17); y.fillRect(196, 260, 17, 17); y.strokeStyle = '#fff'; y.lineWidth = 2; for (const a of [162, 196]) { y.strokeRect(a, 260, 17, 17); y.beginPath(); y.moveTo(a + 8.5, 260); y.lineTo(a + 8.5, 277); y.moveTo(a, 268.5); y.lineTo(a + 17, 268.5); y.stroke(); }
    if (dag < 0.75) { const l = y.createRadialGradient(187, 270, 6, 187, 270, 80); l.addColorStop(0, 'rgba(255,208,110,.45)'); l.addColorStop(1, 'rgba(255,208,110,0)'); y.fillStyle = l; y.fillRect(100, 190, 180, 160); }
    y.fillStyle = f(...mark); y.beginPath(); y.moveTo(0, 306); y.bezierCurveTo(100, 268, 230, 306, 380, 280); y.lineTo(380, 390); y.lineTo(0, 390); y.fill();
    tre(52, 338, 104); tre(334, 332, 118); tre(292, 344, 74);
    bakgr = c; himmel.dataset.vinter = vinter ? 1 : '';
  }
  function tegnHimmel(dt) {
    const d = new Date(); if (!bakgr || d.getHours() * 60 + d.getMinutes() !== bakMin) malHimmel(d);
    hx.drawImage(bakgr, 0, 0, 760, 780); if (!himmel.dataset.vinter) return;
    hx.fillStyle = 'rgba(255,255,255,.9)'; hx.beginPath();
    for (const f of fnugg) { if (!rolig) { f.y += f.f * dt; f.x += Math.sin(tid * 0.7 + f.w) * 9 * dt; } if (f.y > 394) f.y = -4; hx.moveTo(f.x * 2 + f.r * 2, f.y * 2); hx.arc(f.x * 2, f.y * 2, f.r * 1.7, 0, 7); } hx.fill();
  }
  function ild() {
    x.save(); x.beginPath(); x.roundRect(101, 281, 158, 200, 8); x.clip(); x.globalCompositeOperation = 'lighter';
    const T = rolig ? 1 : tid;
    for (let i = 0; i < 13; i++) { const a = 126 + (i * 53) % 110, f = T * (2.3 + (i % 4) * 0.5) + i * 1.9, h = (50 + (i % 5) * 19) * (0.76 + 0.24 * Math.sin(f)), w = 15 + (i % 3) * 5, sv = Math.sin(f * 0.8) * 13; const g = x.createLinearGradient(0, 470, 0, 470 - h); g.addColorStop(0, 'rgba(255,196,84,.62)'); g.addColorStop(0.4, 'rgba(255,122,34,.45)'); g.addColorStop(1, 'rgba(220,34,20,0)'); x.fillStyle = g; x.beginPath(); x.moveTo(a - w, 472); x.bezierCurveTo(a - w * 1.1, 472 - h * 0.4, a + sv * 0.3 - w * 0.2, 472 - h * 0.6, a + sv, 472 - h); x.bezierCurveTo(a + sv * 0.3 + w * 0.5, 472 - h * 0.6, a + w * 1.2, 472 - h * 0.4, a + w, 472); x.fill(); }
    for (let i = 0; i < 9; i++) { const f = (T * 0.32 + i * 0.137) % 1; x.fillStyle = `rgba(255,190,90,${1 - f})`; x.beginPath(); x.arc(130 + (i * 41) % 100 + Math.sin(f * 9 + i) * 9, 462 - f * 170, 1.7, 0, 7); x.fill(); }
    x.restore();
    const fl = 0.8 + 0.2 * Math.sin(T * 7) * Math.sin(T * 3.1), g = x.createRadialGradient(180, 420, 40, 180, 420, 420); g.addColorStop(0, `rgba(255,140,60,${(0.13 + natt * 0.16) * fl})`); g.addColorStop(1, 'rgba(255,140,60,0)'); x.fillStyle = g; x.fillRect(0, 60, 620, 780);
  }
  const bilde = (n, a, b, w, h) => x.drawImage(Bilder[n], a, b, w, h);

  // ---- partikler
  const HJERTE = new Path2D('M0 9C-13 0 -14 -10 -7 -13C-3 -14 -1 -12 0 -8C1 -12 3 -14 7 -13C14 -10 13 0 0 9Z');
  function dryss(type, a, b, n = 1, o = {}) { if (rolig) n = Math.ceil(n / 3); for (let i = 0; i < n; i++) part.push({ type, x: a + (Math.random() - 0.5) * (o.br ?? 60), y: b + (Math.random() - 0.5) * (o.ho ?? 30), vx: (Math.random() - 0.5) * (o.v ?? 60), vy: -(o.opp ?? 60) - Math.random() * 50, g: o.g ?? 0, t: 0, liv: (o.liv ?? 1.4) * (0.8 + Math.random() * 0.4), s: (o.s ?? 1) * (0.7 + Math.random() * 0.6), r: Math.random() * 6, k: o.k, m: o.m }); }
  function tegnPart(dt) {
    for (let i = part.length - 1; i >= 0; i--) {
      const p = part[i]; p.t += dt; if (p.t > p.liv || (p.m && p.y > p.m)) { part.splice(i, 1); continue; }
      p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; const f = p.t / p.liv; x.save(); x.translate(p.x, p.y); x.globalAlpha = Math.min(1, (1 - f) * 2.4);
      if (p.type === 'hjerte') { x.scale(p.s * 1.5, p.s * 1.5); x.rotate(Math.sin(p.t * 4 + p.r) * 0.2); x.fillStyle = p.k || '#F0568F'; x.shadowColor = 'rgba(120,10,70,.35)'; x.shadowBlur = 5; x.fill(HJERTE); x.shadowBlur = 0; x.fillStyle = 'rgba(255,255,255,.65)'; x.beginPath(); x.ellipse(-5.5, -7.5, 3, 1.9, -0.6, 0, 7); x.fill(); }
      else if (p.type === 'stjerne') { x.rotate(p.r + p.t * 3); x.scale(p.s * 1.3, p.s * 1.3); x.fillStyle = '#FFD25E'; x.beginPath(); for (let j = 0; j < 8; j++) { const a = j * 0.785, r = j % 2 ? 4 : 12; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); } x.fill(); }
      else if (p.type === 'tuft') { x.rotate(p.r + p.t); x.strokeStyle = p.k; x.lineWidth = 1.6; x.lineCap = 'round'; for (let j = 0; j < 7; j++) { x.beginPath(); x.moveTo(-7 * p.s, j - 3); x.quadraticCurveTo(0, j * 2 - 11, 9 * p.s, j - 1); x.stroke(); } }
      else if (p.type === 'z') { x.scale(p.s, p.s); x.fillStyle = '#fff'; x.strokeStyle = '#6B4CC6'; x.lineWidth = 6; x.lineJoin = 'round'; x.font = '900 34px Gabarito,sans-serif'; x.strokeText('z', 0, 0); x.fillText('z', 0, 0); }
      else if (p.type === 'drape') { x.scale(p.s, p.s); x.fillStyle = '#7CC8FF'; x.beginPath(); x.moveTo(0, -13); x.bezierCurveTo(3, -5, 7, 0, 7, 4); x.bezierCurveTo(7, 12, -7, 12, -7, 4); x.bezierCurveTo(-7, 0, -3, -5, 0, -13); x.fill(); x.fillStyle = 'rgba(255,255,255,.8)'; x.beginPath(); x.ellipse(-2.4, 4, 1.6, 3, 0, 0, 7); x.fill(); }
      else { x.rotate(p.r + p.t * 5); x.scale(p.s, p.s); x.fillStyle = p.k; x.beginPath(); x.ellipse(0, 0, 7, 5.6, 0, 0, 7); x.fill(); x.fillStyle = 'rgba(255,240,210,.55)'; x.beginPath(); x.ellipse(-2, -2, 2.2, 1.2, 0, 0, 7); x.fill(); }
      x.restore();
    }
  }

  // ---- en katt: finn stilling og ansikt
  function flytt(id, dt, modus) {
    const a = A[id], k = S.katter[id]; a.gar = 0;
    if (a.sprett >= 0) { a.sprett += dt / 0.62; a.x = klem(a.x + a.dir * 190 * dt, 110, 1590); if (a.sprett >= 1) { a.sprett = -1; a.ro = 0.9; } return; }
    a.ro = Math.max(0, a.ro - dt);
    if (a.mal) {
      const dx = a.mal.x - a.x, dy = a.mal.y - a.y, l = Math.hypot(dx, dy), st = a.mal.fart * dt;
      if (l <= st + 1) { a.x = a.mal.x; a.y = a.mal.y; const cb = a.mal.cb; a.mal = null; cb?.(); }
      else { a.x += dx / l * st; a.y += dy / l * st; a.gar = 1; a.gang += dt * a.mal.fart / 27; if (Math.abs(dx) > 4) a.dir = Math.sign(dx); }
    }
    if (!k.gjor) { k.x = Math.round(a.x); k.y = Math.round(a.y); }
  }
  function ansikt(id, dt, modus) {
    const a = A[id], k = S.katter[id], sover = k.gjor === 'sov' && !a.gar, h = humor(S, id), e = ease(dt, 9);
    a.hale += dt * (a.kj > 0.2 ? 1.6 : modus === 'lek' ? 4 : 1.7); a.kj = Math.max(0, a.kj - dt * 0.8);
    a.blunk -= dt; if (a.blunk < -0.14) a.blunk = 1.8 + Math.random() * 4;
    a.neste -= dt;
    if (a.neste < 0 && !sover && !k.gjor && !a.gar && a.kj <= 0) {
      a.neste = 5 + Math.random() * 7; const v = Math.random();
      if (k.sovn < 35 && v < 0.6) a.gjesp = 1.5; else if (v < 0.3) { a.vask = 2.6; a.vs = Math.random() < 0.5 ? 1 : -1; } else if (v < 0.42) { a.mjau = 0.7; } else if (v < 0.75 && !modus && !k.skal) { const m = STED.hjem[id]; gaTil(id, m.x + (Math.random() - 0.5) * 90, m.y + (Math.random() - 0.5) * 34, null, 170); }
    }
    for (const q of ['gjesp', 'mjau', 'vask']) a[q] = Math.max(0, a[q] - dt);
    // blikk mot fingeren, leken eller litt rundt
    const hodeY = a.y - 290; let tx = Math.sin(tid * 0.31 + (id === 'theo' ? 2 : 0)) * 0.5, ty = 0.1;
    const se = modus === 'lek' ? leke : tid - peker.sist < 2.5 ? peker : null;
    if (se) { tx = klem((se.x - a.x) / 230, -1, 1); ty = klem((se.y - hodeY) / 230, -1, 1); }
    a.sx = lerp(a.sx, tx, e); a.sy = lerp(a.sy, ty, e);
    a.ov = lerp(a.ov, Math.sin(tid * 1.3 + 1) > 0.985 ? -0.25 : h < 32 ? -0.5 : 0, ease(dt, 14)); a.oh = lerp(a.oh, Math.sin(tid * 1.1 + 4) > 0.985 ? 0.25 : h < 32 ? 0.5 : 0, ease(dt, 14));
    const p = { hr: a.sx * 0.05 + Math.sin(tid * 0.7 + (id === 'theo' ? 1 : 3)) * 0.02, sx: a.sx, sy: a.sy, apen: 1, pupill: modus === 'lek' ? 1 : 0.35 + natt * 0.45, halefase: a.hale, halekraft: 1, pust: Math.sin(tid * (sover ? 1.5 : 2.4) + (id === 'theo' ? 1 : 0)), oreV: a.ov, oreH: a.oh, band: k.band, rufs: k.pels < 40 ? 1 - k.pels / 55 : 0 };
    if (k.sovn < 30) p.apen = 0.55; if (h < 32) { p.trist = 1; p.apen = Math.min(p.apen, 0.8); p.vat = 1; p.pupill = 0.95; }
    if (a.blunk < 0) p.apen = 0;
    if (a.gjesp > 0) { p.munn = Math.sin((1.5 - a.gjesp) / 1.5 * Math.PI); p.apen = 1 - p.munn; p.hr -= p.munn * 0.08; }
    if (a.mjau > 0) p.munn = Math.max(p.munn || 0, Math.sin(a.mjau / 0.7 * Math.PI) * 0.75);
    if (a.vask > 0) { const w = Math.min(1, a.vask * 3, (2.6 - a.vask) * 3); p.pote = w * (0.86 + Math.sin(tid * 9) * 0.1); p.poteS = a.vs; p.hr += a.vs * 0.16 * w; p.apen = 1 - w * 0.95; p.glad = 1; p.tunge = 0.5 + Math.sin(tid * 9) * 0.5; }
    if (a.kj > 0) { const w = Math.min(1, a.kj * 1.6); p.apen = 1 - w; p.glad = 1; p.trist = 0; p.hr = lerp(p.hr, klem((peker.x - a.x) / 150, -1, 1) * 0.16 + Math.sin(tid * 3) * 0.03, w); p.hy = w * 10; p.halekraft = 0.7; }
    if (sover) { p.apen = 0; p.glad = a.kj > 0 ? 1 : 0; p.hr = 0; p.trist = 0; p.munn = 0; if (Math.random() < dt * 0.55) dryss('z', a.x - 60, a.y - 150, 1, { br: 20, v: 20, opp: 26, liv: 2.6, s: 0.8 }); }
    return p;
  }
  function tegnEn(id, dt, modus) {
    const a = A[id], k = S.katter[id], p = ansikt(id, dt, modus), d = 0.86 + (a.y - 640) / 300 * 0.16; x.save(); x.translate(a.x, a.y); x.scale(KS * d, KS * d);
    if (a.sprett >= 0) { const f = Math.sin(a.sprett * Math.PI); x.scale(a.dir, 1); tegnKatt(x, id, { ...p, sx: 0.6, form: 'side', strekk: f, hopp: f * (a.hoyt || 0.5), pupill: 1, apen: 1, halekraft: 2 }); }
    else if (a.gar) { x.scale(a.dir, 1); tegnKatt(x, id, { ...p, sx: Math.abs(p.sx), form: 'side', gang: a.gang, pote: 0, tunge: 0 }); }
    else if (k.gjor === 'sov') tegnKatt(x, id, { ...p, form: 'krull', pote: 0 });
    else if (k.gjor === 'spis' || k.gjor === 'drikk') { const spis = k.gjor === 'spis', t = tid * (spis ? 9 : 12), v = -1; if (id === 'tarzan') x.scale(-1, 1); tegnKatt(x, id, { ...p, hy: 318 + Math.sin(t) * 9, hx: v * 84, hr: v * 0.1, hs: 0.95, apen: 0.42, sy: 1, munn: spis ? 0.16 + 0.16 * Math.sin(t) : 0, tunge: spis ? 0 : 0.5 + 0.5 * Math.sin(t), pote: 0, trist: 0, glad: 0 }); a.spis -= dt; if (a.spis < 0) { a.spis = spis ? 0.42 : 0.3; Lyd.spill(spis ? 'knas' : 'slurp'); const q = STED[spis ? 'mat' : 'vann']; dryss(spis ? 'kule' : 'drape', q.x, q.y - 92, 1, { g: 520, opp: 90, liv: 0.6, s: 0.7, k: '#B87840', br: 90 }); } }
    else tegnKatt(x, id, { ...p, ...(k.gjor === 'do' ? { apen: 0.3, sy: 1, oreV: -0.2, oreH: 0.2, pote: 0 } : {}) });
    x.restore();
  }
  const IK = { mat: 'i-torr', vann: 'i-vann', kos: 'i-kos', lek: 'i-lek', pels: 'i-borst', sovn: 'i-sov', do: 'i-do' };
  function onske(id) { const k = S.katter[id]; if (k.gjor || A[id].gar || k.skal) return null; let b = null, v = 30; for (const q of BEHOV) if (k[q] < v) { v = k[q]; b = q; } if (!b && S.sand.length >= 6) b = 'do'; return b; }
  const bobleSted = (id) => ({ x: A[id].x + (id === 'theo' ? 118 : -118), y: A[id].y - 402 });
  function boble(id) {
    const b = onske(id); if (!b) return; const q = bobleSted(id), v = id === 'theo' ? 1 : -1; x.save(); x.translate(q.x, q.y + (rolig ? 0 : Math.sin(tid * 2.2) * 4)); x.shadowColor = 'rgba(46,31,117,.35)'; x.shadowBlur = 14; x.shadowOffsetY = 5; x.fillStyle = '#fff';
    x.beginPath(); x.ellipse(0, 0, 57, 47, 0, 0, 7); x.moveTo(-v * 34, 30); x.quadraticCurveTo(-v * 40, 58, -v * 62, 66); x.quadraticCurveTo(-v * 26, 64, -v * 8, 42); x.fill(); x.shadowColor = 'transparent';
    const im = Bilder[IK[b]], f = Math.min(76 / im.width, 62 / im.height); x.drawImage(im, -im.width * f / 2, -im.height * f / 2, im.width * f, im.height * f); x.restore();
  }

  function tegnLeke(dt) {
    const L = leke; if (L.type === 'fjaer') { x.strokeStyle = 'rgba(255,255,255,.75)'; x.lineWidth = 2; x.beginPath(); x.moveTo(L.x + 260, L.y - 420); x.quadraticCurveTo(L.x + 30 - L.vx * 0.05, L.y - 190, L.x, L.y - 20); x.stroke(); x.save(); x.strokeStyle = '#8A5A30'; x.lineWidth = 9; x.lineCap = 'round'; x.beginPath(); x.moveTo(L.x + 260, L.y - 420); x.lineTo(L.x + 560, L.y - 560); x.stroke(); x.strokeStyle = '#E0B07D'; x.lineWidth = 3; x.stroke(); x.restore(); }
    x.save(); x.translate(L.x, L.y); if (L.type !== 'fjaer') { x.save(); x.translate(0, 34); skyggeUnder(x, 56, 14); x.restore(); }
    L.r += (L.type === 'noste' ? L.vx * dt / 42 : 0); x.rotate(L.type === 'fjaer' ? klem(L.vx / 900, -1, 1) + Math.sin(tid * 4) * 0.08 : L.type === 'noste' ? L.r : 0);
    if (L.type === 'mus') { x.scale(L.vx > 20 ? (L.snu = -1) : L.vx < -20 ? (L.snu = 1) : L.snu || 1, 1); bilde('mus', -62, -40, 124, 80); } else if (L.type === 'noste') bilde('noste', -46, -46, 92, 92); else bilde('fjaer', -66, -22, 132, 132);
    x.restore();
  }

  function tegn(dt, modus, maalK, verktoy) {
    tid += dt; kamera(dt, maalK); tegnHimmel(dt);
    const [q, tx, ty] = Q(), tr = `translate(${tx}px,${ty}px) scale(${q})`; rom.style.transform = tr; himmel.style.transform = `translate(${tx + 600 * q}px,${ty + 90 * q}px) scale(${q})`;
    x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, lerret.width, lerret.height); x.setTransform(q * D, 0, 0, q * D, tx * D, ty * D);
    ild();
    for (const id of IDER) flytt(id, dt, modus);
    const M = STED.mat, V = STED.vann, DO = STED.do, L = [];
    L.push([DO.y - 80, () => { x.save(); x.translate(DO.x, DO.y - 4); skyggeUnder(x, 150, 24, 0.4); x.restore(); bilde('do', DO.x - 134, DO.y - 156, 268, 159); S.sand.forEach((k) => bilde('klump', DO.x - 104 + k.x * 1.8, DO.y - 132 + k.y * 0.13, 30, 20)); }]);
    L.push([DO.y - 60, () => { if (IDER.some((i) => S.katter[i].gjor === 'do' && !A[i].gar)) x.drawImage(Bilder.do, 0, 116, 640, 264, DO.x - 134, DO.y - 107.5, 268, 110.5); }]);
    const skaal = (P, n, inn) => { L.push([P.y - 60, () => { x.save(); x.translate(P.x, P.y - 6); skyggeUnder(x, 104, 18, 0.42); x.restore(); bilde('skaalB' + n, P.x - 88, P.y - 104, 176, 112); }]); L.push([P.y - 59, inn]); L.push([P.y, () => bilde('skaalF' + n, P.x - 88, P.y - 104, 176, 112)]); };
    skaal(M, 1, () => { const f = S.matskaal.mengde / 100; if (f > 0.01) { x.save(); x.beginPath(); x.ellipse(M.x, M.y - 66, 67, 17, 0, 0, Math.PI); x.rect(M.x - 80, M.y - 140, 160, 74); x.clip(); const v = 0.45 + f * 0.55; bilde('mat-' + S.matskaal.type, M.x - 88 * v, M.y - 54 - 64 * (0.3 + f * 0.7) + 2, 176 * v, 64 * (0.3 + f * 0.7)); x.restore(); } });
    skaal(V, 2, () => { const f = S.vannskaal / 100; if (f > 0.01) { const v = 0.72 + f * 0.28; x.globalAlpha = Math.min(1, 0.5 + f); bilde('vann', V.x - 88 * v, V.y - 104 + (1 - f) * 11 + 6 * (1 - v), 176 * v, 64 * v); x.globalAlpha = 1; } });
    for (const id of IDER) { const P = STED.seng[id], n = id === 'theo' ? 2 : 1; L.push([P.y - 70, () => { x.save(); x.translate(P.x, P.y - 8); skyggeUnder(x, 230, 30, 0.42); x.restore(); bilde('sengB' + n, P.x - 200, P.y - 172, 400, 173); }]); L.push([P.y + 4, () => bilde('sengF' + n, P.x - 200, P.y - 172, 400, 173)]); L.push([A[id].y + (S.katter[id].gjor === 'sov' && !A[id].gar ? 40 : 0), () => tegnEn(id, dt, modus)]); }
    L.sort((a, b) => a[0] - b[0]).forEach((l) => l[1]());
    if (modus === 'lek') tegnLeke(dt);
    tegnPart(dt);
    if (natt > 0.05) { // kveldsmørke med lys fra lampa og ovnen
      const n = natt * 0.5, g = x.createRadialGradient(432, 380, 120, 620, 560, 1300); g.addColorStop(0, 'rgba(36,20,92,0)'); g.addColorStop(0.35, `rgba(36,20,92,${n * 0.42})`); g.addColorStop(1, `rgba(26,14,80,${n})`); x.fillStyle = g; x.fillRect(-10, -10, 1720, 1020);
      const l = x.createRadialGradient(432, 300, 20, 432, 300, 460); l.addColorStop(0, `rgba(255,214,140,${natt * 0.34})`); l.addColorStop(1, 'rgba(255,214,140,0)'); x.fillStyle = l; x.fillRect(-30, -160, 930, 930);
    }
    if (!modus) for (const id of IDER) boble(id);
    if (verktoy === 'borst') { x.save(); x.translate(peker.x, peker.y); if (tid - peker.sist > 3 && !peker.nede) x.translate(A[S.valgt].x + 150 - peker.x, A[S.valgt].y - 220 - peker.y); bilde('borste', -48, -76, 118, 100); x.restore(); }
  }
  const traff = (p) => { for (const id of [...IDER].sort((a, b) => A[b].y - A[a].y)) { const a = A[id], sov = S.katter[id].gjor === 'sov' && !a.gar, dx = Math.abs(p.x - a.x), dy = a.y - p.y; if (dx < (sov ? 170 : 118) && dy > -8 && dy < (sov ? 190 : 400)) return id; } return null; };
  const traffBoble = (p) => IDER.find((id) => { const b = bobleSted(id); return onske(id) && Math.hypot(p.x - b.x, p.y - b.y) < 62; });
  return {
    A, kam, leke, peker, plasser, maal, gaTil, storrelse, tegn, tilRom, tilSkjerm, dryss, traff, traffBoble, onske, IK, get s() { return s; }, get bredde() { return B / s; }, get tid() { return tid; },
    start(l, h, r) { lerret = l; x = l.getContext('2d'); himmel = h; h.width = 760; h.height = 780; hx = h.getContext('2d'); rom = r; },
  };
})();
