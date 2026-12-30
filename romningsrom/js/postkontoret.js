// Rom: Postkontoret.
// Løsning: postsekken → brevbunke → brevhylla, sorter etter husnummer → hentelapp → pakkehylla → pakke. Jakka → lommebok → frimerkeautomaten, 2 x 18 = 36 kroner → frimerker. Kortstativet → postkort.
// I sekken: postkort + frimerker → postkassa → saks. Saks + pakke → stempel → skranken: blanketten sier Kattvik → oppslaget: 408 → skapet → nøkkel → døra.
{
const HUS=[[47,0],[312,1],[99,0],[501,2],[100,1],[730,2],[68,0],[500,1],[909,2]];
const konvolutt=n=>`<svg viewBox="-46 -32 92 64"><g ${BLEKK}><rect x="-42" y="-28" width="84" height="56" rx="6" fill="#FFF9E8"/><path d="M-42 -24L0 -2L42 -24" fill="none"/></g>${tekstSvg(0,24,n,34)}</svg>`;
const sortering=()=>sorter({navn:'Brevhylle',intro:'Sorter brevene etter husnummer. Trykk på et brev, og så på en boks.',bokser:['Under 100','100 til 500','Over 500'],kort:HUS.map(([n,b])=>[konvolutt(n),'Brev til nummer '+n,b]),feil:'Noen brev ligger feil. Se nøye på tallene.',ok(){sett('sortert');finn('hentelapp','Alt på plass! Bakerst i hylla lå en hentelapp for pakke nummer to hundre og fjorten.')}});
const blankett=()=>plakat('Pakkeblankett','Nøkkelen er sendt til Kattvik! Hva er postnummeret der?',`<table class="tabell"><tr><td>Innhold</td><td>1 nøkkel</td></tr><tr><td>Sendt til</td><td>Kattvik</td></tr><tr><td>Hentes i</td><td>Skapet på veggen</td></tr></table>`);
const STEDER=[['Kaldvik','8 4 0'],['Kattevoll','4 8 0'],['Kattvik','4 0 8'],['Kattby','8 0 4'],['Kråkvik','4 0 9']];
ROMLISTE.push({
  id:'romningsrom-post',sett:'post',navn:'Postkontoret',katt:'Tiko',premie:'i_pakke',ferdig:'Du fikk orden på posten og kom deg ut.',
  intro:'Posten er i vill uorden, og døra er låst. Finn ut hvor nøkkelen er sendt!',velkommen:'For et rot! Noen har sendt nøkkelen i posten. Hvor er den nå?',
  start:()=>({x:170,y:285,v:1.6,sekk:[],valgt:null,f:{},siffer:[0,0,0]}),
  vegg:[[40,32],[1060,32],[1060,460],[1000,538],[40,538]],
  ting:{brev:{navn:'Brevbunken',en:'en bunke brev'},hentelapp:{navn:'Hentelappen',en:'en hentelapp'},pakke:{navn:'Pakka',en:'en grønn pakke'},lommebok:{navn:'Lommeboka',en:'en lommebok'},frimerke:{navn:'Frimerkene',en:'to frimerker'},postkort:{navn:'Postkortet',en:'et postkort'},frankert:{navn:'Kortet med frimerker',en:'et kort som er klart til å sendes'},saks:{navn:'Saksa',en:'en saks'},stempel:{navn:'Stempelet',en:'et stempel'},dornokkel:{navn:'Dørnøkkelen',en:'nøkkelen til døra'}},
  kombiner:{'postkort+frimerke'(){mist('postkort');mist('frimerke');finn('frankert','Slikk, slikk! Nå har kortet frimerker.')},'pakke+saks'(){mist('pakke');mist('saks');Lyd('apne');finn('stempel','Klipp! I pakka lå det et stempel.')}},
  objekter:[
    ...dora({feil:'Den passer ikke i døra.',se:()=>si('Døra er låst. Nøkkelen er visst sendt i posten!'),bruk:{dornokkel(){mist('dornokkel');vunnet()}}}),
    gjemt('Postjakke',96,56,[54,44],'knagg',null,'jakke','Let','lommebok','I lomma på jakka lå det en lommebok!','Bare en tom lomme.',{naar:null,bilde:()=>'knagg'}),
    {navn:'Brevhylle',x:232,y:60,w:150,h:46,bilde:()=>f('sortert')?'sorteringFull':'sortering',verb:()=>f('bunke')&&!f('sortert')?'Sorter':'Se',feil:'Det skal ikke ligge i brevhylla.',se(){if(f('sortert'))return si('Alle brevene ligger riktig.');if(f('bunke'))return sortering();si('Hylla er nesten tom. Hvor er alle brevene?')},bruk:{brev(){mist('brev');sett('bunke');sortering()}}},
    {navn:'Oppslag',x:370,y:54,w:78,h:34,bilde:()=>'oppslag',verb:()=>'Les',se:()=>plakat('Postnummer','Her står postnummeret til hvert sted.',`<table class="tabell">${STEDER.map(([n,t])=>`<tr><td>${n}</td><td>${t}</td></tr>`).join('')}</table>`)},
    {navn:'Pakkehylle',x:510,y:60,w:150,h:46,bilde:()=>f('hentet')?'pakkehylleTom':'pakkehylle',verb:()=>'Se',feil:'Her trengs det en hentelapp.',se:()=>si(f('hentet')?'De andre pakkene er til noen andre.':'Så mange pakker! Jeg kan bare hente en hvis jeg har en hentelapp.'),bruk:{hentelapp(){mist('hentelapp');sett('hentet');finn('pakke','Pakke nummer to hundre og fjorten! Men hyssingen sitter godt fast.')}}},
    pynt('Plante',624,68,20,'plante','Se','Planta har fått et frimerke på bladet.'),
    {navn:'Skap',x:706,y:66,w:72,h:58,bilde:()=>f('skap')?'skapApen':'skap',dy:0,verb:()=>f('skap')?'Se':'Åpne',feil:'Skapet åpnes med tall, ikke med det.',se(){if(f('skap'))return si('Skapet er tomt nå.');sifferlas({navn:'Postskap',intro:f('stemplet')?'Skriv postnummeret til stedet på blanketten.':'Skapet vil ha et postnummer med tre tall. Hvilket?',kode:[4,0,8],feil:'Nei, det var ikke postnummeret.',ok(){sett('skap');Lyd('apne');finn('dornokkel','I skapet lå nøkkelen til døra!')}})}},
    {navn:'Frimerkeautomat',x:804,y:64,w:62,h:56,bilde:()=>'automat',verb:()=>'Se',feil:'Automaten vil ha penger.',se:()=>si(f('merker')?'Vi har de frimerkene vi trenger.':'Her kan man kjøpe frimerker. Det koster penger.'),bruk:{lommebok(){mynter({navn:'Frimerker',intro:'Kortet skal langt og trenger to frimerker. Ett koster atten kroner. Hvor mye blir det?',pris:36,skilt:'2 frimerker à 18 kr',lite:'Det er for lite.',mye:'Det er for mye.',ok(){mist('lommebok');sett('merker');Lyd('kasse');finn('frimerke','Klirr! Ut kom to fine frimerker.')}})}}},
    pynt('Benk',926,54,[94,32],'benk','Sitt','Her sitter folk og venter. Jeg har ikke tid til det!'),
    pynt('Plante',1026,66,20,'plante','Let','Ingen brev her. Bare en marihøne.'),
    {navn:'Postkasse',x:1024,y:172,w:62,h:58,v:90,bilde:()=>f('postet')?'postkasseApen':'postkasse',verb:()=>'Se',feil:'Det kan man ikke poste.',se:()=>si(f('postet')?'Luka står åpen. Kortet er på vei!':'En rød postkasse. Den venter på et brev eller et kort.'),bruk:{postkort(){Lyd('feil');si('Kortet mangler frimerker.')},frankert(){mist('frankert');sett('postet');Lyd('apne');finn('saks','Dunk! Kortet falt ned, og luka åpnet seg. Der lå ei saks!')}}},
    pynt('Brevdue',1020,266,18,'due','Klapp','Brevdua sier kurr. Den har fri i dag.'),
    gjemt('Kortstativ',1024,356,24,'kortstativ','kortstativ','kort','Ta','postkort','Et postkort med palmer på! Det kunne vært gøy å sende.','Jeg har alt tatt det fineste kortet.'),
    pynt('Kofferter',880,512,[112,36],'kofferter','Se','Kofferter som skal til Afrika. Gode reise!'),
    pynt('Esker',748,506,[82,52],'esker','Let','Alle eskene er tomme.'),
    pynt('Lampe',652,514,17,'lampe','Se','Lampa lyser fint på brevene.'),
    pynt('Postsykkel',528,506,[108,50],'sykkel','Ring','Pling, pling! Posten kommer!',{v:90}),
    pynt('Brevvekt',408,512,[44,38],'brevvekt','Vei','Luft veier ingenting, sier vekta.'),
    {...gjemt('Postsekk',306,506,25,'postsekk','postsekkTom','sekken','Let','brev','Sekken er full av brev som skal sorteres!','Sekken er tom.')},
    {navn:'Skranke',x:560,y:285,w:170,h:56,bilde:()=>'skranke',verb:()=>f('stemplet')?'Les':'Se',feil:'Det skal ikke ligge på skranken.',se(){if(f('stemplet'))return blankett();si('Her ligger en blankett, men den mangler et stempel. Uten stempel er teksten usynlig.')},bruk:{stempel(){mist('stempel');sett('stemplet');Lyd('bit');blankett()}}},
    {x:560,y:232,r:15,bilde:()=>'stol'},
    katten('Tiko',130,470,'Tiko ligger i en eske det står «Skjør» på.')
  ],
  hint(){
    if(har('dornokkel'))return['ut','Nå har vi nøkkelen!','Bruk nøkkelen på døra.'];
    if(f('stemplet'))return['skap','Blanketten sier hvor nøkkelen er sendt.','Finn Kattvik på oppslaget. Der står postnummeret.','Åpne skapet med fire, null og åtte.'];
    if(har('stempel'))return['stempel','Hva er det som mangler et stempel?','Bruk stempelet på skranken midt i rommet.'];
    if(har('saks')&&har('pakke'))return['klipp','Hyssingen på pakka må klippes.','To ting i sekken kan brukes sammen.','Trykk på saksa og så på pakka i sekken.'];
    if(har('brev'))return['brev','Brevene må på plass.','Bruk brevbunken på brevhylla øverst.'];
    if(!f('sekken'))return['sekk','Hvor kan det være mange brev?','Let i postsekken nederst til venstre.'];
    if(!f('sortert'))return['sorter','Se på tallet på hvert brev.','Hundre og fem hundre skal i den midterste boksen.'];
    if(har('hentelapp'))return['lapp','Med en hentelapp kan man hente noe.','Bruk hentelappen på pakkehylla.'];
    if(har('frankert'))return['post','Kortet er klart til å sendes.','Bruk kortet på den røde postkassa til høyre.'];
    if(!f('kort'))return['kort','Kanskje vi skal sende noe selv?','Ta et kort fra stativet til høyre.'];
    if(!f('jakke'))return['jakke','Vi trenger penger til noe.','Let i jakka oppe til venstre.'];
    if(har('lommebok'))return['merker','Kortet trenger frimerker.','Bruk lommeboka på automaten øverst.','Atten pluss atten er trettiseks.'];
    return['klistre','To ting i sekken hører sammen.','Trykk på frimerkene og så på postkortet i sekken.'];
  }
});
}
