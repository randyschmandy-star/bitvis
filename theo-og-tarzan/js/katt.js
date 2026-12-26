// Kattene som dukker: delene fra img/ settes sammen og beveges her.
const DELER = ['hode', 'snute', 'profil', 'kjeve', 'huk', 'fbeinv', 'fbeinh', 'floke', 'nakke', 'ore', 'lokk', 'sitt', 'side', 'beinf', 'beinb', 'krull', 'h1', 'h2', 'h3', 'pote'];
const Bilder = {};
const lastBilde = (n) => new Promise((ok, nei) => { const i = new Image(); i.onload = () => { Bilder[n] = i; ok(i); }; i.onerror = () => nei(new Error(n)); i.src = `img/${n}.webp`; });
const KS = 0.44; // hvor stor en katt er i rommet
const UTSEENDE = {
  tarzan: { iris: ['#E4CF86', '#B49A45', '#5F5A22'], kant: '#4A2A20', hale: ['h1', 'h1', 'h2'], tupp: 'h3', strek: '#7A4238' },
  theo: { iris: ['#E3DE9C', '#A8A552', '#4F5A2A'], kant: '#0B090E', hale: ['h1', 'h1', 'h1'], tupp: 'h1', strek: '#0B090E' },
};
const lagIris = (f) => {
  const c = document.createElement('canvas'); c.width = c.height = 220; const x = c.getContext('2d'); x.translate(110, 110);
  const g = x.createRadialGradient(0, 12, 8, 0, 0, 108); g.addColorStop(0, f[0]); g.addColorStop(0.55, f[1]); g.addColorStop(0.92, f[2]); g.addColorStop(1, '#17120F');
  x.fillStyle = g; x.fillRect(-110, -110, 220, 220);
  for (let i = 0; i < 320; i++) { const a = i * 2.39996, r1 = 30 + (i * 37 % 20), r2 = 66 + (i * 53 % 40); x.strokeStyle = i % 3 ? 'rgba(255,248,200,.16)' : 'rgba(40,34,8,.24)'; x.lineWidth = 0.8 + (i % 4) * 0.5; x.beginPath(); x.moveTo(Math.cos(a) * r1, Math.sin(a) * r1); x.lineTo(Math.cos(a + 0.05) * r2, Math.sin(a + 0.05) * r2); x.stroke(); }
  return c;
};
const IRIS = {};
const del = (x, n, b, h, dx, dy) => x.drawImage(Bilder[n], dx, dy, b, h);

function oye(x, n, cx, s, p) {
  const u = UTSEENDE[n], o = p.apen;
  x.save(); x.translate(cx, 270); x.drawImage(Bilder[n + '-lokk'], -75, -65, 150, 130); x.scale(s, 1);
  if (o < 0.08) {
    x.strokeStyle = n === 'theo' ? '#8D8797' : u.strek; x.lineWidth = 6.5; x.lineCap = 'round'; x.beginPath();
    if (p.glad) { x.moveTo(-44, 16); x.bezierCurveTo(-24, -18, 24, -20, 48, 10); } else { x.moveTo(-46, 4); x.bezierCurveTo(-24, 28, 24, 28, 48, 0); }
    x.stroke(); x.restore(); return;
  }
  const t = -50 * o + 30 * (1 - o), b = 46;
  const f = new Path2D(); f.moveTo(-56, 10); f.bezierCurveTo(-44, t * 0.86, -8, t * 1.14, 24, t * 0.94); f.bezierCurveTo(46, t * 0.7, 58, -18 * o, 58, -4); f.bezierCurveTo(50, b * 0.74, 18, b * 1.06, -14, b * 0.98); f.bezierCurveTo(-36, b * 0.86, -50, 26, -56, 10);
  x.save(); x.clip(f); x.scale(s, 1);
  const bx = p.sx * 9, by = p.sy * 8;
  x.drawImage(IRIS[n], bx - 64, by - 62, 128, 124);
  const pr = 15 + 19 * p.pupill; x.fillStyle = '#0A070C'; x.beginPath(); x.ellipse(bx, by, pr, Math.max(pr, 36), 0, 0, 7); x.fill();
  const g = x.createLinearGradient(0, t - 4, 0, t + 46); g.addColorStop(0, 'rgba(10,4,12,.72)'); g.addColorStop(1, 'rgba(10,4,12,0)'); x.fillStyle = g; x.fillRect(-70, t - 6, 140, 60);
  const g2 = x.createRadialGradient(bx, 40, 2, bx, 40, 40); g2.addColorStop(0, 'rgba(255,250,210,.4)'); g2.addColorStop(1, 'rgba(255,250,210,0)'); x.fillStyle = g2; x.fillRect(-60, 0, 120, 60);
  x.fillStyle = 'rgba(255,255,255,.96)'; x.beginPath(); x.ellipse(bx * 0.5 - 15, by * 0.5 - 17, 12, 13.5, -0.4, 0, 7); x.fill();
  x.fillStyle = 'rgba(255,255,255,.6)'; x.beginPath(); x.arc(bx * 0.5 + 17, by * 0.5 + 17, 5.5, 0, 7); x.fill();
  if (p.vat) { x.fillStyle = 'rgba(220,240,255,.55)'; x.beginPath(); x.ellipse(0, 40, 34, 9, 0, 0, 7); x.fill(); }
  x.restore();
  x.strokeStyle = u.kant; x.lineWidth = 6; x.lineJoin = 'round'; x.stroke(f); x.lineWidth = 2; x.strokeStyle = 'rgba(255,240,235,.22)'; x.beginPath(); x.moveTo(-48, 24); x.bezierCurveTo(-30, 50, 20, 56, 52, 12); x.stroke();
  x.restore();
}
function hode(x, n, p) {
  // origo er der hodet møter nakken
  x.save(); x.translate(p.hx, p.hy); x.rotate(p.hr); x.scale(1, p.hs); x.translate(-320, -400);
  for (const s of [-1, 1]) { x.save(); x.translate(320 + s * 128 - p.sx * 7, 150 - p.sy * 4); x.scale(-s * 0.92, 0.92); x.rotate(-0.1 + (s < 0 ? p.oreV : p.oreH)); del(x, n + '-ore', 220, 260, -118, -196); x.restore(); }
  del(x, n + '-hode', 640, 560, 0, 0);
  x.save(); x.translate(p.sx * 5, p.sy * 4); oye(x, n, 222, -1, p); oye(x, n, 418, 1, p); x.restore();
  x.translate(p.sx * 11, p.sy * 7); del(x, n + '-snute', 640, 560, 0, 0); // snuten flytter seg mest, så hodet får dybde
  x.strokeStyle = n === 'theo' ? 'rgba(70,44,56,.85)' : 'rgba(122,62,60,.8)'; x.lineWidth = 4.6; x.lineCap = 'round'; x.lineJoin = 'round';
  const m = p.munn;
  if (m > 0.05) {
    const h = 12 + 40 * m; x.beginPath(); x.moveTo(290, 402); x.quadraticCurveTo(306, 410, 320, 399); x.quadraticCurveTo(334, 410, 350, 402); x.bezierCurveTo(352, 402 + h * 0.8, 338, 402 + h, 320, 402 + h); x.bezierCurveTo(302, 402 + h, 288, 402 + h * 0.8, 290, 402);
    x.fillStyle = '#6E1F33'; x.fill(); x.save(); x.clip(); x.fillStyle = '#F2909C'; x.beginPath(); x.ellipse(320, 402 + h * 0.95, 21, h * 0.46, 0, 0, 7); x.fill();
    if (m > 0.4) { x.fillStyle = '#fff'; for (const s of [-1, 1]) { x.beginPath(); x.moveTo(320 + s * 12, 402); x.lineTo(320 + s * 16, 417); x.lineTo(320 + s * 21, 403); x.fill(); } } x.restore(); x.stroke();
  } else { x.beginPath(); x.moveTo(320, 397); if (p.trist) { x.bezierCurveTo(312, 404, 298, 408, 284, 416); x.moveTo(320, 397); x.bezierCurveTo(328, 404, 342, 408, 356, 416); } else { x.bezierCurveTo(314, 415, 288, 417, 276, 402); x.moveTo(320, 397); x.bezierCurveTo(326, 415, 352, 417, 364, 402); } x.stroke(); }
  if (p.tunge > 0) { x.fillStyle = '#F08C9A'; x.beginPath(); x.ellipse(320, 412 + p.tunge * 12, 13, 6 + p.tunge * 14, 0, 0, 7); x.fill(); x.strokeStyle = 'rgba(170,60,80,.6)'; x.lineWidth = 2; x.beginPath(); x.moveTo(320, 408); x.lineTo(320, 418 + p.tunge * 12); x.stroke(); }
  if (p.rufs > 0) { x.strokeStyle = n === 'theo' ? '#57515F' : '#C98F5F'; x.lineWidth = 4; for (let i = 0; i < 9 * p.rufs; i++) { const a = 230 + i * 23, b = 82 + Math.abs(i - 4) * 7; x.beginPath(); x.moveTo(a, b); x.quadraticCurveTo(a + (i % 2 ? 16 : -14), b - 16, a + (i % 3 ? 22 : -26), b - 34); x.stroke(); } }
  x.restore();
}
function hale(x, n, x0, y0, p, r = 1, vink = 0) {
  // lenke av pelsdotter fra halerota
  const u = UTSEENDE[n], N = 34; let a = vink, px = x0, py = y0; const pkt = [];
  for (let i = 0; i < N; i++) { const t = i / N; a += (p.krum + Math.sin(p.halefase - t * 4) * 0.075 * p.halekraft) * r; px += Math.cos(a) * 9.4; py += Math.sin(a) * 9.4; pkt.push([px, py, a, t]); }
  for (let i = N - 1; i >= 0; i--) { const [qx, qy, b, t] = pkt[i], s = (1.12 - t * 0.35) * (t > 0.88 ? 1 - (t - 0.88) * 2.6 : 1); x.save(); x.translate(qx, qy); x.rotate(b); x.scale(s, s); del(x, `${n}-${t > 0.82 ? u.tupp : u.hale[(i >> 1) % 3]}`, 110, 90, -50, -45); x.restore(); }
}
const BAND = { roed: ['#E0446A', '#A81F4B'], blaa: ['#4B7BEA', '#2A4CB0'], gul: ['#FFCB45', '#D28F0E'], lilla: ['#9A78EC', '#6240BE'], mint: ['#62D2B0', '#2D9C7D'], rosa: ['#FF9CC4', '#E05E94'] };
function band(x, b, y, bredde) {
  if (!b || !b.farge) return; const [c, d] = BAND[b.farge], w = bredde;
  const g = x.createLinearGradient(0, y - 12, 0, y + 34); g.addColorStop(0, c); g.addColorStop(1, d);
  const f = new Path2D(`M${-w} ${y - 14}C${-w * 0.5} ${y + 22} ${w * 0.5} ${y + 22} ${w} ${y - 14}L${w - 2} ${y + 14}C${w * 0.5} ${y + 48} ${-w * 0.5} ${y + 48} ${-w + 2} ${y + 14}Z`);
  x.save(); x.shadowColor = 'rgba(40,10,40,.4)'; x.shadowBlur = 10; x.shadowOffsetY = 5; x.fillStyle = g; x.fill(f); x.restore();
  x.strokeStyle = 'rgba(255,255,255,.65)'; x.lineWidth = 2; x.setLineDash([7, 6]); x.beginPath(); x.moveTo(-w + 3, y - 7); x.bezierCurveTo(-w * 0.5, y + 28, w * 0.5, y + 28, w - 3, y - 7); x.stroke(); x.setLineDash([]);
  x.save(); x.translate(0, y + 42);
  if (b.pynt === 'sloyfe') { for (const s of [-1, 1]) { x.save(); x.scale(s, 1); const q = x.createLinearGradient(0, -24, 60, 24); q.addColorStop(0, d); q.addColorStop(0.5, c); q.addColorStop(1, d); x.fillStyle = q; x.beginPath(); x.moveTo(0, -4); x.bezierCurveTo(24, -40, 66, -36, 64, -6); x.bezierCurveTo(68, 26, 26, 34, 0, 6); x.fill(); x.strokeStyle = 'rgba(60,0,40,.25)'; x.lineWidth = 3; x.beginPath(); x.moveTo(8, 0); x.quadraticCurveTo(30, -8, 48, -14); x.moveTo(8, 4); x.quadraticCurveTo(30, 6, 46, 14); x.stroke(); x.restore(); } x.fillStyle = c; x.beginPath(); x.roundRect(-13, -14, 26, 30, 10); x.fill(); x.strokeStyle = d; x.lineWidth = 2; x.stroke(); }
  else if (b.pynt === 'hjerte') { const q = x.createLinearGradient(-20, -10, 20, 34); q.addColorStop(0, '#FFF3C4'); q.addColorStop(0.5, '#F5C23C'); q.addColorStop(1, '#B9780A'); x.fillStyle = q; x.beginPath(); x.moveTo(0, 38); x.bezierCurveTo(-34, 14, -26, -14, -8, -8); x.quadraticCurveTo(-2, -6, 0, 0); x.quadraticCurveTo(2, -6, 8, -8); x.bezierCurveTo(26, -14, 34, 14, 0, 38); x.fill(); x.strokeStyle = '#8F5B06'; x.lineWidth = 2; x.stroke(); }
  else { const q = x.createRadialGradient(-7, 2, 2, 0, 10, 24); q.addColorStop(0, '#FFF9DC'); q.addColorStop(0.4, '#F9CB4C'); q.addColorStop(1, '#A86A08'); x.fillStyle = q; x.beginPath(); x.arc(0, 10, 20, 0, 7); x.fill(); x.strokeStyle = '#7F4F05'; x.lineWidth = 2.6; x.beginPath(); x.moveTo(-19, 12); x.quadraticCurveTo(0, 20, 19, 12); x.moveTo(0, 18); x.lineTo(0, 26); x.stroke(); x.fillStyle = '#7F4F05'; x.beginPath(); x.arc(0, 18, 3.6, 0, 7); x.fill(); }
  x.restore();
}
// hodet fra siden. (mx, my) er der munnen skal være.
function profil(x, n, p) {
  const u = UTSEENDE[n], s = 0.86; x.save(); x.translate(p.mx, p.my); x.rotate(p.vinkel); x.scale(s, s); x.translate(-424, -352);
  const or = (dx, dy, v, st) => { x.save(); x.translate(dx, dy); x.rotate(v); x.scale(st, st); del(x, n + '-ore', 220, 260, -110, -226); x.restore(); };
  or(262, 112, 0.2 + p.oreH, 0.72);
  // kjeve og munnhule bak overkjeven
  const k = p.kjeve; x.save(); x.translate(322, 346); x.rotate(k * 0.42);
  if (k > 0.04) { x.fillStyle = '#6E1F33'; x.beginPath(); x.moveTo(20, 10); x.lineTo(118, -12 - k * 14); x.lineTo(112, 14); x.lineTo(30, 24); x.fill(); x.fillStyle = '#F2909C'; x.beginPath(); x.ellipse(82, 9, 32, 8, -0.1, 0, 7); x.fill(); }
  del(x, n + '-kjeve', 170, 90, -44, -26); x.restore();
  if (p.lepj > 0.02) { // tunga krøller seg bakover som en liten øse
    const l = p.lepj; x.save(); x.translate(414, 354); x.rotate(-p.vinkel); const g = x.createLinearGradient(0, 0, 0, 60 * l); g.addColorStop(0, '#E8788A'); g.addColorStop(1, '#FFA9B4'); x.strokeStyle = g; x.lineCap = 'round'; x.lineWidth = 21; x.beginPath(); x.moveTo(0, -4); x.bezierCurveTo(7, 22 * l, 6, 46 * l, -8, 54 * l); x.stroke(); x.lineWidth = 14; x.beginPath(); x.moveTo(-7, 53 * l); x.quadraticCurveTo(-18, 56 * l, -22, 46 * l); x.stroke(); x.strokeStyle = 'rgba(170,50,80,.4)'; x.lineWidth = 2; x.beginPath(); x.moveTo(1, 0); x.quadraticCurveTo(7, 24 * l, -4, 48 * l); x.stroke(); x.restore();
  }
  if (p.bit) { x.save(); x.translate(424, 358 + k * 16); x.rotate(-0.2); const q = p.bit; if (q === 'laks') { x.fillStyle = '#F58A62'; x.beginPath(); x.ellipse(0, 0, 25, 11, 0.2, 0, 7); x.fill(); x.strokeStyle = '#FFE3D0'; x.lineWidth = 3; for (const i of [-10, 0, 10]) { x.beginPath(); x.moveTo(i, -8); x.lineTo(i + 4, 8); x.stroke(); } } else for (const [a, b, r] of [[-10, 0, 9], [7, 3, 10], [16, -5, 7]]) { x.fillStyle = { torr: '#B87840', vat: '#9A5540', kylling: '#EFCB98' }[q]; x.beginPath(); x.ellipse(a, b, r, r * 0.8, 0.4, 0, 7); x.fill(); x.fillStyle = 'rgba(255,240,215,.5)'; x.beginPath(); x.ellipse(a - 2, b - 3, r * 0.4, r * 0.22, 0, 0, 7); x.fill(); } x.restore(); }
  x.save(); x.translate(0, p.nese * -2.5); del(x, n + '-profil', 620, 500, 0, 0); x.restore();
  or(204, 132, -0.2 + p.oreV, 0.84); x.save(); x.translate(196, 146); x.scale(0.8, 0.36); del(x, n + '-nakke', 260, 240, -130, -120); x.restore();
  // øyet
  x.save(); x.translate(354, 238); x.rotate(-0.1); const o = p.apen;
  if (o < 0.12) { x.save(); x.scale(0.72, 0.9); del(x, n + '-lokk', 150, 130, -75, -65); x.restore(); x.strokeStyle = n === 'theo' ? '#8D8797' : u.strek; x.lineWidth = 6.5; x.lineCap = 'round'; x.beginPath(); if (p.glad) { x.moveTo(-30, 14); x.bezierCurveTo(-14, -16, 18, -16, 30, 10); } else { x.moveTo(-30, 2); x.bezierCurveTo(-14, 22, 16, 22, 30, 0); } x.stroke(); }
  else {
    if (o < 0.95) { x.save(); x.scale(0.72, 0.9); del(x, n + '-lokk', 150, 130, -75, -65); x.restore(); }
    const t = -42 * o + 24 * (1 - o), f = new Path2D(); f.moveTo(-36, 8); f.bezierCurveTo(-28, t * 0.9, -2, t * 1.2, 18, t * 0.95); f.bezierCurveTo(32, t * 0.7, 36, -10 * o, 34, 4); f.bezierCurveTo(28, 32, 6, 42, -12, 38); f.bezierCurveTo(-26, 32, -34, 20, -36, 8);
    x.save(); x.clip(f); const bx = 6 + p.sx * 5, by = p.sy * 9; x.drawImage(IRIS[n], bx - 48, by - 52, 92, 108); x.fillStyle = '#0A070C'; x.beginPath(); x.ellipse(bx + 2, by, 8 + 12 * p.pupill, 32, 0, 0, 7); x.fill();
    const g = x.createLinearGradient(0, t - 4, 0, t + 40); g.addColorStop(0, 'rgba(10,4,12,.7)'); g.addColorStop(1, 'rgba(10,4,12,0)'); x.fillStyle = g; x.fillRect(-50, t - 6, 100, 50); x.fillStyle = 'rgba(255,255,255,.95)'; x.beginPath(); x.ellipse(bx - 5, by - 15, 8.5, 11, -0.3, 0, 7); x.fill(); x.fillStyle = 'rgba(255,255,255,.55)'; x.beginPath(); x.arc(bx + 12, by + 14, 4.4, 0, 7); x.fill(); x.restore();
    x.strokeStyle = u.kant; x.lineWidth = 6; x.lineJoin = 'round'; x.stroke(f);
  }
  x.restore(); x.restore();
}
// pelskledd nakke mellom skuldrene og hodet
function hals(x, n, ax, ay, mx, my, v) {
  const c = Math.cos(v), si = Math.sin(v), dx = (190 - 424) * 0.86, dy = (268 - 352) * 0.86, bx = mx + dx * c - dy * si, by = my + dx * si + dy * c;
  for (let i = 0; i <= 4; i++) { const t = i / 4, r = 1.02 - t * 0.12; x.save(); x.translate(ax + (bx - ax) * t, ay + (by - ay) * t); x.scale(r, r); del(x, n + '-nakke', 260, 240, -130, -120); x.restore(); }
}
function skyggeUnder(x, b, h, a = 0.34) { x.save(); x.scale(1, h / b); const g = x.createRadialGradient(0, 0, b * 0.2, 0, 0, b); g.addColorStop(0, `rgba(48,18,50,${a})`); g.addColorStop(1, 'rgba(48,18,50,0)'); x.fillStyle = g; x.fillRect(-b, -b, 2 * b, 2 * b); x.restore(); }
const NOYTRAL = { form: 'sitt', hx: 0, hy: 0, hr: 0, hs: 1, apen: 1, glad: 0, pupill: 0.5, sx: 0, sy: 0, munn: 0, tunge: 0, trist: 0, vat: 0, rufs: 0, oreV: 0, oreH: 0, pust: 0, halefase: 0, halekraft: 1, krum: -0.06, gang: 0, hopp: 0, strekk: 0, pote: 0, band: null, benV: 0, benH: 0, mx: 440, my: -120, vinkel: 0.3, kjeve: 0, lepj: 0, bit: null, nese: 0, nikk: 1 };

// Tegner en katt med bakken i (0,0). Høyden er omtrent 860 enheter før KS.
function tegnKatt(x, n, q) {
  const p = { ...NOYTRAL, ...q };
  if (p.form === 'krull') {
    skyggeUnder(x, 340, 60, 0.3); const s = 1 + p.pust * 0.018; x.save(); x.scale(1, s); del(x, n + '-krull', 700, 380, -360, -350); x.restore();
    x.save(); x.translate(300, -52); hale(x, n, -10, 0, { ...p, krum: 0.012, halekraft: 0.3 }, 1, 2.98); x.restore();
    x.save(); x.translate(-190, -96 - p.pust * 3); x.scale(0.8, 0.8); x.save(); x.rotate(0.3); band(x, p.band, 6, 120); x.restore(); hode(x, n, { ...p, hr: p.hr - 0.14, hx: -6, hy: 26 }); x.restore();
    x.save(); x.translate(-60, -58); x.rotate(1.35); x.scale(0.62, 0.62); del(x, n + '-pote', 120, 190, -60, -20); x.restore(); return;
  }
  if (p.form === 'huk') {
    skyggeUnder(x, 350, 44, 0.36); hale(x, n, -272, -54, { ...p, krum: 0.035, halekraft: 0.8 }, 1, 3.05);
    const s = 1 + p.pust * 0.01; x.save(); x.scale(1, s); del(x, n + '-huk', 700, 430, -350, -402); x.restore();
    hals(x, n, 214, -206, p.mx, p.my, p.vinkel);
    x.save(); x.translate(p.mx - 236, p.my - 6 - (1 - p.nikk) * 14); x.rotate(-0.9 + p.vinkel * 0.4); x.scale(0.8, 0.8); band(x, p.band, 0, 88); x.restore();
    profil(x, n, p); return;
  }
  if (p.form === 'side') {
    skyggeUnder(x, 330, 46, 0.32 * (1 - p.hopp * 0.5)); const l = p.hopp * 230, g = p.gang, sv = (f) => Math.sin(g + f) * 0.42 * (1 - p.strekk);
    x.save(); x.translate(0, -l + Math.abs(Math.sin(g)) * -8); x.rotate(-p.strekk * 0.16);
    // beinet knekker i kneet: øvre og nedre del av samme tegning
    const b = (d, bx, v) => {
      const im = Bilder[`${n}-${d}`], q = im.height / 260, k = d === 'beinb' ? 142 : 128, fase = bx === -196 || bx === 168 ? 0 : Math.PI, kne = 0.65 * Math.max(0, Math.cos(g + fase)) * (1 - p.strekk);
      x.save(); x.translate(bx, -236); x.rotate(v); x.save(); x.translate(4, k - 26); x.rotate(kne); x.drawImage(im, 0, (k - 22) * q, im.width, (260 - k + 22) * q, -86, -22, 170, 260 - k + 22); x.restore(); x.drawImage(im, 0, 0, im.width, (k + 14) * q, -82, -26, 170, k + 14); x.restore();
    };
    hale(x, n, -232, -300, { ...p, krum: 0.05 + p.strekk * -0.02 }, 1, 3.5);
    b('beinb', -170, sv(3.14) + p.strekk * 0.85, 1); b('beinf', 168, sv(0) - p.strekk * 1.15, 1);
    x.drawImage(Bilder[n + '-side'], -320, -430 + p.pust * 2, 640, 340);
    b('beinb', -196, sv(0) + p.strekk * 0.7); b('beinf', 196, sv(3.14) - p.strekk * 1.3);
    const mx = 470 + Math.sin(g * 2) * 4, my = -330 + Math.sin(g * 2 + 0.8) * 7 - p.strekk * 24; hals(x, n, 214, -300, mx, my, 0.04); profil(x, n, { ...p, mx, my, vinkel: 0.04 - p.strekk * 0.1 });
    x.restore(); return;
  }
  skyggeUnder(x, 300, 52);
  hale(x, n, 165, -56, p, 1, 0.12);
  const s = 1 + p.pust * 0.012; x.save(); x.scale(1 / Math.sqrt(s), s); del(x, n + '-sitt', 560, 640, -280, -616); x.restore();
  for (const [d, b, lx] of [['h', p.benH, -25], ['v', p.benV, -125]]) { x.save(); x.translate(lx + 75, -326); x.scale(1, 1 - b * 0.0012); del(x, `${n}-fbein${d}`, 150, 340, -75, -b); x.restore(); }
  x.save(); x.translate(0, -462 * s + p.hy * 0.2); x.rotate(p.hr * 0.4); band(x, p.band, 0, 104); x.restore();
  hode(x, n, { ...p, hy: -556 * s + p.hy });
  for (const f of p.floker || []) { x.save(); x.translate(f.x, f.y + (f.y < -480 ? p.hy : 0)); x.rotate(f.r + Math.sin(f.rist * 30) * 0.16 * f.rist); const q = 0.35 + 0.65 * f.liv; x.scale(q, q); x.shadowColor = 'rgba(40,16,50,.28)'; x.shadowBlur = 6; x.shadowOffsetY = 2; del(x, n + '-floke', 132, 110, -66, -55); x.restore(); }
  if (p.pote > 0) { const v = p.poteS > 0 ? 1 : -1; x.save(); x.translate(v * 92, -300); x.rotate(v * (-1.7 - p.pote * 0.95)); x.scale(1, 1.1); del(x, n + '-pote', 120, 190, -60, -20); x.restore(); }
}
