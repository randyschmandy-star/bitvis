// Gåtene som åpner seg i et vindu over rommet. Rommene kaller dem med sine egne svar og tekster.
const FARGER=[['rød','#D8402F'],['gul','#F2C230'],['blå','#2F7FCB'],['grønn','#3E9B4F'],['lilla','#8A5FC0'],['oransje','#E8803A']];
const BLEKK='stroke="#2B2B44" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
const svgPunkt=(svg,e)=>{const p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(svg.getScreenCTM().inverse())};
const tekstAv=t=>typeof t==='function'?t():t;
const knappEl=(klasse,html,ved,navn)=>{const b=document.createElement('button');b.type='button';b.className=klasse;b.innerHTML=html;if(navn)b.setAttribute('aria-label',navn);b.onclick=()=>ved(b);return b};

// Fargeknapper som bytter farge når de trykkes
function fargelas({navn='Fargelås',intro,riktig,feil,ok,over=''}){
  si(intro);const a=ark(`<h1>${navn}</h1>${over}<p>Trykk på knappene for å bytte farge.</p><div class="rad"></div><button class="stor" type="button">Prøv</button>`),rad=a.querySelector('.rad');
  S.farge.forEach((_,i)=>{const b=document.createElement('button');b.type='button';b.className='farge';const vis=()=>{const n=S.farge[i];b.style.background=n<0?'#fff':FARGER[n][1];b.setAttribute('aria-label',`Knapp ${i+1}: ${n<0?'ingen farge':FARGER[n][0]}`)};vis();b.onclick=()=>{S.farge[i]=(S.farge[i]+1)%6;Lyd('trykk');vis()};rad.append(b)});
  a.querySelector('.stor').onclick=()=>{if(S.farge.every((n,i)=>n===riktig[i])){lukk();ok()}else{rist(rad);si(tekstAv(feil))}};
}
// Tall som snus opp og ned. merker: små bilder over hvert tall
function sifferlas({navn,intro,kode,feil,ok,over='',merker=[],knapp='Åpne'}){
  si(intro);const pil=d=>`<svg viewBox="0 0 40 24" aria-hidden="true"><path d="${d}"/></svg>`;
  const a=ark(`<h1>${navn}</h1>${over}<div class="rad"></div><button class="stor" type="button">${knapp}</button>`),rad=a.querySelector('.rad');
  S.siffer.forEach((_,i)=>{const d=document.createElement('div');d.className='siffer';d.innerHTML=`${merker[i]||''}<button type="button" aria-label="Tall ${i+1} opp">${pil('M6 18L20 5l14 13')}</button><b>${S.siffer[i]}</b><button type="button" aria-label="Tall ${i+1} ned">${pil('M6 6l14 13L34 6')}</button>`;
    const[o,n]=d.querySelectorAll('button'),snu=k=>{S.siffer[i]=(S.siffer[i]+k+10)%10;d.querySelector('b').textContent=S.siffer[i];Lyd('trykk')};o.onclick=()=>snu(1);n.onclick=()=>snu(9);rad.append(d)});
  a.querySelector('.stor').onclick=()=>{if(S.siffer.every((n,i)=>n===kode[i])){lukk();ok()}else{rist(rad);si(tekstAv(feil))}};
}
// Bytt plass: trykk på én, så på en annen. rekke er lista som endres, vis(ting) gir bildet
function bytteplass({navn,intro,forklaring,klasse,rekke,riktig,vis,navnPaa,feil,ok}){
  si(intro);const a=ark(`<h1>${navn}</h1>${forklaring}<p class="slik">Trykk på to av dem, så bytter de plass.</p><div class="bytt ${klasse}"></div><button class="stor" type="button">Ferdig</button>`),boks=a.querySelector('.bytt');let valgt=-1;
  const tegnOpp=()=>boks.replaceChildren(...rekke.map((t,i)=>{const b=knappEl('plass'+(i===valgt?' valgt':''),vis(t),()=>{Lyd('trykk');if(valgt<0)valgt=i;else{[rekke[valgt],rekke[i]]=[rekke[i],rekke[valgt]];valgt=-1;lagre()}tegnOpp()},navnPaa(t));return b}));tegnOpp();
  a.querySelector('.stor').onclick=()=>{if(rekke.every((t,i)=>t===riktig[i])){lukk();ok()}else{rist(boks);si(feil)}};
}
// Spill tonene i riktig rekkefølge
function xylofon({riktig,intro,feil,ok}){
  si(intro);const a=ark('<h1>Xylofon</h1><div class="prikkrad"></div><div class="xylofon"></div>'),rad=a.querySelector('.prikkrad'),F=[0,1,3,2,4].map(n=>FARGER[n]);let spilt=[],laast=false;
  const vis=()=>rad.innerHTML=riktig.map((_,i)=>`<i style="background:${i<spilt.length?F[spilt[i]][1]:'#fff'}"></i>`).join('');vis();
  a.querySelector('.xylofon').append(...F.map(([n,g],i)=>{const b=knappEl('plate','',()=>{if(laast)return;note(i);spilt.push(i);vis();if(spilt.length<riktig.length)return;laast=true;const bra=spilt.every((x,j)=>x===riktig[j]);
    setTimeout(()=>{if(!a.contains(rad))return;if(bra){lukk();ok()}else{rist(rad);si(feil);spilt=[];laast=false;setTimeout(vis,350)}},650)},'Tone '+n);b.style.background=g;b.style.height=`calc(${300-i*32}*var(--u))`;return b}));
}
// Klokke med visere, en halvtime av gangen. S.tid er halvtimer fra tolv
function klokke({intro,riktig,feil,ok}){
  si(intro);const tall=Array.from({length:12},(_,i)=>{const v=(i+1)*Math.PI/6;return`<text x="${(Math.sin(v)*98).toFixed(1)}" y="${(12-Math.cos(v)*98).toFixed(1)}" text-anchor="middle" font-size="34" fill="#2B2B44">${i+1}</text>`}).join('');
  const a=ark(`<h1>Klokke</h1><div class="rad midt"><button class="pil" type="button" aria-label="Skru tilbake"><svg viewBox="0 0 40 40"><path d="M25 7L11 20l14 13"/></svg></button><svg class="skive" viewBox="-135 -135 270 270"><circle r="128" fill="#C98140" ${BLEKK}/><circle r="116" fill="#FFF9E8" ${BLEKK}/>${tall}<path id="lille" d="M0 8V-56" stroke="#C9372C" stroke-width="12" stroke-linecap="round"/><path id="store" d="M0 10V-88" stroke="#2B2B44" stroke-width="8" stroke-linecap="round"/><circle r="9" fill="#2B2B44"/></svg><button class="pil" type="button" aria-label="Skru fram"><svg viewBox="0 0 40 40"><path d="M15 7l14 13-14 13"/></svg></button></div><button class="stor" type="button">Ferdig</button>`);
  const vis=()=>{$('lille').setAttribute('transform',`rotate(${S.tid*15})`);$('store').setAttribute('transform',`rotate(${S.tid*180})`)};vis();
  a.querySelectorAll('.pil').forEach((b,i)=>b.onclick=()=>{S.tid=(S.tid+(i?1:23))%24;Lyd('trykk');vis();lagre()});
  a.querySelector('.stor').onclick=()=>{if(S.tid===riktig){lukk();ok()}else{rist(a.querySelector('.skive'));si(tekstAv(feil))}};
}
// Små tegn til mønstre
const TEGN={stjerne:'<path d="M0 -36L10 -12L36 -11L16 6L23 31L0 17L-23 31L-16 6L-36 -11L-10 -12Z" fill="#F2C230"/>',maane:'<path d="M10 -34A35 35 0 1 0 32 16A29 29 0 0 1 10 -34Z" fill="#9CC8FA"/>',hjerte:'<path d="M0 32C-46 0 -34 -32 -14 -30Q-3 -28 0 -16Q3 -28 14 -30C34 -32 46 0 0 32Z" fill="#E88AA6"/>',sopp:'<path d="M-9 0H9L11 28H-11Z" fill="#FFF4E0"/><path d="M-32 4Q-30 -30 0 -30Q30 -30 32 4Q0 12 -32 4Z" fill="#D8402F"/>'};
const tegnSvg=n=>`<svg viewBox="-42 -42 84 84" ${BLEKK}>${TEGN[n]||''}</svg>`;
// Hva kommer nå? Hver rad mangler det siste tegnet
function monster({navn,intro,rader,feil,ok}){
  si(intro);const N=Object.keys(TEGN),a=ark(`<h1>${navn}</h1><p class="slik">Trykk på en gul rute til riktig bilde kommer.</p><div class="monster"></div><button class="stor" type="button">Prøv</button>`),boks=a.querySelector('.monster');
  rader.forEach((r,i)=>{const d=document.createElement('div');d.innerHTML=r.vis.map(tegnSvg).join('');const vis=()=>{b.innerHTML=S.monster[i]<0?'<b>?</b>':tegnSvg(N[S.monster[i]]);b.setAttribute('aria-label',S.monster[i]<0?'Velg tegn':N[S.monster[i]])},b=knappEl('tegnvalg','',()=>{S.monster[i]=(S.monster[i]+1)%N.length;Lyd('trykk');vis()});vis();d.append(b);boks.append(d)});
  a.querySelector('.stor').onclick=()=>{if(rader.every((r,i)=>N[S.monster[i]]===r.svar)){lukk();ok()}else{rist(boks);si(feil)}};
}
// Rør rundt i gryta med fingeren
function ror({intro,runder,farge,ok}){
  si(intro);const a=ark(`<h1>Rør i gryta</h1><svg id="ror" viewBox="-200 -170 400 340" role="img" aria-label="Gryta"><circle r="158" fill="#3B3B52" ${BLEKK}/><circle r="138" fill="${farge}" ${BLEKK}/><g id="virvel" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".6"><path d="M-90 0A90 90 0 0 1 0 -90M90 0A90 90 0 0 1 0 90M-48 0A48 48 0 0 1 0 -48M48 0A48 48 0 0 1 0 48"/></g><g id="sleiv"><path d="M0 0L95 -120" stroke="#2B2B44" stroke-width="24" stroke-linecap="round"/><path d="M0 0L95 -120" stroke="#C98140" stroke-width="17" stroke-linecap="round"/><ellipse rx="26" ry="20" fill="#A8642F" ${BLEKK}/></g></svg><div class="prikkrad"></div>`),svg=$('ror'),rad=a.querySelector('.prikkrad');
  let sum=0,sist=null,ferdigRort=false;const vis=v=>{$('sleiv').setAttribute('transform',`translate(${Math.cos(v)*88} ${Math.sin(v)*88})`);$('virvel').setAttribute('transform',`rotate(${sum*57.3})`);rad.innerHTML=Array.from({length:runder},(_,i)=>`<i style="background:${Math.abs(sum)>=(i+1)*6.283?'#8EDB9C':'#fff'}"></i>`).join('')};vis(-.6);
  svg.addEventListener('pointerdown',e=>{e.preventDefault();try{svg.setPointerCapture(e.pointerId)}catch(x){}const p=svgPunkt(svg,e);sist=Math.atan2(p.y,p.x);vis(sist)});
  svg.addEventListener('pointermove',e=>{if(sist===null||ferdigRort)return;const p=svgPunkt(svg,e);if(Math.hypot(p.x,p.y)<18)return;const v=Math.atan2(p.y,p.x);let d=v-sist;if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;const for_=Math.floor(Math.abs(sum)/6.283);sum+=d;sist=v;vis(v);if(Math.floor(Math.abs(sum)/6.283)>for_)Lyd('bit');if(Math.abs(sum)>=runder*6.283){ferdigRort=true;setTimeout(()=>{if(svg.isConnected){lukk();ok()}},400)}});
  for(const n of['pointerup','pointercancel'])svg.addEventListener(n,()=>sist=null);
}
// Ballene flytter seg bort fra fingeren. Under dem ligger det noe
function ballbasseng({intro,bilde:skatt,ok}){
  si(intro);ark('<h1>Ballbasseng</h1><svg id="baller" viewBox="-250 -205 500 410" role="img" aria-label="Baller"></svg>');const svg=$('baller'),R=196,mal=[74,58];
  svg.innerHTML=`<circle r="${R+4}" fill="#2F7FCB" ${BLEKK}/><circle r="${R-10}" fill="#9CC8FA" ${BLEKK}/><image href="${url(skatt)}" x="${mal[0]-42}" y="${mal[1]-42}" width="84" height="84"/>`;
  const B=[];for(let r=0,i=0;r<8;r++)for(let k=0;k<(r?r*6:1);k++,i++){const v=k/(r?r*6:1)*6.283+r*.35;B.push({x:Math.cos(v)*r*24.5,y:Math.sin(v)*r*24.5})}
  B.forEach((b,i)=>{b.el=document.createElementNS('http://www.w3.org/2000/svg','circle');b.el.setAttribute('r',18);b.el.setAttribute('fill',FARGER[(i*5+Math.floor(i/6))%6][1]);b.el.setAttribute('stroke','#2B2B44');b.el.setAttribute('stroke-width',2.5);svg.append(b.el)});
  const vis=()=>B.forEach(b=>{b.el.setAttribute('cx',b.x);b.el.setAttribute('cy',b.y)}),synlig=()=>B.every(b=>Math.hypot(b.x-mal[0],b.y-mal[1])>34);vis();
  const dytt=p=>{for(const b of B){let dx=b.x-p.x,dy=b.y-p.y,l=Math.hypot(dx,dy)||1;if(l<62){b.x=p.x+dx/l*62;b.y=p.y+dy/l*62}l=Math.hypot(b.x,b.y);if(l>R-30){b.x*=(R-30)/l;b.y*=(R-30)/l}}vis()};let nede=false;
  svg.addEventListener('pointerdown',e=>{e.preventDefault();const p=svgPunkt(svg,e);if(synlig()&&Math.hypot(p.x-mal[0],p.y-mal[1])<48){lukk();ok();return}nede=true;try{svg.setPointerCapture(e.pointerId)}catch(x){}Lyd('trykk');dytt(p)});
  svg.addEventListener('pointermove',e=>{if(nede)dytt(svgPunkt(svg,e))});for(const n of['pointerup','pointercancel'])svg.addEventListener(n,()=>nede=false);
}
// Dra en ledning fra hver farge til samme farge på den andre siden
function ledninger({intro,feil,ok}){
  si(intro);ark('<h1>Ledninger</h1><svg id="ledn" viewBox="0 0 640 390" role="img" aria-label="Ledninger"></svg>');const svg=$('ledn'),V=[0,2,1,3,4],H=[1,4,0,3,2],yy=i=>45+i*75;let klare=[],d=null;
  const bane=(x1,y1,x2,y2)=>`M${x1} ${y1}C${(x1+x2)/2} ${y1} ${(x1+x2)/2} ${y2} ${x2} ${y2}`,strek=(b,g)=>`<path d="${b}" fill="none" stroke="#2B2B44" stroke-width="20" stroke-linecap="round"/><path d="${b}" fill="none" stroke="${g}" stroke-width="13" stroke-linecap="round"/>`;
  const tegnOpp=()=>{svg.innerHTML=`<rect x="6" y="6" width="628" height="378" rx="18" fill="#26305E" ${BLEKK}/>`+klare.map(g=>strek(bane(70,yy(V.indexOf(g)),570,yy(H.indexOf(g))),FARGER[g][1])).join('')+(d?strek(bane(70,yy(V.indexOf(d.g)),d.x,d.y),FARGER[d.g][1]):'')+[[V,70],[H,570]].map(([l,x])=>l.map((g,i)=>`<circle cx="${x}" cy="${yy(i)}" r="29" fill="#DDE3F7" ${BLEKK}/><circle cx="${x}" cy="${yy(i)}" r="19" fill="${FARGER[g][1]}" ${BLEKK}/>`).join('')).join('')};tegnOpp();
  svg.addEventListener('pointerdown',e=>{e.preventDefault();const p=svgPunkt(svg,e),i=V.findIndex((g,i)=>!klare.includes(g)&&Math.hypot(p.x-70,p.y-yy(i))<48);if(i<0||d)return;d={g:V[i],x:p.x,y:p.y,id:e.pointerId};try{svg.setPointerCapture(e.pointerId)}catch(x){}Lyd('trykk');tegnOpp()});
  svg.addEventListener('pointermove',e=>{if(!d||e.pointerId!==d.id)return;const p=svgPunkt(svg,e);d.x=p.x;d.y=p.y;tegnOpp()});
  for(const n of['pointerup','pointercancel'])svg.addEventListener(n,e=>{if(!d||e.pointerId!==d.id)return;const i=H.findIndex((_,i)=>Math.hypot(d.x-570,d.y-yy(i))<48),g=d.g;d=null;if(i>=0&&H[i]===g){klare.push(g);Lyd('bit')}else if(i>=0){si(feil);Lyd('feil')}tegnOpp();if(klare.length===5)setTimeout(()=>{if(svg.isConnected){lukk();ok()}},500)});
}
// Lag et program av piler, så går roboten. #: vegg, R: robot, K: mål
function robotkode({intro,brett,maks,bildeR,bildeK,krasj,ikkeframme,ok}){
  si(intro);const P={h:[1,0,'M8 20H31M21 9l11 11-11 11'],v:[-1,0,'M32 20H9M19 9L8 20l11 11'],o:[0,-1,'M20 32V9M9 19L20 8l11 11'],n:[0,1,'M20 8V31M9 21l11 11 11-11']},pil=k=>`<svg viewBox="0 0 40 40"><path d="${P[k][2]}"/></svg>`,D=62;
  const a=ark(`<h1>Styr roboten</h1><p class="slik">Én pil er ett skritt. Legg alle pilene etter hverandre, og trykk på Kjør.</p><div class="kode"><svg id="brett" viewBox="-3 -3 ${brett[0].length*D+6} ${brett.length*D+6}"></svg><div class="kodehoyre"><div class="piler"></div><div class="kol"><button class="stor" id="kjor" type="button">Kjør</button><button class="stor lys" id="angre" type="button">Ta bort én</button></div></div></div><div class="program"></div>`);
  let start,mal,kjorer=false;brett.forEach((r,y)=>[...r].forEach((t,x)=>{if(t==='R')start=[x,y];if(t==='K')mal=[x,y]}));let pos=[...start],aktiv=-1;const prog=[];
  $('brett').innerHTML=brett.map((r,y)=>[...r].map((t,x)=>`<rect x="${x*D}" y="${y*D}" width="${D}" height="${D}" fill="${t==='#'?'#5C6796':'#DDE3F7'}" ${BLEKK}/>`+(t==='#'?`<path d="M${x*D+14} ${y*D+14}l34 34M${x*D+48} ${y*D+14}l-34 34" stroke="#26305E" stroke-width="5" stroke-linecap="round"/>`:'')).join('')).join('')+`<image href="${url(bildeK)}" x="${mal[0]*D+5}" y="${mal[1]*D+5}" width="52" height="52"/><image id="rob" href="${url(bildeR)}" x="3" y="3" width="56" height="56"/>`;
  const vis=()=>{$('rob').style.transform=`translate(${pos[0]*D}px,${pos[1]*D}px)`;a.querySelector('.program').innerHTML=Array.from({length:maks},(_,i)=>`<i class="${i===aktiv?'naa':''}">${prog[i]?pil(prog[i]):''}</i>`).join('')};vis();
  for(const k of['o','v','n','h']){const b=knappEl('pil p'+k,pil(k),()=>{if(kjorer||prog.length>=maks)return;Lyd('trykk');prog.push(k);vis()},{o:'Opp',v:'Venstre',n:'Ned',h:'Høyre'}[k]);a.querySelector('.piler').append(b)}
  $('angre').onclick=()=>{if(kjorer||!prog.length)return;Lyd('trykk');prog.pop();vis()};
  $('kjor').onclick=()=>{if(kjorer||!prog.length)return;kjorer=true;pos=[...start];let i=0;const slutt=t=>{si(t);rist(a.querySelector('.program'));setTimeout(()=>{if(!$('rob'))return;pos=[...start];aktiv=-1;kjorer=false;vis()},900)};
    const steg=()=>{if(!a.contains($('rob')))return;if(pos[0]===mal[0]&&pos[1]===mal[1]){lukk();ok();return}if(i>=prog.length)return slutt(ikkeframme);aktiv=i;const[dx,dy]=P[prog[i++]],n=[pos[0]+dx,pos[1]+dy],t=(brett[n[1]]||'')[n[0]];if(!t||t==='#'){vis();return slutt(krasj)}pos=n;Lyd('steg');vis();setTimeout(steg,420)};steg()};
}
