// Rom: Pyramiden.
// Løsning: solskiva midt i rommet vil ha tre juveler. Gul: krukke → fløyte → slangekurven.
// Blå: offerbord → oljelampe → den mørke veggen, finn par → ankh → sarkofagen, og veven → bandasje → mumien. Rød: matta → flis → mosaikken, lag speilbildet.
// Sett inn juvelene, snu ringene så fargene møtes → skarabé → døra.
{
const STEIN={rodstein:1,gulstein:2,blastein:4};
const antall=()=>Object.keys(STEIN).filter(k=>f(k)).length;
const ringene=()=>solringer({navn:'Solskive',intro:'Trykk på ringene for å snu dem. Fargene skal møtes.',ok(){sett('sol');Lyd('apne');finn('skarabe','Sola lyste opp! Ut kom en bille av stein.')}});
const juvel=n=>function(){sett(n);mist(n);Lyd('bit');if(antall()===3)return ringene();si(antall()===2?'To juveler er på plass. Nå mangler bare én.':'Juvelen passer! Det er to hull igjen.')};
const parene=()=>par({navn:'Bilder i veggen',intro:'Veggen er full av luker! Finn to og to som er like.',bra:'Et par! Finn resten også.',ok(){sett('par');Lyd('apne');finn('ankh','Alle parene! En luke gikk opp, og der lå en gullnøkkel.')}});
const mosaikken=()=>speilmosaikk({navn:'Mosaikk',intro:'Lag speilbildet på høyre side. Trykk på rutene for å bytte farge.',ok(){sett('mosaikk');Lyd('apne');finn('rodstein','Så fint! En rød juvel trillet ut av veggen.')}});
ROMLISTE.push({
  id:'romningsrom-pyramide',sett:'pyramide',ver:2,navn:'Pyramiden',katt:'Tiko',premie:'i_skarabe',ferdig:'Du kom deg ut av pyramiden.',
  intro:'Steindøra gled igjen bak deg! Finn de tre juvelene, og kom deg ut av pyramiden.',velkommen:'Solskiva midt i rommet mangler tre juveler. Finn dem!',
  start:()=>({x:180,y:285,v:1.6,sekk:[],valgt:null,f:{},ringer:[3,6,4],mosaikk:Array(20).fill(0)}),
  vegg:[[160,32],[940,32],[1064,156],[1064,414],[940,538],[160,538],[36,414],[36,156]],
  ting:{floyte:{navn:'Fløyta',en:'en fløyte'},gulstein:{navn:'Den gule juvelen',en:'en gul juvel'},blastein:{navn:'Den blå juvelen',en:'en blå juvel'},rodstein:{navn:'Den røde juvelen',en:'en rød juvel'},ankh:{navn:'Gullnøkkelen',en:'en gullnøkkel'},bandasje:{navn:'Bandasjen',en:'en bandasje'},flis:{navn:'Flisa',en:'en blå flis'},lampe:{navn:'Oljelampa',en:'en oljelampe'},skarabe:{navn:'Skarabeen',en:'en skarabé'},daddel:{navn:'Dadlene',en:'to dadler'}},
  objekter:[
    {navn:'Matte',x:760,y:205,w:80,h:52,flat:1,foran:-14,bilde:()=>f('matte')?'matteBrettet':'matte',verb:()=>f('matte')?'Se':'Løft',se(){if(f('matte'))return si('Bare sand under matta nå.');sett('matte');finn('flis','Under matta lå det en blå flis med en stjerne på.')}},
    {navn:'Steindør',x:42,y:285,w:16,h:100,foran:14,flat:1,dx:-4,naar:()=>!f('dor'),bilde:()=>'dor',verb:()=>'Dytt',feil:'Det passer ikke i hullet i døra.',se:()=>si('Døra rikker seg ikke. Hullet i den ser ut som en bille.'),bruk:{skarabe(){mist('skarabe');vunnet()}}},
    {x:42,y:285,r:1,flat:1,dx:-4,bilde:()=>'apning',naar:()=>f('dor')},
    {navn:'Papyrus',x:212,y:58,w:64,h:40,bilde:()=>'papyrus',verb:()=>'Les',se:()=>si('Her står det: Den som speiler, finner det røde.')},
    {navn:'Bildevegg',x:334,y:54,w:116,h:36,bilde:()=>f('lys')?'veggLys':'vegg',verb:()=>f('lys')&&!f('par')?'Let':'Se',feil:'Det hjelper ikke. Det er mørkt her.',se(){if(f('par'))return si('Et øye, en fugl og en sol. Så fine bilder!');if(f('lys'))return parene();si('Her er det for mørkt til å se bildene.')},bruk:{lampe(){sett('lys');mist('lampe');Lyd('krra');parene()}}},
    {navn:'Offerbord',x:462,y:60,w:78,h:42,bilde:()=>f('lampe')?'offerbordTomt':'offerbord',verb:()=>f('lampe')?'Se':'Ta',se(){if(f('lampe'))return si('Frukt til faraoen. Den er tusen år gammel. Æsj!');sett('lampe');finn('lampe','En oljelampe som brenner. Hvor er det mørkt?')}},
    {navn:'Vev',x:562,y:62,w:54,h:44,bilde:()=>f('vev')?'vevTom':'vev',verb:()=>f('vev')?'Se':'Ta',se(){if(f('vev'))return si('Bare noen tråder igjen.');sett('vev');finn('bandasje','En lang rull med bandasje! Hvem trenger den?')}},
    {navn:'Sarkofag',x:692,y:70,w:112,h:56,bilde:()=>f('sark')?'sarkofagApen':'sarkofag',verb:()=>f('sark')?'Hils':'Åpne',feil:'Mumien rister på hodet.',
      se(){si(f('mumie')?'Mumien vinker og legger seg til å sove igjen.':f('sark')?'En mumie! Bandasjen har løsnet på tærne. Den fryser.':'Sarkofagen er låst. Hullet ser ut som et kors med ring på.')},
      bruk:{ankh(){sett('sark');mist('ankh');Lyd('apne');si('Knirk! Det ligger en mumie her, og den er snill. Den fryser på tærne.')},bandasje(){if(!f('sark')){Lyd('feil');return si('Sarkofagen må åpnes først.')}sett('mumie');mist('bandasje');Lyd('hoho');finn('blastein','Mmm! Mumien ble varm på tærne og ga deg en blå juvel.')}}},
    {navn:'Krukke',x:808,y:62,r:20,bilde:()=>'krukkeA',verb:()=>'Let',se:()=>si('Tom. Bare et ekko: Hallo, hallo, hallo!')},
    {navn:'Søyle',x:878,y:66,r:23,bilde:()=>'soyle',verb:()=>'Se',se:()=>si('En søyle som bærer hele taket.')},
    {navn:'Kattestatue',x:986,y:172,w:46,h:54,bilde:()=>'kattestatue',verb:()=>'Hils',se:()=>si('En katt av stein. Den ligner litt på Tiko.')},
    {navn:'Kamel',x:1006,y:290,w:78,h:44,puster:1,bilde:()=>'kamel',verb:()=>'Klapp',feil:'Kamelen lukter på det og snur seg bort.',se:()=>si('Kamelen gjesper. Hvordan kom den inn hit?')},
    {navn:'Søyle',x:984,y:404,r:23,bilde:()=>'soyle',verb:()=>'Se',se:()=>si('Noen har risset inn navnet sitt: Kleopatra.')},
    {navn:'Sandhaug',x:866,y:506,w:66,h:40,bilde:()=>'sandhaug',verb:()=>'Grav',se:()=>si('Sand, sand og litt mer sand.')},
    {navn:'Mosaikk',x:748,y:506,w:70,h:46,bilde:()=>f('mosaikk')?'mosaikkHel':'mosaikk',verb:()=>f('flis')&&!f('mosaikk')?'Mal':'Se',feil:'Det er ikke en flis.',se(){if(f('mosaikk'))return si('Høyre og venstre side er helt like.');if(f('flis'))return mosaikken();si('En mosaikk. En av flisene mangler.')},bruk:{flis(){sett('flis');mist('flis');Lyd('bit');mosaikken()}}},
    {navn:'Krukke',x:640,y:510,r:20,bilde:()=>'krukkeC',verb:()=>'Let',se:()=>si('En edderkopp ser på deg med åtte øyne. Hei!')},
    {navn:'Krukke',x:586,y:512,r:20,bilde:()=>'krukkeB',verb:()=>'Let',se(){if(f('krukke'))return si('Krukka er tom nå.');sett('krukke');finn('floyte','Nederst i krukka lå det en fløyte.')}},
    {navn:'Kurv',x:466,y:506,r:23,bilde:()=>f('slange')?'kurvApen':'kurv',verb:()=>'Lytt',feil:'Ssss! Slangen vil ikke ha det.',se:()=>si(f('slange')?'Slangen danser videre uten musikk.':'Ssss! Det bor en slange i kurven. Den liker musikk.'),bruk:{floyte(){sett('slange');mist('floyte');Lyd('gitar');finn('gulstein','Slangen danset! Under den lå det en gul juvel.')}}},
    {navn:'Fakkel',x:370,y:518,r:12,bilde:()=>'fakkel',verb:()=>'Se',se:()=>si('Den sitter godt fast i gulvet.')},
    {navn:'Skorpion',x:270,y:502,r:17,bilde:()=>'skorpion',verb:()=>'Se',se:()=>si('En skorpion av gull. Puh, den er ikke levende!')},
    {navn:'Solskive',x:550,y:285,r:32,bilde:()=>'sol'+Object.entries(STEIN).reduce((s,[k,n])=>s+(f(k)?n:0),0),verb:()=>antall()===3&&!f('sol')?'Snu':'Se',feil:'Det passer ikke i hullene. De er laget til juveler.',se(){if(f('sol'))return si('Sola skinner midt inne i pyramiden.');if(antall()===3)return ringene();si('En sol av gull med tre hull: rødt, gult og blått.')},bruk:{gulstein:juvel('gulstein'),blastein:juvel('blastein'),rodstein:juvel('rodstein')}},
    {navn:'Tiko',x:200,y:400,r:20,puster:1,bilde:()=>'tiko',verb:()=>'Klapp',se(){Lyd('purr');si('I gamle dager var katter konger her. Tiko liker det.')}},
    {navn:'Dadler',x:830,y:380,r:10,flat:1,naar:()=>!f('daddel'),bilde:()=>'daddel',verb:()=>'Ta',se(){sett('daddel');finn('daddel','To søte dadler. Nam!')}}
  ],
  hint(){
    if(har('skarabe'))return['ut','Billen passer et sted.','Bruk skarabeen på steindøra.'];
    if(har('floyte'))return['floyte','Hvem liker musikk?','Bruk fløyta på kurven med slangen.'];
    if(har('lampe'))return['lampe','Hvor er det for mørkt til å se?','Bruk oljelampa på bildeveggen øverst.'];
    if(f('lys')&&!f('par'))return['par','Husk hvor bildene er.','Let på bildeveggen, og finn to og to like.'];
    if(har('ankh'))return['ankh','Gullnøkkelen er et kors med ring på.','Bruk gullnøkkelen på sarkofagen.'];
    if(har('bandasje')&&f('sark'))return['bandasje','Noen fryser på tærne.','Gi bandasjen til mumien.'];
    if(har('flis')||f('flis')&&!f('mosaikk'))return['flis','Flisa hører til på en vegg.','Bruk flisa på mosaikken.','Venstre side viser hvordan høyre side blir i speilet.'];
    if(['gulstein','blastein','rodstein'].some(har))return['juvel','Sola midt i rommet har tre hull.','Bruk juvelene på solskiva.'];
    if(antall()===3)return['ringer','Begynn med den ytterste ringen.','Når den ytterste er riktig, tar du den i midten, og så den innerste.'];
    if(!f('krukke'))return['krukke','Har du sett i alle krukkene?','Let i den blå krukka nederst.'];
    if(!f('matte'))return['matte','Hva ligger under matta?','Løft den fargerike matta.'];
    if(!f('lampe'))return['offer','Noe lyser på et bord.','Ta oljelampa på offerbordet.'];
    return['vev','Mumien mangler bandasje.','Ta rullen som ligger i veven.'];
  }
});
}
