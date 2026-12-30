// Flere gåter: rør, husk rekkefølgen, bildelås, legg på plass, børst fram, vekt, klovneansikt, lysbrytere, speil, stjernebilder og skyvespill.
const NS='http://www.w3.org/2000/svg';
// Punkter langs en buet vegg (kvadratisk kurve)
const bue=(a,m,b,n=8)=>Array.from({length:n},(_,i)=>{const t=i/n,u=1-t;return[u*u*a[0]+2*u*t*m[0]+t*t*b[0],u*u*a[1]+2*u*t*m[1]+t*t*b[1]]});
// Halvmørke over hele rommet
function morke(styrke=.26){c.save();c.fillStyle=`rgba(24,28,70,${styrke})`;c.beginPath();ROM.vegg.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill();c.restore()}
const lukkHvis=(el,ok,ms=600)=>setTimeout(()=>{if(el.isConnected){lukk();ok()}},ms);

// Snu rørene så vannet renner fra venstre til høyre. S.ror er hvor mange kvarte omdreininger hver bit har
function rorgate({intro,ok}){
  const TYPE='ILIL'+'LILL'+'ILLL',K=4,D=100,SIDER={I:[[3,1],[0,2],[3,1],[0,2]],L:[[0,1],[1,2],[2,3],[3,0]]},D4=[[0,-1],[1,0],[0,1],[-1,0]];
  si(intro);const a=ark(`<h1>Rør</h1><svg id="rorene" class="tavle" viewBox="-46 -6 492 312" role="img" aria-label="Rør"></svg>`),svg=$('rorene');let ferdig2=false;
  const vaate=()=>{const v=new Set();let i=0,fra=3;for(let n=0;n<12;n++){const s=SIDER[TYPE[i]][S.ror[i]%4];if(!s.includes(fra))return[v,false];v.add(i);const ut=s[0]===fra?s[1]:s[0];if(i===11&&ut===1)return[v,true];const x=i%K+D4[ut][0],y=Math.floor(i/K)+D4[ut][1];if(x<0||x>=K||y<0||y>2)return[v,false];i=y*K+x;fra=(ut+2)%4;if(v.has(i))return[v,false]}return[v,false]};
  const ro=(d,g)=>`<path d="${d}" fill="none" stroke="#2B2B44" stroke-width="38"/><path d="${d}" fill="none" stroke="${g}" stroke-width="30"/>`;
  const tegnOpp=()=>{const[v,fram]=vaate(),BLAA='#5DA5E0',GRAA='#C9CFDC';svg.innerHTML=ro('M-46 50H0',BLAA)+ro('M400 250H446',fram?BLAA:GRAA)+[...TYPE].map((t,i)=>{const x=i%K*D,y=Math.floor(i/K)*D,g=v.has(i)?BLAA:GRAA;return`<g data-i="${i}" transform="translate(${x} ${y})"><rect x="2" y="2" width="96" height="96" rx="8" fill="#EAF4F0" stroke="#2B2B44" stroke-width="3"/><g transform="rotate(${S.ror[i]*90} 50 50)">${t==='I'?ro('M2 50H98',g):ro('M50 2V50H98',g)}</g></g>`}).join('');return fram};tegnOpp();
  svg.addEventListener('pointerdown',e=>{e.preventDefault();const p=svgPunkt(svg,e),x=Math.floor(p.x/D),y=Math.floor(p.y/D);if(ferdig2||x<0||y<0||x>=K||y>2)return;const i=y*K+x;S.ror[i]=(S.ror[i]+1)%4;Lyd('trykk');lagre();if(tegnOpp()){ferdig2=true;Lyd('plask');lukkHvis(svg,ok,900)}});
}
// Hør og husk: rekka blir lengre for hver runde
function gjenta({navn,intro,rekke,forste=3,farger=[0,1,3,2],bra,feil,ok}){
  si(intro);const a=ark(`<h1>${navn}</h1><div class="prikkrad"></div><div class="gjenta"></div><button class="stor lys" type="button">Spill igjen</button>`),rad=a.querySelector('.prikkrad');let n=forste,svart=0,spiller=false,nr=0;
  const vis=()=>rad.innerHTML=Array.from({length:rekke.length},(_,i)=>`<i style="background:${i<n?(i<svart?'#8EDB9C':'#fff'):'#C9CFDC'}"></i>`).join('');vis();
  const K=farger.map((g,i)=>{const b=knappEl('tone','',()=>{if(spiller)return;note(i);blink(b);if(rekke[svart]!==i){spiller=true;rist(rad);si(feil);svart=0;vis();setTimeout(vispaa,1500);return}svart++;vis();if(svart<n)return;if(n===rekke.length){spiller=true;Lyd('seier');lukkHvis(rad,ok,900);return}n++;svart=0;spiller=true;si(bra);setTimeout(()=>{vis();vispaa()},1300)},'Tone '+FARGER[g][0]);b.style.background=FARGER[g][1];return b});a.querySelector('.gjenta').append(...K);
  const blink=b=>{b.classList.add('lyser');setTimeout(()=>b.classList.remove('lyser'),330)};
  const vispaa=()=>{if(!rad.isConnected)return;spiller=true;const min=++nr;rekke.slice(0,n).forEach((t,i)=>setTimeout(()=>{if(rad.isConnected&&min===nr){note(t);blink(K[t])}},300+i*560));setTimeout(()=>{if(min===nr)spiller=false},300+n*560)};
  a.querySelector('.stor').onclick=()=>{if(spiller)return;svart=0;vis();vispaa()};setTimeout(vispaa,1900);
}
// Lås med bilder: hver rute bytter bilde. S[felt] er hvilke som er valgt, -1 er tom
function bildelas({navn,intro,over='',bilder,riktig,felt,feil,ok}){
  si(intro);const N=Object.keys(bilder),a=ark(`<h1>${navn}</h1>${over}<div class="rad"></div><button class="stor" type="button">Prøv</button>`),rad=a.querySelector('.rad');
  S[felt].forEach((_,i)=>{const b=knappEl('tegnvalg stort','',()=>{S[felt][i]=(S[felt][i]+1)%N.length;Lyd('trykk');vis()}),vis=()=>{const n=S[felt][i];b.innerHTML=n<0?'<b>?</b>':bilder[N[n]];b.setAttribute('aria-label',`Rute ${i+1}: ${n<0?'tom':N[n]}`)};vis();rad.append(b)});
  a.querySelector('.stor').onclick=()=>{if(S[felt].every((n,i)=>N[n]===riktig[i])){lukk();ok()}else{rist(rad);si(tekstAv(feil))}};
}
// Dra deler til riktig plass. deler: {id,bilde,w,h,x,y,hjem}. har: hvilke jenta har med
function leggpaa({navn,intro,vb,bakgrunn,deler,passet,feil,ok}){
  si(intro);ark(`<h1>${navn}</h1><svg id="legg" class="tavle bred" viewBox="${vb}" role="img" aria-label="${navn}">${bakgrunn}</svg>`);const svg=$('legg');
  const nyDel=d=>{const g=document.createElementNS(NS,'image');g.setAttribute('href',url(d.bilde));g.setAttribute('width',d.w);g.setAttribute('height',d.h);const sett2=(x,y)=>{g.setAttribute('x',x-d.w/2);g.setAttribute('y',y-d.h/2);g._x=x;g._y=y};g.dataset.id=d.id;svg.append(g);if(f(d.id)){sett2(d.x,d.y);return}
    sett2(...d.hjem);let t=null;g.style.cursor='grab';g.addEventListener('pointerdown',e=>{if(f(d.id))return;e.preventDefault();const p=svgPunkt(svg,e);t={id:e.pointerId,x:p.x-g._x,y:p.y-g._y};try{g.setPointerCapture(e.pointerId)}catch(x){}Lyd('trykk')});
    g.addEventListener('pointermove',e=>{if(!t||e.pointerId!==t.id)return;const p=svgPunkt(svg,e);sett2(p.x-t.x,p.y-t.y)});
    const slutt=e=>{if(!t||e.pointerId!==t.id)return;t=null;if(Math.hypot(g._x-d.x,g._y-d.y)<46){sett2(d.x,d.y);mist(d.sekk);sett(d.id);Lyd('bit');if(deler.every(q=>f(q.id)))lukkHvis(svg,ok,900);else si(passet)}else{if(Math.hypot(g._x-d.hjem[0],g._y-d.hjem[1])>60){Lyd('feil');si(feil)}sett2(...d.hjem)}};g.addEventListener('pointerup',slutt);g.addEventListener('pointercancel',slutt)};
  deler.filter(d=>f(d.id)||har(d.sekk)).forEach(nyDel);
}
// Børst bort sanden med fingeren
function borst({intro,bilde:skatt,ok}){
  si(intro);ark('<h1>Sandkasse</h1><div class="sandkasse"><img alt=""><canvas id="sanden" width="560" height="340"></canvas></div>');const k=$('sanden'),x=k.getContext('2d');k.previousElementSibling.src=url(skatt);
  x.fillStyle='#E3C07C';x.fillRect(0,0,560,340);for(let i=0;i<500;i++){x.fillStyle=['#C9A05A','#F0D69B','#B8925A'][i%3];x.fillRect((i*97)%557,(i*61+i*i)%337,3,3)}x.globalCompositeOperation='destination-out';x.lineCap='round';x.lineWidth=74;
  const R=[];for(let a=150;a<=410;a+=26)for(let b=100;b<=240;b+=28)R.push([a,b]);let sist=null,ferdig2=false;const pkt=e=>{const r=k.getBoundingClientRect();return[(e.clientX-r.left)*560/r.width,(e.clientY-r.top)*340/r.height]};
  const dra=e=>{const p=pkt(e);x.beginPath();x.moveTo(...sist);x.lineTo(p[0]+.1,p[1]);x.stroke();const n=Math.ceil(Math.hypot(p[0]-sist[0],p[1]-sist[1])/14)||1;for(let i=0;i<=n;i++){const q=[sist[0]+(p[0]-sist[0])*i/n,sist[1]+(p[1]-sist[1])*i/n];for(const r of R)if(Math.hypot(r[0]-q[0],r[1]-q[1])<36)r.ok=1}sist=p;if(!ferdig2&&R.filter(r=>r.ok).length>R.length*.85){ferdig2=true;Lyd('bit');lukkHvis(k,ok,700)}};
  k.addEventListener('pointerdown',e=>{e.preventDefault();sist=pkt(e);try{k.setPointerCapture(e.pointerId)}catch(x){}Lyd('steg');dra(e)});k.addEventListener('pointermove',e=>{if(sist)dra(e)});for(const n of['pointerup','pointercancel'])k.addEventListener(n,()=>sist=null);
}
// Finn loddene som veier like mye som egget
function vektgate({intro,lodd,mal,lett,tung,ok}){
  si(intro);const a=ark(`<h1>Vekt</h1><svg id="vekta" class="tavle" viewBox="-300 -130 600 270" role="img" aria-label="Skålvekt"></svg><div class="rad loddrad"></div><button class="stor" type="button">Vei</button>`),svg=$('vekta'),paa=new Set();
  const loddSvg=(n,x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><circle cy="-30" r="9" fill="none" stroke="#2B2B44" stroke-width="6"/><path d="M-30 26L-22 -24H22L30 26Z" fill="#7F8AA3" ${BLEKK}/><text y="16" text-anchor="middle" font-size="34" fill="#fff">${n}</text></g>`;
  const vis=vei=>{const s=[...paa].reduce((q,i)=>q+lodd[i],0),v=vei===undefined?0:Math.max(-14,Math.min(14,(s-mal)*3)),r=v*Math.PI/180,X=190,vy=-X*Math.sin(r),hy=X*Math.sin(r);let q=0;
    svg.innerHTML=`<path d="M-14 -70H14L22 120H-22Z" fill="#8F5226" ${BLEKK}/><path d="M-90 124H90" stroke="#2B2B44" stroke-width="16" stroke-linecap="round"/><path d="M${-X} ${vy-60}L${X} ${hy-60}" stroke="#2B2B44" stroke-width="18" stroke-linecap="round"/><path d="M${-X} ${vy-60}L${X} ${hy-60}" stroke="#C9A24A" stroke-width="10" stroke-linecap="round"/><circle cy="-60" r="14" fill="#C9372C" ${BLEKK}/>`+[[-X,vy],[X,hy]].map(([x,y])=>`<path d="M${x} ${y-60}L${x-74} ${y+40}M${x} ${y-60}L${x+74} ${y+40}" ${BLEKK}/><path d="M${x-86} ${y+40}H${x+86}Q${x+60} ${y+74} ${x} ${y+74}Q${x-60} ${y+74} ${x-86} ${y+40}Z" fill="#F2C230" ${BLEKK}/>`).join('')+`<ellipse cx="${-X}" cy="${vy+2}" rx="30" ry="38" fill="#FFF4E0" ${BLEKK}/><circle cx="${-X-9}" cy="${vy-8}" r="6" fill="#74C266"/><circle cx="${-X+10}" cy="${vy+12}" r="8" fill="#74C266"/>`+[...paa].map(i=>loddSvg(lodd[i],X-51+(q++)*34,hy+22,.58)).join('')};
  a.querySelector('.loddrad').append(...lodd.map((n,i)=>knappEl('loddknapp',`<svg viewBox="-36 -44 72 76">${loddSvg(n,0,0,1)}</svg>`,b=>{paa.has(i)?paa.delete(i):paa.add(i);b.classList.toggle('valgt',paa.has(i));Lyd('trykk');vis()},'Lodd '+n)));vis();
  a.querySelector('.stor').onclick=()=>{const s=[...paa].reduce((q,i)=>q+lodd[i],0);vis(1);if(s===mal){Lyd('bit');lukkHvis(svg,ok,900)}else{Lyd('feil');si(s<mal?lett:tung)}};
}
// Klovneansiktet: hatt, hår, kinn og munn
const KLOVN={hatt:['<path d="M-52 -78L0 -176L52 -78Z" fill="#3E9B4F"/><circle cy="-176" r="14" fill="#F2C230"/>','<path d="M-40 -150H40V-84H-40Z" fill="#2F7FCB"/><path d="M-72 -84H72" stroke-width="16"/>','<path d="M-60 -78Q-66 -156 0 -158Q66 -156 60 -78Z" fill="#8A5FC0"/><circle cx="-24" cy="-118" r="9" fill="#F2C230"/><circle cx="22" cy="-104" r="9" fill="#F2C230"/><circle cx="8" cy="-138" r="8" fill="#F2C230"/>'],
  haar:['#E8803A','#3E9B4F','#E88AA6'],kinn:['<circle cx="-54" cy="22" r="15" fill="#E88AA6"/><circle cx="54" cy="22" r="15" fill="#E88AA6"/>','<g transform="translate(-54 22) scale(.55)">'+TEGN.stjerne+'</g><g transform="translate(54 22) scale(.55)">'+TEGN.stjerne+'</g>','<g transform="translate(-54 22) scale(.6)">'+TEGN.hjerte+'</g><g transform="translate(54 22) scale(.6)">'+TEGN.hjerte+'</g>'],
  munn:['<path d="M-40 48Q0 88 40 48Q0 62 -40 48Z" fill="#D8402F"/>','<ellipse cy="58" rx="16" ry="19" fill="#7A1F16"/>','<path d="M-40 46Q0 100 40 46Z" fill="#D8402F"/><path d="M-26 50H26V57H-26Z" fill="#fff"/>']};
const klovnSvg=([h,r,k,m])=>`<svg class="klovn" viewBox="-140 -196 280 310"><g ${BLEKK}><g fill="${KLOVN.haar[r]}"><circle cx="-88" cy="-22" r="38"/><circle cx="88" cy="-22" r="38"/><circle cx="-94" cy="24" r="28"/><circle cx="94" cy="24" r="28"/></g><circle r="92" fill="#FFE4D0"/>${KLOVN.kinn[k]}<circle cx="-30" cy="-26" r="9" fill="#2B2B44"/><circle cx="30" cy="-26" r="9" fill="#2B2B44"/><circle cy="10" r="20" fill="#D8402F"/>${KLOVN.munn[m]}${KLOVN.hatt[h]}</g></svg>`;
function klovnespeil({intro,riktig,feil,ok}){
  si(intro);const a=ark(`<h1>Sminkespeil</h1><div class="kode"><div class="ansikt"></div><div class="kol"></div></div><button class="stor" type="button">Ferdig</button>`),vis=()=>a.querySelector('.ansikt').innerHTML=klovnSvg(S.klovn);vis();
  a.querySelector('.kol').append(...['Hatt','Hår','Kinn','Munn'].map((n,i)=>knappEl('stor lys',n,()=>{S.klovn[i]=(S.klovn[i]+1)%3;Lyd('trykk');vis();lagre()})));
  a.querySelector(':scope > .stor').onclick=()=>{if(S.klovn.every((n,i)=>n===riktig[i])){lukk();ok()}else{rist(a.querySelector('.ansikt'));si(feil)}};
}
// Hver bryter skrur også på eller av naboene
function lysbrytere({intro,ok}){
  si(intro);const a=ark('<h1>Lyskastere</h1><div class="lamper"></div>'),boks=a.querySelector('.lamper');let ferdig2=false;const vis=()=>[...boks.children].forEach((b,i)=>{b.classList.toggle('lyser',!!S.lamper[i]);b.setAttribute('aria-pressed',!!S.lamper[i])});
  boks.append(...S.lamper.map((_,i)=>knappEl('lampe','<svg viewBox="-50 -60 100 120"><path d="M-22 -58H22L30 -30H-30Z" fill="#5C6178" stroke="#2B2B44" stroke-width="4"/><circle cy="8" r="38" stroke="#2B2B44" stroke-width="4"/></svg>',()=>{if(ferdig2)return;for(const j of[i-1,i,i+1])if(j in S.lamper)S.lamper[j]=1-S.lamper[j];Lyd('trykk');vis();lagre();if(S.lamper.every(x=>x)){ferdig2=true;Lyd('seier');lukkHvis(boks,ok,900)}},'Lampe '+(i+1))));vis();
}
// Snu speilene så lyset treffer krystallen. S.speil: 0 er /, 1 er \
function lysstraale({intro,ok,B=6,H=4,D=84,rad=1,SP=[[2,1],[2,3],[4,3],[4,0],[1,2],[3,0],[5,2]],STEIN=[[3,1],[0,3],[5,1]],MAL=[5,0]}){
 
  si(intro);ark(`<h1>Lys og speil</h1><svg id="lyset" class="tavle bred" viewBox="-70 -6 ${B*D+82} ${H*D+12}" role="img" aria-label="Speil"></svg>`);const svg=$('lyset');let ferdig2=false;
  const spor=()=>{let x=-1,y=rad,dx=1,dy=0,d=`M-60 ${(rad+.5)*D}`;for(let n=0;n<70;n++){x+=dx;y+=dy;const X=(x+.5)*D,Y=(y+.5)*D;if(x<0||y<0||x>=B||y>=H)return[d+`L${X-dx*D/2} ${Y-dy*D/2}`,false];if(x===MAL[0]&&y===MAL[1])return[d+`L${X} ${Y}`,true];if(STEIN.some(s=>s[0]===x&&s[1]===y))return[d+`L${X-dx*D/2} ${Y-dy*D/2}`,false];const i=SP.findIndex(s=>s[0]===x&&s[1]===y);if(i>=0){d+=`L${X} ${Y}`;[dx,dy]=S.speil[i]?[dy,dx]:[-dy,-dx]}}return[d,false]};
  const tegnOpp=()=>{const[d,treff]=spor();let h='';for(let y=0;y<H;y++)for(let x=0;x<B;x++)h+=`<rect x="${x*D}" y="${y*D}" width="${D}" height="${D}" fill="${(x+y)%2?'#E2DAEC':'#D1C7E0'}" stroke="#A79BBE" stroke-width="2"/>`;
    h+=STEIN.map(([x,y])=>`<rect x="${x*D+8}" y="${y*D+8}" width="${D-16}" height="${D-16}" rx="10" fill="#6F678C" ${BLEKK}/>`).join('')+`<circle cx="-46" cy="${(rad+.5)*D}" r="22" fill="#F2C230" ${BLEKK}/><path d="${d}" fill="none" stroke="#F2A51F" stroke-width="13" stroke-linejoin="round" opacity=".45"/><path d="${d}" fill="none" stroke="#FFD83A" stroke-width="6" stroke-linejoin="round"/>`;
    h+=`<g transform="translate(${(MAL[0]+.5)*D} ${(MAL[1]+.5)*D})"><path d="M0 -34L26 -10L16 30H-16L-26 -10Z" fill="${treff?'#FFE27A':'#8CC7F0'}" ${BLEKK}/><path d="M0 -34L-8 -10L-16 30M0 -34L8 -10L16 30M-26 -10H26" stroke="#fff" stroke-width="3" fill="none"/></g>`;
    h+=SP.map(([x,y],i)=>`<g transform="translate(${(x+.5)*D} ${(y+.5)*D}) rotate(${S.speil[i]?45:-45})"><circle r="37" fill="#fff" opacity=".35"/><path d="M-33 0H33" stroke="#2B2B44" stroke-width="17" stroke-linecap="round"/><path d="M-33 0H33" stroke="#BFE4F7" stroke-width="10" stroke-linecap="round"/></g>`).join('');svg.innerHTML=h;return treff};tegnOpp();
  svg.addEventListener('pointerdown',e=>{e.preventDefault();if(ferdig2)return;const p=svgPunkt(svg,e),i=SP.findIndex(([x,y])=>Math.floor(p.x/D)===x&&Math.floor(p.y/D)===y);if(i<0)return;S.speil[i]=1-S.speil[i];Lyd('trykk');lagre();if(tegnOpp()){ferdig2=true;Lyd('funn');lukkHvis(svg,ok,1000)}});
}
// Stjerner som blir til tall når de kobles i rekkefølge
function stjernetegn({intro,tegn:T,feil,neste,ok}){
  si(intro);ark('<h1>Stjernehimmel</h1><svg id="himmel" class="tavle bred" viewBox="0 0 600 300" role="img" aria-label="Stjerner"></svg>');const svg=$('himmel');let t=0,n=0,ferdig2=false;const P=T.map((q,i)=>q.map(([x,y])=>[x*1.9+45+i*188,y*2.15+38]));
  const tegnOpp=()=>{svg.innerHTML='<rect width="600" height="300" rx="16" fill="#26305E" stroke="#2B2B44" stroke-width="4"/>'+Array.from({length:40},(_,i)=>`<circle cx="${(i*149)%590+5}" cy="${(i*83+i*i)%290+5}" r="1.6" fill="#8E9CCB"/>`).join('')+P.map((q,i)=>{const m=i<t?q.length:i===t?n:0;return(m>1?`<path d="M${q.slice(0,m).join('L')}" fill="none" stroke="#FFE27A" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`:'')+(i>t?'':q.map(([x,y],j)=>`<circle cx="${x}" cy="${y}" r="15" fill="${j<m?'#F2C230':'#fff'}" stroke="#2B2B44" stroke-width="2.5"/>${i===t&&!ferdig2?`<text x="${x}" y="${y+7}" text-anchor="middle" font-size="21" fill="#2B2B44">${j+1}</text>`:''}`).join(''))}).join('')};tegnOpp();
  svg.addEventListener('pointerdown',e=>{e.preventDefault();if(ferdig2)return;const p=svgPunkt(svg,e),i=P[t].findIndex(([x,y])=>Math.hypot(p.x-x,p.y-y)<28);if(i<0||i<n)return;if(i!==n){Lyd('feil');si(feil);return}note(n%5);n++;if(n===P[t].length){t++;n=0;if(t===P.length){ferdig2=true;tegnOpp();Lyd('seier');ok();return}Lyd('bit');si(neste)}tegnOpp()});
}
// Skyvespill: få den røde kjelken ut til høyre. S.skyv: [x,y] for hver brikke
const SKYV=[[2,1],[1,3],[2,1],[1,2],[1,2],[1,2],[2,1]]; // bredde, høyde
function skyvespill({intro,ok}){
  si(intro);const D=70,N=6;ark(`<h1>Skibod</h1><svg id="skyv" class="tavle" viewBox="-8 -8 ${N*D+64} ${N*D+16}" role="img" aria-label="Skyvespill"></svg>`);const svg=$('skyv'),FA=['#D8402F','#C98140','#5DA5E0','#74C266','#E8A23A','#8A5FC0','#C98140'];let d=null,ferdig2=false;
  const ledigRute=(x,y,u)=>x>=0&&y>=0&&x<N&&y<N&&!S.skyv.some(([a,b],i)=>i!==u&&x>=a&&x<a+SKYV[i][0]&&y>=b&&y<b+SKYV[i][1]);
  svg.innerHTML=`<rect x="-6" y="-6" width="${N*D+12}" height="${N*D+12}" rx="10" fill="#5E3416" ${BLEKK}/><rect x="${N*D-4}" y="${2*D}" width="16" height="${D}" fill="#8EDB9C"/><path d="M${N*D+18} ${2.5*D}h26m-10 -11l11 11l-11 11" stroke="#2B2B44" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`+S.skyv.map((_,i)=>{const[w,h]=SKYV[i].map(n=>n*D);return`<g data-i="${i}"><rect x="4" y="4" width="${w-8}" height="${h-8}" rx="12" fill="${FA[i]}" ${BLEKK}/>${i?(w>h?`<path d="M20 ${h/2}H${w-20}"`:`<path d="M${w/2} 20V${h-20}"`)+' stroke="#2B2B44" stroke-width="4" stroke-linecap="round" opacity=".35"/>':`<path d="M16 20H${w-30}q16 0 16 15M16 ${h-20}H${w-30}q16 0 16 -15M34 20V${h-20}M62 20V${h-20}M90 20V${h-20}" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`}</g>`}).join('');
  const G=[...svg.querySelectorAll('g')],flytt=(i,x,y)=>G[i].setAttribute('transform',`translate(${x*D} ${y*D})`);S.skyv.forEach(([x,y],i)=>flytt(i,x,y));
  G.forEach((g,i)=>{const vann=SKYV[i][0]>SKYV[i][1];g.style.cursor='grab';g.addEventListener('pointerdown',e=>{if(d||ferdig2)return;e.preventDefault();const[x,y]=S.skyv[i],[w,h]=SKYV[i];let m=0,M=0;if(vann){while(ledigRute(x+m-1,y,i))m--;while(ledigRute(x+w+M,y,i))M++}else{while(ledigRute(x,y+m-1,i))m--;while(ledigRute(x,y+h+M,i))M++}const p=svgPunkt(svg,e);d={i,id:e.pointerId,p:vann?p.x:p.y,m,M,n:0};try{g.setPointerCapture(e.pointerId)}catch(x){}Lyd('trykk')});
    g.addEventListener('pointermove',e=>{if(!d||d.id!==e.pointerId)return;const p=svgPunkt(svg,e),[x,y]=S.skyv[i];d.n=Math.max(d.m,Math.min(d.M,((vann?p.x:p.y)-d.p)/D));flytt(i,vann?x+d.n:x,vann?y:y+d.n)});
    const slutt=e=>{if(!d||d.id!==e.pointerId)return;const n=Math.round(d.n);d=null;S.skyv[i][vann?0:1]+=n;flytt(i,...S.skyv[i]);if(n)Lyd('steg');lagre();if(i===0&&S.skyv[0][0]===N-2){ferdig2=true;Lyd('bit');flytt(0,N-1.2,2);lukkHvis(svg,ok,700)}};g.addEventListener('pointerup',slutt);g.addEventListener('pointercancel',slutt)});
}
