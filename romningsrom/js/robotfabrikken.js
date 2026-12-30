// Rom: Robotfabrikken.
// Løsning: verktøytavla → skrutrekker → metallkassa → robotarm. Lageret, dytt kassene på plass → robothode, skraphaugen → antenne. I sekken: hode + antenne. Den gamle roboten → tomt batteri → laderen, tenn alle lysene → batteri. Oljefatet → olje → den rustne luka → hjul.
// Hode, armer, hjul og batteri på roboten → styr den til nøkkelen → døra.
{
const DELENE=['rhode','rarm','rhjul','rbatteri'],del=(id,flagg,t)=>function(){mist(id);sett(flagg);Lyd('bit');if(DELENE.every(n=>f(n))){Lyd('seier');si('Bip bop! Roboten er i live! Den vil hjelpe oss.')}else si(t)};
ROMLISTE.push({
  id:'romningsrom-robot',sett:'robot',navn:'Robotfabrikken',katt:'Tiko',premie:'rob15',ferdig:'Du bygde en robot, og den hjalp deg ut.',
  intro:'Nøkkelen ligger et sted der bare en robot kommer til. Bygg den ferdig!',velkommen:'En halvferdig robot står midt i fabrikken. Bare den kan hente nøkkelen!',
  start:()=>({x:170,y:285,v:1.6,sekk:[],valgt:null,f:{},siffer:[0,0,0]}),
  vegg:rektangel(),
  ting:{skru:{navn:'Skrutrekkeren',en:'en skrutrekker'},arm:{navn:'Robotarmene',en:'to robotarmer'},hode:{navn:'Hodet',en:'et robothode uten antenne'},antenne:{navn:'Antenna',en:'en antenne'},robothode:{navn:'Robothodet',en:'et ferdig robothode'},tomtbatteri:{navn:'Det tomme batteriet',en:'et tomt batteri'},batteri:{navn:'Batteriet',en:'et fulladet batteri'},olje:{navn:'Oljekanna',en:'ei oljekanne'},hjul:{navn:'Hjulene',en:'to robothjul'},dornokkel:{navn:'Dørnøkkelen',en:'nøkkelen til døra'}},
  kombiner:{'hode+antenne'(){mist('hode');mist('antenne');Lyd('surr');finn('robothode','Antenna sitter! Nå kan roboten høre oss.')}},
  objekter:[
    ...dora({feil:'Den passer ikke i døra.',se:()=>si('Ei tung ståldør. Den er låst.'),bruk:{dornokkel(){mist('dornokkel');vunnet()}}}),
    gjemt('Verktøytavle',118,54,[86,32],'verktoytavle','verktoytavleTom','tavle','Ta','skru','En skrutrekker! Den passer til skruer med kryss.','Resten av verktøyet er skrudd fast.'),
    {navn:'Metallkasse',x:226,y:62,w:58,h:48,bilde:()=>f('kasse')?'kasseApen':'kasse',verb:()=>'Se',feil:'Lokket er skrudd fast.',se:()=>si(f('kasse')?'Kassa er tom.':'Lokket er skrudd fast med fire skruer.'),bruk:{skru(){mist('skru');sett('kasse');Lyd('krra');finn('arm','Skru, skru, skru! I kassa lå det to robotarmer.')}}},
    {navn:'Lager',x:366,y:62,w:128,h:48,bilde:()=>'lager',verb:()=>f('lager')?'Se':'Rydd',se(){if(f('lager'))return si('Alle kassene står på plass.');dyttekasser({navn:'Lageret',intro:'Dytt alle kassene til de røde ringene. Du kan ikke dra dem.',kart:['########','##....##','##.#.KM#','#..KK..#','#..M.S.#','##.M#.##','########'],bildeH:'jente0',kasse:'<rect x="-22" y="-22" width="44" height="44" rx="5" fill="#D9A066"/><path d="M-22 -6H22M-22 8H22" stroke="#8F5226"/>',ok(){sett('lager');finn('hode','Orden på lageret! Innerst lå det et robothode.')}})}},
    pynt('Skjermer',504,56,[90,38],'skjermer','Se','Kurven går opp. Det betyr sikkert noe bra.'),
    pynt('Strømskap',592,64,[40,52],'kontakt','Se','Farlig! Her er det sterk strøm. Jeg holder meg unna.'),
    {navn:'Lader',x:680,y:64,w:58,h:56,bilde:()=>f('ladet')?'laderPaa':'lader',verb:()=>f('ladning')&&!f('ladet')?'Lad':'Se',feil:'Det kan ikke lades.',se(){if(f('ladet'))return si('Laderen er ferdig.');if(!f('ladning'))return si('En lader til store batterier. Den er tom.');this.gaate()},gaate(){lysnett({navn:'Laderen',intro:'Få alle rutene til å lyse! Hver knapp snur også naboene sine.',n:3,felt:'lysene',start:[0,1,0,0,1,1,0,1,0],ok(){sett('ladet');finn('batteri','Batteriet er fullt av strøm!')}})},bruk:{tomtbatteri(){mist('tomtbatteri');sett('ladning');this.gaate()}}},
    gjemt('Skraphaug',796,64,[90,56],'skrap','skrap','skrap','Let','antenne','Under alt skrotet fant jeg en antenne!','Bare bulker og rust igjen.'),
    pynt('Gassflasker',910,56,[68,38],'gasflasker','Se','De er til sveising. Ikke noe for meg.'),
    pynt('Lekerobot',1008,66,[52,50],'lekerobot','Prat','Bip! Jeg er bare en leke, sier den.'),
    {navn:'Rusten luke',x:1026,y:180,w:52,h:62,v:90,bilde:()=>f('luke')?'lukeApen':'luke',verb:()=>'Dra',feil:'Luka er rusten og sitter fast.',se:()=>si(f('luke')?'Luka går lett nå. Den er tom.':'Uff! Luka er så rusten at den ikke rikker seg.'),bruk:{olje(){mist('olje');sett('luke');Lyd('apne');finn('hjul','Litt olje, og luka gled opp! Der lå det to hjul.')}}},
    pynt('Presse',1024,300,[56,72],'presse','Se','Dunk! Den lager flate ting. Hold fingrene unna.',{v:90}),
    pynt('Truck',950,484,[80,54],'truck','Tut','Tut tut! Trucken er fri for strøm.'),
    gjemt('Oljefat',846,506,24,'oljefat','oljefatTom','olje','Fyll','olje','Jeg fylte ei kanne med olje.','Det drypper bare litt.'),
    gjemt('Gammel robot',756,500,[52,58],'gammelrobot','gammelrobot','gammel','Let','tomtbatteri','Den gamle roboten har et batteri i ryggen. Men det er tomt.','Den gamle roboten sover for alltid.'),
    pynt('Datamaskin',636,508,[86,48],'datamaskin','Skriv','Hallo, verden! skrev jeg.'),
    pynt('Verktøykasse',524,512,[58,40],'verktoy','Let','Denne er full av skruer. Ingen av dem passer.'),
    pynt('Esker',420,508,[78,50],'esker','Let','Reservedeler til en brødrister.'),
    pynt('Papirkurv',326,512,18,'kurv','Let','Tegninger av roboter med seks armer.'),
    {navn:'Robot',x:560,y:270,w:78,h:78,bilde:()=>'rob'+DELENE.reduce((q,n,i)=>q+(f(n)?1<<i:0),0),verb:()=>DELENE.every(n=>f(n))?'Styr':'Se',feil:'Det er ikke en robotdel.',se(){const m=DELENE.filter(n=>!f(n)).length;if(m)return si(m===4?'Roboten mangler hode, armer, hjul og batteri.':m===1?'Bare én del igjen nå!':'Roboten er ikke ferdig ennå.');robotkode({intro:'Lag en lang vei med piler, så roboten finner nøkkelen.',brett:['R.#....','..#.##.','#.#.#..','....#.#','.##...#','....#.K'],maks:18,bildeR:'rob15',bildeK:'i_dornokkel',krasj:'Bang! Der er det ikke vei.',ikkeframme:'Roboten kom ikke helt fram.',ok(){sett('hentet');finn('dornokkel','Roboten hentet nøkkelen. Takk, robot!')}})},bruk:{robothode:del('robothode','rhode','Hodet sitter på plass. Hei, du!'),hode(){Lyd('feil');si('Hodet må ha en antenne først.')},arm:del('arm','rarm','Klikk! Nå har den armer.'),hjul:del('hjul','rhjul','Hjulene triller fint.'),batteri:del('batteri','rbatteri','Batteriet passer i magen.'),tomtbatteri(){Lyd('feil');si('Batteriet er tomt. Det må lades.')}}},
    {navn:'Samlebånd',x:800,y:404,w:210,h:42,bilde:()=>'baand',verb:()=>'Se',se:()=>si('Samlebåndet står stille. Det er visst lørdag.')},
    katten('Tiko',130,470,'Tiko tror at robotene er rare hunder.')
  ],
  hint(){
    if(har('dornokkel'))return['ut','Roboten klarte det!','Bruk nøkkelen på døra.'];
    if(DELENE.every(n=>f(n)))return['styr','Roboten er klar til å hente nøkkelen.','Gå til roboten og lag en vei med piler.','Følg veien med fingeren først, og tell rutene.'];
    if(['robothode','arm','hjul','batteri'].some(har))return['sett','Noe i sekken hører til på roboten.','Bruk robotdelene på roboten midt i rommet.'];
    if(har('skru'))return['kasse','Hva er skrudd fast?','Bruk skrutrekkeren på metallkassa øverst.'];
    if(!f('tavle'))return['tavle','Vi trenger verktøy.','Ta skrutrekkeren fra tavla oppe til venstre.'];
    if(!f('lager'))return['lager','Det er rot på lageret.','Dytt kassene på plass på lageret øverst.','Tenk før du dytter en kasse inn til veggen. Der sitter den fast.'];
    if(!f('skrap'))return['skrap','I skrot kan det ligge skatter.','Let i skraphaugen øverst.'];
    if(har('hode')&&har('antenne'))return['antenne','To ting i sekken hører sammen.','Trykk på antenna og så på hodet i sekken.'];
    if(!f('olje'))return['olje','Noe er rustent og trenger hjelp.','Fyll olje ved oljefatet nederst.'];
    if(har('olje'))return['luke','Olje hjelper mot rust.','Bruk oljekanna på luka til høyre.'];
    if(!f('gammel'))return['gammel','Den gamle roboten trenger ikke batteriet sitt.','Let i den gamle roboten nederst.'];
    return['lad','Batteriet er tomt.','Bruk batteriet på laderen øverst.','I hver rad må alt lyse. Du kan begynne på nytt.'];
  }
});
}
