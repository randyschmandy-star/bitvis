// Arket: pensler, speil, fyll, stempler og angre. Alt tegnes i arkets egne punkter, uansett skjermstørrelse.
// Lagene nedenfra: arkfargen (CSS), tegningen (doc), streken som er i gang (live) og fargeleggingsstrekene.
const lagTavle = (() => {
const ny = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tilf = (s) => () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));

// Papirkorn: et fast mønster av hull, så fargestift og blyant ser ut som de tar på papiret
const KN = 256, korn = (() => {
  const r = tilf(11), a = Float32Array.from({ length: KN * KN }, r), b = new Float32Array(KN * KN), m = KN - 1;
  for (let y = 0; y < KN; y++) for (let x = 0; x < KN; x++) { let s = 0; for (const [dx, dy, v] of [[0, 0, 4], [1, 0, 2], [0, 1, 2], [-1, 0, 2], [0, -1, 2], [1, 1, 1], [-1, -1, 1]]) s += v * a[((y + dy) & m) * KN + ((x + dx) & m)]; b[y * KN + x] = s / 14; }
  const s = Float32Array.from(b).sort(); return { b, grense: (dekk) => s[Math.min(KN * KN - 1, Math.floor(dekk * KN * KN))] };
})();
const monstre = new Map();
function monster(farge, dekk) {
  const k = farge + dekk; if (monstre.has(k)) return monstre.get(k);
  const c = ny(KN, KN), g = c.getContext('2d'), d = g.createImageData(KN, KN), [R, G, B] = rgb(farge), t = korn.grense(dekk);
  for (let i = 0; i < KN * KN; i++) { const v = (korn.b[i] - 0.5) * 60; d.data[4 * i] = R + v; d.data[4 * i + 1] = G + v; d.data[4 * i + 2] = B + v; d.data[4 * i + 3] = Math.max(0, Math.min(255, (t - korn.b[i]) * 2600 + 128)); }
  g.putImageData(d, 0, 0); if (monstre.size > 40) monstre.clear(); monstre.set(k, c); return c;
}
const BREDDE = { blyant: [5, 9, 15], stift: [16, 28, 48], tusj: [9, 19, 36], pensel: [28, 52, 92], glitter: [12, 24, 46], visk: [24, 52, 104] };
const MAKS_STEG = 40, MAKS_PUNKTER = 30e6;

return function lagTavle(felt, { w, h, ark, speil = 0, linjer = true, tegning = null, strek = null, endret = () => {}, stempelEndret = () => {} }) {
  const el = document.createElement('div'); el.className = 'ark';
  const doc = ny(w, h), live = ny(w, h), foer = ny(w, h), g = doc.getContext('2d'), l = live.getContext('2d'), fg = foer.getContext('2d');
  doc.className = 'doc'; live.className = 'live'; live.setAttribute('role', 'img'); live.setAttribute('aria-label', 'Tegneark');
  if (tegning) g.drawImage(tegning, 0, 0, w, h);
  el.append(doc, live); if (strek) { strek.classList.add('strek'); el.append(strek); }
  const hjelp = document.createElement('div'); hjelp.className = 'hjelp'; el.append(hjelp);
  const boks = document.createElement('div'); boks.className = 'plassert'; boks.hidden = true;
  const handtak = document.createElement('div'); handtak.className = 'grep'; handtak.hidden = true;
  handtak.innerHTML = [['slett', 'Fjern stempel', 'M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13'], ['kopi', 'Lag en til', 'M8 8h12v12H8zM4 15V4h11'], ['snu', 'Snu og endre størrelse', 'M19 12a7 7 0 1 1-2-5M19 3v5h-5']].map(([k, t, d]) => `<button type="button" class="${k}" aria-label="${t}"><svg class="ik" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg></button>`).join('');
  el.append(boks, handtak); felt.append(el);

  const u = Math.max(w, h) / 2112, st = { verktoy: 'tusj', farge: '#F4476B', str: 1, stempel: null, stemplStr: 0.5, stro: false, fyll: false, speil, linjer, ark };
  let angre = [], gjenta = [], punkter = 0, strok = null, aktiv = null, sistPenn = -1e9, lukket = false, fyller = false;

  // ---- størrelse på skjermen
  let skala = 1;
  const passe = () => {
    const s = getComputedStyle(felt), B = felt.clientWidth - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight), H = felt.clientHeight - parseFloat(s.paddingTop) - parseFloat(s.paddingBottom);
    if (B < 20 || H < 20) return; const k = Math.min(B / w, H / h); el.style.width = Math.round(w * k) + 'px'; el.style.height = Math.round(h * k) + 'px'; skala = k; visBoks();
  };
  const ro = new ResizeObserver(passe); ro.observe(felt);

  // ---- speil
  const speilinger = () => {
    const n = st.speil; if (!n) return [[1, 0, 0, 1, 0, 0]];
    const k = n / 2, cx = w / 2, cy = h / 2, ut = [];
    for (let i = 0; i < k; i++) for (const s of [1, -1]) { const v = i * 2 * Math.PI / k, c = Math.cos(v), n2 = Math.sin(v), a = c * s, b = n2 * s; ut.push([a, b, -n2, c, cx - a * cx + n2 * cy, cy - b * cx - c * cy]); }
    return ut;
  };
  const flytt = (T, x, y) => [T[0] * x + T[2] * y + T[4], T[1] * x + T[3] * y + T[5]];
  function visLinjer() {
    el.style.background = st.ark; const n = st.speil, lys = rgb(st.ark).reduce((a, b) => a + b) > 380;
    hjelp.innerHTML = !n || !st.linjer ? '' : `<svg viewBox="${-w / 2} ${-h / 2} ${w} ${h}" aria-hidden="true">${Array.from({ length: n / 2 }, (_, i) => `<path d="M0 ${-w - h}V${w + h}" transform="rotate(${i * 360 / n})"/>`).join('')}</svg>`;
    hjelp.style.color = lys ? '#1653B3' : '#fff';
  }

  // ---- angre: hvert steg er utsnittet slik det så ut før
  const rute = (b) => { const x = Math.max(0, Math.floor(b[0])), y = Math.max(0, Math.floor(b[1])); return { x, y, w: Math.min(w, Math.ceil(b[2])) - x, h: Math.min(h, Math.ceil(b[3])) - y }; };
  const kast = (p) => { punkter -= p.w * p.h; p.c.width = p.c.height = 0; };
  function husk(b, kilde = doc) {
    const r = rute(b); if (r.w < 1 || r.h < 1) return false;
    r.c = ny(r.w, r.h); r.c.getContext('2d').drawImage(kilde, r.x, r.y, r.w, r.h, 0, 0, r.w, r.h);
    gjenta.forEach(kast); gjenta = []; angre.push(r); punkter += r.w * r.h;
    while (angre.length > 1 && (angre.length > MAKS_STEG || punkter > MAKS_PUNKTER)) kast(angre.shift());
    return true;
  }
  function bytt(fra, til) {
    const p = fra.pop(); if (!p) return; const c = ny(p.w, p.h); c.getContext('2d').drawImage(doc, p.x, p.y, p.w, p.h, 0, 0, p.w, p.h);
    g.clearRect(p.x, p.y, p.w, p.h); g.drawImage(p.c, p.x, p.y); p.c.width = 0; p.c = c; til.push(p); endret();
  }
  const tomLive = () => { l.setTransform(1, 0, 0, 1, 0, 0); l.clearRect(0, 0, w, h); live.style.opacity = 1; };

  // ---- pensler
  const boksNy = () => [1e9, 1e9, -1e9, -1e9];
  const boksMed = (b, x, y, r) => { if (x - r < b[0]) b[0] = x - r; if (y - r < b[1]) b[1] = y - r; if (x + r > b[2]) b[2] = x + r; if (y + r > b[3]) b[3] = y + r; };
  function nyttStrok(p, e) {
    const v = st.verktoy, b = BREDDE[v][st.str] * u * 1.15, r = tilf((Math.random() * 1e9) | 0), T = speilinger();
    strok = { id: e.pointerId, type: e.pointerType, v, b, T, r, sist: p, midt: p, rest: 0, boks: boksNy(), start: performance.now(), lengde: 0, penn: e.pointerType === 'pen' };
    if (v === 'pensel') {
      const n = T.length > 4 ? 12 : 26, R = b / 2;
      strok.har = Array.from({ length: n }, (_, i) => { const a = i * 2.39996, d = R * 0.8 * Math.sqrt((i + 0.3) / n), t = r(); return { x: Math.cos(a) * d, y: Math.sin(a) * d, b: R * (0.36 + 0.24 * r()) * (n < 20 ? 1.35 : 1), f: t < 0.42 ? bland(st.farge, '#ffffff', 0.05 + r() * 0.2) : t < 0.78 ? st.farge : bland(st.farge, '#0A1F4D', 0.04 + r() * 0.13) }; });
    }
    if (v === 'glitter') strok.f = [bland(st.farge, '#ffffff', 0.55), st.farge, bland(st.farge, '#ffffff', 0.25), bland(st.farge, '#0A1F4D', 0.18), '#FFFFFF', st.farge];
    if (v === 'visk') { fg.clearRect(0, 0, w, h); fg.drawImage(doc, 0, 0); }
    live.style.opacity = v === 'pensel' ? 0.94 : 1;
    bit(p, p, [p[0] + 0.01, p[1] + 0.01, p[2]]);
  }
  function kurve(c, a, k, b, dx = 0, dy = 0) { c.beginPath(); c.moveTo(a[0] + dx, a[1] + dy); c.quadraticCurveTo(k[0] + dx, k[1] + dy, b[0] + dx, b[1] + dy); c.stroke(); }
  function bit(a, k, b) {
    const s = strok, c = s.v === 'visk' ? g : l, tr = s.penn ? 0.45 + 0.85 * Math.min(1, b[2] * 1.3) : 1, bredde = s.v === 'blyant' || s.v === 'tusj' || s.v === 'stift' ? s.b * tr : s.b;
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    let glimt = null;
    if (s.v === 'glitter') {
      glimt = []; s.rest += len + (s.lengde ? 0 : 14 * u); const steg = 5.500 * u, R = s.b * 0.62;
      while (s.rest >= steg) { s.rest -= steg; const t = len ? 1 - s.rest / Math.max(len, s.rest + 0.01) : 0.5; for (let i = 0; i < 3; i++) { const v = s.r() * 6.283, d = R * Math.sqrt(s.r()) * (s.r() < 0.1 ? 1.6 : 1); glimt.push([a[0] + (b[0] - a[0]) * t + Math.cos(v) * d, a[1] + (b[1] - a[1]) * t + Math.sin(v) * d, (1.3 + s.r() * 2.700) * u * (0.8 + st.str * 0.25), s.f[(s.r() * s.f.length) | 0], s.r() < 0.12]); } }
    }
    c.save(); c.lineCap = c.lineJoin = 'round';
    if (s.v === 'visk') { c.globalCompositeOperation = 'destination-out'; c.strokeStyle = '#000'; }
    else if (s.v === 'stift' || s.v === 'blyant') c.strokeStyle = s.m ??= l.createPattern(monster(st.farge, s.v === 'stift' ? 0.7 : 0.86), 'repeat');
    else c.strokeStyle = st.farge;
    for (const T of s.T) {
      c.setTransform(...T);
      if (s.v === 'pensel') for (const q of s.har) { c.strokeStyle = q.f; c.lineWidth = q.b; kurve(c, a, k, b, q.x, q.y); }
      else if (glimt) for (const [x, y, r, f, stor] of glimt) {
        c.fillStyle = stor ? '#fff' : f; c.beginPath();
        if (stor) { const R = r * 3.2, i = r * 0.6; c.moveTo(x, y - R); c.lineTo(x + i, y - i); c.lineTo(x + R, y); c.lineTo(x + i, y + i); c.lineTo(x, y + R); c.lineTo(x - i, y + i); c.lineTo(x - R, y); c.lineTo(x - i, y - i); } else c.arc(x, y, r, 0, 6.284);
        c.fill();
      } else { c.lineWidth = bredde; kurve(c, a, k, b); }
      for (const p of [a, k, b]) { const q = flytt(T, p[0], p[1]); boksMed(s.boks, q[0], q[1], s.b * 1.3 + 14 * u); }
    }
    c.restore(); s.lengde += len;
  }
  function videre(p) {
    const s = strok, q = [s.sist[0] + (p[0] - s.sist[0]) * 0.62, s.sist[1] + (p[1] - s.sist[1]) * 0.62, p[2]];
    if (Math.hypot(q[0] - s.sist[0], q[1] - s.sist[1]) < 1.2 * u) return;
    const m = [(s.sist[0] + q[0]) / 2, (s.sist[1] + q[1]) / 2, (s.sist[2] + q[2]) / 2];
    bit(s.midt, s.sist, m); s.midt = m; s.sist = q;
  }
  function ferdigStrok(p) {
    const s = strok; if (!s) return; if (s.v !== 'stro') { if (p) videre(p); bit(s.midt, s.sist, s.sist); if (p && Math.hypot(p[0] - s.sist[0], p[1] - s.sist[1]) > u) bit(s.sist, s.sist, [p[0], p[1], s.sist[2]]); }
    if (s.v === 'visk') husk(s.boks, foer);
    else if (husk(s.boks)) { const r = angre[angre.length - 1]; g.save(); g.globalAlpha = +live.style.opacity || 1; g.drawImage(live, r.x, r.y, r.w, r.h, r.x, r.y, r.w, r.h); g.restore(); }
    strok = null; tomLive(); endret();
  }
  function avbrytStrok() { if (!strok) return; if (strok.v === 'visk') { g.clearRect(0, 0, w, h); g.drawImage(foer, 0, 0); } strok = null; tomLive(); }

  // ---- fyll
  function fyll(p) {
    if (fyller) return; fyller = true;
    const W = Math.ceil(w / 2), H = Math.ceil(h / 2), N = W * H, c = ny(W, H), k = c.getContext('2d', { willReadFrequently: true });
    k.drawImage(doc, 0, 0, W, H); const d = k.getImageData(0, 0, W, H).data; let ld = null;
    if (strek) { k.clearRect(0, 0, W, H); k.drawImage(strek, 0, 0, W, H); ld = k.getImageData(0, 0, W, H).data; }
    const linje = new Uint8Array(N); if (ld) for (let i = 0; i < N; i++) linje[i] = ld[4 * i + 3] > 70 ? 1 : 0;
    const ut = k.createImageData(W, H), [R, G, B] = rgb(st.farge); let over = false, noe = false;
    // Hindringene gjøres litt tykkere, så små hull i strekene ikke lekker
    const tykk = (a, r) => { const t = new Uint8Array(N), o = new Uint8Array(N); for (let y = 0; y < H; y++) { let n = -99; for (let x = 0; x < W + r; x++) { if (x < W && a[y * W + x]) n = x; if (x - r >= 0 && x - n <= 2 * r) t[y * W + x - r] = 1; } }
      for (let x = 0; x < W; x++) { let n = -99; for (let y = 0; y < H + r; y++) { if (y < H && t[y * W + x]) n = y; if (y - r >= 0 && y - n <= 2 * r) o[(y - r) * W + x] = 1; } } return o; };
    for (const T of speilinger()) {
      let [x, y] = flytt(T, p[0], p[1]); x = Math.round(x / 2); y = Math.round(y / 2); if (x < 0 || y < 0 || x >= W || y >= H) continue;
      let s = y * W + x;
      if (linje[s]) { let best = 1e9; for (let dy = -9; dy <= 9; dy++) for (let dx = -9; dx <= 9; dx++) { const X = x + dx, Y = y + dy, q = Y * W + X; if (X >= 0 && Y >= 0 && X < W && Y < H && !linje[q] && dx * dx + dy * dy < best) { best = dx * dx + dy * dy; s = q; } } if (linje[s]) continue; }
      if (ut.data[4 * s + 3]) continue;
      const a0 = d[4 * s + 3], tom = a0 < 70, r0 = d[4 * s], g0 = d[4 * s + 1], b0 = d[4 * s + 2]; over ||= !tom;
      const stopp = new Uint8Array(N);
      for (let i = 0; i < N; i++) { const a = d[4 * i + 3]; stopp[i] = linje[i] || (tom ? a >= 70 : a < 70 || Math.abs(d[4 * i] - r0) + Math.abs(d[4 * i + 1] - g0) + Math.abs(d[4 * i + 2] - b0) > 120) ? 1 : 0; }
      let r = 4, m = tykk(stopp, r); if (m[s]) { r = 0; m = stopp; }
      const mrk = new Uint8Array(N), ko = new Int32Array(N); let n = 0, i = 0; ko[n++] = s; mrk[s] = 1;
      const spre = (til, sperre) => { for (; i < til; i++) { const q = ko[i], X = q % W; for (const [o, ok] of [[-1, X > 0], [1, X < W - 1], [-W, q >= W], [W, q < N - W]]) if (ok && !mrk[q + o] && !(sperre && sperre[q + o])) { mrk[q + o] = 1; ko[n++] = q + o; } } };
      while (i < n) spre(n, m);
      if (r) for (let t = 0, fra = 0; t <= r + 1; t++) { i = fra; fra = n; spre(n, stopp); if (n === fra) break; }
      i = 0; spre(n, null); // én rute inn under kanten, så det ikke blir en lys stripe
      for (let q = 0; q < n; q++) { const o = 4 * ko[q]; ut.data[o] = R; ut.data[o + 1] = G; ut.data[o + 2] = B; ut.data[o + 3] = 255; } noe = true;
    }
    if (noe) { k.clearRect(0, 0, W, H); k.putImageData(ut, 0, 0); husk([0, 0, w, h]); g.save(); g.globalCompositeOperation = over ? 'source-over' : 'destination-over'; g.imageSmoothingQuality = 'high'; g.drawImage(c, 0, 0, w, h); g.restore(); endret(); }
    c.width = 0; fyller = false;
  }

  // ---- stempler
  const stdStr = () => (90 + 420 * st.stemplStr) * u;
  function malStempel(c, bilde, s, T) { for (const t of T) { c.setTransform(...t); c.translate(s.x, s.y); c.rotate(s.v); c.drawImage(bilde, -s.s / 2, -s.s / 2, s.s, s.s); } c.setTransform(1, 0, 0, 1, 0, 0); }
  function visBoks() {
    boks.hidden = handtak.hidden = !aktiv; if (!aktiv) return; const s = Math.max(56, aktiv.s * skala + 14);
    boks.style.cssText = `width:${s}px;height:${s}px;transform:translate(${aktiv.x * skala - s / 2}px,${aktiv.y * skala - s / 2}px) rotate(${aktiv.v}rad)`;
    // Knappene følger hjørnene, men holder seg synlige når stempelet er større enn arket
    const f = felt.getBoundingClientRect(), r = el.getBoundingClientRect(), c = Math.cos(aktiv.v) * s / 2, n = Math.sin(aktiv.v) * s / 2, m = 25;
    [[-1, -1], [1, -1], [1, 1]].forEach(([i, j], k) => { const x = aktiv.x * skala + i * c - j * n, y = aktiv.y * skala + i * n + j * c; handtak.children[k].style.transform = `translate(${Math.max(f.left - r.left + m, Math.min(f.right - r.left - m, x)) - 23}px,${Math.max(f.top - r.top + m, Math.min(f.bottom - r.top - m, y)) - 23}px)`; });
  }
  let tegnPlan = 0;
  const visAktiv = () => { visBoks(); if (tegnPlan) return; tegnPlan = requestAnimationFrame(() => { tegnPlan = 0; if (!aktiv) return; tomLive(); malStempel(l, aktiv.bilde, aktiv, speilinger()); }); };
  function fest() {
    if (!aktiv) return; cancelAnimationFrame(tegnPlan); tegnPlan = 0; const a = aktiv, T = speilinger(), b = boksNy();
    for (const t of T) { const q = flytt(t, a.x, a.y); boksMed(b, q[0], q[1], a.s * 0.72); }
    if (husk(b)) malStempel(g, a.bilde, a, T); aktiv = null; visBoks(); tomLive(); endret();
  }
  function fjern() { if (!aktiv) return; cancelAnimationFrame(tegnPlan); tegnPlan = 0; aktiv = null; visBoks(); tomLive(); endret(); }
  function plasser(n, bilde, x, y, s = stdStr(), v = 0) { fest(); aktiv = { n, bilde, x, y, s, v }; visAktiv(); stempelEndret(n); endret(); }
  const stroStart = (p, e, bilde) => { fest(); strok = { id: e.pointerId, type: e.pointerType, v: 'stro', bilde, T: speilinger(), sist: null, boks: boksNy(), start: performance.now(), lengde: 0 }; stroMer(p); stempelEndret(st.stempel); };
  function stroMer(p) {
    const s = strok, S = stdStr() * 0.7; if (s.sist && Math.hypot(p[0] - s.sist[0], p[1] - s.sist[1]) < S * 0.85) return; if (s.sist) s.lengde += S; s.sist = p;
    const m = { x: p[0] + (Math.random() - 0.5) * S * 0.7, y: p[1] + (Math.random() - 0.5) * S * 0.7, s: S * (0.55 + Math.random() * 0.6), v: (Math.random() - 0.5) * 1.1 };
    malStempel(l, s.bilde, m, s.T); for (const t of s.T) { const q = flytt(t, m.x, m.y); boksMed(s.boks, q[0], q[1], m.s * 0.72); }
  }

  // ---- fingre, mus og Apple Pencil
  const punkt = (e) => { const r = live.getBoundingClientRect(); return [(e.clientX - r.left) * w / r.width, (e.clientY - r.top) * h / r.height, e.pressure || 0.5]; };
  const fingre = new Map(), nede = new Set(); let grep = null;
  const nullstill = () => { const f = [...fingre.values()]; grep = f.length ? { f: f.map((q) => [...q]), a: { ...aktiv } } : null; };
  function flyttStempel() {
    const f = [...fingre.values()]; if (!grep || !aktiv) return; const a = grep.a, o = grep.f;
    if (f.length > 1 && o.length > 1) {
      const d0 = [o[1][0] - o[0][0], o[1][1] - o[0][1]], d1 = [f[1][0] - f[0][0], f[1][1] - f[0][1]];
      aktiv.s = Math.max(50 * u, Math.min(1400 * u, a.s * Math.hypot(...d1) / Math.max(20, Math.hypot(...d0)))); aktiv.v = a.v + Math.atan2(d1[1], d1[0]) - Math.atan2(d0[1], d0[0]);
      aktiv.x = a.x + (f[0][0] + f[1][0] - o[0][0] - o[1][0]) / 2; aktiv.y = a.y + (f[0][1] + f[1][1] - o[0][1] - o[1][1]) / 2;
    } else { aktiv.x = a.x + f[0][0] - o[0][0]; aktiv.y = a.y + f[0][1] - o[0][1]; }
    aktiv.x = Math.max(0, Math.min(w, aktiv.x)); aktiv.y = Math.max(0, Math.min(h, aktiv.y)); visAktiv();
  }
  const taStempel = (e, mal) => { fingre.set(e.pointerId, punkt(e)); try { mal.setPointerCapture(e.pointerId); } catch {} nullstill(); };
  async function ned(e) {
    if (e.button > 0 || lukket) return; e.preventDefault(); nede.add(e.pointerId);
    if (e.pointerType === 'pen') sistPenn = performance.now();
    // Håndflaten: når blyanten nettopp er brukt, tegner ikke fingrene
    else if (e.pointerType === 'touch' && !st.stempel && performance.now() - sistPenn < 2500) return;
    if (strok) { if (e.pointerType === 'pen' && strok.type === 'touch') avbrytStrok(); else return; }
    const p = punkt(e);
    if (st.stempel) {
      if (st.stro) { const n = st.stempel, b = await STEMPLER.last(n).catch(() => null); if (b && !strok && !lukket && nede.has(e.pointerId)) stroStart(p, e, b); return; }
      if (aktiv && fingre.size) { taStempel(e, live); return; }
      taStempel(e, live); const n = st.stempel, b = await STEMPLER.last(n).catch(() => null); if (!b || lukket) return;
      plasser(n, b, p[0], p[1]); nullstill(); if (grep) grep.f = grep.f.map((q, i) => i ? q : [p[0], p[1], 0]); return;
    }
    try { live.setPointerCapture(e.pointerId); } catch {}
    if (st.fyll) return fyll(p);
    nyttStrok(p, e);
  }
  function beveg(e) {
    if (e.pointerType === 'pen') sistPenn = performance.now();
    if (fingre.has(e.pointerId)) { fingre.set(e.pointerId, punkt(e)); flyttStempel(); return; }
    if (!strok || strok.id !== e.pointerId) return; e.preventDefault();
    const alle = e.getCoalescedEvents?.() ?? []; for (const q of alle.length ? alle : [e]) strok.v === 'stro' ? stroMer(punkt(q)) : videre(punkt(q));
  }
  function opp(e) {
    nede.delete(e.pointerId);
    if (fingre.delete(e.pointerId)) { nullstill(); if (aktiv) endret(); return; }
    if (!strok || strok.id !== e.pointerId) return;
    // iPadOS avbryter når systemet tar over bevegelsen. Lange strøk beholdes.
    if (e.type === 'pointercancel' && strok.lengde < 30 * u) return avbrytStrok();
    ferdigStrok(e.type === 'pointerup' && strok.v !== 'stro' ? punkt(e) : null);
  }
  live.addEventListener('pointerdown', ned); live.addEventListener('pointermove', beveg);
  for (const t of ['pointerup', 'pointercancel']) live.addEventListener(t, opp);
  boks.addEventListener('pointerdown', (e) => { e.preventDefault(); taStempel(e, boks); });
  boks.addEventListener('pointermove', beveg); for (const t of ['pointerup', 'pointercancel']) boks.addEventListener(t, opp);
  handtak.querySelector('.slett').onclick = fjern;
  handtak.querySelector('.kopi').onclick = () => { const a = aktiv, d = a.s * 0.45; plasser(a.n, a.bilde, a.x + d > w ? a.x - d : a.x + d, a.y + d * 0.4 > h ? a.y - d * 0.4 : a.y + d * 0.4, a.s, a.v); };
  const snu = handtak.querySelector('.snu'); let vri = null;
  snu.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); snu.setPointerCapture(e.pointerId); const p = punkt(e); vri = { l: Math.hypot(p[0] - aktiv.x, p[1] - aktiv.y), v: Math.atan2(p[1] - aktiv.y, p[0] - aktiv.x), s: aktiv.s, r: aktiv.v }; });
  snu.addEventListener('pointermove', (e) => { if (!vri || !aktiv) return; const p = punkt(e); aktiv.s = Math.max(50 * u, Math.min(1400 * u, vri.s * Math.hypot(p[0] - aktiv.x, p[1] - aktiv.y) / Math.max(1, vri.l))); aktiv.v = vri.r + Math.atan2(p[1] - aktiv.y, p[0] - aktiv.x) - vri.v; visAktiv(); });
  for (const t of ['pointerup', 'pointercancel']) snu.addEventListener(t, () => { vri = null; });
  // Safari: hindrer lupe, dobbelttrykk-zoom og rulling på arket
  for (const t of ['touchstart', 'touchmove']) el.addEventListener(t, (e) => { if (!e.target.closest('button') || t === 'touchmove') e.preventDefault(); }, { passive: false });
  el.addEventListener('contextmenu', (e) => e.preventDefault());
  visLinjer(); passe();

  return {
    st, el, w, h,
    velg(o) { const bytter = ('stempel' in o && !o.stempel) || o.stro; if (bytter || 'speil' in o) fest(); Object.assign(st, o); visLinjer(); if (aktiv && 'stemplStr' in o) { aktiv.s = stdStr(); visAktiv(); } },
    angre() { if (strok) return; if (aktiv) return fjern(); bytt(angre, gjenta); }, gjenta() { if (!strok) { fest(); bytt(gjenta, angre); } },
    kanAngre: () => !!aktiv || angre.length > 0, kanGjenta: () => gjenta.length > 0, fest,
    // Hele tegningen i ett bilde. Et stempel som ikke er festet ennå, blir med.
    sammen(maks = Math.max(w, h)) {
      const k = Math.min(1, maks / Math.max(w, h)), c = ny(Math.round(w * k), Math.round(h * k)), x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.fillStyle = st.ark; x.fillRect(0, 0, c.width, c.height);
      x.drawImage(doc, 0, 0, c.width, c.height); if (aktiv) x.drawImage(live, 0, 0, c.width, c.height); if (strek) x.drawImage(strek, 0, 0, c.width, c.height); return c;
    },
    lag() { const c = ny(w, h), x = c.getContext('2d'); x.drawImage(doc, 0, 0); if (aktiv) malStempel(x, aktiv.bilde, aktiv, speilinger()); return c; },
    lukk() { lukket = true; ro.disconnect(); cancelAnimationFrame(tegnPlan); [...angre, ...gjenta].forEach(kast); for (const c of [doc, live, foer]) c.width = c.height = 0; el.remove(); },
  };
};
})();
