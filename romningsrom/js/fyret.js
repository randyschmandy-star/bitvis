// Rom: Fyret.
// Løsning: støvlene → krok, tauverket → tau. I sekken: krok + tau → fiskesnøre → luka i gulvet → kistenøkkel → kista → kikkert → vinduet: en båt blinker 5, 2 og 4 → skapet → olje. Komfyren → fyrstikker. Olje og så fyrstikker på fyrlykta.
// Da ringer radioen. Sjøkartet: båten er i A4 → kapteinen sier at nøkkelen henger bak livbøya → døra.
{
const bez=(a,b,c,d)=>Array.from({length:9},(_,i)=>{const t=i/9,u=1-t;return[0,1].map(k=>Math.round(u*u*u*a[k]+3*u*u*t*b[k]+3*u*t*t*c[k]+t*t*t*d[k]))});
const KART={B2:'<path d="M-34 20Q-30 -22 0 -26Q34 -20 36 18Z" fill="#A9CF7E"/><path d="M4 -8V-30" stroke-width="5"/><path d="M4 -30Q-10 -34 -16 -24M4 -30Q18 -36 24 -24" fill="none" stroke="#3E9B4F" stroke-width="6"/>',D3:'<path d="M-14 34L-8 -12H8L14 34Z" fill="#D8402F"/><path d="M-11 -12H11V-28H-11Z" fill="#FFE27A"/>',F4:'<path d="M-36 8Q-30 -20 4 -16Q26 -12 26 -22L38 -30M26 -20L20 -32M-36 8Q-10 30 20 14Q32 4 28 -18" fill="#5C7F8F"/><circle cx="-20" cy="0" r="3" fill="#2B2B44"/>',E1:'<path d="M-30 24L-16 -14L0 6L14 -22L32 24Z" fill="#9C8E7A"/>',C5:'<path d="M-30 24L-10 -18L10 4L28 24Z" fill="#9C8E7A"/>'};
const sjokart=()=>rutekart({navn:'Sjøkart',intro:'Kapteinen sier hvor båten er. Trykk på den riktige ruta.',B:7,H:5,ting:KART,riktig:'A4',regler:['Båten er på samme rad som hvalen.','Båten er til venstre for fyret.','Båten er ikke rett under øya.','Båten er helt inntil kanten av kartet.'],feil:'Nei, der er den ikke. Les alt kapteinen sier.',ok(){sett('funnet');Lyd('hoho');si('Tusen takk! sier kapteinen. Nøkkelen din henger bak livbøya.')}});
ROMLISTE.push({
  id:'romningsrom-fyr',sett:'fyr',navn:'Fyret',katt:'Theo',premie:'i_kikkert',ferdig:'Du tente fyret, reddet båten og kom deg ut.',
  intro:'Fyrlykta er slukket, og en båt har kjørt seg bort. Tenn lyset og finn veien ut!',velkommen:'Lykta er slukket, og døra er låst. Ute i mørket er det en båt!',
  start:()=>({x:170,y:285,v:1.6,sekk:[],valgt:null,f:{},siffer:[0,0,0]}),
  vegg:[...bez([550,24],[850,24],[1064,110],[1064,285]),...bez([1064,285],[1064,460],[850,546],[550,546]),...bez([550,546],[250,546],[36,460],[36,285]),...bez([36,285],[36,110],[250,24],[550,24])],
  ting:{krok:{navn:'Kroken',en:'en krok'},tau:{navn:'Tauet',en:'et langt tau'},snore:{navn:'Fiskesnøret',en:'et tau med krok'},kistenokkel:{navn:'Kistenøkkelen',en:'nøkkelen til kista'},kikkert:{navn:'Kikkerten',en:'en kikkert'},olje:{navn:'Oljekanna',en:'ei kanne med lampeolje'},fyrstikker:{navn:'Fyrstikkene',en:'fyrstikker'},dornokkel:{navn:'Dørnøkkelen',en:'nøkkelen til døra'}},
  kombiner:{'krok+tau'(){mist('krok');mist('tau');finn('snore','Jeg knyttet kroken fast i tauet. Nå kan jeg fiske!')}},
  objekter:[
    ...dora({feil:'Den passer ikke i døra.',se:()=>si('Døra er låst, og nøkkelen er borte.'),bruk:{dornokkel(){mist('dornokkel');vunnet()}}}),
    pynt('Krabbe',290,330,[42,30],'krabbe','Se','En krabbe på tur. Den går bare sidelengs.',{flat:1}),
    {navn:'Komfyr',x:200,y:152,w:62,h:50,bilde:()=>'komfyr',verb:()=>f('komfyr')?'Se':'Let',se(){if(f('komfyr'))return si('Kaffen er kald. Fyrvokteren har vært lenge borte.');sett('komfyr');finn('fyrstikker','Bak kaffekjelen lå det fyrstikker!')}},
    gjemt('Støvler',302,104,[44,38],'stovler','stovler','stovel','Let','krok','Au! Nede i støvelen lå det en krok.','Bare sand igjen i støvlene.'),
    {navn:'Sjøkart',x:424,y:82,w:112,h:64,bilde:()=>'kart',verb:()=>f('ringt')&&!f('funnet')?'Finn båten':'Se',feil:'Det trengs ikke på kartet.',se(){if(f('funnet'))return si('Båten var i rute A4, helt inntil kanten.');if(f('ringt'))return sjokart();si('Et kart over havet, med øyer og skjær. Uten lys i lykta hjelper det ikke.')}},
    {navn:'Vindu',x:556,y:48,w:90,h:26,bilde:()=>'vindu',verb:()=>f('blink')?'Se blinkene':'Se ut',feil:'Det hjelper ikke å se bedre.',se(){if(f('blink'))return blinklys({navn:'Båten blinker',intro:'Tell blinkene. Det er tre tall.',tall:[5,2,4]});si('Langt der ute er det noe som blinker. Men det er for langt borte til å telle.')},bruk:{kikkert(){mist('kikkert');sett('blink');blinklys({navn:'Båten blinker',intro:'Båten blinker til oss! Tell blinkene. Det er tre tall.',tall:[5,2,4]})}}},
    {navn:'Radio',x:672,y:70,w:58,h:42,bilde:()=>'radio',verb:()=>f('lys')&&!f('ringt')?'Svar':'Lytt',se(){Lyd('surr');if(f('funnet'))return si('Kapteinen sa at nøkkelen henger bak livbøya.');if(!f('lys'))return si('Bare skurr og sus. Ingen hører oss så lenge lykta er mørk.');sett('ringt');si('Hallo! Vi ser lyset ditt! Kan du finne oss på sjøkartet?')}},
    {navn:'Skap',x:794,y:98,w:68,h:54,bilde:()=>f('skap')?'skapApen':'skap',verb:()=>f('skap')?'Se':'Åpne',feil:'Skapet har tall, ikke nøkkelhull.',se(){if(f('skap'))return si('Bare en gammel sokk igjen.');sifferlas({navn:'Oljeskap',intro:'Skapet har en lås med tre tall. Hvem kan koden?',kode:[5,2,4],feil:'Nei. Tell blinkene fra båten.',ok(){sett('skap');Lyd('apne');finn('olje','I skapet sto det ei kanne med lampeolje!')}})}},
    {navn:'Kiste',x:896,y:166,w:80,h:54,bilde:()=>f('kiste')?'kisteApen':'kiste',verb:()=>f('kiste')?'Se':'Åpne',feil:'Den passer ikke i kista.',se:()=>si(f('kiste')?'Kista er tom.':'Ei sjømannskiste. Den er låst.'),bruk:{kistenokkel(){mist('kistenokkel');sett('kiste');Lyd('apne');finn('kikkert','I kista lå det en lang kikkert!')}}},
    pynt('Køye',992,288,[64,122],'koye','Ligg','Myk køye. Men jeg kan ikke sove nå, noen trenger hjelp!',{v:90}),
    pynt('Vindeltrapp',894,408,40,'trapp','Se ned','Trappa går rundt og rundt, helt ned til sjøen. Men luka er stengt.'),
    {navn:'Livbøye',x:768,y:484,r:22,bilde:()=>'livboye',verb:()=>f('funnet')&&!f('boye')?'Let bak':'Se',se(){if(f('boye'))return si('Livbøya henger rett igjen.');if(!f('funnet'))return si('En livbøye. Den er god å ha på sjøen.');sett('boye');finn('dornokkel','Bak livbøya hang nøkkelen, akkurat som kapteinen sa!')}},
    pynt('Ratt',640,480,34,'ror','Snurr','Styrbord! Babord! Men et fyr kan ikke kjøre noe sted.'),
    {navn:'Luke',x:514,y:506,w:56,h:46,bilde:()=>'luke',verb:()=>'Se ned',feil:'Det vil jeg ikke miste i sjøen.',se:()=>si(f('fisket')?'Bølgene skvulper. Nå er det ingenting mer der nede.':'Rett ned til sjøen! Noe blankt ligger på en stein der nede. Jeg når det ikke.'),bruk:{tau(){Lyd('feil');si('Tauet når ned, men det får ikke tak i noe.')},krok(){Lyd('feil');si('Kroken er for kort. Den må henge i noe langt.')},snore(){mist('snore');sett('fisket');Lyd('plask');finn('kistenokkel','Jeg fisket opp en nøkkel!')}}},
    gjemt('Tauverk',398,492,25,'kveil','kveilTom','kveil','Ta','tau','Et langt og sterkt tau.','Bare en krok i veggen, der tauet hang.'),
    pynt('Fiskebolle',292,462,20,'fiskebolle','Se','Fisken har den beste utsikten i hele fyret.'),
    pynt('Måke',214,410,18,'maake','Prat','Måka vil bare vite om jeg har brødskiver.'),
    {navn:'Fyrlykt',x:550,y:285,r:42,bilde:()=>f('lys')?'lyktLys':f('olje')?'lyktOlje':'lykt',verb:()=>'Se',feil:'Det hører ikke hjemme i lykta.',se:()=>si(f('lys')?'Lykta lyser langt ut over havet!':f('olje')?'Det er olje i lykta nå. Den må tennes.':'Fyrlykta er tom. Den trenger olje og ild.'),bruk:{fyrstikker(){if(!f('olje')){Lyd('feil');return si('Det er ikke noe olje i lykta som kan brenne.')}mist('fyrstikker');sett('lys');Lyd('seier');si('Lykta lyser! Hør, det surrer i radioen!')},olje(){mist('olje');sett('olje');Lyd('plask');si('Gluggegluggglugg! Nå er lykta full av olje.')}}},
    {x:352,y:206,r:17,bilde:()=>'stol'},
    {navn:'Loggbok',x:352,y:206,w:36,h:30,flat:1,foran:-2,bilde:()=>'loggbok',verb:()=>'Les',se:()=>plakat('Loggboka','I boka står det hva fyrvokteren gjorde.','<p>Mandag: Mistet kistenøkkelen ned gjennom luka. Den ligger på en stein.</p><p>Tirsdag: Låste oljen inne i skapet. Bare kapteinen kan koden. Han blinker den hver kveld.</p>')},
    pynt('Anker',716,372,20,'anker','Løft','Uff! Ankeret er altfor tungt.'),
    katten('Theo',150,372,'Theo drømmer om fisk. Mye fisk.')
  ],
  hint(){
    if(har('dornokkel'))return['ut','Nøkkelen er funnet!','Bruk nøkkelen på døra.'];
    if(f('funnet'))return['boye','Husk hva kapteinen sa.','Let bak livbøya nederst til høyre.'];
    if(f('ringt'))return['kart','Kapteinen vet hva som er rundt båten.','Finn båten på sjøkartet øverst.','Den er på rad fire, helt til venstre.'];
    if(f('lys'))return['radio','Noen prøver å snakke med oss.','Svar på radioen øverst.'];
    if(f('olje'))return['tenn','Olje brenner fint.',f('komfyr')?'Bruk fyrstikkene på fyrlykta.':'Let etter fyrstikker ved komfyren.'];
    if(har('olje'))return['olje','Lykta er tom.','Bruk oljekanna på fyrlykta midt i rommet.'];
    if(f('blink'))return['skap','Blinkene er en kode.','Tell blinkene i vinduet, og åpne skapet oppe til høyre.','Koden er fem, to og fire.'];
    if(har('kikkert'))return['kikkert','Med kikkerten ser vi langt.','Bruk kikkerten på vinduet øverst.'];
    if(har('kistenokkel'))return['kiste','Hva er låst med en sånn nøkkel?','Bruk nøkkelen på kista til høyre.'];
    if(har('snore'))return['fisk','Nå kan vi fiske opp noe.','Bruk fiskesnøret på luka nederst.'];
    if(!f('stovel'))return['krok','Noe skarpt har gjemt seg.','Let i støvlene oppe til venstre.'];
    if(!f('kveil'))return['tau','Noe langt henger på veggen.','Ta tauet nederst til venstre.'];
    return['knyt','To ting i sekken hører sammen.','Trykk på kroken og så på tauet i sekken.'];
  }
});
}
