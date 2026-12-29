// Rom: Romstasjonen.
// Løsning: soveplass → skiftenøkkel → luke → kabel → kjernen, koble ledningene → strøm.
// Med strøm: skuffer → tomt batteri → lader → robot → programmer den → adgangskort. Boks → flaske → vann → drivhus → planetbrikke → stjernekart, sorter → 2-8-5.
// Slusa: kort, så koden.
{
const PLAN=[[7,'#C9CFDC',22],[4,'#D8402F',30],[2,'#8A5FC0',38],[8,'#E8803A',47],[5,'#2F7FCB',56]]; // tall, farge, størrelse, fra minst til størst
const planet=n=>`<svg viewBox="-62 -62 124 124" role="img" aria-label="Planet ${PLAN[n][0]}"><circle r="${PLAN[n][2]}" fill="${PLAN[n][1]}" ${BLEKK}/><text y="12" text-anchor="middle" font-size="36" fill="#fff" stroke="#2B2B44" stroke-width="7" paint-order="stroke">${PLAN[n][0]}</text></svg>`;
const KART='Koden til slusa er tallene på de tre største planetene, fra minst til størst.';
const kart=()=>f('kart')?(ark(`<h1>Stjernekart</h1><div class="bytt planeter">${[0,1,2,3,4].map(n=>`<div class="plass">${planet(n)}</div>`).join('')}</div><p>${KART}</p>`),si(KART)):bytteplass({navn:'Stjernekart',intro:'Sett planetene i rekkefølge, fra den minste til den største.',forklaring:'<p>Trykk på to planeter for å bytte plass.</p>',klasse:'planeter',rekke:S.planeter,riktig:[0,1,2,3,4],vis:planet,navnPaa:n=>'Planet '+PLAN[n][0],feil:'Ikke helt. Den minste skal stå først.',ok(){sett('kart');Lyd('seier');kart()}});
const program=()=>robotkode({intro:'Lag en vei med pilene, så henter roboten kortet. Trykk Kjør når du er klar.',brett:['R.#..','..#.K','#...#','.#.#.','.....'],maks:9,bildeR:'robotVaken',bildeK:'i_kort',krasj:'Dunk! Der var det en vegg. Se på pilene en gang til.',ikkeframme:'Roboten kom ikke helt fram. Den trenger flere piler.',ok(){sett('kort');Lyd('surr');finn('kort','Bip bop! Roboten hentet et adgangskort til deg.')}});
const kobling=()=>ledninger({intro:'Dra hver ledning til samme farge på den andre siden.',feil:'Bzzt! Fargene må være like.',ok(){sett('strom');Lyd('seier');si('Surr! Kjernen lyser. Nå er det strøm i hele romstasjonen!')}});
const vegg=Array.from({length:48},(_,i)=>[550+511*Math.cos(i*Math.PI/24),285+249*Math.sin(i*Math.PI/24)]);
ROMLISTE.push({
  id:'romningsrom-rom',sett:'rom',navn:'Romstasjonen',katt:'Tarzan',premie:'tarzan',ferdig:'Du kom deg ut av romstasjonen.',
  intro:'Strømmen er borte, og slusa er stengt! Få liv i romstasjonen, og kom deg ut.',velkommen:'Alt er mørkt i romstasjonen. Vi må få strømmen tilbake!',
  start:()=>({x:300,y:285,v:1.6,sekk:[],valgt:null,f:{},siffer:[0,0,0],planeter:[3,0,4,2,1]}),
  ut:{x:0,y:-1,midt:550},vegg,
  ting:{skiftenokkel:{navn:'Skiftenøkkelen',en:'en skiftenøkkel'},kabel:{navn:'Kabelen',en:'en blå kabel'},tomtbatteri:{navn:'Det tomme batteriet',en:'et tomt batteri'},batteri:{navn:'Batteriet',en:'et fullt batteri'},kort:{navn:'Adgangskortet',en:'et adgangskort'},tomflaske:{navn:'Den tomme flaska',en:'en tom flaske'},vannflaske:{navn:'Vannflaska',en:'en flaske med vann'},planetbrikke:{navn:'Planeten',en:'en liten planet'},stein:{navn:'Månesteinen',en:'en månestein'}},
  objekter:[
    {navn:'Sluse',x:550,y:44,w:112,h:16,foran:16,flat:1,dy:0,bilde:()=>f('dor')?'sluseApen':f('strom')?(f('laas')?'sluse2':'sluse1'):'sluse0',verb:()=>'Åpne',feil:'Det åpner ikke slusa.',
      se(){if(!f('strom'))return si('Slusa er helt mørk. Den trenger strøm.');if(!f('laas'))return si('Rødt lys. Slusa vil ha et adgangskort.');sifferlas({navn:'Sluse',intro:'Gult lys! Nå vil slusa ha en kode med tre tall.',kode:[2,8,5],feil:()=>f('kart')?'Feil kode. Se på de tre største planetene i stjernekartet.':'Feil kode. Kanskje stjernekartet vet den?',ok:vunnet})},
      bruk:{kort(){if(!f('strom')){si('Slusa er helt mørk. Den trenger strøm.');Lyd('feil');return}sett('laas');mist('kort');Lyd('apne');si('Pip! Kortet virket. Nå vil slusa ha en kode.')}}},
    {navn:'Soveplass',x:130,y:232,w:50,h:92,bilde:()=>f('pute')?'kapselLett':'kapsel',verb:()=>'Let',se(){if(f('pute'))return si('En myk seng. God natt, romfarer!');sett('pute');finn('skiftenokkel','Under puta lå det en skiftenøkkel. Hva kan den skru opp?')}},
    {navn:'Soveplass',x:130,y:346,w:50,h:92,bilde:()=>'kapselLilla',verb:()=>'Let',se:()=>si('Bare en pysj med stjerner på.')},
    {navn:'Skuffer',x:268,y:118,w:78,h:38,dy:2,bilde:()=>f('skuff')?'skufferApen':'skuffer',verb:()=>f('skuff')?'Se':'Åpne',se(){if(f('skuff'))return si('Resten av skuffene er fulle av skruer.');sett('skuff');finn('tomtbatteri','Et batteri! Men det er helt tomt.')}},
    {navn:'Vannmaskin',x:366,y:90,w:46,h:54,bilde:()=>'vannmaskin',verb:()=>'Se',feil:'Her er det bare vann. Jeg trenger noe å fylle det i.',se:()=>si('Kaldt, godt vann. Jeg trenger noe å fylle det i.'),bruk:{tomflaske(){mist('tomflaske');Lyd('plask');finn('vannflaske','Klukk, klukk! Flaska er full av vann. Hvem er tørst?')}}},
    {navn:'Stjernekart',x:708,y:84,w:108,h:46,bilde:()=>!f('strom')?'navAv':f('brikke')?'nav':'navHull',verb:()=>'Se',feil:'Det hører ikke hjemme på stjernekartet.',se(){if(!f('strom'))return si('Skjermen er svart. Den trenger strøm.');if(!f('brikke'))return si('Stjernekartet mangler en planet.');kart()},
      bruk:{planetbrikke(){if(!f('strom')){si('Skjermen er svart. Den trenger strøm.');Lyd('feil');return}sett('brikke');mist('planetbrikke');Lyd('bit');kart()}}},
    {navn:'Skjerm',x:836,y:124,w:108,h:46,bilde:()=>f('strom')?'skjerm':'skjermAv',verb:()=>'Se',se:()=>si(f('strom')?'Der er jorda! Den er blå og grønn.':'Skjermen er helt svart.')},
    {navn:'Lader',x:930,y:180,w:44,h:56,bilde:()=>f('strom')?'lader':'laderAv',verb:()=>'Se',feil:'Det kan ikke lades.',se:()=>si(f('strom')?'Laderen lyser. Her kan man lade batterier.':'Laderen er mørk. Den har ikke strøm.'),
      bruk:{tomtbatteri(){if(!f('strom')){si('Laderen er mørk. Den har ikke strøm.');Lyd('feil');return}mist('tomtbatteri');Lyd('surr');finn('batteri','Bzzz! Nå er batteriet fullt. Hvem trenger det?')}}},
    {navn:'Boks',x:988,y:256,w:58,h:46,bilde:()=>f('boks')?'forsyningApen':'forsyning',verb:()=>f('boks')?'Se':'Åpne',se(){if(f('boks'))return si('Tørket rommat. Den smaker papp.');sett('boks');finn('tomflaske','En tom flaske. Den kan fylles med noe.')}},
    {navn:'Drivhus',x:945,y:355,r:43,bilde:()=>f('drivhus')?'drivhus':'drivhusTort',verb:()=>'Se',feil:'Plantene vil ikke ha det. De er tørste.',se:()=>si(f('drivhus')?'Plantene blomstrer. De er glade nå.':'Plantene henger. De er veldig tørste.'),bruk:{vannflaske(){sett('drivhus');mist('vannflaske');Lyd('plask');finn('planetbrikke','Plantene våknet! I en blomst lå det en liten planet.')}}},
    {navn:'Isboks',x:862,y:440,r:22,bilde:()=>'is',verb:()=>'Smak',se:()=>si('Romis! Jordbær, vanilje og sjokolade. Nam!')},
    {navn:'Robot',x:752,y:466,r:29,bilde:()=>f('robot')?'robotVaken':'robotSover',verb:()=>f('robot')&&!f('kort')?'Styr':'Se',feil:'Roboten sover videre. Den er tom for strøm.',se(){if(!f('robot'))return si('Roboten sover. Batteriet er tomt.');if(f('kort'))return si('Bip bop! Bra jobbet, sjef!');program()},bruk:{batteri(){sett('robot');mist('batteri');Lyd('surr');program()}}},
    {navn:'Luke',x:630,y:476,w:74,h:58,bilde:()=>f('luke')?'lukeApen':'luke',verb:()=>'Se',feil:'Skruene sitter bom fast. Det virker ikke.',se:()=>si(f('luke')?'Bare rør og ledninger der nede.':'Luka er skrudd fast med fire skruer.'),bruk:{skiftenokkel(){sett('luke');mist('skiftenokkel');Lyd('apne');finn('kabel','Skru, skru! Under luka lå det en blå kabel.')}}},
    {navn:'Førstehjelp',x:535,y:500,w:42,h:34,bilde:()=>'skrin',verb:()=>'Se',se:()=>si('Plaster med planeter på. Heldigvis har ingen slått seg.')},
    {navn:'Radio',x:452,y:492,w:42,h:34,bilde:()=>'radio',verb:()=>'Lytt',se(){Lyd('surr');si('Krsj! Hallo, jorda? Bare rare lyder.')}},
    {navn:'Sykkel',x:358,y:450,w:34,h:52,bilde:()=>'sykkel',verb:()=>'Sykle',se:()=>si('Puh! Du sykler fort, men kommer ingen vei.')},
    {navn:'Romdrakt',x:258,y:412,w:52,h:46,bilde:()=>'drakt',verb:()=>'Prøv',se:()=>si('Romdrakten er altfor stor. Den passer til en kjempe.')},
    {navn:'Kjerne',x:550,y:285,r:42,bilde:()=>f('strom')?'kjerne':f('kabel')?'kjerneKabel':'kjerneMork',verb:()=>f('kabel')&&!f('strom')?'Koble':'Se',feil:'Det gir ikke strøm til kjernen.',se(){if(f('strom'))return si('Kjernen lyser og surrer.');if(f('kabel'))return kobling();si('Kjernen er mørk. En kabel er røket.')},bruk:{kabel(){sett('kabel');mist('kabel');Lyd('bit');kobling()}}},
    {navn:'Tarzan',x:730,y:320,r:21,puster:1,bilde:()=>'tarzan',verb:()=>'Klapp',se(){Lyd('purr');si('Tarzan har på seg romhjelm. Mjau, sier det inni der.')}},
    {navn:'Månestein',x:400,y:210,r:10,flat:1,naar:()=>!f('stein'),bilde:()=>'stein',verb:()=>'Ta',se(){sett('stein');finn('stein','En stein fra månen. Den er lett som en fjær.')}}
  ],
  tegnOver(c,t){if(f('strom'))return;c.save();c.fillStyle='rgba(24,28,70,.26)';c.beginPath();c.ellipse(550,285,512,250,0,0,7);c.fill();c.restore()},
  hint(){
    if(har('skiftenokkel'))return['luke','Hva er skrudd fast?','Bruk skiftenøkkelen på luka i gulvet.'];
    if(har('kabel'))return['kabel','Kjernen midt i rommet mangler noe.','Bruk kabelen på kjernen.'];
    if(f('kabel')&&!f('strom'))return['koble','Ledningene i kjernen er løse.','Gå til kjernen og koble farge til farge.'];
    if(!f('pute'))return['pute','Har du lett der man sover?','Let under puta på den blå soveplassen.'];
    if(har('tomflaske'))return['vann','Flaska er tom. Hvor finnes det vann?','Bruk flaska på vannmaskinen.'];
    if(har('vannflaske'))return['drivhus','Hvem i rommet er tørst?','Gi vannet til plantene i drivhuset.'];
    if(har('planetbrikke'))return['planet','En skjerm mangler en planet.','Bruk planeten på stjernekartet.'];
    if(har('tomtbatteri'))return['lader','Batteriet er tomt, men nå er det strøm.','Bruk batteriet på laderen.'];
    if(har('batteri'))return['robot','Noen sover fordi batteriet er tomt.','Bruk batteriet på roboten.'];
    if(har('kort'))return['kort','Hva åpnes med et kort?','Bruk kortet på slusa øverst i rommet.'];
    if(f('robot')&&!f('kort'))return['program','Tell rutene før roboten må svinge.','Begynn med høyre, ned, ned.','Hele veien er: høyre, ned, ned, høyre, høyre, opp, høyre.'];
    if(!f('skuff'))return['skuff','Er det noe nyttig i skuffene?','Åpne skuffene oppe til venstre.'];
    if(!f('boks'))return['boks','Har du åpnet den oransje boksen?','Åpne boksen helt til høyre.'];
    if(f('brikke')&&!f('kart'))return['sorter','Hvilken planet er minst? Den skal stå først.','Trykk på to planeter i stjernekartet for å bytte plass.'];
    return['kode','Se på de tre største planetene i stjernekartet.','Koden er to, åtte, fem.'];
  }
});
}
