// Triks: katten lærer litt for hver gang den får det til, og husker det til neste gang. Fem stjerner betyr at den kan trikset.
const TRIKS = [['sitt', 'Sitt', 'sitter'], ['labb', 'Gi labb', 'labb'], ['hopp', 'Hopp', 'hopper'], ['rull', 'Rull rundt', 'rull']];
const Triks = (() => {
  const KAN = 5, VARER = { labb: 2.6, rull: 2.9, tilt: 1.7, lurer: 1.5, hopp: 1.1, sitt: 9 };
  const PLASS = { x: 930, y: 895, annen: 1290 };
  const nr = (id, n) => (S.moro.triks[id] ??= {})[n] || 0;
  let bom = 0, hentet = {};
  const hent = (id) => (hentet[id] ??= Promise.all(['labb', 'rull'].map((f) => Bilder[`${id}-${f}`] || lastBilde(`${id}-${f}`))).catch(() => { delete hentet[id]; }));
  function start() {
    const id = S.valgt; if (K().sovn < 12) return si(`${N()} er for trøtt til å øve på triks.`); hent(id);
    vekk(id); stopp(); K().skal = null; settModus('triks'); bom = 0; Scene.gaTil(id, PLASS.x, PLASS.y, null, 320); const o = S.katter[andre()]; if (!o.gjor && !o.skal) Scene.gaTil(andre(), PLASS.annen, 872, null, 320);
  }
  const slutt = () => { for (const id of IDER) Scene.A[id].tr = null; };
  async function be(n) {
    const id = S.valgt, a = Scene.A[id]; if (a.tr || a.mal || a.sprett >= 0) return; const t = TRIKS.find((q) => q[0] === n); si(`${t[1]}, ${N()}!`, 1500); a.tr = { n: 'vent', t: 0 }; await hent(id); if (modus !== 'triks' || S.valgt !== id) return void (a.tr = null);
    if (!Bilder[`${id}-${n}`] && (n === 'labb' || n === 'rull')) { a.tr = null; return si('Fikk ikke hentet bildet. Sjekk nettet.'); }
    const l = nr(id, n), ok = l >= KAN || bom >= 1 || Math.random() < 0.45 + l * 0.12; bom = ok ? 0 : bom + 1; // den bommer aldri to ganger på rad
    const feil = ['tilt', 'tilt', 'lurer', ...(n === 'hopp' ? [] : ['hopp'])], gjor = ok ? n : feil[Math.floor(Math.random() * feil.length)];
    setTimeout(() => { if (modus !== 'triks' || S.valgt !== id) return void (a.tr = null); a.tr = { n: gjor, t: 0, ok, bedt: n }; begynnT(id, a, gjor); }, 350);
  }
  function begynnT(id, a, n) {
    if (n === 'tilt') { a.hell = 2.4; a.hv = Math.random() < 0.5 ? -1 : 1; a.mjau = 0.7; Lyd.spill('mjau', KATTER[id].stemme * 1.12); }
    if (n === 'hopp') { a.dir = a.x < PLASS.x ? 1 : -1; a.sprett = 0; a.hoyt = 1; Lyd.spill('sprett'); }
    if (n === 'labb') Lyd.spill('plopp'); if (n === 'rull') Lyd.spill('borst');
    if (n === 'sitt') { a.tr.gar = true; Scene.gaTil(id, a.x - 190, a.y - 30, () => Scene.gaTil(id, PLASS.x, PLASS.y, () => { if (a.tr) { a.tr.gar = false; a.tr.t = VARER.sitt - 1.7; a.kos = 1.6; a.skift = 1; } }, 330), 330); }
  }
  // kalles for hvert bilde som tegnes
  function steg_(id, dt) {
    const a = Scene.A[id], q = a.tr; if (!q || q.n === 'vent') return; q.t += dt; if (q.n === 'sitt' && q.gar) { q.t = Math.min(q.t, 6); return; } if (q.t < VARER[q.n] || a.sprett >= 0) return; a.tr = null; if (a.x !== PLASS.x) Scene.gaTil(id, PLASS.x, PLASS.y, null, 260); if (modus !== 'triks') return;
    const k = S.katter[id], n = KATTER[id].navn, T = TRIKS.find((t) => t[0] === q.bedt)[1].toLowerCase();
    if (!q.ok) { si(q.n === 'tilt' ? `${n} skjønte det ikke helt. Prøv en gang til.` : q.n === 'hopp' ? `Oi, ${n} hoppet i stedet! Prøv en gang til.` : `${n} ville heller leke. Prøv en gang til.`, 2600); return bar(); }
    const l = nr(id, q.bedt); k.venn += 1; k.lek = klem(k.lek + 5); innsats[id].lek = (innsats[id].lek || 0) + 5; Scene.dryss('hjerte', a.x, a.y - 300, 6, { br: 180, opp: 80 });
    if (l < KAN) { S.moro.triks[id][q.bedt] = l + 1; Scene.dryss('stjerne', a.x, a.y - 320, l + 1 === KAN ? 16 : 5, { br: 200, v: 180, opp: 90 }); Lyd.spill(l + 1 === KAN ? 'dag' : 'bra'); if (l + 1 === KAN) skriv(`${n} lærte å ${{ sitt: 'sitte', labb: 'gi labb', hopp: 'hoppe', rull: 'rulle rundt' }[q.bedt]}.`); si(l + 1 === KAN ? `Nå kan ${n} trikset «${T}»!` : ['Så flink!', 'Kjempebra!', `Bra, ${n}!`][l % 3], l + 1 === KAN ? 4200 : 2000); }
    else { Lyd.spill('bra'); si(`Bra, ${n}!`, 1800); }
    lagre(); bar();
  }
  const jevn = (t) => { t = klem(t, 0, 1); return t * t * (3 - 2 * t); };
  // hvilken stilling katten har, eller null når den sitter som vanlig
  function form(a) { const q = a.tr; if (!q) return null; if (q.n === 'lurer') return 'lurer'; if (q.n === 'rull') return q.t < 0.3 || q.t > VARER.rull - 0.3 ? 'lurer' : 'rull'; return null; }
  function labb(a, tid) { const q = a.tr; if (q?.n !== 'labb') return null; const v = jevn(Math.min(q.t / 0.22, (VARER.labb - q.t) / 0.22)); return { v, vink: Math.sin(tid * 9) * v }; }
  function knapper() {
    const id = S.valgt; return TRIKS.map(([n, t, b]) => { const l = nr(id, n); return `<button class="knapp leke triks" data-triks="${n}" aria-label="${t}, ${l} av ${KAN} stjerner">${bilde(`${id}-${b}`)}<b>${t}</b><span class="stj">${Array.from({ length: KAN }, (_, i) => `<i class="${i < l ? 'paa' : ''}"></i>`).join('')}</span></button>`; }).join('') + '<button class="ferdig" data-g="ferdig">Ferdig</button>';
  }
  return { start, slutt, be, steg: steg_, form, labb, knapper, VARER };
})();
MORO.splice(1, 0, ['triks', 'Triks', () => bilde(`${S.valgt}-labb`)]);
MORO_GJOR.triks = () => { lukk(); Triks.start(); };
