// Kattene som dukker: delene fra img/ settes sammen og beveges her.
const DELER = ['hode', 'ore', 'lokk', 'sitt', 'side', 'beinf', 'beinb', 'krull', 'h1', 'h2', 'h3', 'pote'];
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
  for (const s of [-1, 1]) { x.save(); x.translate(320 + s * 128, 150); x.scale(-s * 0.92, 0.92); x.rotate(-0.1 + (s < 0 ? p.oreV : p.oreH)); del(x, n + '-ore', 220, 260, -118, -196); x.restore(); }
  del(x, n + '-hode', 640, 560, 0, 0);
  oye(x, n, 222, -1, p); oye(x, n, 418, 1, p);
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
function skyggeUnder(x, b, h, a = 0.34) { x.save(); x.scale(1, h / b); const g = x.createRadialGradient(0, 0, b * 0.2, 0, 0, b); g.addColorStop(0, `rgba(48,18,50,${a})`); g.addColorStop(1, 'rgba(48,18,50,0)'); x.fillStyle = g; x.fillRect(-b, -b, 2 * b, 2 * b); x.restore(); }
const NOYTRAL = { form: 'sitt', hx: 0, hy: 0, hr: 0, hs: 1, apen: 1, glad: 0, pupill: 0.5, sx: 0, sy: 0, munn: 0, tunge: 0, trist: 0, vat: 0, rufs: 0, oreV: 0, oreH: 0, pust: 0, halefase: 0, halekraft: 1, krum: -0.06, gang: 0, hopp: 0, strekk: 0, pote: 0, band: null };

// Tegner en katt med bakken i (0,0). Høyden er omtrent 860 enheter før KS.
function tegnKatt(x, n, q) {
  const p = { ...NOYTRAL, ...q };
  if (p.form === 'krull') {
    skyggeUnder(x, 340, 60, 0.3); const s = 1 + p.pust * 0.018; x.save(); x.scale(1, s); del(x, n + '-krull', 700, 380, -360, -350); x.restore();
    x.save(); x.translate(300, -52); hale(x, n, -10, 0, { ...p, krum: 0.012, halekraft: 0.3 }, 1, 2.98); x.restore();
    x.save(); x.translate(-190, -96 - p.pust * 3); x.scale(0.8, 0.8); x.save(); x.rotate(0.3); band(x, p.band, 6, 120); x.restore(); hode(x, n, { ...p, hr: p.hr - 0.14, hx: -6, hy: 26 }); x.restore();
    x.save(); x.translate(-60, -58); x.rotate(1.35); x.scale(0.62, 0.62); del(x, n + '-pote', 120, 190, -60, -20); x.restore(); return;
  }
  if (p.form === 'side') {
    skyggeUnder(x, 330, 46, 0.32 * (1 - p.hopp * 0.5)); const l = p.hopp * 230, g = p.gang, sv = (f) => Math.sin(g + f) * 0.42 * (1 - p.strekk);
    x.save(); x.translate(0, -l + Math.abs(Math.sin(g)) * -8); x.rotate(-p.strekk * 0.16);
    const b = (d, bx, v, mork) => { x.save(); x.translate(bx, -236); x.rotate(v); if (mork) x.globalAlpha = 1; x.drawImage(Bilder[`${n}-${d}`], -82, -26, 170, 260); x.restore(); };
    hale(x, n, -232, -300, { ...p, krum: 0.05 + p.strekk * -0.02 }, 1, 3.5);
    b('beinb', -170, sv(3.14) + p.strekk * 0.85, 1); b('beinf', 168, sv(0) - p.strekk * 1.15, 1);
    x.drawImage(Bilder[n + '-side'], -320, -430 + p.pust * 2, 640, 340);
    b('beinb', -196, sv(0) + p.strekk * 0.7); b('beinf', 196, sv(3.14) - p.strekk * 1.3);
    x.save(); x.translate(236, -330); x.scale(0.84, 0.84); x.save(); x.translate(-20, 20); x.rotate(-0.35); band(x, p.band, 0, 110); x.restore(); hode(x, n, { ...p, hx: 30, hy: -4 + Math.sin(g * 2) * 3 }); x.restore();
    x.restore(); return;
  }
  skyggeUnder(x, 300, 52);
  hale(x, n, 165, -56, p, 1, 0.12);
  const s = 1 + p.pust * 0.012; x.save(); x.scale(1 / Math.sqrt(s), s); del(x, n + '-sitt', 560, 640, -280, -616); x.restore();
  x.save(); x.translate(0, -462 * s + p.hy * 0.2); x.rotate(p.hr * 0.4); band(x, p.band, 0, 104); x.restore();
  hode(x, n, { ...p, hy: -556 * s + p.hy });
  if (p.pote > 0) { const v = p.poteS > 0 ? 1 : -1; x.save(); x.translate(v * 92, -300); x.rotate(v * (-1.7 - p.pote * 0.95)); x.scale(1, 1.1); del(x, n + '-pote', 120, 190, -60, -20); x.restore(); }
}
