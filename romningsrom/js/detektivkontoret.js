// Rom: Detektivkontoret.
// Løsning: fire spor. Globusen, finn ruta D2 → skuffnøkkel → skrivebordet → lupe. Lupa på hatten: brunt hår. Lupa på sofaen til høyre: grønt skjerf. Papirkurv → brev → kodetavla: UTEN BART. Vinduet, tegn fram merket i duggen: briller.
// Tavla: brunt hår, briller, uten bart, med grønt skjerf. Det er Viggo Vott. Arkivet: 9-2, 5-5 og 3+3 → telefonen 7-0-6 → bak uret → nøkkel → døra.
{
const SPORENE=['haar','briller','bart','skjerf'];
const alle=()=>SPORENE.every(k=>f(k));
const nyttSpor=(k,t)=>{sett(k);Lyd('funn');if(f('haar')&&f('skjerf'))mist('lupe');si(t)};
const NUMMER=[['Rosa Rev','2+3','8−6','2+2'],['Viggo Vott','9−2','5−5','3+3'],['Baltus Bart','6−3','4−3','4+4'],['Mina Mus','5+4','7−3','9−7']];
const tyven=()=>mistenkte({navn:'Hvem er tyven?',intro:'Brunt hår, briller, ingen bart og grønt skjerf. Hvem er det?',riktig:10,feil:'Nei, noe stemmer ikke. Tenk på alle fire sporene.',ok(){sett('tyv');si('Der er tyven! Under bildet står det Viggo Vott. Ring!')}});
const tavla=()=>skrift({navn:'Kodetavle',intro:'Brevet er skrevet med tegn. Finn bokstavene, én etter én.',ord:'UTEN BART',feil:'Det tegnet er en annen bokstav.',ok(){nyttSpor('bart','Uten bart, står det! Tyven har ikke bart. Det er et spor.')}});
const duggen=()=>tallbilde({navn:'Merket på ruta',intro:'Noen har trykket ansiktet mot ruta. Tallene viser hvor det er merker.',bilde:['##...##','#.#.#.#','#.###.#','###.###'],felt:'dugg',farge:'#2F7FCB',ok(){nyttSpor('briller','Et merke etter briller! Tyven har briller. Det er et spor.')}});
const hus='<path d="M-22 22V-4L0 -24L22 -4V22Z" fill="#E88AA6"/><path d="M-6 22V6H6V22" fill="#8F5226"/>',tre='<path d="M-4 24V6H4V24Z" fill="#8F5226"/><circle cy="-6" r="17" fill="#74C266"/>',baat='<path d="M-24 6H24L16 20H-16Z" fill="#D8402F"/><path d="M0 4V-24L18 0Z" fill="#fff"/>',fjell='<path d="M-26 22L-8 -20L4 0L12 -12L26 22Z" fill="#9AA6C2"/>';
const kloden=()=>rutekart({navn:'Globusen',intro:'Globusen har en hemmelig knapp. Reglene sier hvor den er. Trykk på riktig rute.',B:6,H:4,ting:{A2:hus,F2:tre,C1:baat,E4:fjell,B3:tre},riktig:'D2',regler:['Knappen er på samme rad som huset.','Knappen er ikke rett ved siden av huset eller treet på den raden.','Knappen er ikke rett under båten.'],feil:'Nei, ikke der. Les alle reglene.',ok(){sett('globus');Lyd('apne');finn('skuffnokkel','Klikk! Globusen gikk opp, og der lå det en liten nøkkel.')}});
ROMLISTE.push({
  id:'romningsrom-detektiv',sett:'detektiv',ver:3,navn:'Detektivkontoret',katt:'Theo',premie:'i_lupe',ferdig:'Du løste saken og kom deg ut.',
  intro:'Noen har tatt nøkkelen til kontoret! Finn fire spor, og løs saken.',velkommen:'Nøkkelen er stjålet igjen! Finn fire spor, så finner vi tyven.',
  start:()=>({x:170,y:285,v:1.6,sekk:[],valgt:null,f:{},siffer:[0,0,0],bokstaver:0}),
  vegg:[[40,82],[200,82],[200,32],[1060,32],[1060,488],[900,488],[900,538],[40,538]],
  ting:{skuffnokkel:{navn:'Skuffnøkkelen',en:'en liten nøkkel'},lupe:{navn:'Lupa',en:'en lupe'},brev:{navn:'Brevet',en:'et hemmelig brev'},dornokkel:{navn:'Dørnøkkelen',en:'nøkkelen til døra'},pipe:{navn:'Pipa',en:'en pipe'}},
  objekter:[
    {navn:'Fotspor',x:260,y:400,w:88,h:38,flat:1,foran:-12,bilde:()=>'fotspor',verb:()=>'Se',feil:'Det hjelper ikke.',se:()=>si('Fotspor! De passer akkurat til mine egne sko. Hm.'),bruk:{lupe(){Lyd('feil');si('Jeg ser det tydelig nå. Det er mine egne fotspor!')}}},
    {navn:'Dør',x:44,y:285,w:16,h:100,foran:14,flat:1,dx:-4,naar:()=>!f('dor'),bilde:()=>'dor',verb:()=>'Åpne',feil:'Den passer ikke i døra.',se:()=>si('Døra er låst, og nøkkelen er stjålet.'),bruk:{dornokkel(){mist('dornokkel');vunnet()}}},
    {x:44,y:285,r:1,flat:1,dx:-4,bilde:()=>'apning',naar:()=>f('dor')},
    {navn:'Frakk',x:84,y:108,w:46,h:42,bilde:()=>'frakk',verb:()=>'Let',se:()=>si('Lommene er tomme. Bare en gammel karamell.')},
    {navn:'Kodetavle',x:154,y:104,w:76,h:38,bilde:()=>'kodetavle',verb:()=>f('brev')&&!f('bart')?'Les':'Se',feil:'Det er ikke noe å lese på det.',se(){if(f('bart'))return si('På brevet sto det: Uten bart.');if(f('brev'))return tavla();si('Her står det hvilken bokstav hvert tegn er.')},bruk:{brev(){sett('brev');mist('brev');tavla()}}},
    {navn:'Bilder',x:278,y:56,w:98,h:38,bilde:()=>'bilderOk',verb:()=>'Se',se:()=>si('To bilder fra en sak som er løst. Ingen nye spor her.')},
    {navn:'Veggur',x:368,y:66,w:44,h:54,bilde:()=>f('ur')?'urApen':'ur',verb:()=>f('ringt')&&!f('ur')?'Let bak':'Se',se(){if(f('ur'))return si('Tikk, takk. Ingenting mer bak uret.');if(!f('ringt'))return si('Tikk, takk, tikk, takk. Uret henger litt skjevt.');sett('ur');finn('dornokkel','Bak uret hang nøkkelen til døra!')}},
    {navn:'Bokhylle',x:480,y:54,w:122,h:38,bilde:()=>'bokhylle',verb:()=>'Les',se:()=>si('Alle bøkene handler om mysterier.')},
    {navn:'Mistenkte',x:622,y:56,w:98,h:42,bilde:()=>f('tyv')?'mistenkteOk':'mistenkte',verb:()=>'Se',se(){if(f('tyv'))return si('Viggo Vott er tyven. Finn nummeret og ring!');if(alle())return tyven();const n=SPORENE.filter(k=>f(k)).length;si(n===3?'Vi har tre spor. Vi trenger ett til.':n===2?'Vi har to spor. Vi trenger to til.':n===1?'Vi har ett spor. Vi trenger tre til.':'Tolv mistenkte! Vi trenger fire spor for å finne tyven.')}},
    {navn:'Vindu',x:730,y:48,w:80,h:24,bilde:()=>'vindu',verb:()=>'Se',se(){f('briller')?si('Merket etter brillene er der fortsatt.'):duggen()}},
    {navn:'Arkiv',x:828,y:56,w:62,h:40,bilde:()=>'arkiv',verb:()=>'Les',se(){ark(`<h1>Telefonnumre</h1><table class="tabell">${NUMMER.map(([n,...t])=>`<tr><td>${n}</td>${t.map(q=>`<td>${q}</td>`).join('')}</tr>`).join('')}</table>`);si('Telefonnumrene er skrevet som regnestykker. Lurt!')}},
    {navn:'Hatt',x:902,y:60,r:20,bilde:()=>'hatt',verb:()=>'Se',feil:'Det hjelper ikke. Jeg må se nærmere.',se:()=>si(f('haar')?'Et brunt hår lå i hatten. Tyven har brunt hår!':'Dette er ikke min hatt! Det er noe bitte lite inni den.'),bruk:{lupe(){nyttSpor('haar','Et brunt hår i hatten! Tyven har brunt hår. Det er et spor.')}}},
    {navn:'Globus',x:964,y:66,r:26,bilde:()=>f('globus')?'globusApen':'globus',verb:()=>f('globus')?'Se':'Åpne',se(){f('globus')?si('Globusen er hul. For et gjemmested!'):kloden()}},
    {navn:'Plante',x:1030,y:66,r:20,bilde:()=>'plante',verb:()=>'Let',se:()=>si('Ingen spor her. Bare en bille.')},
    {navn:'Akvarium',x:1032,y:186,w:42,h:68,v:90,bilde:()=>'akvarium',verb:()=>'Se',se:()=>si('Fiskene så alt. Men de sier ikke noe.')},
    {navn:'Sofa',x:1030,y:312,w:48,h:106,v:90,bilde:()=>'sofa',verb:()=>'Let',feil:'Det hjelper ikke. Jeg må se nærmere.',se:()=>si(f('skjerf')?'Tre knapper og en blyant. Ingen av dem er et spor.':'Noe tynt sitter fast mellom putene. Det er for lite til å se.'),bruk:{lupe(){nyttSpor('skjerf','En grønn ulltråd i sofaen! Tyven har et grønt skjerf.')}}},
    {navn:'Platespiller',x:1022,y:430,w:60,h:48,bilde:()=>'grammofon',verb:()=>'Spill',se(){Lyd('gitar');si('Spennende musikk. Perfekt til en krim.')}},
    {navn:'Telefon',x:852,y:510,w:48,h:42,bilde:()=>'telefon',verb:()=>f('tyv')&&!f('ringt')?'Ring':'Se',feil:'Det går ikke å ringe med det.',se(){if(f('ringt'))return si('Tuuut. Viggo har lagt på.');if(!f('tyv'))return si('En rød telefon. Hvem skal jeg ringe til?');sifferlas({navn:'Telefon',intro:'Ring til Viggo Vott. Hva er nummeret?',kode:[7,0,6],knapp:'Ring',feil:'Feil nummer! Se i arkivet, og regn en gang til.',ok(){sett('ringt');Lyd('funn');si('Unnskyld! sier Viggo. Jeg hengte nøkkelen bak uret.')}})}},
    {navn:'Papirkurv',x:758,y:512,r:18,bilde:()=>f('kurv')?'kurvTom':'kurv',verb:()=>'Let',se(){if(f('kurv'))return si('Bare en bananlapp igjen.');sett('kurv');finn('brev','Et krøllet brev med rare tegn på!')}},
    {navn:'Kaffekopp',x:650,y:506,w:60,h:42,bilde:()=>'kopp',verb:()=>'Se',se:()=>si('Kald kaffe. Den er min egen, fra i går.')},
    {navn:'Sofa',x:460,y:508,w:106,h:46,v:180,bilde:()=>'sofa',verb:()=>'Sitt',se:()=>si('Her sitter alle som trenger hjelp.')},
    {navn:'Lampe',x:360,y:514,r:17,bilde:()=>'lampe',verb:()=>'Se',se:()=>si('Lampa lyser rett i øynene mine. Hvor var du i går?')},
    {navn:'Skrivebord',x:550,y:285,w:120,h:52,bilde:()=>f('skuff')?'skrivebordApent':'skrivebord',verb:()=>f('skuff')?'Se':'Åpne',feil:'Det passer ikke i skuffen.',se:()=>si(f('skuff')?'Skuffen er tom nå.':'Skuffen er låst med en liten lås.'),bruk:{skuffnokkel(){sett('skuff');mist('skuffnokkel');Lyd('apne');finn('lupe','I skuffen lå lupa mi! Nå kan jeg se små ting.')}}},
    {x:550,y:234,r:16,bilde:()=>'stol'},
    {navn:'Theo',x:150,y:480,r:20,puster:1,bilde:()=>'theo',verb:()=>'Klapp',se(){Lyd('purr');si('Theo har også vært mistenkt. For å stjele fisk.')}},
    {navn:'Pipe',x:840,y:240,r:11,flat:1,naar:()=>!f('pipe'),bilde:()=>'pipe',verb:()=>'Ta',se(){sett('pipe');finn('pipe','En pipe. Den blåser bare såpebobler.')}}
  ],
  hint(){
    if(har('dornokkel'))return['ut','Saken er løst!','Bruk nøkkelen på døra.'];
    if(har('skuffnokkel'))return['skuff','Nøkkelen er liten. Hva er låst?','Bruk nøkkelen på skrivebordet.'];
    if(har('lupe')&&!f('haar'))return['hatt','Noe er for smått til å se uten lupe.','Bruk lupa på hatten oppe til høyre.'];
    if(har('lupe')&&!f('skjerf'))return['sofa','Noe tynt sitter fast der man sitter.','Bruk lupa på sofaen til høyre.'];
    if(har('brev')||f('brev')&&!f('bart'))return['brev','Tegnene på brevet står på en tavle.','Bruk brevet på kodetavla oppe til venstre.'];
    if(f('ringt'))return['ur','Viggo sa hvor nøkkelen er.','Let bak uret øverst.'];
    if(f('tyv'))return['ring','Hvor kan man finne et telefonnummer?','Se i arkivet. Regn ut de tre stykkene til Viggo Vott.','Nummeret er sju, null og seks.'];
    if(alle())return['tyv','Nå har vi alle fire sporene.','Se på tavla med mistenkte.','Se etter brunt hår, briller, ingen bart og grønt skjerf.'];
    if(!f('globus'))return['globus','Globusen skjuler noe.','Finn huset på globusen, og let på samme rad.','Knappen er to ruter til venstre for treet på den raden.'];
    if(!f('kurv'))return['kurv','Noen har kastet noe viktig.','Let i papirkurven nederst.'];
    return['vindu','Noen har stått og kikket ut av vinduet.','Tegn fram merket på ruta. Tallene viser hvor mange på rad.','Bildet blir et par briller.'];
  }
});
}
