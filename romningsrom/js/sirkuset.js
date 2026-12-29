// Rom: Sirkuset.
// Løsning, lys: sminkebord → rød nese → klovnen, lik plakaten → ball → selen → hornene, gjenta → nøkkel → vogna → lyspære → lyskasterne, alle på.
// Billett: sekk → mais → popkornmaskin → popkorn → apen → tryllestav → flosshatten → billett. Døra trenger lys og billett.
{
const PLAKAT=[2,1,1,2];
const plakaten=()=>{ark(`<h1>Kveldens klovn</h1>${klovnSvg(PLAKAT)}`);si('En plakat av klovnen Pompom. Se nøye på ansiktet!')};
const sminke=()=>klovnespeil({intro:'Pompom vil se ut som på plakaten. Husker du ansiktet?',riktig:PLAKAT,feil:'Ikke helt likt. Se på plakaten en gang til.',ok(){sett('klovn');Lyd('seier');finn('ball','Pompom ler så hatten hopper! Du fikk en ball.')}});
const hornene=()=>gjenta({navn:'Horn',intro:'Selen vil høre musikk. Hør på hornene, og gjør det samme.',rekke:[1,0,3,2,0],bra:'Bra! En til.',feil:'Ikke helt. Hør en gang til.',ok(){sett('horn');finn('vognnokkel','Selen klapper! Den hadde gjemt en nøkkel under magen.')}});
const lyset=()=>lysbrytere({intro:'Få alle lampene til å lyse. Hver knapp skrur også på naboene.',ok(){sett('lys');si('Alle lysene er på! Nå kan forestillingen begynne.')}});
ROMLISTE.push({
  id:'romningsrom-sirkus',sett:'sirkus',navn:'Sirkuset',katt:'Tarzan',premie:'klovn',ferdig:'Du kom deg ut av sirkusteltet.',
  intro:'Sirkusteltet er mørkt og lukket. Få fart på forestillingen, og finn en billett ut!',velkommen:'Teltet er mørkt. Vi trenger lys og en billett for å komme ut!',
  start:()=>({x:170,y:290,v:1.6,sekk:[],valgt:null,f:{},klovn:[0,0,0,0],lamper:[1,0,0,1,0]}),
  vegg:[[200,32],[900,32],[1064,150],[1064,420],[900,538],[200,538],[36,420],[36,150]],
  ting:{mais:{navn:'Maisen',en:'en maiskolbe'},popkorn:{navn:'Popkornet',en:'popkorn'},stav:{navn:'Tryllestaven',en:'en tryllestav'},billett:{navn:'Billetten',en:'en billett'},nese:{navn:'Nesen',en:'en rød nese'},ball:{navn:'Ballen',en:'en ball'},vognnokkel:{navn:'Vognnøkkelen',en:'en nøkkel'},paere:{navn:'Lyspæra',en:'en lyspære'},skall:{navn:'Bananskallet',en:'et bananskall'}},
  objekter:[
    {navn:'Teltdør',x:42,y:285,w:16,h:100,foran:14,flat:1,dx:-4,naar:()=>!f('dor'),bilde:()=>f('lys')?'dor1':'dor0',verb:()=>'Åpne',feil:'Døra vil bare ha en billett.',se:()=>si(f('lys')?'Grønt lys! Døra vil ha en billett.':'Døra er mørk. Den trenger lys og en billett.'),bruk:{billett(){if(!f('lys')){Lyd('feil');return si('Det er for mørkt til å lese billetten. Få på lyset først!')}mist('billett');vunnet()}}},
    {x:42,y:285,r:1,flat:1,dx:-4,bilde:()=>'apning',naar:()=>f('dor')},
    {navn:'Plakat',x:238,y:58,w:44,h:40,bilde:()=>'plakat',verb:()=>'Se',se:()=>plakaten()},
    {navn:'Sminkebord',x:332,y:56,w:78,h:38,bilde:()=>f('nese')?'sminkebordTomt':'sminkebord',verb:()=>f('nese')?'Se':'Åpne',se(){if(f('nese'))return si('Pudder og glitter. Atsjo!');sett('nese');finn('nese','I esken lå det en rød nese! Hvem mangler nese?')}},
    {navn:'Popkornmaskin',x:428,y:66,w:44,h:54,bilde:()=>f('pop')?'popmaskinFull':'popmaskin',verb:()=>'Se',feil:'Det blir ikke popkorn av det.',se:()=>si(f('pop')?'Mmm, det lukter smør.':'Maskinen er tom. Hva lager man popkorn av?'),bruk:{mais(){sett('pop');mist('mais');Lyd('surr');finn('popkorn','Popp, popp, popp! Varmt popkorn.')}}},
    {navn:'Sekk',x:500,y:62,r:21,bilde:()=>'sekk',verb:()=>'Ta',se(){if(har('mais')||f('pop'))return si('Du trenger ikke mer mais.');finn('mais','En sekk full av mais. Du tok en kolbe.')}},
    {navn:'Tribune',x:640,y:58,w:174,h:42,bilde:()=>'tribune',verb:()=>'Sitt',se:()=>si('Alle plassene er tomme. Du klapper for deg selv.')},
    {navn:'Løve',x:796,y:66,w:70,h:56,bilde:()=>'love',verb:()=>'Hils',feil:'Løven vil ikke ha det. Den vil bare ha skryt.',se:()=>si('Rooar! Løven er egentlig litt redd for mørket.')},
    {navn:'Vogn',x:884,y:70,w:68,h:56,bilde:()=>f('vogn')?'vognApen':'vogn',verb:()=>f('vogn')?'Se':'Åpne',feil:'Det passer ikke i låsen på vogna.',se:()=>si(f('vogn')?'Kostymer, parykker og én stor sko.':'Vogna er låst med hengelås.'),bruk:{vognnokkel(){sett('vogn');mist('vognnokkel');Lyd('apne');finn('paere','Vogna gikk opp! Der lå det en ny lyspære.')}}},
    {navn:'Elefant',x:976,y:174,r:33,bilde:()=>'elefant',verb:()=>'Hils',feil:'Elefanten rister på hodet.',se(){Lyd('hoho');si('Tuuut! Elefanten hilser med snabelen.')}},
    {navn:'Kanon',x:1008,y:285,w:68,h:48,bilde:()=>'kanon',verb:()=>'Se',se:()=>si('En sirkuskanon. Den skyter bare konfetti.')},
    {navn:'Vekter',x:1010,y:372,w:62,h:24,bilde:()=>'vekter',verb:()=>'Løft',se:()=>si('Oi! Vektene er laget av papp.')},
    {navn:'Enhjuling',x:956,y:440,w:44,h:32,bilde:()=>'sykkel',verb:()=>'Prøv',se:()=>si('Vingle, vingle, dunk! Det var vanskelig.')},
    {navn:'Horn',x:822,y:506,w:72,h:28,bilde:()=>'hornrad',verb:()=>'Spill',se(){if(f('horn'))return si('Tut! Tut! Selen klapper med luffene.');if(!f('sel'))return si('Fire horn på rad. Selen spiller bare når den har en ball.');hornene()}},
    {navn:'Sel',x:712,y:484,r:30,bilde:()=>f('sel')?'selBall':'sel',verb:()=>'Hils',feil:'Selen snur seg bort. Den vil leke med noe rundt.',se:()=>si(f('horn')?'Selen balanserer ballen på nesen.':f('sel')?'Selen er klar. Den peker på hornene.':'Selen kjeder seg. Den vil balansere noe rundt.'),bruk:{ball(){sett('sel');mist('ball');Lyd('bit');hornene()}}},
    {navn:'Lyskastere',x:570,y:514,w:110,h:24,bilde:()=>f('lys')?'lys2':f('paere')?'lys1':'lys0',verb:()=>f('paere')&&!f('lys')?'Skru':'Se',feil:'Det lyser ikke.',se(){if(f('lys'))return si('Fem sterke lys. Hele teltet skinner!');if(f('paere'))return lyset();si('En av lampene mangler pære.')},bruk:{paere(){sett('paere');mist('paere');Lyd('bit');lyset()}}},
    {navn:'Sjongleballer',x:466,y:508,r:16,bilde:()=>'kasteballer',verb:()=>'Kast',se:()=>si('En, to, tre, og alle falt i gulvet.')},
    {navn:'Trapes',x:372,y:512,w:68,h:24,bilde:()=>'trapes',verb:()=>'Se',se:()=>si('Trapesen er tatt ned. Den skal pusses.')},
    {navn:'Flosshatt',x:266,y:486,r:28,bilde:()=>f('hatt')?'hattKanin':'hatt',verb:()=>'Se',feil:'Ingenting skjer. Her trengs det magi.',se:()=>si(f('hatt')?'Kaninen gumler på en gulrot.':'En tom trollmannshatt. Eller er den tom?'),bruk:{stav(){sett('hatt');mist('stav');Lyd('seier');finn('billett','Abrakadabra! Ut hoppet en kanin med en billett.')}}},
    {navn:'Ape',x:140,y:420,r:21,bilde:()=>f('ape')?'apeGlad':'ape',verb:()=>'Hils',feil:'Apen kaster det tilbake. Den vil ha snacks!',se:()=>si(f('ape')?'Apen klapper seg på magen.':'Apen er sulten. Den holder noe bak ryggen.'),bruk:{popkorn(){sett('ape');mist('popkorn');Lyd('funn');finn('stav','Uh uh, ah ah! Apen byttet popkornet mot en tryllestav.')}}},
    {navn:'Pompom',x:550,y:285,r:25,bilde:()=>f('klovn')?'klovn':'klovnTrist',verb:()=>f('nesepaa')&&!f('klovn')?'Smink':'Snakk',feil:'Snufs! Det hjelper ikke. Jeg mangler jo nesen min.',se(){if(f('klovn'))return si('Hihi! Takk for hjelpen!');if(f('nesepaa'))return sminke();si('Snufs! Klovnen Pompom har mistet nesen sin.')},bruk:{nese(){sett('nesepaa');mist('nese');Lyd('bit');sminke()}}},
    {navn:'Tarzan',x:370,y:400,r:20,puster:1,bilde:()=>'tarzan',verb:()=>'Klapp',se(){Lyd('purr');si('Tarzan øver på å være løve.')}},
    {navn:'Bananskall',x:720,y:190,r:10,flat:1,naar:()=>!f('skall'),bilde:()=>'skall',verb:()=>'Ta',se(){sett('skall');finn('skall','Et bananskall. Godt at ingen skled på det!')}}
  ],
  tegnOver(){if(!f('lys'))morke(.3)},
  hint(){
    if(har('billett')&&f('lys'))return['ut','Du har billett, og lyset er på!','Bruk billetten på teltdøra.'];
    if(har('mais'))return['pop','Hva lager man av mais på sirkus?','Bruk maisen i popkornmaskinen.'];
    if(har('popkorn'))return['ape','Hvem er sulten?','Gi popkornet til apen.'];
    if(har('stav'))return['hatt','En tryllestav trenger en hatt.','Bruk tryllestaven på flosshatten.'];
    if(har('nese'))return['nese','Hvem ser trist ut uten nese?','Gi nesen til klovnen midt i ringen.'];
    if(f('nesepaa')&&!f('klovn'))return['sminke','Plakaten viser hvordan Pompom skal se ut.','Se på plakaten oppe til venstre, og smink klovnen likt.','Rund, lilla hatt, grønt hår, stjerner på kinnene og et stort smil.'];
    if(har('ball'))return['sel','Hvem liker å balansere?','Gi ballen til selen.'];
    if(f('sel')&&!f('horn'))return['horn','Hør på hornene og syng med.','Rekka er gul, rød, blå, grønn, rød.'];
    if(har('vognnokkel'))return['vogn','Noe på hjul er låst.','Bruk nøkkelen på den røde vogna.'];
    if(har('paere'))return['paere','En lampe er tom.','Bruk pæra på lyskasterne.'];
    if(f('paere')&&!f('lys'))return['lys','Hver knapp skrur på tre lamper om gangen.','Prøv den midterste, og så den helt til høyre.'];
    if(!f('nese'))return['bord','Klovnen trenger noe fra sminkebordet.','Åpne esken på det rosa sminkebordet.'];
    return['sekk','Apen er sulten. Hva spiser man på sirkus?','Ta mais fra sekken øverst.'];
  }
});
}
