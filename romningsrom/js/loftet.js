// Rom: Loftet.
// Løsning, blå lås: hatt → lapp → xylofon, fra kort til lang → sveiv → platespiller, syng etter → blå nøkkel.
// Rød lås: seng → speil → brevet på pulten → gyngehesten → linse → kikkert, tårnklokka er halv seks → klokka → liten nøkkel → kommode → garn → Tarzan → koffert, ordet KATT → rød nøkkel. Skoen under paraplyen er et blindspor.
{
const tre=(x,y)=>`<g transform="translate(${x} ${y}) scale(1.25)"><path d="M-5 10H5V30H-5Z" fill="#8F5226" ${BLEKK}/><path d="M0 -34L24 14H-24Z" fill="#3E9B4F" ${BLEKK}/></g>`;
const utsikt=()=>{ark(`<h1>Kikkerten</h1><svg class="utsikt" viewBox="0 0 620 400"><clipPath id="glass"><ellipse cx="310" cy="200" rx="298" ry="190"/></clipPath><g clip-path="url(#glass)"><rect width="620" height="400" fill="#BFE4F7"/><circle cx="500" cy="80" r="34" fill="#F2C230" ${BLEKK}/><path d="M0 290Q160 230 330 280T620 270V400H0Z" fill="#8CC98A" ${BLEKK}/><path d="M225 120L310 26L395 120Z" fill="#C9372C" ${BLEKK}/><rect x="238" y="120" width="144" height="210" fill="#F3E3C2" ${BLEKK}/><circle cx="310" cy="192" r="60" fill="#fff" ${BLEKK}/>${Array.from({length:12},(_,i)=>{const v=(i+1)*Math.PI/6;return tekstSvg((310+Math.sin(v)*47).toFixed(1),(198-Math.cos(v)*47).toFixed(1),i+1,17)}).join('')}<g transform="translate(310 192)"><path d="M0 0V-26" transform="rotate(165)" stroke="#C9372C" stroke-width="7" stroke-linecap="round"/><path d="M0 0V40" stroke="#2B2B44" stroke-width="5" stroke-linecap="round"/><circle r="5" fill="#2B2B44"/></g><rect x="290" y="276" width="40" height="54" fill="#8F5226" ${BLEKK}/></g>${tre(110,290)}${tre(180,300)}${tre(480,285)}<ellipse cx="310" cy="200" rx="298" ry="190" fill="none" stroke="#8F5226" stroke-width="16"/></svg>`);si('Et tårn med en klokke på! Hvor mye er klokka?')};
const brev=()=>{const lest=f('brev');ark(`<h1>Brevet</h1><p class="brev ${lest?'':'speilvendt'}">Se under<br>gyngehesten</p>`);si(lest?'I speilet står det: Se under gyngehesten!':'Et brev! Men alle bokstavene er speilvendt.')};
const synge=()=>gjenta({navn:'Platespiller',intro:'Plata synger. Trykk på fargene i samme rekkefølge.',rekke:[3,0,1,1,2],forste:2,bra:'Riktig! Hør på neste.',feil:'Ikke helt. Hør en gang til.',ok(){sett('sang');Lyd('apne');finn('blanokkel','Så fint du sang! Plata stoppet, og der lå en blå nøkkel.')}});
ROMLISTE.push({
  id:'romningsrom-loft',sett:'loft',ver:2,navn:'Loftet',katt:'Tarzan',premie:'koffertApen',ferdig:'Du kom deg ut fra loftet.',
  intro:'Loftsdøra har to låser! Let blant alt det gamle, og kom deg ut.',velkommen:'Døra har en rød lås og en blå lås. Finn begge nøklene!',
  start:()=>({x:150,y:300,v:1.6,sekk:[],valgt:null,f:{},tid:0}),
  vegg:[[78,32],[1022,32],[1070,96],[1070,474],[1022,538],[78,538],[30,474],[30,96]],
  ting:{litennokkel:{navn:'Den lille nøkkelen',en:'en liten nøkkel'},sveiv:{navn:'Sveiva',en:'en sveiv'},rodnokkel:{navn:'Den røde nøkkelen',en:'en rød nøkkel'},blanokkel:{navn:'Den blå nøkkelen',en:'en blå nøkkel'},speil:{navn:'Speilet',en:'et speil'},linse:{navn:'Glasset',en:'et rundt glass'},garn:{navn:'Garnet',en:'et garnnøste'},sko:{navn:'Skoen',en:'en gammel sko'}},
  objekter:[
    {navn:'Teppe',x:560,y:285,r:58,flat:1,foran:-44,bilde:()=>'teppe',verb:()=>'Løft',se:()=>si('Bare støv under teppet. Atsjo!')},
    {navn:'Dør',x:34,y:285,w:16,h:100,foran:14,flat:1,dx:-4,naar:()=>!f('dor'),bilde:()=>`dor${f('laasR')?1:0}${f('laasB')?1:0}`,verb:()=>'Åpne',feil:'Den passer ikke. Låsene er rød og blå.',
      se:()=>si(f('laasR')?'Den røde låsen er åpen. Nå mangler den blå.':f('laasB')?'Den blå låsen er åpen. Nå mangler den røde.':'To låser! En rød og en blå.'),
      bruk:{rodnokkel(){mist('rodnokkel');sett('laasR');if(f('laasB'))return vunnet();Lyd('apne');si('Klikk! Den røde låsen er åpen. Nå mangler den blå.')},blanokkel(){mist('blanokkel');sett('laasB');if(f('laasR'))return vunnet();Lyd('apne');si('Klikk! Den blå låsen er åpen. Nå mangler den røde.')}}},
    {x:34,y:285,r:1,flat:1,dx:-4,bilde:()=>'apning',naar:()=>f('dor')},
    {navn:'Seng',x:134,y:108,w:88,h:134,bilde:()=>'seng',verb:()=>f('seng')?'Se':'Let',se(){if(f('seng'))return si('En gammel seng. Den knirker når du tar på den.');sett('seng');finn('speil','Under dyna lå det et speil! I et speil blir alt snudd.')}},
    {navn:'Kommode',x:255,y:58,w:92,h:42,dy:2,bilde:()=>f('kommode')?'kommodeApen':'kommode',verb:()=>f('kommode')?'Se':'Åpne',feil:'Det passer ikke i skuffen.',se:()=>si(f('kommode')?'Skuffen er full av knapper og sytråd.':'Skuffen er låst. Nøkkelhullet er lite.'),bruk:{litennokkel(){sett('kommode');mist('litennokkel');Lyd('apne');finn('garn','Skuffen gikk opp! Der lå det et mykt, lilla garnnøste.')}}},
    {navn:'Klokke',x:355,y:58,w:56,h:46,bilde:()=>f('klokke')?'klokkeApen':'klokke',verb:()=>f('klokke')?'Se':'Still',feil:'Klokka vil bare stilles.',se(){if(f('klokke'))return si('Tikk takk. Klokka er halv seks.');klokke({intro:'Klokka har stoppet. Hvor mye er klokka egentlig?',riktig:11,feil:()=>f('kikkert')?'Nei. Se på tårnet i kikkerten en gang til.':'Det skjedde ingenting. Hvor kan man se riktig tid?',ok(){sett('klokke');Lyd('apne');finn('litennokkel','Ding dong! En luke spratt opp med en liten nøkkel i.')}})}},
    {navn:'Kikkert',x:460,y:72,w:42,h:50,bilde:()=>f('kikkert')?'kikkertLinse':'kikkert',verb:()=>'Kikk',feil:'Det passer ikke foran på kikkerten.',
      se(){f('kikkert')?utsikt():si('Alt er svart. Det mangler et glass foran på kikkerten.')},bruk:{linse(){sett('kikkert');mist('linse');Lyd('bit');utsikt()}}},
    {navn:'Platespiller',x:585,y:60,w:60,h:46,bilde:()=>f('plate')?'platespillerSveiv':'platespiller',verb:()=>f('plate')&&!f('sang')?'Syng':'Se',feil:'Det får ikke plata til å snurre.',se(){if(f('sang'))return si('Plata hviler seg nå.');if(f('plate'))return synge();si('Plata står stille. Det mangler noe å sveive med.')},bruk:{sveiv(){sett('plate');mist('sveiv');Lyd('surr');synge()}}},
    {navn:'Pult',x:725,y:62,w:114,h:50,bilde:()=>'pult',verb:()=>'Les',feil:'Det hjelper ikke med å lese brevet.',se:()=>brev(),bruk:{speil(){sett('brev');mist('speil');Lyd('bit');brev()}}},
    {x:725,y:112,r:14,bilde:()=>'stol'},
    {navn:'Fuglebur',x:822,y:58,r:21,bilde:()=>'fuglebur',verb:()=>'Se',se:()=>si('Buret er tomt. Fuglen har flydd ut i verden.')},
    {navn:'Maleri',x:890,y:62,w:40,h:42,bilde:()=>'staffeli',verb:()=>'Se',se:()=>si('Et maleri av et rødt hus. Malingen er tørr.')},
    {navn:'Paraply',x:972,y:100,r:34,bilde:()=>'paraply',naar:()=>!f('paraply'),verb:()=>'Lukk',feil:'Paraplyen trenger bare å lukkes.',se(){sett('paraply');finn('sko','Under paraplyen lå det en gammel sko. Hvor er den andre?')}},
    {navn:'Paraply',x:990,y:82,w:60,h:18,v:40,naar:()=>f('paraply'),bilde:()=>'paraplyLukket',verb:()=>'Se',se:()=>si('Paraplyen er lukket nå. Det regner jo ikke inne.')},
    {navn:'Bokhylle',x:1045,y:285,w:42,h:150,bilde:()=>'hylle',verb:()=>'Les',se:()=>si('«Katter elsker garn», står det i en gammel bok.')},
    {navn:'Tarzan',x:975,y:455,w:76,h:58,puster:1,naar:()=>!f('garn'),bilde:()=>'koffertKatt',verb:()=>'Klapp',feil:'Tarzan løfter ikke et øre. Det var ikke noe gøy.',
      se(){Lyd('purr');si('Tarzan sover oppå kofferten. Hva kan lokke en katt?')},bruk:{garn(){sett('garn');mist('garn');Lyd('purr');si('Tarzan hoppet ned for å leke! Nå kan du nå kofferten.')}}},
    {navn:'Koffert',x:975,y:455,w:76,h:56,naar:()=>f('garn'),bilde:()=>f('koffert')?'koffertApen':'koffert',verb:()=>f('koffert')?'Se':'Åpne',feil:'Kofferten har ikke nøkkelhull. Den vil ha et ord.',se(){if(f('koffert'))return si('Gamle postkort fra hele verden.');ordlas({navn:'Koffert',intro:'Kofferten vil ha et ord: Hvilket dyr sov oppå meg?',hjul:['HKMS','AEIO','TLNR','SNTR'],ord:'KATT',feil:'Nei. Hva slags dyr er Tarzan?',ok(){sett('koffert');Lyd('apne');finn('rodnokkel','Katt var riktig! I kofferten lå det en rød nøkkel.')}})}},
    {navn:'Tarzan',x:800,y:355,r:22,puster:1,naar:()=>f('garn'),bilde:()=>'tarzanGarn',verb:()=>'Klapp',se(){Lyd('purr');si('Tarzan ruller rundt med garnet.')}},
    {navn:'Kurv',x:886,y:506,r:24,bilde:()=>'kurvTom',verb:()=>'Se',se:()=>si('En kurv med strikkepinner. Garnet er borte!')},
    {navn:'Tromme',x:800,y:504,r:23,bilde:()=>'tromme',verb:()=>'Spill',se(){Lyd('steg');si('Bom, bom, bom!')}},
    {navn:'Xylofon',x:695,y:500,w:84,h:42,dy:0,bilde:()=>f('xylofon')?'xylofonApen':'xylofon',verb:()=>'Spill',feil:'Xylofonen vil bare spilles på.',se(){if(f('xylofon'))return si('Pling! Skuffen under xylofonen er tom nå.');xylofon({riktig:[4,3,2,1,0],intro:f('hatt')?'Lappen sa: Spill fra den korteste til den lengste.':'Fem farger, fem toner. Men hvilken rekkefølge?',feil:'Fin sang, men ikke den riktige.',ok(){sett('xylofon');Lyd('apne');finn('sveiv','Det var riktig! En skuff spratt ut med en sveiv i.')}})}},
    {navn:'Gyngehest',x:596,y:488,w:36,h:62,bilde:()=>'hest',verb:()=>f('brev')&&!f('hest')?'Let':'Gyng',se(){if(f('brev')&&!f('hest')){sett('hest');return finn('linse','Under gyngehesten var det teipet fast et rundt glass!')}si('Knirk, knark! Hesten gynger fram og tilbake.')}},
    {navn:'Eske',x:492,y:504,w:58,h:46,bilde:()=>f('eske')?'eskeApen':'eske',verb:()=>f('eske')?'Se':'Åpne',se(){sett('eske');si('Gamle leker og en tegning av bestemor.')}},
    {navn:'Eske',x:404,y:506,w:58,h:46,bilde:()=>'eske',verb:()=>'Åpne',se:()=>si('Julepynt! Den får ligge til neste jul.')},
    {navn:'Symaskin',x:296,y:502,w:66,h:42,bilde:()=>'symaskin',verb:()=>'Se',se:()=>si('En gammel symaskin. Pass fingrene!')},
    {navn:'Hatt',x:214,y:508,r:21,bilde:()=>'hatt',verb:()=>'Let',se(){sett('hatt');ark('<h1>Lappen i hatten</h1><p class="brev">Spill fra den korteste<br>til den lengste</p>');si('En lapp i hatten! Spill fra den korteste til den lengste.')}},
    {navn:'Ball',x:300,y:380,r:12,bilde:()=>'ball',verb:()=>'Trill',se:()=>si('Ballen triller litt og stopper igjen.')}
  ],
  hint(){
    if(har('rodnokkel')||har('blanokkel'))return['dor','Se på fargen på nøkkelen. Hvor passer den?','Bruk nøkkelen på døra.'];
    if(har('sveiv'))return['plate','Noe i rommet må sveives for å snurre.','Bruk sveiva på platespilleren.'];
    if(f('plate')&&!f('sang'))return['sang','Hør på plata, og trykk på de samme fargene.','Rekka er blå, rød, gul, gul, grønn.'];
    if(har('speil'))return['brev','Speilet snur alt. Hva er skrevet feil vei?','Bruk speilet på brevet på pulten.'];
    if(har('linse'))return['kikkert','Glasset er rundt. Hva trenger et glass?','Bruk glasset på kikkerten ved vinduet.'];
    if(har('litennokkel'))return['kommode','Nøkkelen er liten. Hva har et lite nøkkelhull?','Bruk nøkkelen på kommoden øverst.'];
    if(har('garn'))return['garn','Hvem er glad i garn?','Gi garnet til katten på kofferten.'];
    if(!f('hatt'))return['hatt','Noen har gjemt en lapp i noe man har på hodet.','Let i hatten nederst til venstre.'];
    if(!f('xylofon'))return['xylofon','Lappen handler om noe man spiller på.','Begynn med den lilla på xylofonen, og ta én om gangen bortover.'];
    if(!f('seng'))return['seng','Har du lett der man sover?','Let i senga oppe til venstre.'];
    if(f('brev')&&!f('hest'))return['hest','Brevet sa hvor du skal lete.','Gå til gyngehesten, og let under den.'];
    if(f('kikkert')&&!f('klokke'))return['klokke','I kikkerten ser du et tårn med riktig tid.','Still klokka på halv seks.'];
    return['koffert','Hvem sov oppå kofferten?','Ordet er et dyr med fire bokstaver.','Ordet er katt.'];
  }
});
}
