// Rom: Filmstudioet.
// Løsning: kostymene → varmehansker → lyskasteren → lyspære. Søppelkurven → filmbiter, verktøykassa → teip. I sekken: filmbiter + teip → filmremse → klippebordet, sett bildene i rekkefølge → film. Film og pære i projektoren, slukk lyset → lerretet: tallbilde av en katt.
// Katteplakaten, snu bitene → rull, scene, opptak. Klappebrettet: scene 6, opptak 9, rull 3 → safen 3-6-9 → pokal → sokkelen → nøkkel → døra.
{
const FRO=['<ellipse cy="14" rx="9" ry="6" fill="#8F5226"/>','<ellipse cy="14" rx="9" ry="6" fill="#8F5226"/><path d="M0 10V2" stroke="#3E9B4F" stroke-width="5"/>','<path d="M0 14V-10" stroke="#3E9B4F" stroke-width="5"/><ellipse cx="-10" cy="-4" rx="9" ry="5" fill="#74C266"/>','<path d="M0 14V-22" stroke="#3E9B4F" stroke-width="5"/><ellipse cx="-11" cy="0" rx="10" ry="5" fill="#74C266"/><ellipse cx="11" cy="-8" rx="10" ry="5" fill="#74C266"/><circle cy="-26" r="8" fill="#3E9B4F"/>','<path d="M0 14V-20" stroke="#3E9B4F" stroke-width="5"/><ellipse cx="-11" cy="0" rx="10" ry="5" fill="#74C266"/><ellipse cx="11" cy="-6" rx="10" ry="5" fill="#74C266"/><circle cy="-26" r="17" fill="#E88AA6"/><circle cy="-26" r="7" fill="#F2C230"/>','<path d="M0 14V-6Q4 -20 18 -16" fill="none" stroke="#8F9B4F" stroke-width="5"/><ellipse cx="-11" cy="4" rx="10" ry="5" fill="#C9A24A"/><circle cx="22" cy="-8" r="12" fill="#C98A5A"/><path d="M-16 -6l6 3M-4 -24l6 3" stroke="#E88AA6" stroke-width="5"/>'];
const ramme=n=>`<svg viewBox="-42 -50 84 84"><g ${BLEKK}><path d="M-40 16Q0 10 40 16V32H-40Z" fill="#A8642F"/>${FRO[n]}</g></svg>`;
const klipp=()=>bytteplass({navn:'Klippebord',intro:'Bildene ligger hulter til bulter. Sett dem i riktig rekkefølge, fra frø til vissen blomst.',forklaring:'',klasse:'rammer',rekke:S.rammer,riktig:[0,1,2,3,4,5],vis:ramme,navnPaa:n=>'Bilde '+'cafdbe'[n],feil:'Filmen hopper fram og tilbake. Prøv en gang til.',ok(){sett('klippet');finn('film','Filmen er ferdig klippet! Nå kan den vises.')}});
const KATT=['#.....#','##...##','#######','#.#.#.#','#######','.##.##.','..###..'];
const plakatkode=()=>plakat('Baksiden av plakaten','Bak plakaten står det hvordan safen åpnes.','<div class="regnebilder"><div>1. Rull</div><div>2. Scene</div><div>3. Opptak</div></div>');
const visFilm=()=>tallbilde({navn:'Hva er det på filmen?',intro:'Tallene sier hvor mange ruter på rad som er svarte. Tegn bildet!',bilde:KATT,felt:'bilde',ok(){sett('katt');Lyd('funn');si('Det er en katt! Kanskje det er noe med katteplakaten?')}});
ROMLISTE.push({
  id:'romningsrom-film',sett:'film',navn:'Filmstudioet',katt:'Tiko',premie:'i_pokal',ferdig:'Du laget en film, fant gullpokalen og kom deg ut.',
  intro:'Alle har gått hjem, og du er låst inne i filmstudioet. Lag filmen ferdig, så finner du veien ut!',velkommen:'Stille i studio! Døra er låst, og filmen er ikke ferdig ennå.',
  start:()=>({x:170,y:285,v:1.6,sekk:[],valgt:null,f:{},siffer:[0,0,0],rammer:[3,0,5,2,1,4]}),
  vegg:rektangel(),
  ting:{hansker:{navn:'Hanskene',en:'en varmehanske'},paere:{navn:'Pæra',en:'ei sterk lyspære'},strimmel:{navn:'Filmbitene',en:'to filmbiter'},teip:{navn:'Teipen',en:'en rull teip'},remse:{navn:'Filmremsa',en:'ei hel filmremse'},film:{navn:'Filmrullen',en:'en ferdig film'},pokal:{navn:'Pokalen',en:'en gullpokal'},dornokkel:{navn:'Dørnøkkelen',en:'nøkkelen til døra'}},
  kombiner:{'strimmel+teip'(){mist('strimmel');mist('teip');finn('remse','Jeg teipet bitene sammen til ei lang remse.')}},
  tegnOver(){if(f('mork'))morke(.5)},
  objekter:[
    ...dora({feil:'Den passer ikke i døra.',se:()=>si('Døra er låst. Bare filmstjerner har nøkkel.'),bruk:{dornokkel(){mist('dornokkel');vunnet()}}}),
    gjemt('Kostymer',116,54,[80,38],'kostymer','kostymer','kostyme','Let','hansker','I lomma på et kostyme lå det en varmehanske!','Kapper, hatter og en falsk bart.'),
    {navn:'Klappebrett',x:216,y:62,w:44,h:36,bilde:()=>'klapp',verb:()=>'Les',se:()=>plakat('Klappebrett','Klapp! Her står alt om filmen.','<table class="tabell"><tr><td>Scene</td><td>6</td></tr><tr><td>Opptak</td><td>9</td></tr><tr><td>Rull</td><td>3</td></tr></table>')},
    {navn:'Klippebord',x:342,y:62,w:118,h:50,bilde:()=>'klippebord',verb:()=>f('remse')&&!f('klippet')?'Klipp':'Se',feil:'Det er ikke film.',se(){if(f('klippet'))return si('Filmen er ferdig klippet.');if(f('remse'))return klipp();si('Her setter de filmer sammen. Men det mangler en film.')},bruk:{remse(){mist('remse');sett('remse');klipp()},strimmel(){Lyd('feil');si('Filmen er revet i to. Bitene må settes sammen først.')}}},
    pynt('Stjerneplakat',458,56,[58,44],'plakatA','Se','Filmen heter Stjernen som forsvant. Spennende!'),
    {navn:'Katteplakat',x:540,y:56,w:58,h:44,bilde:()=>f('plakat')?'katteplakatOk':'katteplakat',verb:()=>f('katt')&&!f('plakat')?'Se nøye':'Se',se(){if(f('plakat'))return plakatkode();if(!f('katt'))return si('En plakat med en katt på. Den stirrer på meg.');snubilde({navn:'Katteplakaten',intro:'Plakaten er satt sammen av biter som er snudd. Trykk på dem for å snu dem.',bilde:'kattebilde',n:4,start:[1,2,3,1,0,3,2,2,3,1,1,3,2,0,3,1],felt:'snu',ok(){sett('plakat');Lyd('apne');plakatkode()}})}},
    pynt('Appelsinplakat',622,56,[58,44],'plakatB','Se','En film om en appelsin som lærer å svømme.'),
    pynt('Kulisse',752,54,[142,34],'kulisse','Se bak','En hel gate av papp! Husene er flate.'),
    pynt('Popkornmaskin',868,64,[50,56],'popkorn','Smak','Knas! Popkorn hører til når man skal se film.'),
    pynt('Sminkebord',972,56,[80,42],'sminkebord','Sminke','Nå har jeg en liten bart. Fint!'),
    {navn:'Lysbryter',x:1034,y:140,w:32,h:32,bilde:()=>'bryter',verb:()=>f('mork')?'Tenn lyset':'Slukk lyset',se(){Lyd('bit');if(f('mork')){delete S.f.mork;si('Lyset er på.')}else{sett('mork');si(f('film')&&f('paere')?'Lyset er slukket. Se på lerretet!':'Nå er det mørkt som på kino.')}}},
    {navn:'Lerret',x:1036,y:285,w:22,h:140,bilde:()=>f('film')&&f('paere')&&f('mork')?'lerretKatt':'lerret',verb:()=>'Se',se(){if(f('katt'))return si('Det var en katt på filmen.');if(!f('film')||!f('paere'))return si('Et stort, hvitt lerret. Her kan man vise film.');if(!f('mork'))return si('Det er for lyst til å se filmen. Kan vi slukke lyset?');visFilm()}},
    pynt('Megafon',1026,410,[36,34],'megafon','Rop','Kamera går! Å, det ble høyt.'),
    {navn:'Safe',x:986,y:506,w:62,h:52,bilde:()=>f('safe')?'safeApen':'safe',verb:()=>f('safe')?'Se':'Åpne',feil:'Safen har tall, ikke nøkkelhull.',se(){if(f('safe'))return si('Safen er tom.');sifferlas({navn:'Safe',intro:'Safen har en lås med tre tall. Hva er koden?',kode:[3,6,9],feil:'Nei. Tenk på hva som står bak plakaten.',ok(){sett('safe');Lyd('apne');finn('pokal','Åh! En pokal av gull lå i safen.')}})}},
    gjemt('Verktøykasse',878,512,[58,40],'verktoy','verktoyApen','kasse','Åpne','teip','I verktøykassa lå det en rull med teip.','Bare en skrue og en gammel saks.'),
    pynt('Ballonger',780,502,22,'ballonger','Dytt','De er til en scene med bursdag.'),
    pynt('Kamera',668,478,26,'kamera','Film','Smil! Kameraet surrer, men det er ingen film i.'),
    gjemt('Papirkurv',570,512,18,'kurv','kurvTom','kurv','Let','strimmel','Noen har revet en film i to og kastet den!','Kurven er tom.'),
    {navn:'Lyskaster',x:372,y:482,r:20,bilde:()=>f('lampe')?'lyskasterAv':'lyskaster',v:180,verb:()=>'Se',feil:'Det hjelper ikke mot varmen.',se:()=>si(f('lampe')?'Lyskasteren er mørk nå.':'Au! Pæra er altfor varm til å ta i.'),bruk:{hansker(){mist('hansker');sett('lampe');finn('paere','Med hanske på gikk det fint. En sterk lyspære!')}}},
    pynt('Palme',250,492,28,'palme','Se','Palmen er av plast. Den er med i alle filmene.'),
    {navn:'Projektor',x:770,y:285,w:62,h:42,bilde:()=>f('film')&&f('paere')?'projektorPaa':'projektor',verb:()=>'Se',feil:'Det passer ikke i projektoren.',se:()=>si(f('film')&&f('paere')?'Projektoren surrer og går!':f('film')?'Filmen er på plass. Men pæra er gått.':f('paere')?'Pæra er på plass. Men det er ingen film i.':'Projektoren mangler både film og pære.'),bruk:{film(){mist('film');sett('film');Lyd('bit');si(f('paere')?'Projektoren surrer! Nå må det bare bli mørkt.':'Filmen er på plass. Nå trengs det lys.')},paere(){mist('paere');sett('paere');Lyd('bit');si(f('film')?'Projektoren surrer! Nå må det bare bli mørkt.':'Pæra passer! Nå mangler vi bare filmen.')},remse(){Lyd('feil');si('Bildene er i feil rekkefølge. Filmen må klippes først.')}}},
    pynt('Regissørstol',650,370,20,'stolReg','Sitt','Her sitter sjefen. Det er meg i dag!'),
    {navn:'Sokkel',x:300,y:285,w:52,h:52,bilde:()=>f('sokkel')?'sokkelPokal':'sokkel',verb:()=>'Se',feil:'Det er ikke den som skal stå her.',se:()=>si(f('sokkel')?'Pokalen står der den skal.':'En tom sokkel. Det står: Til årets beste film.'),bruk:{pokal(){mist('pokal');sett('sokkel');Lyd('seier');finn('dornokkel','Klikk! Sokkelen åpnet seg, og der lå nøkkelen!')}}},
    katten('Tiko',130,440,'Tiko vil være filmstjerne. Han poserer hele tida.')
  ],
  hint(){
    if(har('dornokkel'))return['ut','Filmen fikk en lykkelig slutt!','Bruk nøkkelen på døra.'];
    if(har('pokal'))return['pokal','Hvem vant prisen for beste film?','Sett pokalen på sokkelen.'];
    if(f('plakat'))return['safe','Rull, scene og opptak. Hvor står de tallene?','Se på klappebrettet oppe til venstre.','Koden er tre, seks og ni.'];
    if(f('katt'))return['plakat','Hva så vi på filmen?','Se nøye på katteplakaten øverst.'];
    if(f('film')&&f('paere'))return f('mork')?['lerret','Filmen vises nå.','Se på lerretet til høyre.','Begynn med en rad der tallet er sju. Da er alle rutene svarte.']:['mork','På kino er det alltid mørkt.','Slukk lyset med bryteren oppe til høyre.'];
    if(har('film')||har('paere')&&f('film'))return['projektor','Noe skal i projektoren.','Bruk tingene fra sekken på projektoren.'];
    if(!f('kostyme'))return['kostyme','Skuespillere glemmer ting i lommene.','Let i kostymene oppe til venstre.'];
    if(har('hansker'))return['lampe','Hva er for varmt til å ta i?','Bruk hansken på lyskasteren nederst.'];
    if(har('remse')||f('remse')&&!f('klippet'))return['klipp','Bildene på filmen må i rekkefølge.','Bruk remsa på klippebordet.','Først frøet, så spiren, og til slutt den visne blomsten.'];
    if(!f('kurv'))return['kurv','Noen har kastet en film.','Let i papirkurven nederst.'];
    if(!f('kasse'))return['teip','Filmen er revet i to. Hva kan vi lime med?','Åpne verktøykassa nederst til høyre.'];
    if(har('strimmel'))return['lim','To ting i sekken hører sammen.','Trykk på teipen og så på filmbitene i sekken.'];
    return['paere','Projektoren trenger lys.','Bruk pæra på projektoren.'];
  }
});
}
