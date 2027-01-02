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


// Platespilleren: velg en av tre plater. Går på batteri, så den overlever strømbruddet
function platespiller(){const merke=el('div',{class:'merke'}),bord=el('div',{class:'spiller'},merke),s=svar();
  const kb=PLATER.map(([t,a],i)=>el('button',{type:'button',class:'plate','aria-label':`${t}, ${a}`,onclick:()=>{Lyd.klikk();Musikk.velg(S.plate===i+1?0:i+1);vis()}},el('img',{src:`img/plate${i+1}.webp`,alt:''})));
  function vis(){const p=S.plate||0;bord.classList.toggle('paa',!!p);merke.style.backgroundImage=p?`url(img/plate${p}.webp)`:'';kb.forEach((b,i)=>b.setAttribute('aria-pressed',p===i+1));
    s.textContent=!p?'Velg en plate.':S.stille?`${PLATER[p-1][0]} ligger på, men lyden er slått av i menyen.`:`${PLATER[p-1][0]} med ${PLATER[p-1][1]}. Trykk på coveret igjen for å stoppe.`}
  ark('Platespilleren',el('div',{class:'musikk'},bord,el('div',{class:'plater'},...kb)),s);vis()}

const svg=(vb,inn,tekst='')=>`<svg viewBox="${vb}" role="img" aria-label="${tekst}">${inn}</svg>`;
// Det internasjonale signalflagget for hver bokstav, tegnet i 60 x 48
const FLAGG=(()=>{const F={r:'#b22622',b:'#1f3f7a',w:'#ece8da',y:'#e0ac2b',k:'#1b1919'},R=(c,x=0,y=0,w=60,h=48)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${F[c]}"/>`,p=(c,d)=>`<path d="${d}" fill="${F[c]}"/>`,l=(c,d,w)=>`<path d="${d}" stroke="${F[c]}" stroke-width="${w}" fill="none"/>`,V=(...c)=>c.map((x,i)=>R(x,i*60/c.length,0,60/c.length+.3)).join(''),H=(...c)=>c.map((x,i)=>R(x,0,i*48/c.length,60,48/c.length+.3)).join(''),X='M0 0 60 48M60 0 0 48',K='M30 0V48M0 24H60',svale='M0 0H60L44 24 60 48H0Z';
  return{A:p('b',svale)+R('w',0,0,26),B:p('r',svale),C:R('b')+R('w',0,9.6,60,28.8)+R('r',0,19.2,60,9.6),D:R('y')+R('b',0,10,60,28),E:H('b','r'),F:R('w')+p('r','M30 0 60 24 30 48 0 24Z'),G:V('y','b','y','b','y','b'),H:V('w','r'),I:R('y')+`<circle cx="30" cy="24" r="12" fill="${F.k}"/>`,J:H('b','w','b'),K:V('y','b'),L:R('y')+R('k',30,0,30,24)+R('k',0,24,30,24),M:R('b')+l('w',X,9),
  N:R('w')+[0,1,2,3].flatMap(i=>[0,1,2,3].map(j=>(i+j)%2?'':R('b',j*15,i*12,15,12))).join(''),O:R('y')+p('r','M0 0H60V48Z'),P:R('b')+R('w',18,14,24,20),Q:R('y'),R:R('r')+l('y',K,10),S:R('w')+R('b',18,14,24,20),T:V('r','w','b'),U:R('r')+R('w',30,0,30,24)+R('w',0,24,30,24),V:R('w')+l('r',X,9),W:R('b')+R('w',10,8,40,32)+R('r',20,16,20,16),X:R('w')+l('b',K,11),
  Y:R('y')+`<g clip-path="inset(0)">${[-36,-12,12,36,60,84].map(x=>p('r',`M${x} 48 ${x+48} 0H${x+60}L${x+12} 48Z`)).join('')}</g>`,Z:p('k','M0 0 30 24 0 48Z')+p('y','M0 0H60L30 24Z')+p('b','M60 0V48L30 24Z')+p('r','M0 48H60L30 24Z')}})();
const ettFlagg=b=>svg('-1 -1 62 50',`<defs><clipPath id="k${b}"><path d="${'AB'.includes(b)?'M0 0H60L44 24 60 48H0Z':'M0 0H60V48H0Z'}"/></clipPath></defs><g clip-path="url(#k${b})">${FLAGG[b]}</g><path d="${'AB'.includes(b)?'M0 0H60L44 24 60 48H0Z':'M0 0H60V48H0Z'}" fill="none" stroke="#1b1919" stroke-width="1.6"/>`,'');
// Lenka på veggen, sett rett forfra
function gateLenke(ord){let u='<path d="M14 150C200 250 440 250 626 150" fill="none" stroke="#1d1a17" stroke-width="4"/>';[...ord].forEach((b,i)=>{const t=(i+.5)/ord.length,x=14+612*t,y=150+100*3*t*(1-t)*.99-2;u+=`<g transform="translate(${x-29} ${y}) scale(.97 1.5)"><g filter="drop-shadow(2px 3px 2px #0008)">${ettFlagg(b).replace('<svg ','<svg width="62" height="50" ')}</g></g>`});
  ark('Flagglenka',naer('vegg',el('div',{style:'inset:0',html:svg('0 0 640 535',u,`${ord.length} signalflagg på rad`)})),el('p',{},'Signalflagg, slik skip bruker dem. Noen har hengt dem opp med omhu.'))}

// Hakkene i dørkarmen: [år, høyde 0-1]. Vannet i dag står like mye til værs som det gjør ute i rommet
function gateKarm(merker,n){const Y=h=>470-h*400;let u='';merker.forEach(([aar,h],i)=>{const x=i%2?330:200;u+=`<path d="M128 ${Y(h)}H${510}" stroke="#4a3a2a" stroke-width="5" stroke-linecap="round"/><text x="${x}" y="${Y(h)-10}" font-family="Elite" font-size="40" fill="#4a3a2a">${aar}</text>`});
  u+=`<rect y="${Y(-.05+n*.2)}" width="640" height="300" fill="#1d5160" fill-opacity=".72"/><path d="M0 ${Y(-.05+n*.2)}H640" stroke="#dcebe6" stroke-width="3"/>`;
  ark('Flommerkene',naer('karm',el('div',{style:'inset:0',html:svg('0 0 640 535',u,merker.map(m=>m[0]).join(', ')+', øverst til nederst: '+merker.slice().sort((a,b)=>b[1]-a[1]).map(m=>m[0]).join(', '))})),el('p',{},'Noen har skåret et hakk i planken for hver gang havet kom inn, og skrevet årstallet over.'))}

// Maritim VHF: 88 kanaler. Bare noen få har noe å si
function gateKanal(kanaler,hoert){let k=S.kanal||16;const ut=el('b'),s=svar(),sus=Sus(),vis=()=>{S.kanal=k;ut.textContent=String(k).padStart(2,'0');const x=kanaler[k];sus.styrke(x?.25:.8);s.textContent=x||'Bare sus.';if(k===KANAL)hoert()},snu=d=>{k=(k-1+d+88)%88+1;Lyd.klikk();vis()};
  Musikk.demp(true);ark('Maritim radio',naer('radio',el('div',{class:'skjerm'},el('small',{},'KANAL'),ut)),el('div',{class:'rad',style:'justify-content:center;margin-bottom:12px'},...[-10,-1,1,10].map(d=>el('button',{class:'kn',type:'button','aria-label':`${d>0?'Opp':'Ned'} ${Math.abs(d)}`,onclick:()=>snu(d)},(d>0?'+':'−')+Math.abs(d)))),s);vis();
  const vakt=setInterval(()=>{if(!ut.isConnected){sus.slutt();lagre();clearInterval(vakt)}},150)}

// Fire ventiler på samme rør. Stengene drar med seg naboer. Alle skal stå på tvers av røret
const LENKER=[[0,1],[1,2],[2,3,0],[3,1]];
function ventilFasit(){const v=S.ventiler||[1,3,2,1];let b=null;for(let n=0;n<256;n++){const c=[n&3,n>>2&3,n>>4&3,n>>6&3],w=v.slice();c.forEach((k,i)=>LENKER[i].forEach(j=>w[j]+=k));if(w.every(x=>x%4===0)&&(!b||c.reduce((x,y)=>x+y)<b.reduce((x,y)=>x+y)))b=c}
  return 'Slik rattene står nå: '+b.map((k,i)=>k?`ratt ${i+1} ${['','én gang','to ganger','tre ganger'][k]}`:'').filter(Boolean).join(', ')+'.'}
function gateVentiler(ferdig){let v=(S.ventiler||[1,3,2,1]).slice(),snu=v.map(x=>x*90),slutt=false;const s=svar(),kb=v.map((_,i)=>el('button',{type:'button','aria-label':`Ventil ${i+1}`,onclick(){if(slutt)return;Lyd.klikk();for(const j of LENKER[i]){v[j]=(v[j]+1)%4;snu[j]+=90}S.ventiler=v.slice();lagre();vis();if(v.every(x=>!x)){slutt=true;Lyd.laas();setTimeout(ferdig,900)}},
    html:'<img src="img/ratt.webp" alt="">'}));
  function vis(){kb.forEach((b,i)=>{b.firstChild.style.transform=`rotate(${snu[i]}deg)`;b.dataset.v=v[i]});const n=v.filter(x=>!x).length;s.textContent=n===4?'Det slutter å klukke i røret.':`${n} av 4 er stengt.`}
  ark('Ventilene bak toalettet',el('div',{class:'ventiler'},...kb),el('p',{},'En ventil er stengt når den gule eika peker rett opp. Stengene mellom rattene er rustet sammen, så de drar med seg hverandre.'),s);vis()}

// Muren: fire lag, åtte fot brede. Åtte lange sekker (tre fot) og fire korte (to fot). Fugene må ikke ligge over hverandre
function gateSekker(ferdig){let r=[[],[],[],[]],slutt=false;const s=svar(),sum=a=>a.reduce((x,y)=>x+y,0),antall=n=>r.flat().filter(x=>x===n).length,mur=el('div',{class:'mur'}),
  lang=kn('',()=>legg(3)),kort=kn('',()=>legg(2)),av=kn('Ta av den siste',()=>{if(slutt)return;const i=r.findLastIndex(a=>a.length);if(i<0)return;Lyd.klikk();r[i].pop();vis()});
  const fuger=a=>a.slice(0,-1).map((_,i)=>sum(a.slice(0,i+1))),lekk=i=>i>0&&r[i].length&&sum(r[i-1])===8?fuger(r[i-1]).filter(x=>{let t=0;return r[i].some(b=>(t+=b)===x)&&x<8}):[];
  function legg(n){if(slutt)return;const i=r.findIndex(a=>sum(a)<8);if(i<0)return;if(sum(r[i])+n>8){s.textContent='Den er for lang for plassen som er igjen i laget.';Lyd.feil();return}r[i].push(n);Lyd.oppi('sekk');vis();
    if(r.every(a=>sum(a)===8)){if([1,2,3].some(i=>lekk(i).length)){Lyd.feil();s.textContent='Det spruter gjennom der fugene ligger rett over hverandre.'}else{slutt=true;s.textContent='Muren står.';setTimeout(ferdig,900)}}}
  function vis(){mur.replaceChildren(...[3,2,1,0].map(i=>{let t=0;const L=lekk(i);return el('div',{},...r[i].map(b=>{const e=el('i',{style:`left:${t/8*100}%;width:${b/8*100}%`});t+=b;if(L.includes(t))e.className='lekk';return e}))}));const a=8-antall(3),k=4-antall(2);lang.textContent=`Lang sekk (${a})`;kort.textContent=`Kort sekk (${k})`;lang.disabled=!a;kort.disabled=!k;[lang,kort].forEach(b=>b.style.opacity=b.disabled?.4:1);s.textContent=''}
  ark('Muren',mur,el('p',{},'Fire lag, bygd nedenfra og fra venstre mot høyre. Alle sekkene må brukes.'),el('div',{class:'rad',style:'margin-bottom:10px'},lang,kort,av),s);vis()}

// Lensepumpa: tolv rolige tak. For fort, og den suger luft
const TAK=12;
function gatePumpe(ferdig){let n=S.tak||0,sist=0,slutt=false;const s=svar(),ut=el('b'),arm=kn('Pump',()=>{if(slutt)return;const naa=performance.now();if(naa-sist<520){sist=naa;Lyd.feil();s.textContent='Pumpa suger luft. Ta rolige tak.';return}sist=naa;S.fra??=CM();S.tak=++n;S.niva=Math.max(0,(CM()-20)/52);Lyd.oppi('pumpe');lagre();vis();if(n>=TAK){slutt=true;setTimeout(ferdig,800)}},'hoved hevarm');
  const vis=()=>{ut.textContent=CM()+' cm';s.textContent=n?'Vannet går ut gjennom vinduet.':''};
  ark('Lensepumpa',naer('pumpe'),el('div',{class:'rad',style:'justify-content:center;margin-bottom:10px'},arm,el('span',{},'Vannstand: ',ut)),s);vis()}
