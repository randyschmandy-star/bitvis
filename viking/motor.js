// Motoren: tegner rommet, flytter figuren, holder styr på ting, lagring, lyd og vinduer.
// Alt som hører til én bane (gjenstander, gåter, tekster) ligger i banefila og settes i BANE.
const $=q=>document.querySelector(q),B=725,H=515,X=2; // rommet er 725 x 515 enheter, bildene har dobbelt oppløsning
const lerret=$('#rom'),c=lerret.getContext('2d');
let BANE,S,skala=1,tett=1,kx=0,ky=0,klar=false,laast=false;
const f=n=>!!S.f[n],har=n=>S.sekk.includes(n);
// Safari-motoren måler ekte runetegn som null bredde. Derfor vises de med egne plasser (+0xD000) i skriften Rune; i koden står de som vanlige runer.
const run=t=>typeof t==='string'?t.replace(/[\u16a0-\u16f8]/g,c=>String.fromCharCode(c.charCodeAt(0)+0xD000)):t;
const el=(t,a={},...b)=>{const e=document.createElement(t);for(const k in a)k.startsWith('on')?e.addEventListener(k.slice(2),a[k]):k==='html'?e.innerHTML=run(a[k]):e.setAttribute(k,a[k]);e.append(...b.map(run));return e};

// --- lagring ---
const lagre=()=>{try{localStorage.setItem(BANE.id,JSON.stringify(S))}catch{}};
const les=()=>{try{return JSON.parse(localStorage.getItem(BANE.id))}catch{return null}};
function sett(n){S.f[n]=1;S.hint=0;bygg();lagre()}
function finn(n){if(!har(n)){S.sekk.push(n);S.hint=0;Lyd.funn();tegnSekk();lagre()}}
function mist(n){S.sekk=S.sekk.filter(x=>x!==n);if(S.valgt===n)S.valgt=null;tegnSekk();lagre()}
const si=t=>{$('#melding').textContent=run(t)};

// --- telling: sier fra til ulvulv-scene.no når et spill startes og fullføres. Ingenting om spilleren sendes. Prøvekjøring telles ikke ---
function tell(h,mer={}){try{if(!BANE.tell||!/(^|\.)ulvulv-scene\.no$|\.github\.io$/.test(location.hostname)||localStorage.getItem('ulvulv-ikke-tell'))return;navigator.sendBeacon('https://ulvulv-scene.no/fanget/teller.php',new URLSearchParams({h,...mer}))}catch{}}

// --- åpnet inne i Messenger, Facebook eller Instagram: videre til den vanlige nettleseren ---
// Android får beskjeden så snart spillet er lastet. iPhone og iPad slipper det bare gjennom etter et trykk, om i det hele tatt, så der vises et ark med knapp.
const APPEN=/FBAN|FBAV|FB_IAB|Messenger|Instagram/.test(navigator.userAgent),ANDROID=/Android/.test(navigator.userAgent);
const UT=(ANDROID?'intent':'x-safari-https')+'://'+location.host+location.pathname+(ANDROID?'#Intent;scheme=https;action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE;end':'');
function utAvAppen(videre){if(!APPEN)return videre();const hvor=ANDROID?'nettleseren':'Safari';$('#ark').className='frihet';
  $('#ark').replaceChildren(el('div',{class:'frihetsbrev start'},el('img',{class:'merkelogo',src:'img/ulvulv.webp',alt:'UlvUlv'}),el('h1',{},'Spill på hele skjermen'),el('p',{},`Spillet passer best utenfor denne appen. Trykk på knappen for å åpne det i ${hvor}.`),
    el('p',{},'Skjer det ingenting? Trykk på de tre prikkene i hjørnet og velg å åpne siden i nettleseren.')),
    el('div',{class:'rad',style:'justify-content:center'},el('a',{class:'kn hoved',href:UT},`Åpne i ${hvor}`),el('button',{class:'kn',type:'button',onclick(){lukk();videre()}},'Spill her likevel')));$('#slor').hidden=false;
  if(ANDROID)setTimeout(()=>{try{if(!sessionStorage.ute){sessionStorage.ute=1;location.href=UT}}catch{}},300)}

// --- lyd, laget i koden ---
const Lyd=(()=>{let a;
  const paa=()=>{a??=new(window.AudioContext||window.webkitAudioContext)();if(a.state==='suspended')a.resume();return a};
  const tone=(fr,t=0,l=.15,v=.12,type='triangle')=>{if(S?.stille)return;try{paa();const o=a.createOscillator(),g=a.createGain(),n=a.currentTime+t;o.type=type;o.frequency.value=fr;g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v,n+.01);g.gain.exponentialRampToValueAtTime(.0001,n+l);o.connect(g).connect(a.destination);o.start(n);o.stop(n+l)}catch{}};
  return{klikk(){if(S?.stille)return;try{paa();klikkBuffer(a).then(b=>{if(!b)return;const q=a.createBufferSource(),g=a.createGain();g.gain.value=KLIKKSTYRKE;q.buffer=b;q.connect(g).connect(a.destination);q.start()})}catch{}},funn:()=>{tone(392,0,.2);tone(587,.09,.3)},feil:()=>{tone(150,0,.16);tone(112,.12,.25)},mynt:()=>{tone(1319,0,.12,.07,'sine');tone(1976,.07,.45,.07,'sine')},laas:()=>{tone(90,0,.07,.2,'square');tone(330,.08,.1);tone(494,.17,.4)},
    seier:()=>[262,330,392,523,659].forEach((x,i)=>tone(x,i*.14,.8,.1)),
    brekk:()=>{[0,.12,.3].forEach((t,i)=>{tone(95-i*12,t,.14,.22,'sawtooth');tone(240+i*70,t+.02,.06,.1,'square')})},host:()=>{[0,.22].forEach(t=>{tone(130,t,.12,.16,'sawtooth');tone(88,t+.03,.14,.14,'sawtooth')})},vann:()=>{for(let i=0;i<9;i++)tone(420+Math.random()*700,i*.09,.09,.05,'sine')},
    sveiv:()=>{for(let i=0;i<7;i++)tone(900+i%2*160,i*.055,.035,.05,'square')},
    oppi(n){if(S?.stille)return;try{paa();const[l,fr,st,ant]={stein:[.07,420,.5,5],grus:[.05,1700,.3,14],sand:[.5,4200,.16,1],kull:[.05,900,.35,8],klut:[.22,500,.14,1]}[n];for(let i=0;i<ant;i++){const k=a.sampleRate*l|0,b=a.createBuffer(1,k,a.sampleRate),d=b.getChannelData(0);for(let j=0;j<k;j++)d[j]=(Math.random()*2-1)*(1-j/k)**2;const q=a.createBufferSource(),w=a.createBiquadFilter(),g=a.createGain();w.type='bandpass';w.frequency.value=fr*(.8+Math.random()*.4);g.gain.value=st;q.buffer=b;q.connect(w).connect(g).connect(a.destination);q.start(a.currentTime+i*.045+Math.random()*.03)}}catch{}},
    knirk(v=1){if(S?.stille)return;try{paa();const n=a.currentTime,l=1.5,o=a.createOscillator(),w=a.createBiquadFilter(),g=a.createGain();o.type='sawtooth';o.frequency.setValueAtTime(34,n);o.frequency.linearRampToValueAtTime(61,n+.6);o.frequency.linearRampToValueAtTime(27,n+l);w.type='bandpass';w.Q.value=7;w.frequency.setValueAtTime(240,n);w.frequency.linearRampToValueAtTime(520,n+.7);w.frequency.linearRampToValueAtTime(170,n+l);g.gain.setValueAtTime(.0001,n);g.gain.linearRampToValueAtTime(.3*v,n+.25);g.gain.linearRampToValueAtTime(.12*v,n+.8);g.gain.linearRampToValueAtTime(.0001,n+l);o.connect(w).connect(g).connect(a.destination);o.start(n);o.stop(n+l);tone(38,0,1.3,.2*v,'sine')}catch{}},
    pip:l=>tone(620,0,l,.1,'sine'),kontekst:()=>{try{return paa()}catch{}},
    streng(fr){if(S?.stille)return;try{paa();const n=a.sampleRate*1.6|0,b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0),p=a.sampleRate/fr|0;for(let i=0;i<n;i++)d[i]=i<p?Math.random()*2-1:(d[i-p]+d[i-p+1])*.4985;const s=a.createBufferSource(),g=a.createGain();g.gain.value=.28;s.buffer=b;s.connect(g).connect(a.destination);s.start()}catch{}}}})();

// --- sus: støy i løkke, brukt til radioen og vinden ute ---
function Sus(lav){let g,q;const a=S.stille?null:Lyd.kontekst();if(a){const n=a.sampleRate*4,b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);let x=0;for(let i=0;i<n;i++){const r=Math.random()*2-1;d[i]=lav?(x=(x+.02*r)/1.02)*3.5:r}
    if(lav)for(let i=0;i<4000;i++)d[i]=d[i]*i/4000+d[n-4000+i]*(1-i/4000);q=a.createBufferSource();g=a.createGain();g.gain.value=0;q.buffer=b;q.loop=true;if(lav)q.loopEnd=(n-4000)/a.sampleRate;q.connect(g).connect(a.destination);q.start()}
  return{styrke(v){g?.gain.setTargetAtTime(v*(lav?1:.05),a.currentTime,.1)},slutt(){try{q?.stop()}catch{}}}}

// --- stemme: et opptak i løkke, brukt til stasjonene på radioen ---
function Stemme(fil){let g,q,slutt=false,v=0;const a=S.stille?null:Lyd.kontekst();if(a){g=a.createGain();g.gain.value=0;g.connect(a.destination);fetch(fil).then(r=>r.arrayBuffer()).then(b=>a.decodeAudioData(b)).then(b=>{if(slutt)return;q=a.createBufferSource();q.buffer=b;q.loop=true;q.connect(g);q.start();Stemme.spiller=fil}).catch(()=>{})}
  return{styrke(x){v=x;g?.gain.setTargetAtTime(v*.5,a.currentTime,.06)},slutt(){slutt=true;try{q?.stop()}catch{}}}}

// --- musikk: ett spor om gangen, i løkke. Nettleseren slipper først lyd til etter et trykk, så en plate fra forrige gang starter da ---
const Musikk=(()=>{const a=new Audio;a.loop=true;a.preload='none';let nr=0,dempet=false;
  const oppdater=()=>{const p=BANE?.musikkKlar?.()===false?0:S?.plate||0;if(!p||S.stille||dempet||document.hidden){a.pause();if(!p)nr=0;return}if(nr!==p){nr=p;a.src=`musikk/plate${p}.mp3`;a.volume=.4}if(a.paused)a.play().catch(()=>{})};
  document.addEventListener('visibilitychange',oppdater);addEventListener('pointerup',()=>{if(S?.plate&&a.paused)oppdater()});
  return{oppdater,velg(p){S.plate=p;lagre();oppdater()},demp(d){dempet=d;oppdater()},el:a}})();

// --- vinduer ---
let forFokus;
function ark(tittel,...inn){forFokus=document.activeElement;$('#ark').replaceChildren(el('button',{class:'lukk',type:'button',onclick:lukk},'Lukk'),el('h2',{},tittel),...inn);$('#slor').hidden=false;$('#ark').scrollTop=0;$('.lukk')?.focus({preventScroll:true})}
function lukk(){Musikk.demp(false);$('#slor').hidden=true;$('#ark').replaceChildren();$('#ark').className='';forFokus?.focus?.({preventScroll:true})}
const apent=()=>!$('#slor').hidden;
// Et trykk som begynte i rommet og åpnet vinduet, skal ikke også lukke det eller trykke på noe i det. detail 0 er tastatur
let slorNed=null;addEventListener('pointerdown',e=>{slorNed=$('#slor').contains(e.target)?e.target:null},true);
$('#slor').addEventListener('click',e=>{if(e.detail&&!slorNed){e.stopPropagation();e.preventDefault()}},true);
$('#slor').addEventListener('click',e=>{if(e.target===$('#slor')&&slorNed===$('#slor')&&$('#ark .lukk'))lukk()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#ark .lukk'))lukk()});

// --- gullmynter: hver mynt kan byttes i et hint ---
const MYNTER=6,mynter=()=>Math.max(0,MYNTER-S.brukt);
const myntrad=()=>{const k=mynter();return el('div',{class:'mynter',role:'img','aria-label':`${k} av ${MYNTER} gullmynter igjen`},...Array.from({length:MYNTER},(_,i)=>el('i',i<k?{}:{class:'brukt'})))};
function tegnMynter(){if(!$('#mynter'))$('#topp').append(el('div',{id:'mynter'}));$('#mynter').replaceChildren(myntrad())}

// --- mann eller kvinne ---
function figurvalg(){const k=[['mann','Mann'],['kvinne','Kvinne']].map(([n,t])=>el('button',{type:'button',class:'figur','aria-pressed':S.figur===n,onclick(){Lyd.klikk();S.figur=n;lagre();k.forEach(b=>b.setAttribute('aria-pressed',b.dataset.figur===n))},'data-figur':n},el('i',{style:`background-image:url(img/${n}.webp)`}),el('span',{},t)));return el('div',{class:'figurer',role:'group','aria-labelledby':'hvem'},...k)}

// --- sekken ---
const bilde=n=>el('span',{class:'ting',style:`background-position-x:${BANE.ting[n].nr/14*100}%`});
function tegnSekk(){const par=BANE.par?.every(har)?BANE.par:[];$('#sekk').replaceChildren(...S.sekk.map(n=>el('button',{type:'button',...(par.includes(n)?{class:'par'}:{}),'data-ting':n,'aria-label':BANE.ting[n].navn,title:BANE.ting[n].navn,'aria-pressed':S.valgt===n,onclick:()=>velg(n)},bilde(n))))}
function velg(n){if(laast||apent())return;Lyd.klikk();const h=S.valgt;
  const t=BANE.ting[n],se=()=>{S.valgt=null;tegnSekk();si(t.navn);t.les()};
  if(t.bareLes&&!h)return se();if(h===n){if(t.les)return se();S.valgt=null;tegnSekk();si(t.om);return}
  const k=h&&(BANE.kombiner[h+'+'+n]||BANE.kombiner[n+'+'+h]);
  if(k){S.valgt=null;k();tegnSekk();lagre();return}
  S.valgt=n;tegnSekk();si(`${t.navn}. Trykk der du vil bruke den, på en annen ting i sekken for å kombinere dem, eller på den igjen for å se nærmere.`)}

// --- gå: rutenett og korteste vei ---
const R=4,NX=Math.ceil(B/R),NY=Math.ceil(H/R);let fritt;
const inni=(p,x,y)=>{let i=false;for(let a=0,b=p.length-1;a<p.length;b=a++){const[xa,ya]=p[a],[xb,yb]=p[b];if((ya>y)!==(yb>y)&&x<(xb-xa)*(y-ya)/(yb-ya)+xa)i=!i}return i};
function lagNett(){fritt=new Uint8Array(NX*NY);for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){const x=i*R+2,y=j*R+2;fritt[j*NX+i]=BANE.gulv.some(p=>inni(p,x,y))&&!BANE.hindre.some(p=>inni(p,x,y))}}
const rute=(x,y)=>[Math.max(0,Math.min(NX-1,x/R|0)),Math.max(0,Math.min(NY-1,y/R|0))];
function naermest(x,y){let b=1e9,s=null;for(let j=0;j<NY;j++)for(let i=0;i<NX;i++)if(fritt[j*NX+i]){const d=(i*R+2-x)**2+((j*R+2-y)*1.4)**2;if(d<b){b=d;s=[i,j]}}return s}
function klarBane(a,b){const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/2);for(let k=0;k<=n;k++){const[i,j]=rute(a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n);if(!fritt[j*NX+i])return false}return true}
function vei(x,y){const[a0,b0]=naermest(S.x,S.y),[a1,b1]=naermest(x,y),st=b0*NX+a0,ml=b1*NX+a1,g=new Map([[st,0]]),fra=new Map(),k=[[0,st]];
  while(k.length){let m=0;for(let i=1;i<k.length;i++)if(k[i][0]<k[m][0])m=i;const[,n]=k.splice(m,1)[0];if(n===ml)break;const i=n%NX,j=n/NX|0;
    for(const[u,v]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const p=i+u,q=j+v,z=q*NX+p;if(p<0||q<0||p>=NX||q>=NY||!fritt[z]||(u&&v&&(!fritt[j*NX+p]||!fritt[q*NX+i])))continue;const w=g.get(n)+Math.hypot(u,v);if(w<(g.get(z)??1e9)){g.set(z,w);fra.set(z,n);k.push([w+Math.hypot(p-a1,q-b1),z])}}}
  if(!g.has(ml))return null;const r=[];for(let n=ml;n!==undefined;n=fra.get(n))r.unshift([n%NX*R+2,(n/NX|0)*R+2]);
  const ut=[r[0]];let i=0;while(i<r.length-1){let j=r.length-1;while(j>i+1&&!klarBane(r[i],r[j]))j--;ut.push(r[j]);i=j}return ut.slice(1)}
let sti=[],etter=null,retning='ned',speilet=false,steg=0;
function gaa(x,y,da){sti=vei(x,y)||[];etter=da||null}

// --- trykk ---
const synlig=o=>!o.naar||o.naar();
function treff(x,y,pad=0){let b=null,m=1e9;for(const o of BANE.objekter){if(!synlig(o))continue;const[a,d,e,g]=o.flate;if(x<a-pad||x>e+pad||y<d-pad||y>g+pad)continue;const s=(e-a)*(g-d);if(s<m){m=s;b=o}}return b}
const punkt=e=>[(e.clientX+kx)/skala,(e.clientY+ky)/skala];
lerret.addEventListener('pointerdown',e=>{if(!klar||laast||apent())return;const[x,y]=punkt(e),o=treff(x,y)||treff(x,y,7/skala*1.4),v=S.valgt;
  if(!o){if(y>120||x>150){si('');gaa(x,y)}return}
  si(o.navn);Lyd.klikk();gaa(...o.staa,()=>{if(o.se){retning=o.se}
    if(v&&S.valgt===v){S.valgt=null;tegnSekk();const b=o.bruk?.[v];if(b)b();else{Lyd.feil();si(`${BANE.ting[v].navn} hjelper ikke her.`)}}else o.trykk();lagre()})});
lerret.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&klar){const o=treff(...punkt(e));lerret.style.cursor=o?'pointer':'default';lerret.title=o?o.navn:''}});

// --- tegning ---
const IM={},scene=Object.assign(document.createElement('canvas'),{width:B*X,height:H*X}),sc=scene.getContext('2d'),maske=Object.assign(document.createElement('canvas'),{width:B*X,height:H*X}),ms=maske.getContext('2d'),mork=document.createElement('canvas'),mc=mork.getContext('2d');
function bygg(){sc.clearRect(0,0,B*X,H*X);sc.drawImage(IM[BANE.grunn?.()||'rom'],0,0);ms.clearRect(0,0,B*X,H*X);ms.drawImage(IM.maske,0,0);
  for(const p of BANE.lapper)if(p.naar()){const[a,b,d,e]=p.flate.map(v=>v*X);sc.drawImage(IM[p.fra?.()||'aapen'],a,b,d-a,e-b,a,b,d-a,e-b);if(p.bareBilde)continue;ms.clearRect(a,b,d-a,e-b);ms.drawImage(IM.maskeAapen,a,b,d-a,e-b,a,b,d-a,e-b)}
  BANE.tegn?.(sc);
  // Klipper ut hvert møbel for seg, så gulv og teppe rundt det aldri dekker figuren
  for(const o of BANE.foran){if(o.naar&&!o.naar()){o.bit=null;continue}const xs=o.p.map(p=>p[0]),ys=o.p.map(p=>p[1]);o.bx=Math.min(...xs);o.by=Math.min(...ys);const k=o.bit=document.createElement('canvas');k.width=(Math.max(...xs)-o.bx)*X;k.height=(Math.max(...ys)-o.by)*X;const g=k.getContext('2d');
    g.beginPath();o.p.forEach(([x,y],i)=>g[i?'lineTo':'moveTo']((x-o.bx)*X,(y-o.by)*X));g.closePath();g.save();g.clip();g.drawImage(scene,-o.bx*X,-o.by*X);g.restore();g.globalCompositeOperation='destination-in';g.drawImage(maske,-o.bx*X,-o.by*X)}
  BANE.etterpaa?.(sc)}
const strek=([[a,b],[d,e]],x)=>x<=a?b:x>=d?e:b+(e-b)*(x-a)/(d-a);
// Forstørrelsesglasset: skalaen glir mot målet, og kameraet følger mannen
const ZOOM=1.8;
function zoomvis(){const b=$('#zoom');b.setAttribute('aria-pressed',!!S.zoom);b.setAttribute('aria-label',b.title=S.zoom?'Vis hele rommet':'Zoom inn')}
function maal(){const W=innerWidth,V=innerHeight,lav=V<=480;tett=Math.min(2,devicePixelRatio||1);const bunn=lav?6:86,topp=lav?6:(W<900?64:8);
  const pas=Math.min(W/B,(V-topp-bunn)/H);maal.grunn=Math.max(pas,W<700||lav?1.05:0);skala=maal.grunn*(S.zoom?ZOOM:1);lerret.width=W*tett;lerret.height=V*tett;lerret.style.width=W+'px';lerret.style.height=V+'px';maal.topp=topp;maal.bunn=bunn;mork.width=Math.ceil(W/2);mork.height=Math.ceil(V/2);kamera(1)}
function kamera(k=.1){const W=innerWidth,V=innerHeight,b=B*skala,h=H*skala,fri=V-maal.topp-maal.bunn;
  const mx=b<=W?(b-W)/2:Math.max(0,Math.min(b-W,S.x*skala-W/2)),my=h<=fri+1?(h-fri)/2-maal.topp:Math.max(-maal.topp,Math.min(h-V+maal.bunn,(S.y-40)*skala-V/2));kx+=(mx-kx)*k;ky+=(my-ky)*k}
addEventListener('resize',()=>klar&&maal());
const hoyde=y=>70+(y-165)/285*28;
let sist=0;
function runde(t){requestAnimationFrame(runde);const dt=Math.min(.05,(t-sist)/1000||0);sist=t;
  if(sti.length){const fart=(82+S.y*.12)*dt,[x,y]=sti[0],dx=x-S.x,dy=y-S.y,l=Math.hypot(dx,dy);if(Math.abs(dx)>Math.abs(dy)*.9){retning='side';speilet=dx<0}else retning=dy<0?'opp':'ned';
    if(l<=fart){S.x=x;S.y=y;sti.shift()}else{S.x+=dx/l*fart;S.y+=dy/l*fart}steg+=dt*7;if(!sti.length){steg=0;if(!etter)lagre()}}
  if(!sti.length&&etter){const d=etter;etter=null;d()}
  if(!apent()&&!f('ute')&&!document.hidden)S.tid+=dt;
  // Presset øker også mens en gåte eller et hint er åpent, men står på startark, sluttark og i menyen
  if(BANE.tikk&&!laast&&!f('ute')&&!document.hidden&&!(apent()&&/frihet|pause/.test($('#ark').className))){const foer=S.press||0;S.press=foer+dt;if((foer/10|0)!==(S.press/10|0))lagre();BANE.tikk(dt)}
  const zm=maal.grunn*(S.zoom?ZOOM:1);if(Math.abs(zm-skala)>.002){skala+=(zm-skala)*(1-Math.exp(-dt*7));kamera(sti.length?.4:1)}else{skala=zm;kamera()}
  c.setTransform(tett,0,0,tett,0,0);c.fillStyle='#121212';c.fillRect(0,0,innerWidth,innerHeight);
  c.setTransform(skala*tett,0,0,skala*tett,-kx*tett,-ky*tett);c.imageSmoothingQuality='high';BANE.bak?.(c,t);c.drawImage(scene,0,0,B,H);
  if(!S.borte){const h=hoyde(S.y),n={ned:0,opp:5,side:10}[retning]+(sti.length?1+(steg|0)%4:0),b=h*170/300;
    c.fillStyle='#0005';c.beginPath();c.ellipse(S.x,S.y-1,h*.17,h*.055,0,0,7);c.fill();
    c.save();c.translate(S.x,S.y+1);if(speilet&&retning==='side')c.scale(-1,1);c.drawImage(IM[BANE.figur?.()||S.figur],n*170,0,170,300,-b/2,-h,b,h);c.restore();
    for(const o of BANE.foran)if(o.bit&&S.y<strek(o.l,S.x))c.drawImage(o.bit,o.bx,o.by,o.bit.width/X,o.bit.height/X)}
  BANE.over?.(c,t);
  const m=BANE.morke?.();if(m){const r=(m.r+Math.sin(t/130)*m.flakk)*skala/2,px=(S.x*skala-kx)/2,py=((S.y-38)*skala-ky)/2;mc.globalCompositeOperation='source-over';mc.clearRect(0,0,mork.width,mork.height);mc.fillStyle=m.farge;mc.fillRect(0,0,mork.width,mork.height);mc.globalCompositeOperation='destination-out';
    for(const[x,y,q,s]of[[px,py,r,1],...m.andre.map(([x,y,q,s])=>[(x*skala-kx)/2,(y*skala-ky)/2,q*skala/2,s])]){const g=mc.createRadialGradient(x,y,q*.15,x,y,q);g.addColorStop(0,`rgba(0,0,0,${s})`);g.addColorStop(1,'transparent');mc.fillStyle=g;mc.fillRect(0,0,mork.width,mork.height)}
    c.setTransform(1,0,0,1,0,0);c.drawImage(mork,0,0,lerret.width,lerret.height);if(m.varm){c.globalCompositeOperation='overlay';const g=c.createRadialGradient(px*2*tett,py*2*tett,0,px*2*tett,py*2*tett,r*2*tett);g.addColorStop(0,'rgba(255,160,60,.45)');g.addColorStop(1,'transparent');c.fillStyle=g;c.fillRect(0,0,lerret.width,lerret.height);c.globalCompositeOperation='source-over'}}}

// --- start ---
const nytt=()=>({f:{},sekk:[],valgt:null,x:BANE.start[0],y:BANE.start[1],tid:0,hint:0,brukt:0,stille:S?.stille||false,zoom:S?.zoom||false,figur:S?.figur||'mann'});
async function begynn(b){BANE=b;await Promise.all([...Object.entries(b.bilder).map(([n,s])=>new Promise((ja,nei)=>{const i=new Image;if(new URL(s,document.baseURI).origin!==location.origin)i.crossOrigin='anonymous';i.onload=ja;i.onerror=()=>{if(!i.crossOrigin)return nei();i.removeAttribute('crossorigin');i.src=s+'?'};i.src=s;IM[n]=i})),...[['20px Elite'],['20px Rune','ᚠ'],['20px Meta']].map(f=>document.fonts.load(...f).catch(()=>{}))]);
  S={figur:'mann',...(les()||nytt())};if(S.f.ute)S=nytt();lagNett();bygg();klar=true;zoomvis();maal();tegnSekk();tegnMynter();requestAnimationFrame(runde);utAvAppen(()=>BANE.aapning(S.tid>3||S.press>3))}
function omstart(){S=nytt();Musikk.oppdater();sti=[];etter=null;retning='ned';laast=false;$('#svart').classList.remove('paa');bygg();tegnSekk();tegnMynter();maal();lagre();BANE.aapning(false)}
$('#zoom').onclick=()=>{if(!klar||laast||apent())return;Lyd.klikk();S.zoom=!S.zoom;zoomvis();lagre()};
// Fullskjerm. Lages her, så index.html hos one.com slipper å endres. iPhone lar ikke nettsider fylle skjermen, så der forklares det med Hjem-skjermen
(()=>{const d=document,r=d.documentElement,inn=r.requestFullscreen||r.webkitRequestFullscreen,kan=inn&&(d.fullscreenEnabled||d.webkitFullscreenEnabled),iphone=/iPhone|iPod/.test(navigator.userAgent),er=()=>d.fullscreenElement||d.webkitFullscreenElement;
  if(!kan&&!iphone||navigator.standalone||matchMedia('(display-mode:standalone)').matches)return;
  const b=el('button',{id:'full',type:'button'});b.innerHTML='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path class="ut" d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/><path class="inn" d="M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5"/></svg>';
  const vis=()=>{b.setAttribute('aria-pressed',!!er());b.setAttribute('aria-label',b.title=er()?'Lukk fullskjerm':'Fullskjerm')};
  b.onclick=()=>{if(!klar||laast||apent())return;Lyd.klikk();
    if(!kan)return ark('Fullskjerm',el('p',{},'iPhone lar ikke nettsider fylle hele skjermen, men det går fra Hjem-skjermen.'),el('p',{},'Trykk på Del i Safari, velg «Legg til på Hjem-skjerm», og åpne spillet derfra. Da begynner det på nytt.'));
    const p=er()?(d.exitFullscreen||d.webkitExitFullscreen).call(d):inn.call(r);p?.catch?.(()=>si('Nettleseren tillot ikke fullskjerm.'))};
  for(const e of['fullscreenchange','webkitfullscreenchange'])d.addEventListener(e,()=>{vis();if(klar)maal()});vis();$('#zoom').before(b)})();
$('#hint').onclick=()=>{if(!laast&&klar&&!apent())BANE.hint()};
$('#meny').onclick=()=>{if(laast||!klar||apent())return;ark('Meny',el('p',{style:'margin-bottom:6px',id:'hvem'},'Hvem du spiller som'),figurvalg(),el('p',{},'Trykk på gulvet for å gå, og på ting for å undersøke dem. Trykk først på noe i sekken for å bruke det på en ting i rommet eller sammen med noe annet du har. Spillet lagres av seg selv.'),
  el('div',{class:'rad'},el('button',{class:'kn',type:'button',onclick:e=>{S.stille=!S.stille;Musikk.oppdater();e.target.textContent=S.stille?'Slå på lyd':'Slå av lyd';lagre()}},S.stille?'Slå på lyd':'Slå av lyd'),
  el('button',{class:'kn',type:'button',onclick:e=>{if(e.target.dataset.sikker){lukk();omstart()}else{e.target.dataset.sikker=1;e.target.textContent='Sikker? Alt slettes'}}},'Begynn på nytt')));$('#ark').className='pause'};
