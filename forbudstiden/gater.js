// Gåtene som åpner seg i et vindu. Hver tar imot fasit og kaller ferdig() når den er løst.
const kn=(t,f,k='')=>el('button',{class:'kn '+k,type:'button',onclick:f},t);
const naer=(b,...inn)=>el('div',{class:'naer',style:`background-image:url(img/${b}.webp)`},...inn);
const svar=()=>el('p',{class:'svar',role:'status'});
const papir=(...x)=>el('div',{class:'papir'},...x);

// Gramofonen: velg en plate og sveiv opp fjæra. Trykk på coveret igjen for å stoppe
const OMDREININGER=4;
function gramofon(){let n=S.trukket||0;const merke=el('div',{class:'merke'}),s=svar();
  const arm=el('button',{type:'button',class:'sveiv','aria-label':'Sveiv',onclick(){Lyd.sveiv();if(!rolig)arm.animate([1,-1,1].map(y=>({transform:`scaleY(${y})`,easing:'ease-in-out'})),{duration:420});if(n<OMDREININGER){S.trukket=++n;lagre()}vis()}}),bord=el('div',{class:'spiller'},merke,arm);
  const kb=PLATER.map(([t,a],i)=>el('button',{type:'button',class:'plate','aria-label':`${t}, ${a}`,onclick:()=>{Lyd.klikk();S.plate=S.plate===i+1?0:i+1;lagre();vis()}},el('img',{src:`img/plate${i+1}.webp`,alt:''})));
  function vis(){const p=S.plate||0,gaar=p&&n>=OMDREININGER;bord.classList.toggle('paa',!!p);bord.classList.toggle('gaar',!!gaar);merke.style.backgroundImage=p?`url(img/plate${p}.webp)`:'';kb.forEach((b,i)=>b.setAttribute('aria-pressed',p===i+1));Musikk.oppdater();
    s.textContent=!p?(n<OMDREININGER?'Velg en plate, og trykk på sveiven for å trekke opp fjæra.':'Fjæra er stram. Velg en plate.'):!gaar?(n?`Fjæra strammes. ${OMDREININGER-n} ${OMDREININGER-n===1?'omdreining':'omdreininger'} igjen.`:'Plata ligger på. Trykk på sveiven for å trekke opp fjæra.'):S.stille?`${PLATER[p-1][0]} ligger på, men lyden er slått av i menyen.`:`${PLATER[p-1][0]} med ${PLATER[p-1][1]}. Trykk på coveret igjen for å stoppe.`}
  ark('Gramofonen',el('div',{class:'musikk'},bord,el('div',{class:'plater'},...kb)),s);vis()}

// Tre bokser der alle lappene er feil. Man kjenner på én ting i én boks, slutter seg til resten og bytter om lappene så alle stemmer
const LAPP=['Kroker','Spiker','Kroker og spiker'],INNI=['bare kroker','bare spiker','både kroker og spiker'];
const SMAA=['<path d="M15 5v17a8 8 0 0 0 16 0v-5l-5 5M15 5a3 3 0 1 0-.1 0"/>','<path d="M14 6h12M20 6v24l-2 5h4l-2-5"/>'];
function gateBokser(lost,ferdig){let inni,lapp,kjent,ting,valgt,sikker;const s=svar(),p=el('p',{}),rad=el('div',{class:'rad'});
  const kb=LAPP.map((t,i)=>el('button',{type:'button',class:'boks',onclick:()=>trykk(i)}));
  // 0 er bare kroker, 1 bare spiker, 2 begge deler. Ingen lapp stemmer fra starten
  const nytt=()=>{inni=Math.random()<.5?[1,2,0]:[2,0,1];lapp=[0,1,2];kjent=valgt=null};
  function trykk(i){if(sikker)return;Lyd.klikk();s.textContent='';
    if(kjent===null){kjent=i;ting=inni[i]===2?+(Math.random()<.5):inni[i]}
    else if(valgt===null)valgt=i;else{[lapp[i],lapp[valgt]]=[lapp[valgt],lapp[i]];valgt=null}vis()}
  function vis(){const n=['en krok','en spiker'][ting];
    kb.forEach((b,i)=>{b.setAttribute('aria-pressed',valgt===i);b.setAttribute('aria-label',`Boks ${i+1}, lapp: ${LAPP[lapp[i]]}${kjent===i?', her kjente du '+n:''}`);
      b.replaceChildren(el('i',{html:kjent===i?`<svg viewBox="0 0 40 40">${SMAA[ting]}</svg>`:''}),el('span',{},LAPP[lapp[i]]))});
    if(sikker)return;
    p.textContent=kjent===null?'Trykk på den boksen du vil kjenne i. Du får kjenne på én eneste ting, så velg den boksen som forteller deg mest.':`I boksen som var merket «${LAPP[kjent]}», kjente du ${n}. Nå kan du regne ut hva som ligger i alle tre. Trykk på to bokser for å bytte om lappene, til alle stemmer.`;
    rad.replaceChildren(...(kjent===null?[]:[kn('Lappene stemmer',prov,'hoved')]))}
  function prov(){if(lapp.some((l,i)=>l!==inni[i])){Lyd.feil();Lyd.bank(2);nytt();vis();s.textContent='Nei, minst én lapp er fortsatt feil. Spiker spretter utover gulvet. Du legger alt tilbake, men innholdet er blandet på nytt, og alle lappene er feil igjen.';return}
    sikker=true;valgt=null;Lyd.laas();vis();$('#ark .lukk').remove();
    // Forklar slutningen, også når man kjente i en annen boks enn den sikre
    const rest=[0,1,2].filter(i=>i!==kjent),egen=kjent===2?`Lappen «Kroker og spiker» var feil, så den boksen hadde bare én sort. Du kjente ${['en krok','en spiker'][ting]}, altså ${INNI[inni[2]]}.`:kjent===ting?`Du kjente ${['en krok','en spiker'][ting]} i boksen merket «${LAPP[kjent]}». Lappen var feil, så den måtte ha begge deler.`:`Du hadde litt flaks. Det sikreste er å kjenne i boksen merket «Kroker og spiker», for den har bare én sort. Boksen merket «${LAPP[kjent]}» hadde ${INNI[inni[kjent]]}.`;
    p.textContent=`Alle lappene stemmer! ${egen} Da måtte boksen som var merket «${LAPP[rest[0]]}», ha ${INNI[inni[rest[0]]]}, og den som var merket «${LAPP[rest[1]]}», ${INNI[inni[rest[1]]]}. Nederst blant krokene ligger den store.`;
    lost();rad.replaceChildren(kn('Ta den store kroken',ferdig,'hoved'));rad.firstChild.focus({preventScroll:true})}
  nytt();ark('Tre blikkbokser',el('p',{},'Én boks har bare kroker, én har bare spiker, og én har begge deler. På lokket står det: «Alle tre lappene er feil. Den store kroken ligger i boksen med bare kroker.»'),el('div',{class:'bokser'},...kb),p,rad,s);vis()}

// Noter: hver linje og hvert mellomrom er én hvit tangent. 0 er C, tangenten med hakk
const TONER=[262,294,330,349,392,440,494,523,587,659],ARKET=[7,4,5,2,3,1];
function noteark(){const y=i=>118-i*9;let u='';for(let i=0;i<5;i++)u+=`<path d="M20 ${y(2+i*2)}H580"/>`;
  const note=(i,x)=>`<ellipse cx="${x}" cy="${y(i)}" rx="10" ry="7" transform="rotate(-18 ${x} ${y(i)})" fill="#241a14"/><path d="M${x+(i>5?-9:9)} ${y(i)}v${i>5?44:-44}" stroke-width="2.6"/>${i===0?`<path d="M${x-17} ${y(0)}h34"/>`:''}`;
  u+=note(0,70)+`<text x="70" y="154" text-anchor="middle">hakk</text><path d="M118 ${y(2)}V${y(10)}M124 ${y(2)}V${y(10)}"/>`;ARKET.forEach((n,i)=>u+=note(n,178+i*70));u+=`<path d="M572 ${y(2)}V${y(10)}" /><path d="M578 ${y(2)}V${y(10)}" stroke-width="5"/>`;
  return el('div',{html:`<svg class="noter" viewBox="0 0 600 168" stroke="#241a14" stroke-width="1.6" fill="none" role="img" aria-label="Først tonen for tangenten med hakk, C. Så seks noter: ${ARKET.map(n=>'CDEFGAHCDE'[n]+(n>6?' høy':'')).join(', ')}"><style>.noter text{font:19px Elite;fill:#241a14;stroke:none}</style>${u}</svg>`})}
function gatePiano(lost,ferdig){let spilt=[];const fasit=ARKET.slice().reverse().join(),s=svar(),t=el('div',{class:'tangenter'});
  const slaa=(b,i,fr)=>{Lyd.tone(fr,0,1.1,.2);Lyd.tone(fr*2,0,.5,.05,'sine');b.classList.add('ned');setTimeout(()=>b.classList.remove('ned'),160);if(lost)return;spilt=[...spilt,i].slice(-6);
    if(spilt.join()===fasit){lost=true;s.textContent='Noe løsner inne i pianoet.';setTimeout(ferdig,900)}else if(spilt.join()===ARKET.join())s.textContent='Pent spilt, akkurat som det står. Men pianoet rører seg ikke.'};
  TONER.forEach((fr,i)=>{const b=el('button',{type:'button',class:'hvit','aria-label':'Hvit tangent '+(i+1)+(i?'':', med hakk')},i?'':'V');b.addEventListener('pointerdown',()=>slaa(b,i,fr));b.addEventListener('click',e=>{if(!e.detail)slaa(b,i,fr)});t.append(b)});
  [[1,277],[2,311],[4,370],[5,415],[6,466],[8,554],[9,622]].forEach(([p,fr])=>{const b=el('button',{type:'button',class:'sort',style:`left:${p*10}%`,'aria-label':'Svart tangent'});b.addEventListener('pointerdown',()=>slaa(b,'s',fr));t.append(b)});
  Musikk.demp(true);ark('Pianoet',el('div',{class:'lite'},naer('piano')),t,s,el('p',{},lost?'Frontplata står åpen. Strengene dirrer når du spiller.':'Det er skåret et lite hakk i den hvite tangenten helt til venstre.'))}

// Seks flasker: én er tyngre eller lettere enn de andre. Tre veiinger, så må man bestemme seg
function gateVekt(ferdig){let ulik,tung,v,igjen,valgt=null,slutt=false;const s=svar(),b1=el('b'),b2=el('b'),arm=el('div',{class:'arm'}),s1=el('div',{class:'s1'},b1),s2=el('div',{class:'s2'},b2),logg=el('p',{class:'logg'}),rad=el('div',{class:'rad',style:'margin-bottom:10px'});
  const N='ABCDEF',kb=[...N].map((n,i)=>el('button',{type:'button','aria-label':'Flaske '+n,onclick(){if(slutt)return;Lyd.klikk();if(igjen)v[i]=(v[i]+1)%3;else valgt=i;vipp(0);vis()}},el('b',{},n)));
  const vipp=d=>{arm.style.transform=`rotate(${d*-4.7}deg)`;s1.style.transform=`translateY(${d*2.6}%)`;s2.style.transform=`translateY(${d*-2.6}%)`};
  const nytt=()=>{ulik=Math.random()*6|0;tung=Math.random()<.5;v=[0,0,0,0,0,0];igjen=3;valgt=null;logg.replaceChildren()};
  const paa=k=>[...N].filter((_,i)=>v[i]===k).join(' ');
  function vis(){b1.textContent=paa(1);b2.textContent=paa(2);kb.forEach((b,i)=>{b.classList.toggle('v',v[i]===1);b.classList.toggle('h',v[i]===2);b.setAttribute('aria-pressed',valgt===i)});
    rad.replaceChildren(...(igjen?[kn(`Vei (${igjen} igjen)`,vei,'hoved')]:valgt===null?[]:[kn(`${N[valgt]} er tyngre`,()=>svarPaa(true),'hoved'),kn(`${N[valgt]} er lettere`,()=>svarPaa(false),'hoved')]));
    if(!igjen&&!slutt&&valgt===null&&!s.textContent)s.textContent='Kjettingene må hvile. Hvilken flaske er annerledes, og hvordan?'}
  function vei(){const a=paa(1).split(' ').filter(Boolean),b=paa(2).split(' ').filter(Boolean);if(!a.length||a.length!==b.length){s.textContent='Legg like mange flasker på hver side.';return}
    const q=v[ulik]===1?(tung?1:-1):v[ulik]===2?(tung?-1:1):0;igjen--;s.textContent='';Lyd.tone(520,0,.25,.1,'sine');vipp(q);logg.append(el('span',{style:'display:block'},`${a.join(' ')} mot ${b.join(' ')}: ${q?(q>0?'venstre':'høyre')+' side er tyngst':'likt'}`));if(!igjen){v=[0,0,0,0,0,0];vis();b1.textContent=a.join(' ');b2.textContent=b.join(' ')}else vis()}
  function svarPaa(t){if(valgt===ulik&&t===tung){slutt=true;rad.replaceChildren();Lyd.laas();setTimeout(ferdig,300)}else{Lyd.feil();nytt();vipp(0);s.textContent='Kald te, og ikke noe annet. Du setter flaskene tilbake på hylla, og nå vet du ikke lenger hvilken som var hvilken.';vis()}}
  nytt();ark('Seks flasker',el('div',{class:'veier'},el('div',{class:'vekt'},s1,s2,arm),logg),el('div',{class:'flasker'},...kb),rad,s,el('p',{},'Én flaske er tyngre eller lettere enn de fem andre. Trykk på en flaske for å legge den på venstre skål, en gang til for høyre, og en tredje gang for å ta den av.'));vis()}

// Veggklokka: still den på minuttet
function gateKlokke(fasit,ferdig){let t=S.klokke??195;const s=svar(),bo=el('div',{class:'klokke',style:'inset:0'}),ut=el('b');
  function vis(){S.klokke=t;bygg();const m=t%60*6,h=t/2;ut.textContent=`${t/60|0||12}.${String(t%60).padStart(2,'0')}`;
    bo.innerHTML=`<svg viewBox="0 0 640 535" stroke="#1c1410" stroke-linecap="round" aria-hidden="true"><path d="M320 261V186" stroke-width="9" transform="rotate(${h} 320 261)"/><path d="M320 275V140" stroke-width="5" transform="rotate(${m} 320 261)"/><circle cx="320" cy="261" r="8" fill="#1c1410"/></svg>`}
  const flytt=d=>{t=(t+d+720)%720;Lyd.klikk();s.textContent='';vis()};
  ark('Veggklokka',naer('klokke',bo),el('div',{class:'rad klokkerad',style:'justify-content:center;margin-bottom:12px'},kn('−1 time',()=>flytt(-60)),kn('−5 min',()=>flytt(-5)),kn('−1',()=>flytt(-1)),el('span',{class:'les',style:'min-width:4.6em'},ut),kn('+1',()=>flytt(1)),kn('+5 min',()=>flytt(5)),kn('+1 time',()=>flytt(60))),
    el('div',{class:'rad'},kn('Dra i pendelen',()=>{if(t===fasit){Lyd.laas();[0,.7].forEach(x=>Lyd.tone(330,x,1.2,.16,'sine'));ferdig()}else{Lyd.feil();s.textContent='Pendelen svinger et par ganger og stopper. Feil klokkeslett.'}},'hoved'),s));vis()}

// Hullkortet over brevet. Bare når kortet er snudd og vris med klokka fra merket øverst til venstre, blir bokstavene til ord
const TEKST='RINGTOSYVFIREOGSPØRETTERGAMLEGRÅBEIN',HULL=[0,8,10,13,21,23,24,31,33];
const vri=(p,k)=>{let r=p/6|0,c=p%6;for(;k--;)[r,c]=[c,5-r];return r*6+c},speil=p=>(p/6|0)*6+5-p%6;
const BREV=(()=>{const b=Array(36);for(let k=0;k<4;k++)HULL.map(p=>vri(p,k)).sort((a,c)=>a-c).forEach((p,i)=>b[p]=TEKST[k*9+i]);return b})();
function gateKort(med){let k=1,snudd=false;const n=el('div',{class:'ruter'}),les=el('p',{class:'les'});
  const ruter=BREV.map(b=>el('span',{},b)),merke=el('i',{title:'Merket hjørne'});n.append(...ruter,merke);
  function vis(){if(!med)return merke.remove();const H=new Set(HULL.map(p=>vri(snudd?p:speil(p),k)));ruter.forEach((r,i)=>{r.className=H.has(i)?'aapen':'dekket'});les.textContent=[...H].sort((a,b)=>a-b).map(p=>BREV[p]).join('');
    const h=vri(snudd?0:5,k);merke.style.cssText=(h<6?'top:-7%;':'bottom:-7%;')+(h%6?'right:-7%':'left:-7%')}
  ark(med?'Hullkortet på brevet':'Brevet fra skrivemaskinen',n,...(med?[les,el('div',{class:'rad',style:'justify-content:center'},kn('Vri med klokka',()=>{k=(k+1)%4;Lyd.klikk();vis()}),kn('Snu kortet',()=>{snudd=!snudd;Lyd.klikk();vis()}))]:[el('p',{},'Trettiseks bokstaver, og ingenting som ligner på norsk.')]));vis()}

// Telefonen: nummer, og så en samtale
function gateTelefon(nummer,ferdig){const r=el('p',{class:'replikk','aria-live':'polite'}),v=el('div',{class:'vis'}),rom=el('div');let tall='';
  const legg=t=>{Lyd.feil();r.textContent=t+' Linja blir brutt. Du sveiver på nytt. «Sentralen. Hvilket nummer?»';start()};
  function start(){tall='';v.textContent='···';rom.replaceChildren(v,el('div',{class:'taster'},...'1234567890'.split('').map(t=>el('button',{type:'button',onclick(){if(tall.length>2)return;Lyd.klikk();tall+=t;v.textContent=tall.padEnd(3,'·');if(tall.length===3)setTimeout(()=>tall===nummer?hvem():legg('«Det nummeret svarer ikke.»'),500)}},t))))}
  const valg=(x)=>rom.replaceChildren(el('div',{class:'rad',style:'margin-bottom:12px'},...x.map(([t,f])=>kn(t,()=>{Lyd.klikk();f()}))));
  function hvem(){Lyd.tone(440,0,.5,.1);Lyd.tone(440,.8,.5,.1);r.textContent='Det ringer lenge. Så løfter noen av. En grov stemme: «Hvem er det?»';valg([['«En venn av Ulven»',()=>legg('«Ulven har ingen venner.»')],['«Jeg ringer fra UlvUlv»',()=>legg('«Aldri hørt om stedet.»')],['Si ingenting',spor],['«Det er politiet»',()=>legg('Du hører et gisp.')]])}
  function spor(){r.textContent='Det blir stille lenge. «Godt. Du kan reglene. Hvem vil du snakke med?»';valg(['Styrmann Storm','Gamle Gråbein','Ulven selv','Lensmannen'].map(t=>[t,t==='Gamle Gråbein'?ferdig:()=>legg('«Han er ikke her.»')]))}
  ark('Telefonen',el('div',{style:'width:min(62%,34dvh);margin:0 auto'},naer('telefon')),r,rom);r.textContent='Du sveiver. Det knitrer, og en dame svarer: «Sentralen. Hvilket nummer?»';start()}

// Kista: tre messingringer med åtte tegn hver
const TEGN={anker:'M12 6v15M4 13a8 8 0 0 0 16 0M8 10h8M12 6a2 2 0 1 0 0-4a2 2 0 0 0 0 4',klokke:'M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18M12 7v5l4 3',flaske:'M10 2h4v6l3 4v10H7V12l3-4zM7 15h10',nøkkel:'M7 3a4 4 0 1 0 0 8a4 4 0 0 0 0-8M10 10l11 11M16 16l3-3',måne:'M16 3a9 9 0 1 0 5 13A8 8 0 0 1 16 3z',fisk:'M2 12c5-7 11-7 15 0c-4 7-10 7-15 0zM17 12l5-5v10z',fjær:'M4 21C6 10 12 4 21 3C20 12 14 18 6 17M4 21L16 8',båt:'M2 14h20l-3 6H5zM12 14V3l7 8h-7'};
const RINGER=[['fisk','nøkkel','måne','båt','anker','fjær','flaske','klokke'],['måne','flaske','fjær','anker','nøkkel','båt','klokke','fisk'],['båt','klokke','fisk','fjær','måne','flaske','anker','nøkkel']];
function gateKiste(fasit,ferdig){const v=S.ringer||[0,0,0],s=svar(),ut=[0,1,2].map(()=>el('b')),R=[[168,122,145,1.25],[122,76,99,1.15],[76,24,54,1]];
  const bo=el('div',{class:'kista',style:'inset:0',html:`<svg viewBox="0 0 640 535" aria-hidden="true"><defs><radialGradient id="ms"><stop offset="0" stop-color="#e8c36a"/><stop offset="1" stop-color="#a87a2c"/></radialGradient></defs>${R.map(([a,b,r,z],i)=>`<g class="ring" style="transform-origin:320px 260px"><circle cx="320" cy="260" r="${a}" fill="url(#ms)" stroke="#24170c" stroke-width="3"/>${RINGER[i].map((t,j)=>`<g transform="rotate(${j*45} 320 260) translate(${320-12*z} ${260-r-12*z}) scale(${z})"><path d="${TEGN[t]}" fill="none" stroke="#24170c" stroke-width="2"/></g>`).join('')}</g>`).join('')}<circle cx="320" cy="260" r="24" fill="#5a3c17" stroke="#24170c" stroke-width="3"/><path d="M304 66h32l-16 30z" fill="#b3261a" stroke="#24170c" stroke-width="3"/></svg>`});
  const g=[...bo.querySelectorAll('.ring')],m=i=>((v[i]%8)+8)%8,vis=()=>{g.forEach((x,i)=>{x.style.transform=`rotate(${-45*v[i]}deg)`;ut[i].textContent=['Ytterst','I midten','Innerst'][i]+': '+RINGER[i][m(i)]});S.ringer=v};
  const rad=i=>el('div',{},...[[-1,'−','forrige'],0,[1,'+','neste']].map(q=>q?el('button',{type:'button','aria-label':['Ytterste','Midterste','Innerste'][i]+' ring, '+q[2],onclick(){v[i]+=q[0];Lyd.klikk();s.textContent='';vis()}},q[1]):ut[i]));
  ark('Kista på scenen',el('div',{class:'lite kl'},naer('kiste',bo)),el('div',{class:'ringer'},rad(0),rad(1),rad(2)),el('div',{class:'rad'},kn('Løft lokket',()=>{if(RINGER.map((r,i)=>r[m(i)]).join()===fasit.join()){Lyd.laas();ferdig()}else{Lyd.feil();s.textContent='Lokket sitter bom fast.'}},'hoved'),s));vis()}
