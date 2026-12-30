// Rom: Pyramiden.
// Løsning: solskiva midt i rommet vil ha tre juveler. Gul: dadler → kamelen → fløyte → slangekurven.
// Blå: vev → bandasje. Offerbord → oljelampe → den mørke veggen, tegnene i riktig rekkefølge (sol, øye, fugl, slange, pyramide) → sarkofagen åpner seg → bandasjen til mumien. Rød: krukkene, sorter sanden → flis → mosaikken, tallbilde av en pyramide.
// Under matta står det hvordan solskiva skal dreies: høyre til 4, venstre til 10, høyre til 7 → skarabé → døra.
{
const STEIN={rodstein:1,gulstein:2,blastein:4};
const antall=()=>Object.keys(STEIN).filter(k=>f(k)).length;
const TEGNENE=[['fugl','Fugl'],['pyramide','Pyramide'],['sol','Sol'],['slange','Slange'],['oye','Øye']];
const skiva=()=>safehjul({navn:'Solskive',intro:f('matte')?'Drei solskiva slik det sto under matta. Trykk på knappen for hvert tall.':'Solskiva kan dreies. Men hvor langt, og hvilken vei?',sekvens:[[4,'h'],[10,'v'],[7,'h']],feil:'Grrr! Skiva spratt tilbake. Begynn på nytt.',bra:'Klikk! Det var riktig.',ok(){sett('sol');Lyd('apne');finn('skarabe','Sola lyste opp! Ut kom en bille av stein.')}});
const juvel=n=>function(){sett(n);mist(n);Lyd('bit');if(antall()===3)return skiva();si(antall()===2?'To juveler er på plass. Nå mangler bare én.':'Juvelen passer! Det er to hull igjen.')};
const veggen=()=>rekkefolge({navn:'Tegnene på veggen',intro:'Trykk på tegnene i riktig rekkefølge. Papyrusrullen vet den.',ting:TEGNENE.map(([k,n])=>[motiv(MOTIV[k]),n]),riktig:[2,4,0,3,1],feil:'Steinene knurrer. Det var feil rekkefølge.',ok(){sett('sark');Lyd('apne');si('Knirk! Lokket på sarkofagen gled opp helt av seg selv.')}});
const sanden=()=>fargeglass({navn:'Sand i krukker',intro:'Hell sanden til hver krukke bare har én farge. Du kan bare helle på samme farge eller i en tom krukke.',glass:[[0,1,2,3],[2,3,1,0],[1,0,3,2],[3,2,0,1],[],[]],ok(){sett('krukke');finn('flis','All sanden er sortert! Nederst i krukka lå det en blå flis.')}});
const mosaikken=()=>tallbilde({navn:'Mosaikk',intro:'Tallene sier hvor mange ruter på rad som skal være blå. Hva blir det?',bilde:['..##..','..##..','.####.','.####.','######','##..##'],felt:'mosaikk',farge:'#2F7FCB',ok(){sett('mosaikk');Lyd('apne');finn('rodstein','En pyramide! En rød juvel trillet ut av veggen.')}});
ROMLISTE.push({
  id:'romningsrom-pyramide',sett:'pyramide',ver:3,navn:'Pyramiden',katt:'Tiko',premie:'i_skarabe',ferdig:'Du kom deg ut av pyramiden.',
  intro:'Steindøra gled igjen bak deg! Finn de tre juvelene, og kom deg ut av pyramiden.',velkommen:'Solskiva midt i rommet mangler tre juveler. Finn dem!',
  start:()=>({x:180,y:285,v:1.6,sekk:[],valgt:null,f:{}}),
  vegg:[[160,32],[940,32],[1064,156],[1064,414],[940,538],[160,538],[36,414],[36,156]],
  ting:{daddel:{navn:'Dadlene',en:'to dadler'},floyte:{navn:'Fløyta',en:'en fløyte'},gulstein:{navn:'Den gule juvelen',en:'en gul juvel'},lampe:{navn:'Oljelampa',en:'en oljelampe'},bandasje:{navn:'Bandasjen',en:'en bandasje'},blastein:{navn:'Den blå juvelen',en:'en blå juvel'},flis:{navn:'Flisa',en:'en blå flis'},rodstein:{navn:'Den røde juvelen',en:'en rød juvel'},skarabe:{navn:'Skarabeen',en:'en skarabé'}},
  objekter:[
    {navn:'Matte',x:760,y:205,w:80,h:52,flat:1,foran:-14,bilde:()=>f('matte')?'matteBrettet':'matte',verb:()=>f('matte')?'Les':'Løft',se(){sett('matte');ark(`<h1>Under matta</h1>${regel(['Drei mot høyre til 4.','Drei mot venstre til 10.','Drei mot høyre til 7.'])}`);si('Under matta står det noe: Høyre til fire, venstre til ti, høyre til sju.')}},
    {navn:'Steindør',x:42,y:285,w:16,h:100,foran:14,flat:1,dx:-4,naar:()=>!f('dor'),bilde:()=>'dor',verb:()=>'Dytt',feil:'Det passer ikke i hullet i døra.',se:()=>si('Døra rikker seg ikke. Hullet i den ser ut som en bille.'),bruk:{skarabe(){mist('skarabe');vunnet()}}},
    {x:42,y:285,r:1,flat:1,dx:-4,bilde:()=>'apning',naar:()=>f('dor')},
    {navn:'Papyrus',x:212,y:58,w:64,h:40,bilde:()=>'papyrus',verb:()=>'Les',se(){ark(`<h1>Papyrusrullen</h1>${regel(['Sola står først.','Øyet kommer rett etter sola.','Slangen kommer rett før pyramiden.','Fuglen er ikke sist.'])}`);si('Rullen forteller om fem tegn. Hvilken rekkefølge har de?')}},
    {navn:'Bildevegg',x:334,y:54,w:116,h:36,bilde:()=>f('lys')?'veggLys':'vegg',verb:()=>f('lys')&&!f('sark')?'Trykk':'Se',feil:'Det hjelper ikke. Det er mørkt her.',se(){if(f('sark'))return si('Sol, øye, fugl, slange og pyramide. Så fine bilder!');if(f('lys'))return veggen();si('Her er det for mørkt til å se bildene.')},bruk:{lampe(){sett('lys');mist('lampe');Lyd('krra');veggen()}}},
    {navn:'Offerbord',x:462,y:60,w:78,h:42,bilde:()=>f('lampe')?'offerbordTomt':'offerbord',verb:()=>f('lampe')?'Se':'Ta',se(){if(f('lampe'))return si('Frukt til faraoen. Den er tusen år gammel. Æsj!');sett('lampe');finn('lampe','En oljelampe som brenner. Hvor er det mørkt?')}},
    {navn:'Vev',x:562,y:62,w:54,h:44,bilde:()=>f('vev')?'vevTom':'vev',verb:()=>f('vev')?'Se':'Ta',se(){if(f('vev'))return si('Bare noen tråder igjen.');sett('vev');finn('bandasje','En lang rull med bandasje! Hvem trenger den?')}},
    {navn:'Sarkofag',x:692,y:70,w:112,h:56,bilde:()=>f('sark')?'sarkofagApen':'sarkofag',verb:()=>f('sark')?'Hils':'Åpne',feil:'Mumien rister på hodet.',se(){si(f('mumie')?'Mumien vinker og legger seg til å sove igjen.':f('sark')?'En mumie! Den er snill, men den fryser på tærne.':'Lokket rikker seg ikke. Det går en strek herfra til bildeveggen.')},
      bruk:{bandasje(){if(!f('sark')){Lyd('feil');return si('Sarkofagen må åpnes først.')}sett('mumie');mist('bandasje');Lyd('hoho');finn('blastein','Mmm! Mumien ble varm på tærne og ga deg en blå juvel.')}}},
    {navn:'Krukke',x:808,y:62,r:20,bilde:()=>'krukkeA',verb:()=>'Let',se:()=>si('Tom. Bare et ekko: Hallo, hallo, hallo!')},
    {navn:'Søyle',x:878,y:66,r:23,bilde:()=>'soyle',verb:()=>'Se',se:()=>si('En søyle som bærer hele taket.')},
    {navn:'Kattestatue',x:986,y:172,w:46,h:54,bilde:()=>'kattestatue',verb:()=>'Hils',se:()=>si('En katt av stein. Den ligner litt på Tiko.')},
    {navn:'Kamel',x:1006,y:290,w:78,h:44,puster:1,bilde:()=>'kamel',verb:()=>'Klapp',feil:'Kamelen lukter på det og snur seg bort.',se:()=>si(f('kamel')?'Kamelen tygger og tygger.':'Kamelen ligger på noe! Den flytter seg bare for noe søtt.'),bruk:{daddel(){sett('kamel');mist('daddel');Lyd('steg');finn('floyte','Gomle, gomle! Kamelen flyttet seg. Under den lå det en fløyte.')}}},
    {navn:'Søyle',x:984,y:404,r:23,bilde:()=>'soyle',verb:()=>'Se',se:()=>si('Noen har risset inn navnet sitt: Kleopatra.')},
    {navn:'Sandhaug',x:866,y:506,w:66,h:40,bilde:()=>'sandhaug',verb:()=>'Grav',se:()=>si('Sand, sand og litt mer sand.')},
    {navn:'Mosaikk',x:748,y:506,w:70,h:46,bilde:()=>f('mosaikk')?'mosaikkHel':'mosaikk',verb:()=>f('flis')&&!f('mosaikk')?'Mal':'Se',feil:'Det er ikke en flis.',se(){if(f('mosaikk'))return si('Mosaikken er hel igjen.');if(f('flis'))return mosaikken();si('En mosaikk. En av flisene mangler.')},bruk:{flis(){sett('flis');mist('flis');Lyd('bit');mosaikken()}}},
    {navn:'Krukke',x:640,y:510,r:20,bilde:()=>'krukkeC',verb:()=>'Let',se:()=>si('En edderkopp ser på deg med åtte øyne. Hei!')},
    {navn:'Krukke',x:586,y:512,r:20,bilde:()=>'krukkeB',verb:()=>f('krukke')?'Se':'Hell',se(){f('krukke')?si('Fin, blå sand. Den renner mellom fingrene.'):sanden()}},
    {navn:'Kurv',x:466,y:506,r:23,bilde:()=>f('slange')?'kurvApen':'kurv',verb:()=>'Lytt',feil:'Ssss! Slangen vil ikke ha det.',se:()=>si(f('slange')?'Slangen danser videre uten musikk.':'Ssss! Det bor en slange i kurven. Den liker musikk.'),bruk:{floyte(){sett('slange');mist('floyte');Lyd('gitar');finn('gulstein','Slangen danset! Under den lå det en gul juvel.')}}},
    {navn:'Fakkel',x:370,y:518,r:12,bilde:()=>'fakkel',verb:()=>'Se',se:()=>si('Den sitter godt fast i gulvet.')},
    {navn:'Skorpion',x:270,y:502,r:17,bilde:()=>'skorpion',verb:()=>'Se',se:()=>si('En skorpion av gull. Puh, den er ikke levende!')},
    {navn:'Solskive',x:550,y:285,r:32,bilde:()=>'sol'+Object.entries(STEIN).reduce((s,[k,n])=>s+(f(k)?n:0),0),verb:()=>antall()===3&&!f('sol')?'Drei':'Se',feil:'Det passer ikke i hullene. De er laget til juveler.',se(){if(f('sol'))return si('Sola skinner midt inne i pyramiden.');if(antall()===3)return skiva();si('En sol av gull med tre hull: rødt, gult og blått.')},bruk:{gulstein:juvel('gulstein'),blastein:juvel('blastein'),rodstein:juvel('rodstein')}},
    {navn:'Tiko',x:200,y:400,r:20,puster:1,bilde:()=>'tiko',verb:()=>'Klapp',se(){Lyd('purr');si('I gamle dager var katter konger her. Tiko liker det.')}},
    {navn:'Dadler',x:830,y:380,r:10,flat:1,naar:()=>!f('daddel'),bilde:()=>'daddel',verb:()=>'Ta',se(){sett('daddel');finn('daddel','To søte dadler. Nam!')}}
  ],
  hint(){
    if(har('skarabe'))return['ut','Billen passer et sted.','Bruk skarabeen på steindøra.'];
    if(har('daddel'))return['daddel','Hvem vil ha noe søtt?','Gi dadlene til kamelen.'];
    if(har('floyte'))return['floyte','Hvem liker musikk?','Bruk fløyta på kurven med slangen.'];
    if(har('lampe'))return['lampe','Hvor er det for mørkt til å se?','Bruk oljelampa på bildeveggen øverst.'];
    if(f('lys')&&!f('sark'))return['vegg','Papyrusrullen forteller om tegnene.','Sola er først, og så kommer øyet. Pyramiden er sist.','Det er sol, øye, fugl, slange og pyramide.'];
    if(har('bandasje')&&f('sark'))return['bandasje','Noen fryser på tærne.','Gi bandasjen til mumien.'];
    if(har('flis'))return['flis','Flisa hører til på en vegg.','Bruk flisa på mosaikken.'];
    if(f('flis')&&!f('mosaikk'))return['mosaikk','Begynn med raden der alle seks er blå.','De to øverste radene har bare to blå, midt på.','Bildet blir en pyramide.'];
    if(['gulstein','blastein','rodstein'].some(har))return['juvel','Sola midt i rommet har tre hull.','Bruk juvelene på solskiva.'];
    if(antall()===3)return['skive','Noen har skrevet hvordan solskiva skal dreies.','Løft den fargerike matta og les.','Høyre til fire, venstre til ti og høyre til sju.'];
    if(!f('krukke'))return['krukke','Sanden i den blå krukka er blandet.','Hell sanden. Bruk de tomme krukkene til å få plass.'];
    if(!f('daddel'))return['ta','Kamelen vil ha noe søtt.','Ta dadlene på gulvet.'];
    if(!f('lampe'))return['offer','Noe lyser på et bord.','Ta oljelampa på offerbordet.'];
    return['vev','Mumien mangler bandasje.','Ta rullen som ligger i veven.'];
  }
});
}
