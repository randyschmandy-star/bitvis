/* Bane 6: Gjesten med ett øye. Samme rom, tusen år før UlvUlv.
LØSNING (RØPER ALT)
 1 Kappene: ildstål. Runesteinen: flint. Slå dem sammen: glo. Arbeidsbenken: runepinnen (lydene). Pinnen på runesteinen: hele runerekka med lyd.
 2 Gloa på veden under gryta: ild. Bøtta ved vanntønna. Bøtta på flettegjerdet: sjøvann. Sjøvann i gryta: salt.
 3 Salt til kua bak den innerste døra, så lar hun seg melke. Bøtta på kua: melk. Melk i skåla på alteret (Frøys sokkel: MIULK). Den røde kista spretter opp: Ferkings ord.
 4 Kartet: snor Avaldsnes–Ferkingstad og Åkra–Kopervik. Der de krysser: gullkalven.
 5 Sjøvann i bronseskålene på scenen (Tors sokkel: KARMT). Over vadestedet: hammeren.
 6 Billedteppet på bordet ved døra, i sagnets rekkefølge: HAUKAR. Ordet åpner jernkista: kongebrikke og streng.
 7 Strengen på lyren. Steinene på veggteppet fra øst: streng 5, 2, 3, 1, 4. Skipskista åpner seg: drikkehorn.
 8 Kongen på brettet. Hnefatafl løst: kvistruner under brettet: U, L, F, R. Ættene telles bakfra.
 9 Tapp U L F R i hornet: mjød. Hornet til Odin (sokkel: MIUÞ): ravnen.
10 Slåen: F U Þ = Frøy, Odin, Tor: kalv, ravn, hammer. Så navnet på gjesten: UÞIN. */
const PLATER=[["Five Maidens, Five Strings", "Torgny Tåre & The Driftwood Lyre"], ["The Serpent Tightens", "Orm Jernside & The Shield Wall"], ["Mead Before Midnight", "Gunnhild Gjallar & The Spilled Horns"]];
const arkMed=(t,...x)=>ark(t,papir(...x.map(y=>y instanceof Node?y:el('p',{},y))));
const MERKER=['kalv','ravn','hammer'];
const futhark=(glyf,lyd)=>el('div',{class:'futhark'},...AETTER.map(([,r])=>el('div',{},...r.map(([g,l])=>el('span',{},...(glyf?[el('b',{},g)]:[]),...(lyd?[l]:[]))))));
// Runepinnen: først bare lydene, så runer og lyder sammen. Baksida er nøkkelen til kvistrunene
const bakside=()=>papir(el('h3',{},'Baksida: hemmelige runer'),el('div',{class:'kvisteks'},el('div',{html:kvist(2,3)}),el('b',{},'='),rune('ᛁ','b')),
  el('p',{},'En stav med kvister er en skjult rune. Kvistene til venstre sier hvilken rad den står i, og radene telles nedenfra. Kvistene til høyre sier hvilken rune det er i raden.'),el('p',{},'Her er det to til venstre og tre til høyre: rad to nedenfra, tredje rune.'));
function lesPinne(){if(!f('rekke'))return ark('Runepinnen',papir(el('p',{},'Noen har laget en huskelapp av tre, med én lyd for hver rune. Lydene kan du lese, men selve runene er slitt bort:'),futhark(false,true)),
    el('p',{},'Runesteinen i hjørnet er motsatt. Den har runene i de samme tre radene, men ingen lyder. Trykk på pinnen i sekken og så på runesteinen, så kan du holde dem inntil hverandre.'));
  ark('Runepinnen',papir(el('p',{},'Nå kan du lese runer. Under hver rune står lyden den har. Noen har flere.'),futhark(true,true),el('p',{},'Slik leser du: ',rune('ᛏᚢᚱ'),' er T, O og R, altså Tor.')),bakside())}
// I vinduer med runer kan pinnen slås opp uten å lukke vinduet
const pinnehjelp=hemmelig=>f('rekke')?[el('details',{class:'pinnehjelp'},el('summary',{},'Se på runepinnen'),papir(futhark(true,true)),...(hemmelig?[bakside()]:[]))]:[];
function fortelling(){arkMed('Det gjesten fortalte i går','Han kom da det mørknet, en gammel mann med sid hatt og ett øye. Han visste noe om alt. Dette husker du:','«Augvald blotet til ei ku og drakk melka hennes før hvert slag. Hun gikk med gull om halsen, og han tok henne med overalt.»','«De to hærene sloss på Skeie uten at noen vant. Det var etter at Augvald hadde reist i sinne fra Ferkings bord, og døtrene hans satt igjen der som fanger.»','«Døtrene var skjoldmøyer. De sprang i elva da de så faren ligge, og han falt på Stavasletta, mellom kløftene.»','«I dag er det to hauger på Avaldsnes. Kongen ligger i den ene og kua i den andre.»')}
function sokkel(tittel,b,r,...t){ark(tittel,(()=>{const n=naer(b);n.setAttribute('role','img');n.setAttribute('aria-label','Sokkel med runene '+r);return n})(),...t.map(x=>el('p',{},x)),...pinnehjelp())}
function ferkingsOrd(){sett('ferkingord');arkMed('Ferkings ord','Skåret inn i bunnen av den øverste skuffen:','«De danset for kalven i hallen min, seks hundre mann. Nå skal ingen finne den.»','«Fra Augvalds nes gikk jeg hjem til min egen gard i rett linje. Trellen min gikk fra Åkra til Kopervik, også han rett fram. Der sporene våre krysset hverandre, ligger kalven.»')}
const rolig=matchMedia('(prefers-reduced-motion:reduce)').matches,TAAKE=Array.from({length:30},(_,i)=>{const r=n=>{const x=Math.sin(i*91.7+n*217.3)*43758.5453;return x-Math.floor(x)};return{x:r(1),y:r(2),v:.5+r(3),s:r(4),f:r(5)*6.28}});
const FLAMMER=[[161,127,34],[547,187,34],[434,135,22],[462,180,15],[493,217,15],[510,214,15]];
let hav;

begynn({
tikk,tegn:bulk,etterpaa:bend,bak:(c,t)=>ormLag(c,false,t),
id:'ulvulv-viking',start:[400,345],
bilder:{rom:'img/rom.webp',aapen:'img/aapen.webp',mann:'img/mann.webp',kvinne:'img/kvinne.webp',maske:'img/maske.webp',maskeAapen:'img/maske-aapen.webp',knust:'img/knust.webp',kutt:'img/kutt.webp',boy:'img/boy.png',kropp:'img/orm-kropp.webp',hode:'img/orm-hode.webp'},
ting:{
  staal:{nr:0,navn:'Ildstål',om:'Et smidd ildstål, formet så det ligger godt i hånda. Det trenger en hard stein å slå mot.'},
  flint:{nr:1,navn:'Flint',om:'En skarp flintstein. Den kommer langveisfra, med skip.'},
  glo:{nr:2,navn:'Glo i knusk',om:'Gnistene har tatt fyr i knusken. Den ulmer, men varer ikke evig.'},
  botte:{nr:3,navn:'Bøtte',om:'En laggeta bøtte med tauhank. Tom.'},
  sjo:{nr:4,navn:'Sjøvann',om:'Ei bøtte sjøvann fra sundet. Den lukter tang og salt.'},
  melk:{nr:5,navn:'Melk',om:'Varm melk. Augvald mente den gjorde ham sterk.'},
  salt:{nr:6,navn:'Salt',om:'Grovt, hvitt salt, kokt av sjøvann.'},
  horn:{nr:7,navn:'Drikkehorn',om:'Et drikkehorn med bronsebeslag. Tomt.'},
  mjod:{nr:8,navn:'Mjød',om:'Hornet er fylt til randen. Det lukter honning og lyng.'},
  konge:{nr:9,navn:'Kongebrikke av rav',om:'En konge av rav, varm i hånda. Han hører til i et spill.'},
  streng:{nr:10,navn:'Streng av tarm',om:'En tvunnet streng av sauetarm.'},
  ravn:{nr:11,navn:'Ravneskive',om:'En sølvskive med en ravn. Den passer i et rundt hull.'},
  hammer:{nr:12,navn:'Hammerskive',om:'En jernskive med en hammer i sølv. Den passer i et rundt hull.'},
  kalv:{nr:13,navn:'Gullkalven',om:'Kalven kong Ferking danset rundt. Under føttene er det en rund tapp.'},
  pinne:{nr:14,navn:'Runepinne',les:lesPinne,get bareLes(){return f('rekke')}}},
musikkKlar:()=>true,
par:['staal','flint'],
kombiner:{
  'staal+flint':()=>{mist('staal');mist('flint');finn('glo');si('Gnistene spruter. Du fanger dem i knusken du har i beltet, og blåser til den gløder.')},
  'horn+sjo':()=>{Lyd.feil();si('Sjøvann i et drikkehorn er en fornærmelse.')},'horn+melk':()=>si('Melka hører ikke hjemme i hornet.'),
  'salt+melk':()=>si('Da ville ingen drukket den.')},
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
  {l:[[428,360],[467,360]],p:[[424,333],[441,333],[470,344],[470,364],[424,365]]},
  {l:[[470,350],[592,350]],p:[[461,313],[548,297],[566,322],[594,340],[594,374],[476,376],[474,345]]},
  {l:[[104,357],[138,325]],p:[[98,298],[131,296],[141,312],[140,356],[105,361],[98,330]]},
  {l:[[234,386],[269,386]],p:[[222,312],[240,310],[264,336],[258,346],[254,344],[254,370],[272,390],[270,395],[240,397],[243,378],[243,336],[224,322]]},
  {l:[[85,445],[125,425]],p:[[66,362],[84,360],[128,425],[129,448],[98,456],[80,446],[86,410]]},
  {l:[[222,445],[285,430]],p:[[217,396],[290,396],[290,440],[238,462],[217,450]],naar:()=>!f('kiste')},{l:[[222,445],[285,430]],p:[[217,384],[294,382],[296,398],[290,440],[238,462],[217,450]],naar:()=>f('kiste')}],
lapper:[{flate:[160,40,318,236],naar:()=>f('dor'),bareBilde:true},{flate:[297,104,362,166],naar:()=>f('jern'),bareBilde:true},
  {flate:[572,236,604,338],naar:()=>f('ild'),bareBilde:true},{flate:[604,236,613,308],naar:()=>f('ild'),bareBilde:true},{flate:[604,308,668,368],naar:()=>f('skuff'),bareBilde:true},{flate:[212,386,298,462],naar:()=>f('kiste')}],
over(c,t){ormLag(c,true,t);t=rolig?0:t/1000;c.globalCompositeOperation='lighter';
  const lys=(x,y,r,i)=>{const s=.16+.05*Math.sin(t*7+i*2)+.04*Math.sin(t*17+i*5),g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(255,170,70,${s*1.6})`);g.addColorStop(1,'rgba(255,140,40,0)');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)};
  FLAMMER.forEach(([x,y,r],i)=>lys(x,y,r,i));if(f('ild'))lys(605,314,46,9);c.globalCompositeOperation='source-over';
  for(const p of TAAKE){const u=(p.x+t*.006*p.v)%1,x=285+u*290,y=(p.y*34+Math.sin(t*.3*p.v+p.f)*4+414)-(u-.5)*22,r=52+p.s*46;c.save();c.translate(x,y);c.scale(1,.3);const g=c.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,`rgba(196,206,210,${(f('dor')?.03:.085)*Math.min(1,Math.sin(u*3.14)*2.2)})`);g.addColorStop(1,'rgba(196,206,210,0)');c.fillStyle=g;c.fillRect(-r,-r,r*2,r*2);c.restore()}},
objekter:[
{id:'kapper',navn:'Kappene på veggen',flate:[104,122,150,230],staa:[152,234],se:'side',trykk(){if(f('kapper'))return si('Våte kapper som lukter sau og røyk. Folkene som eide dem, er borte.');sett('kapper');finn('staal');si('I folden på en av kappene henger et ildstål.');visKombiner()}},
{id:'hylle',navn:'Hylla',flate:[72,186,110,290],staa:[126,308],se:'side',trykk:()=>si('Krukker med tørket fisk, og urter som henger til tørk: kvann, ryllik og einer.')},
{id:'teppe',navn:'Veggteppet',flate:[50,230,86,346],staa:[146,330],se:'side',trykk:()=>ark('Veggteppet',steinteppe(),el('p',{},'Fem høye, smale steiner ved Karmsundet, der det er på sitt smaleste. Sola står opp bak åsene i øst. Folk kaller steinene De fem dårlige jomfruer.'))},
{id:'stein',navn:'Runesteinen',flate:[102,292,142,360],staa:[154,350],se:'side',trykk(){if(!f('stein')){sett('stein');finn('flint')}ark('Runesteinen',(()=>{const n=naer('stein');n.setAttribute('role','img');n.setAttribute('aria-label','Runer i tre rader: '+AETTER.map(([,r])=>r.map(x=>x[0]).join('')).join(', '));return n})(),el('p',{},S.f.stein2?'Tre rader med runer. Hele rekka, men ingenting om hvordan de lyder.':'Tre rader med runer, hele rekka. Ingenting om hvordan de lyder. I gresset ved foten lå en flintstein, og den tar du med.'),...(har('pinne')&&!f('rekke')?[el('div',{class:'rad'},kn('Hold runepinnen inntil steinen',rekke,'hoved'))]:[]),...pinnehjelp());if(!S.f.stein2){S.f.stein2=1;lagre()}visKombiner()},
  bruk:{pinne:()=>rekke()}},
{id:'hoysete',navn:'Høysetet',flate:[130,208,180,300],staa:[158,308],se:'opp',trykk:fortelling},
{id:'hatt',navn:'Hatten',flate:[182,218,208,240],staa:[248,294],se:'side',trykk:()=>si('Den side, grå hatten til gjesten. Han gikk uten den, eller så har han tenkt seg tilbake.')},
{id:'benk',navn:'Arbeidsbenken',flate:[178,222,236,304],staa:[248,294],se:'side',trykk(){if(f('benk'))return si('Kniver, spon og halvferdige pinner.');sett('benk');finn('pinne');lesPinne()}},
{id:'bord1',navn:'Billedteppet på bordet',flate:[168,158,275,238],staa:[280,226],se:'side',trykk:()=>gateTeppe(f('teppe'),()=>sett('teppe'))},
{id:'bord2',navn:'Bordet ved jernkista',flate:[284,148,362,226],staa:[300,228],se:'opp',trykk:()=>si('To feite stykker storfekjøtt. Gjesten ga dem til kokka og sa at hun kokte altfor dårlig mat. Ingen har våget å smake.')},
{id:'dor',navn:'Ytterdøra',flate:[178,45,292,166],staa:[278,178],se:'opp',trykk:()=>doer(),bruk:{kalv:()=>doer(),ravn:()=>doer(),hammer:()=>doer()}},
{id:'jern',navn:'Jernkista',flate:[299,118,360,163],staa:[368,180],se:'side',trykk(){if(f('jern'))return si('Jernkista er tom.');gateOrd('Jernkista',['Låsen har seks hjul med runer. I lokket er det skåret: «Der kongen og kua ligger, der ligger også jeg.»'],['ᚠᚼᛋᛏᛒᚴ','ᛁᛅᚢᚬ','ᚱᚢᚾᛚᛁ','ᛋᛏᚴᛘᚦ','ᚢᛅᛁᚬ','ᛋᚾᛦᛚᛏ'],'ᚼᛅᚢᚴᛅᛦ','Prøv låsen','Beslagene holder.',()=>{lukk();sett('jern');finn('konge');finn('streng');si('Lokket er tungt som en gravhelle. Under det ligger en konge av rav og en opprullet streng.')})}},
{id:'bu',navn:'Den ytterste døra',flate:[364,68,383,152],staa:[380,186],se:'side',trykk:()=>si('Ei bu med garn, tau og tørrfisk. Ingen vei ut.')},
{id:'fjos',navn:'Den innerste døra',flate:[387,88,409,212],staa:[400,222],se:'side',trykk:()=>ku(f('kysalt')?'Hun tygger fornøyd og står helt stille. Juret er fullt.':'Ei rødbrun ku med gull om halsen. Hun rygger unna når du strekker ut hånda. Trestokken foran henne er slikket blank og tørr, og hun slikker på den igjen.'),
  bruk:{salt(){mist('salt');sett('kysalt');ku('Hun slikker saltet av hånda di, og så legger hun hodet mot skulderen din.')},
    botte(){if(!f('kysalt'))return ku('Hun sparker mot bøtta. Hun vil ha noe av deg først.');if(f('skuff'))return si('Du trenger ikke mer melk.');mist('botte');finn('melk');Lyd.vann();si('Hun står rolig mens du melker. Bøtta blir full.')},
    sjo:()=>si('Hun snuser på sjøvannet og snur seg bort. Det er noe i det hun vil ha, men ikke slik.')}},
{id:'bar',navn:'Mjødbenken',flate:[431,164,528,282],staa:[456,256],se:'side',trykk:()=>si('Ei trebolle, et skjær og voks som har rent. Mjøden er i tønnene bak.')},
{id:'tonner',navn:'Mjødtønnene',flate:[436,140,524,175],staa:[456,256],se:'side',trykk:()=>tonner(),bruk:{horn:()=>tonner()}},
{id:'krukker',navn:'Krukkene',flate:[444,92,528,140],staa:[456,256],se:'side',trykk:()=>si('Leirkrukker, og fire glass som må ha kommet sørfra med skip. Slike har bare stormenn.')},
{id:'odin',navn:'Gudebildet med spydet',flate:[534,106,566,196],staa:[540,268],se:'opp',trykk:()=>f('ravnen')?si('Hornet er tomt. Treansiktet ser ut som før, men det lukter mjød av skjegget.'):sokkel('Gudebildet med spydet','odin','ᛘᛁᚢᚦ','Sid hatt, langt skjegg og ett lukket øye. Under hatten sitter et rundt merke du ikke får løs. I sokkelen er det skåret fire runer.'),
  bruk:{mjod(){mist('mjod');sett('ravnen');finn('ravn');Lyd.vann();si('Du løfter hornet mot treansiktet, og det er tomt før du har tippet det. Ravneskiva faller ned i hånda di.')},horn:()=>si('Et tomt horn? Det gir man ikke en gjest.'),melk:()=>si('Ikke til ham.')}},
{id:'tor',navn:'Gudebildet med hammeren',flate:[566,132,602,226],staa:[552,282],se:'side',trykk:()=>f('hammeren')?si('Trehendene er tomme nå.'):sokkel('Gudebildet med hammeren','tor','ᚴᛅᚱᛘᛏ','Fem runer i sokkelen. Under dem, med mindre tegn: «Jeg vader den hver dag på vei til tinget. Gjør det samme, så får du merket mitt. Sundet får plass i ei skål, om vannet er ekte.»')},
{id:'froy',navn:'Gudebildet med kornet',flate:[602,165,640,262],staa:[574,308],se:'side',trykk:()=>f('skuff')?si('Kornaksene ser friskere ut enn i sted.'):sokkel('Gudebildet med kornet','froy','ᛘᛁᚢᛚᚴ','Fem runer i sokkelen. Under dem, med mindre tegn: «Hell det i skåla mi. Da åpner jeg det Ferking lukket.»')},
{id:'tonne',navn:'Vanntønna',flate:[550,230,578,276],staa:[546,276],se:'side',trykk(){if(f('tonne'))return si('Regnvann fra taket. Ferskt og kaldt.');sett('tonne');finn('botte');si('Tønna er full av regnvann. Bak den står ei bøtte, og den tar du med.')},bruk:{botte:()=>si('Regnvann har du ikke bruk for. Det er ikke noe i det.')}},
{id:'alter',navn:'Steinalteret',flate:[570,246,604,284],staa:[552,290],se:'side',trykk:()=>si(f('skuff')?'Skåla er tom, og steinen under er fortsatt varm.':'En stein med ei skål på toppen. Skåla er tom, men kantene er hvite av noe som har tørket inn.'),bruk:{melk(){mist('melk');finn('botte');sett('skuff');Lyd.laas();si('Melka synker ned i steinen som i tørr jord. Ved siden av deg spretter den øverste skuffen i eikekista opp.')},sjo:()=>si('Sjøvannet blir bare stående. Du heller det av igjen.'),mjod:()=>si('Ikke her. Dette er ikke rett gud.')}},
{id:'gryte',navn:'Gryta',flate:[574,284,612,332],staa:[566,318],se:'side',trykk:()=>si(f('ild')?(f('salt')?'Gryta er kokt tørr. En hvit kant sitter igjen.':'Ilden brenner godt. Gryta er tom.'):'Ei jerngryte over tørr ved. Det er ikke ild under.'),
  bruk:{glo(){mist('glo');sett('ild');Lyd.brekk();si('Veden tar fyr, og gryta begynner å tikke av varmen.')},staal:()=>si('Gnistene dør før de når veden. Du må ha noe som gløder.'),flint:()=>si('Flinten alene gir ingen gnist.'),
    sjo(){if(!f('ild'))return si('Uten ild under gryta skjer det ingenting.');if(f('salt'))return si('Du har nok salt.');mist('sjo');finn('botte');sett('salt');finn('salt');Lyd.vann();si('Vannet koker bort, slik de har gjort det på garden i alle år. Igjen ligger en neve grovt salt.')},melk:()=>si('Melka vil svi seg. Den har bedre bruk andre steder.')}},
{id:'rod',navn:'Kista med skuffer',flate:[612,296,662,364],staa:[602,350],se:'side',trykk:()=>f('skuff')?ferkingsOrd():si('Skuffene har verken hank eller lås. Noen eller noe annet må åpne dem.')},
{id:'kart',navn:'Øya i tre',flate:[462,298,564,346],staa:[492,306],se:'ned',trykk:()=>f('kalven')?si('Hulrommet under øya er tomt.'):gateKart(f('ferkingord'),()=>{lukk();sett('kalven');finn('kalv');si('Et stykke av øya løsner. I hulrommet under ligger kong Ferkings gullkalv, tyngre enn den ser ut til.')})},
{id:'tafl',navn:'Spillebrettet',flate:[306,226,356,292],staa:[302,290],se:'side',trykk:()=>f('tafl')?kvister():f('kongen')?tafl():si('Et brett med brikker av rav og glass. Ruta i midten er tom. Kongen mangler.'),bruk:{konge(){mist('konge');sett('kongen');Lyd.laas();tafl()}}},
{id:'benk2',navn:'Benken med skinn',flate:[356,212,424,296],staa:[372,308],se:'opp',trykk:()=>si('Her sovnet du mens han ennå fortalte. Det siste du hørte, var noe om kjøtt.')},
{id:'lyre',navn:'Lyren',flate:[76,374,126,452],staa:[140,440],se:'side',trykk:()=>f('streng')?lyre():si('En lyre av furu. Den tykkeste strengen er røket, så den kan ikke brukes.'),bruk:{streng(){mist('streng');sett('streng');Lyd.streng(98);lyre()}}},
{id:'skaaler',navn:'Bronseskålene',flate:[196,364,238,396],staa:[214,398],se:'opp',trykk:()=>f('syn')&&!f('hammeren')?vad():si(f('hammeren')?'Vannet i skåla er stille igjen.':'Tre bronseskåler, pusset blanke. Den største har en tynn saltrand, og i bunnen er det risset inn bølger.'),
  bruk:{sjo(){if(f('syn'))return si('Skåla er full.');mist('sjo');finn('botte');sett('syn');Lyd.vann();vad()},botte:()=>si('Bøtta er tom.'),melk:()=>si('Melka er ikke ment for denne skåla.')}},
{id:'stav',navn:'Jernstaven',flate:[236,312,268,394],staa:[278,396],se:'side',trykk:()=>si('En smidd stav, høy som en mann. En volve har støttet seg på den. Du lar den stå.')},
{id:'kiste',navn:'Skipskista',flate:[220,396,288,458],staa:[208,434],se:'side',trykk:()=>si(f('kiste')?'Skipskista er tom.':'Kista har verken lås eller hengsel du får tak i. Når du banker på lokket, svarer den med en svak tone.')},
{id:'glass',navn:'Flettegjerdet',flate:[333,362,536,428],staa:[420,362],se:'ned',trykk:()=>si('Sjøen går helt opp til gjerdet i natt. Du klatrer over, går rett fram i tåka og kommer tilbake hit. Tre ganger.'),bruk:{botte(){mist('botte');finn('sjo');Lyd.vann();si('Du lener deg over gjerdet og fyller bøtta med sjøvann.')},horn:()=>si('Sjøvann i et drikkehorn er en fornærmelse.')}}],
aapning(igjen){nullstillOrm();delete S.f.tapt;if(igjen){bolger();return si('Velkommen tilbake. Tåka ligger fortsatt tett.')}si('');const a=()=>{tell('start');lukk();bolger();si('Det er stille. Ilden er gått ut, og i høysetet sitter ingen.')};
  $('#ark').className='frihet';
  $('#ark').replaceChildren(el('div',{class:'frihetsbrev start'},el('img',{class:'merkelogo',src:'img/ulvulv.webp',alt:'UlvUlv'}),el('img',{class:'tegning',src:'img/strek-start.webp',alt:''}),el('h1',{},'Gjesten med ett øye'),
    el('p',{},'Det er påske i år 998. Der UlvUlv Scene en gang skal ligge, står et langhus på Åkra. I går kveld kom en gammel mann inn fra tåka og fortalte om kong Augvald og kong Ferking til alle sovnet.'),
    el('p',{},'Nå er alle borte. Døra er stengt med en slå du ikke får rikket, og tre guder ser på deg.'),
    el('p',{},'Ute i mørket våkner Midgardsormen. Den legger seg rundt huset og klemmer til, så du må skynde deg.'),
    el('p',{},'Trykk på gulvet for å gå, og på ting for å undersøke dem. Du har seks gullmynter, og hver av dem gir et hint.'),
    el('p',{class:'hvem',id:'hvem'},'Hvem vil du være?'),figurvalg()),kn('Stå opp',a,'hoved'));$('#ark').scrollTop=0;$('#slor').hidden=false},
hint(){const n=HINT.find(h=>!h[0]());if(!n)return;const vis=()=>{const k=mynter(),mer=S.hint<n.length-1;ark('Hint',myntrad(),...n.slice(1,1+S.hint).map(t=>el('p',{},t)),
  ...(!mer?[]:k?[el('p',{},k===1?'Du har én mynt igjen. Et hint koster én.':`Du har ${k} mynter igjen. Et hint koster én.`),el('div',{class:'rad'},kn(S.hint===0?'Gi meg et hint':S.hint===n.length-2?'Vis løsningen':'Et hint til',()=>{if(!mynter())return;S.hint++;S.brukt++;lagre();Lyd.mynt();tegnMynter();vis()},'hoved'))]
    :[el('p',{},'Alle myntene er brukt. Herfra må du klare deg selv.')]))};vis()}
});
// Første gang to ting hører sammen, viser spillet selv at ting kan kombineres. Koster ingen mynt
function visKombiner(){if(!BANE.par.every(har)||f('vistpar'))return;S.f.vistpar=1;lagre();const v=()=>ark('Ting kan kombineres',el('div',{class:'kombi','aria-hidden':'true'},bilde('staal'),el('b',{},'+'),bilde('flint')),el('p',{},'Noen av tingene du finner, kan brukes sammen. Trykk på den ene i sekken, og så på den andre.'),el('p',{},'Prøv med ildstålet og flinten.'));
  if(!apent())return v();const t=setInterval(()=>{if(!apent()){clearInterval(t);v()}},200)}
function rekke(){if(!f('rekke')){sett('rekke');Lyd.funn()}lesPinne()}
function ku(t){ark('Kua',naer('ku'),el('p',{},t))}
function tafl(){gateTafl(()=>{sett('tafl');kvister()})}
function vad(){gateVad(()=>{lukk();sett('hammeren');finn('hammer');si('Vannet i skåla blir stille. På bunnen ligger en jernskive med en hammer i sølv.')})}
function lyre(){gateLyre([5,2,3,1,4],f('kiste'),()=>{lukk();sett('kiste');finn('horn');si('Lokket på skipskista har sprunget opp av seg selv. Oppi lå et drikkehorn med bronsebeslag.')})}
function tonner(){if(har('mjod')||f('ravnen'))return si('Tønnene er tappet for det du trenger.');gateTonner(har('horn'),'ᚢᛚᚠᛦ',()=>{lukk();mist('horn');finn('mjod');Lyd.funn();si('Mjøden skummer over kanten. Den lukter honning, lyng og torden.')})}
function doer(){if(f('slaa'))return navnet();gateSlaa(MERKER.filter(har),MERKER,()=>{MERKER.forEach(mist);sett('slaa');navnet()})}
function navnet(){gateOrd('Stemmen utenfor',['Slåen er borte, men døra er fortsatt stengt. På den andre sida står noen og puster i tåka.','«Tre prøver har du bestått, og nå vet jeg hvem du er. Skriv med fire runer hvem jeg er.»'],['ᛅᚢᚠᛒᛁ','ᛚᚱᚦᚴᛏ','ᛁᚢᛋᛅᚱ','ᚱᛦᚾᛏᛋ'],'ᚢᚦᛁᚾ','Si navnet','Det blir stille. Så ler noen lavt.',seier)}
// Sjøen ute, lavt. Nettleseren slipper først lyd til etter et trykk
function bolger(){const a=()=>{if(hav||S.stille)return;hav=Sus(true);let n=0;const gang=()=>{hav?.styrke(S.stille||document.hidden||S.plate?0:.02+.014*Math.sin(n++*.7))};gang();setInterval(gang,1500)};a();addEventListener('pointerup',a)}
function seier(){lukk();laast=true;sett('dor');slipp=performance.now();Lyd.seier();tell('ferdig',{tid:Math.round(S.press||S.tid),hint:S.brukt});si('Ormen slipper taket, og døra glir opp. Det står ingen der, men i graset ligger spor etter en stav, og to ravner letter mot nord.');setTimeout(()=>gaa(236,176,()=>{retning='opp';setTimeout(()=>$('#svart').classList.add('paa'),1500);setTimeout(()=>{S.f.ute=1;lagre();slutt();$('#svart').classList.remove('paa')},2700)}),1600)}
function slutt(){const q=S.press||S.tid,m=Math.floor(q/60),s=Math.floor(q%60);$('#ark').className='frihet';
  $('#ark').replaceChildren(el('div',{class:'frihetsbrev'},el('img',{class:'merkelogo',src:'img/ulvulv.webp',alt:'UlvUlv'}),el('img',{class:'tegning',src:'img/strek-slutt.webp',alt:''}),el('h1',{},'Du besto gudenes prøver'),
    el('p',{},'Tåka har lettet over Karmsundet. På Avaldsnes våkner kong Olav og spør etter en gammel gjest som ingen har sett gå.'),el('p',{},'Du vet hvem han var. Det er best å holde det for seg selv.'),
    el('dl',{},el('div',{},el('dt',{},'Tid'),el('dd',{},`${m}:${String(s).padStart(2,'0')}`)),el('div',{},el('dt',{},'Hint brukt'),el('dd',{},String(S.brukt)))),rune('ᚢᛚᚠᛦ·ᚢᛚᚠᛦ','span','band')),
    el('div',{class:'rad',style:'justify-content:center'},kn('Hva er sant?',kilder),kn('Spill på nytt',()=>{$('#slor').hidden=true;$('#ark').className='';omstart()},'hoved')));$('#ark').scrollTop=0;$('#slor').hidden=false}
function kilder(){$('#ark').className='frihet';const h=t=>el('h3',{},t),p=t=>el('p',{},t);
  $('#ark').replaceChildren(el('div',{class:'papir kilder'},el('h2',{},'Hva er sant?'),
    h('Fra sagaene'),p('Snorre forteller at Olav Tryggvason feiret på Avaldsnes, og at en gammel, enøyd mann med sid hatt kom på besøk. Han fortalte om Augvald, som blotet til ei ku og falt i slag mot kong Varin. Han ga kokkene to feite kjøttstykker og ble borte. Kongen lot maten kaste, for han skjønte at det var Odin.'),
    p('I påsken 998 kom trollmannen Eyvind Kelda til øya. Tåka han laget, rammet ham selv, og kongen lot ham drukne på et skjær.'),p('I diktet Grimnesmål vader Tor hver dag over Kormt. Kormt er det gamle navnet på Karmøy, og mange mener at det er Karmsundet han vader.'),
    h('Fra sagnene'),p('Kong Ferking på Ferkingstad skal ha danset rundt en gullkalv med fem, seks hundre mann og gravd den ned. Striden med Augvald endte på Stavasletta, mellom Åkrasanden og Ferkingstad. To steiner der kalles Skjoldmøyene etter døtrene som sprang i elva. Sagnet ble først skrevet ned rundt år 1700.'),
    h('Fra jorda'),p('I Storhaug ved Avaldsnes ble en stormann gravlagt i et skip i år 779. Med seg hadde han spillebrikker av rav og glass, ildstål og flint, våpen og en armring av gull. I Flagghaugen lå en halsring av gull på rundt 600 gram. De fem dårlige jomfruer står fortsatt på Norheim ved Karmsund bru. De er opptil fem meter høye, og veggteppet er tegnet etter bilder av dem.'),p('På garden på Avaldsnes ble det kokt salt, og kvistruner er en ekte måte å skjule runer på. Rekka på steinen er den med seksten runer, som ble brukt i vikingtiden.'),
    h('Diktet til spillet'),p('Midgardsormen hører til i den norrøne mytologien. Den ligger i havet rundt hele verden og er fienden til Tor, men at den kom til Åkra, er dikt.'),p('Langhuset på Åkra, prøvene, tonene, sporene på kartet og drikken i tønnene. Runene er tilpasset norsk i dag, så skrivemåten er ikke alltid den de brukte.')),
    el('div',{class:'rad',style:'justify-content:center'},kn('Tilbake',slutt,'hoved')));$('#ark').scrollTop=0}
// Første punkt som ikke er gjort, gir hintet. Siste tekst er løsningen.
const HINT=[
[()=>f('benk'),'Runene er nøkkelen til det meste her. Noen har sittet og skåret.','Undersøk arbeidsbenken. Der ligger en runepinne.'],
[()=>f('rekke'),'Pinnen har lydene, men ikke tegnene. Hvor er tegnene?','Trykk på pinnen i sekken, og så på runesteinen.','Runepinnen og runesteinen har like mange tegn i hver rad. Første rune er F, andre er U, tredje er TH.'],
[()=>f('ild'),'Gryta trenger ild, og ild trenger stål og stein.','Ildstålet er i kappene, flinten ligger ved runesteinen. Slå dem sammen, og bruk gloa på gryta.'],
[()=>f('tonne'),'Du må ha noe å bære vann i.','Se bak vanntønna under gudebildene.'],
[()=>f('salt')||f('kysalt'),'Hva blir igjen når sjøvann koker bort?','Fyll bøtta ved flettegjerdet, og hell sjøvannet i gryta over ilden.'],
[()=>f('kysalt'),'Det er et dyr bak den innerste døra, og hun savner noe.','Gi saltet til kua.'],
[()=>f('skuff'),'Guden med kornet har skrevet hva han vil ha.','Runene er MIULK.','Bruk bøtta på kua, og hell melka i skåla på steinalteret.'],
[()=>f('ferkingord'),'Noe spratt opp da Frøy fikk melka.','Se i kista med skuffer, ved siden av steinalteret.'],
[()=>f('kalven'),'Gå til øya i tre på bordet. Ferking og trellen gikk i hver sin rette linje, og du kan spenne en snor for hver av dem.','Hans egen gard er Ferkingstad. Spenn den ene snora fra Avaldsnes dit, og den andre fra Åkra til Kopervik.','Avaldsnes er nålen øverst til høyre og Ferkingstad den nest nederste. Åkra er nålen på vestkysten rett over Ferkingstad, og Kopervik ligger på østsida. Pek der snorene krysser.'],
[()=>f('syn'),'Guden med hammeren vader et sund. Sundet får plass i ei skål.','Hell sjøvann fra flettegjerdet i bronseskålene på scenen.'],
[()=>f('hammeren'),'Vannet følger et fast mønster: 1, 2, 3, 2. Det lønner seg av og til å gå fram og tilbake mellom to steiner for å treffe rett vannstand.','Begynn på den andre steinen fra venstre nederst. Gå til venstre, til høyre og til venstre igjen, og så opp langs venstre kant.','Fra den andre steinen nederst: venstre, høyre, venstre, opp, opp, opp, høyre, høyre, høyre, ned, høyre, opp, opp, opp.'],
[()=>f('teppe'),'Seks ruter på bordet ved døra forteller et sagn. Gjesten har alt fortalt det.','Trykk på høysetet og les. Det begynner med uvennskapet og slutter med haugene. Kongen blotet alltid før han gikk i slag.','Gjestebudet, kua, slaget ved sjøen, kongen som ligger død, døtrene i elva, haugene.'],
[()=>f('jern'),'Runene i teppet er et ord. Jernkista vil ha et ord.','Still inn ᚼᛅᚢᚴᛅᛦ på jernkista ved døra. Det betyr hauger.'],
[()=>f('streng'),'Strengen hører til et instrument.','Bruk strengen på lyren på scenen.'],
[()=>f('kiste'),'Fem jomfruer ved sundet. Har du sett på veggen ved scenen?','Veggteppet viser fem steiner. Den høyeste er den tykkeste strengen. Begynn ved sola, og gå mot venstre.','Spill streng 5, 2, 3, 1, 4.'],
[()=>f('kongen'),'Spillebrettet mangler en konge.','Bruk kongebrikken på spillebrettet.'],
[()=>f('tafl'),'Veien ut går nedover på høyre side, men ravbrikkene står i den. De må flyttes bort én etter én, og da må kongen vike plassen sin litt.','Flytt kongen ett hakk opp, til D3. Nå kan ravbrikkene gå gjennom raden i midten og ned i hjørnet rundt C4 og C5.','Kongen til D3. E5 til E4, C4, C5. F5 til G5. F6 til F5, E5, E4, C4. Kongen til D4, E4, E5, F5, F7 og G7.'],
[()=>har('mjod')||f('ravnen'),'Tegnene under spillebrettet er kvistruner. Pinnen forteller hvordan de leses, og ættene telles bakfra.','Tre kvister til venstre er den første raden på steinen, én er den siste. Det første tegnet er altså den andre runen i første rad.','Tapp tønnene i rekkefølgen ᚢ ᛚ ᚠ ᛦ. Du trenger hornet fra skipskista.'],
[()=>f('ravnen'),'Hvem av gudene vil ha mjød?','Gi hornet til gudebildet med spydet.'],
[()=>f('slaa'),'Runene over hullene er de tre første i rekka. Hver av dem begynner et gudenavn.','Frøy, Odin og Tor. O skrives som u.','Kalven til venstre, ravnen i midten og hammeren til høyre.'],
[()=>f('dor'),'Ett øye, sid hatt, spyd og to ravner. Hvem er gjesten?','Odin. Husk at o skrives som u, og d som th.','Still inn ᚢᚦᛁᚾ.']];
