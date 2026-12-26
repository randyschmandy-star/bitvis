// Små lyder laget i nettleseren, og opplesing med enhetens norske stemme.
const Lyd = (() => {
  let ctx = null, paa = true;
  const tone = (f, t, d = .16, type = 'triangle', v = .16) => {
    const o = ctx.createOscillator(), g = ctx.createGain(), n = ctx.currentTime + t;
    o.type = type; o.frequency.setValueAtTime(f, n);
    g.gain.setValueAtTime(0, n); g.gain.linearRampToValueAtTime(v, n + .012); g.gain.exponentialRampToValueAtTime(.001, n + d);
    o.connect(g).connect(ctx.destination); o.start(n); o.stop(n + d + .02);
  };
  const S = {
    brikke: () => tone(520, 0, .09), tilbake: () => tone(360, 0, .09),
    feil: () => { tone(230, 0, .18, 'sine'); tone(190, .13, .24, 'sine'); },
    riktig: () => [523, 659, 784].forEach((f, i) => tone(f, i * .1, .26)),
    utvikling: () => { [262, 330, 392, 523, 392, 523, 659, 784].forEach((f, i) => tone(f, i * .26, .3, 'triangle', .12)); [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, 2.3 + i * .09, .7)); },
    skatt: () => [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => tone(f, i * .12, .4)),
  };
  const stemme = () => window.speechSynthesis?.getVoices().find((v) => /^(nb|no|nn)\b/i.test(v.lang.replace('_', '-')));
  return {
    spill(n) {
      if (!paa) return;
      try { ctx ??= new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state !== 'running') ctx.resume(); S[n](); } catch { /* uten lyd */ }
    },
    sett(v) { paa = v; },
    les(tekst) {
      const s = window.speechSynthesis;
      if (!s) return false;
      s.cancel();
      const st = stemme();
      if (!st && s.getVoices().length) return false;
      const u = new SpeechSynthesisUtterance(tekst);
      u.lang = 'nb-NO'; if (st) u.voice = st; u.rate = .9;
      s.speak(u); return true;
    },
    stopp() { window.speechSynthesis?.cancel(); },
  };
})();
