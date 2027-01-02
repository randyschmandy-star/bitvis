/* Stormflo. Samme rom på UlvUlv, natta havet kom.
LØSNING (RØPER ALT)
 1 Regnfrakken: loggboka. Arket i skrivemaskinen: ni flagg ganger tre ulver i ramme = kanal 27.
 2 Hakkene i planken ved ytterdøra, laveste først: 1994, 2005, 1971, 1987. Verktøykassa på hylla: 4517. Gir skrujern og flaggbok.
 3 Flagglenka: flaggene med rødt i er E, B, B, E. Flightcasen: EBBE. Gir presenning og ventilratt.
 4 Skrujern på forsterkeren: magnet. Gitaren: streng. Sammen: en magnet på line. Sluket i gulvet: nøkkelen.
 5 Nøkkelen på skrivebordet: tidevannstabell og ballpumpe. Sofaen ved langbordet: flat ball.
 6 Ballen i sluket, så ballpumpa: første lekkasje tett.
 7 Rattet på toalettdøra, alle fire ventiler opp: andre lekkasje tett.
 8 Radioen, kanal 27: 963 hPa, sørvest, høyvann 03.40. Tabellen: 96. 96 + (1013 - 963) + 20 = 166. Kista: 166. Gir sandsekker og slange.
 9 Presenning på glassdørene, så sekkene. Annethvert lag: lang lang kort, kort lang lang. Tredje lekkasje tett.
10 Baren: pumpe. Skrujern på mikrofonstativet: stang. Slange og stang på pumpa. Pumpa på toalettet, tolv rolige tak. Døra går opp. */
const FLAGGENE='SEIBNBLEK',KANAL=27,MERKER=[['1971',.56],['1994',.2],['1987',.78],['2005',.38]],SCENE=[[81,368],[296,352],[314,457],[40,477]];
// Hastverket: vannet stiger fra 20 til 72 cm på STIGETID sekunder med tre lekkasjer, saktere når noen er tettet. På toppen blir det stående. Ingenting tar slutt av seg selv (Runar 02.01.2027)
const STIGETID=20*60,VARSEL=[[.5,'Vannet når deg til lårene, og det stiger fortsatt.'],[.75,'Det knaker i glassdørene. Sjøen presser på.'],[.9,'Det går en sprekk over glasset.']];
const stiger=()=>f('igang')&&!f('pumpet')&&aapne()>0&&S.niva<1;
let sistMelding='',meldingTid=0;
const CM=()=>S.tak?Math.round(S.fra*(1-S.tak/TAK)):Math.round(20+(S.niva||0)*52),f1=n=>f(n)?1:0;
const aapne=()=>3-f1('sluk')-f1('ventil')-f1('mur');
const PLATER=[["Man the Pumps", "Salty Sivert & The Sandbags"], ["Low Pressure, High Water", "The Falling Barometer"], ["Coastal Flute", "Vinnie Vindheim & The Onshore Gale"]];
const arkMed=(t,...x)=>ark(t,papir(...x.map(y=>el('p',{},y))));
function lesBok(){const p=t=>el('p',{},t),ol=(...x)=>el('ol',{style:'margin:0 0 14px;padding-left:1.4em'},...x.map(t=>el('li',{},t)));ark('Loggboka',papir(
  p('Sjøen kommer tre veier: mot glassdørene, opp gjennom sluket i gulvet og baklengs i røret bak toalettet. Pumpa er bortkastet så lenge én av dem står åpen.'),
  p('Slik regner jeg ut hvor høyt havet kommer:'),
  ol('Finn høyvannet for natta i tidevannstabellen.','Hør lufttrykket på radioen. Det normale er 1013 hektopascal. Lavt trykk slipper havet opp: én centimeter for hver hektopascal under 1013. Legg det til.','Vind fra sørvest presser sjøen inn: legg til 20. Vind fra nordøst holder den ute: trekk fra 10.'),
  p('Flommen i 1987: Tabellen sa 90. Trykket var 983, altså 30 under, så jeg la til 30. Vinden sto fra sørvest, så jeg la til 20. Havet kom til 140, på centimeteren.'),
  p('Mot glasset: noe tett først, så sekker. Mureren sa det best: aldri fuge over fuge.'),
  p('Nøkkelen til skrivebordet falt i sluket i dag. Messingen biter ikke på noe, men den henger på en jernring.')))}
function lesTabell(){const R=[['10. jan.','02.05','88','14.30','81'],['11. jan.','02.52','93','15.18','85'],['12. jan.','03.40','96','16.05','87'],['13. jan.','04.27','94','16.53','84'],['14. jan.','05.16','89','17.44','78']];
  ark('Tidevannstabellen',papir(el('p',{},'Høyvann: klokkeslett og høyde i centimeter'),el('table',{},...R.map(([d,...x])=>el('tr',{},el('td',{},d),...x.map((v,i)=>el('td',i%2?{style:'font-weight:700;padding-right:16px'}:{},v)))))))}
function lesFlagg(){ark('Flaggboka',papir(el('div',{class:'flaggbok'},...Object.keys(FLAGG).map(b=>el('div',{html:ettFlagg(b)+`<span>${b}</span>`})))))}
const rolig=matchMedia('(prefers-reduced-motion:reduce)').matches,tilf=(i,n)=>{const x=Math.sin(i*127.1+n*311.7)*43758.5453;return x-Math.floor(x)};
let glimt=[],vind,malt=-1;

begynn({
id:'ulvulv-stormflo',start:[400,325],
bilder:{rom:'img/rom.webp',mork:'img/mork.webp',dyp:'img/dyp.webp',torr:'img/torr.webp',aapen:'img/aapen.webp',aapenLys:'img/aapen-lys.webp',lukket:'img/dor-lukket.webp',sekker:'img/sekker.webp',mann:'img/mann.webp',kvinne:'img/kvinne.webp',maske:'img/maske.webp',maskeAapen:'img/maske-aapen.webp'},
grunn:()=>f('pumpet')?'torr':f('morkt')?'mork':'rom',
blanding:()=>f('pumpet')||!f('morkt')?null:['dyp',Math.min(1,Math.max(0,(S.niva-.2)/.6))],
dybde:(x,y)=>f('pumpet')||inni(SCENE,x,y)?0:CM()/172,
tempo:()=>BANE.dybde(S.x,S.y)?1-.35*S.niva:1,
skritt(){if(BANE.dybde(S.x,S.y))Lyd.oppi('plask')},
// Vannet stiger også mens en gåte er åpen, men ikke på startark, sluttark og i menyen
tikk(dt){if(!f('igang')||f('ute')||laast||/frihet|pause/.test($('#ark').className))return;
  const foer=S.klokke??S.tid;S.klokke=foer+dt;if((foer/10|0)!==(S.klokke/10|0))lagre();if(f('pumpet'))return;
  if(stiger()){S.niva=Math.min(1,S.niva+dt*aapne()/3/STIGETID);S.topp=Math.max(S.topp||0,CM())}
  if(!f('morkt')&&!apent()&&(S.niva>.3||aapne()<3))strombrudd();
  const n=S.niva===1?41:Math.round(S.niva*40);if(n!==malt){malt=n;if(f('morkt'))bygg();maaler();lagre()}
  const m=$('#melding').textContent;if(m!==sistMelding){sistMelding=m;meldingTid=S.klokke}
  if(aapne()){const k=VARSEL.filter(v=>S.niva>=v[0]).length;if(k>(S.varsel||0)&&!apent()&&!sti.length&&S.klokke-meldingTid>5){S.varsel=k;si(VARSEL[k-1][1]);lagre()}}},
ting:{
  tabell:{nr:0,navn:'Tidevannstabell',les:lesTabell,bareLes:true},bok:{nr:1,navn:'Loggbok',les:lesBok,bareLes:true},flaggbok:{nr:2,navn:'Flaggbok',les:lesFlagg,bareLes:true},
  skrujern:{nr:3,navn:'Skrujern',om:'Et flatt skrujern med treskaft.'},ratt:{nr:4,navn:'Ventilratt',om:'Et rødt ratt i støpejern, med firkantet hull i midten.'},streng:{nr:5,navn:'Gitarstreng',om:'En lang, tynn ståltråd med en liten kule i enden.'},
  magnet:{nr:6,navn:'Magnet',om:'Ringmagneten fra høyttaleren. Den vil ikke slippe skrujernet.'},fisk:{nr:7,navn:'Magnet på line',om:'Magneten henger i strengen. Den når langt ned.'},nokkel:{nr:8,navn:'Nøkkel',om:'En liten messingnøkkel på en jernring.'},
  ball:{nr:9,navn:'Flat ball',om:'En lærball uten luft. Myk nok til å presses inn nesten hvor som helst.'},ballpumpe:{nr:10,navn:'Ballpumpe',om:'En håndpumpe med nål.'},presenning:{nr:11,navn:'Presenning',om:'En blå presenning, stor nok til begge glassdørene.'},
  pumpe:{nr:12,navn:'Lensepumpe',les:()=>si(f('pslange')?'Slangen sitter. Spaken mangler fortsatt.':f('pstang')?'Spaken sitter. Det mangler noe som kan føre vannet ut.':'En lensepumpe i støpejern. Både spaken og slangen mangler.')},
  slange:{nr:13,navn:'Slange',om:'Flere meter armert slange.'},stang:{nr:14,navn:'Stang',om:'Røret fra mikrofonstativet. Solid, og lagt godt i hånda.'},klar:{nr:15,navn:'Ferdig pumpe',om:'Pumpa er komplett. Den må stå et sted der slangen når ut.'},sekker:{nr:16,navn:'Sandsekker',om:'Tolv sandsekker, åtte lange og fire korte.'}},
par:['magnet','streng'],
kombiner:{
  'magnet+streng':()=>{mist('magnet');mist('streng');finn('fisk');si('Du knyter strengen rundt magneten.')},
  'ball+ballpumpe':()=>si('Blåser du den opp nå, får du den ikke inn noe sted. Den må på plass først.'),
  'pumpe+slange':()=>{mist('slange');sett('pslange');Lyd.laas();si('Slangen skrus på stussen.');pumpeKlar()},
  'pumpe+stang':()=>{mist('stang');sett('pstang');Lyd.laas();si('Stanga passer i festet, og du har en spak.');pumpeKlar()},
  'presenning+sekker':()=>si('De hører sammen, men det er glassdørene som trenger dem.')},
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
lapper:[{flate:[165,60,305,172],bareBilde:true,fra:()=>'lukket',naar:()=>f('pumpet')&&!f('dor')},
  {flate:[297,98,359,166],bareBilde:true,fra:()=>f('morkt')?'aapen':'aapenLys',naar:()=>f('kasse')&&!f('pumpet')},{flate:[212,386,298,462],fra:()=>f('morkt')?'aapen':'aapenLys',naar:()=>f('kiste')&&!f('pumpet')},{flate:[212,386,298,462],fra:()=>'torr',naar:()=>f('kiste')&&f('pumpet')}],
tegn(q){if(f('pumpet'))return;
  if(f('mur'))q.drawImage(IM.sekker,620,690);else if(f('presenning')){q.save();q.fillStyle='rgba(34,84,140,.86)';q.strokeStyle='#14202c';q.lineWidth=3;q.beginPath();q.moveTo(662,748);q.quadraticCurveTo(860,742,1068,716);q.lineTo(1066,808);q.quadraticCurveTo(860,838,664,842);q.closePath();q.fill();q.stroke();q.lineWidth=2;
    for(let i=1;i<9;i++){q.strokeStyle=i%2?'rgba(10,30,60,.5)':'rgba(190,215,240,.3)';q.beginPath();q.moveTo(662+i*45,747-i*3.4);q.quadraticCurveTo(668+i*45+(i*37%17)-8,790-i*3,662+i*45,842-i*3.6);q.stroke()}q.restore()}
  if(f('sluk')){q.fillStyle='#6b3a22';q.strokeStyle='#21130c';q.lineWidth=3;q.beginPath();q.ellipse(800,690,20,13,0,0,7);q.fill();q.stroke();q.lineWidth=2;q.beginPath();q.moveTo(790,688);q.lineTo(810,686);q.stroke()}},
// Glimt på vannflata, og tydelige tegn der det fortsatt lekker
under(c,t){if(f('pumpet'))return;t=rolig?0:t/1000;if(!glimt.length)for(let i=0;glimt.length<46&&i<900;i++){const x=100+tilf(i,1)*520,y=165+tilf(i,2)*225,[a,b]=rute(x,y);if(fritt[b*NX+a]&&fritt[b*NX+a+2]&&!inni(SCENE,x,y+5))glimt.push([x,y,tilf(i,3)])}
  c.save();c.lineCap='round';c.strokeStyle=f('morkt')?'#d5ebe8':'#fff3d2';
  for(const[x,y,r]of glimt){const a=Math.sin(t*(.5+r*.5)+r*40);if(a<0)continue;const w=5+r*8,d=Math.sin(t*.4+r*9)*4;c.globalAlpha=a*.42;c.lineWidth=.9;c.beginPath();c.moveTo(x-w+d,y);c.quadraticCurveTo(x+d,y-2.2,x+w+d,y+.4);c.stroke()}
  const ring=(x,y,n,R)=>{for(let i=0;i<n;i++){const u=(t*.45+i/n)%1;c.globalAlpha=(1-u)*.8;c.lineWidth=1.1;c.beginPath();c.ellipse(x,y,2+u*R,1+u*R*.4,0,0,7);c.stroke()}};
  if(!f('sluk'))ring(400,345,3,19);if(!f('ventil'))ring(404,214,2,13);c.restore()},
over(c,t){t=rolig?.3:t/1000;c.save();c.fillStyle='#e8f3f2';const n=f('mur')?10:f('presenning')?18:34;
  for(let i=0;i<n;i++){const u=(t*(.5+tilf(i,4)*.5)+tilf(i,5))%1,x=332+tilf(i,6)*202+(tilf(i,7)-.5)*14*u,bunn=428-(x-332)*.085,h=(f('mur')?16:30)+tilf(i,8)*22;c.globalAlpha=(1-u)*.85;c.beginPath();c.arc(x,bunn-4*u*(1-u)*h,.5+tilf(i,9)*1.2,0,7);c.fill()}
  // Vann som presser seg inn under glasset
  if(!f('mur')){c.strokeStyle='#e4f2f0';c.lineWidth=1.2;for(let i=0;i<(f('presenning')?3:7);i++){const x=348+i*(f('presenning')?70:28),y=372-(x-332)*.06,u=(t*.7+i*.37)%1;c.globalAlpha=(1-u)*.7;c.beginPath();c.ellipse(x,y-u*10,4+u*10,1.2+u*3,0,3.2,6.2);c.stroke()}}
  c.restore()},
objekter:[
{id:'knagger',navn:'Regnfrakken på knaggen',flate:[106,122,150,232],staa:[152,234],se:'side',trykk(){if(f('frakk'))return si('Lommene er tomme nå. Frakken er noen numre for stor for deg.');sett('frakk');finn('bok');si('I innerlommen på den gule frakken ligger ei loggbok, pakket i plast.')}},
{id:'hylle',navn:'Hylla',flate:[72,190,118,272],staa:[126,308],se:'side',trykk:()=>si('Flasker, kabler og en potteplante. Nederst står ei rød verktøykasse.')},
{id:'verktoy',navn:'Verktøykassa',flate:[78,272,118,308],staa:[126,312],se:'side',trykk(){if(f('verktoy'))return si('Bare rust og løse skruer igjen.');gateKode('Verktøykassa',['På messingplata foran er det risset inn: «Flomårene ved ytterdøra. Siste siffer i hvert år, laveste vann først.»'],4,'4517','Låsen sitter.',()=>{lukk();sett('verktoy');finn('skrujern');finn('flaggbok');si('Lokket spretter opp. Et skrujern, og ei bok om signalflagg.')},[],'verktoy')}},
{id:'knagg2',navn:'Tomme knagger',flate:[48,236,72,298],staa:[126,308],se:'side',trykk:()=>si('Tre tomme knagger.')},
{id:'dor',navn:'Ytterdøra',flate:[178,65,280,170],staa:[278,178],se:'opp',trykk(){if(f('pumpet'))return seier();si('Døra går innover, og vannet holder den igjen. Du rikker den ikke så lenge rommet er fullt.')}},
{id:'karm',navn:'Flommerkene ved ytterdøra',flate:[281,60,314,122],staa:[284,178],se:'opp',trykk:()=>gateKarm(MERKER,S.niva)},
{id:'kasse',navn:'Flightcasen',flate:[300,120,357,163],staa:[368,180],se:'side',trykk(){if(f('kasse'))return si('Flightcasen er tom.');gateLaas(['ABEFKRST','ABDEILNO','ABEGKNRS','AEIKLNST'],'EBBE',()=>{lukk();sett('kasse');finn('presenning');finn('ratt');si('I skumgummien ligger en sammenbrettet presenning og et rødt ventilratt.')})}},
{id:'gang',navn:'Døra til gangen',flate:[364,70,382,158],staa:[380,186],se:'side',trykk:()=>si('Gangen er full av vann, og døra er presset fast i karmen.')},
{id:'sikring',navn:'Sikringsskapet',flate:[374,100,391,146],staa:[392,206],se:'side',trykk:()=>si(f('morkt')?'Hovedsikringen har gått. Like greit, når man står i vann.':'Alt er i orden her, enn så lenge.')},
{id:'wc',navn:'Døra til toalettet',flate:[386,98,408,210],staa:[400,222],se:'side',trykk(){if(f('pumpet'))return si('Pumpa har gjort jobben sin.');if(!f('ventil'))return f('ratt')?ventiler():si('Det klukker baklengs i røret bak toalettet, og vannet velter inn. Fire ventiler sitter på rekke, men den ene mangler ratt.');if(f('pumpe'))return pump();si('Ventilene er stengt. Høyt på veggen er et lite vindu på gløtt, akkurat stort nok til en slange.')},
  bruk:{ratt(){mist('ratt');sett('ratt');Lyd.laas();ventiler()},klar(){if(!f('ventil'))return si('Først må røret bak toalettet stenges. Her velter det inn.');mist('klar');sett('pumpe');Lyd.laas();pump()},pumpe:()=>si('Pumpa er ikke komplett ennå.')}},
{id:'maskin',navn:'Skrivemaskinen',flate:[186,208,216,252],staa:[248,294],se:'side',trykk:()=>arkMed('Arket i skrivemaskinen','Til den som har vakt etter meg','Jeg hører værmeldingen for kysten hver kveld. Kanalen klarer jeg aldri å huske, så jeg har hengt den på veggen: flagg ganger ulver.','Bare ulvene i ramme teller. De på døra får være i fred.')},
{id:'pult',navn:'Skrivebordet',flate:[180,226,250,304],staa:[248,294],se:'side',trykk:()=>si(f('skuff')?'Skuffen er tom.':'Den øverste skuffen er låst. Nøkkelhullet er lite, med messing rundt.'),
  bruk:{nokkel(){mist('nokkel');sett('skuff');Lyd.laas();finn('tabell');finn('ballpumpe');si('Skuffen går opp. En tidevannstabell og en ballpumpe.')},skrujern:()=>si('Låsen er solid. Du bøyer bare skrujernet.')}},
{id:'stol',navn:'Kontorstolen',flate:[130,228,178,296],staa:[158,308],se:'opp',trykk:()=>si('Den har begynt å flyte litt.')},
{id:'bord1',navn:'Bordet ved døra',flate:[168,162,272,226],staa:[280,226],se:'side',trykk:()=>si('Bordplata er tørr. Foreløpig.')},
{id:'bord2',navn:'Bordet ved flightcasen',flate:[284,150,360,216],staa:[300,228],se:'opp',trykk:()=>si('Fire stoler, og vann opp langs beina på alle sammen.')},
{id:'platespiller',navn:'Platespilleren',flate:[304,203,356,290],staa:[302,290],se:'side',trykk:()=>platespiller()},
{id:'sofa',navn:'Sofaen',flate:[356,212,422,296],staa:[372,308],se:'opp',trykk:()=>si('Ulven på puta ser misfornøyd ut. Den er våt på haken.')},
{id:'bar',navn:'Baren',flate:[431,145,527,280],staa:[456,256],se:'side',trykk(){if(f('bar'))return si('Glassene klirrer hver gang en bølge treffer bygget.');sett('bar');finn('pumpe');si('Innerst under vasken står ei gammel lensepumpe. Både spaken og slangen mangler.')}},
{id:'flagg',navn:'Flagglenka',flate:[562,100,642,180],staa:[542,268],se:'side',trykk:()=>gateLenke(FLAGGENE)},
{id:'ylva',navn:'Portrettet til venstre',flate:[536,122,562,176],staa:[540,268],se:'opp',trykk:()=>si('En ulv i dress. Den har sett høyere vann enn dette.')},
{id:'skjev',navn:'Portrettet i midten',flate:[566,150,602,224],staa:[552,282],se:'side',trykk:()=>si('En ulv i dress, med et blikk som en gammel skipper.')},
{id:'grim',navn:'Portrettet til høyre',flate:[604,182,640,258],staa:[574,308],se:'side',trykk:()=>si('En ulv i dress. På rammen står det: «Ro i båten».')},
{id:'botte',navn:'Bøtta',flate:[552,230,580,276],staa:[546,276],se:'side',trykk(){Lyd.vann();si('Du øser ut ti bøtter, og det renner inn elleve. Lekkasjene må tettes først.')}},
{id:'plante',navn:'Sidebordet',flate:[566,232,612,290],staa:[560,292],se:'side',trykk:()=>si('Ei plante som aldri har fått så mye vann.')},
{id:'globus',navn:'Globusen',flate:[586,270,627,332],staa:[582,324],se:'side',trykk:()=>si('Sju tideler hav. I natt kjennes det som mer.')},
{id:'radio',navn:'Radioen',flate:[640,290,686,324],staa:[602,350],se:'side',trykk:()=>gateKanal({16:'«Kystradioen, kanal seksten. Denne kanalen er for nød og anrop. Hold den fri.»',9:'To fiskere krangler om hvem som glemte å fortøye.',[KANAL]:'«Varsel for kysten, natt til 12. januar. Storm fra sørvest. Lufttrykket er 963 hektopascal. Høyvann klokka 03.40. Hold dere unna sjøen.»',71:'«Losen her. Ingen båter går ut i natt.»'},()=>{if(!f('radio'))sett('radio')})},
{id:'kommode',navn:'Kommoden',flate:[612,300,668,364],staa:[602,350],se:'side',trykk:()=>si('Duker og servietter. De øverste er tørre.')},
{id:'langbord',navn:'Langbordet',flate:[462,297,564,338],staa:[492,306],se:'ned',trykk:()=>si('Et stearinlys og en kopp kald kaffe.')},
{id:'sofa2',navn:'Sofaen ved langbordet',flate:[478,338,590,368],staa:[456,374],se:'side',trykk(){if(f('sofa2'))return si('Bare våte puter.');sett('sofa2');finn('ball');si('Mellom putene ligger en gammel lærball, helt flat.')}},
{id:'sluk',navn:'Sluket i gulvet',flate:[384,334,416,358],staa:[380,340],se:'side',trykk(){if(f('sluk'))return si('Ballen sitter som en propp. Ikke en dråpe kommer opp.');if(f('ballnede'))return si('Ballen ligger i sluket, men den er flat, og vannet tyter opp rundt den.');if(f('nokkel'))return si('Sjøen presser seg opp gjennom sluket. Noe må fylle hele hullet.');ark('Sluket i gulvet',naer('sluk'),el('p',{},'Sjøen presser seg opp herfra. Langt nede blinker det i en nøkkel. Armen din er for kort.'))},
  bruk:{fisk(){mist('fisk');sett('nokkel');finn('nokkel');si('Det klikker svakt der nede. Jernringen sitter på magneten, og du drar opp nøkkelen.')},magnet:()=>si('Magneten er sterk nok, men du når ikke ned.'),streng:()=>si('Strengen når ned, men den får ikke tak i noe.'),
    ball(){if(!f('nokkel'))return si('Ligger ballen der, får du aldri opp nøkkelen.');mist('ball');sett('ballnede');Lyd.oppi('sekk');si('Du presser den flate ballen ned i sluket. Vannet tyter fortsatt opp rundt den.')},
    ballpumpe(){if(!f('ballnede'))return si('Du har ingenting å blåse opp her.');mist('ballpumpe');sett('sluk');Lyd.oppi('pumpe');lekkasje('Ballen fyller hele sluket, og vannet slutter å komme.')},presenning:()=>si('Vannet løfter presenningen rett av.'),sekker:()=>si('Sekkene flytter seg. Hullet må fylles innenfra.')}},
{id:'amp',navn:'Forsterkeren',flate:[98,298,138,360],staa:[154,350],se:'side',trykk:()=>si(f('amp')?'Høyttaleren er borte. Den har spilt sin siste konsert.':'Vannet har tatt den. Fronten er festet med fire skruer, og bak den sitter høyttaleren.'),
  bruk:{skrujern(){if(f('amp'))return si('Her er det ingenting mer å skru på.');sett('amp');finn('magnet');si('Fire skruer, og høyttaleren er løs. Bakerst sitter en kraftig magnet.');skruBrukt();visKombiner()}}},
{id:'gitar',navn:'Gitaren',flate:[76,366,126,452],staa:[140,440],se:'side',trykk(){[82.4,110,146.8,196,246.9].forEach((x,i)=>setTimeout(()=>Lyd.streng(x),i*90));if(f('gitar'))return si('Fem strenger holder til det meste.');sett('gitar');finn('streng');si('Den tynneste strengen har røket og henger løst. Du tar den med.');visKombiner()}},
{id:'pedaler',navn:'Pedalene',flate:[196,366,236,390],staa:[214,398],se:'opp',trykk:()=>si('Vannet når ikke hit opp. Scenen er det eneste tørre stedet i rommet.')},
{id:'mikrofon',navn:'Mikrofonstativet',flate:[226,312,270,395],staa:[278,396],se:'side',trykk:()=>si(f('stang')?'Bare foten står igjen.':'Et kraftig stativ. Stanga er festet med en skrue nede ved foten.'),
  bruk:{skrujern(){if(f('stang'))return si('Bare foten står igjen.');sett('stang');finn('stang');si('Skruen går opp, og du har ei solid stang.');skruBrukt()}}},
{id:'kiste',navn:'Kista',flate:[220,398,286,458],staa:[208,434],se:'side',trykk(){if(f('kiste'))return si('Kista er tom.');gateKode('Kista',['På lokket er det malt med hvit skrift: «Så høyt kommer havet i natt. I centimeter.» Låsen har tre siffer.'],3,'166','Låsen holder. Regn en gang til.',()=>{lukk();sett('kiste');finn('sekker');finn('slange');si('Kista er full av ferdig fylte sandsekker. Nederst ligger en lang slange.')})}},
{id:'glass',navn:'Glassdørene',flate:[328,358,536,425],staa:[440,378],se:'ned',trykk(){if(f('mur'))return si('Muren holder. Bak den slår sjøen, uten å komme inn.');if(f('presenning'))return har('sekker')?mur():si('Presenningen buler innover. Den må ha noe tungt foran seg.');si('Sjøen slår mot glasset og presser seg inn under dørene. Åpner du, kommer alt på en gang.')},
  bruk:{presenning(){mist('presenning');sett('presenning');Lyd.oppi('sekk');si('Presenningen ligger tett mot glasset, men den buler. Den må ha noe tungt foran seg.')},sekker(){if(!f('presenning'))return si('Vannet ville silt rett gjennom sekkene. Noe tett må ligge mot glasset først.');mur()},ball:()=>si('Gliper over hele døra. Én ball hjelper lite.')}}],
aapning(igjen){delete S.f.tapt;delete S.utenTid;maaler();if(igjen){blaas();return si('Velkommen tilbake. Vannet har ventet på deg.')}si('');S.niva=0;S.klokke=0;S.topp=20;const a=()=>{tell('start');lukk();sett('igang');maaler();blaas();Lyd.vann();si('Vannet når deg allerede til leggene. Det bobler midt på gulvet, og det klukker fra toalettet.')};
  $('#ark').className='frihet';
  $('#ark').replaceChildren(el('div',{class:'frihetsbrev start'},el('img',{class:'merkelogo',src:'img/ulvulv.webp',alt:'UlvUlv'}),el('h1',{},'Stormflo'),
    el('p',{},'Natt til 12. januar. Du har siste vakt på UlvUlv Scene når havet kommer. Det slår mot glassdørene, og gulvet står allerede under vann. Ytterdøra går innover, og vannet holder den igjen.'),
    el('p',{},'Finn det som ble forberedt til en natt som denne. Tett alle lekkasjene, og få vannet ut. Det stiger så lenge du leter. Du har seks gullmynter, og hver av dem kan byttes i et hint.'),
    el('p',{class:'hvem',id:'hvem'},'Hvem har vakt i natt?'),figurvalg()),kn('Ut i vannet',a,'hoved'));$('#ark').scrollTop=0;$('#slor').hidden=false},
hint(){const n=HINT.find(h=>!h[0]());if(!n)return;const vis=()=>{const k=mynter(),mer=S.hint<n.length-1;ark('Hint',myntrad(),...n.slice(1,1+S.hint).map(t=>el('p',{},typeof t==='function'?t():t)),
  ...(!mer?[]:k?[el('p',{},k===1?'Du har én mynt igjen. Et hint koster én.':`Du har ${k} mynter igjen. Et hint koster én.`),el('div',{class:'rad'},kn(S.hint===0?'Gi meg et hint':S.hint===n.length-2?'Vis løsningen':'Et hint til',()=>{if(!mynter())return;S.hint++;S.brukt++;lagre();Lyd.mynt();tegnMynter();vis()},'hoved'))]
    :[el('p',{},'Alle myntene er brukt. Herfra må du klare deg selv.')]))};vis()}
});
function visKombiner(){if(!BANE.par.every(har))return;ark('Ting kan kombineres',el('div',{class:'kombi','aria-hidden':'true'},bilde('magnet'),el('b',{},'+'),bilde('streng')),el('p',{},'Noen av tingene du finner, kan brukes sammen. Trykk på den ene i sekken, og så på den andre.'),el('p',{},'Prøv med magneten og gitarstrengen.'))}
function skruBrukt(){if(f('amp')&&f('stang'))mist('skrujern')}
function pumpeKlar(){if(f('pslange')&&f('pstang')){mist('pumpe');finn('klar');si('Spak og slange er på plass. Pumpa er komplett.')}}
function gateLaas(tegn,fasit,ferdig){const h=hjul(fasit.length,tegn),s=svar();ark('Flightcasen',el('p',{},'En lås med fire bokstaver. På lokket er det festet et lite messingskilt: «Les lenka på veggen. Se bare på det røde.»'),h.el,el('div',{class:'rad'},kn('Prøv låsen',()=>{if(h.verdi()===fasit){Lyd.laas();ferdig()}else{Lyd.feil();s.textContent='Låsen rikker seg ikke.'}},'hoved'),s))}
function ventiler(){gateVentiler(()=>{lukk();sett('ventil');lekkasje('Røret bak toalettet er stengt.')})}
function mur(){gateSekker(()=>{lukk();mist('sekker');sett('mur');lekkasje('Muren står, og glassdørene er tette.')})}
function lekkasje(t){const a=aapne();maaler();if(!f('morkt'))strombrudd(t);else si(t+(a===2?' To steder lekker fortsatt.':a===1?' Ett sted lekker fortsatt.':' Nå kommer det ikke mer inn. Da gjenstår det å få vannet ut.'))}
function strombrudd(t=''){sett('morkt');malt=-1;Lyd.brekk();si((t?t+' ':'')+'Så smeller det i sikringsskapet, og lampene dør. Bare nødlyset er igjen.')}
function pump(){if(aapne()){const a=aapne();return si(`Du tar noen tak, men sjøen fyller på like fort. ${a===1?'Ett sted':'To steder'} lekker det fortsatt.`)}gatePumpe(()=>{lukk();S.niva=0;sett('pumpet');maaler();Lyd.laas();si('Pumpa slurper tomt. Gulvet kommer til syne, og det knirker i ytterdøra.')})}
function maaler(){const v=$('#vann');if(!f('igang')||f('pumpet')){v.replaceChildren();return}const a=stiger(),n=CM();v.className=aapne()?'stiger':'';v.replaceChildren(el('i',{style:`--n:${n/80*100}%`}),el('span',{},el('b',{},n+' cm'),a?'Vannet stiger':aapne()?'Sjøen presser på':'Vannet står stille'))}
// Storm og sjø ute. Nettleseren slipper først lyd til etter et trykk
function blaas(){const a=()=>{if(vind||S.stille)return;vind=Sus(true);let n=0;const gang=()=>{vind?.styrke(S.stille||document.hidden||S.f.ute?0:(S.plate?.03:.07)*(f('mur')?.55:1)*(1+.5*Math.sin(n++*.9)))};gang();setInterval(gang,1500)};a();addEventListener('pointerup',a)}
function seier(){lukk();laast=true;sett('dor');Lyd.seier();tell('ferdig',{tid:Math.round(S.klokke),hint:S.brukt});si('Døra går opp. Stormen har løyet, og gata ligger blank i det første lyset.');setTimeout(()=>gaa(236,176,()=>{retning='opp';setTimeout(()=>$('#svart').classList.add('paa'),1500);setTimeout(()=>{S.f.ute=1;lagre();const m=Math.floor(S.klokke/60),s=Math.floor(S.klokke%60),rute=(a,b)=>el('div',{},el('dt',{},a),el('dd',{},b));
  $('#ark').className='frihet';
  $('#ark').replaceChildren(el('div',{class:'frihetsbrev torr'},el('img',{class:'merkelogo',src:'img/ulvulv.webp',alt:'UlvUlv'}),el('h1',{},'Du stoppet havet'),
    el('p',{},'Vannet har trukket seg tilbake og lagt igjen salt, tang og et skjell på gulvet. Lokalet står.'),el('p',{},'I dørkarmen er det skåret et nytt hakk. Under årstallet står navnet ditt.'),
    el('dl',{},rute('Tid',`${m}:${String(s).padStart(2,'0')}`),rute('Høyeste vann',`${S.topp} cm`),rute('Hint brukt',String(S.brukt)))),
    kn('Spill på nytt',()=>{$('#slor').hidden=true;$('#ark').className='';malt=-1;omstart()},'hoved'));$('#ark').scrollTop=0;$('#slor').hidden=false;$('#svart').classList.remove('paa')},2700)}),1400)}
// Første punkt som ikke er gjort, gir hintet. Siste tekst er løsningen.
const HINT=[
[()=>f('frakk'),'Notatene ble gjemt der de kunne holde seg tørre.','Undersøk den gule regnfrakken på knaggen.'],
[()=>f('verktoy'),'Flomårene er skåret inn et sted i rommet, der vannet selv har stått.','Se på den lyse planken til høyre for ytterdøra. Laveste hakk først, og bare siste siffer.','Hakkene er 1994, 2005, 1971 og 1987. Koden til verktøykassa er 4517.'],
[()=>f('kasse'),'Flaggboka oversetter flagglenka til bokstaver. Skiltet på flightcasen sier hvilke flagg som teller.','Bare flagg med rødt i seg teller. Det er fire av dem.','Ordet er EBBE.'],
[()=>f('amp')||f('nokkel'),'Nøkkelen i sluket henger på en jernring. Hva trekker til seg jern?','I en høyttaler sitter det en magnet. Bruk skrujernet på forsterkeren.'],
[()=>f('gitar')||f('nokkel'),'Magneten må ha noe å henge i.','Ta den røkne strengen på gitaren.'],
[()=>har('fisk')||f('nokkel'),'To av tingene i sekken hører sammen.','Trykk på magneten og så på gitarstrengen.'],
[()=>f('nokkel'),'Nå når du ned i sluket.','Bruk magneten på line på sluket midt på gulvet.'],
[()=>f('skuff'),'Nøkkelen er liten og av messing.','Bruk nøkkelen på skrivebordet.'],
[()=>f('sofa2')||f('ballnede'),'Sluket må fylles av noe som kan vokse der nede.','Let i sofaen ved langbordet.'],
[()=>f('ballnede'),'Ballen må på plass mens den er flat.','Bruk ballen på sluket.'],
[()=>f('sluk'),'Ballen er for liten slik den er nå.','Bruk ballpumpa på sluket.'],
[()=>f('ratt'),'Det klukker fra toalettet, og der mangler det et ratt.','Bruk ventilrattet på døra til toalettet.'],
[()=>f('ventil'),'Hvert ratt drar med seg bestemte naboer. Prøv ett om gangen, og se hvilke som følger med.','Ratt 1 drar med seg 2. Ratt 2 drar med seg 3. Ratt 3 drar med seg 4 og 1. Ratt 4 drar med seg 2.',ventilFasit],
[()=>f('radio'),'Værmeldingen går på en kanal som henger på veggen. Les arket i skrivemaskinen.','Ni flagg ganger tre ulver i ramme. Still radioen på kanal 27.'],
[()=>f('kiste'),'Loggboka viser utregningen, med flommen i 1987 som eksempel. Tallene for i natt får du fra tabellen og radioen.','Tabellen sier 96. Trykket er 963, altså 50 under det normale, og vinden er fra sørvest.','96 pluss 50 pluss 20 er 166. Det åpner kista.'],
[()=>f('presenning'),'Sekker alene holder ikke vannet ute.','Bruk presenningen på glassdørene.'],
[()=>f('mur'),'Aldri fuge over fuge. To ulike lag, annenhver gang.','Lag 1 og 3: lang, lang, kort. Lag 2 og 4: kort, lang, lang.'],
[()=>f('bar'),'Nå er alt tett. Vannet må ut, og det finnes ei pumpe i rommet.','Undersøk baren.'],
[()=>f('stang'),'Pumpa mangler en spak. Hva på scenen er langt og solid?','Bruk skrujernet på mikrofonstativet.'],
[()=>har('klar')||f('pumpe'),'Slangen og stanga hører til pumpa.','Trykk på pumpa og så på slangen, og deretter på pumpa og stanga.'],
[()=>f('pumpe'),'Pumpa må stå der slangen når ut.','Bruk pumpa på døra til toalettet. Der er det et vindu.'],
[()=>f('pumpet'),'Tolv rolige tak. For fort, og pumpa suger luft.','Trykk på døra til toalettet, og vent litt mellom hvert tak.'],
[()=>f('dor'),'Vannet holder ikke lenger døra igjen.','Trykk på ytterdøra.']];
