// Rom: Romstasjonen.
// Løsning: romdrakt → skiftenøkkel → sykkel, sykle → strøm. Boks → flaske → vannmaskin, mål to liter → drivhus → tomt batteri → lader → robot → planetbrikke → stjernekart, 5-1-7 → skuffene → adgangskort → slusa, få alle lampene til å lyse.
{
const TALL=[[[66,8],[16,8],[14,50],[62,56],[56,98],[10,100]],[[24,26],[44,8],[44,100]],[[8,10],[70,10],[50,55],[34,100]]];
const kart=()=>f('kart')?(ark(`<h1>Stjernekart</h1><svg class="tavle bred" viewBox="0 0 600 300"><rect width="600" height="300" rx="16" fill="#26305E" stroke="#2B2B44" stroke-width="4"/>${TALL.map((q,i)=>`<path d="M${q.map(([x,y])=>[x*1.9+45+i*188,y*2.15+38]).join('L')}" fill="none" stroke="#FFE27A" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}</svg>`),si('Stjernene viser tre tall! Hva trenger tre tall?')):stjernetegn({intro:'Trykk på stjernene i rekkefølge: en, to, tre.',tegn:TALL,feil:'Feil stjerne. Finn det neste tallet.',neste:'Fint! Nå kommer det flere stjerner.',ok(){sett('kart');si('Stjernene ble til tre tall! Hva trenger tre tall?')}});
const maale=()=>begre({navn:'Vannmaskin',intro:'Plantene vil ha akkurat to liter vann. Vi har to begre.',storrelser:[5,3],start:[0,0],mal:2,ok(){sett('maalt');finn('vannflaske','Akkurat to liter! Flaska er klar til plantene.')}});
const slusa=()=>lysnett({navn:'Sluse',intro:'Få alle rutene til å lyse. Hver rute snur også naboene sine.',n:3,felt:'lysene',start:[0,1,1,1,0,0,1,0,1],ok:vunnet});
const vegg=Array.from({length:48},(_,i)=>[550+511*Math.cos(i*Math.PI/24),285+249*Math.sin(i*Math.PI/24)]);
ROMLISTE.push({
  id:'romningsrom-rom',sett:'rom',ver:2,navn:'Romstasjonen',katt:'Tarzan',premie:'tarzan',ferdig:'Du kom deg ut av romstasjonen.',
  intro:'Strømmen er borte, og slusa er stengt! Få liv i romstasjonen, og kom deg ut.',velkommen:'Alt er mørkt i romstasjonen. Kan vi lage strøm selv?',
  start:()=>({x:300,y:285,v:1.6,sekk:[],valgt:null,f:{},siffer:[0,0,0]}),
  ut:{x:0,y:-1,midt:550},vegg,
  ting:{skiftenokkel:{navn:'Skiftenøkkelen',en:'en skiftenøkkel'},tomflaske:{navn:'Den tomme flaska',en:'en tom flaske'},vannflaske:{navn:'Vannflaska',en:'en flaske med vann'},tomtbatteri:{navn:'Det tomme batteriet',en:'et tomt batteri'},batteri:{navn:'Batteriet',en:'et fullt batteri'},planetbrikke:{navn:'Planeten',en:'en liten planet'},kort:{navn:'Adgangskortet',en:'et adgangskort'},stein:{navn:'Månesteinen',en:'en månestein'}},
  objekter:[
    {navn:'Sluse',x:550,y:44,w:112,h:16,foran:16,flat:1,dy:0,bilde:()=>f('dor')?'sluseApen':f('strom')?(f('laas')?'sluse2':'sluse1'):'sluse0',verb:()=>'Åpne',feil:'Det åpner ikke slusa.',se(){if(!f('strom'))return si('Slusa er helt mørk. Den trenger strøm.');if(!f('laas'))return si('Rødt lys. Slusa vil ha et adgangskort.');slusa()},
      bruk:{kort(){sett('laas');mist('kort');Lyd('apne');slusa()}}},
    {navn:'Soveplass',x:130,y:232,w:50,h:92,bilde:()=>f('pute')?'kapselLett':'kapsel',verb:()=>'Let',se(){sett('pute');si('Under puta lå det en tegning av jorda.')}},
    {navn:'Soveplass',x:130,y:346,w:50,h:92,bilde:()=>'kapselLilla',verb:()=>'Let',se:()=>si('Bare en pysj med stjerner på.')},
    {navn:'Skuffer',x:268,y:118,w:78,h:38,dy:2,bilde:()=>f('skuff')?'skufferApen':'skuffer',verb:()=>f('skuff')?'Se':'Åpne',feil:'Skuffene vil ha tre tall.',se(){if(f('skuff'))return si('Resten av skuffene er fulle av skruer.');sifferlas({navn:'Skuffer',intro:'Skuffene er låst. Det er stjerner på låsen, og den vil ha tre tall.',kode:[5,1,7],feil:()=>f('kart')?'Ikke riktig. Se på stjernekartet en gang til.':'Ikke riktig. Hvor kan man se stjerner her?',ok(){sett('skuff');Lyd('apne');finn('kort','Skuffen gled opp! Der lå det et adgangskort.')}})}},
    {navn:'Vannmaskin',x:366,y:90,w:46,h:54,bilde:()=>'vannmaskin',verb:()=>f('flaske')&&!f('maalt')?'Mål':'Se',feil:'Her er det bare vann. Jeg trenger noe å fylle det i.',se(){if(f('flaske')&&!f('maalt'))return maale();si('Kaldt, godt vann. Jeg trenger noe å fylle det i.')},bruk:{tomflaske(){if(!f('strom')){Lyd('feil');return si('Det kommer ikke vann. Maskinen trenger strøm.')}mist('tomflaske');sett('flaske');maale()}}},
    {navn:'Stjernekart',x:708,y:84,w:108,h:46,bilde:()=>!f('strom')?'navAv':f('brikke')?'nav':'navHull',verb:()=>'Se',feil:'Det hører ikke hjemme på stjernekartet.',se(){if(!f('strom'))return si('Skjermen er svart. Den trenger strøm.');if(!f('brikke'))return si('Stjernekartet mangler en planet.');kart()},bruk:{planetbrikke(){sett('brikke');mist('planetbrikke');Lyd('bit');kart()}}},
    {navn:'Skjerm',x:836,y:124,w:108,h:46,bilde:()=>f('strom')?'skjerm':'skjermAv',verb:()=>'Se',se:()=>si(f('strom')?'Der er jorda! Den er blå og grønn.':'Skjermen er helt svart.')},
    {navn:'Lader',x:930,y:180,w:44,h:56,bilde:()=>f('strom')?'lader':'laderAv',verb:()=>'Se',feil:'Det kan ikke lades.',se:()=>si(f('strom')?'Laderen lyser. Her kan man lade batterier.':'Laderen er mørk. Den har ikke strøm.'),
      bruk:{tomtbatteri(){if(!f('strom')){si('Laderen er mørk. Den har ikke strøm.');Lyd('feil');return}mist('tomtbatteri');Lyd('surr');finn('batteri','Bzzz! Nå er batteriet fullt. Hvem trenger det?')}}},
    {navn:'Boks',x:988,y:256,w:58,h:46,bilde:()=>f('boks')?'forsyningApen':'forsyning',verb:()=>f('boks')?'Se':'Åpne',se(){if(f('boks'))return si('Tørket rommat. Den smaker papp.');sett('boks');finn('tomflaske','En tom flaske. Den kan fylles med noe.')}},
    {navn:'Drivhus',x:945,y:355,r:43,bilde:()=>f('drivhus')?'drivhus':'drivhusTort',verb:()=>'Se',feil:'Plantene vil ikke ha det. De er tørste.',se:()=>si(f('drivhus')?'Plantene blomstrer. De er glade nå.':'Plantene henger. De vil ha akkurat to liter vann.'),bruk:{vannflaske(){sett('drivhus');mist('vannflaske');Lyd('plask');finn('tomtbatteri','Plantene løftet bladene! Under dem lå det et tomt batteri.')},tomflaske(){Lyd('feil');si('Flaska er jo tom. Den må fylles først.')}}},
    {navn:'Isboks',x:862,y:440,r:22,bilde:()=>'is',verb:()=>'Smak',se:()=>si('Romis! Jordbær, vanilje og sjokolade. Nam!')},
    {navn:'Robot',x:752,y:466,r:29,bilde:()=>f('robot')?'robotVaken':'robotSover',verb:()=>'Se',feil:'Roboten sover videre. Den er tom for strøm.',se:()=>si(f('robot')?'Bip bop! Bra jobbet, sjef!':'Roboten sover. Batteriet er tomt.'),bruk:{batteri(){sett('robot');mist('batteri');Lyd('surr');finn('planetbrikke','Bip bop! Roboten våknet og ga deg en liten planet.')},tomtbatteri(){Lyd('feil');si('Batteriet er tomt. Det må lades først.')}}},
    {navn:'Luke',x:630,y:476,w:74,h:58,bilde:()=>f('luke')?'lukeApen':'luke',verb:()=>'Se',feil:'Det er bare skruer her.',se:()=>si(f('luke')?'Bare rør og ledninger der nede.':'Luka er skrudd fast med fire skruer.'),bruk:{skiftenokkel(){sett('luke');Lyd('apne');si('Skru, skru! Bare rør og ledninger der nede.')}}},
    {navn:'Førstehjelp',x:535,y:500,w:42,h:34,bilde:()=>'skrin',verb:()=>'Se',se:()=>si('Plaster med planeter på. Heldigvis har ingen slått seg.')},
    {navn:'Radio',x:452,y:492,w:42,h:34,bilde:()=>'radio',verb:()=>'Lytt',se(){Lyd('surr');si('Krsj! Hallo, jorda? Bare rare lyder.')}},
    {navn:'Sykkel',x:358,y:450,w:34,h:52,bilde:()=>'sykkel',verb:()=>f('fikset')&&!f('strom')?'Sykle':f('strom')?'Sykle':'Se',feil:'Det hjelper ikke sykkelen.',se(){if(f('strom'))return si('Puh! Du sykler fort, men kommer ingen vei.');if(f('fikset'))return this.sykle();si('En ledning går fra sykkelen til kjernen. Men pedalen har løsnet!')},
      sykle(){sett('strom');Lyd('surr');Lyd('seier');si('Tråkk, tråkk! Sykkelen lager strøm, og alt lyser!')},bruk:{skiftenokkel(){sett('fikset');mist('skiftenokkel');Lyd('apne');si('Skru, skru! Pedalen sitter. Nå kan du sykle!')}}},
    {navn:'Romdrakt',x:258,y:412,w:52,h:46,bilde:()=>'drakt',verb:()=>f('drakt')?'Prøv':'Let',se(){if(f('drakt'))return si('Romdrakten er altfor stor. Den passer til en kjempe.');sett('drakt');finn('skiftenokkel','I lomma på romdrakten lå det en skiftenøkkel!')}},
    {navn:'Kjerne',x:550,y:285,r:42,bilde:()=>f('strom')?'kjerne':'kjerneMork',verb:()=>'Se',feil:'Det gir ikke strøm til kjernen.',se:()=>si(f('strom')?'Kjernen lyser og surrer.':'Kjernen er mørk. En ledning går bort til sykkelen.')},
    {navn:'Tarzan',x:730,y:320,r:21,puster:1,bilde:()=>'tarzan',verb:()=>'Klapp',se(){Lyd('purr');si('Tarzan har på seg romhjelm. Mjau, sier det inni der.')}},
    {navn:'Månestein',x:400,y:210,r:10,flat:1,naar:()=>!f('stein'),bilde:()=>'stein',verb:()=>'Ta',se(){sett('stein');finn('stein','En stein fra månen. Den er lett som en fjær.')}}
  ],
  tegnOver(c,t){if(f('strom'))return;c.save();c.fillStyle='rgba(24,28,70,.26)';c.beginPath();c.ellipse(550,285,512,250,0,0,7);c.fill();c.restore()},
  hint(){
    if(har('skiftenokkel')&&!f('fikset'))return['fiks','Noe i rommet har en løs pedal.','Bruk skiftenøkkelen på sykkelen.'];
    if(f('fikset')&&!f('strom'))return['sykle','Sykkelen er klar. Hva skjer hvis du sykler?','Gå til sykkelen og trykk Sykle.'];
    if(!f('strom'))return['drakt','Romdrakten har store lommer.','Let i romdrakten nede til venstre.'];
    if(har('tomflaske'))return['vann','Flaska er tom. Hvor finnes det vann?','Bruk flaska på vannmaskinen.'];
    if(f('flaske')&&!f('maalt'))return['maal','Det store begeret tar fem liter, og det lille tar tre.','Fyll det store. Hell så over i det lille. Da er det to igjen.'];
    if(har('vannflaske'))return['drivhus','Hvem i rommet er tørst?','Gi vannet til plantene i drivhuset.'];
    if(har('tomtbatteri'))return['lader','Batteriet er tomt, men nå er det strøm.','Bruk batteriet på laderen.'];
    if(har('batteri'))return['robot','Noen sover fordi batteriet er tomt.','Bruk batteriet på roboten.'];
    if(har('planetbrikke'))return['planet','En skjerm mangler en planet.','Bruk planeten på stjernekartet.'];
    if(har('kort'))return['kort','Hva åpnes med et kort?','Bruk kortet på slusa øverst i rommet.'];
    if(f('laas'))return['sluse','En rute snur seg selv og ruta over, under og ved siden av.','Trykk på den i midten, og så den øverst til venstre.'];
    if(!f('boks'))return['boks','Har du åpnet den oransje boksen?','Åpne boksen helt til høyre.'];
    if(!f('kart'))return['stjerner','Stjernekartet er klart.','Trykk på stjernene, først en, så to, så tre.'];
    return['kode','Skuffene har stjerner på låsen.','Tallene i stjernekartet er fem, en og sju.'];
  }
});
}
