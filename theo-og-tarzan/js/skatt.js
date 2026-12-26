// Skattejakt: én liten ting ligger og glitrer i stua hver dag. Den blir liggende til den er funnet, så ingenting går tapt.
const SKATTER = ['en perlemorsknapp', 'en blå fjær', 'et spiralskjell', 'en kongle', 'en klinkekule', 'en gullnøkkel', 'en bitte liten lue', 'en sølvbjelle', 'en eikenøtt', 'en hjertestein', 'en trådsnelle', 'en papirstjerne'];
// alle stedene synes når kattene sitter på plassene sine. Bunnen av tingen i rommet, største side, og hvor langt fram den ligger (z, ellers bak alt)
const SKATTESTEDER = [
  { x: 322, y: 696, b: 56 }, { x: 122, y: 237, b: 52 }, { x: 562, y: 706, b: 56 }, { x: 752, y: 517, b: 46 }, { x: 1417, y: 174, b: 38 }, { x: 1625, y: 329, b: 52 }, { x: 1580, y: 453, b: 46 },
  { x: 1705, y: 742, b: 58 }, { x: 690, y: 712, b: 54 }, { x: 330, y: 812, b: 62, z: 812 }, { x: 1052, y: 966, b: 64, z: 966 }, { x: 575, y: 805, b: 60, z: 805 },
];
const Skatt = (() => {
  const dag = (t) => { const d = new Date(t); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
  const antall = (i) => S.moro.skatter.filter((q) => q.i === i).length, ulike = () => new Set(S.moro.skatter.map((q) => q.i)).size;
  function sjekk() { // legger fram dagens skatt når den forrige er funnet og det er blitt en ny dag
    const m = S.moro, d = dag(NAA()); if (m.skatt && (!m.skatt.tatt || m.skatt.dag === d)) { if (!m.skatt.tatt) hent(); return; }
    const faerrest = Math.min(...SKATTER.map((_, i) => antall(i))), valg = SKATTER.map((_, i) => i).filter((i) => antall(i) === faerrest), steder = SKATTESTEDER.map((_, i) => i).filter((i) => i !== m.skatt?.sted);
    m.skatt = { dag: d, i: valg[Math.floor(Math.random() * valg.length)], sted: steder[Math.floor(Math.random() * steder.length)], tatt: false }; hent();
  }
  let bedt = 0; const hent = () => { const n = 'skatt-' + S.moro.skatt.i; if (!Bilder[n] && NAA() - bedt > 8000 && (bedt = NAA())) lastBilde(n).catch(() => {}); };
  const ligger = () => (S.moro.skatt && !S.moro.skatt.tatt && Bilder['skatt-' + S.moro.skatt.i] ? SKATTESTEDER[S.moro.skatt.sted] : null);
  function lag(x, L, h) {
    const g = ligger(); if (!g) return; const n = 'skatt-' + S.moro.skatt.i;
    L.push([g.z ?? 0, () => {
      const im = h.ting(n), f = g.b / Math.max(im.width, im.height), b = im.width * f, hh = im.height * f; x.save(); x.translate(g.x, g.y); x.fillStyle = 'rgba(50,20,40,.32)'; x.beginPath(); x.ellipse(0, -2, b * 0.5, b * 0.12, 0, 0, 7); x.fill(); x.drawImage(im, -b / 2, -hh, b, hh);
      const t = (h.tid % 2.8) / 0.9; if (t < 1 && modus !== 'gjemsel') { const r = Math.sin(t * Math.PI) * 25; x.translate(b * 0.24, -hh * 0.8); x.rotate(t * 0.9); x.shadowColor = '#FFE27A'; x.shadowBlur = 12; x.fillStyle = '#FFFBE6'; x.beginPath(); for (let j = 0; j < 8; j++) { const v = j * 0.785, q = j % 2 ? r * 0.2 : r; x.lineTo(Math.cos(v) * q, Math.sin(v) * q); } x.fill(); } x.restore();
    }]);
  }
  const traff = (p) => { const g = ligger(); return !!g && Math.hypot(p.x - g.x, p.y - (g.y - g.b / 2)) < 56; };
  const neste = () => (ligger() ? '<p>Noe glitrer et sted i stua. Finner du det?</p>' : '<p>Du har funnet dagens skatt. I morgen ligger det en ny i stua.</p>');
  function ta() {
    const g = ligger(), q = S.moro.skatt; if (!g) return; q.tatt = true; q.dag = dag(NAA()); const ny = !antall(q.i); S.moro.skatter.push({ i: q.i, t: NAA() }); Scene.dryss('stjerne', g.x, g.y - 20, 12, { br: 60, ho: 40, v: 220, opp: 90 }); Lyd.spill('dag'); skriv(`Du fant ${SKATTER[q.i]}.`); lagre();
    const n = ulike(), alle = SKATTER.length; dialog(`<div class="funn">${bilde('skatt-' + q.i)}</div><h2>Du fant ${SKATTER[q.i]}!</h2><p>${ny ? (n === alle ? 'Nå har du hele samlingen!' : `Du har ${n} av ${alle} skatter.`) : 'Den har du fra før, så nå har du en til.'}</p><button class="ferdig" data-moro="skatter">Legg i samlingen</button>`);
  }
  function samling() {
    dialog(`<h2>Skattesamlingen</h2>${neste()}<div class="skatter">${SKATTER.map((t, i) => { const a = antall(i), n = t.split(' ').slice(1).join(' '); return `<figure class="${a ? '' : 'mangler'}">${bilde('skatt-' + i)}<figcaption>${a ? n[0].toUpperCase() + n.slice(1) + (a > 1 ? ` × ${a}` : '') : '?'}</figcaption></figure>`; }).join('')}</div><button class="ferdig" data-g="lukk">Lukk</button>`, 'bred');
  }
  const hint = () => { if (!S.moro.skatter.length && ligger()) si('Noe glitrer i stua. Finner du det?', 5000); };
  return { sjekk, lag, traff, ta, samling, hint, ligger };
})();
MORO.splice(1, 0, ['skatter', 'Skatter', () => bilde('skatt-5')]);
MORO_GJOR.skatter = () => Skatt.samling();
