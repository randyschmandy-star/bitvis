// Rom: Piratkahytten.
// Løsning: eplekasse → eple → papegøye → nøkkel → kiste → fyrstikker → lykt → luke → brekkjern → tønne → brev → kartbordet, finn krysset (B3) → ankeret → skapnøkkel → skap → lappen: 5-2-7 på døra.
// Tre flasker, to kanoner og fire tønner. Bananen i køya er et blindspor.
{
const PALME='<path d="M-2 24Q4 2 0 -10" fill="none" stroke="#8F5226" stroke-width="7"/><path d="M0 -10Q-18 -26 -26 -6Q-12 -12 0 -10Q-8 -30 8 -28Q6 -16 0 -10Q18 -26 26 -4Q12 -12 0 -10Z" fill="#74C266"/>',FJELL='<path d="M-26 22L-8 -20L4 0L12 -12L26 22Z" fill="#9AA6C2"/><path d="M-14 -6L-8 -20L-1 -8Z" fill="#fff"/>',HVAL='<path d="M-24 6Q-22 -14 0 -14Q18 -12 18 4L26 -6L25 10Q12 18 -6 16Q-24 14 -24 6Z" fill="#5DA5E0"/><circle cx="-13" cy="0" r="2.5" fill="#2B2B44"/>';
const stykker=()=>[['flaske','+','kanon'],['tonne','−','kanon'],['flaske','+','tonne']].map(l=>`<div class="stykke">${l.map(n=>MAAL.pirat[n]?`<img src="${url(n)}" alt="">`:n).join('')}</div>`);
ROMLISTE.push({
  id:'romningsrom-pirat',sett:'pirat',ver:2,navn:'Piratkahytten',katt:'Tiko',premie:'kisteApen',ferdig:'Du kom deg ut av piratkahytten.',
  intro:'Døra er låst, og papegøyen vet mer enn den sier. Finn skatten, og kom deg ut!',velkommen:'Døra er låst. Skyv fingeren dit jenta skal gå. Noen her inne er sulten!',
  start:()=>({x:190,y:285,v:1.6,sekk:[],valgt:null,f:{},siffer:[0,0,0]}),
  vegg:[[58,32],[854,32],[915,70],[970,125],[1020,195],[1050,250],[1060,285],[1050,320],[1020,375],[970,445],[915,500],[854,538],[58,538],[50,480],[44,400],[42,285],[44,170],[50,90]],
  ting:{eple:{navn:'Eplet',en:'et eple'},banan:{navn:'Bananen',en:'en banan'},nokkel:{navn:'Nøkkelen',en:'en nøkkel'},fyrstikker:{navn:'Fyrstikkene',en:'fyrstikker'},lykt:{navn:'Lykta',en:'en lykt som lyser'},kubein:{navn:'Brekkjernet',en:'et brekkjern'},brev:{navn:'Brevet',en:'et gammelt brev'},skapnokkel:{navn:'Skapnøkkelen',en:'nøkkelen til skapet'}},
  objekter:[
    {navn:'Teppe',x:270,y:262,r:48,flat:1,foran:-34,bilde:()=>f('teppe')?'teppeFlyttet':'teppe',verb:()=>f('teppe')?'Se':'Løft',se(){sett('teppe');si('Ingenting under teppet. Bare en bille som ville sove.')}},
    {navn:'Luke',x:690,y:476,w:80,h:86,dy:10,bilde:()=>f('luke')?'lukeLys':'lukeMork',verb:()=>'Se ned',feil:'Det hjelper ikke. Det er for mørkt der nede.',
      se(){si(f('luke')?'Lykta lyser der nede. Det er ikke mer å finne.':'Det er helt mørkt der nede. Jeg trenger lys.')},bruk:{lykt(){sett('luke');mist('lykt');finn('kubein','Lykta lyste opp hullet. Der lå det et brekkjern!')}}},
    {x:690,y:436,r:1,flat:1,bilde:()=>'lem'},
    {navn:'Dør',x:46,y:285,w:16,h:100,foran:14,flat:1,dx:-6,dy:0,bilde:()=>'dor',naar:()=>!f('dor'),verb:()=>'Åpne',feil:'Hengelåsen har ikke nøkkelhull. Den vil ha tre tall.',se(){sifferlas({navn:'Hengelås',intro:f('skap')?'Tell tingene i rommet, og regn ut. Så stiller du tallene.':'Hengelåsen vil ha tre tall. Men hvilke?',merker:f('skap')?stykker():[],kode:[5,2,7],ok:vunnet,feil:()=>f('skap')?'Ikke riktig ennå. Tell en gang til!':'Ikke riktig. Kanskje noen har skrevet det ned?'})}},
    {x:46,y:285,r:1,flat:1,dx:-6,bilde:()=>'dorApen',naar:()=>f('dor')},
    {navn:'Køye',x:128,y:84,w:124,h:80,bilde:()=>f('pute')?'sengLoft':'seng',verb:()=>f('pute')?'Se':'Let',se(){if(f('pute'))return si('Bamsen passer på senga.');sett('pute');finn('banan','Bamsen har gjemt en banan under puta!')}},
    {x:98,y:84,r:1,flat:1,v:90,bilde:()=>'bamse'},
    {navn:'Plante',x:78,y:168,r:20,bilde:()=>'plante',verb:()=>'Se',se:()=>si('En palme i potte. Den lukter sommer.')},
    {navn:'Globus',x:222,y:62,r:18,bilde:()=>'globus',verb:()=>'Snurr',se:()=>si('Surr! Fingeren stoppet midt i havet.')},
    {navn:'Skap',x:300,y:62,w:84,h:40,dy:4,bilde:()=>f('skap')?'skapApent':'skap',verb:()=>f('skap')?'Les':'Åpne',feil:'Det passer ikke i låsen på skapet.',
      se(){f('skap')?this.lapp():si('Skapet er låst. Låsen er lilla.')},lapp(){ark(`<h1>Lappen i skapet</h1><div class="rad">${stykker().join('')}</div>`);si('Tre regnestykker! Tell flasker, kanoner og tønner i rommet.')},
      bruk:{skapnokkel(){sett('skap');mist('skapnokkel');Lyd('apne');this.lapp()}}},
    {navn:'Bokhylle',x:410,y:54,w:136,h:38,bilde:()=>'bokhylle',verb:()=>'Les',se:()=>si('En bok om pirater. De skriver kart og gjemmer brev.')},
    {navn:'Papegøye',x:530,y:76,r:26,bilde:()=>'papegoye',verb:()=>'Snakk',feil:'Krra! Nei takk! Jeg vil ha noe rødt!',
      se(){Lyd('krra');si(f('pap')?'Krra! Takk for eplet! Skumle kister, krra!':'Krra! Sulten! Jeg vil ha noe rødt og rundt!')},
      bruk:{eple(){sett('pap');mist('eple');Lyd('krra');finn('nokkel','Krra! Papegøyen tok eplet og slapp en nøkkel.')}}},
    {navn:'Komfyr',x:640,y:62,w:72,h:50,bilde:()=>'ovn',verb:()=>'Lukt',se:()=>si('Mmm, fiskesuppe. Den er litt for varm.')},
    {navn:'Bøtte',x:714,y:62,r:20,bilde:()=>'botte',verb:()=>'Se',se:()=>si('Blubb! En liten fisk svømmer rundt i bøtta.')},
    {navn:'Tau',x:782,y:66,r:24,bilde:()=>'tau',verb:()=>'Se',se:()=>si('Et langt tau. Det sitter helt fast.')},
    {navn:'Kanon',x:880,y:106,r:28,v:-62,bilde:()=>'kanon',verb:()=>'Se',se:()=>si('Kanonen er tom. Heldigvis!')},
    {navn:'Kikkert',x:968,y:172,r:20,v:60,bilde:()=>'kikkert',verb:()=>'Kikk',se:()=>si('Du ser en hval langt der ute!')},
    {navn:'Ratt',x:1004,y:285,r:31,bilde:()=>'ratt',verb:()=>'Drei',se:()=>si('Skuta svinger litt. Hei og hå!')},
    {navn:'Anker',x:978,y:392,r:22,v:-30,bilde:()=>'anker',verb:()=>f('kart')&&!f('anker')?'Let':'Løft',se(){if(f('kart')&&!f('anker')){sett('anker');return finn('skapnokkel','Hiv og hå! Under ankeret lå det en lilla nøkkel.')}si('Uff! Ankeret er altfor tungt.')}},
    {navn:'Kanon',x:880,y:464,r:28,v:62,bilde:()=>'kanon',verb:()=>'Se',se:()=>si('Kanonen peker ut mot havet.')},
    {navn:'Kanonkuler',x:800,y:498,r:28,bilde:()=>'kuler',verb:()=>'Se',se:()=>si('Tunge, runde kanonkuler. Hvor mange er det?')},
    {navn:'Sekk',x:602,y:508,r:24,bilde:()=>'sekk',verb:()=>'Let',se:()=>si('Bare mel. Atsjo!')},
    {navn:'Eplekasse',x:532,y:506,w:58,h:48,bilde:()=>'kasse',verb:()=>'Ta',se(){if(har('eple'))return si('Du har allerede et eple.');finn('eple','Et rødt og rundt eple. Hvem har lyst på det?')}},
    {navn:'Tønne',x:440,y:506,r:26,dx:0,bilde:()=>f('tonne')?'tonneApen':'tonneSpikret',verb:()=>f('tonne')?'Se':'Åpne',feil:'Det virker ikke. Plankene er spikret fast.',
      se(){si(f('tonne')?'Tønna er tom nå.':'Lokket er spikret fast. Jeg trenger noe å brekke med.')},bruk:{kubein(){sett('tonne');mist('kubein');Lyd('apne');finn('brev','Knekk! Lokket er av. I tønna lå det et gammelt brev.')}}},
    {navn:'Kiste',x:330,y:504,w:74,h:48,bilde:()=>f('kiste')?'kisteApen':'kiste',verb:()=>f('kiste')?'Se':'Åpne',feil:'Kista rører seg ikke. Den vil ha en nøkkel.',
      se(){si(f('kiste')?'Bare noen gullmynter igjen.':'Kista er låst. Den trenger en nøkkel.')},bruk:{nokkel(){sett('kiste');mist('nokkel');Lyd('apne');finn('fyrstikker','Klikk! I kista lå det en eske fyrstikker.')}}},
    {navn:'Tønne',x:84,y:509,r:26,bilde:()=>'tonne',verb:()=>'Se',se:()=>si('Tønna er full av vann.')},
    {navn:'Tønne',x:152,y:510,r:26,bilde:()=>'tonne',verb:()=>'Se',se:()=>si('Saltet fisk. Æsj, for en lukt!')},
    {navn:'Tønne',x:84,y:447,r:26,bilde:()=>'tonne',verb:()=>'Se',se:()=>si('Denne tønna er tom.')},
    {navn:'Kartbord',x:520,y:285,w:146,h:96,bilde:()=>'bord3',verb:()=>f('brev')&&!f('kart')?'Let':'Se',feil:'Det hører ikke til på kartet.',
      se(){if(f('kart'))return si('Krysset på kartet er ved ankeret.');if(f('brev'))return this.finn();si('Et kart over øya. Men hvor er skatten? Det står ikke her.')},
      finn(){rutekart({navn:'Skattekartet',intro:'Brevet forteller hvor krysset er. Trykk på riktig rute.',B:5,H:4,ting:{B1:PALME,D3:FJELL,E1:HVAL,A4:PALME},riktig:'B3',bunn:'#F2DFA8',regler:['Krysset er på samme rad som fjellet.','Krysset er to ruter under en palme.'],feil:'Nei, ikke der. Les brevet en gang til.',ok(){sett('kart');Lyd('funn');si('Der er krysset! Det står: Let under ankeret.')}})},
      bruk:{brev(){sett('brev');mist('brev');this.finn()}}},
    {x:520,y:360,r:15,bilde:()=>'krakk'},
    {navn:'Lykt',x:748,y:272,w:52,h:52,bilde:()=>f('lykt')?'lyktbordTomt':'lyktbord',verb:()=>'Se',feil:'Det kan ikke tenne lykta.',se(){si(f('lykt')?'Bordet er tomt.':'Lykta er slukket. Jeg trenger noe å tenne den med.')},
      bruk:{fyrstikker(){sett('lykt');mist('fyrstikker');finn('lykt','Nå lyser lykta. Hvor er det mørkt?')}}},
    {navn:'Gitar',x:862,y:318,r:16,v:35,bilde:()=>'gitar',verb:()=>'Spill',se(){Lyd('gitar');si('Pling, plong! En ekte sjørøversang.')}},
    {navn:'Tiko',x:645,y:392,r:20,v:-40,puster:1,bilde:()=>'tiko',verb:()=>'Klapp',se(){Lyd('purr');si('Tiko maler. Trykk på Tiko øverst hvis du vil ha hjelp.')}},
    {navn:'Flaske',x:216,y:514,r:12,v:70,flat:1,bilde:()=>'flaske',verb:()=>'Se',se:()=>si('En tom, grønn flaske.')},
    {navn:'Flaske',x:912,y:208,r:12,v:-30,flat:1,bilde:()=>'flaske',verb:()=>'Se',se:()=>si('En grønn flaske. Ingen brev i den.')},
    {navn:'Flaske',x:392,y:152,r:12,v:110,flat:1,bilde:()=>'flaske',verb:()=>'Se',se:()=>si('En flaske som triller når skuta gynger.')}
  ],
  hint(){
    if(har('skapnokkel'))return['skap','Nøkkelen er lilla. Hva har en lilla lås?','Bruk nøkkelen på skapet øverst.'];
    if(f('skap'))return['kode','Lappen i skapet viser hva du skal telle.','Det er tre flasker, to kanoner og fire tønner.','Tallene er fem, to og sju.'];
    if(har('eple')&&!f('pap'))return['pap','Hvem liker rød mat?','Gi eplet til papegøyen.'];
    if(har('nokkel'))return['kiste','Hva i rommet er låst?','Bruk nøkkelen på kista nederst.'];
    if(har('fyrstikker'))return['tenn','Noe i rommet er slukket.','Bruk fyrstikkene på lykta, på det lille bordet.'];
    if(har('lykt'))return['luke','Finn et sted som er mørkt.','Bruk lykta på luka i gulvet.'];
    if(har('kubein'))return['tonne','Noe er spikret fast.','Bruk brekkjernet på tønna med planker over.'];
    if(har('brev')||f('brev')&&!f('kart'))return['kart','Brevet handler om skatten på kartet.','Bruk brevet på kartbordet.','Finn palmen helt øverst til venstre, og gå to ruter ned.'];
    if(f('kart'))return['anker','Krysset er ved ankeret.','Gå til ankeret til høyre, og let under det.'];
    return['eple','Papegøyen er sulten. Den vil ha noe rødt.','Ta et eple i eplekassen nederst.'];
  }
});
}
