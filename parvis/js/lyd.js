// Lydeffekter, opplesing og opptak. Opptak lagres som ArrayBuffer på enheten.
const Lyd = (() => {
  let kort = null, taler = null, vekket = false;
  const vekk = () => {
    try { kort ??= new (window.AudioContext ?? window.webkitAudioContext)(); if (kort.state !== 'running') kort.resume().catch(() => {}); } catch {}
    // iOS lar bare opplesing begynne etter at den er startet én gang av et trykk
    if (!vekket && window.speechSynthesis) { vekket = true; try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); } catch {} }
  };
  for (const t of ['touchend', 'click']) document.addEventListener(t, vekk, { capture: true, passive: true });
  const tone = (f, start, varighet, styrke, form = 'triangle') => {
    const t = kort.currentTime + start, o = kort.createOscillator(), g = kort.createGain(); o.type = form; o.frequency.value = f;
    g.gain.setValueAtTime(styrke, t); g.gain.exponentialRampToValueAtTime(0.0001, t + varighet); o.connect(g).connect(kort.destination); o.start(t); o.stop(t + varighet);
  };
  const EFFEKT = {
    snu: () => { tone(420, 0, 0.05, 0.1); tone(620, 0.03, 0.06, 0.07); },
    par: () => { tone(660, 0, 0.18, 0.12); tone(990, 0.08, 0.3, 0.12); },
    bom: () => { tone(260, 0, 0.14, 0.09); tone(215, 0.1, 0.2, 0.08); },
    stjerne: () => { tone(784, 0, 0.18, 0.11); tone(1175, 0.07, 0.3, 0.11); },
    ferdig: () => [392, 523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.1, 0.4, 0.12)),
  };
  function stans() { try { taler?.stop(); } catch {} taler = null; try { window.speechSynthesis?.cancel(); } catch {} }
  // Hopper over stillheten først i opptaket, og jevner ut styrken
  async function spill(data) {
    vekk(); stans(); const b = await kort.decodeAudioData(data.slice(0)), d = b.getChannelData(0);
    let topp = 0; for (let i = 0; i < d.length; i += 4) topp = Math.max(topp, Math.abs(d[i]));
    let fra = 0; while (fra < d.length && Math.abs(d[fra]) < topp * 0.12) fra++;
    const k = kort.createBufferSource(), g = kort.createGain(); k.buffer = b; g.gain.value = Math.min(8, 0.9 / (topp || 1));
    k.connect(g).connect(kort.destination); k.start(0, Math.max(0, fra / b.sampleRate - 0.08)); taler = k;
  }
  function les(tekst) {
    if (!tekst || !window.speechSynthesis) return;
    stans(); const u = new SpeechSynthesisUtterance(tekst), s = speechSynthesis.getVoices(), n = s.filter((x) => /^(nb|no|nn)/i.test(x.lang));
    if (s.length && !n.length) return; // uten norsk stemme blir navnene bare rart lest
    u.lang = 'nb-NO'; if (n[0]) u.voice = n.find((x) => /nora/i.test(x.name)) ?? n[0]; u.rate = 0.95; speechSynthesis.speak(u);
  }
  // Tar opp til stopp() kalles eller det har gått fem sekunder. ferdig(data) får null hvis opptaket ble tomt.
  async function taOpp(ferdig) {
    stans(); const strom = await navigator.mediaDevices.getUserMedia({ audio: true });
    const r = new MediaRecorder(strom), biter = []; let tid;
    r.ondataavailable = (e) => { if (e.data.size) biter.push(e.data); };
    r.onstop = async () => { clearTimeout(tid); strom.getTracks().forEach((t) => t.stop()); const b = new Blob(biter, { type: r.mimeType }); ferdig(b.size ? await b.arrayBuffer() : null); };
    r.start(); tid = setTimeout(() => r.state !== 'inactive' && r.stop(), 5000);
    return { stopp: () => r.state !== 'inactive' && r.stop() };
  }
  return { effekt(n) { try { vekk(); EFFEKT[n](); } catch {} }, spill, les, stans, taOpp, kanTaOpp: !!(navigator.mediaDevices?.getUserMedia && window.MediaRecorder) };
})();
