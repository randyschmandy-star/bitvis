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
  ark('Gramofonen',el('div',{class:'musikk'},bord,el('div',{class:'plater'},...kb)),s);vis()}

// Revet bilde: bytt om på seksten biter til bildet er helt. Det som er lagt, huskes til neste gang
const BITER=[10,7,12,1,4,15,2,9,0,13,6,11,14,3,8,5];
function gateFoto(lost,ferdig){let r=lost?BITER.map((_,i)=>i):(S.biter||BITER).slice(),valgt=null;const s=svar(),n=el('div',{class:'biter'}),b=el('div',{class:'bord'},n);
  const knapper=r.map((_,i)=>el('button',{type:'button',onclick(){if(lost)return;Lyd.klikk();if(valgt===null)valgt=i;else{[r[i],r[valgt]]=[r[valgt],r[i]];valgt=null;S.biter=r.slice();lagre()}vis();if(r.every((x,i)=>x===i)){lost=true;vis();Lyd.funn();s.textContent='Bildet er helt. Slik så det ut her inne den siste kvelden.';ferdig()}}}));
  function vis(){b.classList.toggle('hel',lost);knapper.forEach((k,i)=>{k.style.backgroundPosition=`${r[i]%4*100/3}% ${(r[i]/4|0)*100/3}%`;k.setAttribute('aria-pressed',valgt===i);k.setAttribute('aria-label',`Plass ${i+1}, bit ${r[i]+1}`);k.dataset.bit=r[i]})}
  n.append(...knapper);ark('Det revne bildet',b,...(lost?[]:[el('p',{},'Noen har revet et fotografi i seksten biter. Trykk på to biter for å bytte plass på dem.')]),s);vis()}

// Streker risset i veggen: én rad for hver person
function streker(rader){let u='';rader.forEach(([navn,n],r)=>{const y=150+r*92;u+=`<text x="205" y="${y+38}" font-family="Elite" font-size="30" stroke="none" fill="#4a3a2a">${navn}</text>`;for(let i=0;i<n;i++){const g=i/5|0,k=i%5,x=298+g*72+k*12;u+=k===4?`<path d="M${x-56} ${y+44}L${x-2} ${y+6}"/>`:`<path d="M${x} ${y+2+(i*7+r*3)%5}L${x+(i*5+r)%4-1} ${y+46-(i*3)%5}"/>`}});
  return el('div',{style:'inset:0',html:`<svg viewBox="0 0 640 535" width="100%" height="100%" fill="none" stroke="#4a3a2a" stroke-width="4" stroke-linecap="round" role="img" aria-label="${rader.map(([a,n])=>`${a}: ${n} streker`).join(', ')}">${u}</svg>`})}

// Vannfilteret: legg fem lag i riktig rekkefølge. Det første havner nederst, som i en ekte krukke. fasit er ovenfra
function gateVann(fasit,ferdig){let v=[];const s=svar(),L=el('div',{class:'lag'}),navn={stein:'Stein',grus:'Grus',sand:'Sand',kull:'Kull',klut:'Klut'};
  const kb=['kull','klut','stein','sand','grus'].map(n=>{const b=kn(navn[n],()=>{if(v.includes(n))return;Lyd.klikk();v.push(n);Lyd.oppi(n);s.textContent='';vis(true)});b.dataset.n=n;return b});
  function vis(ny){L.replaceChildren(...v.map((x,i)=>el('div',{class:ny&&i===v.length-1?'ny':'',role:'img','aria-label':navn[x],style:`bottom:${i*19.2}%;z-index:${9-i};background-image:url(img/lag-${x}.webp)`})));kb.forEach(b=>{const p=v.includes(b.dataset.n);b.disabled=p;b.style.opacity=p?.35:1})}
  ark('Vannfilteret',naer('vann',L,el('div',{class:'glass'})),el('p',{},'Et hjemmelaget filter, tømt for innhold. Det du legger i først, havner nederst.'),el('div',{class:'rad',style:'margin-bottom:12px'},...kb),el('div',{class:'rad'},kn('Prøv filteret',()=>{if(v.length<5){s.textContent='Alle fem lagene må på plass.';return}if(v.slice().reverse().join()===fasit.join()){Lyd.laas();ferdig()}else{Lyd.feil();s.textContent='Det drypper grått ut av kranen. Feil rekkefølge.'}},'hoved'),kn('Tøm',()=>{Lyd.klikk();v=[];s.textContent='';vis()}),s));vis()}

// Koblingstavla: vri på bitene til strømmen når alle tre pærene. 1 opp, 2 høyre, 4 ned, 8 venstre
const TAVLE=[6,6,10,10,6,9,6,10,5,3,5,12,11,10,11,10],TAVLESTART=[1,2,1,1,3,1,2,1,1,2,1,0,2,1,1,1];
function gateTavle(ferdig){const snu=TAVLESTART.slice(),s=svar(),rot=(m,k)=>{for(;k--;)m=(m<<1|m>>3)&15;return m},D=[[1,-4,4],[2,1,8],[4,4,1],[8,-1,2]];let slutt=false;
  const kb=TAVLE.map((m,i)=>el('button',{type:'button','aria-label':`Bit ${i+1}`,onclick(){if(slutt)return;snu[i]++;Lyd.klikk();vis()},html:`<svg viewBox="0 0 100 100"><path d="${[[1,'M50 50V0'],[2,'M50 50H100'],[4,'M50 50V100'],[8,'M50 50H0']].filter(x=>m&x[0]).map(x=>x[1]).join('')}"/></svg>`}));
  const p=[0,1,3].map(r=>el('i',{class:'paere',style:`top:${15+r*18+4.5}%`}));
  function vis(){const M=TAVLE.map((m,i)=>rot(m,snu[i]%4)),paa=new Set(),k=M[12]&8?[12]:[];while(k.length){const i=k.pop();if(paa.has(i))continue;paa.add(i);for(const[b,d,mot]of D){const j=i+d;if(!(M[i]&b)||j<0||j>15||(b===2&&i%4===3)||(b===8&&i%4===0))continue;if(M[j]&mot)k.push(j)}}
    kb.forEach((b,i)=>{b.classList.toggle('paa',paa.has(i));b.firstChild.style.transform=`rotate(${snu[i]*90}deg)`});const l=[3,7,15].map(i=>paa.has(i)&&!!(M[i]&2));p.forEach((x,i)=>x.classList.toggle('paa',l[i]));const n=l.filter(Boolean).length;s.textContent=n?`${n} av 3 pærer lyser.`:'';if(n===3){slutt=true;setTimeout(ferdig,900)}}
  ark('Koblingstavla',el('div',{class:'skap'},el('i',{class:'inn',style:'top:76%'}),el('div',{class:'nett'},...kb),...p),el('p',{},'Batteriet gir strøm nederst til venstre. Trykk på en bit for å vri den. Strømmen må nå alle tre pærene.'),s);vis()}

// Feltradioen: still inn frekvensen. Nær en stasjon stiger signalet, og den som sender morse, blinker i lampa og skrives ned tegn for tegn
const MORSE={A:'.-',B:'-...',C:'-.-.',D:'-..',E:'.',F:'..-.',G:'--.',H:'....',I:'..',J:'.---',K:'-.-',L:'.-..',M:'--',N:'-.',O:'---',P:'.--.',Q:'--.-',R:'.-.',S:'...',T:'-',U:'..-',V:'...-',W:'.--',X:'-..-',Y:'-.--',Z:'--..','Æ':'.-.-','Ø':'---.','Å':'.--.-'};
const tegnene=m=>m.replaceAll('.','·').replaceAll('-','−');
function gateRadio(stasjoner,funnet){let v=S.frekvens||88,tid=[],paa=-1;const s=svar(),lampe=el('i',{class:'lampe'}),knott=el('i',{class:'knott'}),skala=el('div',{class:'skala'}),logg=el('p',{class:'morse','aria-live':'polite'}),ut=el('b'),sus=Sus(),stemmer=stasjoner.map(x=>x.lyd?Stemme(x.lyd):null);
  const inn=el('input',{type:'range',min:880,max:1080,step:1,id:'fr',oninput:e=>{v=e.target.value/10;vis()}});
  const stopp=()=>{tid.forEach(clearTimeout);tid=[];lampe.classList.remove('paa')};
  function morse(ord){let t=700;const E=230;for(const b of ord){for(const k of MORSE[b]){const l=(k==='.'?1:3)*E;tid.push(setTimeout(()=>{lampe.classList.add('paa');Lyd.pip(l/1000)},t),setTimeout(()=>lampe.classList.remove('paa'),t+l));t+=l+E}tid.push(setTimeout(()=>{logg.textContent+=tegnene(MORSE[b])+'   '},t));t+=E*3}
    tid.push(setTimeout(()=>{logg.textContent+='/   '},t),setTimeout(()=>{logg.textContent='';morse(ord)},t+2600))}
  function vis(){S.frekvens=v;stemmer.forEach((x,i)=>x?.styrke(Math.max(0,1-Math.abs(stasjoner[i].fr-v)/1)**2));inn.value=Math.round(v*10);ut.textContent=v.toFixed(1).replace('.',',')+' MHz';knott.style.transform=`rotate(${(v-98)*14}deg)`;
    let n=-1,sig=0;stasjoner.forEach((x,i)=>{const q=Math.max(0,1-Math.abs(x.fr-v)/1.2);if(q>sig){sig=q;n=i}});const treff=n>=0&&Math.abs(stasjoner[n].fr-v)<.15?n:-1;
    let u='';for(let i=88;i<=108;i+=1){const x=14+(i-88)*13.6;u+=`<path d="M${x} 20v${i%4?10:18}"/>`;if(i%4===0)u+=`<text x="${x}" y="14" text-anchor="middle">${i}</text>`}for(let i=0;i<8;i++)u+=`<rect x="${100+i*13}" y="52" width="10" height="9" fill="${i<Math.round(sig*8)?'#ffb54d':'#4d3b22'}" stroke="none"/>`;
    skala.innerHTML=`<svg viewBox="0 0 300 70" preserveAspectRatio="none" stroke="#e8b866" fill="#e8b866" stroke-width="1.5" font-size="12" font-family="Elite"><g>${u}</g><path d="M${14+(v-88)*13.6} 16V48" stroke="#ff5a36" stroke-width="3"/></svg>`;
    sus.styrke(treff>=0?.15:1-sig*.7);if(treff===paa)return;paa=treff;stopp();logg.textContent='';if(treff<0){s.textContent='Bare sus.';return}const x=stasjoner[treff];s.textContent=x.tekst;if(x.morse){morse(x.morse);funnet()}}
  const flytt=d=>{v=Math.max(88,Math.min(108,Math.round((v+d)*10)/10));Lyd.klikk();vis()};
  Musikk.demp(true);ark('Feltradioen',naer('radio',skala,knott,lampe),el('div',{class:'skyver'},el('label',{for:'fr'},'Frekvens: ',ut),el('button',{type:'button','aria-label':'Ned',onclick:()=>flytt(-.1)},'−'),inn,el('button',{type:'button','aria-label':'Opp',onclick:()=>flytt(.1)},'+')),s,logg);
  vis();const vakt=setInterval(()=>{if(!skala.isConnected){stopp();sus.slutt();stemmer.forEach(x=>x?.slutt());lagre();clearInterval(vakt)}},150)}

// Bokstavlåsen på kjettingen
function gateLaas(tegn,fasit,ferdig){const h=hjul(fasit.length,tegn),s=svar();ark('Hengelåsen',naer('laas'),el('p',{},'En tung hengelås med fem bokstavhjul. Noen har risset inn i messingen: «Det vi er.»'),h.el,el('div',{class:'rad'},kn('Dra i låsen',()=>{if(h.verdi()===fasit){Lyd.laas();ferdig()}else{Lyd.feil();s.textContent='Kjettingen rasler, men låsen holder.'}},'hoved'),s))}

// Glassruta: åtte skår dras på plass. Et trykk vrir en kvart omgang. STEDER er malt på glasset i urekkefølge, med nummer
const STEDER=[{navn:'New Zealand',b:174.3,l:-41,ramme:[165.5,179.5,-48,-33.5],midt:[566,236]},{navn:'Madagaskar',b:46.6,l:-19.5,ramme:[42,52,-27,-11],midt:[116,232]},{navn:'Florida',b:-81.2,l:26.6,ramme:[-87,-78.5,24,32.5],midt:[338,236]}];
const RUTE=(()=>{const P={A:[0,0],B:[250,0],C:[470,0],D:[680,0],E:[680,210],F:[680,470],G:[430,470],H:[190,470],I:[0,470],J:[0,250],P:[215,190],Q:[420,150],R:[520,300],T:[300,330]};
  const kant=(a,b)=>{const[p,q]=[a,b].sort(),[x,y]=P[p],[u,v]=P[q];if(x===u&&(x===0||x===680)||y===v&&(y===0||y===470))return[];const k=(p.charCodeAt()*7+q.charCodeAt()*13)%5-2,m=(t,d)=>[x+(u-x)*t-(v-y)*d,y+(v-y)*t+(u-x)*d],r=[m(.36,.03*k+.02),m(.68,-.035*k+.015)];return a===p?r:r.reverse()};
  return['ABPJ','BCQP','CDEQ','QEFR','RFGT','PQRT','TGH','JPTHI'].map(s=>[...s].flatMap((c,i)=>[P[c],...kant(c,s[(i+1)%s.length])]))})();
function kystSti([x0,x1,y0,y1],[mx,my],w=190,h=330){const k=Math.cos((y0+y1)/2*Math.PI/180),z=Math.min(w/((x1-x0)*k),h/(y1-y0)),X=b=>(mx+(b-(x0+x1)/2)*k*z).toFixed(1),Y=l=>(my-(l-(y0+y1)/2)*z).toFixed(1);let d='';
  for(const r of KYST){let paa=false;for(let i=0;i<r.length;i+=2){const b=r[i]/10,l=r[i+1]/10;if(b<x0||b>x1||l<y0||l>y1){paa=false;continue}d+=(paa?'L':'M')+X(b)+' '+Y(l);paa=true}}return{d,X,Y}}
function gateRute(lost,ferdig){const s=svar(),OX=60,OY=100,start=[[640,150,1],[150,520,2],[420,560,3],[130,170,1],[650,470,2],[300,120,3],[560,330,1],[300,400,2]];
  const midt=RUTE.map(p=>[0,1].map(k=>p.reduce((a,q)=>a+q[k],0)/p.length)),maal=midt.map(([x,y])=>[x+OX,y+OY]);
  const B=S.skaar||=start.map(([x,y,v])=>({x,y,v,fast:0}));if(lost)B.forEach((b,i)=>{[b.x,b.y]=maal[i];b.v=0;b.fast=1});
  const maling=STEDER.map((q,i)=>{const{d,X,Y}=kystSti(q.ramme,q.midt),x=+X(q.b),y=+Y(q.l),[nx,ny]=[q.midt[0]+(i===1?62:-66),q.midt[1]+(i===1?130:-118)];return`<path d="${d}"/><path d="M${x-13} ${y-12}L${x+12} ${y+13}M${x+13} ${y-13}L${x-12} ${y+12}" stroke-width="7"/><circle cx="${nx}" cy="${ny}" r="25"/><text x="${nx}" y="${ny+13}" text-anchor="middle">${i+1}</text>`}).join('');
  const sti=p=>'M'+p.map(q=>q.map(v=>v.toFixed(1)).join(' ')).join('L')+'Z';
  const boks=el('div',{style:'inset:0',html:`<svg class="rute" viewBox="0 0 800 669" width="100%" height="100%"><defs><g id="maling" fill="none" stroke="#8f1d14" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" font-family="Elite" font-size="36">${maling.replaceAll('<text ','<text fill="#8f1d14" stroke="none" ')}</g>${RUTE.map((p,i)=>`<clipPath id="sk${i}"><path d="${sti(p)}"/></clipPath>`).join('')}</defs>
    <rect x="${OX}" y="${OY}" width="680" height="470" fill="#0003" stroke="#d9d3bd" stroke-opacity=".55" stroke-width="3" stroke-dasharray="14 10"/>${RUTE.map((p,i)=>`<g class="skaar" tabindex="0" role="button" aria-label="Glasskår ${i+1}" data-i="${i}"><g transform="translate(${-midt[i][0]} ${-midt[i][1]})"><path d="${sti(p)}" fill="#c9dcda" fill-opacity=".8"/><g clip-path="url(#sk${i})"><path d="M${midt[i][0]-90} 520L${midt[i][0]+130} -40h34L${midt[i][0]-40} 520Z" fill="#fff" opacity=".3"/><use href="#maling"/></g><path d="${sti(p)}" fill="none" stroke="#f4fbf8" stroke-width="5" stroke-linejoin="round"/><path d="${sti(p)}" fill="none" stroke="#25302e" stroke-width="2" stroke-linejoin="round"/></g></g>`).join('')}</svg>`}),svg=boks.firstChild,G=[...svg.querySelectorAll('.skaar')];
  const sett1=i=>{const b=B[i];G[i].setAttribute('transform',`translate(${b.x} ${b.y}) rotate(${b.v*90})`);G[i].classList.toggle('fast',!!b.fast)};
  const slipp=i=>{const b=B[i];if(!b.fast&&b.v%4===0&&Math.hypot(b.x-maal[i][0],b.y-maal[i][1])<34){[b.x,b.y]=maal[i];b.v=0;b.fast=1;Lyd.skaar();svg.insertBefore(G[i],svg.querySelector('.skaar'))}sett1(i);lagre();const n=B.filter(b=>b.fast).length;if(n===8){s.textContent='Ruta er hel igjen. Tre kyster, tre kryss, og et tall ved hver.';if(!lost){lost=true;Lyd.funn();ferdig()}}else s.textContent=`${n} av 8 skår er på plass.`};
  const vri=i=>{if(B[i].fast)return;B[i].v=(B[i].v+1)%4;Lyd.klikk();slipp(i)};
  let drar=null;const pkt=e=>{const r=svg.getBoundingClientRect();return[(e.clientX-r.left)*800/r.width,(e.clientY-r.top)*669/r.height]};
  G.forEach((g,i)=>{g.onpointerdown=e=>{if(B[i].fast)return;e.preventDefault();const[x,y]=pkt(e);drar={i,dx:B[i].x-x,dy:B[i].y-y,x,y,flytt:false};svg.append(g);svg.setPointerCapture(e.pointerId)};
    g.onkeydown=e=>{const d={ArrowLeft:[-10,0],ArrowRight:[10,0],ArrowUp:[0,-10],ArrowDown:[0,10]}[e.key];if(e.key==='Enter'||e.key===' '){e.preventDefault();vri(i)}else if(d&&!B[i].fast){e.preventDefault();B[i].x+=d[0];B[i].y+=d[1];slipp(i)}}});
  svg.onpointermove=e=>{if(!drar)return;const[x,y]=pkt(e);if(!drar.flytt&&Math.hypot(x-drar.x,y-drar.y)<9)return;drar.flytt=true;const b=B[drar.i];b.x=Math.max(40,Math.min(760,x+drar.dx));b.y=Math.max(40,Math.min(630,y+drar.dy));sett1(drar.i)};
  svg.onpointerup=svg.onpointercancel=()=>{if(!drar)return;const{i,flytt}=drar;drar=null;flytt?slipp(i):vri(i)};
  B.forEach((_,i)=>sett1(i));ark('Den knuste glassruta',naer('gulv',boks),...(lost?[]:[el('p',{},'Noen har malt på glasset. Dra skårene på plass i ruta, og trykk på et skår for å vri det.')]),s);slipp.start=1;if(lost)s.textContent='Tre kyster, tre kryss, og et tall ved hver.'}

// Globusen: drei kloden til siktet står over stedet, og trykk ned knappen. Stedene må tas i rekkefølge
function gateKlode(steder,ferdig){let[b,l]=S.klode||[15,30],n=0,drar=null;const s=svar(),K=Math.PI/180,CX=305,CY=370,RR=272,SY=262,HELL=Math.asin((CY-SY)/RR)/K,k=el('canvas',{width:966,height:807,class:'klode',tabindex:0,role:'img','aria-label':'Globus'}),g=k.getContext('2d');
  const KLIPP=[[268,106],[342,106],[400,113],[460,140],[500,170],[535,215],[560,270],[572,320],[572,385],[540,412],[480,432],[400,446],[320,450],[250,448],[170,435],[105,420],[78,411],[79,350],[91,290],[116,225],[151,175],[196,135],[240,112]];
  function vis(){b=(b+540)%360-180;l=Math.max(-68,Math.min(74,l));S.klode=[b,l];const A=(l-HELL)*K,sa=Math.sin(A),ca=Math.cos(A),P=(lo,la)=>{const W=(lo-b)*K,U=la*K,cu=Math.cos(U),su=Math.sin(U),x=cu*Math.sin(W),y=ca*su-sa*cu*Math.cos(W),z=sa*su+ca*cu*Math.cos(W);return[x,y,z]};
    g.setTransform(1.5,0,0,1.5,0,0);g.clearRect(0,0,644,538);g.save();g.beginPath();KLIPP.forEach((p,i)=>g[i?'lineTo':'moveTo'](...p));g.closePath();g.clip();
    g.lineWidth=.8;g.strokeStyle='#6b573966';const strek=p=>{let paa=false;g.beginPath();for(const[x,y,z]of p){if(z>0)paa?g.lineTo(CX+x*RR,CY-y*RR):g.moveTo(CX+x*RR,CY-y*RR);paa=z>0}g.stroke()};
    for(let u=-60;u<90;u+=30)strek(Array.from({length:91},(_,i)=>P(i*4-180,u)));for(let w=-180;w<180;w+=30)strek(Array.from({length:46},(_,i)=>P(w,i*4-90)));
    g.fillStyle='#a07a4699';g.strokeStyle='#3d2a18';g.lineWidth=1.6;for(const r of KYST){let synes=false;const q=[];for(let i=0;i<r.length;i+=2){let[x,y,z]=P(r[i]/10,r[i+1]/10);if(z>0)synes=true;else{const h=Math.hypot(x,y)||1;x/=h;y/=h}q.push([CX+x*RR,CY-y*RR])}if(!synes)continue;g.beginPath();q.forEach((p,i)=>g[i?'lineTo':'moveTo'](...p));g.closePath();g.fill();g.stroke()}
    g.restore();for(const[f,w]of[['#1c120a',6],['#d9a544',3]]){g.strokeStyle=f;g.lineWidth=w;g.beginPath();g.arc(CX,SY,15,0,7);for(const[x,y]of[[1,0],[-1,0],[0,1],[0,-1]]){g.moveTo(CX+x*9,SY+y*9);g.lineTo(CX+x*25,SY+y*25)}g.stroke()}}
  const flytt=(x,y)=>{b+=x/Math.max(.3,Math.cos(l*K));l+=y;vis()};
  k.onpointerdown=e=>{e.preventDefault();k.setPointerCapture(e.pointerId);drar=[e.clientX,e.clientY]};k.onpointermove=e=>{if(!drar)return;const f=644/k.getBoundingClientRect().width/RR/K;flytt(-(e.clientX-drar[0])*f,(e.clientY-drar[1])*f);drar=[e.clientX,e.clientY]};k.onpointerup=k.onpointercancel=()=>{drar=null;lagre()};
  const PIL=[['←','Drei mot vest',-4,0,'ArrowLeft'],['→','Drei mot øst',4,0,'ArrowRight'],['↑','Drei mot nord',0,4,'ArrowUp'],['↓','Drei mot sør',0,-4,'ArrowDown']];k.onkeydown=e=>{const p=PIL.find(p=>p[4]===e.key);if(p){e.preventDefault();flytt(p[2],p[3])}};
  const trykk=()=>{const m=steder[n],c=Math.sin(l*K)*Math.sin(m.l*K)+Math.cos(l*K)*Math.cos(m.l*K)*Math.cos((b-m.b)*K);if(Math.acos(Math.min(1,c))/K<6.5){n++;lagre();if(n===steder.length){Lyd.laas();ferdig();return}Lyd.tikk();s.textContent=`Noe klikker på plass inne i globusen. ${n} av ${steder.length}.`}else{Lyd.feil();s.textContent=n?'Det raser i tannhjulene, og alt spretter tilbake. Begynn med det første stedet igjen.':'Knappen spretter opp igjen.';n=0}};
  ark('Globusen',naer('globus-naer',k),el('p',{},'Kloden er låst, men den går fortsatt rundt. Dra i den for å dreie den. Siktet sitter fast, og på toppen er det en knapp.'),el('div',{class:'rad'},...PIL.map(([t,n,x,y])=>{const q=kn(t,()=>{Lyd.klikk();flytt(x,y)},'pil');q.setAttribute('aria-label',n);return q}),kn('Trykk ned knappen',trykk,'hoved')),s);vis()}
