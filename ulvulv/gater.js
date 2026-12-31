// Gåtene som åpner seg i et vindu. Hver tar imot fasit og kaller ferdig() når den er løst.
const kn=(t,f,k='')=>el('button',{class:'kn '+k,type:'button',onclick:f},t);
const naer=(b,...inn)=>el('div',{class:'naer',style:`background-image:url(img/${b}.webp)`},...inn);
const svar=()=>el('p',{class:'svar',role:'status'});
const papir=(...x)=>el('div',{class:'papir'},...x);

// Hjul med tall. gir {el, verdi()}
function hjul(n){const v=Array(n).fill(0),ut=v.map(()=>el('output',{},'0'));
  const snu=(i,d)=>{v[i]=(v[i]+d+10)%10;ut[i].textContent=v[i];Lyd.klikk()};
  return{el:el('div',{class:'hjul'},...v.map((_,i)=>el('span',{},el('button',{type:'button','aria-label':`Hjul ${i+1} opp`,onclick:()=>snu(i,1)},'+'),ut[i],el('button',{type:'button','aria-label':`Hjul ${i+1} ned`,onclick:()=>snu(i,-1)},'−')))),verdi:()=>v.join('')}}

// Sikringer: finn dem som til sammen gir nøyaktig riktig last
function gateSikring(last,maalet,ferdig){const paa=last.map(()=>false),s=svar(),m=el('div',{class:'maaler'});
  const kb=last.map((_,i)=>el('button',{class:'bryter',type:'button','aria-label':`Sikring ${i+1}`,'aria-pressed':'false',style:`left:${44.5+(i%4)*8.2}%;top:${i<4?39:58}%;width:6.6%;height:12.5%`,onclick:()=>{paa[i]=!paa[i];Lyd.klikk();vis()}},el('i'),el('b',{},String(i+1))));
  function vis(){let a=last.reduce((q,x,i)=>q+(paa[i]?x:0),0);if(a>maalet){Lyd.feil();s.textContent=`${a} ampere er for mye. Alle sikringene slår ut.`;paa.fill(false);a=0}else s.textContent='';
    kb.forEach((b,i)=>b.setAttribute('aria-pressed',paa[i]));m.replaceChildren(`${a} A`,el('small',{},`av ${maalet} A`));if(a===maalet)setTimeout(ferdig,350)}
  ark('Sikringsskapet',naer('sikring',m,...kb),el('p',{},`På innsiden av døra står det: «Hovedbryteren kobler inn når lasten er nøyaktig ${maalet} ampere.» Ingen har skrevet hva hver sikring trekker.`),s);vis()}

// Kodelås med hjul og ledetråder
function gateKode(tittel,tekst,n,fasit,feil,ferdig,ekstra=[],bilde){const h=hjul(n),s=svar();
  const prov=()=>{if(h.verdi()===fasit){Lyd.laas();ferdig()}else{Lyd.feil();s.textContent=feil}};
  ark(tittel,...(bilde?[naer(bilde,h.el,el('button',{class:'ratt',type:'button','aria-label':'Vri på rattet',onclick:prov}))]:[]),...tekst.map(t=>el('p',{},t)),...ekstra,...(bilde?[]:[h.el]),el('div',{class:'rad'},kn('Prøv koden',prov,'hoved'),s))}

// Seks strenger: slå an riktig rekkefølge
function gateGitar(fasit,ferdig){const N=[['E',82.4],['A',110],['D',146.8],['G',196],['B',246.9],['E',329.6]];let spilt=[];
  const v=el('b',{},'–'),h=el('span',{},'');
  const st=N.map(([n,fr],i)=>{const b=el('button',{type:'button','aria-label':`Streng ${6-i}`,style:`--t:${5.5-i*.8}px`,onclick:()=>{Lyd.streng(fr);b.classList.remove('slaar');void b.offsetWidth;b.classList.add('slaar');v.textContent=n;spilt=[...spilt,n].slice(-fasit.length);h.textContent=spilt.join(' ');if(spilt.join('')===fasit)setTimeout(ferdig,700)}},el('i'));return b});
  Musikk.demp(true);ark('Gitaren',el('p',{},'Forsterkeren summer. Stemmeapparatet på gulvet viser hvilken tone du slår an.'),el('div',{class:'stemmer'},v,h,el('small',{},'siste toner')),el('div',{class:'strenger'},...st))}

// Hell mellom beger på 5 og 3 cl til det står 4 i det ene
function gateHell(ferdig){const st=[5,3],v=[0,0];let valgt=null;const s=svar();
  const i5=[0,1].map(()=>el('i')),t=[0,1].map(()=>el('span'));
  const b=[0,1].map(i=>el('button',{type:'button','aria-label':`Målebeger ${st[i]} cl`,onclick:()=>{if(valgt===null){valgt=i}else if(valgt===i)valgt=null;else{const m=Math.min(v[valgt],st[i]-v[i]);v[valgt]-=m;v[i]+=m;valgt=null}Lyd.klikk();vis()}},el('div',{class:'beger',style:`height:${st[i]*30}px`},i5[i]),t[i]));
  const valg=(g)=>{if(valgt===null){s.textContent='Trykk på et beger først.';return}g(valgt);valgt=null;vis()};
  function vis(){[0,1].forEach(i=>{i5[i].style.height=v[i]/st[i]*100+'%';t[i].textContent=`${v[i]} av ${st[i]} cl`;b[i].setAttribute('aria-pressed',valgt===i)});s.textContent=valgt===null?'':'Trykk på det andre begeret for å helle over, eller velg under.'}
  ark('Fire centiliter',el('p',{},'Grunnleggeren vil ha nøyaktig 4 cl. Du har ett beger på 5 cl og ett på 3 cl, begge uten streker. Trykk på et beger for å velge det.'),el('div',{class:'kar'},...b),
    el('div',{class:'rad'},kn('Fyll fra flasken',()=>valg(i=>{v[i]=st[i];s.textContent=''})),kn('Tøm tilbake',()=>valg(i=>{v[i]=0})),kn('Hell i glasset',()=>valg(i=>{if(v[i]===4)setTimeout(ferdig,200);else{Lyd.feil();setTimeout(()=>{s.textContent=v[i]?`${v[i]} cl er ikke 4 cl.`:'Begeret er tomt.'})}}),'hoved')),s);vis()}

// Globus: still inn bredde og lengde
function gateGlobus(br,le,ferdig){let a=0,b=90;const k=el('canvas',{class:'globus',width:560,height:560,'aria-hidden':'true'}),g=k.getContext('2d'),s=svar(),ut=[el('span'),el('span')],inn=[];
  function vis(){ut[0].textContent=`${a}° nord`;ut[1].textContent=`${b}° øst`;inn[0].value=a;inn[1].value=b;
    g.clearRect(0,0,560,560);g.save();g.beginPath();g.arc(280,280,262,0,7);g.clip();const q=g.createRadialGradient(200,180,30,280,280,280);q.addColorStop(0,'#e59a4b');q.addColorStop(.6,'#b8662a');q.addColorStop(1,'#552a12');g.fillStyle=q;g.fillRect(0,0,560,560);
    const P=(u,w)=>{const U=u*Math.PI/180,W=(w-b)*Math.PI/180,A=a*Math.PI/180;return[280+262*Math.cos(U)*Math.sin(W),280-262*(Math.cos(A)*Math.sin(U)-Math.sin(A)*Math.cos(U)*Math.cos(W)),Math.sin(A)*Math.sin(U)+Math.cos(A)*Math.cos(U)*Math.cos(W)>0]};
    g.strokeStyle='#2b1509';const strek=(p,t)=>{g.lineWidth=t;g.beginPath();let paa=false;for(const[x,y,z]of p){if(z)paa?g.lineTo(x,y):g.moveTo(x,y);paa=z}g.stroke()};
    for(let u=-75;u<90;u+=15)strek(Array.from({length:121},(_,i)=>P(u,i*3-180)),u?1.5:5);for(let w=-180;w<180;w+=15)strek(Array.from({length:61},(_,i)=>P(i*3-90,w)),w?1.5:5);
    g.restore();g.lineWidth=8;g.strokeStyle='#241106';g.beginPath();g.arc(280,280,262,0,7);g.stroke();g.lineWidth=4;g.strokeStyle='#ffe3ae';g.beginPath();g.arc(280,280,14,0,7);g.moveTo(250,280);g.lineTo(310,280);g.moveTo(280,250);g.lineTo(280,310);g.stroke()}
  const rad=(i,navn,maks)=>{inn[i]=el('input',{type:'range',min:0,max:maks,step:1,id:'gl'+i,oninput:e=>{i?b=+e.target.value:a=+e.target.value;vis()}});const flytt=d=>{i?b=Math.max(0,Math.min(maks,b+d)):a=Math.max(0,Math.min(maks,a+d));Lyd.klikk();vis()};
    return el('div',{class:'skyver'},el('label',{for:'gl'+i},navn+': ',ut[i]),el('button',{type:'button','aria-label':navn+' ned',onclick:()=>flytt(-1)},'−'),inn[i],el('button',{type:'button','aria-label':navn+' opp',onclick:()=>flytt(1)},'+'))};
  ark('Globusen',el('p',{},'Kartet er slitt bort, bare gradnettet er igjen. Halvkulen er låst, og siktet i midten kan stilles inn.'),k,rad(0,'Bredde',90),rad(1,'Lengde',180),
    el('div',{class:'rad'},kn('Trykk ned siktet',()=>{if(a===br&&b===le){Lyd.laas();ferdig()}else{Lyd.feil();s.textContent='Ingenting skjer. Feil sted på kloden.'}},'hoved'),s));vis()}

// Tastatur med fire siffer
function gateTaster(fasit,ferdig){let v='';const d=el('div',{class:'vis',role:'status'}),s=svar();const vis=()=>d.textContent=v.padEnd(fasit.length,'·');
  const trykk=t=>{Lyd.klikk();s.textContent='';if(t==='C')v='';else v+=t;vis();if(v.length===fasit.length){if(v===fasit){Lyd.laas();setTimeout(ferdig,400)}else setTimeout(()=>{Lyd.feil();v='';vis();s.textContent='Rødt lys. Feil kode.'},300)}};
  ark('Kortleseren',el('p',{},'Kortet er godkjent. Nå vil døra ha fire siffer.'),d,el('div',{class:'taster'},...'123456789C0'.split('').map(t=>el('button',{type:'button',onclick:()=>v.length<fasit.length&&trykk(t)},t))),s);vis()}

// Platespilleren: trykk på et cover for å spille plata, trykk igjen for å stoppe
function platespiller(){const merke=el('div',{class:'merke'}),bord=el('div',{class:'spiller'},merke),s=svar();
  const kb=PLATER.map(([t,a],i)=>el('button',{type:'button',class:'plate','aria-label':`${t}, ${a}`,onclick:()=>{Lyd.klikk();Musikk.velg(S.plate===i+1?0:i+1);vis()}},el('img',{src:`img/plate${i+1}.webp`,alt:''})));
  function vis(){const p=S.plate||0;bord.classList.toggle('paa',!!p);merke.style.backgroundImage=p?`url(img/plate${p}.webp)`:'';kb.forEach((b,i)=>b.setAttribute('aria-pressed',p===i+1));
    s.textContent=!p?'Velg en plate.':S.stille?`${PLATER[p-1][0]} ligger på, men lyden er slått av i menyen.`:`${PLATER[p-1][0]} med ${PLATER[p-1][1]}. Trykk på coveret igjen for å stoppe.`}
  ark('Platespilleren',el('div',{class:'musikk'},bord,el('div',{class:'plater'},...kb)),s);vis()}
