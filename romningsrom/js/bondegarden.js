// Rom: Bondegården.
// Løsning: traktoren står foran låvedøra, og hesten må dra den vekk. Hesten vil ha sko, mat og tau.
// Bøtte → korn → høna, ta eggene fra minst til størst → hestesko. Fôrautomaten, bildesudoku → gulrot. Høygaffel → høyballen, dytt høyballene på plass → tau. Tauet på traktoren.
// Låsen: hvor mange bein har dyrene? 5 sauer og 3 griser har fire hver, 6 andunger har to: 20+12+12=44.
{
const MAT={gulrot:'<path d="M-12 -16H12L0 34Z" fill="#E8803A"/><path d="M0 -16V-36M-6 -16L-14 -32M6 -16L14 -32" fill="none" stroke="#3E9B4F" stroke-width="6"/>',hoy:'<path d="M-24 32L-10 -30M-10 32L-2 -34M4 34L4 -34M16 32L10 -32M28 30L20 -26" fill="none" stroke="#C9941A" stroke-width="7"/><path d="M-22 4H26" stroke="#D8402F" stroke-width="7"/>',eple:'<path d="M0 -14Q-30 -26 -30 4Q-26 34 0 28Q26 34 30 4Q30 -26 0 -14Z" fill="#D8402F"/><path d="M0 -14Q0 -28 8 -34" fill="none" stroke-width="5"/>',korn:'<g fill="#F2C230"><ellipse cx="-14" cy="-10" rx="9" ry="12"/><ellipse cx="12" cy="-14" rx="9" ry="12"/><ellipse cx="0" cy="8" rx="9" ry="12"/><ellipse cx="-20" cy="20" rx="9" ry="12"/><ellipse cx="21" cy="18" rx="9" ry="12"/></g>'};
const EGG=[['7+6',0],['20−9',0],['3+3+9',0],['9+8',0],['24−12',0]];
const forauto=()=>sudoku({navn:'Fôrautomat',intro:'Hver rad, hver kolonne og hver firkant skal ha én av hver mat.',n:4,bw:2,bh:2,bilder:Object.values(MAT).map(m=>motiv(m)),fasit:[2,0,3,1,1,3,0,2,0,2,1,3,3,1,2,0],gitt:[1,4,7,10,12],felt:'mat',feil:'Nesten! To like ting kan ikke stå slik. Se på de røde rutene.',ok(){sett('auto');Lyd('surr');finn('gulrot','Automaten rister, og ut kom en stor gulrot!')}});
const eggene=()=>rekkefolge({navn:'Eggene til høna',intro:'Høna vil ha eggene sine fra minst til størst. Regn ut, og trykk på det minste først.',ting:EGG.map(([t])=>[`<svg viewBox="-50 -50 100 100"><g ${BLEKK}><path d="M0 -42C24 -42 38 4 38 14A38 30 0 0 1 -38 14C-38 4 -24 -42 0 -42Z" fill="#FFF0DC"/></g>${tekstSvg(0,20,t,t.length>5?19:23)}</svg>`,'Egg '+t]),riktig:[1,4,0,2,3],feil:'Kakle, kakle! Høna rister på hodet. Regn en gang til.',ok(){sett('hone');finn('hestesko','Høna reiste seg og sorterte eggene. Under henne lå det en hestesko!')}});
const hoy=()=>dyttekasser({navn:'Høyballene',intro:'Noe er gjemt under høyet! Dytt høyballene til de røde ringene.',kart:['########','#..#...#','#.K..K.#','#M#.S#.#','#M..K..#','###M...#','########'],bildeH:'jente0',kasse:'<rect x="-24" y="-22" width="48" height="44" rx="9" fill="#E3B84A"/><path d="M-24 -6H24M-24 8H24" stroke="#C9372C" stroke-width="4"/>',ok(){sett('hoy');finn('tau','Så sterk du er! Bak høyballene lå det et langt tau.')}});
const klar=()=>f('sko')&&f('mett');
ROMLISTE.push({
  id:'romningsrom-gard',sett:'gard',ver:3,navn:'Bondegården',katt:'Tiko',premie:'m_sau',ferdig:'Du kom deg ut av låven.',
  intro:'Traktoren står midt foran låvedøra! Finn noen som er sterk nok til å dra den vekk.',velkommen:'Traktoren sperrer døra, og den er tom for diesel. Hvem kan dra den?',
  start:()=>({x:240,y:290,v:1.6,sekk:[],valgt:null,f:{},siffer:[0,0]}),
  vegg:[[40,32],[1060,32],[1060,538],[620,538],[620,478],[480,478],[480,538],[40,538]],
  ting:{botte:{navn:'Bøtta',en:'en bøtte'},korn:{navn:'Kornet',en:'en bøtte korn'},hestesko:{navn:'Hesteskoen',en:'en hestesko'},gulrot:{navn:'Gulrota',en:'en gulrot'},hoygaffel:{navn:'Høygaffelen',en:'en høygaffel'},tau:{navn:'Tauet',en:'et langt tau'}},
  objekter:[
    {navn:'Låvedør',x:44,y:285,w:16,h:100,foran:14,flat:1,dx:-4,naar:()=>!f('dor'),bilde:()=>'dor',verb:()=>'Åpne',feil:'Låsen på døra vil ha to tall.',se(){if(!f('traktor'))return si('Jeg får ikke opp døra. Traktoren står i veien.');sifferlas({navn:'Låvedør',intro:'Hvor mange bein har sauene, grisene og andungene til sammen?',over:`<div class="rad"><div class="stykke">${['m_sau','+','m_gris','+','m_and'].map(n=>n==='+'?n:`<img src="${url(n)}" alt="">`).join('')}</div></div>`,kode:[4,4],feil:'Ikke riktig. Tell dyrene, og husk hvor mange bein hvert dyr har.',ok:vunnet})}},
    {x:44,y:285,r:1,flat:1,dx:-4,bilde:()=>'apning',naar:()=>f('dor')},
    {navn:'Traktor',x:104,y:285,w:56,h:92,naar:()=>!f('traktor'),bilde:()=>'traktor',verb:()=>'Dytt',feil:'Det hjelper ikke traktoren.',se:()=>si('Uff! Traktoren er altfor tung for meg. Den må dras med et tau.'),bruk:{tau(){if(!klar()){Lyd('feil');return si('Tauet når fram til hesten. Men hesten er ikke klar ennå.')}sett('traktor');mist('tau');Lyd('hoho');si('Prrr! Hesten dro, og traktoren rullet ut på jordet!')}}},
    {navn:'Verktøy',x:140,y:54,w:88,h:34,bilde:()=>f('gaffel')?'verktoyTom':'verktoy',verb:()=>f('gaffel')?'Se':'Ta',se(){if(f('gaffel'))return si('Bare en ljå igjen. Den lar jeg henge.');sett('gaffel');finn('hoygaffel','En høygaffel! Den er fin til å løfte høy med.')}},
    {navn:'Bøtte',x:226,y:62,r:17,naar:()=>!f('botte'),bilde:()=>'botte',verb:()=>'Ta',se(){sett('botte');finn('botte','En tom bøtte. Hva kan den fylles med?')}},
    {navn:'Kornsekk',x:290,y:64,r:23,bilde:()=>'kornsekk',verb:()=>'Se',feil:'Det går ikke å ta korn med den.',se:()=>si(f('korn')?'Det er nok korn igjen til hele vinteren.':'En sekk full av korn. Jeg trenger noe å ha det i.'),bruk:{botte(){sett('korn');mist('botte');Lyd('bit');finn('korn','En bøtte full av korn. Hvem spiser korn?')}}},
    {navn:'Gulrøtter',x:366,y:58,w:58,h:40,bilde:()=>'gulrotkasse',verb:()=>'Se',se:()=>si('Disse gulrøttene vokser ennå. De er altfor små til å spises.')},
    {navn:'Ku',x:450,y:76,w:68,h:80,bilde:()=>'ku',verb:()=>'Klapp',feil:'Mø! Kua vil heller ha høy.',se:()=>si('Møøø! Kua tygger og tygger.')},
    {navn:'Hest',x:528,y:76,w:68,h:80,bilde:()=>'hest',verb:()=>'Klapp',feil:'Hesten rister på manen.',se:()=>si(klar()?'Prrr! Hesten er klar. Bind tauet i traktoren.':f('sko')?'Hesten har fått sko. Nå er den sulten på noe oransje.':f('mett')?'Hesten er mett. Men den mangler en sko.':'Hesten er sterk nok til å dra! Men den mangler en sko, og den er sulten.'),
      bruk:{hestesko(){sett('sko');mist('hestesko');Lyd('bit');si(klar()?'Klakk! Skoen sitter. Nå er hesten klar til å dra.':'Klakk! Skoen sitter. Men hesten er sulten på noe oransje.')},gulrot(){sett('mett');mist('gulrot');Lyd('steg');si(klar()?'Knas, knas! Nå er hesten klar til å dra.':'Knas, knas! Hesten er mett. Men den mangler en sko.')},tau(){Lyd('feil');si('Tauet må bindes fast i traktoren først.')}}},
    {navn:'Fôrautomat',x:630,y:58,w:80,h:38,bilde:()=>f('auto')?'automatApen':'automat',verb:()=>f('auto')?'Se':'Fyll',feil:'Automaten lager bare mat.',se(){f('auto')?si('Automaten er tom. Den nynner litt for seg selv.'):forauto()}},
    {navn:'Hønserede',x:726,y:64,r:25,bilde:()=>f('hone')?'rede':'redeHone',verb:()=>f('kornut')&&!f('hone')?'Ordne':'Se',feil:'Høna hakker etter det. Au!',se(){if(f('hone'))return si('Eggene ligger på rad og rekke.');if(f('kornut'))return eggene();si('Høna er sur. Eggene ligger hulter til bulter, og hun er sulten.')},bruk:{korn(){sett('kornut');mist('korn');Lyd('funn');eggene()}}},
    {navn:'Dieseltank',x:838,y:62,w:78,h:46,bilde:()=>'tank',verb:()=>'Bank på',se:()=>si('Dong! Tanken er helt tom. Traktoren kan ikke kjøre selv.')},
    {navn:'Hane',x:922,y:66,r:18,bilde:()=>'hane',verb:()=>'Hils',se:()=>si('Kykkeliky! Hanen tror at det er morgen.')},
    {navn:'Brønn',x:1012,y:82,r:32,bilde:()=>'bronn',verb:()=>'Rop',se:()=>si('Hallo der nede! Hallo der nede, svarer brønnen.')},
    {navn:'Sauer',x:994,y:234,w:122,h:80,bilde:()=>'sauer',verb:()=>'Tell',feil:'Bæ! Sauene vil ikke ha det.',se:()=>si('Bæ, bæ! Hvor mange sauer er det?')},
    {navn:'Andedam',x:1000,y:376,w:102,h:62,bilde:()=>'dam',verb:()=>'Tell',se(){Lyd('plask');si('Kvakk! Hvor mange andunger svømmer her?')}},
    {navn:'Griser',x:976,y:500,w:106,h:58,bilde:()=>'griser',verb:()=>'Tell',feil:'Nøff! Grisene lukter på det og går.',se:()=>si('Nøff, nøff! Hvor mange griser er det?')},
    {navn:'Trillebår',x:852,y:510,w:76,h:38,bilde:()=>'trillebar',verb:()=>'Se',se:()=>si('Trillebåra er full av jord og en meitemark.')},
    {navn:'Høyballe',x:760,y:510,w:70,h:42,bilde:()=>'hoy',verb:()=>'Kjenn',feil:'Dette høyet er fast som stein.',se:()=>si('Høyet kiler i nesen. Atsjo!'),bruk:{hoygaffel(){Lyd('feil');si('Ingenting i denne høyballen. Prøv en annen.')}}},
    {navn:'Høyballe',x:676,y:510,w:70,h:42,bilde:()=>'hoy',verb:()=>'Kjenn',feil:'Det hjelper ikke mot så mye høy.',se:()=>si('En helt vanlig høyballe.'),bruk:{hoygaffel(){Lyd('feil');si('Ingenting i denne høyballen. Prøv en annen.')}}},
    {navn:'Melkespann',x:430,y:510,w:50,h:30,bilde:()=>'spann',verb:()=>'Se',se:()=>si('Fersk melk. Kua er stolt.')},
    {navn:'Høyballe',x:330,y:508,w:70,h:42,bilde:()=>f('hoy')?'hoySpredt':'hoy',verb:()=>f('hoy')?'Se':f('gaffelut')?'Dytt':'Kjenn',feil:'Det hjelper ikke mot så mye høy.',se(){if(f('hoy'))return si('Høy over hele gulvet. Oi!');if(f('gaffelut'))return hoy();si('En tauende stikker ut her! Høyet må flyttes med noe.')},bruk:{hoygaffel(){sett('gaffelut');mist('hoygaffel');hoy()}}},
    {navn:'Tiko',x:200,y:440,r:20,puster:1,bilde:()=>'tiko',verb:()=>'Klapp',se(){Lyd('purr');si('Tiko passer på musene i låven.')}}
  ],
  hint(){
    if(f('traktor'))return['ut','Døra vil vite hvor mange bein dyrene har.','Det er fem sauer, tre griser og seks andunger.','Sauene har tjue bein. Grisene har tolv, og andungene har tolv.','Tjue pluss tolv pluss tolv er førtifire.'];
    if(har('botte'))return['botte','Bøtta er tom.','Bruk bøtta på kornsekken.'];
    if(har('korn'))return['korn','Hvem spiser korn?','Bruk kornet på høna i redet.'];
    if(f('kornut')&&!f('hone'))return['egg','Regn ut tallet på hvert egg.','Eggene er tretten, elleve, femten, sytten og tolv.','Begynn med tjue minus ni.'];
    if(har('hestesko'))return['sko','Hvem går med sko av jern?','Bruk hesteskoen på hesten.'];
    if(har('gulrot'))return['gulrot','Hvem liker gulrot?','Gi gulrota til hesten.'];
    if(har('hoygaffel'))return['gaffel','En tauende stikker ut av høyet.','Bruk høygaffelen på høyballen nede til venstre.'];
    if(f('gaffelut')&&!f('hoy'))return['hoy','Pass på at ingen høyballer havner i et hjørne.','Den øverste til venstre skal ned til de to ringene ved veggen.','Trykk på Begynn på nytt hvis en høyball sitter fast.'];
    if(har('tau')&&klar())return['traktor','Hesten er klar, og du har et tau.','Bruk tauet på traktoren.'];
    if(!f('auto'))return['auto','Hesten er sulten, og automaten lager mat.','Fyll fôrautomaten. Begynn der det mangler minst.'];
    if(!f('hone'))return['bott','Høna sitter på noe. Hun vil ha korn.','Ta bøtta oppe til venstre.'];
    return['verktoy','Høyet må flyttes med noe.','Ta høygaffelen oppe til venstre.'];
  }
});
}
