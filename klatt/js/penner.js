// Pennene, sett fra siden med spissen opp. Spissen får fargen hun har valgt.
const PENNER = [['blyant', 'Blyant'], ['stift', 'Fargestift'], ['tusj', 'Tusj'], ['pensel', 'Pensel'], ['glitter', 'Glitterpenn'], ['visk', 'Viskelær']];
const bland = (a, b, t) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');
function pennSvg(p, f) {
  const m = bland(f, '#0A1F4D', 0.25), l = bland(f, '#ffffff', 0.45);
  const kropp = (c, m, l, y = 66) => `<path d="M12 ${y}H52V170H12Z" fill="${c}"/><path d="M40 ${y}H52V170H40Z" fill="${m}"/><path d="M17 ${y}H23V170H17Z" fill="${l}"/>`;
  const s = {
    blyant: () => `${kropp('#FFC933', '#E79A1C', '#FFE28A', 62)}<path d="M12 62 32 8 52 62Q47 56 42 62 37 56 32 62 27 56 22 62 17 56 12 62Z" fill="#F6D3A8"/><path d="M32 8 52 62Q47 56 42 62 40 58 38 58Z" fill="#DDAE7C"/><path d="M25.300 26 32 8 38.700 26Q32 30 25.300 26Z" fill="${f}"/>`,
    tusj: () => `<path d="M26 22Q26 10 34 8L40 14V40H24Z" fill="${f}"/><path d="M34 8 40 14V40H34Z" fill="${m}"/><path d="M20 38H44L48 66H16Z" fill="#EAF2FD"/><path d="M36 38H44L48 66H38Z" fill="#B9CBE8"/>${kropp(f, m, l)}<path d="M12 100H52V108H12Z" fill="#fff" opacity=".9"/>`,
    pensel: () => `<path d="M32 4C40 20 48 28 45 48H19C16 28 26 22 32 4Z" fill="${f}"/><path d="M32 4C40 20 48 28 45 48H34C40 32 36 18 32 4Z" fill="${m}"/><path d="M17 46H47V80H17Z" fill="#C7D3E8"/><path d="M38 46H47V80H38Z" fill="#8FA2C4"/><path d="M17 54H47V57H17ZM17 68H47V71H17Z" fill="#7487AD"/><path d="M18 80H46Q52 120 50 170H14Q12 120 18 80Z" fill="#2E6FE0"/><path d="M38 80H46Q52 120 50 170H38Z" fill="#1A4BB0"/><path d="M21 84H26Q22 125 23 170H18Q17 120 21 84Z" fill="#7FAEFA"/>`,
    glitter: () => `<path d="M29 12Q32 6 35 12L38 34H26Z" fill="${l}"/><path d="M22 32H42L47 66H17Z" fill="#fff"/><path d="M35 32H42L47 66H37Z" fill="#C9D8F2"/><path d="M12 66H52V170H12Z" fill="#8E5BE8"/><path d="M41 66H52V170H41Z" fill="#6638BE"/><g fill="#FFE28A">${[[20, 80, 3], [31, 92, 4], [22, 108, 2.5], [36, 116, 3], [26, 128, 4], [18, 142, 3], [34, 146, 2.5], [28, 160, 3], [46, 84, 2.5], [47, 106, 3], [45, 132, 2.5], [48, 152, 3]].map(([x, y, r]) => `<path d="M${x} ${y - r * 1.9}L${x + r * 0.6} ${y - r * 0.6} ${x + r * 1.9} ${y} ${x + r * 0.6} ${y + r * 0.6} ${x} ${y + r * 1.9} ${x - r * 0.6} ${y + r * 0.6} ${x - r * 1.9} ${y} ${x - r * 0.6} ${y - r * 0.6}Z"/>`).join('')}</g>`,
    stift: () => `<path d="M20 44 26 16Q32 10 38 16L44 44Z" fill="${f}"/><path d="M33 12Q36 13 38 16L44 44H36Z" fill="${m}"/>${kropp(f, m, l, 44)}<path d="M12 62H52V170H12Z" fill="${bland(f, '#ffffff', 0.8)}"/><path d="M41 62H52V170H41Z" fill="${bland(f, '#C3D2EC', 0.75)}"/><path d="M12 70Q22 64 32 70T52 70V78Q42 84 32 78T12 78Z" fill="${m}"/>`,
    visk: () => `<path d="M12 40Q12 14 32 14T52 40V74H12Z" fill="#FF9DB5"/><path d="M36 14.500Q52 18 52 40V74H41V40Q42 22 36 14.500Z" fill="#E46F90"/>${kropp('#EAF2FD', '#B9CBE8', '#fff', 70)}<path d="M12 84H52V92H12ZM12 98H52V102H12Z" fill="#2E6FE0"/>`,
  };
  return `<svg viewBox="0 0 64 170" aria-hidden="true">${s[p]()}</svg>`;
}
