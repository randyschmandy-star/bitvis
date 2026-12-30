// Rom: Luftskipet.
// Løsning: seilkista → stoff, komfyren → lim. I sekken: stoff + lim → lapp → hullet i ballongen. Reservedelene → propell → motoren, verktøykassa → skiftenøkkel → motoren. Gassflaskene → gass → ventilen. Sandsekkene, 17 på hver side → kompass → kartbordet: F5.
// Så rattet: fly mellom skyene til øya → nøkkel → døra.
{
const KART={B2:'<path d="M-36 28L-12 -26L4 6L16 -14L36 28Z" fill="#9AA6C2"/><path d="M-20 -8L-12 -26L-4 -8Z" fill="#fff"/>',G2:'<path d="M-34 20Q-30 -22 0 -26Q34 -20 36 18Z" fill="#A9CF7E"/>',E3:'<path d="M-30 4Q-34 -20 -10 -20Q4 -34 20 -18Q38 -14 32 6Z" fill="#7F8AA3"/><path d="M2 6L-8 22H4L-4 36" fill="none" stroke="#F2C230" stroke-width="6"/>',C5:'<path d="M-14 34L-8 -12H8L14 34Z" fill="#fff"/><path d="M-16 -12L0 -34L16 -12Z" fill="#D8402F"/>',A6:'<path d="M-36 28L-12 -26L4 6L16 -14L36 28Z" fill="#9AA6C2"/>',H1:'<path d="M-34 20Q-30 -22 0 -26Q34 -20 36 18Z" fill="#A9CF7E"/>'};
const HAVN='<path d="M-24 14Q-22 -10 0 -12Q24 -10 25 14Z" fill="#A9CF7E"/><path d="M0 -10V-28L16 -21L0 -14" fill="#D8402F"/>';
const sandsekker=()=>balanse({navn:'Sandsekkene',intro:'Luftskipet heller! Trykk på sekkene, så det blir like tungt på begge sider.',vekter:[8,7,6,5,4,3,1],feil:'Det heller fortsatt. Det skal være like mye på hver side.',ok(){sett('rett');Lyd('apne');finn('kompass','Nå er vi i balanse! Et kompass trillet ut fra under sekkene.')}});
const fly=()=>glid({navn:'Fly til øya',intro:'Vinden blåser oss rett fram til vi treffer en sky. Finn veien til øya med flagget!',kart:['..#.#.....','#....#..##','S.........','.....##...','#......M..','......#...','..#.......'],bildeH:'kort_luftskip',maal:HAVN,farger:['#BFE4F7','#CDEBFA','#fff'],ok(){sett('landet');Lyd('seier');finn('dornokkel','Vi landet mykt på øya! Dunk, sa det, og nøkkelen falt ned fra taket.')}});
ROMLISTE.push({
  id:'romningsrom-luftskip',sett:'luftskip',navn:'Luftskipet',katt:'Tarzan',premie:'i_propell',ferdig:'Du reparerte luftskipet, fløy til øya og kom deg ut.',
  intro:'Luftskipet er ødelagt, og vi driver mellom skyene. Reparer det og land trygt!',velkommen:'Vi er høyt oppe i lufta! Døra kan bare åpnes når vi har landet.',
  start:()=>({x:170,y:285,v:1.6,sekk:[],valgt:null,f:{},siffer:[0,0,0]}),
  vegg:[[230,60],[870,60],[940,84],[1000,124],[1044,190],[1072,285],[1044,380],[1000,446],[940,486],[870,510],[230,510],[150,480],[90,430],[54,360],[36,285],[54,204],[90,136],[150,88]],
  ting:{stoff:{navn:'Stoffet',en:'et stykke stoff'},lim:{navn:'Limet',en:'ei flaske lim'},limlapp:{navn:'Lappen',en:'en lapp med lim på'},propell:{navn:'Propellen',en:'en propell'},skiftenokkel:{navn:'Skiftenøkkelen',en:'en skiftenøkkel'},gass:{navn:'Gassflaska',en:'ei gassflaske'},kompass:{navn:'Kompasset',en:'et kompass'},dornokkel:{navn:'Dørnøkkelen',en:'nøkkelen til døra'}},
  kombiner:{'stoff+lim'(){mist('stoff');mist('lim');Lyd('plask');finn('limlapp','Lim på stoffet, så blir det en lapp!')}},
  objekter:[
    ...dora({feil:'Den passer ikke i døra.',se:()=>si('Å nei, ikke gå ut her! Det er langt ned til bakken.'),bruk:{dornokkel(){mist('dornokkel');vunnet()}}}),
    gjemt('Komfyr',270,92,[62,50],'komfyr','komfyr','komfyr','Let','lim','Bak grøtkjelen sto det ei flaske lim!','Grøten er blitt til lim den også.'),
    gjemt('Verktøykasse',362,88,[58,40],'verktoy','verktoyApen','kasse','Åpne','skiftenokkel','I verktøykassa lå det en skiftenøkkel.','Bare noen skruer igjen.'),
    gjemt('Seilkiste',456,94,[80,54],'kiste','kisteApen','kiste','Åpne','stoff','Kista er full av stoff til ballongen!','Resten av stoffet er for tynt.'),
    {navn:'Motor',x:580,y:96,w:76,h:58,bilde:()=>f('propell')?'motorPropell':'motor',verb:()=>'Se',feil:'Det passer ikke på motoren.',se:()=>si(f('fast')?'Motoren er klar.':f('propell')?'Propellen sitter løst. Den må skrus fast.':'Motoren mangler propell.'),bruk:{propell(){mist('propell');sett('propell');Lyd('bit');si('Propellen passer! Men den må skrus fast.')},skiftenokkel(){if(!f('propell')){Lyd('feil');return si('Det er ingenting å skru fast ennå.')}mist('skiftenokkel');sett('fast');Lyd('krra');si('Nå sitter propellen som et skudd!')}}},
    pynt('Vindu',690,76,[90,26],'koyevindu','Se ut','Skyer, skyer og en veldig overrasket måke.'),
    {navn:'Gassflasker',x:790,y:88,w:68,h:38,bilde:()=>'gasflasker',verb:()=>f('flaske')?'Se':'Ta',se(){if(f('flaske'))return si('De andre flaskene er tomme.');sett('flaske');finn('gass','Ei full flaske med ballonggass!')}},
    {navn:'Ventil',x:876,y:104,r:24,bilde:()=>'ventil',verb:()=>'Skru',feil:'Det kan ikke fylles i ballongen.',se:()=>si(f('gass')?'Ballongen er full og fin.':'Herfra går det gass opp i ballongen. Nå er det helt tomt.'),bruk:{gass(){if(!f('hull')){Lyd('feil');return si('Vent! Ballongen har et hull. Gassen vil bare sive ut.')}mist('gass');sett('gass');Lyd('surr');si('Psssj! Ballongen ble stor og rund igjen.')}}},
    pynt('Teleskop',950,150,22,'teleskop','Se','Jeg ser ei øy med et flagg! Der kan vi lande.'),
    {navn:'Ratt',x:1012,y:285,r:33,bilde:()=>'ror',verb:()=>f('landet')?'Se':'Fly',se(){if(f('landet'))return si('Vi har landet. Bra fløyet, kaptein!');if(!f('hull'))return si('Vi synker! Det er et hull i ballongen.');if(!f('gass'))return si('Ballongen må fylles med gass først.');if(!f('fast'))return si('Motoren virker ikke uten propell.');if(!f('rett'))return si('Luftskipet heller. Det går ikke an å styre!');if(!f('kurs'))return si('Hvor skal vi? Vi må finne øya på kartet først.');fly()}},
    pynt('Kanarifugl',944,412,24,'bur','Prat','Pip! Den liker å fly uten å bruke vingene.'),
    gjemt('Reservedeler',860,476,[52,42],'kasse','kasseTom','deler','Let','propell','Under eplene lå det en propell!','Kassa er tom. Jeg spiste et eple.'),
    pynt('Anker',778,476,22,'anker','Løft','Ankeret kastes ut når vi har landet.'),
    pynt('Køye',664,478,[122,52],'koye','Ligg','Den gynger så deilig.'),
    pynt('Tau',556,484,24,'kveil','Ta','Tauet er knyttet fast. Godt gjort!'),
    pynt('Bagasje',458,488,[112,36],'bagasje','Let','Bare sokker og solbriller.'),
    pynt('Fallskjerm',362,480,24,'fallskjerm','Prøv','Den ligner mest på en paraply.'),
    {navn:'Ballong',x:266,y:474,w:82,h:54,bilde:()=>f('hull')?'ballongOk':'ballong',verb:()=>'Se',feil:'Det tetter ikke hullet.',se:()=>si(f('hull')?'Lappen holder tett.':'Et stort hull! Det er derfor vi synker.'),bruk:{stoff(){Lyd('feil');si('Stoffet blåser bort. Det må ha noe som klistrer.')},lim(){Lyd('feil');si('Hullet er for stort for bare lim.')},limlapp(){mist('limlapp');sett('hull');Lyd('bit');si('Hullet er tettet! Nå trenger ballongen gass.')}}},
    {navn:'Kartbord',x:540,y:285,w:112,h:66,bilde:()=>f('kompass')?'kartbordKompass':'kartbord',verb:()=>f('kompass')&&!f('kurs')?'Finn øya':'Se',feil:'Det trengs ikke på kartet.',se(){if(f('kurs'))return si('Øya ligger i rute F5.');if(!f('kompass'))return si('Uten kompass vet jeg ikke hvilken vei kartet skal ligge.');this.gaate()},gaate(){rutekart({navn:'Himmelkartet',intro:'Hvor er øya vi skal lande på? Trykk på den riktige ruta.',B:8,H:6,ting:KART,riktig:'F5',bunn:'#CDEBFA',regler:['Øya er på samme rad som tårnet.','Øya er til høyre for tordenværet.','Øya er ikke i samme kolonne som en annen øy.'],feil:'Nei, der er det bare luft. Les reglene igjen.',ok(){sett('kurs');Lyd('funn');si('Der er øya! Nå kan vi fly dit.')}})},bruk:{kompass(){mist('kompass');sett('kompass');this.gaate()}}},
    {navn:'Sandsekker',x:770,y:300,w:104,h:42,bilde:()=>'ballast',verb:()=>f('rett')?'Se':'Flytt',se(){f('rett')?si('Sekkene ligger akkurat riktig.'):sandsekker()}},
    pynt('Talerør',340,300,18,'telefon','Prat','Hallo, maskinrommet? Å ja, det er jo meg.'),
    pynt('Måke',430,200,17,'maake','Klapp','Måka fikk gratis tur.',{flat:1}),
    katten('Tarzan',150,392,'Tarzan er kaptein. Han sover på jobben.')
  ],
  hint(){
    if(har('dornokkel'))return['ut','Vi har landet!','Bruk nøkkelen på døra.'];
    if(!f('hull')){if(har('limlapp'))return['lapp','Hullet må tettes.','Bruk lappen på ballongen nederst til venstre.'];if(!f('kiste'))return['stoff','Ballongen har et hull. Hva kan den lappes med?','Let i seilkista øverst.'];if(!f('komfyr'))return['lim','Stoffet trenger noe som klistrer.','Let ved komfyren oppe til venstre.'];return['lappe','To ting i sekken hører sammen.','Trykk på limet og så på stoffet i sekken.']}
    if(!f('gass'))return f('flaske')?['ventil','Ballongen er tom.','Bruk gassflaska på ventilen oppe til høyre.']:['flaske','Ballongen er tom.','Ta ei gassflaske øverst til høyre.'];
    if(!f('propell'))return f('deler')?['motor','Motoren mangler noe som snurrer.','Bruk propellen på motoren øverst.']:['deler','Motoren mangler en propell.','Let i reservedelene nederst til høyre.'];
    if(!f('fast'))return f('kasse')?['fast','Propellen sitter løst.','Bruk skiftenøkkelen på motoren.']:['kasse','Propellen må skrus fast.','Åpne verktøykassa øverst.'];
    if(!f('rett'))return['sekker','Luftskipet heller til siden.','Flytt sandsekkene til det er likt på begge sider.','Det skal være sytten på hver side.'];
    if(!f('kurs'))return['kart','Kompasset hjelper oss å finne veien.','Bruk kompasset på kartbordet.','Rad fem, og til høyre for tordenværet. Kolonne F.'];
    return['fly','Alt er klart!','Gå til rattet helt til høyre.','Prøv å tenke baklengs fra øya. Hvilken sky kan stoppe oss rett ved den?'];
  }
});
}
