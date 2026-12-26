// Alt lagres på enheten, i to kopier. Er den ene ødelagt, brukes den andre.
const NOKKEL = 'theo-og-tarzan';
let S;
const Lager = {
  gyldig: (d) => d && d.v === 1 && Number.isFinite(d.sist) && d.katter?.theo && d.katter?.tarzan && Array.isArray(d.sand),
  hent(naa) {
    let best = null;
    for (const n of [NOKKEL, NOKKEL + '-2']) { try { const d = JSON.parse(localStorage.getItem(n)); if (this.gyldig(d) && (!best || d.sist > best.sist)) best = d; } catch { /* prøv neste */ } }
    const ny = nyttSpill(naa); if (!best) return ny;
    const ut = { ...ny, ...best, moro: { ...ny.moro, ...best.moro }, katter: {} };
    for (const id of IDER) { ut.katter[id] = { ...ny.katter[id], ...best.katter[id] }; for (const b of [...BEHOV, 'venn', 'x', 'y', 'sidenDo']) if (!Number.isFinite(ut.katter[id][b])) ut.katter[id][b] = ny.katter[id][b]; }
    return ut;
  },
  n: 0,
  lagre() { try { const d = JSON.stringify(S); localStorage.setItem(NOKKEL, d); if (this.n++ % 5 === 0) localStorage.setItem(NOKKEL + '-2', d); this.feil = false; } catch { this.feil = true; } },
};
