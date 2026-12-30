// Rom: Dragehula.
// Løsning: runesteinen: trekant 7, rute 6, sirkel 4 → skrinet → horn. Veggmaleriet, snu bitene → teppe. Istunnelen, skli til krystallen → krystall → steinsokkelen, speil lyset mot isen → egg. I sekken: egg + teppe → redet.
// Vedstabelen → ved → bålplassen, fakkelen → lavaen → bålplassen. Egget klekkes. Så hornet på dragen → nøkkel → døra.
{
const FIG={r:'<path d="M0 -26L22 0L0 26L-22 0Z" fill="#D8402F"/>',s:'<circle r="23" fill="#2F7FCB"/>',t:'<path d="M0 -25L26 22H-26Z" fill="#F2C230"/>'},fg=k=>`<svg viewBox="-34 -34 68 68"><g ${BLEKK}>${FIG[k]}</g></svg>`,BI={r:fg('r'),s:fg('s'),t:fg('t')};
const klekk=t=>{if(f('rede')&&f('ild')&&!f('unge')){sett('unge');Lyd('seier');si('Knekk! Egget sprakk, og ut kom en bitte liten drage!')}else si(t)};
ROMLISTE.push({
  id:'romningsrom-drage',sett:'drage',navn:'Dragehula',katt:'Tarzan',premie:'i_egg',ferdig:'Du reddet dragebarnet, fikk en ny venn og kom deg ut.',
  intro:'En stor drage sover oppå nøkkelen. Egget hennes er borte. Klarer du å finne det?',velkommen:'Hysj! Dragen sover oppå nøkkelen. Hun mumler om et egg i søvne.',
  start:()=>({x:170,y:285,v:1.6,sekk:[],valgt:null,f:{},siffer:[0,0,0],speil:[1,0,1,1,0,1,0,1,0]}),
  vegg:[[70,110],[170,42],[340,30],[520,46],[720,30],[920,44],[1040,120],[1062,290],[1046,440],[950,532],[740,540],[520,526],[330,540],[130,522],[44,420],[36,230]],
  ting:{horn:{navn:'Hornet',en:'et drakehorn'},teppe:{navn:'Teppet',en:'et varmt teppe'},krystall:{navn:'Krystallen',en:'en klar krystall'},egg:{navn:'Egget',en:'et iskaldt drageegg'},varmtegg:{navn:'Egget i teppet',en:'et egg som er pakket godt inn'},ved:{navn:'Veden',en:'to vedkubber'},fakkel:{navn:'Fakkelen',en:'en fakkel'},tentfakkel:{navn:'Den brennende fakkelen',en:'en brennende fakkel'},dornokkel:{navn:'Dragenøkkelen',en:'nøkkelen til porten'}},
  kombiner:{'egg+teppe'(){mist('egg');mist('teppe');Lyd('bit');finn('varmtegg','Egget ligger lunt i teppet. Nå må det ha et rede.')}},
  objekter:[
    ...dora({navn:'Port',feil:'Den passer ikke i porten.',se:()=>si('Porten har en flamme på seg. Den er låst.'),bruk:{dornokkel(){mist('dornokkel');vunnet()}}}),
    {navn:'Fakkelholder',x:196,y:72,w:40,h:34,bilde:()=>f('fakkel')?'fakkelstativTom':'fakkelstativ',verb:()=>f('fakkel')?'Se':'Ta',se(){if(f('fakkel'))return si('Holderen er tom.');sett('fakkel');finn('fakkel','En fakkel. Den er ikke tent.')}},
    {navn:'Runestein',x:300,y:74,w:74,h:54,bilde:()=>'runestein',verb:()=>'Les',se:()=>plakat('Runesteinen','Hvert tegn er et tall. Hvilke tall er det?',regnebilder(['{r} + {r} = 12','{r} + {s} = 10','{s} + {t} = 11'],BI))},
    {navn:'Veggmaleri',x:416,y:68,w:78,h:44,bilde:()=>f('maleri')?'maleriOk':'maleri',verb:()=>'Se',se(){if(f('maleri'))return si('Hullet bak maleriet er tomt.');snubilde({navn:'Veggmaleriet',intro:'Steinene i maleriet er snudd feil vei. Trykk på dem for å snu dem.',bilde:'dragebilde',n:4,start:[2,1,3,2,1,3,1,0,3,2,1,2,0,1,3,1],felt:'snu',ok(){sett('maleri');Lyd('apne');finn('teppe','En drage og ungen hennes! Maleriet gled opp, og bak det lå det et varmt teppe.')}})}},
    {navn:'Skrin',x:530,y:80,w:58,h:46,bilde:()=>f('skrin')?'skrinApent':'skrin',verb:()=>f('skrin')?'Se':'Åpne',feil:'Skrinet åpnes med tall.',se(){if(f('skrin'))return si('Skrinet er tomt.');sifferlas({navn:'Drageskrinet',intro:'Hvilket tall er hvert tegn? Svaret står på runesteinen.',merker:['t','r','s'].map(k=>`<svg viewBox="-34 -34 68 68" class="merkeprikk"><g ${BLEKK}>${FIG[k]}</g></svg>`),kode:[7,6,4],feil:'Nei. Begynn med de to like tegnene på runesteinen.',ok(){sett('skrin');Lyd('apne');finn('horn','I skrinet lå det et horn til å vekke drager med!')}})}},
    pynt('Krystaller',636,68,[64,42],'krystaller','Se','De lyser i mørket.'),
    pynt('Edderkopp',722,64,16,'edderkopp','Hils','Edderkoppen har støvler på alle åtte beina.'),
    {navn:'Istunnel',x:850,y:88,w:84,h:54,bilde:()=>'istunnel',verb:()=>f('is')?'Se':'Skli',se(){if(f('is'))return si('Brr! Jeg skled nok for i dag.');glid({navn:'Istunnelen',intro:'Det er så glatt at du sklir til noe stopper deg. Finn veien til krystallen!',kart:['S#........','...#.#.M..','......#..#','#........#','..........','...#....#.','..#.......'],bildeH:'jente0',maal:'<path d="M0 -24L18 -4L11 22H-11L-18 -4Z" fill="#8CC7F0"/><path d="M0 -24L-5 -4L-11 22M0 -24L5 -4L11 22" stroke="#fff"/>',ok(){sett('is');finn('krystall','Jeg fikk tak i krystallen!')}})}},
    {navn:'Isblokk',x:980,y:160,r:28,bilde:()=>f('smeltet')?'isvann':'isblokk',verb:()=>'Se',feil:'Isen er altfor tykk.',se:()=>si(f('smeltet')?'Isen er blitt til vann.':'Et drageegg er frosset fast inne i isen! Noe varmt må smelte den.'),bruk:{tentfakkel(){Lyd('feil');si('Fakkelen er for liten til å smelte så tykk is.')}}},
    {navn:'Steinsokkel',x:1010,y:290,r:24,bilde:()=>f('krystall')?'sokkelKrystall':'sokkel',verb:()=>f('krystall')&&!f('smeltet')?'Snu speil':'Se',feil:'Det passer ikke på sokkelen.',se(){if(f('smeltet'))return si('Krystallen glitrer.');if(!f('krystall'))return si('En stråle av sollys treffer sokkelen. Noe klart mangler her.');this.gaate()},gaate(){lysstraale({intro:'Send lyset gjennom hula til krystallen, så smelter isen. Trykk på speilene for å snu dem.',B:7,H:5,D:72,rad:0,SP:[[5,4],[0,3],[2,0],[0,2],[5,2],[2,3],[3,4],[3,2],[6,2]],STEIN:[[5,0],[0,4],[3,1],[4,0]],MAL:[6,4],ok(){sett('smeltet');Lyd('plask');finn('egg','Lyset smeltet isen! Drageegget er fritt. Men det er iskaldt.')}})},bruk:{krystall(){mist('krystall');sett('krystall');this.gaate()}}},
    {navn:'Lava',x:944,y:496,w:130,h:52,verb:()=>'Se',feil:'Nei! Det vil brenne opp.',se:()=>si('Glovarm lava! Ikke gå for nær.'),bruk:{fakkel(){mist('fakkel');finn('tentfakkel','Fakkelen tok fyr med en gang!')}}},
    pynt('Lavastein',806,430,18,'lavastein','Kjenn på','Au, den er varm!'),
    {navn:'Bålplass',x:700,y:470,r:25,bilde:()=>f('ild')?'baal2':f('ved')?'baal1':'baal0',verb:()=>'Se',feil:'Det bør ikke brenne opp.',se:()=>si(f('ild')?'Bålet varmer hele redet.':f('ved')?'Veden er klar. Nå må den tennes.':'En kald bålplass rett ved et rede.'),bruk:{ved(){mist('ved');sett('ved');Lyd('bit');si('Veden ligger klar.')},fakkel(){Lyd('feil');si('Fakkelen er ikke tent.')},tentfakkel(){if(!f('ved')){Lyd('feil');return si('Det er ikke noe ved å tenne på.')}mist('tentfakkel');sett('ild');Lyd('surr');klekk('Bålet knitrer! Så varmt og godt det ble.')}}},
    {navn:'Rede',x:606,y:464,r:30,bilde:()=>f('unge')?'rede2':f('rede')?'rede1':'rede0',verb:()=>'Se',feil:'Det hører ikke til i redet.',se:()=>si(f('unge')?'Den lille dragen kvekker. Den vil ha mamma!':f('rede')?'Egget ligger lunt, men det må ha det varmere for å klekkes.':'Et tomt drakerede. Her mangler det et egg.'),bruk:{egg(){Lyd('feil');si('Egget er iskaldt. Det må pakkes inn i noe varmt først.')},varmtegg(){mist('varmtegg');sett('rede');klekk('Egget ligger i redet. Nå trenger det varme fra et bål.')}}},
    gjemt('Vedstabel',482,494,[68,42],'ved','vedTom','stabel','Ta','ved','Tørr ved. Den brenner godt!','Bare noen pinner igjen.'),
    pynt('Gullhaug',366,500,[90,54],'gullhaug','Se','Gull og kroner! Men jeg tar ingenting fra en drage.'),
    pynt('Knokler',258,496,[60,38],'knokler','Se','Restene av dragens middag. Det var visst en kjempelaks.'),
    pynt('Rustning',112,170,24,'rustning','Bank på','Tom. Ridderen løp sin vei uten den.'),
    pynt('Dryppstein',300,390,19,'stalagmitt','Klapp','Drypp, drypp. Den har vokst i tusen år.'),
    pynt('Dryppstein',800,250,19,'stalagmitt','Klapp','Den er glatt og kald.'),
    pynt('Flaggermus',300,200,[46,26],'flaggermus','Se','Flaggermusa sover like dypt som dragen.',{flat:1}),
    {navn:'Drage',x:550,y:270,w:190,h:104,puster:1,bilde:()=>f('vaken')?'drakeVaken':'drake',verb:()=>'Hvisk',feil:'Dragen fnyser i søvne. Hun vil ikke ha det.',se:()=>si(f('vaken')?'Dragen smiler til ungen sin.':f('unge')?'Hun sover fortsatt dypt. Vi må vekke henne!':'Zzz. Hvor er egget mitt? mumler dragen i søvne.'),bruk:{horn(){if(!f('unge')){Lyd('feil');return si('Nei, vent! Uten egget blir hun bare sint. Vi må finne det først.')}mist('horn');sett('vaken');Lyd('hoho');finn('dornokkel','Tuuut! Dragen våknet og så ungen sin. Hun ble så glad at hun ga meg nøkkelen!')},varmtegg(){Lyd('feil');si('Egget må i redet først.')}}},
    katten('Tarzan',130,430,'Tarzan synes at dragen er en veldig stor katt.')
  ],
  hint(){
    if(har('dornokkel'))return['ut','Dragen er vennen vår nå!','Bruk nøkkelen på porten.'];
    if(f('unge')&&har('horn'))return['vekk','Mamma må få se ungen sin.','Bruk hornet på dragen.'];
    if(!f('is'))return['is','Noe blinker inne i isen.','Skli inn i istunnelen oppe til høyre.','Tenk baklengs fra krystallen. Hvor må du stå for å skli rett inn i den?'];
    if(!f('smeltet'))return['lys','Sola kan smelte is.','Bruk krystallen på steinsokkelen til høyre, og snu speilene.','Følg lyset fra sola, og snu ett speil av gangen. Alle speilene skal brukes.'];
    if(!f('maleri'))return['maleri','Egget er kaldt. Kanskje noe er gjemt bak et bilde?','Snu bitene i veggmaleriet øverst.'];
    if(har('egg'))return['pakk','Egget fryser.','Trykk på teppet og så på egget i sekken.'];
    if(har('varmtegg'))return['rede','Hvor skal et egg ligge?','Legg egget i redet nederst.'];
    if(!f('ved'))return f('stabel')?['legg','Veden skal brenne ved redet.','Bruk veden på bålplassen.']:['ved','Egget trenger mer varme.','Ta ved fra vedstabelen nederst.'];
    if(!f('ild')){if(!f('fakkel'))return['fakkel','Vi trenger ild.','Ta fakkelen oppe til venstre.'];if(har('fakkel'))return['lava','Hva er varmt nok til å tenne en fakkel?','Bruk fakkelen på lavaen nederst til høyre.'];return['tenn','Nå kan vi tenne bålet.','Bruk den brennende fakkelen på bålplassen.']}
    return['skrin','Vi trenger noe som kan vekke en drage.','Regn ut tegnene på runesteinen, og åpne skrinet.','To røde ruter er tolv, så én er seks. Koden er sju, seks og fire.'];
  }
});
}
