// Rom: Loftet.
// Løsning, rød lås: paraply → nøkkel → kommode → sveiv → platespiller spiller farger → xylofon → rød nøkkel.
// Blå lås: eske → speil → brevet på pulten → klokka på halv fire → linse → kikkert, tell. Kurv → garn → Tarzan flytter seg → koffert 5-4-2 → blå nøkkel.
{
const SANG=[0,1,2,1,3],SF=[0,1,3,2,4];
const spillSang=()=>SANG.forEach((n,i)=>note(n,i*.45));
const TEGNING={fugl:'<path d="M-24 -4Q-12 -20 0 0Q12 -20 24 -4" fill="none" stroke="#2B2B44" stroke-width="5" stroke-linecap="round"/>',tre:`<path d="M-5 10H5V30H-5Z" fill="#8F5226" ${BLEKK}/><path d="M0 -34L24 14H-24Z" fill="#3E9B4F" ${BLEKK}/>`,baat:`<path d="M-30 6H30L20 24H-20Z" fill="#D8402F" ${BLEKK}/><path d="M0 4V-32L22 0Z" fill="#fff" ${BLEKK}/>`};
const sett_=(n,l,s=1)=>l.map(([x,y])=>`<g transform="translate(${x} ${y}) scale(${s})">${TEGNING[n]}</g>`).join('');
const utsikt=()=>{ark(`<h1>Kikkerten</h1><svg class="utsikt" viewBox="0 0 620 400"><clipPath id="glass"><ellipse cx="310" cy="200" rx="298" ry="190"/></clipPath><g clip-path="url(#glass)"><rect width="620" height="400" fill="#BFE4F7"/><circle cx="500" cy="80" r="34" fill="#F2C230" ${BLEKK}/><path d="M120 95q-20 -30 14 -32q16 -26 40 0q30 0 14 32z" fill="#fff" ${BLEKK}/><path d="M0 215Q160 150 330 205T620 190V260H0Z" fill="#8CC98A" ${BLEKK}/><rect y="255" width="620" height="150" fill="#5DA5E0" ${BLEKK}/></g>${sett_('fugl',[[230,60],[300,95],[385,55],[330,140],[430,135]],1.1)}${sett_('tre',[[90,190],[190,175],[400,195],[530,190]],1.25)}${sett_('baat',[[210,300],[420,320]],1.5)}<ellipse cx="310" cy="200" rx="298" ry="190" fill="none" stroke="#8F5226" stroke-width="16"/></svg>`);si('Så fin utsikt! Tell fuglene, trærne og båtene.')};
const brev=()=>{const lest=f('brev');ark(`<h1>Brevet</h1><p class="brev ${lest?'':'speilvendt'}">Still klokka<br>på halv fire</p>`);si(lest?'I speilet står det: Still klokka på halv fire!':'Et brev! Men alle bokstavene er speilvendt.')};
const kofferten=()=>sifferlas({navn:'Koffert',intro:'Kofferten vil ha tre tall. Over tallene er det en fugl, et tre og en båt.',kode:[5,4,2],merker:['fugl','tre','baat'].map(n=>`<svg class="merke" viewBox="-36 -38 72 72">${TEGNING[n]}</svg>`),feil:()=>f('kikkert')?'Ikke riktig ennå. Kikk en gang til og tell!':'Ikke riktig. Hvor kan man se fugler, trær og båter?',ok(){sett('koffert');Lyd('apne');finn('blanokkel','Klikk! Kofferten gikk opp. Der lå det en blå nøkkel!')}});
ROMLISTE.push({
  id:'romningsrom-loft',sett:'loft',navn:'Loftet',katt:'Tarzan',premie:'koffertApen',ferdig:'Du kom deg ut fra loftet.',
  intro:'Loftsdøra har to låser! Let blant alt det gamle, og kom deg ut.',velkommen:'Døra har en rød lås og en blå lås. Finn begge nøklene!',
  start:()=>({x:150,y:300,v:1.6,sekk:[],valgt:null,f:{},siffer:[0,0,0],tid:0}),
  vegg:[[78,32],[1022,32],[1070,96],[1070,474],[1022,538],[78,538],[30,474],[30,96]],
  ting:{litennokkel:{navn:'Den lille nøkkelen',en:'en liten nøkkel'},sveiv:{navn:'Sveiva',en:'en sveiv'},rodnokkel:{navn:'Den røde nøkkelen',en:'en rød nøkkel'},blanokkel:{navn:'Den blå nøkkelen',en:'en blå nøkkel'},speil:{navn:'Speilet',en:'et speil'},linse:{navn:'Glasset',en:'et rundt glass'},garn:{navn:'Garnet',en:'et garnnøste'},sko:{navn:'Skoen',en:'en gammel sko'}},
  objekter:[
    {navn:'Teppe',x:560,y:285,r:58,flat:1,foran:-44,bilde:()=>'teppe',verb:()=>'Løft',se:()=>si('Bare støv under teppet. Atsjo!')},
    {navn:'Dør',x:34,y:285,w:16,h:100,foran:14,flat:1,dx:-4,naar:()=>!f('dor'),bilde:()=>`dor${f('laasR')?1:0}${f('laasB')?1:0}`,verb:()=>'Åpne',feil:'Den passer ikke. Låsene er rød og blå.',
      se:()=>si(f('laasR')?'Den røde låsen er åpen. Nå mangler den blå.':f('laasB')?'Den blå låsen er åpen. Nå mangler den røde.':'To låser! En rød og en blå.'),
      bruk:{rodnokkel(){mist('rodnokkel');sett('laasR');if(f('laasB'))return vunnet();Lyd('apne');si('Klikk! Den røde låsen er åpen. Nå mangler den blå.')},blanokkel(){mist('blanokkel');sett('laasB');if(f('laasR'))return vunnet();Lyd('apne');si('Klikk! Den blå låsen er åpen. Nå mangler den røde.')}}},
    {x:34,y:285,r:1,flat:1,dx:-4,bilde:()=>'apning',naar:()=>f('dor')},
    {navn:'Seng',x:134,y:108,w:88,h:134,bilde:()=>'seng',verb:()=>'Let',se:()=>si('En gammel seng. Den knirker når du tar på den.')},
    {navn:'Kommode',x:255,y:58,w:92,h:42,dy:2,bilde:()=>f('kommode')?'kommodeApen':'kommode',verb:()=>f('kommode')?'Se':'Åpne',feil:'Det passer ikke i skuffen.',
      se:()=>si(f('kommode')?'Skuffen er full av knapper og sytråd.':'Skuffen er låst. Nøkkelhullet er lite.'),bruk:{litennokkel(){sett('kommode');mist('litennokkel');Lyd('apne');finn('sveiv','Skuffen gikk opp! Der lå det en sveiv. Hva kan den sveive?')}}},
    {navn:'Klokke',x:355,y:58,w:56,h:46,bilde:()=>f('klokke')?'klokkeApen':'klokke',verb:()=>f('klokke')?'Se':'Still',feil:'Klokka vil bare stilles.',
      se(){if(f('klokke'))return si('Tikk takk. Klokka er halv fire.');klokke({intro:'Klokka har stoppet. Hva skal den være?',riktig:7,feil:()=>f('brev')?'Nei. Halv fire er midt mellom tre og fire.':'Det skjedde ingenting. Kanskje noen har skrevet det ned?',ok(){sett('klokke');Lyd('apne');finn('linse','Ding dong! En luke spratt opp. Der lå det et rundt glass!')}})}},
    {navn:'Kikkert',x:460,y:72,w:42,h:50,bilde:()=>f('kikkert')?'kikkertLinse':'kikkert',verb:()=>'Kikk',feil:'Det passer ikke foran på kikkerten.',
      se(){f('kikkert')?utsikt():si('Alt er svart. Det mangler et glass foran på kikkerten.')},bruk:{linse(){sett('kikkert');mist('linse');Lyd('bit');utsikt()}}},
    {navn:'Platespiller',x:585,y:60,w:60,h:46,bilde:()=>f('plate')?'platespillerSveiv':'platespiller',verb:()=>f('plate')?'Spill':'Se',feil:'Det får ikke plata til å snurre.',
      se(){if(!f('plate'))return si('Plata står stille. Det mangler noe å sveive med.');spillSang();si('Hør! Rød, gul, grønn, gul, blå.')},bruk:{sveiv(){sett('plate');mist('sveiv');spillSang();si('Plata snurrer! Rød, gul, grønn, gul, blå.')}}},
    {navn:'Pult',x:725,y:62,w:114,h:50,bilde:()=>'pult',verb:()=>'Les',feil:'Det hjelper ikke med å lese brevet.',se:()=>brev(),bruk:{speil(){sett('brev');mist('speil');Lyd('bit');brev()}}},
    {x:725,y:112,r:14,bilde:()=>'stol'},
    {navn:'Fuglebur',x:822,y:58,r:21,bilde:()=>'fuglebur',verb:()=>'Se',se:()=>si('Buret er tomt. Fuglen har flydd ut i verden.')},
    {navn:'Maleri',x:890,y:62,w:40,h:42,bilde:()=>'staffeli',verb:()=>'Se',se:()=>si('Et maleri av et rødt hus. Malingen er tørr.')},
    {navn:'Paraply',x:972,y:100,r:34,bilde:()=>'paraply',naar:()=>!f('paraply'),verb:()=>'Lukk',feil:'Paraplyen trenger bare å lukkes.',se(){sett('paraply');finn('litennokkel','Under paraplyen lå det en liten nøkkel!')}},
    {navn:'Paraply',x:990,y:82,w:60,h:18,v:40,naar:()=>f('paraply'),bilde:()=>'paraplyLukket',verb:()=>'Se',se:()=>si('Paraplyen er lukket nå. Det regner jo ikke inne.')},
    {navn:'Bokhylle',x:1045,y:285,w:42,h:150,bilde:()=>'hylle',verb:()=>'Les',se:()=>si('«Katter elsker garn», står det i en gammel bok.')},
    {navn:'Tarzan',x:975,y:455,w:76,h:58,puster:1,naar:()=>!f('garn'),bilde:()=>'koffertKatt',verb:()=>'Klapp',feil:'Tarzan løfter ikke et øre. Det var ikke noe gøy.',
      se(){Lyd('purr');si('Tarzan sover oppå kofferten. Hva kan lokke en katt?')},bruk:{garn(){sett('garn');mist('garn');Lyd('purr');si('Tarzan hoppet ned for å leke! Nå kan du nå kofferten.')}}},
    {navn:'Koffert',x:975,y:455,w:76,h:56,naar:()=>f('garn'),bilde:()=>f('koffert')?'koffertApen':'koffert',verb:()=>f('koffert')?'Se':'Åpne',feil:'Kofferten har ikke nøkkelhull. Den vil ha tre tall.',se(){f('koffert')?si('Gamle postkort fra hele verden.'):kofferten()}},
    {navn:'Tarzan',x:800,y:355,r:22,puster:1,naar:()=>f('garn'),bilde:()=>'tarzanGarn',verb:()=>'Klapp',se(){Lyd('purr');si('Tarzan ruller rundt med garnet.')}},
    {navn:'Kurv',x:886,y:506,r:24,bilde:()=>f('kurv')?'kurvTom':'kurv',verb:()=>'Ta',se(){if(f('kurv'))return si('Bare strikkepinner igjen. Au, de er spisse!');sett('kurv');finn('garn','Et mykt, lilla garnnøste. Hvem liker garn?')}},
    {navn:'Tromme',x:800,y:504,r:23,bilde:()=>'tromme',verb:()=>'Spill',se(){Lyd('steg');si('Bom, bom, bom!')}},
    {navn:'Xylofon',x:695,y:500,w:84,h:42,dy:0,bilde:()=>f('xylofon')?'xylofonApen':'xylofon',verb:()=>'Spill',feil:'Xylofonen vil bare spilles på.',
      se(){if(f('xylofon'))return si('Pling! Skuffen under xylofonen er tom nå.');xylofon({riktig:SANG,intro:'Fem farger, fem toner. Kan du spille en sang?',feil:'Fin sang, men ikke den riktige. Hvem i rommet kan sangen?',ok(){sett('xylofon');Lyd('apne');finn('rodnokkel','Det var sangen! En skuff spratt ut med en rød nøkkel!')}})}},
    {navn:'Gyngehest',x:596,y:488,w:36,h:62,bilde:()=>'hest',verb:()=>'Gyng',se:()=>si('Knirk, knark! Hesten gynger fram og tilbake.')},
    {navn:'Eske',x:492,y:504,w:58,h:46,bilde:()=>f('eske')?'eskeApen':'eske',verb:()=>f('eske')?'Se':'Åpne',se(){if(f('eske'))return si('Gamle leker og et rart brev til bestemor.');sett('eske');finn('speil','Et speil! I et speil blir alt snudd.')}},
    {navn:'Eske',x:404,y:506,w:58,h:46,bilde:()=>'eske',verb:()=>'Åpne',se:()=>si('Julepynt! Den får ligge til neste jul.')},
    {navn:'Symaskin',x:296,y:502,w:66,h:42,bilde:()=>'symaskin',verb:()=>'Se',se:()=>si('En gammel symaskin. Pass fingrene!')},
    {navn:'Hatt',x:214,y:508,r:21,bilde:()=>'hatt',verb:()=>'Prøv',se:()=>si('Hatten er altfor stor. Alt ble mørkt!')},
    {navn:'Sko',x:116,y:492,r:15,naar:()=>!f('sko'),bilde:()=>'sko',verb:()=>'Ta',se(){sett('sko');finn('sko','Bare én sko. Hvor er den andre?')}},
    {navn:'Ball',x:300,y:380,r:12,bilde:()=>'ball',verb:()=>'Trill',se:()=>si('Ballen triller litt og stopper igjen.')}
  ],
  tegnOver(){if(f('plate')&&!f('xylofon'))prikker(504,128,585,86,SANG.map(n=>FARGER[SF[n]][1]))},
  hint(){
    if(har('rodnokkel')||har('blanokkel'))return['dor','Se på fargen på nøkkelen. Hvor passer den?','Bruk nøkkelen på døra.'];
    if(har('litennokkel'))return['kommode','Nøkkelen er liten. Hva har et lite nøkkelhull?','Trykk på nøkkelen, gå til kommoden og trykk Bruk.'];
    if(har('sveiv'))return['plate','Noe i rommet må sveives for å snurre.','Bruk sveiva på platespilleren.'];
    if(har('garn'))return['garn','Hvem er glad i garn?','Gi garnet til katten på kofferten.'];
    if(har('speil'))return['brev','Speilet snur alt. Hva er skrevet feil vei?','Bruk speilet på brevet på pulten.'];
    if(har('linse'))return['kikkert','Glasset er rundt. Hva trenger et glass?','Bruk glasset på kikkerten ved vinduet.'];
    if(f('plate')&&!f('xylofon'))return['xylofon','Plata spiller farger. Hvem andre har farger?','Spill på xylofonen: rød, gul, grønn, gul, blå.'];
    if(!f('paraply'))return['paraply','Noen har glemt å lukke noe.','Lukk den røde paraplyen oppe i hjørnet.'];
    if(!f('eske')&&!f('brev'))return['eske','Har du sett i eskene?','Åpne den esken som står nærmest gyngehesten.'];
    if(f('brev')&&!f('klokke'))return['klokke','Brevet sier noe om klokka.','Still klokka på halv fire. Den lange viseren peker rett ned.'];
    if(!f('kurv'))return['kurv','Tarzan vil ha noe mykt å leke med.','Se i kurven på gulvet, nede til høyre.'];
    return['koffert','Kofferten viser en fugl, et tre og en båt.','Kikk i kikkerten og tell. Så stiller du tallene på kofferten.','Det er fem fugler, fire trær og to båter.'];
  }
});
}
