// Lager snittet. Samme seed gir alltid samme biter, så et lagret spill kan bygges opp igjen.
function lagKutt(cols, rows, W, H, seed, form = 'klassisk') {
  let s = (seed % 2147483646) + 1;
  const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  const j = () => (rnd() - 0.5) * 0.07;
  const w = W / cols, h = H / rows, t = 0.1;
  const former = {
    klassisk() {
      const a = j(), b = j(), c = j(), d = j(), e = j();
      return [[0, 0], [0.2, a], [0.5 + b + d, -t + c], [0.5 - t + b, t + c], [0.5 - 2 * t + b - d, 3 * t + c],
        [0.5 + 2 * t + b - d, 3 * t + c], [0.5 + t + b, t + c], [0.5 + b + d, -t + c], [0.8, e], [1, 0]];
    },
    bolge() { // to bølger, som bezierkurver
      const a = 0.13 + rnd() * 0.05, p = [[0, 0]];
      for (let i = 0; i < 4; i++) {
        const x = i / 4, y = i % 2 ? -a : a;
        p.push([x + 0.09, y], [x + 0.16, y], [x + 0.25, 0]);
      }
      return p;
    },
  };
  const kant = (x, y, loddrett, rett) => {
    if (rett) return loddrett ? [[x, y], [x, y + h]] : [[x, y], [x + w, y]];
    const f = rnd() > 0.5 ? 1 : -1;
    return former[form]().map(([p, n]) => loddrett ? [x + n * f * w, y + p * h] : [x + p * w, y + n * f * h]);
  };
  const V = [], L = [];
  for (let r = 0; r <= rows; r++) for (let c = 0; c < cols; c++) V.push(kant(c * w, r * h, false, r === 0 || r === rows));
  for (let r = 0; r < rows; r++) for (let c = 0; c <= cols; c++) L.push(kant(c * w, r * h, true, c === 0 || c === cols));
  const tall = (p) => p.map((n) => n.toFixed(1)).join(' ');
  const strek = (e) => e.length === 2 ? 'L' + tall(e[1]) : 'C' + e.slice(1).map(tall).join(' ');
  const snu = (e) => [...e].reverse();
  const sti = (i) => {
    const c = i % cols, r = (i - c) / cols, topp = V[r * cols + c];
    return 'M' + tall(topp[0]) + strek(topp) + strek(L[r * (cols + 1) + c + 1])
      + strek(snu(V[(r + 1) * cols + c])) + strek(snu(L[r * (cols + 1) + c])) + 'Z';
  };
  return {
    cols, rows, W, H, w, h, antall: cols * rows, sti,
    midt: (i) => ({ x: (i % cols + 0.5) * w, y: (Math.floor(i / cols) + 0.5) * h }),
    erKant: (i) => { const c = i % cols, r = (i - c) / cols; return c === 0 || r === 0 || c === cols - 1 || r === rows - 1; },
  };
}
