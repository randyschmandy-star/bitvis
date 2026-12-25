// Gjør et bilde om til fargeleggingsstreker. Regner selv ut uskarpheten, fordi Safari ikke har filter på canvas.
function lagStreker(kilde, w, h) {
  const W = Math.min(1100, w), H = Math.round(W * h / w), N = W * H, c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d', { willReadFrequently: true }); g.imageSmoothingQuality = 'high'; g.drawImage(kilde, 0, 0, W, H);
  const d = g.getImageData(0, 0, W, H).data, lys = new Float32Array(N); for (let i = 0; i < N; i++) lys[i] = 0.3 * d[4 * i] + 0.59 * d[4 * i + 1] + 0.11 * d[4 * i + 2];
  const uskarp = (inn, s) => {
    let a = Float32Array.from(inn), b = new Float32Array(N); const r = Math.max(1, Math.round((Math.sqrt(4 * s * s + 1) - 1) / 2)), n = 2 * r + 1;
    for (let k = 0; k < 3; k++) {
      for (let y = 0; y < H; y++) { const o = y * W; let t = a[o] * r; for (let x = 0; x < r; x++) t += a[o + Math.min(x, W - 1)]; for (let x = 0; x < W; x++) { t += a[o + Math.min(x + r, W - 1)]; b[o + x] = t / n; t -= a[o + Math.max(x - r, 0)]; } }
      for (let x = 0; x < W; x++) { let t = b[x] * r; for (let y = 0; y < r; y++) t += b[x + Math.min(y, H - 1) * W]; for (let y = 0; y < H; y++) { t += b[x + Math.min(y + r, H - 1) * W]; a[x + y * W] = t / n; t -= b[x + Math.max(y - r, 0) * W]; } }
    } return a;
  };
  const f = W / 1500;
  // Retningen formene går i, så strekene kan jevnes ut på langs i stedet for å bli hakkete
  const jevn = uskarp(lys, 2.5 * f), E = new Float32Array(N), F = new Float32Array(N), G = new Float32Array(N);
  for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const i = y * W + x, gx = jevn[i + 1] - jevn[i - 1], gy = jevn[i + W] - jevn[i - W]; E[i] = gx * gx; F[i] = gx * gy; G[i] = gy * gy; }
  const e = uskarp(E, 7 * f), m = uskarp(F, 7 * f), n2 = uskarp(G, 7 * f), tx = new Float32Array(N), ty = new Float32Array(N);
  for (let i = 0; i < N; i++) { const v = 0.5 * Math.atan2(2 * m[i], e[i] - n2[i]) + Math.PI / 2; tx[i] = Math.cos(v); ty[i] = Math.sin(v); }
  const langs = (a, steg) => {
    const ut = new Float32Array(N);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = y * W + x; let s = a[i], n = 1;
      for (const r of [1, -1]) { let X = x, Y = y, dx = tx[i] * r, dy = ty[i] * r; for (let k = 0; k < steg; k++) { X += dx * 1.4; Y += dy * 1.4; const q = Math.round(Y) * W + Math.round(X); if (X < 0 || Y < 0 || X > W - 1 || Y > H - 1) break; s += a[q]; n++; const v = tx[q] * dx + ty[q] * dy < 0 ? -1 : 1; dx = tx[q] * v; dy = ty[q] * v; } }
      ut[i] = s / n;
    } return ut;
  };
  const forskjell = (a, b) => { const A = uskarp(lys, a * f), B = uskarp(lys, b * f); let s = 0; for (let i = 0; i < N; i++) { A[i] = B[i] - A[i]; s += A[i] * A[i]; } return [langs(A, 8), Math.max(1.2, Math.sqrt(s / N))]; };
  const [fin, sf] = forskjell(2.6, 5.5), [grov, sg] = forskjell(5, 11);
  // mengde fra 0 (få streker) til 1 (mange)
  return (mengde) => {
    const k = 1.35 - 1.2 * mengde, M = new Float32Array(N), t1 = sf * k, t2 = sg * k * 1.35; for (let i = 0; i < N; i++) M[i] = Math.max(0, Math.min(1, Math.max((fin[i] - t1) / (sf * 0.35), (grov[i] - t2) / (sg * 0.35))));
    const minst = (900 - 760 * mengde) * f * f * 1.1, sett = new Uint8Array(N), ko = new Int32Array(N);
    for (let i = 0; i < N; i++) { if (sett[i] || M[i] < 0.05) continue; let n = 0; ko[n++] = i; sett[i] = 1; for (let q = 0; q < n; q++) { const a = ko[q], X = a % W; for (let o = 0; o < 4; o++) { const b = o === 0 ? (X ? a - 1 : -1) : o === 1 ? (X < W - 1 ? a + 1 : -1) : o === 2 ? a - W : a + W; if (b >= 0 && b < N && !sett[b] && M[b] >= 0.05) { sett[b] = 1; ko[n++] = b; } } } if (n < minst) for (let q = 0; q < n; q++) M[ko[q]] = 0; }
    const ut = g.createImageData(W, H); for (let i = 0; i < N; i++) { ut.data[4 * i] = 30; ut.data[4 * i + 1] = 42; ut.data[4 * i + 2] = 90; ut.data[4 * i + 3] = 255 * M[i]; }
    g.clearRect(0, 0, W, H); g.putImageData(ut, 0, 0); const s = document.createElement('canvas'); s.width = w; s.height = h; const x = s.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(c, 0, 0, w, h); return s;
  };
}
