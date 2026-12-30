// Motoren: menyen, tegningen av rommet, styringen av jenta, sekken og arkene. Hvert rom ligger i egen fil og legger seg i ROMLISTE.
const $=id=>document.getElementById(id),BR=1100,HO=570,RAD=15;
const lerret=$('rom'),c=lerret.getContext('2d'),ROMLISTE=[];
let ATLAS={},GULV=null;
const f=n=>!!S.f[n],sett=n=>{S.f[n]=1;lagre()}; // det som er gjort i rommet
let S,ROM,skala=1,tett=1,naer=null,apent=false,ferdig=false,forrige=0,gangtid=0,stegNr=0,klar=false;
const taster=new Set();

// --- lagring på enheten ---
const lagre=()=>skrivLager(ROM.id,S),hent=()=>lesLager(ROM.id,null);

// --- størrelser ---
function maal(){
  const W=innerWidth,H=innerHeight,u=Math.max(.46,Math.min(1.3,W/1180,H/820));
  document.documentElement.style.setProperty('--u',u+'px');
  const topp=78*u,bunn=172*u;skala=Math.min((W-12)/BR,(H-topp-bunn)/HO);tett=Math.min(3,devicePixelRatio||1);
  lerret.width=BR*skala*tett;lerret.height=HO*skala*tett;lerret.style.width=BR*skala+'px';lerret.style.height=HO*skala+'px';
  lerret.style.left=(W-BR*skala)/2+'px';lerret.style.top=topp+Math.max(0,(H-topp-bunn-HO*skala)/2)+'px';
}
addEventListener('resize',maal);

// --- melding, opplesing og funn ---
let sisteTekst='';
// si() viser teksten øverst og leser den høyt
function si(t,valg={}){sisteTekst=t;$('tekst').textContent=t;if(klar&&!valg.stum&&!lydAv)les(t,valg)}
$('les').onclick=()=>les(sisteTekst,{alltid:true});
let funnTid;
function finn(id,tekst){
  S.sekk.push(id);tegnSekk();lagre();visFunn(id,tekst);
}
function visFunn(id,tekst,ko=false){
  Lyd('funn');const f=$('funn');f.children[0].src=url('i_'+id);f.children[1].textContent=`Du fant ${ROM.ting[id].en}!`;
  f.classList.add('vis');clearTimeout(funnTid);funnTid=setTimeout(()=>f.classList.remove('vis'),1500);si(tekst,{ko});
}
const mist=id=>{S.sekk=S.sekk.filter(x=>x!==id);if(S.valgt===id)S.valgt=null;tegnSekk();lagre()};
const har=id=>S.sekk.includes(id);

// --- sekken ---
function tegnSekk(){
  $('sekk').replaceChildren(...Array.from({length:6},(_,i)=>{
    const id=S.sekk[i],b=document.createElement(id?'button':'div');if(id)b.type='button';b.className='rute'+(id?'':' ledig')+(id&&S.valgt===id?' valgt':'');
    if(!id)return b;
    const m=document.createElement('img');m.src=url('i_'+id);m.alt='';b.append(m);b.setAttribute('aria-label',ROM.ting[id].navn);b.setAttribute('aria-pressed',S.valgt===id);
    b.onclick=()=>velg(id);return b}));
}
function velg(id){if(!id||apent)return;
  // Holder hun noe og trykker på en annen ting i sekken, prøver hun å sette dem sammen
  const h=S.valgt,K=ROM.kombiner;if(h&&h!==id&&K&&(K[h+'+'+id]||K[id+'+'+h])){S.valgt=null;(K[h+'+'+id]||K[id+'+'+h])();tegnSekk();lagre();return}
  S.valgt=S.valgt===id?null:id;Lyd('trykk');tegnSekk();si(S.valgt?`Du holder ${ROM.ting[id].navn.toLowerCase()}. Gå bort til noe og trykk Bruk.`:'Lagt tilbake i sekken.')}

// --- knappen ---
function handling(){
  if(!klar||apent||ferdig)return;
  if(!naer){si('Gå bort til noe først.');return}
  const o=naer,v=S.valgt;
  if(v){const f=o.bruk&&o.bruk[v];S.valgt=null;tegnSekk();
    if(f&&f.call(o)!==false){lagre();return}
    if(!f){Lyd('feil');si(o.feil||`${ROM.ting[v].navn} passer ikke her.`)}
    return}
  Lyd('trykk');o.se();lagre();
}
$('bruk').addEventListener('pointerdown',e=>{e.preventDefault();handling()});
$('bruk').addEventListener('click',e=>{if(e.detail===0)handling()});

// --- styring: sett fingeren hvor som helst og skyv, så går jenta den veien til fingeren løftes ---
const DOD=8,FULL=45; // skjermpunkter: så lite flytter ikke, og herfra går hun i full fart
let finger=null,ox=0,oy=0,skjov=false,sperr=0;const styr={x:0,y:0},ring=$('ring');
function slipp(){finger=null;styr.x=styr.y=0;ring.hidden=true}
document.addEventListener('pointerdown',e=>{if(!e.target.isConnected||finger!==null||apent||!klar||ferdig||e.button>0||e.target.closest('#bruk,#slor'))return;finger=e.pointerId;ox=e.clientX;oy=e.clientY;skjov=false;sperr=0});
document.addEventListener('pointermove',e=>{
  if(e.pointerId!==finger)return;let x=e.clientX-ox,y=e.clientY-oy,l=Math.hypot(x,y);
  if(!skjov){if(l<DOD)return;skjov=true;ring.hidden=false;try{lerret.setPointerCapture(finger)}catch(x){}}
  if(l>FULL){ox+=x*(1-FULL/l);oy+=y*(1-FULL/l);x*=FULL/l;y*=FULL/l;l=FULL} // midten følger med, så hun snur med en gang
  if(l<DOD)styr.x=styr.y=0;else{const k=(.35+.65*(l-DOD)/(FULL-DOD))/l;styr.x=x*k;styr.y=y*k}
  ring.style.transform=`translate(${ox}px,${oy}px)`;ring.firstElementChild.style.transform=`translate(${x}px,${y}px)`;
});
for(const n of['pointerup','pointercancel'])document.addEventListener(n,e=>{if(e.pointerId===finger){if(skjov)sperr=performance.now();else if(n==='pointerup'&&(e.target===lerret||e.target===document.body))pek(e.clientX,e.clientY);slipp()}});
// Et trykk på en ting i rommet viser og sier hva den er. Hun må gå bort til den for å bruke den.
let pekt=null;
function pek(X,Y){
  if(!klar||apent||ferdig)return;const q=lerret.getBoundingClientRect(),x=(X-q.left)/skala,y=(Y-q.top)/skala;let b=16,o=null;
  for(const k of ROM.objekter){if(!k.navn||!synlig(k))continue;const a=avstand({...k,x:k.x+(k.dx||0),y:k.y+(k.dy||0)},x,y)-(k.flat&&(k.r||0)<40?4:0)+(k.flat&&(k.r||0)>=40?6:0);if(a<b){b=a;o=k}}
  if(!o){pekt=null;return}pekt={o,til:performance.now()+2600};Lyd('trykk');si(`${o.navn}.`)}
// Starter skyvet på en knapp, skal knappen ikke trykkes når fingeren løftes
document.addEventListener('click',e=>{if(sperr&&performance.now()-sperr<80&&e.detail){e.preventDefault();e.stopPropagation()}sperr=0},true);
for(const n of['gesturestart','contextmenu','dblclick'])document.addEventListener(n,e=>e.preventDefault());
document.addEventListener('touchmove',e=>e.preventDefault(),{passive:false});

// --- tastatur på datamaskin ---
const RET={ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1],ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0]};
addEventListener('keydown',e=>{
  if(apent){if(e.key==='Escape'&&$('ark').querySelector('.lukk'))$('ark').querySelector('.lukk').onclick();return}
  if(RET[e.code]){taster.add(e.code);e.preventDefault()}
  else if((e.code==='Space'||e.code==='Enter')&&!e.repeat&&!(document.activeElement&&document.activeElement.matches('#topp button,.rute'))){e.preventDefault();handling()}
  else if(/^Digit[1-6]$/.test(e.code))velg(S.sekk[e.code[5]-1]);
});
addEventListener('keyup',e=>taster.delete(e.code));
addEventListener('blur',()=>{taster.clear();slipp()});

// --- ark (vinduer over rommet) ---
const KRYSS='<button class="lukk" type="button" aria-label="Lukk"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M8 8l24 24M32 8L8 32"/></svg></button>';
function ark(html,kanLukkes=true){
  apent=true;document.body.classList.add('apent');slipp();taster.clear();$('ark').innerHTML=(kanLukkes?KRYSS:'')+html;$('ark').className='';$('slor').hidden=false;
  const k=$('ark').querySelector('.lukk');if(k)k.onclick=lukk;const f=$('ark').querySelector('.stor')||k;if(f)f.focus({preventScroll:true});return $('ark');
}
function lukk(){apent=false;document.body.classList.remove('apent');$('slor').hidden=true;$('ark').innerHTML='';if(document.activeElement)document.activeElement.blur()}
const rist=e=>{e.classList.remove('rist');void e.offsetWidth;e.classList.add('rist');Lyd('feil')};
$('slor').addEventListener('pointerdown',e=>{if(e.target===$('slor')&&$('ark').querySelector('.lukk'))$('ark').querySelector('.lukk').onclick()});

// --- vegger og hindringer ---
const synlig=o=>!o.naar||o.naar();
function inni(x,y){let i=false;const p=ROM.vegg;for(let a=0,b=p.length-1;a<p.length;b=a++){const[xa,ya]=p[a],[xb,yb]=p[b];if((ya>y)!==(yb>y)&&x<(xb-xa)*(y-ya)/(yb-ya)+xa)i=!i}return i}
function avstand(o,x,y){if(o.r)return Math.hypot(x-o.x,y-o.y)-o.r;const dx=Math.max(Math.abs(x-o.x)-o.w/2,0),dy=Math.max(Math.abs(y-o.y)-o.h/2,0);return Math.hypot(dx,dy)}
function ledig(x,y){for(let k=0;k<8;k++)if(!inni(x+RAD*Math.cos(k*Math.PI/4),y+RAD*Math.sin(k*Math.PI/4)))return false;return !ROM.objekter.some(o=>!o.flat&&synlig(o)&&avstand(o,x,y)<RAD)}

// --- løkka ---
function tikk(t){
  requestAnimationFrame(tikk);const dt=Math.min(.05,(t-forrige)/1000||0);forrige=t;if(!klar)return;
  let x=styr.x,y=styr.y;for(const k of taster){x+=RET[k][0];y+=RET[k][1]}let l=Math.hypot(x,y);if(l>1){x/=l;y/=l;l=1}
  if(ferdig){const ut=ROM.ut||{x:-1,y:0,midt:285},paa=S.x>-60&&S.y>-60?.6:0;x=ut.x*paa;y=ut.y*paa;l=paa;S.x+=x*165*dt;S.y+=y*165*dt;const k=Math.min(1,dt*6);if(ut.x)S.y+=(ut.midt-S.y)*k;else S.x+=(ut.midt-S.x)*k}
  else if(!apent&&l>0){const f=200*dt,nx=S.x+x*f,ny=S.y+y*f;
    if(ledig(nx,ny)){S.x=nx;S.y=ny}else if(ledig(nx,S.y))S.x=nx;else if(ledig(S.x,ny))S.y=ny;
    else for(const v of[.8,-.8]){const a=Math.atan2(y,x)+v,sx=S.x+Math.cos(a)*f*l*.7,sy=S.y+Math.sin(a)*f*l*.7;if(ledig(sx,sy)){S.x=sx;S.y=sy;break}}}
  else l=0;
  if(l>0){const m=Math.atan2(y,x)+Math.PI/2;let d=((m-S.v+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;S.v+=d*Math.min(1,dt*14);gangtid+=dt*l;const n=Math.floor(gangtid/.17);if(n!==stegNr){stegNr=n;settSpor();if(n%2)Lyd('steg')}}
  else gangtid=0;
  naer=null;let best=34;const fx=S.x+Math.sin(S.v)*12,fy=S.y-Math.cos(S.v)*12;
  if(!ferdig)for(const o of ROM.objekter){if(!o.se||!synlig(o))continue;const a=avstand(o,fx,fy)-(o.foran||0);if(a<best){best=a;naer=o}}
  if(pekt&&(performance.now()>pekt.til||!synlig(pekt.o)))pekt=null;
  tegn(t,dt);knapp();
}
let knappNaa='';
function knapp(){
  const ny=!naer?'':S.valgt?'v'+S.valgt:'o'+naer.verb();if(ny===knappNaa)return;knappNaa=ny;
  $('bruk').classList.toggle('tom',!naer);$('bruktekst').textContent=!naer?'Se':S.valgt?'Bruk':naer.verb();$('brukbilde').src=naer&&S.valgt?url('i_'+S.valgt):url('hand');
}
// Alle figurene i et rom ligger i ett samlebilde. MAAL sier hvor, og at de er tegnet tre ganger så store som de vises
const plass=n=>{for(const a of ROM?[ROM.sett,'felles','jente']:['felles','jente'])if(MAAL[a][n]&&ATLAS[a])return[ATLAS[a],...MAAL[a][n]];throw new Error('Mangler bilde: '+n)};
let URLER={};
function url(n){if(URLER[n])return URLER[n];const[b,x,y,w,h]=plass(n),k=document.createElement('canvas');k.width=w;k.height=h;k.getContext('2d').drawImage(b,x,y,w,h,0,0,w,h);return URLER[n]=k.toDataURL('image/png')}
function bilde(n,x,y,v=0,s=1){const[b,bx,by,w,h]=plass(n);c.save();c.translate(x,y);if(v)c.rotate(v*Math.PI/180);if(s!==1)c.scale(s,s);c.drawImage(b,bx,by,w,h,-w/6,-h/6,w/3,h/3);c.restore()}
// Snakkeboble med fargeprikker, spissen peker på (sx,sy)
function prikker(x,y,sx,sy,farger){const w=farger.length*30+12;c.save();c.fillStyle='#fff';c.strokeStyle='#2B2B44';c.lineWidth=2.4;avrundet(x,y,w,36,14);c.fill();c.stroke();const px=Math.max(x+18,Math.min(x+w-18,sx)),k=sy<y?y+1:sy>y+36?y+35:0;c.beginPath();if(k){c.moveTo(px-9,k);c.lineTo(sx,sy);c.lineTo(px+9,k)}else{c.moveTo(x+2,y+10);c.lineTo(sx,sy);c.lineTo(x+2,y+26)}c.fill();c.stroke();c.fillStyle='#fff';if(k)c.fillRect(px-10,k-(sy<y?0:3),20,4);else c.fillRect(x+1,y+9,4,18);
  farger.forEach((g,i)=>{c.fillStyle=g;c.beginPath();c.arc(x+21+i*30,y+18,10.5,0,7);c.fill();c.stroke()});c.restore()}
function avrundet(x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
const merkelapp=(o,b)=>{c.font='19px "Patrick Hand",sans-serif';const w=c.measureText(o.navn).width+18,ty=o.y+b+36>HO-8||S.y>o.y+b?o.y-b-36:o.y+b+12,tx=Math.max(20,Math.min(BR-20-w,o.x-w/2)),yy=ty<6?o.y+b+12:ty;
    c.fillStyle='#fff';c.strokeStyle='#2B2B44';c.lineWidth=2;avrundet(tx,yy,w,25,9);c.fill();c.stroke();c.fillStyle='#2B2B44';c.textBaseline='middle';c.fillText(o.navn,tx+9,yy+13)};
function tegn(t,dt=0){
  c.setTransform(skala*tett,0,0,skala*tett,0,0);c.clearRect(0,0,BR,HO);c.drawImage(GULV,0,0,BR,HO);
  for(const o of ROM.objekter){if(!synlig(o)||!o.bilde)continue;bilde(o.bilde(),o.x+(o.dx||0),o.y+(o.dy||0),o.v||0,o.puster?1+.018*Math.sin(t/520):1)}
  if(ROM.tegnOver)ROM.tegnOver(c,t);
  if(naer&&!apent){const o=naer,a=o.r||o.w/2,b=o.r||o.h/2;c.save();c.strokeStyle='#C9372C';c.lineWidth=3;c.lineCap='round';c.setLineDash([9,8]);c.lineDashOffset=-t/60;avrundet(o.x-a-7,o.y-b-7,2*a+14,2*b+14,o.r?a+7:12);c.stroke();c.restore();
    merkelapp(o,b)}
  if(pekt&&!apent&&pekt.o!==naer){const o=pekt.o,a=o.r||o.w/2,b=o.r||o.h/2;c.save();c.strokeStyle='#2F7FCB';c.lineWidth=3;avrundet(o.x-a-7,o.y-b-7,2*a+14,2*b+14,o.r?a+7:12);c.stroke();c.restore();merkelapp(o,b)}
  tegnFolge(t,dt);
  const n=gangtid?[0,1,0,2][Math.floor(gangtid/.12)%4]:0;c.save();c.fillStyle='rgba(43,43,68,.18)';c.beginPath();c.ellipse(S.x+3,S.y+5,24,17,S.v,0,7);c.fill();c.restore();
  tegnOvenfra(c,S.x,S.y,S.v,n);
}

// --- pause, hint og start ---
$('pause').onclick=()=>{if(!klar||apent||ferdig)return;const a=ark('<h1>Pause</h1><div class="kol"><button class="stor" id="videre" type="button">Spill videre</button><button class="stor lys" id="lesknapp" type="button"></button><button class="stor lys" id="omigjen" type="button">Start på nytt</button><button class="stor lys" id="tilmeny" type="button">Velg rom</button></div>');
  $('videre').onclick=lukk;$('tilmeny').onclick=()=>visMeny();
  const O=$('lesknapp'),visO=()=>O.textContent=lesAv?'Slå på opplesing':'Slå av opplesing';visO();O.onclick=()=>{byttOpplesing();visO();if(!lesAv)les('Nå leser jeg høyt.')};
  let sikker=false;$('omigjen').onclick=e=>{if(!sikker){sikker=true;e.target.textContent='Sikker? Trykk en gang til';return}nytt();lukk()}};
// --- lydknappen nede til venstre slår av og på alt: lyder og opplesing ---
function visLyd(){$('lyd').classList.toggle('av',lydAv);$('lyd').setAttribute('aria-pressed',!lydAv);$('lyd').setAttribute('aria-label',lydAv?'Slå på lyden':'Slå av lyden');$('lydtekst').textContent=lydAv?'Lyd av':'Lyd på'}
$('lyd').onclick=()=>{lydAv=!lydAv;if(lydAv)stille();else Lyd('trykk');try{localStorage.setItem('romningsrom-lyd',lydAv?'av':'paa')}catch(e){}visLyd()};
try{lydAv=localStorage.getItem('romningsrom-lyd')==='av'}catch(e){}visLyd();
// Hver ny ledetråd fra katten koster én stjerne. Å høre den samme en gang til er gratis.
$('hint').onclick=()=>{if(!klar||apent||ferdig)return;Lyd('trykk');const[id,...t]=ROM.hint(),for_=S.hint;S.hint=for_&&for_.id===id?{id,n:Math.min(for_.n+1,t.length-1)}:{id,n:0};
  if(!(for_&&for_.id===id&&for_.n===S.hint.n)&&S.stj>0){S.stj--;visStj(S.stj)}si(`${ROM.katt}: ${t[S.hint.n]}`);lagre()};
function visStj(mistet=-1){$('stj').innerHTML=Array.from({length:STJERNER},(_,i)=>`<img src="${jenteUrl(i<S.stj?'fullstjerne':'tomstjerne')}" alt="" class="${i===mistet?'mistet':''}">`).join('');$('stj').setAttribute('aria-label',`${S.stj} av ${STJERNER} stjerner igjen`)}
$('meg').onclick=()=>{if(!klar||apent||ferdig)return;Lyd('trykk');jentemeny()};
function nytt(){S=ROM.start();S.ver=ROM.ver||1;S.stj=STJERNER;nullstillFolge();visStj();ferdig=false;if(ROM.klargjor)ROM.klargjor();tegnSekk();si(ROM.velkommen);lagre()}

// --- menyen: én verden av gangen ---
const last=src=>new Promise((ok,nei)=>{const b=new Image();b.onload=()=>ok(b);b.onerror=()=>nei(new Error(src));b.src=src});
let verdenNr=0;
const stjerneRad=n=>`<span class="score" aria-label="${n} av ${TELLER} stjerner">${Array.from({length:TELLER},(_,i)=>`<img src="${jenteUrl(i<n?'fullstjerne':'tomstjerne')}" alt="">`).join('')}</span>`;
function visMeny(beskjed='',verden){
  if(ROM&&klar)lagre();klar=false;ferdig=false;stille();slipp();lukk();stoppFest();$('funn').classList.remove('vis');$('meny').hidden=false;document.body.classList.add('imeny');
  if(typeof verden==='number')verdenNr=verden;else if(ROM)verdenNr=Math.max(0,verdenTil(ROM.id));
  const v=VERDENER[verdenNr],apen=apenVerden(verdenNr),for_=VERDENER[verdenNr-1];$('meny').style.setProperty('--verden',v.farge);
  $('menytekst').textContent=typeof beskjed==='string'&&beskjed||(!apen?`Løs alle rommene i «${for_.navn}» først. Du har klart ${antallLost(for_)} av ${for_.rom.length}.`:helt(v)?'Du har klart alle rommene her!':`Du har klart ${antallLost(v)} av ${v.rom.length} rom. Klarer du å komme deg ut?`);
  $('verdener').replaceChildren(...VERDENER.map((w,i)=>{const b=document.createElement('button');b.type='button';b.className='verden'+(i===verdenNr?' valgt':'');b.style.background=w.farge;const n=w.rom.reduce((q,s)=>q+(romAv(s)&&PROFIL.stj[romAv(s).id]||0),0);b.innerHTML=`<b>${w.navn}</b><span>${apenVerden(i)?`<img src="${jenteUrl('fullstjerne')}" alt="Stjerner"> ${n} av ${w.rom.length*TELLER}`:`<img src="${jenteUrl('laas')}" alt=""> Låst`}</span>`;b.onclick=()=>{vekkLyd();Lyd('trykk');visMeny('',i)};return b}));
  $('romkort').replaceChildren(...v.rom.map(romAv).filter(Boolean).map(r=>{const g=lesLager(r.id,null),paa=apen&&g&&!g.f.dor&&Object.keys(g.f).length,b=document.createElement('button');b.type='button';b.className='kort'+(apen?'':' last');b.dataset.rom=r.sett;
    b.innerHTML=`<img src="${url('kort_'+r.sett)}" alt=""><span>${r.navn}</span>${apen?stjerneRad(PROFIL.stj[r.id]||0):`<img class="hengelas" src="${jenteUrl('laas')}" alt="Låst">`}${paa?'<i>Du er midt i</i>':''}`;b.onclick=()=>{vekkLyd();if(!apen){Lyd('feil');b.classList.remove('rist');void b.offsetWidth;b.classList.add('rist');return}Lyd('trykk');startRom(r)};return b}));tegnMeg();
}
$('megmeny').onclick=()=>{vekkLyd();Lyd('trykk');jentemeny()};
let laster=false;
async function startRom(rom){
  if(laster)return;laster=true;$('menytekst').textContent='Henter rommet …';
  try{const[a,g]=await Promise.all([last(`img/${rom.sett}.webp`),last(`img/${rom.sett}-gulv.webp`),lastTale(rom.sett)]);ATLAS={felles:ATLAS.felles,jente:ATLAS.jente,[rom.sett]:a};GULV=g;URLER={}}
  catch(e){laster=false;ROM=null;visMeny('Fikk ikke hentet rommet. Prøv en gang til.');return}
  laster=false;ROM=rom;S=hent();if(!S||S.f.dor||(S.ver||1)!==(ROM.ver||1))S=ROM.start();S.ver=ROM.ver||1;S.stj??=Math.max(0,STJERNER-(S.antallHint||0));ferdig=false;pekt=null;nullstillFolge();visStj();tegnMeg();knappNaa='-';$('navn').textContent=ROM.navn;$('hint').firstElementChild.src=url('hode_'+ROM.katt);$('hint').setAttribute('aria-label','Hint fra '+ROM.katt);lerret.setAttribute('aria-label',ROM.navn+' sett ovenfra');if(ROM.klargjor)ROM.klargjor();
  tegnSekk();$('meny').hidden=true;document.body.classList.remove('imeny');klar=true;si(ROM.velkommen,{stum:true});
  const paagang=S.sekk.length||Object.keys(S.f).length;
  ark(`<h1>${ROM.navn}</h1><p>${paagang?'Du er midt i rommet. Vil du fortsette?':ROM.intro} </p><p class="smaa">Skyv fingeren dit jenta skal gå. Trykk på en ting for å se hva det er. Hvert hint fra ${ROM.katt} koster en stjerne.</p><div class="kol"><button class="stor" id="gaa" type="button">${paagang?'Spill videre':'Start'}</button></div>`,false);$('gaa').onclick=()=>{lukk();si(paagang?'Velkommen tilbake! Døra er fortsatt låst.':ROM.velkommen)};
}
// Døra er åpen: jenta går ut, og så er det fest
function vunnet(){
  const r=ROM,b=registrer(r,S.stj);sett('dor');ferdig=true;Lyd('apne');si('Døra er åpen! Du klarte det!');
  setTimeout(()=>{if(ROM!==r||!ferdig)return;feir(r,b)},1700);
}
async function startSpill(){
  hentProfil();maal();[ATLAS.felles,ATLAS.jente]=await Promise.all([last('img/felles.webp'),last('img/jente.webp'),document.fonts.load('20px "Patrick Hand"').catch(()=>{})]);URLER={};$('brukbilde').src=url('hand');
  verdenNr=Math.max(0,VERDENER.findLastIndex((v,i)=>apenVerden(i)&&!PROV));$('myntbilde').src=jenteUrl('mynt');visMeny('',verdenNr);requestAnimationFrame(tikk);
}
