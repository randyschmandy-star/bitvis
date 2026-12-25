// Alle lydene lages her, uten lydfiler.
const Lyd = (() => {
  let c = null, ut = null;
  const paa = () => S.lyd;
  const start = () => {
    if (!c) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return false; c = new A(); ut = c.createGain(); ut.gain.value = 0.5; ut.connect(c.destination); }
    if (c.state !== 'running') c.resume().catch(() => {});
    return true;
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
    const n = c.currentTime, o = c.createOscillator(), q = c.createBiquadFilter(), a = c.createGain(), f = 520 * h;
    o.type = 'sawtooth'; o.frequency.setValueAtTime(f * 0.8, n); o.frequency.linearRampToValueAtTime(f * 1.35, n + 0.13); o.frequency.linearRampToValueAtTime(f * 0.75, n + 0.45);
    q.type = 'bandpass'; q.Q.value = 3.5; q.frequency.setValueAtTime(700, n); q.frequency.linearRampToValueAtTime(1900, n + 0.16); q.frequency.linearRampToValueAtTime(650, n + 0.45);
    a.gain.setValueAtTime(0.0001, n); a.gain.linearRampToValueAtTime(0.35, n + 0.06); a.gain.linearRampToValueAtTime(0.22, n + 0.28); a.gain.linearRampToValueAtTime(0.0001, n + 0.48);
    o.connect(q).connect(a).connect(ut); o.start(n); o.stop(n + 0.5);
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
    mjau: (h = 1) => mjau(h),
  };
  return { spill(navn, a) { if (!paa()) return; try { if (start()) L[navn](a); } catch { /* uten lyd */ } }, start, stille() { c?.suspend().catch(() => {}); } };
})();
