/* Bane 2: Etter stillheten. Samme rom, tjue år senere.
LØSNING (RØPER ALT)
 1 Jakkene: gassmaske uten filter. Sofaen: klut. Hylla: tom flaske.
 2 Langbordet: det revne bildet settes sammen. Påskriften gir rekkefølgen Tor, Ask, Iben.
 3 Det skjeve portrettet tas ned. Streker på veggen: Ask 7, Iben 4, Tor 9. Flightcasen: 974, gir en lapp: filteret er «inne i verden», og stedene er malt på glassdøra.
   Glasskårene ved skyvedøra settes sammen: tre kyster med nummer. Globusen dreies til 1 New Zealand, 2 Madagaskar, 3 Florida, med trykk på knappen for hver. Filter + maske.
 4 Baren, med maske mot sporene: brekkjern. Brekkjern på kista: kniv og tørt batteri. Brekkjern på plankene: kjetting med bokstavlås.
 5 Kniven på røttene rundt kommoden: notatbok og morsekort.
 6 Flaska i bøtta: skittent vann. Kluten på filteret bak toalettdøra. Lag ovenfra: stein, grus, sand, kull, klut. Rent vann på batteriet.
 7 Batteriet på sikringsskapet, vri bitene til tre pærer lyser. Strømmen er tilbake.
 8 Feltradioen: 106,3 MHz sender morse: FLOKK. Det åpner hengelåsen. */
// Bygget gir etter, sakte. Det er ingen frist: etter FULLT sekunder er alt så ødelagt som det blir, og så fortsetter det å knake
const FULLT=15*60;
const VARSEL=[[.12,'Det knaker et sted over deg. Huset står ikke evig.'],[.3,'En bjelke raser ned i hjørnet. Taket gir etter.'],[.5,'Sprekkene går tvers over gulvet nå.'],[.7,'Enda en bjelke ga etter. Du bør komme deg ut.'],[.95,'Hele huset skjelver. Det kan rase når som helst.']];
// Det som faller: når, bilde, midtpunkt i rommet, og omrisset man ikke kan gå gjennom. bak: møbler foran dekker det
const FALL=[{t:.3,b:'bjelke3',x:132,y:84},{t:.7,b:'bjelke1',x:235,y:331,bak:1,h:[[184,314],[200,312],[288,332],[288,344],[268,346],[184,326]]}];
const skade=()=>Math.min(1,(S.press||0)/FULLT),trinn=()=>VARSEL.filter(v=>skade()>=v[0]).length;
let nede=-1,fallende=[],tegnetS=-1,sprekk=null,sisteTrinn=-1,varsle=null,ro=0,nesteDryss=8,nesteKnirk=20;const stov=[];
const nyttLerret=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
// Sprekkene tegnes inn i rombildet. sprekktid.png sier for hvert punkt når det sprekker
function tegnSkade(q){const g=skade();tegnetS=g;if(nede<0){nede=FALL.filter(b=>g>=b.t).length;hindringer()}
  if(g>0){const bilde=IM[f('strom')?'sprekkerLys':'sprekker'];if(!sprekk){const k=nyttLerret(B,H),z=k.getContext('2d',{willReadFrequently:true}),t=new Uint8Array(B*H);sprekk={};
      // Ligger bildene på en adresse som ikke lar seg lese, toner sprekkene inn i stedet for å vokse
      try{z.drawImage(IM.sprekktid,0,0);const d=z.getImageData(0,0,B,H).data;for(let i=0;i<B*H;i++)t[i]=d[i*4];sprekk={t,k,z,ut:z.createImageData(B,H),l:nyttLerret(B*X,H*X)}}catch{}}
    const{t,k,z,ut,l}=sprekk;if(!t){q.globalAlpha=g;q.drawImage(bilde,0,0);q.globalAlpha=1}
    else{const v=g*262;for(let i=0;i<B*H;i++)ut.data[i*4+3]=t[i]>252?0:Math.max(0,Math.min(255,(v-t[i])*32));z.putImageData(ut,0,0);
      const m=l.getContext('2d');m.globalCompositeOperation='copy';m.drawImage(bilde,0,0);m.globalCompositeOperation='destination-in';m.drawImage(k,0,0,B*X,H*X);q.drawImage(l,0,0)}}
  for(const b of FALL.slice(0,nede)){const i=IM[b.b],x=Math.round(b.x*X-i.width/2),y=Math.round(b.y*X-i.height/2);if(!b.bak){q.drawImage(i,x,y);continue}
    const k=nyttLerret(i.width,i.height),m=k.getContext('2d');m.drawImage(i,0,0);m.globalCompositeOperation='destination-out';m.drawImage(IM.maske,-x,-y);q.drawImage(k,x,y)}}
// Det som ligger på gulvet, må man gå rundt. Står figuren der det faller, hopper den unna
function hindringer(){BANE.hindre=BANE.hindre.filter(h=>!h.fall).concat(FALL.slice(0,nede).filter(b=>b.h).map(b=>Object.assign([...b.h],{fall:1})));lagNett();const[i,j]=rute(S.x,S.y),maal=sti.at(-1);if(!fritt[j*NX+i]){const[a,b]=naermest(S.x,S.y);S.x=a*R+2;S.y=b*R+2}if(maal)sti=vei(...maal)||[]}
function rist(n){if(rolig)return;for(const e of[lerret,...(apent()?[$('#ark')]:[])])e.animate([0,1,-1,.7,-.5,.3,0].map(x=>({translate:`${x*n}px ${-x*n*.8}px`})),{duration:650})}
// Støvdott der noe lander, eller en stripe som drysser fra taket
function stovsky(x,y,n,br){if(rolig)n=n/3|0;for(let i=0;i<n;i++){const v=Math.random()*6.28,s=.3+Math.random();stov.push({x:x+(Math.random()-.5)*br,y:y+(Math.random()-.5)*14,vx:Math.cos(v)*s*26,vy:Math.sin(v)*s*9-9,r:5+Math.random()*12,a:.34,l:1.3+Math.random()*1.3,t:0})}}
function dryss(){if(rolig)return;const g=skade(),x=120+Math.random()*470,y=Math.max(40,170-Math.abs(x-330)*.25)+Math.random()*150,n=8+g*26|0;for(let i=0;i<n;i++)stov.push({x:x+(Math.random()-.5)*7,y:y-150-Math.random()*12,vx:0,vy:50+Math.random()*30,r:.6+Math.random()*1.1,a:.75,l:1.4+Math.random()*.5,t:-i*.045,bit:1,g:130,bunn:y+Math.random()*12})}
function tegnStov(c,dt){for(let i=stov.length;i--;){const p=stov[i];p.t+=dt;if(p.t<0)continue;if(p.t>p.l){stov.splice(i,1);continue}if(p.g)p.vy+=p.g*dt;else{p.vx*=1-1.6*dt;p.vy*=1-1.6*dt}p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.bunn&&p.y>p.bunn){p.y=p.bunn;p.vy=0;p.g=0}
    const u=p.t/p.l;c.globalAlpha=p.a*(1-u)*(p.bit?1:Math.min(1,p.t*9));c.fillStyle='#cfc6ae';c.beginPath();c.arc(p.x,p.y,p.bit?p.r:p.r*(1+u*1.5),0,7);c.fill()}c.globalAlpha=1}
// Bjelker på vei ned: skyggen først, så bjelken, så smellet
function tegnFall(c,dt){for(const b of[...fallende]){b.tid+=dt;const u=Math.min(1,Math.max(0,(b.tid-.45)/.5)),i=IM[b.b],w=i.width/X,h=i.height/X;c.fillStyle=`rgba(10,10,8,${.1+.35*Math.min(1,b.tid)})`;c.beginPath();c.ellipse(b.x,b.y+4,w*(.2+.28*u),h*(.15+.2*u),0,0,7);c.fill();
    if(u>0){const d=(1-u*u)*380;c.save();c.translate(b.x,b.y-d);c.rotate((1-u)*.35);c.drawImage(i,-w/2,-h/2,w,h);c.restore()}
    if(u===1){fallende.splice(fallende.indexOf(b),1);b.land()}}}
const slipp=(b,land)=>{Lyd.knirk();fallende.push({...b,tid:0,land})};
const landet=(b,st=1)=>{Lyd.ras(st);rist(3+st*4);stovsky(b.x,b.y+4,34,IM[b.b].width/X*.8)};
// Blir kalt for hvert bilde mens klokka går
function tikk(dt){const g=skade(),n=trinn();
  if(n!==sisteTrinn){if(sisteTrinn>=0&&n>sisteTrinn)varsle=VARSEL[n-1][1];sisteTrinn=n}
  if(Math.abs(g-tegnetS)>(sti.length?.02:.006))bygg();
  if(nede>=0&&!fallende.length&&nede<FALL.length&&g>=FALL[nede].t){const b=FALL[nede];slipp(b,()=>{nede++;hindringer();bygg();landet(b,.8)})}
  const t=$('#melding').textContent;if(t!==tikk.t||apent()){tikk.t=t;ro=0}else ro+=dt;
  if(varsle&&!apent()&&!fallende.length&&(ro>4||!t)){si(varsle);varsle=null}
  if((nesteDryss-=dt)<=0){dryss();nesteDryss=(20-g*10)*(.6+Math.random()*.8)}
  if((nesteKnirk-=dt)<=0){Lyd.knirk(.4+g*.6);if(g>.4){Lyd.ras(g*.4,1.2);rist(1+g*2)}dryss();nesteKnirk=(50-g*24)*(.7+Math.random()*.6)}}
const nullstill=()=>{nede=-1;fallende=[];stov.length=0;sisteTrinn=-1;varsle=null;tegnetS=-1;nesteDryss=8;nesteKnirk=20};
const RADER=[['Ask',7],['Iben',4],['Tor',9]];
const trengerStrom=g=>()=>f('strom')?g():si('Dødt. Det har ikke vært strøm her på tjue år.');
function lesBok(){ark('Notatboka',papir(
  el('p',{},'Vannet. Jeg skriver det ned, så Iben slipper å spørre meg hver gang:'),el('ul',{style:'margin:0 0 14px;padding-left:1.2em'},...['Kullet ligger rett under sanden.','Det er to lag mellom steinen og kullet.','Kluten ligger et sted under sanden.','Grusen ligger høyere enn kluten.','Steinen ligger aldri nederst.'].map(t=>el('li',{},t))),
  el('p',{},'Batteriet tåler bare rent vann. Smusset dreper det.'),
  el('p',{},'Radioen. Stemmen på 92 er et gammelt bånd som går i ring. Ikke svar den. Den på 99 bare teller. Men et sted over 104 er det noen som lever. De sender det samme ordet, om og om igjen, med korte og lange pip.'),
  el('p',{},'Ordet deres ble ordet vårt. Jeg satte det på låsen den dagen vi dro. Tor.')))}
function lesKort(){ark('Morsekortet',papir(el('div',{class:'tabell'},...Object.entries(MORSE).map(([b,m])=>el('div',{},el('b',{},b),tegnene(m))))))}
const arkMed=(t,...x)=>ark(t,papir(...x.map(y=>el('p',{},y))));
const PLATER=[['Nordic Afternoon','Fiona Fjord & The Fiddling Hares'],['Tremolo Stabs','Sunny Strand & The Slow Waves'],['Bar Room Shuffle','Muddy Magnus & The Last Call']];
const nyeLys=()=>f('strom')?'aapenLys':'aapen';
// Støv i lufta overalt, sporer rundt baren. Faste baner regnet av tiden, så ingenting må huskes
const rolig=matchMedia('(prefers-reduced-motion:reduce)').matches,STOV=Array.from({length:70},(_,i)=>{const r=n=>{const x=Math.sin(i*127.1+n*311.7)*43758.5453;return x-Math.floor(x)};return{spore:i<32,x:r(1),y:r(2),v:.4+r(3),s:r(4),f:r(5)*6.28}});
const iSporene=()=>Math.hypot(S.x-478,(S.y-232)*1.2)<84;
let vind;

begynn({
id:'ulvulv-stillheten',tikk,start:[400,326],
bilder:{rom:'img/rom.webp',lys:'img/lys.webp',kjetting:'img/kjetting.webp',aapen:'img/aapen.webp',aapenLys:'img/aapen-lys.webp',globus:'img/globus.webp',sprekker:'img/sprekker.webp',sprekkerLys:'img/sprekker-lys.webp',sprekktid:'img/sprekktid.png',bjelke1:'img/bjelke1.webp',bjelke3:'img/bjelke3.webp',globusLys:'img/globus-lys.webp',mann:'img/mann.webp',kvinne:'img/kvinne.webp',mannMaske:'img/mann-maske.webp',kvinneMaske:'img/kvinne-maske.webp',maske:'img/maske.webp',maskeAapen:'img/maske-aapen.webp'},
grunn:()=>f('strom')?'lys':'rom',
figur:()=>har('gm')&&iSporene()?S.figur+'Maske':S.figur,
ting:{
  klut:{nr:0,navn:'Klut',om:'En tett bomullsklut. Støvete, men hel.'},
  maske:{nr:1,navn:'Gassmaske uten filter',om:'En gammel gassmaske. Gummien er hel, men der filteret skulle sittet, er det bare et gjenget hull.'},
  filter:{nr:2,navn:'Filter',om:'Et uåpnet filter med gjenger.'},
  gm:{nr:3,navn:'Gassmaske',om:'Gassmaske med friskt filter. Du tar den på når lufta krever det.'},
  brekkjern:{nr:4,navn:'Brekkjern',om:'Rustent, tungt og akkurat det du trengte.'},
  flaske:{nr:5,navn:'Tom flaske',om:'En tom plastflaske. De varer lenger enn oss.'},
  skitten:{nr:6,navn:'Skittent vann',om:'Brunt regnvann med noe som svømmer i det. Det må renses.'},
  ren:{nr:7,navn:'Rent vann',om:'Helt klart vann. Verdt mer enn gull nå.'},
  batteri:{nr:8,navn:'Bilbatteri',les:()=>si(f('fylt')?'Cellene er fylt med rent vann. Batteriet lever.':'Et bilbatteri. Cellene har tørket ut og må fylles med rent vann.')},
  kniv:{nr:9,navn:'Kniv',om:'En jaktkniv. Noen har holdt den skarp.'},
  kort:{nr:10,navn:'Morsekort',les:lesKort,bareLes:true},
  bok:{nr:11,navn:'Notatbok',les:lesBok,bareLes:true},
  sveiv:{nr:12,navn:'Sveiv',om:'En sveiv i støpejern med treskaft. Den trekker opp noe.'}},
musikkKlar:()=>(S.trukket||0)>=OMDREININGER,
par:['maske','filter'],
kombiner:{
  'maske+filter':()=>{mist('maske');mist('filter');finn('gm');si('Filteret skrus på plass. Nå kan du puste der sporene er.')},
  'skitten+batteri':()=>{Lyd.feil();si('Smusset ville ødelagt cellene. Vannet må være rent.')},
  'ren+batteri':()=>{mist('ren');sett('fylt');Lyd.funn();si('Du fyller cellene, én etter én. Det knitrer svakt. Batteriet lever.')},
  'skitten+klut':()=>si('Kluten alene tar bare det groveste. Det trengs et ordentlig filter.')},
gulv:[[[158,184],[178,172],[290,163],[362,158],[372,170],[404,216],[432,212],[488,284],[530,276],[542,262],[552,280],[580,306],[586,332],[606,338],[612,362],[536,368],[330,372],[312,392],[300,392],[296,350],[150,362],[128,330],[116,306],[128,262],[140,225]],
  [[95,378],[200,366],[288,358],[300,366],[330,372],[322,396],[302,398],[306,452],[60,466]]],
hindre:[[[362,344],[414,344],[412,362],[362,362]],[[172,202],[200,186],[245,181],[262,196],[270,220],[175,222]],[[178,262],[232,257],[238,302],[186,307]],[[135,262],[176,258],[180,290],[145,297]],[[290,183],[345,178],[357,206],[310,216],[292,201]],[[318,264],[352,260],[360,302],[336,304],[326,286]],[[357,248],[397,238],[422,286],[383,296]],
  [[148,174],[176,174],[176,189],[150,189]],[[442,312],[472,308],[474,331],[447,334]],[[511,290],[542,288],[542,302],[512,304]],[[430,350],[466,346],[468,367],[430,369]],[[470,326],[560,313],[592,346],[588,375],[480,375]],[[96,330],[138,325],[138,356],[104,362]],[[232,378],[268,376],[270,393],[234,395]],[[84,424],[126,424],[126,447],[92,452]],[[221,426],[284,420],[286,436],[238,458],[222,447]],[[196,368],[236,372],[236,388],[198,385]]],
// Møbler som dekker figuren når han står bak dem. p er et romslig område rundt møbelet; hva som er møbel og hva som er gulv inni det, avgjør
// bildet maske.webp. l er streken på gulvet mellom møbelets ytterpunkter: står han over den, er han bak.
foran:[{l:[[160,186],[174,186]],p:[[146,112],[177,112],[177,140],[168,150],[176,180],[169,184],[168,190],[152,190],[152,150],[146,140]]},
  {l:[[172,208],[272,214]],p:[[168,183],[189,181],[188,163],[238,158],[262,172],[276,205],[272,226],[246,230],[236,212],[222,214],[212,206],[200,206],[196,215],[194,224],[168,226]]},
  {l:[[286,196],[357,200]],p:[[282,158],[290,154],[332,151],[340,160],[349,166],[356,168],[362,175],[361,212],[348,218],[344,212],[318,206],[313,224],[304,222],[300,210],[284,202]]},
  {l:[[312,262],[354,272]],p:[[304,238],[316,231],[318,222],[328,206],[340,205],[354,218],[355,238],[350,240],[359,266],[331,271],[329,290],[318,290],[308,262]]},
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
lapper:[{flate:[165,60,305,172],bareBilde:true,fra:()=>f('planker')?'kjetting':'rom',naar:()=>!f('dor')&&(f('strom')?!f('planker'):f('planker'))},
  {flate:[165,60,318,236],fra:nyeLys,naar:()=>f('dor'),bareBilde:true},{flate:[297,98,359,166],fra:nyeLys,naar:()=>f('kasse'),bareBilde:true},{flate:[562,138,608,230],fra:nyeLys,naar:()=>f('portrett'),bareBilde:true},
  {flate:[590,262,700,382],fra:nyeLys,naar:()=>f('kommode'),bareBilde:true},{flate:[640,228,700,262],fra:nyeLys,naar:()=>f('kommode'),bareBilde:true},{flate:[575,240,660,340],fra:()=>f('strom')?'globusLys':'globus',naar:()=>f('globus'),bareBilde:true},{flate:[212,386,298,462],fra:nyeLys,naar:()=>f('kiste')}],
tegn(q){tegnSkade(q);const F='18,18,18';for(const[a,b,d,e]of[[0,0,30,0],[725,0,695,0],[0,0,0,12],[0,515,0,500]]){const g=q.createLinearGradient(a*2,b*2,d*2,e*2);g.addColorStop(0,`rgb(${F})`);g.addColorStop(1,`rgba(${F},0)`);q.fillStyle=g;q.fillRect(0,0,1450,1030)}},
over(c,t){const dt=Math.min(.05,(t-(tikk.s||t))/1000);tikk.s=t;tegnFall(c,dt);tegnStov(c,dt);t=rolig?0:t/1000;
  for(const p of STOV){if(p.spore){const u=(p.y+t*.03*p.v)%1,x=432+p.x*108+Math.sin(t*.5*p.v+p.f)*9,y=275-u*135;c.globalAlpha=Math.sin(u*3.14)*.85;c.fillStyle='#f3a24d';c.beginPath();c.arc(x,y,.7+p.s*1.1,0,7);c.fill()}
    else{const u=(p.x+t*.006*p.v)%1,x=70+u*570,y=110+p.y*310+Math.sin(t*.35*p.v+p.f)*10;c.globalAlpha=Math.sin(u*3.14)*(.25+.3*Math.sin(t*.6+p.f)**2);c.fillStyle='#e9e4d2';c.beginPath();c.arc(x,y,.5+p.s*.7,0,7);c.fill()}}
  c.globalAlpha=1},
objekter:[
{id:'knagger',navn:'Jakkene på knaggene',flate:[106,122,150,232],staa:[152,234],se:'side',trykk(){if(f('jakke'))return si('Stoffet smuldrer når du tar i det. Ingenting mer her.');sett('jakke');finn('maske');si('Under den innerste jakken henger en gassmaske. Filteret mangler.');visKombiner()}},
{id:'hylle',navn:'Hylla',flate:[72,190,118,300],staa:[126,308],se:'side',trykk(){if(f('hylle'))return si('Tomme flasker og døde insekter. Bare planta øverst har klart seg.');sett('hylle');finn('flaske');si('Alt som kunne drikkes, er drukket. Du tar med en tom plastflaske.')}},
{id:'knagg2',navn:'Tomme knagger',flate:[48,250,72,298],staa:[126,308],se:'side',trykk:()=>si('Tre knagger. Over dem er det risset inn tre navn: Tor, Iben og Ask.')},
{id:'dor',navn:'Ytterdøra',flate:[178,65,290,170],staa:[278,178],se:'opp',trykk(){if(!f('planker'))return si('Noen har spikret planker over døra, fra innsiden. Du får dem ikke løs med bare hendene.');gateLaas(['BFHKRSTV','AEILNORU','AEIOUYØÅ','DKLMNRST','AEKLNRST'],'FLOKK',seier)},
  bruk:{brekkjern(){if(f('planker'))return si('Kjettingen er for tykk for brekkjernet.');sett('planker');Lyd.brekk();si('Plankene gir etter, én for én. Bak dem holder en kjetting dørene sammen, med en lås med bokstaver.');brukt()},kniv:()=>si('Kniven biter ikke på dette.')}},
{id:'kasse',navn:'Flightcasen',flate:[298,120,357,163],staa:[368,180],se:'side',trykk(){if(f('kasse'))return lapp();gateKode('Flightcasen',['Hengelåsen har tre siffer. På lokket er det skrevet med tusj: «Dagene vi ventet. Samme rekkefølge som på bildet.»'],3,'974','Låsen rikker seg ikke.',()=>{sett('kasse');lapp();si('Lokket går opp. I skumgummien er det et rundt avtrykk etter et filter, men filteret er borte. Det ligger bare en lapp der.')})},
  bruk:{brekkjern:()=>si('Beslagene er av stål. Brekkjernet glipper.')}},
{id:'gang',navn:'Døra til gangen',flate:[364,70,382,158],staa:[380,186],se:'side',trykk:()=>si('Taket i gangen har rast. Ingen kommer ut den veien.')},
{id:'sikring',navn:'Sikringsskapet',flate:[374,100,391,146],staa:[392,206],se:'side',trykk(){if(f('strom'))return si('Batteriet summer. Det holder en stund.');if(!f('tilkoblet'))return si('Et sikringsskap med en hjemmelaget koblingstavle. To løse klemmer henger ut, merket pluss og minus.');tavle()},
  bruk:{batteri(){if(!f('fylt')){Lyd.feil();return si('Du holder klemmene mot polene. Ingenting. Cellene i batteriet er tørre.')}mist('batteri');sett('tilkoblet');Lyd.laas();tavle()}}},
{id:'wc',navn:'Døra til toalettet',flate:[386,98,408,210],staa:[400,222],se:'side',trykk(){if(f('rent'))return si('Vannfilteret står og drypper.');if(f('filter'))return har('skitten')?rens():si('Filteret er klart. Nå trenger det vann.');if(!f('klut'))return si('Inne på toalettet står et hjemmelaget vannfilter. Stein, grus, sand og kull ligger i hver sin boks, men kluten er borte.');vann()},
  bruk:{klut(){mist('klut');sett('klut');vann()},skitten(){f('filter')?rens():si('Filteret er tomt. Vannet ville rent rett gjennom.')},flaske:()=>si('Kranen hoster støv.')}},
{id:'maskin',navn:'Skrivemaskinen',flate:[186,208,216,252],staa:[248,294],se:'side',trykk:()=>arkMed('Arket i skrivemaskinen','Til den som finner dette.','Vi var tre som holdt ut her. Vi talte dagene på veggen og hengte et bilde foran, for ikke å se dem hele tiden.','Vi dro da vi hørte dem på radioen. Alt du trenger, er fortsatt her inne. Vi klarte det. Det gjør du også.')},
{id:'pult',navn:'Skrivebordet',flate:[180,226,250,304],staa:[248,294],se:'side',trykk:()=>si('Skuffene er tømt for lenge siden. I støvet er det spor etter små poter.')},
{id:'stol',navn:'Kontorstolen',flate:[130,228,178,296],staa:[158,308],se:'opp',trykk(){if(f('stol'))return si('Skinnet har sprukket. Noe har bodd i setet.');sett('stol');finn('sveiv');si('Skinnet har sprukket, og noe har bodd i setet. Inni reiret ligger en sveiv med treskaft.')}},
{id:'bord1',navn:'Bordet ved døra',flate:[168,162,272,226],staa:[280,226],se:'side',trykk:()=>si('Mose på bordplata, og ringer etter glass fra en annen tid.')},
{id:'bord2',navn:'Bordet ved flightcasen',flate:[284,150,360,216],staa:[300,228],se:'opp',trykk:()=>si('Fire stoler, pent satt inntil. Noen ryddet før de dro.')},
{id:'platespiller',navn:'Gramofonen',flate:[304,203,356,290],staa:[302,290],se:'side',trykk:()=>f('sveiv')?gramofon():si('En gammel gramofon og tre plater. Den trenger ikke strøm, men sveiven mangler.'),
  bruk:{sveiv(){mist('sveiv');sett('sveiv');Lyd.laas();gramofon()}}},
{id:'sofa',navn:'Sofaen',flate:[356,212,422,296],staa:[372,308],se:'opp',trykk(){if(f('sofa'))return si('Du sov her i natt. Det kjennes i ryggen.');sett('sofa');finn('klut');si('Mellom putene ligger en tett bomullsklut. Du tar den med.')}},
{id:'bar',navn:'Baren',flate:[431,145,527,280],staa:[456,256],se:'side',trykk(){if(!har('gm')){Lyd.host();return si('Lufta er full av sporer fra soppen. Det svir i lungene, og du må trekke deg unna.')}if(f('bar'))return si('Soppen har tatt resten. Du rører ingenting.');sett('bar');finn('brekkjern');si('Du puster rolig i masken. Bak disken, under soppen, ligger et brekkjern.')},bruk:{maske(){Lyd.host();si('Uten filter slipper masken alt rett inn.')},kniv:()=>si('Kutter du i soppen, kommer det bare flere sporer.')}},
{id:'ylva',navn:'Portrettet til venstre',flate:[536,122,564,176],staa:[540,268],se:'opp',trykk:()=>si('En ulv i dress. Fukten har gitt den grått i pelsen.')},
{id:'skjev',navn:'Det skjeve portrettet',flate:[564,146,602,224],staa:[552,282],se:'side',naar:()=>!f('portrett'),trykk(){sett('portrett');Lyd.laas();vegg()}},
{id:'vegg',navn:'Strekene på veggen',flate:[564,146,602,224],staa:[552,282],se:'side',naar:()=>f('portrett'),trykk:()=>vegg()},
{id:'grim',navn:'Portrettet til høyre',flate:[604,180,640,258],staa:[574,308],se:'side',trykk:()=>si('Den henger rett, tjue år senere. Blikket følger deg.')},
{id:'radio',navn:'Feltradioen',flate:[574,226,612,302],staa:[560,292],se:'side',trykk:trengerStrom(()=>gateRadio([{fr:92.3,tekst:'En rolig stemme: «Hold dere innendørs. Hjelpen er på vei. Hold dere innendørs.» Båndet begynner på nytt.',lyd:'lyd/r92.wav'},{fr:99.1,tekst:'En metallisk stemme teller: «Fire. Fire. Ni. Null. Fire. Fire.»',lyd:'lyd/r99.wav'},{fr:106.3,tekst:'Pip. Korte og lange. Det er noen der ute.',morse:'FLOKK'}],()=>{if(!f('radio'))sett('radio')})),
  bruk:{batteri:()=>si('Radioen er koblet til sikringsskapet. Det er der batteriet må inn.')}},
{id:'botte',navn:'Bøtta',flate:[552,230,580,276],staa:[546,276],se:'side',trykk:()=>si('Full av regnvann. Det er brunt og lukter jord.'),bruk:{flaske(){mist('flaske');finn('skitten');Lyd.vann();si('Du fyller flaska. Vannet er brunt. Slik det er nå, kan det ikke brukes til noe.')}}},
{id:'globus',navn:'Globusen',flate:[586,256,632,332],staa:[582,324],se:'side',trykk(){if(f('globus'))return si('Globusen står åpen. Den er tom nå.');gateKlode(STEDER,()=>{lukk();sett('globus');finn('filter');si('Globusen spretter opp. Inni ligger et filter, fortsatt forseglet.');visKombiner()})}},
{id:'kommode',navn:'Kommoden',flate:[612,294,668,364],staa:[602,350],se:'side',trykk:()=>si(f('kommode')?'Tomme skuffer.':'Tykke røtter har vokst rundt hele kommoden. Skuffene sitter fast.'),bruk:{kniv(){mist('kniv');sett('kommode');Lyd.brekk();finn('bok');finn('kort');si('Røttene gir etter, og knivbladet ryker i den siste. I øverste skuff ligger en notatbok og et kort med prikker og streker.')},brekkjern:()=>si('Røttene er seige. De må kuttes, ikke brytes.')}},
{id:'langbord',navn:'Langbordet',flate:[462,297,564,346],staa:[492,306],se:'ned',trykk:()=>gateFoto(f('foto'),()=>sett('foto'))},
{id:'amp',navn:'Forsterkeren',flate:[98,298,138,360],staa:[154,350],se:'side',trykk:()=>si(f('strom')?'Den brummer lavt. Tjue år, og den virker fortsatt.':'Eføyen har vokst inn i høyttaleren.')},
{id:'gitar',navn:'Gitaren',flate:[76,366,126,452],staa:[140,440],se:'side',trykk(){[82.4,110,146.8,185,233,311].forEach((x,i)=>setTimeout(()=>Lyd.streng(x),i*90));si('Sur som eddik. Men det er første gang på lenge at noen har spilt her.')}},
{id:'pedaler',navn:'Pedalene',flate:[196,366,236,390],staa:[214,398],se:'opp',trykk:()=>si('Tre effektpedaler, dekket av støv.')},
{id:'mikrofon',navn:'Mikrofonstativet',flate:[226,312,270,395],staa:[278,396],se:'side',trykk:()=>si('«Hallo?» Stemmen din er det eneste som svarer.')},
{id:'kiste',navn:'Kista',flate:[220,398,286,458],staa:[208,434],se:'side',trykk:()=>si(f('kiste')?'Kista er tom.':'Lokket er spikret igjen. Her trengs det makt.'),bruk:{brekkjern(){if(f('kiste'))return si('Kista er tom.');sett('kiste');Lyd.brekk();finn('kniv');finn('batteri');si('Lokket sprekker opp. Nederst ligger en kniv og et bilbatteri.');brukt()}}},
{id:'skaar',navn:'Glasskårene på gulvet',flate:[358,336,418,360],staa:[388,334],se:'ned',trykk:()=>gateRute(f('rute'),()=>sett('rute'))},
{id:'glass',navn:'Skyvedøra i glass',flate:[333,361,536,425],staa:[424,352],se:'ned',trykk:()=>si('Det var her du krøp inn. I natt raste muren utenfor og knuste den ene ruta. Skårene ligger på gulvet, og åpningen er sperret av stein.')}],
aapning(igjen){delete S.f.tapt;if(!igjen){nullstill();bygg()}if(igjen){blaas();return si('Velkommen tilbake. Du er fortsatt innestengt.')}si('');const a=()=>{tell('start');lukk();blaas();si('Lufta er tørr og full av støv. Lengst inne ved baren svever det noe oransje.')};
  $('#ark').className='frihet';
  $('#ark').replaceChildren(el('div',{class:'frihetsbrev start'},el('img',{class:'merkelogo',src:'img/ulvulv.webp',alt:'UlvUlv'}),el('h1',{},'Etter stillheten'),
    el('p',{},'Det er tjue år siden verden ble stille. Du krøp inn på UlvUlv for å sove, og i natt raste muren bak deg. Nå er du innestengt, og resten av huset holder ikke evig.'),
    el('p',{},'Trykk på gulvet for å gå, og på ting for å undersøke dem. Du har seks gullmynter, og hver av dem kan byttes i et hint.'),
    el('p',{class:'hvem',id:'hvem'},'Hvem vil du være?'),figurvalg()),kn('Se deg rundt',a,'hoved'));$('#ark').scrollTop=0;$('#slor').hidden=false},
hint(){const n=HINT.find(h=>!h[0]());if(!n)return;const vis=()=>{const k=mynter(),mer=S.hint<n.length-1;ark('Hint',myntrad(),...n.slice(1,1+S.hint).map(t=>el('p',{},t)),
  ...(!mer?[]:k?[el('p',{},k===1?'Du har én mynt igjen. Et hint koster én.':`Du har ${k} mynter igjen. Et hint koster én.`),el('div',{class:'rad'},kn(S.hint===0?'Gi meg et hint':S.hint===n.length-2?'Vis løsningen':'Et hint til',()=>{if(!mynter())return;S.hint++;S.brukt++;lagre();Lyd.mynt();tegnMynter();vis()},'hoved'))]
    :[el('p',{},'Alle myntene er brukt. Herfra må du klare deg selv.')]))};vis()}
});
// Første gang to ting hører sammen, viser spillet selv at ting kan kombineres. Koster ingen mynt
function visKombiner(){if(!BANE.par.every(har))return;ark('Ting kan kombineres',el('div',{class:'kombi','aria-hidden':'true'},bilde('maske'),el('b',{},'+'),bilde('filter')),el('p',{},'Noen av tingene du finner, kan brukes sammen. Trykk på den ene i sekken, og så på den andre.'),el('p',{},'Prøv med gassmasken og filteret.'))}
function lapp(){ark('Lappen i flightcasen',papir(el('p',{},'Ask og Iben,'),el('p',{},'filteret er for verdifullt til å ligge her. Jeg har gjemt det inne i verden, der ingen andre finner på å lete.'),el('p',{},'Hvor dere skal trykke, har jeg malt på glassdøra, så alle som bor her, ser det hver dag. Ta stedene i riktig rekkefølge.'),el('p',{},'Tor')))}
function brukt(){if(f('planker')&&f('kiste'))mist('brekkjern')}
function vegg(){ark('Bak portrettet',naer('vegg',streker(RADER)),el('p',{},'Tre navn, og en strek for hver dag de ventet.'))}
function vann(){gateVann(['stein','grus','sand','kull','klut'],()=>{lukk();sett('filter');if(har('skitten'))rens();else si('Filteret er klart. Nå trenger det bare vann.')})}
function rens(){mist('skitten');sett('rent');finn('ren');Lyd.vann();si('Det brune vannet renner sakte gjennom lagene. Det som drypper ut av kranen, er helt klart.')}
function tavle(){gateTavle(()=>{if(f('strom'))return;lukk();sett('strom');Lyd.laas();si('Et klikk, og så lys. Lenka over portrettene tennes, og det knitrer i feltradioen.')})}
// Vinden ute, lavt. Nettleseren slipper først lyd til etter et trykk
function blaas(){const a=()=>{if(vind||S.stille)return;vind=Sus(true);let n=0;const gang=()=>{vind?.styrke(S.stille||document.hidden||(S.plate&&BANE.musikkKlar())?0:.018+.01*Math.sin(n++*.9))};gang();setInterval(gang,1500)};a();addEventListener('pointerup',a)}
function seier(){lukk();laast=true;sett('dor');Lyd.seier();tell('ferdig',{tid:Math.round(S.press||S.tid),hint:S.brukt});si('Døra går opp, og lyset strømmer inn. Ute på veien står en ulv og ser på deg. Så snur den, som om den vil vise vei.');setTimeout(()=>gaa(236,176,()=>{retning='opp';setTimeout(()=>$('#svart').classList.add('paa'),1500);setTimeout(()=>{S.f.ute=1;lagre();const q=S.press||S.tid,m=Math.floor(q/60),s=Math.floor(q%60);
  $('#ark').className='frihet';
  $('#ark').replaceChildren(el('div',{class:'frihetsbrev'},el('img',{class:'merkelogo',src:'img/ulvulv.webp',alt:'UlvUlv'}),el('h1',{},'Du kom deg ut'),
    el('p',{},'Disse har kommet seg ut herfra:'),el('p',{class:'navn'},'Tor, Iben, Ask og du'),
    el('p',{},'Lufta er ren. Et sted der ute sender noen fortsatt det samme ordet. Ingen klarer seg alene etter stillheten, så gå og finn flokken din.'),
    el('dl',{},el('div',{},el('dt',{},'Tid'),el('dd',{},`${m}:${String(s).padStart(2,'0')}`)),el('div',{},el('dt',{},'Hint brukt'),el('dd',{},String(S.brukt))))),
    kn('Spill på nytt',()=>{$('#slor').hidden=true;$('#ark').className='';omstart()},'hoved'));$('#ark').scrollTop=0;$('#slor').hidden=false;$('#svart').classList.remove('paa')},2700)}),1400)}
// Første punkt som ikke er gjort, gir hintet. Siste tekst er løsningen.
const HINT=[
[()=>f('jakke'),'Lufta ved baren kan ikke pustes i. Hva henger igjen på knaggene?','Undersøk jakkene på knaggene til venstre for ytterdøra.'],
[()=>f('foto')||f('kasse'),'Noen har revet i stykker et bilde og lagt det igjen på et bord.','Sett sammen bitene på langbordet nederst til høyre. Begynn med påskriften øverst og nederst.'],
[()=>f('portrett')||f('kasse'),'Ett av portrettene henger skjevt.','Trykk på det midterste portrettet. Strekene er bak det.'],
[()=>f('kasse'),'Flightcasen vil ha dagene, i samme rekkefølge som navnene på bildet.','Tell strekene for hvert navn. Påskriften sier Tor, Ask og Iben.','Tor 9, Ask 7, Iben 4. Koden er 974.'],
[()=>f('rute')||f('globus'),'Lappen i flightcasen sier at stedene er malt på glassdøra. Men den knuste i natt.','Sett sammen glasskårene på gulvet ved skyvedøra. Dra dem på plass, og trykk på et skår for å vri det. Begynn med hjørnene.'],
[()=>f('globus'),'Hvilken ting i rommet er en hel verden?','Drei globusen til siktet står over krysset på den første kysten, og trykk ned knappen. Ta så de to andre, i den rekkefølgen tallene viser.','1 er New Zealand, mellom de to øyene. 2 er midt på Madagaskar. 3 er sørspissen av Florida.'],
[()=>har('gm')||f('bar'),'To av tingene i sekken hører sammen.','Trykk på gassmasken og så på filteret.'],
[()=>f('bar'),'Nå kan du gå dit sporene er.','Undersøk baren.'],
[()=>f('kiste'),'Brekkjernet åpner det som er spikret igjen. Det er mer enn døra.','Bruk brekkjernet på kista på scenen.'],
[()=>f('kommode'),'Kniven kutter det som har grodd fast.','Bruk kniven på røttene rundt den røde kommoden.'],
[()=>f('hylle'),'Batteriet trenger vann, og vann må bæres i noe.','Ta den tomme flaska på hylla til venstre.'],
[()=>har('skitten')||f('rent'),'Det har regnet inn i tjue år. Hvor har vannet samlet seg?','Bruk flaska på bøtta under portrettene.'],
[()=>f('sofa'),'Vannfilteret bak toalettdøra mangler en klut. Let der noen har sovet.','Undersøk sofaen.'],
[()=>f('filter'),'Notatboka forteller hvordan lagene skal ligge. Begynn med steinen og kullet.','Steinen ligger øverst, og det er to lag mellom den og kullet.','Legg i kluten først, så kull, sand, grus og til slutt stein. Filteret står bak toalettdøra.'],
[()=>f('rent'),'Filteret er klart for det skitne vannet.','Bruk flaska med skittent vann på toalettdøra.'],
[()=>f('fylt'),'Cellene i batteriet er tørre.','Trykk på det rene vannet og så på batteriet.'],
[()=>f('tilkoblet'),'Batteriet skal inn der strømmen fordeles.','Bruk batteriet på sikringsskapet mellom de to smale dørene.'],
[()=>f('strom'),'Begynn nederst til venstre, der strømmen kommer inn, og følg den bit for bit.','Den nederste raden går rett bortover til den nederste pæra. Fra den går det to greiner opp: én helt til venstre og én i tredje kolonne.'],
[()=>f('radio'),'Notatboka sier hvor på skalaen det er noen som lever.','Let over 104 og følg signalet. Det er sterkest på 106,3.'],
[()=>f('planker'),'Døra er fortsatt spikret igjen.','Bruk brekkjernet på ytterdøra.'],
[()=>f('dor'),'Pipene er bokstaver. Kortet fra kommoden viser hvilke.','Første bokstav er F, den andre er L.','Ordet er FLOKK. Still det inn på hengelåsen på ytterdøra.']];
