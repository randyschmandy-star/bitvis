// Gåtene som åpner seg i et vindu. Hver tar imot fasit og kaller ferdig() når den er løst.
const kn=(t,f,k='')=>el('button',{class:'kn '+k,type:'button',onclick:f},t);
const naer=(b,...inn)=>el('div',{class:'naer',style:`background-image:url(img/${b}.webp)`},...inn);
const svar=()=>el('p',{class:'svar',role:'status'});
const papir=(...x)=>el('div',{class:'papir'},...x);

// Hjul med tall. gir {el, verdi()}
function hjul(n,tegn){const T=i=>tegn?tegn[i]:'0123456789',v=Array(n).fill(0),ut=v.map((_,i)=>el('output',{},T(i)[0]));
  const snu=(i,d)=>{v[i]=(v[i]+d+T(i).length)%T(i).length;ut[i].textContent=T(i)[v[i]];Lyd.klikk()};
  return{el:el('div',{class:'hjul'},...v.map((_,i)=>el('span',{},el('button',{type:'button','aria-label':`Hjul ${i+1} opp`,onclick:()=>snu(i,1)},'+'),ut[i],el('button',{type:'button','aria-label':`Hjul ${i+1} ned`,onclick:()=>snu(i,-1)},'−')))),verdi:()=>v.map((x,i)=>T(i)[x]).join('')}}

// Kodelås med hjul og ledetråder
function gateKode(tittel,tekst,n,fasit,feil,ferdig,ekstra=[],bilde){const h=hjul(n),s=svar();
  const prov=()=>{if(h.verdi()===fasit){Lyd.laas();ferdig()}else{Lyd.feil();s.textContent=feil}};
  ark(tittel,...(bilde?[naer(bilde,h.el,el('button',{class:'ratt',type:'button','aria-label':'Vri på rattet',onclick:prov}))]:[]),...tekst.map(t=>el('p',{},t)),...ekstra,...(bilde?[]:[h.el]),el('div',{class:'rad'},kn('Prøv koden',prov,'hoved'),s))}

// Gramofonen: velg en plate og sveiv opp fjæra. Trykk på coveret igjen for å stoppe
const OMDREININGER=4;
function gramofon(){let n=S.trukket||0;const merke=el('div',{class:'merke'}),s=svar();
  const arm=el('button',{type:'button',class:'sveiv','aria-label':'Sveiv',onclick(){Lyd.sveiv();if(!rolig)arm.animate([1,-1,1].map(y=>({transform:`scaleY(${y})`,easing:'ease-in-out'})),{duration:420});if(n<OMDREININGER){S.trukket=++n;lagre()}vis()}}),bord=el('div',{class:'spiller'},merke,arm);
  const kb=PLATER.map(([t,a],i)=>el('button',{type:'button',class:'plate','aria-label':`${t}, ${a}`,onclick:()=>{Lyd.klikk();S.plate=S.plate===i+1?0:i+1;lagre();vis()}},el('img',{src:`img/plate${i+1}.webp`,alt:''})));
  function vis(){const p=S.plate||0,gaar=p&&n>=OMDREININGER;bord.classList.toggle('paa',!!p);bord.classList.toggle('gaar',!!gaar);merke.style.backgroundImage=p?`url(img/plate${p}.webp)`:'';kb.forEach((b,i)=>b.setAttribute('aria-pressed',p===i+1));Musikk.oppdater();
    s.textContent=!p?(n<OMDREININGER?'Velg en plate, og trykk på sveiven for å trekke opp fjæra.':'Fjæra er stram. Velg en plate.'):!gaar?(n?`Fjæra strammes. ${OMDREININGER-n} ${OMDREININGER-n===1?'omdreining':'omdreininger'} igjen.`:'Plata ligger på. Trykk på sveiven for å trekke opp fjæra.'):S.stille?`${PLATER[p-1][0]} ligger på, men lyden er slått av i menyen.`:`${PLATER[p-1][0]} med ${PLATER[p-1][1]}. Trykk på coveret igjen for å stoppe.`}
  ark('Grammofonen',el('div',{class:'musikk'},bord,el('div',{class:'plater'},...kb)),s);vis()}

// Notelinjer med noter. C er hjelpelinja under systemet
const TONER={C:0,D:1,E:2,F:3,G:4,A:5},HZ={C:523,D:587,E:659,F:698,G:784,A:880};
function notelinje(rekke,plass=rekke.length){const B=90+plass*44;let u='';for(let i=0;i<5;i++)u+=`<path d="M10 ${30+i*14}H${B-10}"/>`;
  rekke.forEach((n,i)=>{const x=92+i*44,y=100-TONER[n]*7;if(n==='C')u+=`<path d="M${x-15} ${y}h30"/>`;u+=`<ellipse cx="${x}" cy="${y}" rx="9.5" ry="6.8" transform="rotate(-18 ${x} ${y})" fill="#241a14"/><path d="M${x+8.5} ${y-3}V${y-42}" stroke-width="2.2"/>`});
  return el('div',{html:`<svg class="noter" viewBox="0 0 ${B} 122" stroke="#241a14" stroke-width="1.5" role="img" aria-label="Noter: ${rekke.join(' ')||'ingen ennå'}"><text x="14" y="92" font-size="78" font-family="serif" stroke="none" fill="#241a14">𝄞</text>${u}</svg>`})}

// Klokkebrettet: spill melodien. De siste slagene vises som noter, og det er de som teller
const KLOKKER=['G','C','A','E','D','F'];
function gateKlokker(fasit,ferdig){let sp=[],slutt=false;const s=svar(),papp=el('div'),vis=()=>papp.replaceChildren(notelinje(sp,fasit.length));
  const kb=KLOKKER.map((n,i)=>{const b=el('button',{type:'button',class:'klokke','aria-label':`Klokke ${i+1}`,style:`left:${13.7+i*14.65}%;top:41%;height:48%`,onclick(){if(slutt)return;Lyd.klokke(HZ[n]);b.classList.remove('sving');void b.offsetWidth;b.classList.add('sving');sp=[...sp,n].slice(-fasit.length);vis();s.textContent='';
    if(sp.join('')===fasit){slutt=true;s.textContent='Den siste tonen blir hengende. Et sted klikker det i en lås.';setTimeout(ferdig,1500)}else if(sp.length===fasit.length)s.textContent='Klokkene tier. Ingenting skjer.'}});return b});
  vis();const bi=naer('klokker',...kb);bi.classList.add('kort');ark('Klokkebrettet',bi,el('p',{},'Seks klokker uten navn. Hver av dem har sin egen tone, og den skrives ned mens du spiller.'),papp,el('div',{class:'rad'},kn('Begynn på nytt',()=>{sp=[];s.textContent='';vis()}),s))}

// Lysbildet: halvparten av strekene er på glasset, resten på tapetet. Bildet kan vris og snus
const SEG=[[0,0,56,0],[0,0,0,52],[56,0,56,52],[0,52,56,52],[0,52,0,104],[56,52,56,104],[0,104,56,104]],SIFFER={3:[0,2,3,5,6],7:[0,2,5],2:[0,2,3,4,6]};
const VEGGEN=[[0,3],[2],[0,4]]; // segmentene som står på tapetet, per siffer
function gateLysbilde(tall){let v=S.bilde||{r:1,s:1};const str=(i,g)=>{const[a,b,d,e]=SEG[g];return`M${38+i*84+a} ${98+b}L${38+i*84+d} ${98+e}`};
  let glass='',vegg='';[...tall].forEach((t,i)=>SIFFER[t].forEach(g=>{VEGGEN[i].includes(g)?vegg+=str(i,g):glass+=str(i,g)}));
  const g=el('div',{html:`<svg viewBox="0 0 300 300" role="img" aria-label="Streker på tapetet og på lysbildet"><path d="${vegg}" stroke="#2a1a10"/><path d="M60 40l14 22M232 246l-20 14M120 252l-26 6" stroke="#2a1a10" stroke-width="4"/><g class="plate2" style="transform-origin:150px 150px"><path d="${glass}" stroke="#5a1420"/><path d="M12 12H288V288H12Z" stroke="#0006" stroke-width="5"/></g></svg>`}),p=g.querySelector('.plate2');
  const vis=()=>{p.style.transform=`scaleX(${v.s?-1:1}) rotate(${v.r*90}deg)`;S.bilde=v;lagre()};
  ark('Lanternen',el('div',{class:'vegg'},g),el('p',{},'Lyset kaster strekene fra glassplata på tapetet, der noen har tegnet streker fra før.'),el('div',{class:'rad'},kn('Vri lysbildet',()=>{Lyd.klikk();v={...v,r:v.r+(v.s?-1:1)};vis()}),kn('Snu lysbildet',()=>{Lyd.klikk();v={...v,s:!v.s};vis()})));vis()}

// Orgelet: hvert register drar med seg naboene
const UTE=[0,0,0,1,0,1];
function gateOrgel(ferdig){let v=S.register||[0,0,0,0,0,0],slutt=false;const s=svar();
  const kb=v.map((_,i)=>el('button',{type:'button','aria-label':`Register ${i+1}`,onclick(){if(slutt)return;Lyd.klikk();v=v.map((x,j)=>Math.abs(i-j)<2?1-x:x);S.register=v;lagre();vis();if(v.join()===UTE.join()){slutt=true;Lyd.hvisk();s.textContent='Orgelet trekker pusten.';setTimeout(ferdig,1300)}}},el('i')));
  const vis=()=>kb.forEach((b,i)=>b.setAttribute('aria-pressed',!!v[i]));vis();
  ark('Trøorgelet',el('div',{class:'register'},...kb.map((b,i)=>el('div',{},b,el('span',UTE[i]?{class:'ute',role:'img','aria-label':'Blank messing'}:{})))),el('p',{},'Seks registre. Under to av dem er messingen slitt blank, som om akkurat de to alltid sto ute. Trekker du i ett, følger naboene med.'),s)}

// Åndebrettet: linsen glir fra bokstav til bokstav. Ingenting skrives ned for spilleren
const BRETT=Object.fromEntries([...'ABCDEFGHIJKLMNOPQRSTUVWXYZÆØÅ'].map((b,i)=>{const r=i<10?0:i<20?1:2,n=r<2?10:9,k=i-r*10,t=(k-(n-1)/2)/((n-1)/2);return[b,[50+t*(r<2?36:32),36+r*17+t*t*6]]}));
function gateBrett(ord,ferdig){const s=svar(),b=el('b'),pek=el('div',{class:'peker'},el('img',{src:'img/planchette.webp',alt:''}),b);let gaar=false;
  const til=(x,y)=>{pek.style.left=x-12.1+'%';pek.style.top=y-10.6+'%'};til(50,86);const vent=t=>new Promise(r=>setTimeout(r,t));
  async function still(){if(gaar)return;gaar=true;knapp.disabled=true;s.textContent='Fingrene dine hviler på treet. Så begynner det å gli.';Lyd.hvisk();await vent(1200);
    for(const t of ord){if(!pek.isConnected)return;pek.classList.remove('ro');til(...BRETT[t]);await vent(1350);b.textContent=t;pek.classList.add('ro');Lyd.tikk();await vent(1100)}
    if(!pek.isConnected)return;pek.classList.remove('ro');til(50,86);s.textContent='Hjertet stopper. Hun sier det gjerne igjen.';gaar=false;knapp.disabled=false;ferdig()}
  const knapp=kn('Hva tok livet av deg?',still,'hoved');
  ark('Åndebrettet',naer('brett',...Object.entries(BRETT).map(([t,[x,y]])=>el('b',{class:'bokstav',style:`left:${x}%;top:${y}%`},t)),pek),el('div',{class:'rad'},knapp,s))}

// Viserne: spar i smijern med lys langs kanten. Tegnet rett opp fra (317,292)
const JERN='fill="url(#jern)" fill-rule="evenodd" stroke="#120d0a" stroke-width="1.2" stroke-linejoin="round"';
const VISERE=`<defs><linearGradient id="jern" x1="0" x2="1"><stop offset="0" stop-color="#5b5a62"/><stop offset=".45" stop-color="#26242a"/><stop offset="1" stop-color="#121014"/></linearGradient><radialGradient id="nav" cx=".35" cy=".3"><stop offset="0" stop-color="#ffe9ac"/><stop offset=".5" stop-color="#b98a35"/><stop offset="1" stop-color="#5a3a10"/></radialGradient></defs>
<g class="t"><path ${JERN} d="M312.500 322Q310 306 313 292L314.800 236Q309 235 309 230Q309 225 314 224L315 217Q297 220 296 206Q296 194 307 187Q315 181 317 168Q319 181 327 187Q338 194 338 206Q337 220 319 217L320 224Q325 225 325 230Q325 235 319.200 236L321 292Q324 306 321.500 322Q317 328 312.500 322Z"/><path d="M302 206Q302 198 310 192" fill="none" stroke="#8d8b96" stroke-width="1.800" stroke-linecap="round"/></g>
<g class="m"><path ${JERN} d="M313.500 334Q311 312 314 292L315.400 214Q311 213 311 209Q311 205 315.500 204L315.800 196Q309 192 309 184Q310 176 315 170Q316.500 166 317 141Q317.500 166 319 170Q324 176 325 184Q325 192 318.200 196L318.500 204Q323 205 323 209Q323 213 318.600 214L320 292Q323 312 320.500 334Q317 340 313.500 334Z"/><path d="M313 184Q313 179 316 175" fill="none" stroke="#8d8b96" stroke-width="1.400" stroke-linecap="round"/></g>
<circle cx="317" cy="292" r="11" fill="url(#nav)" stroke="#2a1708" stroke-width="2"/><circle cx="317" cy="292" r="3.500" fill="#4a2f0e"/>`;
// Uret: still viserne og sett pendelen i gang
function gateUr(tider,ferdig){let m=S.urtid??0;const s=svar(),sk=el('div',{class:'',style:'inset:0',html:`<svg class="urskive" viewBox="0 0 640 535">${VISERE}</svg>`}),T=sk.querySelector('.t'),M=sk.querySelector('.m'),h=el('output'),mi=el('output');
  for(const g of[T,M])g.style.transformOrigin='317px 292px';const vis=()=>{T.style.transform=`rotate(${m/2}deg)`;M.style.transform=`rotate(${m*6}deg)`;h.textContent=(Math.floor(m/60)%12+12)%12||12;mi.textContent=String(((m%60)+60)%60).padStart(2,'0');S.urtid=m};
  const f2=(d,t)=>el('button',{type:'button','aria-label':t,onclick(){Lyd.klikk();m+=d;s.textContent='';vis()}},d>0?'+':'−');vis();
  const gaar=x=>{const n=tider[((x%720)+720)%720];if(n){lagre();return ferdig(n)}Lyd.slag();s.textContent='Pendelen svinger noen slag og stopper. Huset husker ingenting fra da.'};
  const sett=Object.entries(tider).filter(([,n])=>f('v_'+n)).map(([t])=>+t).sort((a,b)=>a-b).map(t=>kn(`${Math.floor(t/60)}.${String(t%60).padStart(2,'0')}`,()=>{m=t;vis();gaar(t)}));
  ark('Gulvuret',naer('ur',sk),el('div',{class:'urvalg'},el('span',{},'Timer'),f2(-60,'Én time tilbake'),h,f2(60,'Én time frem'),el('span',{},'Minutter'),f2(-5,'Fem minutter tilbake'),mi,f2(5,'Fem minutter frem')),el('div',{class:'rad'},kn('Sett pendelen i gang',()=>gaar(m),'hoved'),...sett),s)}

// Skålvekta i messing. Armen står i (385,128), skålene henger i (220,128) og (550,128)
const STREK='stroke="#2a1708" stroke-width="2.500" stroke-linejoin="round"';
const VEKT=`<svg class="vekt" viewBox="0 0 640 535"><defs>
<linearGradient id="ms" x1="0" x2="1"><stop offset="0" stop-color="#6b4715"/><stop offset=".25" stop-color="#f1cf7c"/><stop offset=".45" stop-color="#c3923c"/><stop offset="1" stop-color="#573709"/></linearGradient>
<linearGradient id="mb" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#f6da8e"/><stop offset=".4" stop-color="#bf8d38"/><stop offset="1" stop-color="#6a4512"/></linearGradient>
<linearGradient id="bolle" x1="0" x2="1" y1="0" y2=".5"><stop offset="0" stop-color="#8a5f20"/><stop offset=".22" stop-color="#f7dc92"/><stop offset=".5" stop-color="#bd8a36"/><stop offset="1" stop-color="#4f3109"/></linearGradient>
<linearGradient id="inni" x1="0" x2="1"><stop offset="0" stop-color="#4d300b"/><stop offset="1" stop-color="#a87a2e"/></linearGradient>
<radialGradient id="past" cx=".38" cy=".3"><stop offset="0" stop-color="#fffef8"/><stop offset=".7" stop-color="#e6dfcd"/><stop offset="1" stop-color="#b3a98f"/></radialGradient></defs>
<ellipse cx="392" cy="394" rx="112" ry="11" fill="#1a0c04" opacity=".55"/>
<g ${STREK}><path d="M289 392q-2-14 14-15h164q16 1 14 15z" fill="url(#ms)"/><path d="M312 377q8-15 34-19h78q26 4 34 19z" fill="url(#mb)"/><path d="M362 358q3-10 12-14h22q9 4 12 14z" fill="url(#ms)"/>
<path d="M376 344q-9-22 3-48q-5-5-1-11l2-118q-4-5 0-11h10q4 6 0 11l2 118q4 6-1 11q12 26 3 48z" fill="url(#ms)"/><path d="M372 296h26M374 285h22M375 167h20" fill="none"/>
<path d="M349 222q36 26 72 0l-5-9q-31 20-62 0z" fill="url(#mb)"/></g><path d="M357 220l2-4M366 225l2-5M375 228l1-5M385 229v-6M395 228l-1-5M404 225l-2-5M413 220l-2-4" stroke="#2a1708" stroke-width="1.500"/>
${[220,550].map(x=>`<g class="skaal"><path d="M${x} 130L${x-74} 284M${x} 130L${x+74} 284M${x} 130L${x-14} 276" fill="none" stroke="#2a1708" stroke-width="4.500"/><path d="M${x} 130L${x-74} 284M${x} 130L${x+74} 284M${x} 130L${x-14} 276" fill="none" stroke="#e0b65c" stroke-width="2.200" stroke-dasharray="5 2.500"/>
<ellipse cx="${x}" cy="286" rx="80" ry="13" fill="url(#inni)" ${STREK}/><g class="oppi"></g><path d="M${x-80} 286a80 13 0 0 0 160 0q-8 46-58 52h-44q-50-6-58-52z" fill="url(#bolle)" ${STREK}/><path d="M${x-71} 306q71 18 142 0" fill="none" stroke="#5d3c0f" stroke-width="1.500"/><path d="M${x-52} 312q8 12 22 17" fill="none" stroke="#fff3c4" stroke-width="3" stroke-linecap="round" opacity=".7"/><path d="M${x-16} 338h32l-6 8h-20z" fill="url(#ms)" ${STREK}/><circle cx="${x}" cy="130" r="7" fill="none" stroke="#2a1708" stroke-width="5.500"/><circle cx="${x}" cy="130" r="7" fill="none" stroke="#e0b65c" stroke-width="2.500"/></g>`).join('')}
<g class="arm"><path d="M382 138h6l-2 74h-2z" fill="#3a2a1a" stroke="#1a0f06"/><path d="M212 124q-4-10 7-12q10 0 12 8q44 2 78-10q40-14 76-14t76 14q34 12 78 10q2-8 12-8q11 2 7 12q-3 8-13 8q-50 6-90-4q-36-8-70-8t-70 8q-40 10-90 4q-10 0-13-8z" fill="url(#mb)" ${STREK}/><path d="M238 126q42 2 76-8q38-10 71-10t71 10q34 10 76 8" fill="none" stroke="#fff0b8" stroke-width="1.500" opacity=".7"/><path d="M385 62q9 10 4 19q8 4 6 13h-20q-2-9 6-13q-5-9 4-19z" fill="url(#ms)" ${STREK}/><circle cx="385" cy="120" r="15" fill="url(#nav2)" ${STREK}/><circle cx="385" cy="120" r="5" fill="#5a3a10"/></g></svg>`.replace('</defs>','<radialGradient id="nav2" cx=".35" cy=".3"><stop offset="0" stop-color="#ffe9ac"/><stop offset=".5" stop-color="#b98a35"/><stop offset="1" stop-color="#5a3a10"/></radialGradient></defs>');
// Opptil ni pastiller i en skål, stablet i rader
const stabel=(x,l)=>l.map((n,i)=>{const r=i<4?0:i<7?1:2,f=[0,4,7][r],a=Math.min([4,3,2][r],l.length-f),X=x+(i-f-(a-1)/2)*35,Y=276-r*29;return`<circle cx="${X}" cy="${Y}" r="17" fill="url(#past)" stroke="#3a2f22" stroke-width="2"/><text x="${X}" y="${Y+6}" text-anchor="middle" font-family="Elite" font-size="19" fill="#2a2622">${n+1}</text>`}).join('');
// Vekta: ni pastiller, én er tyngre, to veiinger. Vekta svarer alltid det som hjelper minst, så flaks holder ikke
function gateVekt(ferdig){let sk,mul,n,velger;const s=svar(),logg=el('ol',{class:'veiinger'}),arm=el('div',{style:'inset:0',html:VEKT});
  const kb=Array.from({length:9},(_,i)=>el('button',{type:'button','aria-label':`Pastill ${i+1}`,onclick(){Lyd.klikk();if(velger){if(mul.length===1&&mul[0]===i){kb[i].className='valgt';velger=false;Lyd.laas();s.textContent='Den er tyngre enn de andre. Overflaten er sprukket, som om noe har trukket inn i den.';setTimeout(ferdig,1600)}else{const flere=mul.length>1;Lyd.feil();nytt();s.textContent=flere?'Den var ikke tung nok. To veiinger kan peke ut én eneste pastill, men etter dine var det flere å velge mellom. Pastillene er blandet, prøv igjen.':'Den veier som de andre. Pastillene er blandet, prøv igjen.'}return}sk[i]=(sk[i]+1)%3;vis();vipp(0);s.textContent=''}},String(i+1)));
  const sett=x=>sk.flatMap((v,i)=>v===x?[i]:[]);
  function vipp(d){arm.querySelector('.arm').style.transform=`rotate(${d*9}deg)`;const g=arm.querySelectorAll('.skaal');g[0].style.transform=`translateY(${-d*28}px)`;g[1].style.transform=`translateY(${d*28}px)`}
  function vis(){kb.forEach((b,i)=>{b.className=['','v','h'][sk[i]];b.setAttribute('aria-label',`Pastill ${i+1}${['',', venstre skål',', høyre skål'][sk[i]]}`)});arm.querySelectorAll('.oppi').forEach((g,i)=>g.innerHTML=stabel([220,550][i],sett(i+1)));om.hidden=!n;vei.disabled=n>=2;tekst.textContent=velger?'Begge veiingene er brukt. Trykk på pastillen du mener er den tunge.':n?'Én veiing igjen. Tøm skålene og legg på nytt.':'Én av de ni pastillene er tyngre enn de andre. Vekta tåler to veiinger, og så må du peke ut den tunge. Trykk én gang på en pastill for venstre skål, to ganger for høyre.'}
  function veie(){const v=sett(1),h=sett(2);if(!v.length||v.length!==h.length){s.textContent='Det må ligge like mange i hver skål.';return}const k=[mul.filter(i=>!v.includes(i)&&!h.includes(i)),mul.filter(i=>v.includes(i)),mul.filter(i=>h.includes(i))],st=Math.max(...k.map(x=>x.length)),b=k.map((x,i)=>i).filter(i=>k[i].length===st),u=b[Math.random()*b.length|0];
    mul=k[u];n++;vipp([0,-1,1][u]);Lyd.tikk();s.textContent=['Skålene står likt.','Den venstre skåla synker.','Den høyre skåla synker.'][u];logg.append(el('li',{},`Veiing ${n}: ${v.map(x=>x+1).join(', ')} mot ${h.map(x=>x+1).join(', ')}. ${['Likt.','Venstre var tyngst.','Høyre var tyngst.'][u]}`));if(n>=2)velger=true;vis()}
  const vei=kn('Vei',veie,'hoved'),om=kn('Begynn forfra',()=>{nytt();s.textContent=''}),tekst=el('p');function nytt(){sk=Array(9).fill(0);mul=[...sk.keys()];n=0;velger=false;logg.replaceChildren();vis();vipp(0)}
  nytt();ark('Skålvekta',naer('disk',arm),tekst,el('div',{class:'pastiller'},...kb),logg,el('div',{class:'rad'},vei,kn('Tøm skålene',()=>{sk.fill(0);vis();vipp(0)}),om),s)}

// Dråpene: blå, rød og klar mot smuler av pastillen. Utslagene er oppdiktet
const DRAAPER=[['blå','ingenting',null],['røde','gult','#e0a800'],['klare','melkehvitt','#8f9a9c']];
function gateProver(ferdig){const t=S.drypp||{},s=svar(),sk=DRAAPER.map(([, ,c],i)=>el('i',{class:'skaalen',style:`left:${18.8+i*31.2}%;background:${c||'transparent'}`}));
  const kb=DRAAPER.map(([n,u],i)=>el('button',{type:'button',class:'draape',style:`left:${18.8+i*31.2}%`,'aria-label':`Drypp ${n}`,onclick(){if(t[i])return;t[i]=1;S.drypp=t;lagre();Lyd.vann();vis(i);if(DRAAPER.every((_,j)=>t[j]))ferdig()}}));
  const vis=i=>{sk.forEach((e,j)=>e.classList.toggle('paa',!!t[j]&&!!DRAAPER[j][2]));s.replaceChildren(...DRAAPER.flatMap(([n,u],j)=>t[j]?[el('span',{style:'display:block'},`De ${n} dråpene: ${u==='ingenting'?'smulene endrer seg ikke':'smulene blir '+(u==='gult'?'gule':'melkehvite')}.`)]:[]))};
  ark('Apotekerens dråper',naer('prover',...sk,...kb),el('p',{},'Du smuler litt av den tunge pastillen i hver skål. Trykk på en flaske for å dryppe.'),s);vis()}

// Den siste samtalen: hvem, hva og hvorfor
function gateSvar(sporsmaal,fasit,ferdig,feil){const v=[null,null,null],s=svar();
  const rader=sporsmaal.flatMap(([q,...a],r)=>{const kb=a.map((t,i)=>el('button',{type:'button',class:'kn','aria-pressed':false,onclick(){Lyd.klikk();v[r]=i;kb.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));s.textContent=''}},t));return[el('p',{style:'margin-bottom:6px;font-weight:700'},q),el('div',{class:'valg',role:'group','aria-label':q},...kb)]});
  ark('Lerka lytter',el('p',{},'«Si det høyt, så huset hører det. Hvem var det?»'),...rader,el('div',{class:'rad'},kn('Si det til henne',()=>{if(v.includes(null)){s.textContent='Hun venter på hele historien.';return}v.join()===fasit.join()?ferdig():feil()},'hoved'),s))}

// Bokstavlåsen på kista
function gateOrdlaas(tegn,fasit,ferdig){const h=hjul(fasit.length,tegn),s=svar();ark('Kista',el('p',{},'Fem bokstavhjul i messing. Over dem er det risset inn: «Det som tok livet av meg.»'),h.el,el('div',{class:'rad'},kn('Prøv ordet',()=>{if(h.verdi()===fasit){Lyd.laas();ferdig()}else{Lyd.feil();s.textContent='Låsen rikker seg ikke.'}},'hoved'),s))}
