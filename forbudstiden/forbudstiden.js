/* Bane: Forbudstiden 1923. Samme rom, men en smuglerbule. Politiet står utenfor.
LØSNING (RØPER ALT)
 1 Ytterdøra: ransakingsordren med fire vitner. Skrivemaskinen: brevet med 36 bokstaver.
 2 Blikkboksene på scenen: alle lapper er feil. Kjenn i «Kroker og spiker», og bytt om lappene så alle blir riktige. Gir kroken.
 3 Celloen: løs tarmstreng. Krok + streng = snøre. Snøret i melkespannet: messingnøkkel. Skrivebordet: regnskapsboka.
 4 Boka forklarer: én av seks flasker er tyngre eller lettere. Tre veiinger i baren. Gir minuttviseren.
 5 Ordren: fire ur, ett rett, de andre feil med 5, 10 og 20 minutter: 10.40. Viseren på veggklokka, still den. Gir hullkortet.
 6 Notene på stativet spilles baklengs på pianoet (ulven til venstre: «Hør den siste først»): D F E A G høy C. Gir terpentin.
 7 Tønna: klut. Klut + terpentin. Vask det svarte portrettet: «Alt har en bakside. Snu det.»
 8 Hullkort + brev: snu kortet, merket øverst til venstre, vri med klokka: RING TO SYV FIRE OG SPØR ETTER GAMLE GRÅBEIN.
 9 Telefonen: 274, si ingenting (ulven til høyre), Gamle Gråbein. Tre gåter: anker, klokke, flaske.
10 Ringene på kista: anker, klokke, flaske. Kista glir vekk, og luka er åpen. */
// Hastverket: politiet slår løs på ytterdøra i seks trinn. TRINN er sekunder fra start. Det siste trinnet varer så lenge spilleren vil, og ingen kan tape
const TRINN=[0,240,480,720,960,1110];
const ROP=['','Treverket knaker. De har begynt å slå med skuldrene.','En planke sprekker. «En gang til, gutter!»','Øverst i døra er det hull, og lyktene lyser inn.','Slåen knekker! De har hentet rambukken.','Hengslene ryker! Nå er det bare bordet som holder døra igjen.'];
const MAS=['«Skyv, gutter! Bordet flytter på seg!»','«Vi ser deg der inne! Kom ut!»','Bordet skraper mot gulvet. Det holder fortsatt.','«En gang til! Nå har vi det snart!»'];
const trinn=()=>TRINN.findLastIndex(x=>(S.press||0)>=x);
let sisteTrinn=-1,nesteSlag=6,slagTid=-9,ropt=null,stille=0,mas=0;
function slag(n){const aapent=apent();Lyd.bank(n>2?4:3,(aapent?.4:.55)+n*.1);if(n>3)Lyd.brekk();slagTid=performance.now();if(rolig)return;
  for(const e of[lerret,...(aapent?[$('#ark')]:[])])e.animate([0,1,-1,.6,-.4,0].map(x=>({translate:`${x*(1+n*.7)}px ${-x*(.6+n*.5)}px`})),{duration:620})}
// Blir kalt for hvert bilde mens spilleren er i gang
function tikk(dt){const n=trinn();if(n!==sisteTrinn){const opp=sisteTrinn>=0&&n>sisteTrinn;sisteTrinn=n;bygg();if(opp){ropt=ROP[n];nesteSlag=mas=0}}
  // På siste trinn roper de videre, så det haster selv om ingenting skjer
  if(n===5&&(mas+=dt)>75){ropt=MAS[Math.random()*MAS.length|0];mas=0}
  const t=$('#melding').textContent;if(t!==tikk.t||apent()){tikk.t=t;stille=0}else stille+=dt;
  if(ropt&&!apent()&&(stille>4||!t)){si(ropt);ropt=null}
  if((nesteSlag-=dt)<=0){slag(n);nesteSlag=[48,38,29,21,16,13][n]*(.75+Math.random()*.5)}}
const avis=(h,tekst,tall,...kn)=>{$('#ark').className='frihet';$('#ark').replaceChildren(el('div',{class:'frihetsbrev avis'},el('img',{class:'merkelogo',src:'img/ulvulv.webp',alt:'UlvUlv'}),el('h1',{},h),...tekst.map(t=>el('p',{},t)),el('dl',{},...tall.map(([a,b])=>el('div',{},el('dt',{},a),el('dd',{},b))))),...kn);$('#ark').scrollTop=0;$('#slor').hidden=false;$('#svart').classList.remove('paa')};
const arkMed=(t,...x)=>ark(t,papir(...x.map(y=>el('p',{},y))));
const PLATER=[['Nordic Afternoon','Fiona Fjord & The Fiddling Hares'],['Tremolo Stabs','Sunny Strand & The Slow Waves'],['Bar Room Shuffle','Muddy Magnus & The Last Call']];
const rolig=matchMedia('(prefers-reduced-motion:reduce)').matches;
const liste=(...x)=>el('ul',{style:'margin:0 0 14px;padding-left:1.2em'},...x.map(t=>el('li',{},t)));
function lesOrdre(){ark('Ransakingsordren',papir(el('p',{},'Lokalet UlvUlv skal ransakes i natt. Det er mistanke om ulovlig brennevin.'),el('p',{},'Fire vitner så båten legge fra kai, alle i samme øyeblikk. Hvert av dem så på sitt eget ur:'),
  liste('Fiskeren: 10.20','Presten: 10.30','Jordmora: 10.40','Fyrvokteren: 10.45'),el('p',{},'Urmakeren har undersøkt urene. Ett av dem går riktig. De tre andre går feil med 5, 10 og 20 minutter, men han har rotet bort lappen som sier hvilket ur som har hvilken feil, og om det går for fort eller for sakte.')))}
function lesBok(){ark('Regnskapsboka',papir(el('p',{},'Seks flasker på hylla bak baren. Fem er fylt med kald te, så politiet har noe å finne. Den sjette ser lik ut, men veier ikke det samme. I den gjemte jeg viseren til veggklokka. Om den er tyngre eller lettere, husker jeg ikke. Vekta tåler tre veiinger før kjettingene må hvile.'),
  el('p',{},'Klokka åpner seg når den viser minuttet da båten la fra. Jeg har aldri skrevet det ned. Det har dessverre politiet.'),el('p',{},'Kortet: det merkede hjørnet skal opp til venstre. Les, vri en kvart gang med klokka, og les igjen til du har vært rundt. Hvis det bare blir rot, har du ikke hørt på han med speilet.')))}
const GAATER=['Ytterst står den som må slippes for at den skal holde.','I midten står den som går døgnet rundt og aldri kommer ut av huset.','Innerst står den som har hals, men ikke hode.'];
function lesGaater(){arkMed('Det Gråbein sa','«De lytter på linja, så jeg sier det på min måte. Tre ringer.»',...GAATER,'«Resten ordner seg under føttene dine.»')}
const portrett=(b,t)=>ark('Portrettet',naer(b),el('p',{class:'plate-tekst'},t));

begynn({
tikk,
id:'ulvulv-forbudstiden',start:[400,345],
bilder:{dor:'img/dor.webp',rom:'img/rom.webp',aapen:'img/aapen.webp',mann:'img/mann.webp',kvinne:'img/kvinne.webp',maske:'img/maske.webp',maskeAapen:'img/maske-aapen.webp'},
musikkKlar:()=>(S.trukket||0)>=OMDREININGER,
ting:{
  krok:{nr:0,navn:'Krok',om:'En stor fiskekrok i jern.'},
  streng:{nr:1,navn:'Tarmstreng',om:'En lang, seig cellostreng av tarm.'},
  snore:{nr:2,navn:'Snøre med krok',om:'En cellostreng med en fiskekrok i enden. Den når langt ned.'},
  nokkel:{nr:3,navn:'Messingnøkkel',om:'En liten, pyntet nøkkel. Den lukter melk.'},
  bok:{nr:4,navn:'Regnskapsbok',les:lesBok,bareLes:true},
  viser:{nr:5,navn:'Urviser',om:'En lang minuttviser i smijern.'},
  kort:{nr:6,navn:'Hullkort',om:'Et stivt kort med ni små hull. Det ene hjørnet er merket med rødt.'},
  ordre:{nr:7,navn:'Ransakingsordre',les:lesOrdre,bareLes:true},
  klut:{nr:8,navn:'Klut',om:'En ren linklut.'},
  terpentin:{nr:9,navn:'Terpentin',om:'En kanne terpentin. Løser opp maling, ferniss og det meste annet.'},
  vaat:{nr:10,navn:'Klut med terpentin',om:'Kluten er våt av terpentin. Det svir i øynene.'},
  brev:{nr:11,navn:'Brev',les:()=>gateKort(false)}},
par:['krok','streng'],
kombiner:{
  'krok+streng':()=>{mist('krok');mist('streng');finn('snore');si('Du knyter kroken fast i enden av strengen. Et brukbart snøre.')},
  'klut+terpentin':()=>{mist('klut');mist('terpentin');finn('vaat');si('Du heller terpentin på kluten til den er gjennomvåt.')},
  'kort+brev':()=>gateKort(true),
  'kort+ordre':()=>si('Det blir ikke ord av det. Bokstavene på ordren står ikke i ruter.'),'kort+bok':()=>si('Det er ikke i boka kortet hører hjemme.')},
gulv:[[[158,184],[178,172],[290,163],[362,158],[372,170],[404,216],[432,212],[488,284],[530,276],[542,262],[552,280],[580,306],[586,332],[606,338],[612,362],[536,368],[330,372],[312,392],[300,392],[296,350],[150,362],[128,330],[116,306],[128,262],[140,225]],
  [[95,378],[200,366],[288,358],[300,366],[330,372],[322,396],[302,398],[306,452],[60,466]]],
hindre:[[[172,202],[200,186],[245,181],[262,196],[270,220],[175,222]],[[178,262],[232,257],[238,302],[186,307]],[[135,262],[176,258],[180,290],[145,297]],[[290,183],[345,178],[357,206],[310,216],[292,201]],[[318,264],[352,260],[360,302],[336,304],[326,286]],[[357,248],[397,238],[422,286],[383,296]],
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
  {l:[[222,445],[285,430]],p:[[217,396],[290,396],[290,440],[238,462],[217,450]],naar:()=>!f('kiste')},{l:[[256,468],[320,450]],p:[[252,408],[296,404],[324,426],[322,460],[264,476],[252,466]],naar:()=>f('kiste')}],
lapper:[{flate:[299,108,361,143],bareBilde:true,naar:()=>f('piano')},{flate:[159,242,189,280],bareBilde:true,naar:()=>f('skuff')},{flate:[142,382,328,478],naar:()=>f('kiste')}],
tegn(q){q.drawImage(IM.dor,trinn()*220,0,220,256,352,124,220,256);const F='18,18,18';for(const[a,b,d,e]of[[0,0,30,0],[725,0,695,0],[0,0,0,12],[0,515,0,500]]){const g=q.createLinearGradient(a*2,b*2,d*2,e*2);g.addColorStop(0,`rgb(${F})`);g.addColorStop(1,`rgba(${F},0)`);q.fillStyle=g;q.fillRect(0,0,1450,1030)}
  if(!f('vasket')){q.fillStyle='rgba(20,13,9,.9)';q.beginPath();[[1153,311],[1190,328],[1182,431],[1143,402]].forEach(([x,y],i)=>q[i?'lineTo':'moveTo'](x,y));q.fill()}
  // Viserne på veggklokka, i skivas perspektiv: r er mot høyre på skiva og d er nedover
  const t=S.klokke??195,viser=(v,l,b)=>{const x=Math.sin(v)*l,y=-Math.cos(v)*l;q.lineWidth=b;q.beginPath();q.moveTo(130.2,527.5);q.lineTo(130.2+x*4.6+y*2.6,527.5-x*8.2+y*13.2);q.stroke()};
  q.strokeStyle='#1c1410';q.lineCap='round';viser(t/360*Math.PI,.62,1.7);if(f('viser'))viser(t/30*Math.PI,.9,1.1)},
// Lampene blafrer, og utenfor bakdøra sveiper politiets lykter forbi
over(c,t){const nå=t,n=trinn();t=rolig?0:t/1000;c.save();
  // Fliser og støv som drysser av døra når de slår
  const g=(nå-slagTid)/900;if(g>=0&&g<1&&!rolig)for(let i=0;i<5+n*4;i++){const r=(i*.618)%1,x=196+r*82,y=92+((i*.377)%1)*50+g*g*62;c.fillStyle=`rgba(${i%3?'196,170,132':'74,48,30'},${(1-g)*.8})`;c.fillRect(x+(r-.5)*g*16,y,1.1+i%3*.7,1.1+i%2)}
  c.globalCompositeOperation='screen';
  // Lyktene lyser inn gjennom hullet i døra og sveiper over gulvet
  if(n>2){const s=Math.sin(t*(.5+n*.12)),X=262+s*62,k=[0,0,0,.22,.36,.46][n],g=c.createLinearGradient(236,120,X,310);g.addColorStop(0,`rgba(205,225,255,${k})`);g.addColorStop(1,'rgba(205,225,255,0)');c.fillStyle=g;c.beginPath();c.moveTo(232,100);c.lineTo(241,100);c.lineTo(X+40,310);c.lineTo(X-34,310);c.closePath();c.fill()}
  for(const[x,y,r,s]of[[161,128,58,0],[549,182,54,2],[431,135,26,4],[207,216,24,5],[217,175,24,7],[321,163,24,9],[513,312,24,3],[589,245,20,6],[342,104,22,8]]){const a=.13+.05*Math.sin(t*5.3+s)+.04*Math.sin(t*11.7+s*3),g=c.createRadialGradient(x,y,1,x,y,r);g.addColorStop(0,`rgba(255,176,84,${a})`);g.addColorStop(1,'rgba(255,150,60,0)');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)}
  c.beginPath();for(const r of[[[344,378],[420,373],[419,401],[344,406]],[[444,371],[522,364],[521,394],[444,398]]])r.forEach(([x,y],i)=>c[i?'lineTo':'moveTo'](x,y));c.clip();
  for(const[v,s]of[[.21,0],[.15,2.4],[.33,1.1],[.42,4],[.55,5.2]].slice(0,2+Math.ceil(n/2))){const x=434+Math.sin(t*v+s)*130,g=c.createRadialGradient(x,402,2,x,402,46);g.addColorStop(0,'rgba(255,226,160,.5)');g.addColorStop(1,'rgba(255,210,130,0)');c.fillStyle=g;c.fillRect(330,350,210,80)}c.restore()},
objekter:[
{id:'knagger',navn:'Frakkene',flate:[106,122,150,232],staa:[152,234],se:'side',trykk:()=>si('Våte frakker. De andre gjestene fikk det travelt.')},
{id:'hylle',navn:'Hylla',flate:[78,190,118,300],staa:[126,308],se:'side',trykk:()=>si('Skopuss, tomme flasker og en plante som trives.')},
{id:'klokke',navn:'Veggklokka',flate:[46,238,77,308],staa:[126,308],se:'side',trykk(){if(f('klokke'))return si('Luka under urskiva står åpen. Tomt.');f('viser')?klokka():ark('Veggklokka',naer('klokke',el('div',{class:'klokke',style:'inset:0',html:'<svg viewBox="0 0 640 535" stroke="#1c1410" stroke-linecap="round"><path d="M320 261V186" stroke-width="9" transform="rotate(97 320 261)"/></svg>'})),el('p',{},'Klokka står. Timeviseren sitter der den skal, men minuttviseren er borte. Under urskiva er det en luke uten håndtak.'))},
  bruk:{viser(){mist('viser');sett('viser');Lyd.laas();klokka()}}},
{id:'dor',navn:'Ytterdøra',flate:[178,65,290,170],staa:[278,178],se:'opp',trykk(){Lyd.bank();const n=!f('ordre');ark('Luka i døra',naer('luke'),el('p',{class:'replikk'},n?'«Politiet! Vi har huset omringet. Her er ordren. Les den og lukk opp, ellers slår vi inn døra.»':trinn()>4?'«Det står et bord i veien! Skyv, gutter!»':trinn()>3?'«Rambukken, gutter! Nå går vi inn!»':trinn()===3?'«Jeg ser lys der inne! Hent rambukken!»':har('kort')||f('klokke')?'«Hva er det som tikker der inne?»':f('piano')?'«Spiller du piano for oss nå? Lukk opp!»':'«Lukk opp. Vi vet at du er der. Vi kan lukte te.»'));if(n){sett('ordre');finn('ordre');si('Lensmannen stikker en forseglet ordre gjennom luka.')}},
  bruk:{ordre:()=>si('Lensmannen har lest den. Det er du som skal lese den.'),nokkel:()=>si('Den vil du aldri i verden låse opp.')}},
{id:'piano',navn:'Pianoet',flate:[298,95,358,160],staa:[368,180],se:'side',trykk:()=>gatePiano(f('piano'),()=>{lukk();sett('piano');Lyd.laas();finn('terpentin');si('Frontplata spretter opp. Mellom strengene står en kanne terpentin.');})},
{id:'gang',navn:'Døra til gangen',flate:[364,70,382,158],staa:[380,186],se:'side',trykk:()=>si('Gangen går rett ut i armene på to betjenter.')},
{id:'wc',navn:'Døra til toalettet',flate:[386,98,410,210],staa:[400,222],se:'side',trykk:()=>si('Vinduet er for lite til å krype ut av. Noen har prøvd.')},
{id:'maskin',navn:'Skrivemaskinen',flate:[186,206,218,252],staa:[248,294],se:'side',trykk(){if(f('brev'))return si('Fargebåndet er slitt tynt.');sett('brev');finn('brev');gateKort(false);si('Du drar et ark ut av skrivemaskinen.')}},
{id:'pult',navn:'Skrivebordet',flate:[180,226,236,304],staa:[248,294],se:'side',trykk:()=>si(f('skuff')?'Skuffen er tom.':'Skuffen er låst. Nøkkelhullet har en pyntet messingplate.'),bruk:{nokkel(){mist('nokkel');sett('skuff');Lyd.laas();finn('bok');lesBok();si('I skuffen lå en regnskapsbok. Den har lite med regnskap å gjøre.')}}},
{id:'stol',navn:'Kontorstolen',flate:[130,232,178,296],staa:[158,308],se:'opp',trykk:()=>si('Setet er fortsatt varmt.')},
{id:'bord1',navn:'Bordet ved døra',flate:[168,162,272,226],staa:[280,226],se:'side',trykk:()=>si('Noen har veltet et glass. Det lukter ikke te.')},
{id:'bord2',navn:'Bordet ved pianoet',flate:[284,150,360,216],staa:[300,228],se:'opp',trykk:()=>si('Et avbrutt kortspill. Alle hadde ess.')},
{id:'platespiller',navn:'Gramofonen',flate:[304,218,356,290],staa:[302,290],se:'side',trykk:()=>gramofon()},
{id:'sofa',navn:'Sofaen',flate:[356,212,422,290],staa:[372,308],se:'opp',trykk:()=>si('Grønn fløyel. Under putene ligger bare smuler.')},
{id:'bar',navn:'Baren',flate:[431,82,527,280],staa:[456,256],se:'side',trykk(){if(f('vekt'))return si('Fem flasker te og én tom.');if(!har('bok'))return si('Seks flasker med like lapper og en skålvekt. Du vet ikke hva du skulle se etter.');gateVekt(()=>{lukk();sett('vekt');finn('viser');si('Det ligger ikke te i denne flaska. Ut glir en lang urviser.')})}},
{id:'lytter',navn:'Portrettet til venstre',flate:[536,122,564,176],staa:[540,268],se:'opp',trykk:()=>portrett('lytter','«Hør den siste først.»')},
{id:'speiler',navn:'Portrettet i midten',flate:[566,148,600,222],staa:[552,282],se:'side',trykk:()=>f('vasket')?portrett('speiler','«Alt har en bakside. Snu det.»'):ark('Portrettet',naer('svart'),el('p',{},'Lerretet og skiltet er dekket av gammel, nesten svart ferniss. Det holder ikke å tørke.')),
  bruk:{vaat(){mist('vaat');sett('vasket');Lyd.funn();portrett('speiler','«Alt har en bakside. Snu det.»');si('Fernissen løser seg opp, og en ulv titter frem.')},klut:()=>si('Kluten tar støvet, men ikke fernissen.'),terpentin:()=>si('Heller du det rett på, renner hele bildet ned på gulvet.')}},
{id:'tier',navn:'Portrettet til høyre',flate:[604,180,640,258],staa:[574,308],se:'side',trykk:()=>portrett('tier','«Spør noen hvem du er, er stillhet det riktige svaret.»')},
{id:'spann',navn:'Melkespannet',flate:[551,227,581,276],staa:[546,276],se:'side',trykk:()=>si(f('spann')?'Bare en skvett sur melk igjen.':'Noe blinker på bunnen. Halsen er for trang til hånda di.'),bruk:{snore(){mist('snore');sett('spann');Lyd.vann();finn('nokkel');si('Du fisker i melka til det napper. Opp kommer en messingnøkkel.')},krok:()=>si('Kroken når ikke ned. Den må ha noe å henge i.'),streng:()=>si('Strengen når ned, men det er ingenting i enden til å fange noe med.')}},
{id:'skjenk',navn:'Skjenken',flate:[582,234,612,296],staa:[560,292],se:'side',trykk:()=>si('Et stearinlys og to små glass, begge tørre.')},
{id:'globus',navn:'Globusen',flate:[588,264,627,332],staa:[582,324],se:'side',trykk:()=>si('Nordsjøen er slitt blank av en finger som har fulgt samme rute mange ganger.')},
{id:'telefon',navn:'Telefonen',flate:[628,284,652,320],staa:[602,344],se:'side',trykk(){if(f('ringt'))return lesGaater();gateTelefon('274',()=>{sett('ringt');Lyd.bank(4);setTimeout(()=>Lyd.brekk(),900);lesGaater();si('Det braker i ytterdøra. De må ha hørt telefonen ringe.')})}},
{id:'kommode',navn:'Kommoden',flate:[610,300,660,364],staa:[602,350],se:'side',trykk:()=>si('Duker og servietter. Telefonen står oppå.')},
{id:'langbord',navn:'Langbordet',flate:[462,297,564,340],staa:[492,306],se:'ned',trykk:()=>si('Et halvfullt glass. Du rører det ikke. Det er bevis.')},
{id:'tonne',navn:'Tønna',flate:[96,298,141,361],staa:[154,350],se:'side',trykk(){if(f('tonne'))return si('Tønna er tom. Den klinger hult når du banker på den.');sett('tonne');finn('klut');si('Tønna er tom, men bak den henger en ren linklut. Du tar den med.')}},
{id:'cello',navn:'Celloen',flate:[74,364,128,452],staa:[140,440],se:'side',trykk(){[65.4,98,146.8,...(f('cello')?[]:[207])].forEach((x,i)=>setTimeout(()=>Lyd.streng(x),i*140));if(f('cello'))return si('Tre strenger igjen. Den klarer seg.');sett('cello');finn('streng');si('Den tynneste strengen er løs og skjærer falskt. Du hekter den av og tar den med.');visKombiner()}},
{id:'bokser',navn:'Blikkboksene',flate:[198,364,236,392],staa:[214,398],se:'opp',trykk(){if(f('bokser'))return si('Resten er bøyde kroker og rusten spiker.');gateBokser(()=>{sett('bokser');finn('krok')},()=>{lukk();si('Du har en krok som er stor nok til å brukes.');visKombiner()})}},
{id:'stativ',navn:'Notestativet',flate:[234,313,271,396],staa:[278,396],se:'side',trykk:()=>ark('Notene på stativet',noteark(),el('p',{},'Håndskrevne noter. Den første viser hvilken tangent som er hvilken. Hver linje og hvert mellomrom oppover er én hvit tangent til høyre.'))},
{id:'kiste',navn:'Kista',flate:[220,398,286,458],staa:[208,434],se:'side',naar:()=>!f('kiste'),trykk:()=>gateKiste(['anker','klokke','flaske'],()=>{lukk();sett('kiste');Lyd.brekk();si('Lokket rører seg ikke. I stedet glir hele kista til side, og under teppet åpner det seg en luke.')})},
{id:'luke',navn:'Luka i gulvet',flate:[146,386,218,436],staa:[204,440],se:'opp',naar:()=>f('kiste'),trykk:()=>seier()},
{id:'kiste2',navn:'Kista',flate:[254,408,322,472],staa:[212,442],se:'side',naar:()=>f('kiste'),trykk:()=>si('Det er ikke kista som er veien ut. Det er hullet den sto på.')},
{id:'glass',navn:'Bakdøra',flate:[333,358,536,425],staa:[420,362],se:'ned',trykk:()=>si('Lykter beveger seg der ute i snøen. Den veien kommer du rett i hendene på dem.')}],
aapning(igjen){sisteTrinn=-1;nesteSlag=14;ropt=null;delete S.f.tapt;delete S.utenTid;if(igjen)return si('Velkommen tilbake. Politiet slår fortsatt på døra.');si('');const a=()=>{tell('start');lukk();slag(0);si('Det banker hardt i ytterdøra.')};
  $('#ark').className='frihet';
  $('#ark').replaceChildren(el('div',{class:'frihetsbrev start plakat'},el('img',{class:'merkelogo',src:'img/ulvulv.webp',alt:'UlvUlv'}),el('h1',{},'Forbudstiden 1923'),
    el('p',{},'Brennevin er forbudt i hele landet, men ikke på UlvUlv. Noen har sladret. Nå slår politiet løs på ytterdøra, og den holder ikke evig.'),
    el('p',{},'Finn smuglernes skjulte vei ut før de er inne. Trykk på gulvet for å gå, og på ting for å undersøke dem. Du har seks gullmynter, og hver av dem kan byttes i et hint.'),
    el('p',{class:'hvem',id:'hvem'},'Hvem vil du være?'),figurvalg()),kn('Se deg rundt',a,'hoved'));$('#ark').scrollTop=0;$('#slor').hidden=false},
hint(){const n=HINT.find(h=>!h[0]());if(!n)return;const vis=()=>{const k=mynter(),mer=S.hint<n.length-1;ark('Hint',myntrad(),...n.slice(1,1+S.hint).map(t=>el('p',{},t)),
  ...(!mer?[]:k?[el('p',{},k===1?'Du har én mynt igjen. Et hint koster én.':`Du har ${k} mynter igjen. Et hint koster én.`),el('div',{class:'rad'},kn(S.hint===0?'Gi meg et hint':S.hint===n.length-2?'Vis løsningen':'Et hint til',()=>{if(!mynter())return;S.hint++;S.brukt++;lagre();Lyd.mynt();tegnMynter();vis()},'hoved'))]
    :[el('p',{},'Alle myntene er brukt. Herfra må du klare deg selv.')]))};vis()}
});
// Første gang to ting hører sammen, viser spillet selv at ting kan kombineres. Koster ingen mynt
function visKombiner(){if(!BANE.par.every(har))return;ark('Ting kan kombineres',el('div',{class:'kombi','aria-hidden':'true'},bilde('krok'),el('b',{},'+'),bilde('streng')),el('p',{},'Noen av tingene du finner, kan brukes sammen. Trykk på den ene i sekken, og så på den andre.'),el('p',{},'Prøv med kroken og strengen.'))}
function klokka(){gateKlokke(640,()=>{lukk();sett('klokke');finn('kort');si('Klokka slår, og luka under urskiva går opp. Der ligger et stivt kort med ni hull.')})}
function seier(){laast=true;Lyd.seier();tell('ferdig',{tid:Math.round(S.press||S.tid),hint:S.brukt});si('Du klatrer ned i mørket. Over deg splintres ytterdøra.');setTimeout(()=>{S.borte=1;Lyd.brekk()},700);setTimeout(()=>$('#svart').classList.add('paa'),1300);setTimeout(()=>{S.f.ute=1;lagre();const q=S.press||S.tid,m=Math.floor(q/60),s=Math.floor(q%60);
  avis('Razzia uten fangst',['Politiet brøt seg i natt inn på UlvUlv og fant seks flasker, et varmt piano og ingen mennesker. Flaskene inneholdt te.','Hvordan gjesten kom seg ut, er fortsatt en gåte. En robåt er sett på vei ut i måneskinnet.'],[['Tid',`${m}:${String(s).padStart(2,'0')}`],['Hint brukt',String(S.brukt)]],
    kn('Spill på nytt',()=>{$('#slor').hidden=true;$('#ark').className='';omstart()},'hoved'))},2600)}
// Første punkt som ikke er gjort, gir hintet. Siste tekst er løsningen.
const HINT=[
[()=>f('ordre'),'Det banker. Hør hva de vil.','Trykk på ytterdøra.'],
[()=>f('bokser'),'Ingen av lappene på blikkboksene er riktige. I hvilken boks sier én ting deg hele innholdet?','Kjenn i boksen merket «Kroker og spiker». Lappen er feil, så den har bare én sort, og det er den du kjenner.','Kjenner du en krok der, er det den som har bare kroker, og «Spiker» har begge deler. Kjenner du en spiker, er det den som har bare spiker, og «Kroker» har begge deler.'],
[()=>f('cello'),'En krok trenger et snøre. Hva her inne er langt, tynt og sterkt?','Ta den løse strengen på celloen.'],
[()=>f('spann')||har('snore'),'To av tingene i sekken hører sammen.','Trykk på kroken og så på strengen.'],
[()=>f('spann'),'Noe blinker på bunnen av noe med trang hals.','Bruk snøret i melkespannet.'],
[()=>f('skuff'),'Nøkkelen er liten og pyntet. Det er nøkkelhullet også.','Bruk nøkkelen på skrivebordet.'],
[()=>f('vekt'),'Vei to flasker mot to først. Er det likt, er den du leter etter blant de to andre.','Vei A B mot C D. Er det likt, veier du A mot E og så A mot F. Er det ulikt, veier du A mot B og så C mot D.','Var A B tyngst, er svaret den tyngste av A og B, eller den letteste av C og D. Var C D tyngst, er det omvendt.'],
[()=>f('viser'),'Viseren hører til noe som har stoppet.','Bruk viseren på veggklokka til venstre.'],
[()=>f('klokke'),'Regnskapsboka sier at politiet kjenner klokkeslettet. Les ransakingsordren.','Prøv ett ur om gangen. Hvis det går riktig, skal de tre andre bomme med nøyaktig 5, 10 og 20 minutter.','Jordmoras ur går riktig. Still klokka på 10.40.'],
[()=>f('piano'),'Notene på stativet hører til pianoet. Ulven til venstre sier hvordan de skal høres.','Spill notene baklengs, fra den siste til den første.','Tell hvite tangenter fra hakket, som er nummer 1: 2, 4, 3, 6, 5, 8.'],
[()=>f('tonne')||f('vasket'),'Terpentin må ha noe å virke i.','Se på tønna. Der henger det en klut.'],
[()=>har('vaat')||f('vasket'),'To av tingene i sekken hører sammen.','Trykk på kluten og så på terpentinen.'],
[()=>f('vasket'),'Ett av portrettene er dekket av gammel ferniss.','Bruk den våte kluten på portrettet i midten.'],
[()=>f('brev'),'Hullkortet skal ligge over noe som er skrevet i ruter.','Ta arket i skrivemaskinen.'],
[()=>f('ringt'),'Trykk på hullkortet og så på brevet. Husk hva han med speilet sier.','Snu kortet. Vri det til det røde merket er øverst til venstre, les, og vri videre med klokka.','Det står: Ring to syv fire og spør etter Gamle Gråbein. Når noen spør hvem du er, sier du ingenting.'],
[()=>f('kiste'),'Trykk på telefonen for å høre gåtene igjen. Svarene står på ringene på kista.','Den som må slippes for å holde, finnes på alle båter. Den som går uten å komme seg ut, henger gjerne på en vegg.','Ytterst anker, i midten klokke, innerst flaske.'],
[()=>f('ute'),'Kista flyttet seg. Se hva som var under.','Trykk på luka i gulvet på scenen.']];
