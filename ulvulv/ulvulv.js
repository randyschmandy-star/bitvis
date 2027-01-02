/* Bane 1: Innelåst på UlvUlv Scene.
LØSNING (RØPER ALT)
 1 Knaggene: fyrstikker.  2 Langbordet foran: lysestake. Slå sammen, og det blir lys.
 3 Hylla: skrujern.  4 Sikringsskapet mellom de to smale dørene: skrujern, sikring 1+2+4+6 = 31 A. Lyset kommer på.
 5 Toalettet: varmtvann, dugg på speilet: Ylva, Brage, Grim.
 6 Skrivemaskinen: forbokstavene blir POTTEN. Planta på kommoden: messingnøkkel. Skrivebordsskuffen: ølbrikke.
 7 Ølbrikken på baren i det fiolette lyset: 59 grader nord, 5 grader øst. Globusen: whisky.
 8 Flightcasen: 614, gir kabel. Kabel på forsterkeren, gitaren: E D D A. Kista: målebeger.
 9 Whisky på baren med beger: 4 cl. Glasset på skjenken: portrettet åpner seg.
10 Safen: alder i speilets rekkefølge, 38 48 24. Nøkkelkort og jernnøkkel. Kommoden: ark. Kortet på døra, kode 2631. */

// --- Trykket i ølanlegget: tidspresset. Endre FRIST for å gi mer eller mindre tid. BANE.tidenUte og BANE.tapt er det som skjer når den er ute ---
const FRIST=20*60,MILD=.3; // sekunder, og hvor mye skum det er når man spiller uten tid
let slutt=0,skum,tegnetT=-1,viser=0,rist=0,nesteRist=12,sistT=0;const damp=[],rolig=matchMedia('(prefers-reduced-motion:reduce)').matches;
const trykk=()=>slutt?1:S.utenTid?MILD:Math.min(1,(S.klokke||0)/FRIST);
const VARSEL=[[.015,'Det banker i rørene. Trykket i ølanlegget stiger, og om 20 minutter ryker det.'],[.12,'Det pipler skum fra tappekranene i baren.'],[.3,'Rørene banker i veggen. Skummet renner utover gulvet.'],[.5,'Halve tiden er gått. Du har ti minutter før anlegget ryker.'],[.75,'Fem minutter igjen. Måleren er i det røde.'],[.9,'To minutter igjen. Hele anlegget rister.']];
const SKJOTER=[[423,132],[431,116],[500,72],[517,69],[583,110],[655,178],[444,164]];
const lerret2=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
// Skummet tegnes inn i selve rombildet, så møblene foran spilleren får det også. skum-tid.webp sier når det når hvert punkt
function tegnSkum(q){const g=tegnetT=trykk();
  if(g>.1&&g<.64){q.globalAlpha=Math.min(1,(g-.1)/.08,(.64-g)/.04);q.drawImage(IM.lekk,960,370);q.globalAlpha=1}
  if(g<.24)return;
  if(!skum)try{const k=lerret2(B,H),z=k.getContext('2d',{willReadFrequently:true});z.drawImage(IM.skumTid,0,0);const d=z.getImageData(0,0,B,H).data;skum={k,z,t:Uint8Array.from({length:B*H},(_,i)=>d[i*4]),ut:z.createImageData(B,H),lag:lerret2(B*2,H*2)}}catch{skum={}}
  // På ulvulv-scene.no kommer bildene fra GitHub. Nekter nettleseren å lese dem, tones skummet inn i stedet
  if(!skum.t){q.globalAlpha=Math.min(1,(g-.24)/.6);q.drawImage(IM.skum,0,0);q.globalAlpha=1;return}
  const{k,z,t,ut,lag}=skum,d=ut.data,v=g*255;for(let i=0;i<B*H;i++)d[i*4+3]=Math.max(0,Math.min(255,(v-t[i])*50));z.putImageData(ut,0,0);
  const l=lag.getContext('2d');l.globalCompositeOperation='copy';l.drawImage(k,0,0,B*2,H*2);l.globalCompositeOperation='source-in';l.drawImage(IM.skum,0,0);q.drawImage(lag,0,0)}
const igjen=()=>Math.max(0,FRIST-(S.klokke||0)),minutter=()=>{const k=Math.ceil(igjen()/60);return k<=1?'under ett minutt':k+' minutter'};
const maaler=()=>el('div',{class:'trykkm'},el('i'));
// Kalles for hvert bilde: måleren, rørene som rister, damp fra skjøtene, støt og beskjeder
function trykket(c,t){const dt=Math.min(.1,(t-sistT)/1000);sistT=t;const g=trykk(),paa=!S.utenTid&&!BANE.fristOver()&&$('#ark').className!=='frihet';
  if(Math.abs(g-tegnetT)>(sti.length?.012:.004)||(tegnetT<.24)!==(g<.24))bygg();
  const m=$('#trykk')||document.body.appendChild(el('div',{id:'trykk','aria-hidden':'true'},el('b'),maaler(),el('span')));m.hidden=!!S.utenTid||f('ute')||f('tapt');const s=Math.ceil(igjen()),tekst=s>60?Math.ceil(s/60)+' min':s+' s',boks=m.lastChild;if(boks.textContent!==tekst)boks.textContent=tekst;
  const skjelv=rolig?0:(g>.3?(g-.3)*1.6:0)*(.5+.5*Math.sin(t/900))+rist*3;viser+=(g-viser)*Math.min(1,dt*3);const vinkel=-135+270*Math.min(1,viser)+(rolig?0:Math.sin(t/37)*skjelv*2.2);
  document.documentElement.style.setProperty('--g',g);document.documentElement.style.setProperty('--viser',vinkel+'deg');m.classList.toggle('fare',g>=.75);
  const r=skjelv*.5,dx=Math.sin(t/23)*r,dy=Math.cos(t/19)*r;c.drawImage(IM.ror,405+dx,60+dy,300,170);
  c.save();c.translate(423+dx,142.7+dy);c.rotate(vinkel*Math.PI/180);c.strokeStyle=g>.75?'#b3201a':'#2a1c12';c.lineWidth=.9;c.beginPath();c.moveTo(0,1.2);c.lineTo(0,-3.7);c.stroke();c.restore();
  if(paa&&(nesteRist-=dt)<=0){nesteRist=(34-27*g)*(.7+Math.random()*.6);if(g>.14){stot(.25+g*.75)}}
  rist*=Math.exp(-dt*3.2);if(rist<.01)rist=0;const ut=rolig||rist<.12?0:rist*5;lerret.style.transform=ut?`translate(${Math.sin(t/17)*ut}px,${Math.cos(t/13)*ut}px)`:'';
  for(let i=damp.length;i--;){const p=damp[i];p.l+=dt;if(p.l>p.m){damp.splice(i,1);continue}if(p.l<=0)continue;const u=p.l/p.m;c.fillStyle=`rgba(244,238,220,${.4*(1-u)*Math.min(1,u*6)})`;c.beginPath();c.arc(p.x+p.v*p.l,p.y-p.l*16,1.5+u*8,0,7);c.fill()}
  if(paa&&!apent()&&!laast&&t-siTid>5000){const k=VARSEL.filter(v=>g>=v[0]).length;if(k>(S.varsel||0)){S.varsel=k;si(VARSEL[k-1][1]);stot(.5+g/2);lagre()}}}
function stot(k){rist=Math.max(rist,k);Lyd.dunk(k*.8);if(k>.4)Lyd.hvess(.5+k,.05*k);if(!rolig)for(let n=Math.ceil(k*3);n--;){const[x,y]=SKJOTER[Math.random()*SKJOTER.length|0];for(let i=0;i<7;i++)damp.push({x,y,v:(Math.random()-.5)*16,l:-i*.05,m:.7+Math.random()*.7})}}

const morkt=()=>!f('strom'),lysPaa=()=>f('lys')||f('strom');
const trengerLys=g=>()=>lysPaa()?g():si('Her er det for mørkt til å se noe. Du trenger en lyskilde.');
const trengerStrom=g=>()=>f('strom')?g():si('Dødt. Det er ingen strøm.');
const arkNavn='Et brettet ark';
function lesBrikke(){si('En blank ølbrikke. Papiret er litt glattere i midten, som om noen har skrevet med blekk som ikke synes i vanlig lys.')}
function lesArk(){ark(arkNavn,papir(el('p',{},'Dørkoden, for den som alltid glemmer den:'),el('ol',{},...['Ulvene på døra','Strengene på gitaren','Pedalene på scenen','Ulven på puta'].map(t=>el('li',{},t)))))}
function brev(){ark('Skrivemaskinen',el('div',{style:'width:min(58%,40dvh);margin:0 auto'},naer('maskin')),papir(el('p',{},'Huskeliste for stenging'),...['Pass på at alle glassene er vasket.','Oljelampene skal være slukket.','Teppet på scenen ristes ute.','Tell kassen to ganger.','Ett vindu står alltid på gløtt.','Nøkkelen? Du finner den fra begynnelsen.'].map(t=>el('p',{style:'margin:0'},t))))}
const portrett=(navn,t)=>trengerLys(()=>ark(navn,papir(el('p',{},t))));

// Musikken: tre plater på platespilleren ved sofaen. Den går videre mens man spiller.
const PLATER=[['Nordic Afternoon','Fiona Fjord & The Fiddling Hares'],['Tremolo Stabs','Sunny Strand & The Slow Waves'],['Bar Room Shuffle','Muddy Magnus & The Last Call']];

begynn({
id:'ulvulv-1',start:[400,345],
bilder:{rom:'img/rom.webp',aapen:'img/aapen.webp',mann:'img/mann.webp',kvinne:'img/kvinne.webp',maske:'img/maske.webp',maskeAapen:'img/maske-aapen.webp',ror:'img/ror.webp',skum:'img/skum.webp',skumTid:'img/skum-tid.webp',lekk:'img/lekk.webp'},
ting:{
  fyrstikker:{nr:0,navn:'Fyrstikker',om:'Noen få fyrstikker igjen i esken.'},
  lys:{nr:1,navn:'Lysestake',om:'En lysestake i messing med en stump stearinlys.'},
  kabel:{nr:2,navn:'Gitarkabel',om:'En lang kabel med jackplugg i begge ender.'},
  messing:{nr:3,navn:'Messingnøkkel',om:'En liten nøkkel, passer til en skuff eller et skrin.'},
  skrujern:{nr:4,navn:'Skrujern',om:'Et skrujern med rødt skaft.'},
  brikke:{nr:5,navn:'Ølbrikke',les:lesBrikke},
  flaske:{nr:6,navn:'Whisky',om:'En flaske whisky uten navn. Bare et ulvehode i korken.'},
  maal:{nr:7,navn:'Målebeger',om:'To målebeger, 5 cl og 3 cl.'},
  glass:{nr:8,navn:'Glass med 4 cl',om:'Nøyaktig 4 cl whisky.'},
  jern:{nr:9,navn:'Jernnøkkel',om:'En tung, gammel nøkkel.'},
  kort:{nr:10,navn:'Nøkkelkort',om:'Et svart nøkkelkort med ulvehode.'},
  ark:{nr:11,navn:arkNavn,les:lesArk,bareLes:true}},
par:['fyrstikker','lys'], // blinker i sekken til de er slått sammen
 kombiner:{
  'fyrstikker+lys':()=>{mist('fyrstikker');mist('lys');sett('lys');Lyd.funn();si('Lyset tar fyr. Nå ser du mer av rommet.')},
  'flaske+maal':()=>si('Du trenger et sted å skjenke. Baren, for eksempel.')},
gulv:[[[158,184],[178,172],[290,163],[362,158],[372,170],[404,216],[432,212],[488,284],[530,276],[542,262],[552,280],[580,306],[586,332],[606,338],[612,362],[536,368],[330,372],[312,392],[300,392],[296,350],[150,362],[128,330],[116,306],[128,262],[140,225]],
  [[95,378],[200,366],[288,358],[300,366],[330,372],[322,396],[302,398],[306,452],[60,466]]],
hindre:[[[172,202],[200,186],[245,181],[262,196],[270,220],[175,222]],[[178,262],[232,257],[238,302],[186,307]],[[135,262],[176,258],[180,290],[145,297]],[[290,183],[345,178],[357,206],[310,216],[292,201]],[[313,224],[341,224],[341,238],[315,238]],[[318,264],[352,260],[360,302],[336,304],[326,286]],[[357,248],[397,238],[422,286],[383,296]],
  [[148,174],[176,174],[176,189],[150,189]],[[442,312],[472,308],[474,331],[447,334]],[[511,290],[542,288],[542,302],[512,304]],[[430,350],[466,346],[468,367],[430,369]],[[470,326],[560,313],[592,346],[588,375],[480,375]],[[96,330],[138,325],[138,356],[104,362]],[[232,378],[268,376],[270,393],[234,395]],[[84,424],[126,424],[126,447],[92,452]],[[221,426],[284,420],[286,436],[238,458],[222,447]],[[196,368],[236,372],[236,388],[198,385]]],
// Møbler som dekker figuren når han står bak dem. p er et romslig område rundt møbelet; hva som er møbel og hva som er gulv inni det, avgjør
// bildet maske.webp. l er streken på gulvet mellom møbelets ytterpunkter: står han over den, er han bak.
foran:[{l:[[160,186],[174,186]],p:[[146,112],[177,112],[177,140],[168,150],[176,180],[169,184],[168,190],[152,190],[152,150],[146,140]]},
  {l:[[172,208],[272,214]],p:[[168,183],[189,181],[188,163],[238,158],[262,172],[276,205],[272,226],[246,230],[236,212],[222,214],[212,206],[200,206],[196,215],[194,224],[168,226]]},
  {l:[[286,196],[357,200]],p:[[282,158],[290,154],[332,151],[340,160],[349,166],[356,168],[362,175],[361,212],[348,218],[344,212],[318,206],[313,224],[304,222],[300,210],[284,202]]},
  {l:[[314,232],[341,232]],p:[[312,230],[313,208],[326,201],[341,207],[342,242],[337,240],[335,226],[314,232]]},
  {l:[[312,262],[354,272]],p:[[304,238],[313,231],[336,225],[339,238],[346,238],[359,266],[331,271],[329,290],[318,290],[308,262]]},
  {l:[[336,298],[361,298]],p:[[329,272],[345,267],[363,270],[363,308],[331,311]]},
  {l:[[360,258],[421,288]],p:[[354,214],[395,208],[424,254],[424,294],[382,300],[374,278],[352,250]]},
  {l:[[144,285],[178,285]],p:[[127,224],[141,224],[152,238],[176,238],[179,262],[181,292],[160,300],[128,262]]},
  {l:[[187,303],[235,268]],p:[[196,206],[214,204],[221,214],[228,220],[257,236],[257,276],[238,280],[238,302],[184,308],[179,268],[175,227],[196,220]]},
  {l:[[444,322],[474,322]],p:[[437,280],[463,280],[478,308],[464,313],[472,332],[440,336]]},
  {l:[[511,298],[543,298]],p:[[508,262],[545,262],[545,300],[511,305]]},
  {l:[[428,360],[467,360]],p:[[424,326],[446,326],[470,344],[470,364],[424,365]]},
  {l:[[470,350],[592,350]],p:[[461,313],[548,297],[566,322],[594,340],[594,374],[476,376],[474,345]]},
  {l:[[104,357],[138,325]],p:[[98,298],[131,296],[141,312],[140,356],[105,361],[98,330]]},
  {l:[[234,386],[269,386]],p:[[222,312],[240,310],[264,336],[258,346],[254,344],[254,370],[272,390],[270,395],[232,397],[243,378],[243,336],[224,322]]},
  {l:[[85,445],[125,425]],p:[[66,362],[84,360],[128,425],[129,448],[98,456],[80,446],[86,410]]},
  {l:[[222,445],[285,430]],p:[[217,396],[290,396],[290,440],[238,462],[217,450]],naar:()=>!f('kiste')},{l:[[222,445],[285,430]],p:[[217,384],[294,382],[296,398],[290,440],[238,462],[217,450]],naar:()=>f('kiste')}],
lapper:[{flate:[178,64,291,171],naar:()=>f('dor')},{flate:[297,98,358,166],naar:()=>f('kasse')},{flate:[218,386,294,460],naar:()=>f('kiste')},{flate:[226,232,255,274],naar:()=>f('skuff')},{flate:[553,145,603,228],naar:()=>f('portrett')},{flate:[576,255,642,336],naar:()=>f('globus')}],
// Uten strøm: lampene og barlyset slukkes ved å tone ned fargen der de lyser
tegn(q){tegnSkum(q);const F='26,25,25';for(const[a,b,d,e]of[[0,0,30,0],[725,0,695,0],[0,0,0,12],[0,515,0,500]]){const g=q.createLinearGradient(a*2,b*2,d*2,e*2);g.addColorStop(0,`rgb(${F})`);g.addColorStop(1,`rgba(${F},0)`);q.fillStyle=g;q.fillRect(0,0,1450,1030)}
  if(f('strom'))return;const flekk=(m,x,y,r,farge)=>{q.globalCompositeOperation=m;const g=q.createRadialGradient(x*2,y*2,r,x*2,y*2,r*2);g.addColorStop(0,`rgba(${farge},1)`);g.addColorStop(1,`rgba(${farge},0)`);q.fillStyle=g;q.fillRect(0,0,1450,1030)};
  flekk('saturation',470,195,112,'90,88,86');flekk('saturation',430,260,60,'90,88,86');for(const[x,y]of[[161,128],[549,182]]){flekk('saturation',x,y,55,'120,110,100');flekk('multiply',x,y,46,'120,112,110')}flekk('multiply',480,165,75,'130,128,135');q.globalCompositeOperation='source-over'},
morke(){if(f('strom'))return null;const l=f('lys');return{r:l?165:78,flakk:l?3:0,farge:l?'rgba(6,7,16,.95)':'rgba(4,6,18,.965)',varm:l,andre:[[430,385,130,.45],[475,285,40,l?.12:.2]]}},
objekter:[
{id:'knagger',navn:'Knaggene med jakker',flate:[106,122,150,232],staa:[152,234],se:'side',trykk(){if(f('fyr'))return si('Glemte jakker. Lommene er tomme nå.');sett('fyr');finn('fyrstikker');si('Du kjenner etter i lommene på de glemte jakkene og finner en eske fyrstikker.');visKombiner()}},
{id:'hylle',navn:'Hylla',flate:[72,190,118,300],staa:[126,308],se:'side',trykk:trengerLys(()=>{if(f('skru'))return si('Flasker, sprayboksene til lydmannen og en potteplante uten nøkkel i.');sett('skru');finn('skrujern');si('Bak flaskene på hylla ligger et skrujern.')})},
{id:'knagg2',navn:'Tomme knagger',flate:[48,250,72,298],staa:[126,308],se:'side',trykk:()=>si('Tre tomme knagger.')},
{id:'dor',navn:'Ytterdøra',flate:[178,65,290,170],staa:[278,178],se:'opp',
  trykk(){if(!f('strom'))return si('Låst. Kortleseren ved siden av døra er død.');if(!f('kort'))return si('Låst. Kortleseren blinker rødt og vil ha et kort.');gateTaster('2631',seier)},
  bruk:{kort(){if(!f('strom'))return si('Kortleseren er død.');sett('kort');gateTaster('2631',seier)},jern(){si('Døra har ikke nøkkelhull på innsiden, bare kortleser.')},messing(){si('Nøkkelen er altfor liten.')}}},
{id:'kasse',navn:'Flightcasen',flate:[298,120,357,163],staa:[368,180],se:'side',trykk:trengerLys(()=>{if(f('kasse'))return si('Flightcasen er tom.');
  gateKode('Flightcasen',['Hengelåsen har tre siffer. Noen har prøvd seg før deg og klistret forsøkene på lokket.'],3,'614','Låsen rikker seg ikke.',()=>{lukk();sett('kasse');finn('kabel');si('Lokket går opp. I skumgummien ligger en gitarkabel.')},
  [el('table',{class:'ledetraad'},...[['647','Ett siffer er riktig og på rett plass. Ett er riktig, men på feil plass.'],['841','To siffer er riktige, men begge på feil plass.'],['290','Ingenting er riktig.'],['163','To siffer er riktige, men begge på feil plass.'],['425','Ett siffer er riktig, men på feil plass.']].map(r=>el('tr',{},...r.map(t=>el('td',{},t)))))])})},
{id:'gang',navn:'Døra til gangen',flate:[364,70,382,158],staa:[380,186],se:'side',trykk:trengerLys(()=>si('En smal gang. Døra innerst går ut til gata, men den er sperret av snø.'))},
{id:'sikring',navn:'Sikringsskapet',flate:[374,100,391,146],staa:[392,206],se:'side',trykk:trengerLys(()=>{if(f('strom'))return si('Sikringsskapet summer fornøyd.');if(!f('skap'))return si('Et sikringsskap. Dekselet er skrudd fast med fire skruer.');sikring()}),
  bruk:{skrujern(){sett('skap');mist('skrujern');Lyd.laas();sikring()}}},
{id:'wc',navn:'Døra til toalettet',flate:[386,98,408,210],staa:[400,222],se:'side',trykk:trengerLys(()=>{const p=el('div',{style:'left:33.5%;top:11%;width:33%;height:49%;display:grid;place-content:center;text-align:center;font:7.4cqi/1.6 Elite;color:#22302d;background:radial-gradient(closest-side,#e3ece8 70%,#e3ece800);opacity:0;transition:opacity 1.6s'},...['Ylva','Brage','Grim'].map(t=>el('div',{},t))),s=svar();
  const skru=()=>{Lyd.klikk();if(!f('strom')){s.textContent='Vannet er iskaldt. Varmtvannsberederen har ikke strøm.';return}p.style.opacity=.92;s.textContent='Speilet dugger. Noen har skrevet tre navn med fingeren, under hverandre.';sett('speil')};if(f('speil'))p.style.opacity=.92;
  ark('Toalettet',naer('speil',p),el('div',{class:'rad'},kn('Skru på varmtvannet',skru,'hoved'),s))})},
{id:'maskin',navn:'Skrivemaskinen',flate:[186,208,216,252],staa:[248,294],se:'side',trykk:trengerLys(brev)},
{id:'pult',navn:'Skrivebordet',flate:[180,226,250,304],staa:[248,294],se:'side',trykk:trengerLys(()=>si(f('skuff')?'Skuffen er tom.':'Skrivebordsskuffen er låst. Nøkkelhullet er lite og blankt.')),bruk:{messing(){mist('messing');sett('skuff');finn('brikke');si('Skuffen går opp. Der ligger en blank ølbrikke, og ingenting annet.')},jern(){si('Nøkkelen er for stor.')}}},
{id:'stol',navn:'Kontorstolen',flate:[130,228,178,296],staa:[158,308],se:'opp',trykk:()=>si('Varm skinnstol. Du har ikke tid til å sette deg.')},
{id:'bord1',navn:'Bordet ved døra',flate:[168,162,272,226],staa:[280,226],se:'side',trykk:()=>si('Tomt og tørket av.')},
{id:'bord2',navn:'Bordet ved flightcasen',flate:[284,150,360,216],staa:[300,228],se:'opp',trykk:()=>si('Ringer etter glass. Ikke noe mønster i dem.')},
{id:'platespiller',navn:'Platespilleren',flate:[304,226,360,290],staa:[302,290],se:'side',trykk:trengerLys(()=>f('strom')?platespiller():si('En gammel reiseplatespiller og tre plater. Tallerkenen står stille uten strøm.'))},
{id:'sofa',navn:'Sofaen',flate:[356,212,422,296],staa:[372,308],se:'opp',trykk:trengerLys(()=>si('En grå sofa. Én av putene har et ulvehode på seg.'))},
{id:'maaler',navn:'Trykkmåleren',flate:[410,126,435,160],staa:[442,232],se:'opp',trykk(){ark('Trykkmåleren på ølanlegget',maaler(),el('p',{},S.utenTid?'Trykket holder seg rolig. Du har den tiden du trenger.':`Trykket stiger hele tiden. Når viseren når enden av det røde, ryker anlegget. Du har ${minutter()} igjen.`))}},
{id:'bar',navn:'Baren',flate:[431,145,527,280],staa:[456,256],se:'side',trykk:trengerLys(()=>si(f('strom')?'Baren bades i fiolett lys. Hvite ting lyser nesten av seg selv.':'Mørk bar. Rene glass står klare i skapet.')),
  bruk:{brikke:trengerStrom(()=>{sett('uv');ark('Ølbrikken i det fiolette lyset',naer('uv',el('div',{style:'left:31%;top:32%;width:38%;height:40%;display:grid;place-content:center;text-align:center;font:3.7cqi/1.35 Elite;color:#5b1fd0;text-shadow:0 0 1cqi #b48cff'},el('span',{},'Ulven finner'),el('span',{},'alltid hjem'),el('b',{style:'font:4.8cqi/1.7 Elite'},'59° N, 5° Ø'))),el('p',{},'Skriften kommer til syne i lyset fra baren.'))}),
    flaske:()=>har('maal')?skjenk():si('Det står rene glass her, men du trenger noe å måle med.'),maal:()=>har('flaske')?skjenk():si('Du har målebeger, men ingenting å måle.')}},
{id:'ylva',navn:'Portrettet av Ylva',flate:[536,122,564,176],staa:[540,268],se:'opp',trykk:portrett('Ylva','«Brage var ti år da jeg ble født. Det minner han meg på hver dag.»')},
{id:'brage',navn:'Portrettet av Brage',flate:[566,148,600,222],staa:[552,282],se:'side',naar:()=>!f('portrett'),trykk:portrett('Brage, grunnleggeren','«I dag er jeg nøyaktig dobbelt så gammel som Grim. Skjenk meg fire centiliter, verken mer eller mindre, og sett glasset under bildet.»')},
{id:'safe',navn:'Safen',flate:[556,145,603,228],staa:[552,282],se:'side',naar:()=>f('portrett'),trykk(){if(f('safe'))return si('Safen er tom.');gateKode('Safen',['På innsiden av portrettet står det: «Tre aldre, i den rekkefølgen speilet husker oss.»','Skiltet under Brage kan fortsatt leses: «I dag er jeg nøyaktig dobbelt så gammel som Grim.»'],6,'384824','Rattet står fast. Feil kode.',()=>{lukk();sett('safe');finn('kort');finn('jern');si('Safen går opp. Der ligger et nøkkelkort og en gammel jernnøkkel.')},[],'safe')}},
{id:'grim',navn:'Portrettet av Grim',flate:[604,180,640,258],staa:[574,308],se:'side',trykk:portrett('Grim','«Ylva var fjorten år da jeg kom til verden. Hun ble aldri den yngste igjen, og det tilgir hun meg ikke.»')},
{id:'skjenk',navn:'Skjenken under portrettene',flate:[566,240,610,302],staa:[560,292],se:'side',trykk:trengerLys(()=>si(f('portrett')?'Glasset står på messingplaten.':'En messingplate på skjenken gir litt etter når du trykker på den. Den ser ut til å vente på noe med en bestemt vekt.')),
  bruk:{glass(){mist('glass');sett('portrett');Lyd.laas();si('Platen synker en millimeter. Brage svinger ut fra veggen, og bak ham er det en safe.')},flaske(){Lyd.feil();si('Hele flasken er altfor tung. Platen spretter opp igjen.')}}},
{id:'botte',navn:'Bøtta',flate:[552,230,578,276],staa:[546,276],se:'side',trykk:trengerLys(()=>si('Tom. Noen har tatt ut søpla, og låst deg inne etterpå.'))},
{id:'globus',navn:'Globusen',flate:[586,262,627,332],staa:[582,324],se:'side',trykk:trengerLys(()=>{if(f('globus'))return si('Et barskap formet som en globus. Selvsagt.');gateGlobus(59,5,()=>{lukk();mist('brikke');sett('globus');finn('flaske');si('Halvkulen løfter seg. Inni står en flaske whisky.')})})},
{id:'plante',navn:'Potteplanta',flate:[626,278,658,318],staa:[602,344],se:'side',trykk:trengerLys(()=>{if(f('potte'))return si('Planta har det fint. Jorda er gravd i.');if(!f('lette')){S.f.lette=1;return si('En agave i en leirpotte. Jorda ser nylig rørt ut.')}sett('potte');finn('messing');si('Du stikker fingrene i jorda og finner en liten messingnøkkel.')})},
{id:'kommode',navn:'Kommoden',flate:[614,300,662,364],staa:[602,350],se:'side',trykk:trengerLys(()=>si(f('kommode')?'Tomme skuffer.':'Alle tre skuffene er låst med samme store lås.')),bruk:{jern(){mist('jern');sett('kommode');finn('ark');lesArk();si('Låsen gir etter. I øverste skuff lå et brettet ark. Du har det i sekken.')},messing(){si('Nøkkelen er for liten.')}}},
{id:'langbord',navn:'Langbordet',flate:[462,297,564,346],staa:[492,306],se:'ned',trykk(){if(f('stake'))return si('Et langbord med plass til mange. I kveld er det bare deg.');sett('stake');finn('lys');si('Midt på bordet står en lysestake med en stump stearinlys. Du tar den med.');visKombiner()}},
{id:'amp',navn:'Forsterkeren',flate:[98,298,138,360],staa:[154,350],se:'side',trykk:trengerLys(()=>si(f('kabel')?'Den summer lavt.':'En gitarforsterker. Inngangen er tom.')),bruk:{kabel:()=>koble()}},
{id:'gitar',navn:'Gitaren',flate:[76,366,126,452],staa:[140,440],se:'side',trykk:trengerLys(()=>{if(!f('kabel'))return si('En elgitar. Uten kabel til forsterkeren hører ingen den.');if(!f('strom'))return si('Gitaren er koblet til, men forsterkeren har ikke strøm.');gateGitar('EDDA',()=>{if(!f('kiste')){lukk();sett('kiste');Lyd.laas();finn('maal');si('Den siste tonen henger i rommet. Kista bak deg spretter opp, og der ligger to målebeger.')}})}),bruk:{kabel:()=>koble()}},
{id:'pedaler',navn:'Pedalene',flate:[196,366,236,390],staa:[214,398],se:'opp',trykk:trengerLys(()=>si('Tre effektpedaler på rad.'))},
{id:'mikrofon',navn:'Mikrofonstativet',flate:[226,312,270,395],staa:[278,396],se:'side',trykk:trengerLys(()=>ark('Settlista på stativet',papir(el('ol',{},...['Ulv i natt','Rust og regn','Siste runde'].map(t=>el('li',{},t))),el('p',{style:'margin-top:14px'},'Ekstranummer: Islands gamle diktsamling. Fire løse strenger, én for hver bokstav. Da åpner kista seg.'))))},
{id:'kiste',navn:'Kista',flate:[220,398,286,458],staa:[208,434],se:'side',trykk:trengerLys(()=>si(f('kiste')?'Kista er tom.':'Ingen lås og intet nøkkelhull. På lokket er det risset inn en stemmegaffel.'))},
{id:'glass',navn:'Skyvedøra i glass',flate:[333,358,536,425],staa:[420,362],se:'ned',trykk:()=>si('Skyvedøra er frosset fast. Snøen ligger høyt utenfor.')}],
omTiden:()=>S.utenTid?'Du spiller uten tid.':`Trykket i ølanlegget stiger, og når det har gått 20 minutter, ryker det. Du har ${minutter()} igjen. Klokka står stille mens menyen er åpen.`,
over:trykket,frist:FRIST,fristOver:()=>f('dor')||f('tapt'),
// Når tiden er ute: anlegget ryker, og man kan begynne på nytt eller spille ferdig uten tid
tidenUte(){lukk();laast=true;S.valgt=null;sti=[];etter=null;sett('tapt');tegnSekk();slutt=1;bygg();stot(1);Lyd.brekk();si('Anlegget ryker! Skummet fosser inn fra baren.');for(const[i,ms]of[500,1000,1500].entries())setTimeout(()=>stot(1-i*.2),ms);setTimeout(()=>$('#svart').classList.add('paa'),2600);setTimeout(()=>BANE.tapt(),3700)},
tapt(){const k=HINT.slice(0,-1),n=k.filter(h=>h[0]()).length,ut=()=>{$('#slor').hidden=true;$('#ark').className='';slutt=0;rist=0;viser=0};laast=false;$('#ark').className='frihet';
  $('#ark').replaceChildren(el('div',{class:'frihetsbrev start tapt'},el('img',{class:'merkelogo',src:'img/ulvulv.webp',alt:'UlvUlv'}),el('h1',{},'Anlegget røk'),
    el('p',{},'Det kunngjøres herved at ølanlegget på UlvUlv Scene ga etter, og at lokalet ble fylt med skum.'),el('p',{},'Den innelåste ble funnet om morgenen, våt til skinnet. Ytterdøra var fortsatt låst.'),
    el('dl',{},el('div',{},el('dt',{},'Oppgaver løst'),el('dd',{},`${n} av ${k.length}`)),el('div',{},el('dt',{},'Hint brukt'),el('dd',{},String(S.brukt))))),
    el('div',{class:'rad',style:'justify-content:center'},kn('Prøv på nytt',()=>{ut();omstart()},'hoved'),kn('Spill ferdig uten tid',()=>{ut();delete S.f.tapt;S.utenTid=1;$('#svart').classList.remove('paa');bygg();lagre();si('Du finner hovedkranen og får trykket ned. Nå har du den tiden du trenger.')})));$('#ark').scrollTop=0;$('#slor').hidden=false;$('#svart').classList.remove('paa')},
aapning(igjen){if(igjen)return si(S.utenTid?'Velkommen tilbake. Du er fortsatt innelåst.':`Velkommen tilbake. Trykket i ølanlegget stiger, og du har ${minutter()} igjen.`);si('');const a=()=>{tell('start');lukk();si('Det er mørkt. Du skimter bare det som er rett ved deg.')};
  $('#ark').className='frihet';
  $('#ark').replaceChildren(el('div',{class:'frihetsbrev start'},el('img',{class:'merkelogo',src:'img/ulvulv.webp',alt:'UlvUlv'}),el('h1',{},'Innelåst på UlvUlv Scene'),
    el('p',{},'Det kunngjøres herved at du sovnet i sofaen, og at de andre har gått hjem. Strømmen er borte, og ytterdøra er låst.'),
    el('p',{class:'haster'},'Trykket i ølanlegget stiger. Du har 20 minutter på deg før det ryker!'),
    el('p',{},'Trykk på gulvet for å gå, og på ting for å undersøke dem. Det du finner, legger seg i sekken nederst. Du har seks gullmynter, og hver av dem kan byttes i et hint.'),
    el('p',{class:'hvem',id:'hvem'},'Hvem vil du være?'),figurvalg()),kn('Se deg rundt',a,'hoved'));$('#ark').scrollTop=0;$('#slor').hidden=false},
hint(){const n=HINT.find(h=>!h[0]());if(!n)return;const vis=()=>{const k=mynter(),mer=S.hint<n.length-1;ark('Hint',myntrad(),...n.slice(1,1+S.hint).map(t=>el('p',{},t)),
  ...(!mer?[]:k?[el('p',{},k===1?'Du har én mynt igjen. Et hint koster én.':`Du har ${k} mynter igjen. Et hint koster én.`),el('div',{class:'rad'},kn(S.hint===0?'Gi meg et hint':S.hint===n.length-2?'Vis løsningen':'Et hint til',()=>{if(!mynter())return;S.hint++;S.brukt++;lagre();Lyd.mynt();tegnMynter();vis()},'hoved'))]
    :[el('p',{},'Alle myntene er brukt. Herfra må du klare deg selv.')]))};vis()}
});
// Første gang to ting hører sammen, viser spillet selv at ting kan kombineres. Koster ingen mynt
function visKombiner(){if(!BANE.par.every(har))return;ark('Ting kan kombineres',el('div',{class:'kombi','aria-hidden':'true'},bilde('fyrstikker'),el('b',{},'+'),bilde('lys')),el('p',{},'Noen av tingene du finner, kan brukes sammen. Trykk på den ene i sekken, og så på den andre.'),el('p',{},'Prøv med fyrstikkene og lysestaken.'))}
function sikring(){gateSikring([7,12,5,10,3,2,15],31,()=>{if(f('strom'))return;lukk();sett('strom');Lyd.laas();si('Et dunk, og lyset kommer på. Bak baren tennes det fiolette lyset.')})}
function koble(){mist('kabel');sett('kabel');Lyd.laas();si(f('strom')?'Kabelen går fra gitaren til forsterkeren. Den begynner å summe.':'Kabelen er på plass, men forsterkeren har ikke strøm.')}
function skjenk(){gateHell(()=>{if(har('glass'))return;lukk();mist('flaske');mist('maal');finn('glass');lagre();si('Nøyaktig 4 cl i et rent glass.')})}
function seier(){lukk();laast=true;sett('dor');Lyd.seier();tell('ferdig',{tid:Math.round(Math.max(S.tid,S.klokke||0)),hint:S.brukt});si('Døra går opp.');gaa(236,176,()=>{retning='opp';setTimeout(()=>$('#svart').classList.add('paa'),500);setTimeout(()=>{S.f.ute=1;lagre();const tid=Math.max(S.tid,S.klokke||0),m=Math.floor(tid/60),s=Math.floor(tid%60);
  $('#ark').className='frihet';
  $('#ark').replaceChildren(el('div',{class:'frihetsbrev'},el('img',{class:'merkelogo',src:'img/ulvulv.webp',alt:'UlvUlv'}),el('h1',{},'Du kom deg ut'),
    el('p',{},'Det kunngjøres herved at den som satt innelåst på UlvUlv Scene, ved egen kløkt har åpnet ytterdøra og vunnet sin frihet.'),el('p',{},'Du er hjertelig velkommen igjen ved en annen anledning.'),
    el('dl',{},el('div',{},el('dt',{},'Tid'),el('dd',{},`${m}:${String(s).padStart(2,'0')}`)),el('div',{},el('dt',{},'Hint brukt'),el('dd',{},String(S.brukt)))),
    el('p',{class:'gitt'},`Gitt på UlvUlv Scene den ${new Date().toLocaleDateString('nb-NO',{day:'numeric',month:'long',year:'numeric'}).replaceAll(' ','\u00a0')}`)),
    kn('Spill på nytt',()=>{$('#slor').hidden=true;$('#ark').className='';omstart()},'hoved'));$('#ark').scrollTop=0;$('#slor').hidden=false;$('#svart').classList.remove('paa')},1700)})}
// Første punkt som ikke er gjort, gir hintet. Siste tekst er løsningen.
const HINT=[
[()=>f('fyr'),'Du trenger lys. Hva har folk i jakkelommene?','Undersøk jakkene på knaggene til venstre for ytterdøra.'],
[()=>f('stake'),'Fyrstikker alene varer ikke lenge. Finnes det et stearinlys som kan flyttes?','Ta lysestaken på langbordet nederst til høyre.'],
[()=>f('lys'),'To av tingene i sekken hører sammen.','Trykk på fyrstikkene og så på lysestaken.'],
[()=>f('skru')||f('skap'),'Strømmen må på. Verktøy ligger gjerne på en hylle.','Undersøk hylla på venstre vegg, der skrujernet ligger.'],
[()=>f('skap'),'Sikringsskapet henger på veggen mellom de to smale dørene.','Bruk skrujernet på sikringsskapet.'],
[()=>f('strom'),'Slå på én sikring om gangen, og noter hvor mye hver av dem trekker.','To av de fire riktige trekker til sammen 19 ampere, og de står ved siden av hverandre.','Slå på sikring 1, 2, 4 og 6.'],
[()=>f('potte'),'Les huskelista i skrivemaskinen. Den siste linja er viktigst.','Se på den første bokstaven i hver linje.','Bokstavene blir POTTEN. Let i potteplanta på kommoden, to ganger.'],
[()=>f('skuff'),'Messingnøkkelen er liten. Hva i dette rommet har en liten lås?','Bruk messingnøkkelen på skrivebordet.'],
[()=>f('uv')||f('globus'),'Ølbrikken er ikke så blank som den ser ut. Den trenger riktig lys.','Bruk ølbrikken på baren.'],
[()=>f('globus'),'Brikken viser et sted på kloden.','Still globusen på 59° nord og 5° øst.'],
[()=>f('kasse'),'Flightcasen er ren logikk. Begynn med raden der ingenting er riktig, og stryk de sifrene overalt.','Sifrene er 1, 4 og 6. Bruk den første raden til å finne plassene.','Koden er 614.'],
[()=>f('kabel'),'Gitaren er stum så lenge den ikke er koblet til.','Bruk kabelen på forsterkeren.'],
[()=>f('kiste'),'Les settlista på mikrofonstativet. Hva heter den gamle diktsamlingen fra Island?','Diktsamlingen er Edda. Strengene heter E, A, D, G, B og E.','Slå an E, D, D, A.'],
[()=>har('glass')||f('portrett'),'Brage forteller hva han vil ha. Baren er stedet å skjenke det.','Bruk flasken på baren. Fyll 5 cl, hell over i 3 cl, og se hva som er igjen.','Fyll 5, hell i 3, tøm 3. Hell de 2 over i 3. Fyll 5 igjen og hell i 3 til det er fullt. Da er det 4 igjen.'],
[()=>f('portrett'),'Brage vil ha glasset under bildet sitt.','Bruk glasset på skjenken under portrettene.'],
[()=>f('safe'),'Grim er 24 år. Les hva de tre portrettene sier om hverandre, så finner du de to andre aldrene.','Ylva er fjorten år eldre enn Grim, og Brage er ti år eldre enn Ylva. Rekkefølgen står på speilet på toalettet når du skrur på varmtvannet.','Ylva 38, Brage 48, Grim 24. Koden er 384824.'],
[()=>f('kommode'),'Jernnøkkelen er stor og gammel, og det er låsen den passer til også.','Bruk jernnøkkelen på kommoden nederst til høyre.'],
[()=>f('kort'),'Kortet hører hjemme ved ytterdøra.','Bruk nøkkelkortet på ytterdøra.'],
[()=>f('dor'),'Les arket fra kommoden og tell.','To ulver på døra, seks strenger, tre pedaler og én ulv på puta.','Koden er 2631.']];
