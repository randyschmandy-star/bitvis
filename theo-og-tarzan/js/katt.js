// Bildene av kattene, og det som får dem til å leve. Hver positur er ett helt bilde.
// Et rutenett over bildet bøyes i WebGL: bryst som puster, hode som snur seg, ører og hale som rører på seg, pels som følger hånda.
const Bilder = {};
const lastBilde = (n) => new Promise((ok, nei) => { const i = new Image(); i.onload = () => { Bilder[n] = i; ok(i); }; i.onerror = () => nei(new Error(n)); i.src = `img/${n}.webp`; });
const KS = 0.44; // hvor stor en katt er i rommet
const HOYDE = 950; // høyden på en sittende katt før KS

// Hvor ting er i bildene, målt i piksler. cx: midten, fot: gulvet, hals: halsbåndet, oyne: [topp, bunn], ansikt: nesa, ore: der ørene begynner, hale: [x, y] der halen går ut
const SITT = {
  theo: { cx: 331, topp: 32, fot: 1082, hals: 500, oyne: [255, 352], oyeX: [185, 480], ansikt: [331, 370], ore: 200, hale: [555, 885], farge: 0, oye: [243, 417, 298, 38], munn: 437 },
  tarzan: { cx: 343, topp: 42, fot: 1080, hals: 522, oyne: [282, 378], oyeX: [194, 491], ansikt: [343, 395], ore: 205, hale: [574, 915], farge: 1, oye: [249, 431, 323, 41], munn: 458 },
};
// egne bilder av triste og fortvilte katter. Kroppen ligger likt, men øynene sitter litt annerledes
const UTTRYKK = ['sitter', 'trist', 'fortvilt'];
const OYNE = { theo: [SITT.theo.oye, [250, 426, 308, 37], [250, 427, 307, 35]], tarzan: [SITT.tarzan.oye, [257, 443, 328, 40], [255, 445, 320, 41]] };
const oyneNaa = (id, u) => { const i = Math.min(1, Math.floor(u)); return OYNE[id][i].map((v, j) => v + (OYNE[id][i + 1][j] - v) * (u - i)); };
// de andre posituren: b er bredden i rommet før KS, cx og fot er andeler av bildet
const POSITUR = { sover: { b: 1045, cx: 0.5, fot: 0.985 }, gaar: { b: 1060, cx: 0.5, fot: 0.975 }, hopper: { b: 1480, cx: 0.5, fot: 0.93 }, lurer: { b: 1330, cx: 0.58, fot: 0.965 }, rull: { b: 1385, cx: 0.46, fot: 0.965 }, bakfra: { b: 520, cx: 0.42, fot: 0.975 } };
// der den løftede poten er i bildet, for vinkingen
const POTE = { theo: [545, 470], tarzan: [55, 480] };
const POSITURER = ['sitter', 'lukket', 'bustete', 'glad', 'trist', 'fortvilt', 'sover', 'gaar1', 'gaar3', 'hopper', 'lurer'];

const BAND = { roed: ['#E0446A', '#A81F4B'], blaa: ['#4B7BEA', '#2A4CB0'], gul: ['#FFCB45', '#D28F0E'], lilla: ['#9A78EC', '#6240BE'], mint: ['#62D2B0', '#2D9C7D'], rosa: ['#FF9CC4', '#E05E94'] };
const heks = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const EGET = { theo: 'roed', tarzan: 'blaa' }; // fargen halsbåndet har i bildene

const Dukke = (() => {
  const B = 1200, H = 1320, NX = 34, NY = 46; let lerret, gl, pr, U, bufN = 0; const tekstur = new Map(), masker = {};
  const VS = `attribute vec2 a;uniform vec2 str,lerr,marg;uniform float sitt,sove,cx,fot,hals,ore,pust,hr,len,oreV,oreH,fase,kraft,maks,sorg,munn,sunk,knip;uniform vec4 oye;uniform vec2 ansikt,hale,se,flytt;uniform vec4 hand;uniform vec2 handR;varying vec2 v;
  void main(){v=a;vec2 p=a*str;
   if(sitt>.5){
    // triste katter: store øyne som heller, bryn opp i midten, munnviker ned og sammensunket kropp
    if(sorg>.001){float ad=abs(p.x-ansikt.x);vec2 o=vec2(p.x<ansikt.x?oye.x:oye.y,oye.z),f=(p-o)/(oye.w*1.25);float n=dot(f,f);
     vec2 z=(p-o)*.13*sorg*exp(-n*n);float yb=oye.z-oye.w-18.;
     z.y-=sorg*17.*exp(-pow((ad-48.)/36.,2.)-pow((p.y-yb)/36.,2.));z.y+=sorg*15.*exp(-pow((ad-140.)/42.,2.)-pow((p.y-yb-22.)/48.,2.));
     z.y+=sorg*13.*exp(-pow((ad-50.)/24.,2.)-pow((p.y-munn)/24.,2.))-sorg*5.*exp(-pow(ad/22.,2.)-pow((p.y-munn)/22.,2.));p+=z;}
    // de triste bildene blunker ved at øynene klemmes sammen
    if(knip>.001){vec2 o=vec2(p.x<ansikt.x?oye.x:oye.y,oye.z),f=(p-o)/(oye.w*1.5);p.y-=(p.y-o.y)*.93*knip*exp(-pow(dot(f,f),3.));}
    // halen
    float wt=smoothstep(hale.x-10.,hale.x+90.,p.x)*smoothstep(hale.y-120.,hale.y,p.y);p+=vec2(cos(fase*.8)*5.,sin(fase-p.x*.012)*11.)*wt*kraft;
    // brystet puster
    float bk=smoothstep(hals-40.,hals+130.,p.y)*(1.-smoothstep(fot-260.,fot-60.,p.y));p.x+=(p.x-cx)*bk*pust*.011*(1.-wt);p.y-=(1.-smoothstep(hals,fot-150.,p.y))*pust*3.2;
    // hodet: ansiktet skyves litt mer enn resten, så det ser ut som det snur seg
    float wh=1.-smoothstep(hals-75.,hals+30.,p.y);vec2 d=(p-ansikt)/vec2(190.,170.);float bu=exp(-dot(d,d)*1.1);
    p+=vec2(se.x*21.,se.y*13.)*bu*wh;p.x+=se.x*7.*wh;
    float t=clamp((ore-p.y)/ore,0.,1.);p.x+=t*t*70.*(p.x<cx?oreV:oreH);p.y+=t*abs(p.x<cx?oreV:oreH)*26.;
    vec2 o=vec2(cx,hals);float c=cos(hr*wh),s=sin(hr*wh);vec2 q=p-o;p=o+vec2(c*q.x-s*q.y,s*q.x+c*q.y)+flytt*wh;
    p.x+=len*(fot-p.y);p.y=fot-(fot-p.y)*(1.-.035*sunk);
   }else if(sove>.5){vec2 d=(p-vec2(.48,.44)*str)/(vec2(.27,.26)*str);float w=exp(-dot(d,d)*1.4);p.y-=(pust+1.)*3.2*w*smoothstep(.62,.35,p.y/str.y);p.x+=(p.x-.48*str.x)*pust*.012*w;
   }else{p.y=fot-(fot-p.y)*(1.+pust*.014);p.x+=sin(fase+p.y*.004)*kraft*2.*(1.-smoothstep(0.,str.x*.3,p.x));}
   // pelsen følger hånda eller børsten
   vec2 e=(p-hand.xy)/handR.x;p+=hand.zw*exp(-dot(e,e)*2.);
   vec2 g=(p+marg)/lerr*2.-1.;gl_Position=vec4(g.x,-g.y,0.,1.);}`;
  const FS = `precision highp float;varying vec2 v;uniform sampler2D A,L,R,G,M;uniform vec2 str,oyne,oyeX,handR;uniform vec4 hand;uniform float sitt,lukk,glad,harM,hals,kanal,byttB,sorg,trist;uniform vec4 oye;uniform vec3 lys,band;
  void main(){vec4 c=texture2D(A,v);vec2 p=v*str;
   if(sitt>.5){
    c=mix(c,texture2D(G,v),glad);
    float ansikt=smoothstep(oyeX.x-30.,oyeX.x+10.,p.x)*(1.-smoothstep(oyeX.y-10.,oyeX.y+30.,p.x))*smoothstep(oyne.x-45.,oyne.x-15.,p.y)*(1.-smoothstep(oyne.y+20.,oyne.y+55.,p.y));
    float lin=mix(oyne.x-14.,oyne.y+14.,lukk),igjen=lukk>.98?1.:sorg>.01?1.-smoothstep(max(lukk<.01?0.:lin,oye.z-oye.w+sorg*(9.+(abs(p.x-(oyeX.x+oyeX.y)*.5)-88.)*.34))-7.,max(lukk<.01?0.:lin,oye.z-oye.w+sorg*(9.+(abs(p.x-(oyeX.x+oyeX.y)*.5)-88.)*.34))+4.,p.y):lukk<.01?0.:lukk>.98?1.:1.-smoothstep(lin-9.,lin+5.,p.y);
    if(harM>.5){float m=texture2D(M,v).r;c=mix(c,texture2D(R,v),m*(1.-ansikt)*mix(1.,smoothstep(hals+10.,hals+70.,p.y),trist));}
    c=mix(c,texture2D(L,v),igjen*ansikt*(1.-trist));
    if(byttB>.5){float i=smoothstep(hals-60.,hals-25.,p.y)*(1.-smoothstep(hals+45.,hals+75.,p.y));float k=kanal<.5?c.r-max(c.g,c.b):c.b-max(c.r,c.g*.92);k=smoothstep(.07,.2,k)*i;float l=dot(c.rgb,vec3(.4,.4,.2));vec3 n=band*l/${'(kanal<.5?.28:.36)'};c.rgb=mix(c.rgb,min(n,vec3(1.))*c.a,k);}
   }
   vec2 e=(p-hand.xy)/handR.x;c.rgb*=1.+handR.y*.16*exp(-dot(e,e)*3.);
   c.rgb=min(c.rgb*lys,vec3(c.a));gl_FragColor=c;}`;
  function lagTekstur(kilde) {
    const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, kilde);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); return t;
  }
  const hent = (n) => { if (!tekstur.has(n)) tekstur.set(n, lagTekstur(Bilder[n])); return tekstur.get(n); };
  function klar() {
    tekstur.clear(); for (const k in masker) masker[k].t = null; pr = gl.createProgram();
    for (const [t, k] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) { const s = gl.createShader(t); gl.shaderSource(s, k); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(s)); gl.attachShader(pr, s); }
    gl.linkProgram(pr); gl.useProgram(pr); U = new Proxy({}, { get: (o, n) => (n in o ? o[n] : (o[n] = gl.getUniformLocation(pr, n))) });
    const d = []; for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 0], [1, 1], [0, 1]]) d.push((i + a) / NX, (j + b) / NY); bufN = d.length / 2;
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(d), gl.STATIC_DRAW); const a = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.viewport(0, 0, B, H); ['A', 'L', 'R', 'G', 'M'].forEach((n, i) => gl.uniform1i(U[n], i));
  }
  function start() {
    lerret = document.createElement('canvas'); lerret.width = B; lerret.height = H;
    try { gl = lerret.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false }); if (gl) klar(); } catch (e) { console.warn(e); gl = null; }
    lerret.addEventListener('webglcontextlost', (e) => { e.preventDefault(); pr = null; }); lerret.addEventListener('webglcontextrestored', () => { try { klar(); } catch { gl = null; } });
  }
  // masken sier hvor pelsen er bustete: hvit er bustete, svart er glatt
  function maske(id) { return (masker[id] ??= (() => { const c = document.createElement('canvas'); c.width = 90; c.height = 138; return { c, x: c.getContext('2d', { willReadFrequently: true }), ny: true, t: null, andel: 0 }; })()); }
  const fyll = (n, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, hent(n)); };
  // tegner posituren n med (0,0) på gulvet midt under katten
  function tegn(x, id, form, p) {
    const s = form === 'sitter' ? SITT[id] : null, navn = `${id}-${form}`, im = Bilder[navn]; if (!im) return false; const q = POSITUR[form.replace(/\d/, '')], w = im.width, h = im.height;
    const E = s ? HOYDE / (s.fot - s.topp) : q.b / w, cx = s ? s.cx : q.cx * w, fot = s ? s.fot : q.fot * h;
    if (!gl || !pr) { x.drawImage(s && p.apen < 0.3 ? Bilder[id + '-lukket'] : im, -cx * E, -fot * E, w * E, h * E); return true; }
    const MX = s ? 180 : 60, MY = s ? 130 : 60, hd = p.hand, f1 = (n, v) => gl.uniform1f(U[n], v), f2 = (n, a, b) => gl.uniform2f(U[n], a, b);
    fyll(navn, 0); f1('sitt', s ? 1 : 0); f1('sove', form === 'sover' ? 1 : 0); f2('str', w, h); f2('lerr', B, H); f2('marg', MX, MY); f1('cx', cx); f1('fot', fot); f1('pust', p.pust); f1('fase', p.halefase); f1('kraft', p.halekraft);
    gl.uniform3fv(U.lys, p.lys || [1, 1, 1]); f2('handR', 105, hd ? hd.w : 0); gl.uniform4f(U.hand, hd ? cx + hd.x / E : -999, hd ? fot + hd.y / E : -999, hd ? hd.dx * hd.w : 0, hd ? hd.dy * hd.w : 0);
    if (s) {
      // u går fra 0 (vanlig) til 1 (trist) og 2 (fortvilt); imellom tones det ene bildet over i det andre
      const u = Bilder[id + '-fortvilt'] && Bilder[id + '-trist'] ? p.uttrykk || 0 : 0, ui = Math.min(1, Math.floor(u)); if (u > 0) fyll(`${id}-${UTTRYKK[ui]}`, 0);
      fyll(id + '-lukket', 1); fyll(id + '-bustete', 2); fyll(u > 0 ? `${id}-${UTTRYKK[ui + 1]}` : Bilder[id + '-glad'] ? id + '-glad' : navn, 3); const lb = Bilder[id + '-labb'] ? p.labb || 0 : 0; if (lb > 0) { if (u === 0 && Bilder[id + '-glad']) fyll(id + '-glad', 0); fyll(id + '-labb', 3); gl.uniform4f(U.hand, ...POTE[id], (p.vink || 0) * 9, (p.vink || 0) * -13); f2('handR', 120, 0); } const m = maske(id); gl.activeTexture(gl.TEXTURE4);
      if (!m.t) { m.t = lagTekstur(m.c); m.ny = false; } else { gl.bindTexture(gl.TEXTURE_2D, m.t); if (m.ny) { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, m.c); m.ny = false; } }
      f1('hals', s.hals); f1('sorg', (p.sorg || 0) * Math.max(0, 1 - u)); f1('sunk', p.sorg || 0); f1('trist', Math.min(1, u)); f1('knip', (1 - p.apen) * Math.min(1, u)); f1('munn', s.munn); gl.uniform4f(U.oye, ...oyneNaa(id, u)); f1('ore', s.ore); f1('hr', p.hr); f1('len', p.len || 0); f1('oreV', p.oreV); f1('oreH', p.oreH); f2('ansikt', ...s.ansikt); f2('hale', ...s.hale); f2('se', p.sx, p.sy); f2('flytt', 0, p.hy); f2('oyne', ...s.oyne); f2('oyeX', ...s.oyeX);
      f1('lukk', 1 - p.apen); f1('glad', lb > 0 ? lb : u > 0 ? u - ui : p.blid || 0); f1('harM', m.andel > 0.002 && lb < 0.5 ? 1 : 0); f1('kanal', s.farge); const b = p.band?.farge; f1('byttB', b && b !== EGET[id] ? 1 : 0); if (b) gl.uniform3fv(U.band, heks(BAND[b][0]));
    }
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES, 0, bufN);
    const bb = Math.min(B, w + 2 * MX), hh = Math.min(H, h + 2 * MY); x.drawImage(lerret, 0, 0, bb, hh, (-cx - MX) * E, (-fot - MY) * E, bb * E, hh * E); return true;
  }
  return { start, tegn, maske };
})();

// ---- bustete pels: flekker av bustete pels som børstes bort
const Pels = (() => {
  const stoy = (x, y, f) => { const h = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7 + f * 74.7) * 43758.5453; return v - Math.floor(v); }, X = Math.floor(x), Y = Math.floor(y), u = x - X, v = y - Y, s = u * u * (3 - 2 * u), t = v * v * (3 - 2 * v); return (h(X, Y) * (1 - s) + h(X + 1, Y) * s) * (1 - t) + (h(X, Y + 1) * (1 - s) + h(X + 1, Y + 1) * s) * t; };
  const former = {}; // hvilke ruter som er katt
  function form(id) { return (former[id] ??= (() => { const c = document.createElement('canvas'); c.width = 90; c.height = 138; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(Bilder[id + '-sitter'], 0, 0, 90, 138); const d = x.getImageData(0, 0, 90, 138).data, L = []; for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 120) L.push(i); return L; })()); }
  // sett masken så omtrent (1 - glatt) av pelsen er bustete
  function sett(id, bust) {
    const m = Dukke.maske(id), im = m.x.createImageData(90, 138), v = new Float32Array(90 * 138); for (let j = 0; j < 138; j++) for (let i = 0; i < 90; i++) v[j * 90 + i] = stoy(i / 13, j / 13, id === 'theo' ? 1 : 5) * 0.7 + stoy(i / 5, j / 5, 3) * 0.3;
    const L = form(id).map((i) => v[i / 4]).sort((a, b) => a - b), grense = bust <= 0 ? 9 : bust >= 1 ? -9 : L[Math.floor((1 - bust) * (L.length - 1))];
    for (let i = 0; i < v.length; i++) { const a = klem((v[i] - grense) / 0.09 + 0.5, 0, 1) * 255; im.data[i * 4] = im.data[i * 4 + 1] = im.data[i * 4 + 2] = a; im.data[i * 4 + 3] = 255; } m.x.putImageData(im, 0, 0); m.ny = true; maal(id);
  }
  function maal(id) { const m = Dukke.maske(id), d = m.x.getImageData(0, 0, 90, 138).data, L = form(id); let s = 0; for (const i of L) s += d[i]; return (m.andel = s / 255 / L.length); }
  // (lx, ly) i kattens mål. Gir tilbake hvor bustete det var der, og stryker det glattere
  function stryk(id, lx, ly, kraft) {
    const m = Dukke.maske(id), s = SITT[id], E = HOYDE / (s.fot - s.topp), im = Bilder[id + '-sitter'], px = (s.cx + lx / E) / im.width * 90, py = (s.fot + ly / E) / im.height * 138; if (px < 0 || py < 0 || px >= 90 || py >= 138) return 0;
    const var_ = m.x.getImageData(px, py, 1, 1).data[0] / 255, g = m.x.createRadialGradient(px, py, 1, px, py, 13); g.addColorStop(0, `rgba(0,0,0,${kraft})`); g.addColorStop(0.5, `rgba(0,0,0,${kraft * 0.7})`); g.addColorStop(1, 'rgba(0,0,0,0)'); m.x.fillStyle = g; m.x.fillRect(px - 14, py - 14, 28, 28); m.ny = true; return var_;
  }
  return { sett, maal, stryk, andel: (id) => Dukke.maske(id).andel };
})();

// pynt på halsbåndet: bjella er med i bildet, sløyfe og hjerte tegnes oppå den
function pynt(x, b, y) {
  if (!b || !b.pynt || b.pynt === 'bjelle') return; const [c, d] = BAND[b.farge]; x.save(); x.translate(0, y); x.shadowColor = 'rgba(40,10,40,.45)'; x.shadowBlur = 7; x.shadowOffsetY = 4;
  if (b.pynt === 'sloyfe') { x.scale(1.15, 1.15); for (const s of [-1, 1]) { x.save(); x.scale(s, 1); const q = x.createRadialGradient(34, -12, 4, 34, 0, 48); q.addColorStop(0, '#fff'); q.addColorStop(0.18, c); q.addColorStop(1, d); x.fillStyle = q; x.beginPath(); x.moveTo(0, -4); x.bezierCurveTo(24, -40, 66, -36, 64, -6); x.bezierCurveTo(68, 26, 26, 34, 0, 6); x.fill(); x.shadowColor = 'transparent'; x.strokeStyle = 'rgba(50,0,40,.35)'; x.lineWidth = 3; x.beginPath(); x.moveTo(8, 0); x.quadraticCurveTo(30, -8, 48, -14); x.moveTo(8, 4); x.quadraticCurveTo(30, 8, 46, 14); x.stroke(); x.restore(); } const q = x.createRadialGradient(-3, -5, 1, 0, 0, 15); q.addColorStop(0, '#fff'); q.addColorStop(0.3, c); q.addColorStop(1, d); x.fillStyle = q; x.beginPath(); x.ellipse(0, 0, 13, 15, 0, 0, 7); x.fill(); }
  else { x.translate(0, 10); x.scale(1.5, 1.5); const q = x.createRadialGradient(-9, 0, 2, 0, 10, 36); q.addColorStop(0, '#FFFBE2'); q.addColorStop(0.35, '#F8CB4C'); q.addColorStop(1, '#A66A08'); x.fillStyle = q; x.beginPath(); x.moveTo(0, 38); x.bezierCurveTo(-34, 14, -26, -14, -8, -8); x.quadraticCurveTo(-2, -6, 0, 0); x.quadraticCurveTo(2, -6, 8, -8); x.bezierCurveTo(26, -14, 34, 14, 0, 38); x.fill(); }
  x.restore();
}
function skyggeUnder(x, b, h, a = 0.34) { x.save(); x.scale(1, h / b); const g = x.createRadialGradient(0, 0, b * 0.2, 0, 0, b); g.addColorStop(0, `rgba(48,18,30,${a})`); g.addColorStop(1, 'rgba(48,18,30,0)'); x.fillStyle = g; x.fillRect(-b, -b, 2 * b, 2 * b); x.restore(); }
const NOYTRAL = { form: 'sitter', hr: 0, hy: 0, len: 0, apen: 1, blid: 0, sx: 0, sy: 0, oreV: 0, oreH: 0, pust: 0, halefase: 0, halekraft: 1, sorg: 0, uttrykk: 0, taare: 0, tid: 0, band: null, hand: null, lys: null };

// blanke øyne, og tårer som triller nedover kinnene. Følger hodet slik bildet bøyes i Dukke.
function taarer(x, id, p) {
  const s = SITT[id], E = HOYDE / (s.fot - s.topp), [xv, xh, oy, r] = oyneNaa(id, p.uttrykk || 0), n = p.taare;
  x.save(); x.scale(E, E); x.scale(1, 1 - 0.035 * p.sorg); x.translate(0, s.hals - s.fot + p.hy); x.rotate(p.hr); x.translate(-s.cx + p.sx * 20, -s.hals + p.sy * 11);
  for (const [i, ox] of [xv, xh].entries()) {
    const ut = i ? 1 : -1, y0 = oy + r * 1.04;
    if (p.apen > 0.5) { x.save(); x.lineCap = 'round'; x.strokeStyle = `rgba(235,248,255,${0.75 * Math.min(1, n * 2)})`; x.lineWidth = 3 + 5 * n; x.beginPath(); x.arc(ox, oy, r * 0.93, 0.5, Math.PI - 0.5); x.stroke(); x.fillStyle = `rgba(255,255,255,${0.8 * n})`; x.beginPath(); x.ellipse(ox - r * 0.38, oy + r * 0.42, r * 0.17, r * 0.12, -0.4, 0, 7); x.fill(); x.restore(); }
    const takt = 4.6 - 2.6 * n, ant = n > 0.6 && !(p.uttrykk > 1) ? 2 : 1; // det fortvilte bildet har egne tårer
    for (let j = 0; j < ant; j++) {
      const u = ((p.tid + i * takt * 0.43 + j * takt / ant) % takt) / takt, vokser = Math.min(1, u / 0.3), q = Math.max(0, (u - 0.3) / 0.7), ned = q * q * 0.6 + q * 0.4, X = ox + ut * (4 + 30 * Math.sin(ned * 1.5)), Y = y0 + ned * 150, st = (6 + 5 * n) * (0.35 + 0.65 * vokser), a = Math.min(1, n * 3) * (q > 0.82 ? (1 - q) / 0.18 : 1);
      if (q > 0.03) { const g = x.createLinearGradient(0, y0, 0, Y); g.addColorStop(0, 'rgba(225,242,255,0)'); g.addColorStop(1, `rgba(225,242,255,${0.5 * a})`); x.strokeStyle = g; x.lineWidth = st * 0.9; x.lineCap = 'round'; x.beginPath(); x.moveTo(ox + ut * 4, y0); x.quadraticCurveTo(ox + ut * (4 + 34 * ned), y0 + ned * 70, X, Y); x.stroke(); }
      x.save(); x.translate(X, Y); x.scale(st, st); x.globalAlpha = a; const g = x.createRadialGradient(-0.3, 0.1, 0.1, 0, 0.3, 1.35); g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(0.45, 'rgba(190,226,250,.8)'); g.addColorStop(1, 'rgba(92,150,205,.85)'); x.fillStyle = g; x.beginPath(); x.moveTo(0, -1.5); x.bezierCurveTo(0.35, -0.7, 1, -0.2, 1, 0.45); x.arc(0, 0.45, 1, 0, Math.PI); x.bezierCurveTo(-1, -0.2, -0.35, -0.7, 0, -1.5); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.ellipse(-0.36, 0.25, 0.2, 0.3, 0.4, 0, 7); x.fill(); x.restore();
    }
  }
  x.restore();
}

// Tegner en katt med gulvet i (0,0), før KS.
function tegnKatt(x, id, q) {
  const p = { ...NOYTRAL, ...q };
  if (p.form === 'sitter') { x.save(); x.translate(20, -14); skyggeUnder(x, 330, 46, 0.5); x.restore(); } else if (p.form !== 'hopper') skyggeUnder(x, p.form === 'sover' ? 430 : 400, 44, 0.42);
  Dukke.tegn(x, id, p.form, p);
  if (p.form === 'sitter' && p.taare > 0.01) taarer(x, id, p);
  if (p.form === 'sitter') { const s = SITT[id], E = HOYDE / (s.fot - s.topp); x.save(); x.transform(1, 0, -p.len, 1, 0, 0); pynt(x, p.band, (s.hals + 70 - s.fot) * E); x.restore(); }
}
// hodet i en sirkel med midten i (cx, cy)
function portrett(x, id, cx, cy, r, q = {}) {
  const s = SITT[id], k = 1.96 * r / 510, E = HOYDE / (s.fot - s.topp), p = { ...NOYTRAL, ...q };
  x.save(); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.clip(); x.translate(cx, cy - 0.95 * r + (s.fot - s.topp + 20) * k); x.scale(k / E, k / E); Dukke.tegn(x, id, 'sitter', p); if (p.taare > 0.01) taarer(x, id, p); x.restore();
}
