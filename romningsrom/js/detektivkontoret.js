// Rom: Detektivkontoret.
// Løsning: fire spor. Sofaen til høyre: grønt skjerf. Frakk → lupe → fotsporene: rødt hår. Bildene, finn forskjellene: briller. Papirkurv → brev → kodetavla: BAK URET → klokka → skuffnøkkel → skrivebordet → pulver → koppen: bart.
// Tavla med mistenkte: rødt hår, briller, bart og grønt skjerf. Det er Baltus Bart. Arkivet: 3-1-8 → telefonen → globusen → nøkkel → døra.
{
const SPORENE=['haar','briller','bart','skjerf'];
const alle=()=>SPORENE.every(k=>f(k));
const nyttSpor=(k,t)=>{sett(k);Lyd('funn');si(t)};
const NUMMER=[['Rosa Rev','5 2 4'],['Viggo Vott','7 0 6'],['Baltus Bart','3 1 8'],['Mina Mus','9 4 2']];
const tyven=()=>mistenkte({navn:'Hvem er tyven?',intro:'Rødt hår, briller, bart og grønt skjerf. Hvem har alt sammen?',riktig:15,feil:'Nei, noe stemmer ikke. Tenk på alle fire sporene.',ok(){sett('tyv');si('Der er tyven! Under bildet står det Baltus Bart. Ring!')}});
const tavla=()=>skrift({navn:'Kodetavle',intro:'Brevet er skrevet med tegn. Finn bokstavene, én etter én.',ord:'BAK URET',feil:'Det tegnet er en annen bokstav.',ok(){sett('kode');si('Bak uret, står det! Hvor er det et ur?')}});
const bildene=()=>forskjeller({navn:'Finn seks forskjeller',intro:'To nesten like bilder. Finn seks ting som er forskjellige.',ok(){nyttSpor('briller','Tyven står i døra på bildet, og har briller! Det er et spor.')}});
ROMLISTE.push({
  id:'romningsrom-detektiv',sett:'detektiv',ver:2,navn:'Detektivkontoret',katt:'Theo',premie:'i_lupe',ferdig:'Du løste saken og kom deg ut.',
  intro:'Noen har tatt nøkkelen til kontoret! Finn fire spor, og løs saken.',velkommen:'Nøkkelen er stjålet! Finn fire spor, så finner vi tyven.',
  start:()=>({x:170,y:285,v:1.6,sekk:[],valgt:null,f:{},siffer:[0,0,0],funnet:[],bokstaver:0}),
  vegg:[[40,82],[200,82],[200,32],[1060,32],[1060,488],[900,488],[900,538],[40,538]],
  ting:{lupe:{navn:'Lupa',en:'en lupe'},brev:{navn:'Brevet',en:'et hemmelig brev'},skuffnokkel:{navn:'Skuffnøkkelen',en:'en liten nøkkel'},pulver:{navn:'Pulveret',en:'pulver og en pensel'},dornokkel:{navn:'Dørnøkkelen',en:'nøkkelen til døra'},pipe:{navn:'Pipa',en:'en pipe'}},
  objekter:[
    {navn:'Fotspor',x:260,y:400,w:88,h:38,flat:1,foran:-12,bilde:()=>'fotspor',verb:()=>'Se',feil:'Det hjelper ikke. Jeg må se nærmere.',se:()=>si(f('haar')?'Et rødt hår lå i fotsporet. Tyven har rødt hår!':'Fotspor! De er for små til å se godt. Jeg trenger noe som forstørrer.'),bruk:{lupe(){mist('lupe');nyttSpor('haar','Et rødt hår i fotsporet! Tyven har rødt hår.')}}},
    {navn:'Dør',x:44,y:285,w:16,h:100,foran:14,flat:1,dx:-4,naar:()=>!f('dor'),bilde:()=>'dor',verb:()=>'Åpne',feil:'Den passer ikke i døra.',se:()=>si('Døra er låst, og nøkkelen er stjålet.'),bruk:{dornokkel(){mist('dornokkel');vunnet()}}},
    {x:44,y:285,r:1,flat:1,dx:-4,bilde:()=>'apning',naar:()=>f('dor')},
    {navn:'Frakk',x:84,y:108,w:46,h:42,bilde:()=>'frakk',verb:()=>'Let',se(){if(f('frakk'))return si('Lommene er tomme. Bare en gammel karamell.');sett('frakk');finn('lupe','I lomma på frakken lå det en lupe!')}},
    {navn:'Kodetavle',x:154,y:104,w:76,h:38,bilde:()=>'kodetavle',verb:()=>f('brev')&&!f('kode')?'Les':'Se',feil:'Det er ikke noe å lese på det.',se(){if(f('kode'))return si('På brevet sto det: Bak uret.');if(f('brev'))return tavla();si('Her står det hvilken bokstav hvert tegn er.')},bruk:{brev(){sett('brev');mist('brev');tavla()}}},
    {navn:'Bilder',x:278,y:56,w:98,h:38,bilde:()=>f('briller')?'bilderOk':'bilder',verb:()=>'Se',se(){f('briller')?si('Personen i døra har briller. Det er tyven!'):bildene()}},
    {navn:'Veggur',x:368,y:66,w:44,h:54,bilde:()=>f('ur')?'urApen':'ur',verb:()=>f('kode')&&!f('ur')?'Let bak':'Se',se(){if(f('ur'))return si('Tikk, takk. Ingenting mer bak uret.');if(!f('kode'))return si('Tikk, takk, tikk, takk. Et stort, gammelt ur.');sett('ur');finn('skuffnokkel','Bak uret hang det en liten nøkkel!')}},
    {navn:'Bokhylle',x:480,y:54,w:122,h:38,bilde:()=>'bokhylle',verb:()=>'Les',se:()=>si('Alle bøkene handler om mysterier.')},
    {navn:'Mistenkte',x:622,y:56,w:98,h:42,bilde:()=>f('tyv')?'mistenkteOk':'mistenkte',verb:()=>'Se',se(){if(f('tyv'))return si('Baltus Bart er tyven. Finn nummeret og ring!');if(alle())return tyven();const n=SPORENE.filter(k=>f(k)).length;si(n===3?'Vi har tre spor. Vi trenger ett til.':n===2?'Vi har to spor. Vi trenger to til.':n===1?'Vi har ett spor. Vi trenger tre til.':'Tolv mistenkte! Vi trenger fire spor for å finne tyven.')}},
    {navn:'Vindu',x:730,y:48,w:80,h:24,bilde:()=>'vindu',verb:()=>'Se ut',se:()=>si('Det regner, og en katt løper over gata.')},
    {navn:'Arkiv',x:828,y:56,w:62,h:40,bilde:()=>'arkiv',verb:()=>'Les',se(){ark(`<h1>Telefonnumre</h1><table class="tabell">${NUMMER.map(([n,t])=>`<tr><td>${n}</td><td>${t}</td></tr>`).join('')}</table>`);si('Her er telefonnumrene til alle i byen.')}},
    {navn:'Hatt',x:902,y:60,r:20,bilde:()=>'hatt',verb:()=>'Prøv',se:()=>si('Nå ser jeg ut som en ekte detektiv.')},
    {navn:'Globus',x:964,y:66,r:26,bilde:()=>f('globus')?'globusApen':'globus',verb:()=>f('ringt')&&!f('globus')?'Åpne':'Snurr',se(){if(f('globus'))return si('Globusen er hul. For et gjemmested!');if(!f('ringt'))return si('Den snurrer. Noe skrangler inni, men jeg finner ingen åpning.');sett('globus');Lyd('apne');finn('dornokkel','Klikk! Globusen gikk opp, og der lå nøkkelen.')}},
    {navn:'Plante',x:1030,y:66,r:20,bilde:()=>'plante',verb:()=>'Let',se:()=>si('Ingen spor her. Bare en bille.')},
    {navn:'Akvarium',x:1032,y:186,w:42,h:68,v:90,bilde:()=>'akvarium',verb:()=>'Se',se:()=>si('Fiskene så alt. Men de sier ikke noe.')},
    {navn:'Sofa',x:1030,y:312,w:48,h:106,v:90,bilde:()=>'sofa',verb:()=>'Let',se(){if(f('skjerf'))return si('Tre knapper og en blyant. Ingen av dem er et spor.');nyttSpor('skjerf','En grønn ulltråd i sofaen! Tyven har et grønt skjerf.')}},
    {navn:'Platespiller',x:1022,y:430,w:60,h:48,bilde:()=>'grammofon',verb:()=>'Spill',se(){Lyd('gitar');si('Spennende musikk. Perfekt til en krim.')}},
    {navn:'Telefon',x:852,y:510,w:48,h:42,bilde:()=>'telefon',verb:()=>f('tyv')&&!f('ringt')?'Ring':'Se',feil:'Det går ikke å ringe med det.',se(){if(f('ringt'))return si('Tuuut. Baltus har lagt på.');if(!f('tyv'))return si('En rød telefon. Hvem skal jeg ringe til?');sifferlas({navn:'Telefon',intro:'Ring til Baltus Bart. Hva er nummeret?',kode:[3,1,8],knapp:'Ring',feil:'Feil nummer! Se i arkivet en gang til.',ok(){sett('ringt');Lyd('funn');si('Unnskyld! sier Baltus. Jeg gjemte nøkkelen i globusen.')}})}},
    {navn:'Papirkurv',x:758,y:512,r:18,bilde:()=>f('kurv')?'kurvTom':'kurv',verb:()=>'Let',se(){if(f('kurv'))return si('Bare en bananlapp igjen.');sett('kurv');finn('brev','Et krøllet brev med rare tegn på!')}},
    {navn:'Kaffekopp',x:650,y:506,w:60,h:42,bilde:()=>f('bart')?'koppSpor':'kopp',verb:()=>'Se',feil:'Det viser ingen spor.',se:()=>si(f('bart')?'Et merke etter en bart på koppen. Tyven har bart!':'Tyven har drukket av koppen! Men jeg ser ingen merker.'),bruk:{pulver(){mist('pulver');nyttSpor('bart','Pulveret viser et merke etter en bart! Tyven har bart.')}}},
    {navn:'Sofa',x:460,y:508,w:106,h:46,v:180,bilde:()=>'sofa',verb:()=>'Sitt',se:()=>si('Her sitter alle som trenger hjelp.')},
    {navn:'Lampe',x:360,y:514,r:17,bilde:()=>'lampe',verb:()=>'Se',se:()=>si('Lampa lyser rett i øynene mine. Hvor var du i går?')},
    {navn:'Skrivebord',x:550,y:285,w:120,h:52,bilde:()=>f('skuff')?'skrivebordApent':'skrivebord',verb:()=>f('skuff')?'Se':'Åpne',feil:'Det passer ikke i skuffen.',se:()=>si(f('skuff')?'Skuffen er tom nå.':'Skuffen er låst med en liten lås.'),bruk:{skuffnokkel(){sett('skuff');mist('skuffnokkel');Lyd('apne');finn('pulver','I skuffen lå det pulver og pensel. Det viser skjulte merker!')}}},
    {x:550,y:234,r:16,bilde:()=>'stol'},
    {navn:'Theo',x:150,y:480,r:20,puster:1,bilde:()=>'theo',verb:()=>'Klapp',se(){Lyd('purr');si('Theo har også vært mistenkt. For å stjele fisk.')}},
    {navn:'Pipe',x:840,y:240,r:11,flat:1,naar:()=>!f('pipe'),bilde:()=>'pipe',verb:()=>'Ta',se(){sett('pipe');finn('pipe','En pipe. Den blåser bare såpebobler.')}}
  ],
  hint(){
    if(har('dornokkel'))return['ut','Saken er løst!','Bruk nøkkelen på døra.'];
    if(har('lupe'))return['lupe','Noe på gulvet er for smått til å se.','Bruk lupa på fotsporene.'];
    if(har('brev')||f('brev')&&!f('kode'))return['brev','Tegnene på brevet står på en tavle.','Bruk brevet på kodetavla oppe til venstre.'];
    if(har('skuffnokkel'))return['skuff','Nøkkelen er liten. Hva er låst?','Bruk nøkkelen på skrivebordet.'];
    if(har('pulver'))return['pulver','Hva har tyven tatt på?','Bruk pulveret på kaffekoppen.'];
    if(f('ringt'))return['globus','Baltus sa hvor nøkkelen er.','Åpne globusen oppe til høyre.'];
    if(f('tyv'))return['ring','Hvor kan man finne et telefonnummer?','Se i arkivet, og bruk telefonen.','Nummeret er tre, en og åtte.'];
    if(alle())return['tyv','Nå har vi alle fire sporene.','Se på tavla med mistenkte.','Se etter rødt hår, briller, bart og grønt skjerf på samme person.'];
    if(!f('frakk'))return['frakk','En detektiv har alltid noe i lomma.','Let i frakken oppe til venstre.'];
    if(!f('kurv'))return['kurv','Noen har kastet noe viktig.','Let i papirkurven nederst.'];
    if(f('kode')&&!f('ur'))return['ur','Bak uret, sto det i brevet.','Gå til uret øverst, og let bak det.'];
    if(!f('skjerf'))return['sofa','Noen har sittet og ventet her.','Let i sofaen til høyre.'];
    return['bilder','To bilder på veggen er nesten like.','Se på bildene øverst.','Se på sola, skyen, vinduet, treet, buksa og gresset.'];
  }
});
}
