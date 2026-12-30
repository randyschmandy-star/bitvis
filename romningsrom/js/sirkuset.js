// Rom: Sirkuset.
// Løsning, lys: sekk → mais → popkornmaskin → popkorn → elefanten → nøkkel → vogna → rød nese → Pompom, lik plakaten → ball → selen → lyspære → lyskasterne, koble ledningene.
// Billett: apen, trom det samme → tryllestav → kanonen → billett. Staven på flosshatten gir bare en kanin. Døra trenger lys og billett.
{
const PLAKAT=[1,2,2,0];
const plakaten=()=>{ark(`<h1>Kveldens klovn</h1>${klovnSvg(PLAKAT)}`);si('En plakat av klovnen Pompom. Se nøye på ansiktet!')};
const sminke=()=>klovnespeil({intro:'Pompom vil se ut som på plakaten. Husker du ansiktet?',riktig:PLAKAT,feil:'Ikke helt likt. Se på plakaten en gang til.',ok(){sett('klovn');Lyd('seier');finn('ball','Pompom ler så hatten hopper! Du fikk en ball.')}});
const tromme=()=>gjenta({navn:'Apens trommer',intro:'Apen trommer på fire trommer. Gjør det samme som apen!',rekke:[2,2,0,3,1],bra:'Uh uh! Bra! En til.',feil:'Apen rister på hodet. Se en gang til.',ok(){sett('ape');finn('stav','Uh uh, ah ah! Apen danser og gir deg en tryllestav.')}});
const lyset=()=>ledninger({intro:'Dra hver ledning til samme farge, så får lampene strøm.',feil:'Bzzt! Fargene må være like.',ok(){sett('lys');Lyd('seier');si('Alle lysene er på! Nå kan forestillingen begynne.')}});
ROMLISTE.push({
  id:'romningsrom-sirkus',sett:'sirkus',ver:2,navn:'Sirkuset',katt:'Tarzan',premie:'klovn',ferdig:'Du kom deg ut av sirkusteltet.',
  intro:'Sirkusteltet er mørkt og lukket. Få fart på forestillingen, og finn en billett ut!',velkommen:'Teltet er mørkt. Vi trenger lys og en billett for å komme ut!',
  start:()=>({x:170,y:290,v:1.6,sekk:[],valgt:null,f:{},klovn:[0,0,0,0]}),
  vegg:[[200,32],[900,32],[1064,150],[1064,420],[900,538],[200,538],[36,420],[36,150]],
  ting:{mais:{navn:'Maisen',en:'en maiskolbe'},popkorn:{navn:'Popkornet',en:'popkorn'},vognnokkel:{navn:'Vognnøkkelen',en:'en nøkkel'},nese:{navn:'Nesen',en:'en rød nese'},ball:{navn:'Ballen',en:'en ball'},paere:{navn:'Lyspæra',en:'en lyspære'},stav:{navn:'Tryllestaven',en:'en tryllestav'},billett:{navn:'Billetten',en:'en billett'},skall:{navn:'Bananskallet',en:'et bananskall'}},
  objekter:[
    {navn:'Teltdør',x:42,y:285,w:16,h:100,foran:14,flat:1,dx:-4,naar:()=>!f('dor'),bilde:()=>f('lys')?'dor1':'dor0',verb:()=>'Åpne',feil:'Døra vil bare ha en billett.',se:()=>si(f('lys')?'Grønt lys! Døra vil ha en billett.':'Døra er mørk. Den trenger lys og en billett.'),bruk:{billett(){if(!f('lys')){Lyd('feil');return si('Det er for mørkt til å lese billetten. Få på lyset først!')}mist('billett');vunnet()}}},
    {x:42,y:285,r:1,flat:1,dx:-4,bilde:()=>'apning',naar:()=>f('dor')},
    {navn:'Plakat',x:238,y:58,w:44,h:40,bilde:()=>'plakat',verb:()=>'Se',se:()=>plakaten()},
    {navn:'Sminkebord',x:332,y:56,w:78,h:38,bilde:()=>'sminkebordTomt',verb:()=>'Se',se:()=>si('Pudder og glitter. Men esken til klovnenesen er tom!')},
    {navn:'Popkornmaskin',x:428,y:66,w:44,h:54,bilde:()=>f('pop')?'popmaskinFull':'popmaskin',verb:()=>'Se',feil:'Det blir ikke popkorn av det.',se:()=>si(f('pop')?'Mmm, det lukter smør.':'Maskinen er tom. Hva lager man popkorn av?'),bruk:{mais(){sett('pop');mist('mais');Lyd('surr');finn('popkorn','Popp, popp, popp! Varmt popkorn.')}}},
    {navn:'Sekk',x:500,y:62,r:21,bilde:()=>'sekk',verb:()=>'Ta',se(){if(har('mais')||f('pop'))return si('Du trenger ikke mer mais.');finn('mais','En sekk full av mais. Du tok en kolbe.')}},
    {navn:'Tribune',x:640,y:58,w:174,h:42,bilde:()=>'tribune',verb:()=>'Sitt',se:()=>si('Alle plassene er tomme. Du klapper for deg selv.')},
    {navn:'Løve',x:796,y:66,w:70,h:56,bilde:()=>'love',verb:()=>'Hils',feil:'Løven vil ikke ha det. Den vil bare ha skryt.',se:()=>si('Rooar! Løven er egentlig litt redd for mørket.')},
    {navn:'Vogn',x:884,y:70,w:68,h:56,bilde:()=>f('vogn')?'vognApen':'vogn',verb:()=>f('vogn')?'Se':'Åpne',feil:'Det passer ikke i låsen på vogna.',se:()=>si(f('vogn')?'Kostymer, parykker og én stor sko.':'Vogna er låst med hengelås.'),bruk:{vognnokkel(){sett('vogn');mist('vognnokkel');Lyd('apne');finn('nese','Vogna gikk opp! Mellom kostymene lå det en rød nese.')}}},
    {navn:'Elefant',x:976,y:174,r:33,bilde:()=>'elefant',verb:()=>'Hils',feil:'Elefanten rister på hodet. Den vil ha noe som lukter smør.',se(){Lyd('hoho');si(f('elefant')?'Tuuut! Elefanten er mett og glad.':'Tuuut! Elefanten er sulten. Den har en nøkkel rundt halsen.')},bruk:{popkorn(){sett('elefant');mist('popkorn');Lyd('hoho');finn('vognnokkel','Tuuut! Elefanten spiste alt popkornet og ga deg nøkkelen.')}}},
    {navn:'Kanon',x:1008,y:285,w:68,h:48,bilde:()=>'kanon',verb:()=>'Se',feil:'Kanonen gjør ingenting. Her trengs det magi.',se:()=>si(f('kanon')?'Det ligger konfetti over hele gulvet.':'En sirkuskanon. Det sitter noe fast langt inni den!'),bruk:{stav(){sett('kanon');mist('stav');Lyd('seier');finn('billett','Abrakadabra, pang! Ut fløy konfetti og en billett.')}}},
    {navn:'Vekter',x:1010,y:372,w:62,h:24,bilde:()=>'vekter',verb:()=>'Løft',se:()=>si('Oi! Vektene er laget av papp.')},
    {navn:'Enhjuling',x:956,y:440,w:44,h:32,bilde:()=>'sykkel',verb:()=>'Prøv',se:()=>si('Vingle, vingle, dunk! Det var vanskelig.')},
    {navn:'Horn',x:822,y:506,w:72,h:28,bilde:()=>'hornrad',verb:()=>'Spill',se(){Lyd('hoho');si('Tut! Tut! Selen holder seg for ørene.')}},
    {navn:'Sel',x:712,y:484,r:30,bilde:()=>f('sel')?'selBall':'sel',verb:()=>'Hils',feil:'Selen snur seg bort. Den vil leke med noe rundt.',se:()=>si(f('sel')?'Selen balanserer ballen på nesen.':'Selen balanserer en lyspære! Den vil heller ha noe som spretter.'),bruk:{ball(){sett('sel');mist('ball');Lyd('bit');finn('paere','Selen tok ballen og ga deg lyspæra!')}}},
    {navn:'Lyskastere',x:570,y:514,w:110,h:24,bilde:()=>f('lys')?'lys2':f('paere')?'lys1':'lys0',verb:()=>f('paere')&&!f('lys')?'Koble':'Se',feil:'Det lyser ikke.',se(){if(f('lys'))return si('Fem sterke lys. Hele teltet skinner!');if(f('paere'))return lyset();si('En av lampene mangler pære.')},bruk:{paere(){sett('paere');mist('paere');Lyd('bit');lyset()}}},
    {navn:'Sjongleballer',x:466,y:508,r:16,bilde:()=>'kasteballer',verb:()=>'Kast',se:()=>si('En, to, tre, og alle falt i gulvet.')},
    {navn:'Trapes',x:372,y:512,w:68,h:24,bilde:()=>'trapes',verb:()=>'Se',se:()=>si('Trapesen er tatt ned. Den skal pusses.')},
    {navn:'Flosshatt',x:266,y:486,r:28,bilde:()=>f('hatt')?'hattKanin':'hatt',verb:()=>'Se',feil:'Ingenting skjer. Her trengs det magi.',se:()=>si(f('hatt')?'Kaninen gumler på en gulrot.':'En tom trollmannshatt. Eller er den tom?'),bruk:{stav(){sett('hatt');Lyd('funn');si('Abrakadabra! En kanin! Men ingen billett. Prøv staven et annet sted.')}}},
    {navn:'Ape',x:140,y:420,r:21,bilde:()=>f('ape')?'apeGlad':'ape',verb:()=>f('ape')?'Hils':'Tromme',feil:'Apen kaster det tilbake. Den vil heller tromme.',se(){f('ape')?si('Apen klapper seg på magen.'):tromme()}},
    {navn:'Pompom',x:550,y:285,r:25,bilde:()=>f('klovn')?'klovn':'klovnTrist',verb:()=>f('nesepaa')&&!f('klovn')?'Smink':'Snakk',feil:'Snufs! Det hjelper ikke. Jeg mangler jo nesen min.',se(){if(f('klovn'))return si('Hihi! Takk for hjelpen!');if(f('nesepaa'))return sminke();si('Snufs! Nesen min er låst inne i vogna.')},bruk:{nese(){sett('nesepaa');mist('nese');Lyd('bit');sminke()}}},
    {navn:'Tarzan',x:370,y:400,r:20,puster:1,bilde:()=>'tarzan',verb:()=>'Klapp',se(){Lyd('purr');si('Tarzan øver på å være løve.')}},
    {navn:'Bananskall',x:720,y:190,r:10,flat:1,naar:()=>!f('skall'),bilde:()=>'skall',verb:()=>'Ta',se(){sett('skall');finn('skall','Et bananskall. Godt at ingen skled på det!')}}
  ],
  tegnOver(){if(!f('lys'))morke(.3)},
  hint(){
    if(har('billett')&&f('lys'))return['ut','Du har billett, og lyset er på!','Bruk billetten på teltdøra.'];
    if(har('mais'))return['pop','Hva lager man av mais på sirkus?','Bruk maisen i popkornmaskinen.'];
    if(har('popkorn'))return['elefant','Hvem er stor og sulten?','Gi popkornet til elefanten.'];
    if(har('vognnokkel'))return['vogn','Noe på hjul er låst.','Bruk nøkkelen på den røde vogna.'];
    if(har('nese'))return['nese','Hvem ser trist ut uten nese?','Gi nesen til klovnen midt i ringen.'];
    if(f('nesepaa')&&!f('klovn'))return['sminke','Plakaten viser hvordan Pompom skal se ut.','Se på plakaten oppe til venstre, og smink klovnen likt.','Blå hatt, rosa hår, hjerter på kinnene og et vanlig smil.'];
    if(har('ball'))return['sel','Hvem liker å balansere?','Gi ballen til selen.'];
    if(har('paere'))return['paere','En lampe er tom.','Bruk pæra på lyskasterne.'];
    if(f('paere')&&!f('lys'))return['lys','Ledningene ved lyskasterne er løse.','Gå til lyskasterne og koble farge til farge.'];
    if(har('stav'))return['stav','Noe sitter fast langt inni noe.','Bruk tryllestaven på kanonen til høyre.'];
    if(!f('klovn')||!f('sel'))return['sekk','Elefanten er sulten. Hva spiser man på sirkus?','Ta mais fra sekken øverst.'];
    return['ape','Apen vil ha noen å tromme med.','Se på apen, og trykk på de samme fargene.','Rekka er grønn, grønn, rød, blå, gul.'];
  }
});
}
