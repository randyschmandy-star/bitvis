// Fuglekikking: katten sitter i vinduet og ser på fuglene ved brettet. Trykk på en fugl, så får du vite hva den heter.
// b er bredden i rommet, sang er toner i Hz, og brett er om den får plass inne på brettet
const FUGLER = {
  dompap: { navn: 'Dompap', b: 150, brett: true, sang: [[1500, 0, 0.32, 1250]] },
  blaameis: { navn: 'Blåmeis', b: 116, brett: true, sang: [[4300, 0, 0.09, 4000], [4300, 0.13, 0.09, 4000], [3500, 0.27, 0.07, 3300], [3500, 0.36, 0.07, 3300], [3500, 0.45, 0.07, 3300]] },
  kjottmeis: { navn: 'Kjøttmeis', b: 134, brett: true, sang: [[3900, 0, 0.13, 3900], [2900, 0.17, 0.15, 2900], [3900, 0.36, 0.13, 3900], [2900, 0.53, 0.15, 2900]] },
  rodstrupe: { navn: 'Rødstrupe', b: 128, brett: true, sang: [[3200, 0, 0.1, 4200], [4400, 0.13, 0.08, 3000], [3600, 0.24, 0.12, 4800], [2600, 0.4, 0.16, 3300]] },
  graspurv: { navn: 'Gråspurv', b: 130, brett: true, sang: [[3000, 0, 0.07, 2300], [3100, 0.2, 0.07, 2400], [3000, 0.42, 0.07, 2300]] },
  skjaere: { navn: 'Skjære', b: 236, brett: false, sang: [[900, 0, 0.05, 700], [900, 0.08, 0.05, 700], [900, 0.16, 0.05, 700], [900, 0.24, 0.05, 700]] },
  flaggspett: { navn: 'Flaggspett', b: 178, brett: false, sang: [[2500, 0, 0.06, 2100], [2500, 0.38, 0.06, 2100], [2500, 0.76, 0.06, 2100]] },
  notteskrike: { navn: 'Nøtteskrike', b: 218, brett: false, sang: [[1150, 0, 0.22, 820], [1100, 0.32, 0.26, 780]] },
  spettmeis: { navn: 'Spettmeis', b: 136, brett: true, sang: [[2300, 0, 0.1, 2900], [2300, 0.16, 0.1, 2900], [2300, 0.32, 0.1, 2900], [2300, 0.48, 0.1, 2900]] },
  bokfink: { navn: 'Bokfink', b: 136, brett: true, sang: [[4200, 0, 0.07, 3700], [3900, 0.1, 0.07, 3400], [3500, 0.2, 0.07, 3000], [3100, 0.3, 0.07, 2700], [2600, 0.4, 0.09, 2300], [3300, 0.52, 0.16, 4100]] },
  gronnfink: { navn: 'Grønnfink', b: 138, brett: true, sang: [[2800, 0, 0.05, 2600], [2800, 0.08, 0.05, 2600], [2800, 0.16, 0.05, 2600], [3500, 0.32, 0.34, 2700]] },
  sidensvans: { navn: 'Sidensvans', b: 146, brett: true, sang: [[5200, 0, 0.32, 4900], [5200, 0.42, 0.32, 4900]] },
};
const Fugl = (() => {
  const RUTER = [[283, 0, 567, 812], [925, 0, 567, 812]], NAVN = Object.keys(FUGLER);
  // der fuglene kan sitte: x, y er føttene. brett: bare de små får plass der
  const PINNER = [{ x: 1150, y: 606, brett: true }, { x: 1312, y: 610, brett: true }, { x: 1236, y: 392 }, { x: 1040, y: 742 }, { x: 1392, y: 772 }, { x: 1090, y: 792 }];
  let ids = [], L = [], neste = 0, froe = 0, kveld = false, jakt = 0, smal = false; const farget = {};
  const sett_ = () => (S.moro.fugler ??= {}), antall = () => NAVN.filter((n) => sett_()[n]).length;
  async function start() {
    lukk(); const id = S.valgt, k = K(); if (['spis', 'drikk'].includes(k.gjor)) return si(`${N()} må spise ferdig først.`); vekk(id); stopp(); const t = new Date(NAA()).getHours(); kveld = t >= 18 || t < 7;
    const o = S.katter[andre()]; ids = [id, ...(o.gjor || o.skal ? [] : [andre()])]; L = []; neste = 0.6; froe = 0; jakt = 0;
    if (await Eget.gaa('fugl', [`vindu-${kveld ? 'kveld' : 'dag'}`, ...ids.map((q) => `${q}-bakfra`), ...NAVN.flatMap((n) => [`fugl-${n}`, `fugl-${n}-flyr`])])) si(kveld ? 'Så stille det er ute i kveld.' : `${N()} har satt seg i vinduet.`, 2600);
  }
  function im(n) { // om kvelden får fuglene måneskinn
    const b = Bilder[n]; if (!kveld) return b; return (farget[n] ??= (() => { const c = document.createElement('canvas'); c.width = b.width; c.height = b.height; const y = c.getContext('2d'); y.drawImage(b, 0, 0); y.globalCompositeOperation = 'multiply'; y.fillStyle = 'rgb(118,140,205)'; y.fillRect(0, 0, c.width, c.height); y.globalCompositeOperation = 'destination-in'; y.drawImage(b, 0, 0); return c; })());
  }
  function kom() {
    const ledige = PINNER.filter((p) => !L.some((f) => f.p === p) && !(smal && p.x > 1350)); if (!ledige.length || L.length >= (froe > 0 ? 5 : 3)) return;
    const her = NAVN.filter((n) => !L.some((f) => f.n === n)), nye = her.filter((n) => !sett_()[n]), valg = nye.length && Math.random() < 0.6 ? nye : her, n = valg[Math.floor(Math.random() * valg.length)]; let P = ledige.filter((p) => FUGLER[n].brett || !p.brett); if (froe > 0 && P.some((p) => p.brett)) P = P.filter((p) => p.brett); if (!P.length) return;
    const p = P[Math.floor(Math.random() * P.length)]; L.push({ n, p, st: 'inn', t: 0, x: 1620, y: 60 + Math.random() * 260, x0: 1620, y0: 60 + Math.random() * 260, snu: 1, hopp: 0, pikk: 0, vent: 1, igjen: 10 + Math.random() * 9, vis: 0, fase: Math.random() * 6 }); jakt = 1;
  }
  const kropp = (f) => ({ x: f.x, y: f.y - FUGLER[f.n].b * 0.38 });
  function ned(p) {
    const f = L.filter((q) => q.st === 'sitter').map((q) => [Math.hypot(p.x - kropp(q).x, p.y - kropp(q).y), q]).sort((a, b) => a[0] - b[0])[0]; if (!f || f[0] > 85) return; const q = f[1], F = FUGLER[q.n], ny = !sett_()[q.n]; sett_()[q.n] = (sett_()[q.n] || 0) + 1; for (const o of L) o.vis = 0; q.vis = 3; q.igjen = Math.max(q.igjen, 4); q.hopp = 1; Lyd.fugl(F.sang); Lyd.start();
    if (ny) { const g = kropp(q); Scene.dryss('stjerne', g.x, g.y - 30, 10, { br: 100, v: 170, opp: 70 }); K().venn += 1.5; si(antall() === NAVN.length ? 'Nå er fugleboka full!' : `Ny fugl i fugleboka: ${F.navn.toLowerCase()}!`, 3200); skriv(`Dere så en ${F.navn.toLowerCase()} i vinduet.`); } lagre(); bar();
  }
  function froer() { froe = 16; neste = Math.min(neste, 0.7); Lyd.spill('knas'); for (const x of [1150, 1290]) Scene.dryss('kule', x, 470, 14, { br: 120, ho: 30, v: 40, opp: -60, g: 700, liv: 1.4, k: '#8A5A2B', s: 0.7, m: 606 }); }
  function fly(f, x, w) { const b = im(`fugl-${f.n}-flyr`), h = w * b.height / b.width, slag = Math.sin(f.fase * 24); x.save(); x.translate(f.x, f.y - w * 0.3); x.scale(f.st === 'inn' || f.ut < 0 ? 1 : -1, 1); x.rotate(f.st === 'inn' ? -0.08 : 0.12); x.scale(1, 0.84 + slag * 0.18); x.drawImage(b, -w / 2, -h * 0.62, w, h); x.restore(); }
  function tegn(x, dt, tid) {
    smal = lerret.clientWidth < 760; const h = lerret.clientHeight, bred = lerret.clientWidth / Math.max(h / 1000, lerret.clientWidth / 1778); Eget.kamera({ x: smal ? 1140 : bred < 1250 ? 1010 : 889, y: 560, z: smal ? 1.02 : 1 });
    x.drawImage(Bilder[`vindu-${kveld ? 'kveld' : 'dag'}`], 0, 0, 1778, 1000); if ((neste -= dt) < 0) { kom(); neste = froe > 0 ? 0.9 + Math.random() * 1.3 : (kveld ? 4 : 2.4) + Math.random() * 4; } froe = Math.max(0, froe - dt); jakt = Math.max(0, jakt - dt);
    x.save(); x.beginPath(); for (const r of RUTER) x.rect(...r); x.clip();
    for (let i = 0; i < 46; i++) { const d = 0.5 + (i % 5) * 0.28, X = (i * 137.5 + Math.sin(tid * 0.6 + i) * 22 + tid * 7 * d) % 1230 + 275, Y = (i * 89.3 + tid * 52 * d) % 830; x.fillStyle = `rgba(255,255,255,${kveld ? 0.65 : 0.9})`; x.beginPath(); x.arc(X, Y, 1.8 + d * 2, 0, 7); x.fill(); }
    for (let i = L.length - 1; i >= 0; i--) {
      const f = L[i], F = FUGLER[f.n]; f.t += dt; f.fase += dt;
      if (f.st === 'inn') { const u = Math.min(1, f.t / 1.7), e = 1 - (1 - u) * (1 - u); f.x = f.x0 + (f.p.x - f.x0) * e; f.y = f.y0 + (f.p.y - f.y0) * e + Math.sin(u * 9) * 14 * (1 - u) + Math.sin(u * Math.PI) * 26; if (u >= 1) { f.st = 'sitter'; f.t = 0; f.y = f.p.y; f.hopp = 1; } }
      else if (f.st === 'ut') { f.x += f.ut * dt * (180 + f.t * 330); f.y -= dt * (60 + f.t * 210); if (f.x < 150 || f.x > 1640 || f.y < -80) { L.splice(i, 1); continue; } }
      else { f.igjen -= dt; f.vis = Math.max(0, f.vis - dt); if ((f.vent -= dt) < 0) { const v = Math.random(); f.vent = 0.7 + Math.random() * 2.2; if (v < 0.5) f.pikk = 1; else if (v < 0.75) f.snu *= -1; else f.hopp = 1; } if (f.igjen < 0) { f.st = 'ut'; f.t = 0; f.ut = f.snu; } }
      f.hopp = Math.max(0, f.hopp - dt * 4.5); f.pikk = Math.max(0, f.pikk - dt * 1.6); const w = F.b;
      if (f.st !== 'sitter') { fly(f, x, w * 1.02); continue; }
      const b = im(`fugl-${f.n}`), hh = w * b.height / b.width, pk = f.pikk > 0 ? Math.max(0, Math.sin(f.pikk * Math.PI * 4)) * 0.34 : 0; x.save(); x.translate(f.x, f.y - Math.sin(f.hopp * Math.PI) * 13); x.fillStyle = 'rgba(40,50,90,.18)'; x.beginPath(); x.ellipse(0, 0, w * 0.22, 5, 0, 0, 7); x.fill(); x.scale(f.snu, 1); x.rotate(-pk); x.scale(1, 1 + Math.sin(tid * 3 + f.fase) * 0.008); x.drawImage(b, -w * 0.38, -hh + 2, w, hh); x.restore();
    }
    x.restore();
    // kattene sitter i karmen med ryggen til, og blir ivrige når det kommer en ny fugl
    ids.forEach((id, i) => { if (smal && i) return; x.save(); x.translate(smal ? 900 : i ? 745 : 455, 912); x.scale(0.62, 0.62); const v = jakt > 0 && (i === 0 || jakt < 0.7) ? 1 : 0; x.translate(v * Math.sin(tid * 26) * 3, 0); x.rotate(Math.sin(tid * 0.6 + i * 2) * 0.012 + v * 0.02); tegnKatt(x, id, { ...NOYTRAL, form: 'bakfra', pust: Math.sin(tid * 2 + i), halefase: tid * 2, halekraft: 1, lys: kveld ? [0.74, 0.68, 0.8] : null }); x.restore(); });
    for (const f of L) if (f.vis > 0 && f.st === 'sitter') { const t = FUGLER[f.n].navn; x.save(); x.globalAlpha = Math.min(1, f.vis * 3); x.font = '800 34px Gabarito,sans-serif'; const b = x.measureText(t).width + 44, y = f.y - FUGLER[f.n].b * 0.86 - 38; x.fillStyle = '#fff'; x.shadowColor = 'rgba(46,31,117,.35)'; x.shadowBlur = 12; x.shadowOffsetY = 4; x.beginPath(); x.roundRect ? x.roundRect(f.x - b / 2, y - 28, b, 56, 28) : x.rect(f.x - b / 2, y - 28, b, 56); x.fill(); x.shadowColor = 'transparent'; x.fillStyle = '#2A1A52'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(t, f.x, y + 2); x.restore(); }
    Scene.tegnPart(dt);
  }
  function bok() { const n = antall(); dialog(`<h2>Fugleboka</h2><p>${n === NAVN.length ? 'Du har sett alle fuglene!' : n ? `Du har sett ${n} av ${NAVN.length} fugler.` : 'Trykk på en fugl i vinduet, så havner den her.'}</p><div class="skatter fugler">${NAVN.map((f) => { const a = sett_()[f]; return `<figure class="${a ? '' : 'mangler'}">${bilde('fugl-' + f)}<figcaption>${a ? FUGLER[f].navn : '?'}</figcaption></figure>`; }).join('')}</div><button class="ferdig" data-g="lukk">Lukk</button>`, 'bred'); }
  const knapper = () => `<p class="hint">Trykk på en fugl</p><button class="ferdig hvit" data-moro="froe">Strø frø</button><button class="ferdig hvit" data-moro="fuglebok">Fuglebok</button><button class="ferdig" data-g="ferdig">Ferdig</button>`;
  Eget.steder.fugl = { tegn, ned, flytt() {}, opp() {}, slutt() { L = []; }, midt: () => ({ x: smal ? 1100 : 900, y: 520, h: 940 }), tekst: () => (ids.length > 1 && !smal ? 'Fuglekikking' : `${N()} ser på fugler`), knapper, nokkel: () => 'fugl' };
  const prov = (navn) => { neste = 99; L = navn.map((n, i) => ({ n, p: PINNER[i], st: i === 5 ? 'inn' : 'sitter', t: 0, x: PINNER[i].x, y: PINNER[i].y, x0: 1400, y0: 150, snu: 1, hopp: 0, pikk: 0, vent: 9, igjen: 99, vis: 0, fase: i })); }; // for testen: bestemte fugler på plass
  return { prov, start, froer, bok, get fugler() { return L; }, kropp };
})();
MORO.splice(MORO.findIndex((q) => q[0] === 'lege'), 0, ['fugler', 'Fugler', () => bilde('fugl-dompap')]);
Object.assign(MORO_GJOR, { fugler: () => Fugl.start(), froe: () => Fugl.froer(), fuglebok: () => Fugl.bok() });
