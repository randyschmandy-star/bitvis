// Musikken og lyden av måltidene er opptak i lyd/. Resten lages her.
const Lyd = (() => {
  let c = null, ut = null;
  const paa = () => S.lyd;
  const start = () => {
    if (!c) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return false; try { c = new A({ latencyHint: 'balanced' }); } catch { c = new A(); } ut = c.createGain(); ut.gain.value = 0.5; ut.connect(c.destination); lagFerdig(); hentSpor(); }
    if (c.state !== 'running') c.resume().catch(() => {});
    return true;
  };
  // De korte lydene regnes ut én gang på forhånd og spilles av som ferdige opptak. Lages de i øyeblikket, blir de
  // stykket opp når enheten har mye å gjøre, for eksempel mens en filmsnutt spilles av.
  const KORTE = { knas: [6, 0.2], slurp: [3, 0.16], borst: [3, 0.2], skrap: [2, 0.26], plopp: [1, 0.2], trykk: [1, 0.14], hell: [1, 0.62], sprett: [1, 0.24] }, ferdige = {};
  function lagFerdig() {
    const O = window.OfflineAudioContext || window.webkitOfflineAudioContext; if (!O) return;
    for (const [n, [antall, lengde]] of Object.entries(KORTE)) for (let i = 0; i < antall; i++) {
      const hc = c, hu = ut; try {
        const o = new O(1, Math.ceil(hc.sampleRate * lengde), hc.sampleRate); c = o; ut = o.destination; L[n](); o.oncomplete = (e) => (ferdige[n] ??= []).push(e.renderedBuffer); o.startRendering()?.catch?.(() => {});
      } catch { /* da lages lyden i øyeblikket */ } finally { c = hc; ut = hu; }
    }
  }
  // Lyden av et måltid er ett spor som følger snutten. Kalles hele tiden; navn er null når det skal være stille
  const spor = {}; let na = null;
  const MAAL = ['theo-spis', 'theo-drikk', 'tarzan-spis', 'tarzan-drikk'];
  function hentSpor() { for (const n of MAAL) spor[n] ??= fetch(`lyd/${n}.mp3`).then((r) => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }).then((b) => new Promise((ok, nei) => c.decodeAudioData(b, ok, nei))).then((b) => { spor[n] = b; }).catch(() => { delete spor[n]; }); }
  function maaltid(navn, t) {
    if (!paa()) navn = null; if (na && na.navn !== navn) { const m = na; na = null; try { m.g.gain.setTargetAtTime(0, c.currentTime, 0.04); m.s.stop(c.currentTime + 0.25); } catch { /* alt slutt */ } }
    if (!navn || na || !c || c.state !== 'running') return; const b = spor[navn]; if (!b) return hentSpor(); if (!b.duration || t >= b.duration) return;
    const s = c.createBufferSource(), g = c.createGain(); s.buffer = b; s.connect(g).connect(c.destination); s.start(0, t); na = { navn, s, g };
  }
  // Musikken går i løkke (kilde/musikk.py lager filene og gir lengden). Kalles hele tiden med navnet på låta, eller null når det skal være stille.
  // Den ligger lavt, og enda lavere mens kattene spiser, drikker eller maler
  const MUSIKK = { dag: { lengde: 45.188, styrke: 0.17 }, kveld: { lengde: 94.06198, styrke: 0.15 } }, KANT = 0.25;
  let mus = null, henter = null, musFeil = 0;
  function musikk(navn) {
    if (!paa() || !S.musikk) navn = null; if (!c) return;
    if (mus && mus.navn !== navn) { const m = mus; mus = null; m.g.gain.cancelScheduledValues(c.currentTime); m.g.gain.setTargetAtTime(0, c.currentTime, navn ? 1 : 0.15); m.s.stop(c.currentTime + (navn ? 5 : 1)); }
    if (!navn || c.state !== 'running') return; const M = MUSIKK[navn];
    if (mus) { const v = M.styrke * (na ? 0.3 : mal ? 0.55 : 1); if (v !== mus.v) { mus.v = v; mus.g.gain.cancelScheduledValues(c.currentTime); mus.g.gain.setTargetAtTime(v, c.currentTime, v < M.styrke ? 0.25 : 0.9); } return; }
    if (henter || performance.now() < musFeil) return; henter = navn;
    fetch(`lyd/musikk-${navn}.mp3`).then((r) => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }).then((b) => new Promise((ok, nei) => c.decodeAudioData(b, ok, nei))).then((b) => {
      henter = null; if (mus || !paa() || !S.musikk) return;
      const s = c.createBufferSource(), g = c.createGain(); s.buffer = b; s.loop = true; s.loopStart = KANT; s.loopEnd = KANT + M.lengde; g.gain.value = 0; s.connect(g).connect(c.destination); s.start(0, KANT); mus = { navn, s, g, v: 0 };
    }).catch(() => { henter = null; musFeil = performance.now() + 20000; });
  }
  const forrige = {};
  const spillAv = (navn, a) => {
    const F = ferdige[navn]; if (!F?.length) return L[navn](a);
    let i = Math.floor(Math.random() * F.length); if (F.length > 1 && i === forrige[navn]) i = (i + 1) % F.length; forrige[navn] = i;
    const s = c.createBufferSource(); s.buffer = F[i]; s.connect(ut); s.start();
  };
  const tone = (f, t, lengde, { til = f, type = 'sine', v = 0.3 } = {}) => {
    const n = c.currentTime + t, o = c.createOscillator(), a = c.createGain();
    o.type = type; o.frequency.setValueAtTime(f, n); o.frequency.exponentialRampToValueAtTime(til, n + lengde);
    a.gain.setValueAtTime(0.0001, n); a.gain.linearRampToValueAtTime(v, n + 0.012); a.gain.exponentialRampToValueAtTime(0.0001, n + lengde);
    o.connect(a).connect(ut); o.start(n); o.stop(n + lengde + 0.02);
  };
  const sus = (t, lengde, f, v) => {
    const n = c.currentTime + t, b = c.createBuffer(1, Math.ceil(c.sampleRate * lengde), c.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const s = c.createBufferSource(), q = c.createBiquadFilter(), a = c.createGain();
    s.buffer = b; q.type = 'bandpass'; q.frequency.setValueAtTime(f, n); q.frequency.linearRampToValueAtTime(f * 2, n + lengde); q.Q.value = 2;
    a.gain.setValueAtTime(v, n); a.gain.linearRampToValueAtTime(0.0001, n + lengde); s.connect(q).connect(a).connect(ut); s.start(n);
  };
  const mjau = (h) => {
    const n = c.currentTime, o = c.createOscillator(), q = c.createBiquadFilter(), a = c.createGain(), f = 520 * h, l = (0.85 + Math.random() * 0.4) / Math.sqrt(h); // l er hvor langtrukkent det er
    o.type = 'sawtooth'; o.frequency.setValueAtTime(f * 0.8, n); o.frequency.linearRampToValueAtTime(f * 1.35, n + 0.13 * l); o.frequency.linearRampToValueAtTime(f * 0.75, n + 0.45 * l);
    q.type = 'bandpass'; q.Q.value = 3.5; q.frequency.setValueAtTime(700, n); q.frequency.linearRampToValueAtTime(1900, n + 0.16 * l); q.frequency.linearRampToValueAtTime(650, n + 0.45 * l);
    a.gain.setValueAtTime(0.0001, n); a.gain.linearRampToValueAtTime(0.35, n + 0.06 * l); a.gain.linearRampToValueAtTime(0.22, n + 0.28 * l); a.gain.linearRampToValueAtTime(0.0001, n + 0.48 * l);
    o.connect(q).connect(a).connect(ut); o.start(n); o.stop(n + 0.5 * l);
  };
  // Maling: mørk sus som pulserer, så lenge katten koses med
  let mal = null;
  const purr = (paa2) => {
    if (!paa2) { if (mal) { const m = mal; mal = null; m.a.gain.setTargetAtTime(0.0001, c.currentTime, 0.25); setTimeout(() => { m.s.stop(); m.o.stop(); }, 1200); } return; }
    if (mal || !paa()) return;
    try {
      if (!start()) return;
      const b = c.createBuffer(1, c.sampleRate * 2, c.sampleRate), d = b.getChannelData(0); let f = 0;
      for (let i = 0; i < d.length; i++) { f = f * 0.96 + (Math.random() * 2 - 1) * 0.04; d[i] = f * 6; }
      const s = c.createBufferSource(), q = c.createBiquadFilter(), m = c.createGain(), a = c.createGain(), o = c.createOscillator(), og = c.createGain();
      s.buffer = b; s.loop = true; q.type = 'lowpass'; q.frequency.value = 320; m.gain.value = 0.5; o.type = 'triangle'; o.frequency.value = 23; og.gain.value = 0.45; o.connect(og).connect(m.gain);
      a.gain.setValueAtTime(0.0001, c.currentTime); a.gain.setTargetAtTime(0.9, c.currentTime, 0.3); s.connect(q).connect(m).connect(a).connect(ut); s.start(); o.start(); mal = { s, o, a };
    } catch { mal = null; }
  };
  const L = {
    trykk: () => tone(520, 0, 0.09, { til: 700, v: 0.18 }),
    hell: () => { sus(0, 0.55, 500, 0.3); tone(240, 0, 0.5, { til: 520, v: 0.08 }); },
    plopp: () => tone(330, 0, 0.14, { til: 820, v: 0.3 }),
    av: () => tone(600, 0, 0.12, { til: 300, v: 0.2 }),
    nei: () => { tone(260, 0, 0.14, { type: 'triangle' }); tone(210, 0.14, 0.2, { type: 'triangle' }); },
    mynt: () => { tone(988, 0, 0.09, { type: 'triangle' }); tone(1319, 0.08, 0.28, { type: 'triangle' }); },
    bra: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.09, 0.26, { type: 'triangle', v: 0.24 })),
    dag: () => [392, 523, 659, 784, 659, 1047].forEach((f, i) => tone(f, i * 0.14, 0.4, { type: 'triangle', v: 0.22 })),
    klokke: () => { tone(1568, 0, 0.5, { v: 0.14 }); tone(2093, 0.07, 0.6, { v: 0.1 }); },
    male: () => { for (let i = 0; i < 12; i++) tone(58, i * 0.06, 0.05, { type: 'sawtooth', v: 0.2 }); },
    knas: () => { for (let i = 0; i < 3; i++) sus(i * 0.05, 0.04, 1500 + Math.random() * 900, 0.35); },
    slurp: () => { sus(0, 0.09, 700, 0.25); tone(420, 0, 0.08, { til: 640, v: 0.07 }); },
    borst: () => sus(0, 0.16, 1900, 0.12),
    skrap: () => sus(0, 0.22, 2300, 0.3),
    sprett: () => tone(260, 0, 0.18, { til: 620, v: 0.18 }),
    hjerte: () => { tone(62, 0, 0.13, { til: 44, v: 0.9 }); tone(124, 0, 0.1, { til: 80, v: 0.35 }); tone(54, 0.24, 0.16, { til: 40, v: 0.75 }); tone(108, 0.24, 0.12, { til: 70, v: 0.28 }); }, // litt overtone, ellers høres det ikke på en liten høyttaler
    kamera: () => { sus(0, 0.05, 2600, 0.4); sus(0.09, 0.07, 1700, 0.3); },
    mjau: (h = 1) => mjau(h),
  };
  return { spill(navn, a) { if (!paa()) return; try {
    if (!start()) return; if (c.state === 'running') return spillAv(navn, a);
    // er lyden ikke i gang ennå, spilles den bare hvis det går raskt. Ellers ville alt som ventet, komme på en gang
    const n = performance.now(); c.resume().then(() => { if (performance.now() - n < 300) spillAv(navn, a); }).catch(() => {});
  } catch { /* uten lyd */ } }, fugl(sang) { if (!paa()) return; try { if (start() && c.state === 'running') for (const [f, t, l, til] of sang) tone(f, t, l, { til, v: f < 1200 ? 0.22 : 0.13, type: f < 1200 ? 'sawtooth' : 'sine' }); } catch { /* uten lyd */ } }, start, purr, maaltid, musikk, stille() { c?.suspend().catch(() => {}); } };
})();
