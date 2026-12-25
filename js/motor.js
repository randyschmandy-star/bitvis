// Spillmotoren: tegner brettet og bitene på canvas og styrer dra, slipp, zoom og bitskuff.
// Verdenskoordinater er bildepunkter i det ferdige bildet. Plass og skuff måles fra tomme HTML-felter.
const rolig = matchMedia('(prefers-reduced-motion: reduce)');

const BRIKKER = {
  papp() {},
  tre(g, x, y, w, h) {
    g.globalCompositeOperation = 'multiply'; g.fillStyle = '#F0CE9F'; g.fillRect(x, y, w, h);
    g.strokeStyle = 'rgba(110,62,22,0.32)'; g.lineWidth = 2;
    for (let k = Math.floor((y - 60) / 11) * 11; k < y + h + 60; k += 11) {
      g.beginPath(); g.moveTo(x, k + Math.sin(k + x / 90) * 5);
      g.bezierCurveTo(x + w / 3, k + 7 * Math.sin(k), x + w * 0.66, k - 6 * Math.cos(k * 1.7), x + w, k + Math.sin(k + (x + w) / 90) * 5); g.stroke();
    }
  },
  glass(g, x, y, w, h) {
    const l = g.createLinearGradient(x, y, x + w, y + h);
    l.addColorStop(0, 'rgba(255,255,255,0.5)'); l.addColorStop(0.42, 'rgba(255,255,255,0.12)');
    l.addColorStop(0.43, 'rgba(255,255,255,0)'); l.addColorStop(0.7, 'rgba(255,255,255,0)'); l.addColorStop(1, 'rgba(180,235,255,0.35)');
    g.fillStyle = l; g.fillRect(x, y, w, h);
  },
};

function malBit(g, kutt, bilde, i, brikke = 'papp') {
  const sti = kutt.stier?.[i] ?? new Path2D(kutt.sti(i)), m = kutt.midt(i), bw = kutt.w * 1.8, bh = kutt.h * 1.8;
  const x = Math.max(0, m.x - bw / 2), y = Math.max(0, m.y - bh / 2), w = Math.min(kutt.W, m.x + bw / 2) - x, h = Math.min(kutt.H, m.y + bh / 2) - y;
  const k = Math.max(1.2, Math.min(1.9, kutt.w / 70));
  g.save(); g.clip(sti); g.drawImage(bilde, x, y, w, h, x, y, w, h);
  g.save(); BRIKKER[brikke](g, x, y, w, h); g.restore();
  g.lineWidth = k * 1.6;
  g.save(); g.translate(k * 0.7, k * 0.7); g.strokeStyle = 'rgba(255,255,255,0.45)'; g.stroke(sti); g.restore();
  g.save(); g.translate(-k * 0.7, -k * 0.7); g.strokeStyle = 'rgba(4,14,45,0.5)'; g.stroke(sti); g.restore();
  g.restore();
}

class Motor {
  constructor(canvas, felt, skuff, { bilde, spill, utseende, hendelser }) {
    Object.assign(this, { canvas, felt, skuff, bilde, spill, utseende, h: hendelser });
    this.g = canvas.getContext('2d'); this.fast = document.createElement('canvas'); this.fg = this.fast.getContext('2d');
    const n = NIVAA[spill.nivaa], hoy = bilde.height > bilde.width;
    this.k = lagKutt(hoy ? n.r : n.c, hoy ? n.c : n.r, bilde.width, bilde.height, spill.seed, spill.form);
    this.k.stier = Array.from({ length: this.k.antall }, (_, i) => new Path2D(this.k.sti(i)));
    this.zoom = 1; this.pan = { x: 0, y: 0 }; this.rull = 0; this.kunKant = false; this.vis = false; this.pause = false;
    this.pek = new Map(); this.drar = null; this.anim = []; this.tips = null; this.maa = true;
    this.byggLag(); this.byggSprites();
    this.av = new AbortController();
    const o = { signal: this.av.signal };
    canvas.addEventListener('pointerdown', (e) => this.ned(e), o);
    canvas.addEventListener('pointermove', (e) => this.flytt(e), o);
    canvas.addEventListener('pointerup', (e) => this.opp(e), o);
    canvas.addEventListener('pointercancel', (e) => this.opp(e, true), o);
    // Hindrer lupe, tekstmarkering og Scribble på iPad
    for (const t of ['touchstart', 'touchmove', 'contextmenu']) canvas.addEventListener(t, (e) => { if (e.cancelable) e.preventDefault(); }, { ...o, passive: false });
    canvas.addEventListener('wheel', (e) => this.hjul(e), { ...o, passive: false });
    this.obs = new ResizeObserver(() => this.maal()); this.obs.observe(canvas.parentElement); this.obs.observe(felt); this.obs.observe(skuff);
    this.maal();
    this.sist = performance.now(); this.sek = -1;
    this.loop = this.loop.bind(this); this.raf = requestAnimationFrame(this.loop);
  }
  stopp() { cancelAnimationFrame(this.raf); this.av.abort(); this.obs.disconnect(); this.stoppet = true; }

  static nytt({ id, bilde, nivaa, utsnitt, navn, form }) {
    const antall = NIVAA[nivaa].antall, skuff = Array.from({ length: antall }, (_, i) => i);
    for (let i = antall - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [skuff[i], skuff[j]] = [skuff[j], skuff[i]]; }
    return { id, bilde, nivaa, utsnitt, navn, form, seed: Math.floor(Math.random() * 1e9), lagt: [], skuff, lose: [], hint: 0, tid: 0, ferdig: false, endret: Date.now() };
  }

  byggLag() {
    this.lag = document.createElement('canvas'); this.lag.width = this.k.W; this.lag.height = this.k.H;
    this.lg = this.lag.getContext('2d');
    for (const i of this.spill.lagt) malBit(this.lg, this.k, this.bilde, i, this.utseende.brikke);
  }
  byggSprites() {
    this.kant = Math.ceil(Math.max(this.k.w, this.k.h) * 0.36) + 16;
    this.sprites = [];
    const ferdige = new Set(this.spill.lagt);
    for (let i = 0; i < this.k.antall; i++) if (!ferdige.has(i)) this.sprites[i] = this.sprite(i);
  }
  sprite(i) {
    const c = document.createElement('canvas'), { w, h, cols } = this.k, col = i % cols, rad = Math.floor(i / cols);
    c.width = Math.ceil(w + 2 * this.kant); c.height = Math.ceil(h + 2 * this.kant);
    const g = c.getContext('2d'); g.translate(this.kant - col * w, this.kant - rad * h);
    g.save(); g.shadowColor = 'rgba(2,8,30,0.65)'; g.shadowBlur = 12; g.shadowOffsetY = 6; g.fillStyle = '#0A2358'; g.fill(this.k.stier[i]); g.restore();
    malBit(g, this.k, this.bilde, i, this.utseende.brikke);
    return c;
  }

  // ---- mål og koordinater
  maal() {
    const r = this.canvas.parentElement.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1);
    if (!r.width) return;
    const rel = (el) => { const q = el.getBoundingClientRect(); return { x: q.left - r.left, y: q.top - r.top, w: q.width, h: q.height }; };
    if (this.b !== r.width || this.hh !== r.height || this.dpr !== dpr) {
      this.b = r.width; this.hh = r.height; this.dpr = dpr;
      for (const c of [this.canvas, this.fast]) { c.width = Math.round(r.width * dpr); c.height = Math.round(r.height * dpr); }
    }
    this.F = rel(this.felt); this.S = rel(this.skuff);
    this.fit = Math.min((this.F.w - 20) / this.k.W, (this.F.h - 20) / this.k.H);
    this.skuffRader = this.S.h > 170 ? 2 : 1;
    this.rute = this.S.h / this.skuffRader;
    this.skala = this.rute * 0.6 / Math.max(this.k.w, this.k.h);
    for (const l of this.spill.lose) this.hold(l);
    this.klemPan(); this.klemRull(); this.maa = true;
  }
  get s() { return this.fit * this.zoom; }
  get ox() { return this.F.x + this.F.w / 2 + this.pan.x - this.k.W * this.s / 2; }
  get oy() { return this.F.y + this.F.h / 2 + this.pan.y - this.k.H * this.s / 2; }
  skjerm(x, y) { return { x: this.ox + x * this.s, y: this.oy + y * this.s }; }
  verden(x, y) { return { x: (x - this.ox) / this.s, y: (y - this.oy) / this.s }; }
  hold(l) { // løse biter skal alltid ligge synlig når man er zoomet ut
    const bx = Math.max(0, (this.F.w / this.fit - this.k.W) / 2 - this.k.w * 0.55), by = Math.max(0, (this.F.h / this.fit - this.k.H) / 2 - this.k.h * 0.55);
    l.x = Math.max(-bx, Math.min(this.k.W + bx, l.x)); l.y = Math.max(-by, Math.min(this.k.H + by, l.y));
  }
  klemPan() {
    const mx = Math.max(0, (this.k.W * this.s - this.F.w) / 2 + 40), my = Math.max(0, (this.k.H * this.s - this.F.h) / 2 + 40);
    if (this.zoom === 1) this.pan = { x: 0, y: 0 };
    this.pan.x = Math.max(-mx, Math.min(mx, this.pan.x)); this.pan.y = Math.max(-my, Math.min(my, this.pan.y));
  }
  settZoom(z, px = this.F.x + this.F.w / 2, py = this.F.y + this.F.h / 2) {
    const v = this.verden(px, py); this.zoom = Math.max(1, Math.min(4, z));
    const n = this.skjerm(v.x, v.y); this.pan.x += px - n.x; this.pan.y += py - n.y;
    this.klemPan(); this.maa = true; this.h.zoom?.(this.zoom);
  }

  // ---- bitskuffen
  liste() { return this.kunKant ? this.spill.skuff.filter((i) => this.k.erKant(i)) : this.spill.skuff; }
  plass(n) { return { x: this.S.x + 14 + (Math.floor(n / this.skuffRader) + 0.5) * this.rute - this.rull, y: this.S.y + (n % this.skuffRader + 0.5) * this.rute }; }
  klemRull() {
    const br = Math.ceil(this.liste().length / this.skuffRader) * this.rute + 28;
    this.rull = Math.max(0, Math.min(Math.max(0, br - this.S.w), this.rull));
  }
  iSkuff(y) { return y >= this.S.y; }
  skuffTreff(x, y) {
    const kol = Math.floor((x - this.S.x - 14 + this.rull) / this.rute), rad = Math.floor((y - this.S.y) / this.rute);
    if (kol < 0) return -1;
    const l = this.liste(), n = kol * this.skuffRader + Math.min(rad, this.skuffRader - 1);
    return n < l.length ? l[n] : -1;
  }
  bareKant(paa) {
    this.kunKant = paa && this.spill.skuff.some((i) => this.k.erKant(i));
    this.rull = 0; this.maa = true; return this.kunKant;
  }

  // ---- pekere
  pos(e) { const r = this.canvas.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
  ned(e) {
    if (this.pause || this.vis || this.spill.ferdig || (e.button && e.pointerType === 'mouse')) return;
    e.preventDefault(); try { this.canvas.setPointerCapture(e.pointerId); } catch {}
    const p = this.pos(e), pk = { ...p, x0: p.x, y0: p.y, touch: e.pointerType !== 'mouse', finger: e.pointerType === 'touch', t: performance.now(), modus: 'ingen' };
    this.pek.set(e.pointerId, pk); this.fart = 0;
    if (this.drar) return;
    if (this.iSkuff(p.y)) { pk.bit = this.skuffTreff(p.x, p.y); pk.modus = 'skuff'; pk.rull0 = this.rull; return; }
    if (this.zoom > 1 && (p.y < this.F.y || p.x < this.F.x || p.x > this.F.x + this.F.w)) return;
    const paaBrett = [...this.pek.values()].filter((q) => q.modus === 'pan' || q.modus === 'tom');
    const knip = () => {
      const a = paaBrett[0]; a.modus = pk.modus = 'knip';
      this.knip = { d: Math.hypot(a.x - p.x, a.y - p.y), z: this.zoom, mx: (a.x + p.x) / 2, my: (a.y + p.y) / 2 };
    };
    if (paaBrett.length === 1 && pk.t - paaBrett[0].t < 250) return knip();
    const v = this.verden(p.x, p.y), slakk = pk.touch ? 14 / this.s : 0;
    for (let n = this.spill.lose.length - 1; n >= 0; n--) {
      const l = this.spill.lose[n];
      if (Math.abs(l.x - v.x) < this.k.w * 0.55 + slakk && Math.abs(l.y - v.y) < this.k.h * 0.55 + slakk) {
        this.spill.lose.splice(n, 1); this.loft(e.pointerId, pk, l.i, (l.x - v.x) * this.s, (l.y - v.y) * this.s); return;
      }
    }
    if (paaBrett.length === 1) return knip();
    pk.modus = this.zoom > 1 ? 'pan' : 'tom';
  }
  loft(id, pk, i, dx, dy) {
    pk.modus = 'dra'; this.tips = null;
    this.drar = { id, i, dx, dy: pk.finger ? dy - Math.min(46, this.k.h * this.s * 0.4) : dy, t: performance.now() };
    this.canvas.style.cursor = 'grabbing'; this.maa = true;
  }
  flytt(e) {
    const p = this.pos(e), pk = this.pek.get(e.pointerId);
    if (!pk) {
      if (e.pointerType === 'mouse') {
        const v = this.verden(p.x, p.y), over = this.iSkuff(p.y) ? this.skuffTreff(p.x, p.y) >= 0 : this.spill.lose.some((l) => Math.abs(l.x - v.x) < this.k.w * 0.55 && Math.abs(l.y - v.y) < this.k.h * 0.55);
        this.canvas.style.cursor = over ? 'grab' : 'default';
      }
      return;
    }
    const fx = p.x - pk.x, fy = p.y - pk.y; pk.x = p.x; pk.y = p.y;
    if (pk.modus === 'skuff') {
      const dx = p.x - pk.x0, dy = p.y - pk.y0;
      const opp = pk.touch ? dy < -8 && -dy > Math.abs(dx) * 0.7 : Math.hypot(dx, dy) > 4;
      if (pk.bit >= 0 && opp && !this.drar) {
        this.spill.skuff.splice(this.spill.skuff.indexOf(pk.bit), 1); this.klemRull(); this.loft(e.pointerId, pk, pk.bit, 0, 0);
      } else if (Math.abs(dx) > 8 || pk.bit < 0) { pk.modus = 'rull'; }
    }
    if (pk.modus === 'rull') { this.rull -= fx; this.fart = -fx; this.klemRull(); }
    if (pk.modus === 'pan') { this.pan.x += fx; this.pan.y += fy; this.klemPan(); }
    if (pk.modus === 'knip') {
      const q = [...this.pek.values()].filter((a) => a.modus === 'knip');
      if (q.length === 2) this.settZoom(this.knip.z * Math.hypot(q[0].x - q[1].x, q[0].y - q[1].y) / this.knip.d, (q[0].x + q[1].x) / 2, (q[0].y + q[1].y) / 2);
    }
    if (pk.modus === 'dra') this.dramaa = true; else this.maa = true;
  }
  opp(e, avbrutt) {
    const pk = this.pek.get(e.pointerId); if (!pk) return;
    this.pek.delete(e.pointerId);
    if (pk.modus === 'knip') { for (const q of this.pek.values()) if (q.modus === 'knip') q.modus = this.zoom > 1 ? 'pan' : 'tom'; if (this.zoom < 1.08) this.settZoom(1); }
    if (pk.modus === 'dra' && this.drar) this.slipp(pk, avbrutt);
    this.maa = true;
  }
  slipp(pk, avbrutt) {
    const d = this.drar; this.drar = null; this.canvas.style.cursor = 'default';
    if (avbrutt || this.iSkuff(pk.y)) {
      const l = this.liste(), kol = Math.max(0, Math.round((pk.x - this.S.x - 14 + this.rull) / this.rute)), foran = l[kol * this.skuffRader];
      this.spill.skuff.splice(foran === undefined ? this.spill.skuff.length : this.spill.skuff.indexOf(foran), 0, d.i);
      if (this.kunKant && !this.k.erKant(d.i)) this.h.kant?.(this.bareKant(false));
      this.klemRull(); return this.endret();
    }
    const v = this.verden(pk.x + d.dx, pk.y + d.dy), m = this.k.midt(d.i), celle = Math.min(this.k.w, this.k.h);
    const grense = Math.min(celle * 0.5, Math.max(celle * 0.3, 18 / this.s));
    if (Math.hypot(v.x - m.x, v.y - m.y) <= grense) this.festet(d.i, v);
    else { const l = { i: d.i, x: v.x, y: v.y }; this.hold(l); this.spill.lose.push(l); this.endret(); }
  }
  festet(i, fra) {
    this.spill.lagt.push(i);
    const m = this.k.midt(i), sp = this.sprites[i], inn = () => { malBit(this.lg, this.k, this.bilde, i, this.utseende.brikke); this.sprites[i] = null; };
    if (rolig.matches) inn();
    else {
      this.anim.push({ t: performance.now(), ms: 110, tegn: (g, f) => this.tegnSprite(g, sp, fra.x + (m.x - fra.x) * f, fra.y + (m.y - fra.y) * f), slutt: inn });
      this.anim.push({ t: performance.now() + 90, ms: 420, tegn: (g, f) => { if (f <= 0) return; g.save(); g.translate(0, 0); g.globalAlpha = (1 - f) * 0.9; g.strokeStyle = '#FFCB3D'; g.lineWidth = 3 / this.s + this.k.w * 0.09 * (1 - f); g.stroke(this.k.stier[i]); g.restore(); } });
    }
    if (this.kunKant && !this.liste().length) this.h.kant?.(this.bareKant(false));
    this.klemRull(); this.h.festet?.(i); this.endret();
    if (this.spill.lagt.length === this.k.antall) {
      this.spill.ferdig = true; this.endret();
      setTimeout(() => { if (!this.stoppet) this.h.ferdig?.(); }, rolig.matches ? 200 : 900);
    }
  }
  endret() { this.maa = true; this.spill.endret = Date.now(); this.h.endret?.(this.spill); }
  hjul(e) {
    e.preventDefault(); if (this.pause || this.vis) return;
    const p = this.pos(e);
    if (this.iSkuff(p.y)) { this.rull += Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY; this.klemRull(); this.maa = true; }
    else this.settZoom(this.zoom * Math.exp(-Math.max(-60, Math.min(60, e.deltaY)) * 0.004), p.x, p.y);
  }
  hint() {
    const alle = [...this.spill.lose.map((l) => l.i), ...this.spill.skuff];
    if (!alle.length || this.tips || this.drar) return false;
    const i = alle.find((a) => this.k.erKant(a)) ?? alle[0], n = this.liste().indexOf(i);
    if (this.spill.skuff.includes(i) && n < 0) this.h.kant?.(this.bareKant(false));
    const m = this.liste().indexOf(i);
    if (m >= 0) { this.rull = (Math.floor(m / this.skuffRader) + 0.5) * this.rute - this.S.w / 2; this.klemRull(); }
    if (this.zoom > 1) this.settZoom(1);
    this.tips = { i, t: performance.now() }; this.spill.hint++; this.endret(); return true;
  }

  // ---- tegning
  tegnSprite(g, sp, x, y) { if (sp) g.drawImage(sp, x - sp.width / 2, y - sp.height / 2); }
  loop(naa) {
    if (this.stoppet) return;
    this.raf = requestAnimationFrame(this.loop);
    const dt = Math.min(1000, naa - this.sist); this.sist = naa;
    if (!this.pause && !this.vis && !this.spill.ferdig && !document.hidden) {
      this.spill.tid += dt / 1000; const s = Math.floor(this.spill.tid);
      if (s !== this.sek) { this.sek = s; this.h.sekund?.(s); }
    }
    if (this.fart && ![...this.pek.values()].some((p) => p.modus === 'rull')) {
      this.fart *= 0.93; const for_ = this.rull; this.rull += this.fart; this.klemRull(); if (Math.abs(this.fart) < 0.3 || for_ === this.rull) this.fart = 0; this.maa = true;
    }
    if (this.tips && naa - this.tips.t > 4500) { this.tips = null; this.maa = true; }
    const alt = this.maa || this.anim.length || this.tips;
    if (!alt && !this.dramaa) return;
    this.maa = this.dramaa = false; if (!this.F) return;
    if (alt) this.tegn(naa);
    const { g } = this; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, this.canvas.width, this.canvas.height); g.drawImage(this.fast, 0, 0);
    this.tegnDratt(naa);
  }
  tegn(naa) {
    const { fg: g, dpr, k, s } = this;
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, this.b, this.hh);
    g.save(); g.beginPath(); if (this.zoom > 1) g.rect(this.F.x, this.F.y, this.F.w, this.F.h); else g.rect(0, 0, this.b, this.S.y);
    g.clip();
    g.translate(this.ox, this.oy); g.scale(s, s);
    const kant = 9 / s, gull = this.utseende.ramme === 'gull';
    g.save(); g.fillStyle = 'rgba(2,8,30,0.09)'; // lagdelt skygge, mye billigere enn shadowBlur
    for (const u of [26, 20, 14, 9, 4]) g.fillRect(-kant - u / s, -kant + (10 - u) / s, k.W + 2 * (kant + u / s), k.H + 2 * (kant + u / s));
    if (gull) { const l = g.createLinearGradient(0, 0, k.W, k.H); ['#FFE9A8', '#C98A16', '#FFE08A', '#B87A10', '#FFE9A8'].forEach((f, i) => l.addColorStop(i / 4, f)); g.fillStyle = l; }
    else g.fillStyle = 'rgba(8,24,66,0.95)';
    g.fillRect(-kant, -kant, k.W + 2 * kant, k.H + 2 * kant); g.restore();
    g.fillStyle = '#0D2A6B'; g.fillRect(0, 0, k.W, k.H);
    g.globalAlpha = this.vis ? 1 : 0.13; g.drawImage(this.bilde, 0, 0); g.globalAlpha = 1;
    if (!this.vis) {
      g.drawImage(this.lag, 0, 0);
      if (this.tips) {
        const f = 0.5 + 0.5 * Math.sin((naa - this.tips.t) / 160), sti = k.stier[this.tips.i];
        g.fillStyle = `rgba(255,203,61,${0.25 + 0.4 * f})`; g.fill(sti); g.strokeStyle = '#FFCB3D'; g.lineWidth = 4 / s; g.stroke(sti);
      }
      for (const l of this.spill.lose) { this.tegnSprite(g, this.sprites[l.i], l.x, l.y); if (this.tips?.i === l.i) this.ring(g, l.i, l.x, l.y, 1, naa, 4 / s); }
      this.anim = this.anim.filter((a) => { const f = (naa - a.t) / a.ms; if (f >= 1) { a.slutt?.(); this.maa = true; if (a.slutt) g.drawImage(this.lag, 0, 0); return false; } a.tegn(g, Math.max(0, f)); return true; });
    }
    g.restore();
    // skuffen
    g.save(); g.beginPath(); g.rect(this.S.x, this.S.y, this.S.w, this.S.h); g.clip();
    this.liste().forEach((i, n) => {
      const p = this.plass(n); if (p.x < this.S.x - this.rute || p.x > this.S.x + this.S.w + this.rute) return;
      g.save(); g.translate(p.x, p.y); g.scale(this.skala, this.skala); this.tegnSprite(g, this.sprites[i], 0, 0);
      if (this.tips?.i === i) this.ring(g, i, 0, 0, 1, naa, 6 / this.skala);
      g.restore();
    });
    g.restore();
  }
  tegnDratt(naa) {
    const { g, dpr, s } = this, pk = this.drar && this.pek.get(this.drar.id);
    if (pk) {
      const f = rolig.matches ? 1 : Math.min(1, (naa - this.drar.t) / 120), sk = s * (1 + 0.05 * f); if (f < 1) this.dramaa = true;
      g.save(); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.translate(pk.x + this.drar.dx, pk.y + this.drar.dy); g.scale(sk, sk); this.tegnSprite(g, this.sprites[this.drar.i], 0, 0); g.restore();
    }
  }
  ring(g, i, x, y, sk, naa, bredde) {
    const m = this.k.midt(i); g.save(); g.translate(x - m.x, y - m.y); g.strokeStyle = '#FFCB3D'; g.globalAlpha = 0.85 + 0.15 * Math.sin((naa - this.tips.t) / 160); g.lineWidth = bredde; g.stroke(this.k.stier[i]); g.restore();
  }
}
