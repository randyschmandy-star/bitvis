// Rom: Slottet.
// Løsning: vinduet viser farger → harpa, spill dem → dragen våkner og flytter seg. Sjakkbrettet, gå over alle rutene → fakkel → dragen tenner den → trappa → hanske → ridderen → skjold → statuen → kistenøkkel → kista → speil → krystallen, snu speilene → krone → døra.
{
const VF=[4,1,0,3,2,1],HF=[0,1,2,3,4];
const vinduet=()=>{ark(`<h1>Vinduet</h1><svg class="tavle bred" viewBox="0 0 620 230"><rect width="620" height="230" rx="16" fill="#6F678C" ${BLEKK}/>${VF.map((n,i)=>`<path d="M${24+i*97} 200V80Q${24+i*97} 24 ${67+i*97} 24Q${110+i*97} 24 ${110+i*97} 80V200Z" fill="${FARGER[n][1]}" ${BLEKK}/>`).join('')}</svg>`);si('Seks farger på rad: lilla, gul, rød, grønn, blå og gul.')};
const spille=()=>rekkefolge({navn:'Harpe',intro:'Strengene har farger. Hvilken sang liker dragen?',ting:HF.map(n=>[`<svg viewBox="-40 -40 80 80"><circle r="30" fill="${FARGER[n][1]}" ${BLEKK}/></svg>`,FARGER[n][0]]),riktig:VF,lyd:note,feil:'Dragen snorker. Det var feil sang.',ok(){sett('drage');Lyd('hoho');si('Så vakkert! Dragen våknet, strakte seg og flyttet seg fra kista.')}});
const speilene=()=>lysstraale({intro:'Trykk på speilene for å snu dem. Lyset skal treffe krystallen.',rad:3,SP:[[1,3],[1,1],[4,1],[4,3],[2,2],[5,3]],STEIN:[[3,2],[2,0]],MAL:[5,0],ok(){sett('lys');Lyd('seier');finn('krone','Krystallen lyste opp! Den åpnet seg, og der lå krona!')}});
ROMLISTE.push({
  id:'romningsrom-slott',sett:'slott',ver:2,navn:'Slottet',katt:'Theo',premie:'drage',ferdig:'Du kom deg ut av slottet.',
  intro:'Slottsdøra slipper bare ut den som har krone. Finn krona, og kom deg ut!',velkommen:'Døra sier: Bare den som har krone, får gå ut!',
  start:()=>({x:180,y:285,v:1.6,sekk:[],valgt:null,f:{},speil:[1,0,0,1,0,1]}),
  vegg:[[140,32],[960,32],[960,82],[1060,82],[1060,488],[960,488],[960,538],[140,538],[140,488],[40,488],[40,82],[140,82]],
  ting:{fakkel:{navn:'Fakkelen',en:'en fakkel'},tentfakkel:{navn:'Den tente fakkelen',en:'en fakkel som brenner'},hanske:{navn:'Hansken',en:'en hanske'},skjold:{navn:'Skjoldet',en:'et skjold'},kistenokkel:{navn:'Kistenøkkelen',en:'en nøkkel'},speil:{navn:'Speilet',en:'et speil'},krone:{navn:'Krona',en:'krona'},ost:{navn:'Osten',en:'en ost'}},
  objekter:[
    {navn:'Slottsdør',x:44,y:285,w:16,h:100,foran:14,flat:1,dx:-4,naar:()=>!f('dor'),bilde:()=>'dor',verb:()=>'Snakk',feil:'Hm! Det der er ikke en krone.',se:()=>si('Døra sier: Bare den som har krone, får gå ut!'),bruk:{krone(){mist('krone');vunnet()}}},
    {x:44,y:285,r:1,flat:1,dx:-4,bilde:()=>'apning',naar:()=>f('dor')},
    {navn:'Trone',x:780,y:285,w:62,h:52,bilde:()=>'trone',verb:()=>'Sitt',se:()=>si('Du sitter på tronen. Hvor er tjenerne?')},
    {navn:'Ridder',x:206,y:66,w:62,h:48,bilde:()=>f('ridder')?'rustningHel':'rustning',verb:()=>'Snakk',feil:'Klirr! Ridderen vil ikke ha det.',se:()=>si(f('ridder')?'Ridderen nikker. Klirr, klirr!':'Ridderen fryser på den ene hånda. Hansken er borte.'),bruk:{hanske(){sett('ridder');mist('hanske');Lyd('bit');finn('skjold','Klirr! Ridderen takket og ga deg et skjold.')}}},
    {navn:'Maleri',x:296,y:54,w:46,h:38,bilde:()=>f('maleri')?'maleri':'maleriSkjevt',verb:()=>f('maleri')?'Se':'Rett',se(){if(f('maleri'))return si('Kongen på bildet ser fornøyd ut.');sett('maleri');si('Sånn! Nå henger kongen rett.')}},
    {navn:'Skjoldvegg',x:410,y:54,w:116,h:38,bilde:()=>'skjold2',verb:()=>'Se',feil:'Veggen er full. Skjoldet må høre til et annet sted.',se:()=>si('Fire skjold på rad. Her mangler det ingenting.')},
    {navn:'Vindu',x:536,y:44,w:78,h:22,bilde:()=>'glassvindu',verb:()=>'Se',se:()=>vinduet()},
    {navn:'Peis',x:650,y:54,w:92,h:38,bilde:()=>'peis',verb:()=>'Se',feil:'Peisen er full av gammel aske.',se:()=>si('Peisen er kald. Bare litt aske igjen.')},
    {navn:'Sjakkbrett',x:762,y:70,w:54,h:54,bilde:()=>'sjakk',verb:()=>f('sjakk')?'Se':'Spill',se(){if(f('sjakk'))return si('Sjakk matt! Ridderen vil ha omkamp.');flisesti({navn:'Sjakkbrett',intro:'Gå over alle rutene, men bare én gang på hver. Begynn på den hvite prikken.',kart:['S....','..#..','....#','.....'],feil:'Her kommer jeg ikke videre. Gå litt tilbake.',ok(){sett('sjakk');finn('fakkel','Du vant! En skuff under brettet gikk opp, med en fakkel i.')}})}},
    {navn:'Fane',x:846,y:72,w:28,h:74,bilde:()=>'fane',verb:()=>'Se',se:()=>si('En lilla fane med en stjerne på.')},
    {navn:'Harpe',x:912,y:68,w:32,h:56,bilde:()=>'harpe',verb:()=>'Spill',se(){if(f('drage')){Lyd('gitar');return si('Pling, plong! Dragen nynner med.')}spille()}},
    {navn:'Krystall',x:1012,y:138,r:26,bilde:()=>f('lys')?'krystallLys':'krystall',verb:()=>f('speil')&&!f('lys')?'Snu':'Se',feil:'Krystallen vil bare ha lys.',se(){if(f('lys'))return si('Krystallen skinner som en liten sol.');if(f('speil'))return speilene();si('Noe skinner inni krystallen! Lyset fra vinduet når ikke hit.')},bruk:{speil(){sett('speil');mist('speil');Lyd('bit');speilene()}}},
    {navn:'Blomster',x:1030,y:225,r:15,bilde:()=>'blomster',verb:()=>'Lukt',se:()=>si('Rosa blomster. Dragen har spist noen av dem.')},
    {navn:'Drage',x:1000,y:400,w:92,h:62,puster:1,naar:()=>!f('drage'),bilde:()=>'kisteDrage',verb:()=>'Vekk',feil:'Dragen snorker videre.',se:()=>si('En liten drage sover oppå kista. Den nynner i søvne.')},
    {navn:'Kiste',x:1010,y:412,w:58,h:40,naar:()=>f('drage'),bilde:()=>f('kiste')?'kisteApen':'kiste',verb:()=>f('kiste')?'Se':'Åpne',feil:'Det passer ikke i låsen på kista.',se:()=>si(f('kiste')?'To gullmynter ligger igjen. De er til dragen.':'Kista er låst. Nøkkelhullet er av gull.'),bruk:{kistenokkel(){sett('kiste');mist('kistenokkel');Lyd('apne');finn('speil','Kista gikk opp. Der lå det et speil!')}}},
    {navn:'Drage',x:890,y:350,w:84,h:50,puster:1,naar:()=>f('drage'),bilde:()=>'drage',verb:()=>'Klapp',feil:'Dragen snuser på det og nyser. Atsjo!',se:()=>si('Dragen logrer med halen. Små gnister flyr ut av nesen.'),bruk:{fakkel(){mist('fakkel');Lyd('krra');finn('tentfakkel','Fuuu! Dragen tente fakkelen for deg.')}}},
    {navn:'Trapp',x:862,y:502,w:66,h:52,bilde:()=>f('trapp')?'trappLys':'trapp',verb:()=>'Se ned',feil:'Det hjelper ikke. Det er helt mørkt der nede.',se:()=>si(f('trapp')?'Kjelleren er lys og fin. Bare noen mus.':'En trapp ned i mørket. Jeg trenger lys.'),
      bruk:{tentfakkel(){sett('trapp');mist('tentfakkel');Lyd('apne');finn('hanske','Fakkelen lyste opp kjelleren. På trappa lå det en hanske!')},fakkel(){Lyd('feil');si('Fakkelen må tennes først.')}}},
    {navn:'Spisebord',x:704,y:498,w:94,h:56,bilde:()=>'bord',verb:()=>'Smak',se:()=>si('Kylling og druer til kongens middag. Best å la det stå.')},
    {navn:'Statue',x:592,y:512,w:42,h:42,bilde:()=>'statue',verb:()=>'Se',feil:'Statuen rører seg ikke.',se:()=>si(f('statue')?'Statuen smiler. Den gjorde vel ikke det i sted?':'Statuen holder ut en tom arm. Den mangler skjoldet sitt.'),bruk:{skjold(){sett('statue');mist('skjold');Lyd('apne');finn('kistenokkel','Statuen tok skjoldet og åpnet hånda. Der lå det en nøkkel!')}}},
    {navn:'Fakkelholder',x:520,y:518,r:13,bilde:()=>'fakkelholder',verb:()=>'Se',se:()=>si('En holder til en fakkel. Den er tom.')},
    {navn:'Ridder',x:434,y:510,w:62,h:48,bilde:()=>'rustningHel',verb:()=>'Snakk',se:()=>si('Denne rustningen er helt tom. Hallo, hallo, hallo!')},
    {navn:'Blomster',x:350,y:516,r:15,bilde:()=>'blomster',verb:()=>'Lukt',se:()=>si('De lukter honning.')},
    {navn:'Theo',x:252,y:494,r:20,puster:1,bilde:()=>'theo',verb:()=>'Klapp',se(){Lyd('purr');si('Theo later som om han er konge.')}},
    {navn:'Ost',x:100,y:430,r:10,flat:1,naar:()=>!f('ost'),bilde:()=>'ost',verb:()=>'Ta',se(){sett('ost');finn('ost','En ost med hull i. Noen mus blir nok sure.')}}
  ],
  tegnOver(){if(f('speil'))bilde('speil',930,150)},
  hint(){
    if(har('krone'))return['ut','Nå er du konge eller dronning!','Bruk krona på slottsdøra.'];
    if(har('hanske'))return['ridder','Hvem fryser på hånda?','Gi hansken til ridderen oppe til venstre.'];
    if(har('skjold'))return['statue','Noen holder ut en tom arm.','Gi skjoldet til statuen nederst.'];
    if(har('kistenokkel')&&f('drage'))return['kiste','Nøkkelen passer til noe dragen passet på.','Bruk nøkkelen på kista.'];
    if(har('speil')||f('speil')&&!f('lys'))return['speil','Et speil kan snu lyset.','Bruk speilet på krystallen. Følg den gule strålen, ett speil om gangen.'];
    if(har('fakkel')&&f('drage'))return['tenn','Hvem kan spy ild?','Bruk fakkelen på dragen.'];
    if(har('tentfakkel'))return['trapp','Hvor er det mørkt?','Bruk fakkelen på trappa ned.'];
    if(!f('drage'))return['harpe','Dragen liker musikk. Fargene i vinduet er en sang.','Spill fargene fra vinduet på harpa.','Lilla, gul, rød, grønn, blå og gul.'];
    return['sjakk','Noen venter på å spille sjakk.','Gå bort til sjakkbrettet øverst.','Gå først helt til høyre på den øverste raden.'];
  }
});
}
