// Bakgrunnene: vegg, gulv, lamper og disk, tilpasset skjermen.
const vegg2 = (stil, x, y, w, h) => {
  const v = STIL.vegg[stil], i = id(), m = {
    striper: ['120', '120', `<rect width="60" height="120" fill="${v.b}"/>`],
    prikker: ['60', '60', `<circle cx="15" cy="15" r="7" fill="${v.b}"/><circle cx="45" cy="45" r="7" fill="${v.b}"/>`],
    ruter: ['80', '80', `<path d="M40 0L80 40L40 80L0 40Z" fill="${v.b}"/>`],
    hjerter: ['90', '90', g(10, 8, 0.28, `<path d="${HJ}" fill="${v.b}"/>`) + g(55, 53, 0.28, `<path d="${HJ}" fill="${v.b}"/>`)],
    stjerner: ['120', '120', `<g fill="${v.b}"><path d="M30 18L34 27L43 31L34 35L30 44L26 35L17 31L26 27Z"/><circle cx="88" cy="40" r="4"/><path d="M84 78L87 85L94 88L87 91L84 98L81 91L74 88L81 85Z"/><circle cx="28" cy="96" r="3"/></g>`],
  }[v.m];
  return `<pattern id="${i}" width="${m[0]}" height="${m[1]}" patternUnits="userSpaceOnUse">${m[2]}</pattern><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${v.a}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${i})"/>`;
};
const gulv2 = (stil, w, y, h) => {
  const v = STIL.gulv[stil]; let o = `<rect y="${y}" width="${w}" height="${h}" fill="${v.a}"/>`;
  if (stil === 'tre') { for (let r = 0, yy = y; r < 6; r++) { const hh = h * (0.1 + r * 0.03); o += `<path d="M0 ${yy + hh}H${w}" stroke="#B9783C" stroke-width="3"/>`; for (let x = (r * 170) % 300; x < w; x += 300) o += `<path d="M${x} ${yy}V${yy + hh}" stroke="#B9783C" stroke-width="3"/>`; if (r % 2) o += `<rect y="${yy}" width="${w}" height="${hh}" fill="${v.b}" opacity=".5"/>`; yy += hh; } }
  else { const rad = [0, 0.16, 0.38, 0.66, 1]; for (let r = 0; r < 4; r++) for (let c = -12; c < 12; c++) if ((r + c) % 2 === 0) { const t = rad[r], b = rad[r + 1], s1 = 78 * (1 + t * 0.9), s2 = 78 * (1 + b * 0.9), m = w / 2; o += `<path d="M${m + c * s1} ${y + t * h}H${m + (c + 1) * s1}L${m + (c + 1) * s2} ${y + b * h}H${m + c * s2}Z" fill="${v.b}"/>`; } }
  return `${o}<rect y="${y - 22}" width="${w}" height="22" fill="#fff"/><rect y="${y - 4}" width="${w}" height="4" fill="#CFC6F1"/>`;
};
const lampe2 = (stil, x, y, s) => { const [a, b] = STIL.lys[stil].f; return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -900V70" stroke="#4B35A6" stroke-width="5"/><path d="M-58 126C-54 86 -28 66 0 66C28 66 54 86 58 126Z" fill="${a}"/><path d="M14 68C38 74 54 92 58 126H24C28 102 24 82 14 68Z" fill="${b}"/><ellipse cx="0" cy="127" rx="58" ry="9" fill="#FFF0C2"/></g>`; };
const disk2 = (w, y, h) => `<rect y="${y + 34}" width="${w}" height="${Math.max(0, h - 34)}" fill="#6B4CC6"/><rect y="${y}" width="${w}" height="36" fill="#EBA863"/><rect y="${y}" width="${w}" height="9" fill="#F9CB90"/><rect y="${y + 36}" width="${w}" height="12" fill="#4B35A6"/>`;
const fliser2 = (w, h) => { let o = `<rect width="${w}" height="${h}" fill="#E4E1FE"/>`; for (let y = 0, r = 0; y < h; y += 62, r++) for (let x = -62, k = 0; x < w; x += 124, k++) o += `<rect x="${x + (r % 2 ? 62 : 0) + 3}" y="${y + 3}" width="118" height="56" rx="6" fill="${(k * 2 + r * 3) % 7 === 2 ? '#D3CBFA' : '#F0EEFF'}"/>`; return o; };
const markise = (w, y, h) => { const n = Math.max(6, Math.round(w / 74)), b = w / n; let o = ''; for (let i = 0; i < n; i++) o += `<path d="M${i * b} ${y}H${(i + 1) * b}V${y + h}A${b / 2} ${b / 2} 0 0 1 ${i * b} ${y + h}Z" fill="${i % 2 ? '#fff' : '#F78FB5'}"/>`; return o; };
const fullSvg = (w, h, inn, x = '') => `<svg class="full" aria-hidden="true" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" ${x}>${inn}</svg>`;
