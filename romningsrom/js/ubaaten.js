// Rom: Ubåten.
// Løsning, motor: skjellet → fiskebollen → nøkkel → verktøykasse → rørbit → rørene → motoren, sett inn tannhjulene.
// Spake: støvler → svamp → vinduet, tell 5 fisk, 2 krabber og 3 sjøstjerner → safen → spake → styrepanelet, styr ubåten opp.
// Ratt: suppegryta → sikring → sonar, finn ruta B3 → bak lufttankene → ratt → døra.
{
const HAV={fisk:'<path d="M16 0L38 -20V20Z" fill="#E8803A"/><ellipse rx="28" ry="19" fill="#E8803A"/><circle cx="-14" cy="-5" r="3" fill="#2B2B44"/>',krabbe:'<path d="M-16 8L-32 20M16 8L32 20M-18 -2L-34 -14M18 -2L34 -14" fill="none"/><ellipse cy="4" rx="22" ry="16" fill="#D8402F"/><circle cx="-34" cy="-18" r="8" fill="#D8402F"/><circle cx="34" cy="-18" r="8" fill="#D8402F"/><circle cx="-7" cy="0" r="3" fill="#2B2B44"/><circle cx="7" cy="0" r="3" fill="#2B2B44"/>',sjostjerne:'<path d="M0 -34L10 -10L34 -8L15 8L22 32L0 18L-22 32L-15 8L-34 -8L-10 -10Z" fill="#F2C230"/>',hval:'<path d="M-36 4Q-34 -24 0 -24Q30 -22 32 2L42 -12L40 14Q20 26 -8 24Q-34 22 -36 4Z" fill="#8A5FC0"/><circle cx="-20" cy="-2" r="3" fill="#2B2B44"/>',blekksprut:'<path d="M-24 4Q-28 -34 0 -34Q28 -34 24 4L30 28L16 16L10 32L0 16L-10 32L-16 16L-30 28Z" fill="#E88AA6"/><circle cx="-9" cy="-10" r="4" fill="#fff"/><circle cx="9" cy="-10" r="4" fill="#fff"/>'};
const dyr=(n,x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})" ${BLEKK}>${HAV[n]}</g>`,liten=n=>`<g transform="scale(.62)">${HAV[n]}</g>`;
const utsikt=()=>{ark(`<h1>Vinduet</h1><svg class="hav" viewBox="0 0 460 420"><rect x="8" y="8" width="444" height="404" rx="130" fill="#9CC8FA" stroke="#2B2B44" stroke-width="22"/><rect x="8" y="8" width="444" height="404" rx="130" fill="#9CC8FA" stroke="#C9A24A" stroke-width="15"/><path d="M20 190H440V280Q440 400 330 400H130Q20 400 20 280Z" fill="#5DA5E0" opacity=".55"/><path d="M70 372Q160 340 230 364T395 368Q360 402 320 402H140Q90 402 70 372Z" fill="#E8D29A" stroke="#2B2B44" stroke-width="3"/>${[[130,80],[250,70],[340,130],[110,180],[230,170]].map(([x,y])=>dyr('fisk',x,y,.8)).join('')}${dyr('hval',340,220,1.1)}${dyr('krabbe',150,350,.8)}${dyr('krabbe',310,345,.8)}${dyr('sjostjerne',90,270,.7)}${dyr('sjostjerne',230,300,.7)}${dyr('sjostjerne',375,300,.7)}</svg>`);si('Så mange dyr! Hvor mange er det av hver?')};
const safen=()=>sifferlas({navn:'Safe',intro:'Safen vil ha tre tall. Over dem er det en fisk, en krabbe og en sjøstjerne.',kode:[5,2,3],merker:['fisk','krabbe','sjostjerne'].map(n=>`<svg class="merke" viewBox="-44 -40 88 80"><g ${BLEKK}>${HAV[n]}</g></svg>`),feil:()=>f('vindu')?'Ikke riktig. Se ut av vinduet og tell en gang til.':'Ikke riktig. Hvor kan man se dyrene i havet?',ok(){sett('safe');Lyd('apne');finn('spake','Safen gikk opp! Der lå det en spake.')}});
const motoren=()=>tannhjul({navn:'Motoren',intro:'To tannhjul mangler. Sett inn to som passer, og dra i spaken.',vb:'-60 30 400 282',faste:[[50,130,38],[229.8,106.9,30]],pinner:[[105.4,98,26],[162.7,138.2,44]],hjul:[44,20,26,34],feil:'Krrr! Se på merkene mellom hjulene. Alle skal være haker.',ok(){sett('vann');Lyd('surr');si('Brum, brum! Motoren går!')}});
const styr=()=>glid({navn:'Opp til overflaten',intro:'Ubåten flyter rett fram til den treffer en stein. Finn veien opp til flagget!',kart:['...#..M','.......','.#.....','......#','#..#...','S......'],bildeH:'kort_ubaat',maal:'<path d="M-12 26V-26" fill="none" stroke-width="6"/><path d="M-12 -26L22 -14L-12 -2Z" fill="#D8402F"/>',farger:['#5DA5E0','#6FB0E6','#7A6A5A'],ok(){sett('opp');Lyd('plask');Lyd('seier');si(f('ratt')?'Opp, opp, opp! Vi er oppe. Nå kan døra åpnes!':'Opp, opp, opp! Vi er oppe. Nå mangler bare rattet til døra.')}});
ROMLISTE.push({
  id:'romningsrom-ubaat',sett:'ubaat',ver:2,navn:'Ubåten',katt:'Theo',premie:'dykker',ferdig:'Du kom deg opp og ut av ubåten.',
  intro:'Ubåten ligger på havets bunn! Få den opp igjen, og åpne luka.',velkommen:'Vi er langt nede i havet. Ubåten må opp før døra kan åpnes!',
  start:()=>({x:170,y:300,v:1.6,sekk:[],valgt:null,f:{},siffer:[0,0,0]}),
  vegg:[...bue([250,32],[850,32],[850,32],1),...bue([850,32],[1068,40],[1068,285]),...bue([1068,285],[1068,530],[850,538]),...bue([850,538],[250,538],[250,538],1),...bue([250,538],[32,530],[32,285]),...bue([32,285],[32,40],[250,32])],
  ting:{skjell:{navn:'Skjellet',en:'et skjell'},stovelnokkel:{navn:'Nøkkelen',en:'en nøkkel'},rordel:{navn:'Rørbiten',en:'en rørbit'},svamp:{navn:'Svampen',en:'en svamp'},spake:{navn:'Spaken',en:'en spake'},sikring:{navn:'Sikringen',en:'en sikring'},hjul:{navn:'Rattet',en:'et rødt ratt'}},
  objekter:[
    {navn:'Dør',x:40,y:285,w:16,h:100,foran:14,flat:1,dx:-4,naar:()=>!f('dor'),bilde:()=>f('ratt')?'dorHjul':'dor',verb:()=>'Åpne',feil:'Det passer ikke på døra. Den mangler noe rundt.',
      se(){if(!f('ratt'))return si('Døra mangler et ratt til å dreie på.');if(!f('opp'))return si('Vent! Vi er under vann. Ubåten må opp først.');vunnet()},
      bruk:{hjul(){sett('ratt');mist('hjul');Lyd('bit');if(f('opp'))return vunnet();si('Rattet passer! Men vi er under vann. Ubåten må opp først.')}}},
    {x:40,y:285,r:1,flat:1,dx:-4,bilde:()=>'apning',naar:()=>f('dor')},
    {navn:'Køye',x:248,y:74,w:122,h:66,bilde:()=>'koye',verb:()=>'Let',se:()=>si('Kapteinens køye. Den lukter litt fisk.')},
    {navn:'Dykkerdrakt',x:370,y:68,w:50,h:54,bilde:()=>'dykker',verb:()=>'Prøv',se:()=>si('Hjelmen er kjempetung! Alt høres ut som under vann.')},
    {navn:'Vindu',x:470,y:50,w:80,h:30,bilde:()=>f('vindu')?'vinduRent':'vindu',verb:()=>'Se ut',feil:'Det blir ikke rent av det.',se(){f('vindu')?utsikt():si('Vinduet er grønt av alger. Jeg ser ingenting!')},bruk:{svamp(){sett('vindu');mist('svamp');Lyd('plask');utsikt()}}},
    {navn:'Periskop',x:566,y:66,r:19,bilde:()=>'periskop',verb:()=>'Kikk',se:()=>si(f('opp')?'Jeg ser land! Og en måke som ser rart på oss.':'Bare vann, vann og mer vann.')},
    {navn:'Rør',x:682,y:62,w:102,h:44,bilde:()=>f('ror')?'rorHelt':'ror',verb:()=>'Se',feil:'Det tetter ikke røret.',se:()=>si(f('ror')?'Alle rørene er tette.':'Pss! Det mangler en bit av røret.'),bruk:{rordel(){sett('ror');mist('rordel');Lyd('bit');si('Rørbiten passet! Nå får motoren vann.')}}},
    {navn:'Motor',x:812,y:70,w:80,h:58,bilde:()=>f('vann')?'motorGar':'motor',verb:()=>f('ror')&&!f('vann')?'Fiks':'Se',se(){if(f('vann'))return si('Motoren brummer som en fornøyd bjørn.');if(f('ror'))return motoren();si('Motoren er kjempevarm. Den får ikke vann fra rørene.')}},
    {navn:'Safe',x:930,y:114,w:50,h:48,bilde:()=>f('safe')?'safeApen':'safe',verb:()=>f('safe')?'Se':'Åpne',feil:'Safen har ikke nøkkelhull. Den vil ha bilder.',se(){f('safe')?si('Safen er tom, bortsett fra en gammel sokk.'):safen()}},
    {navn:'Lufttanker',x:998,y:200,w:70,h:26,bilde:()=>'gasflasker',verb:()=>f('funnet')&&!f('luft')?'Let bak':'Se',se(){if(f('funnet')&&!f('luft')){sett('luft');return finn('hjul','Bak lufttankene hang det et rødt ratt!')}si('Tre tanker med frisk luft til hele turen.')}},
    {navn:'Styrepanel',x:996,y:285,w:98,h:42,bilde:()=>'panel'+(f('opp')?2:f('panel')?1:0),verb:()=>f('panel')&&!f('opp')?'Styr':'Se',feil:'Det passer ikke i hullet på panelet.',
      se(){if(f('opp'))return si('Vi flyter! Sola skinner der oppe.');if(!f('panel'))return si('Her mangler det en spake.');this.opp()},opp(){if(!f('vann')){Lyd('feil');return si('Ingenting skjer. Motoren må gå først.')}styr()},
      bruk:{spake(){sett('panel');mist('spake');Lyd('bit');this.opp()}}},
    {navn:'Komfyr',x:1000,y:380,w:66,h:46,bilde:()=>'komfyr',verb:()=>f('suppe')?'Lukt':'Rør',se(){if(f('suppe'))return si('Tangsuppe. Den smaker bedre enn den ser ut.');sett('suppe');Lyd('plask');finn('sikring','Klirr! I suppa lå det en sikring. Den trengs til noe med strøm.')}},
    {navn:'Matkasse',x:930,y:452,w:46,h:38,bilde:()=>'kasse',verb:()=>'Se',se:()=>si('Hundre bokser med makrell i tomat.')},
    {navn:'Sonar',x:822,y:502,w:46,h:46,bilde:()=>f('sonar')?'sonarPaa':'sonar',verb:()=>f('sonar')&&!f('funnet')?'Let':'Se',feil:'Det passer ikke i sonaren.',se(){if(f('funnet'))return si('Sonaren blinker ved lufttankene.');if(f('sonar'))return this.let();si('Sonaren er mørk. Det mangler en sikring.')},
      let(){rutekart({navn:'Sonar',intro:'Sonaren hører noe av metall. Hvilken rute er det i?',B:5,H:4,ting:{B1:liten('hval'),D3:liten('blekksprut'),A4:liten('krabbe'),E2:liten('fisk')},riktig:'B3',bunn:'#A9E0B8',regler:['Det er rett under hvalen, men ikke rett ved den.','Det er på samme rad som blekkspruten.'],feil:'Ping! Nei, der er det bare vann.',ok(){sett('funnet');Lyd('funn');si('Ping, ping! Sonaren sier: Rattet er bak lufttankene.')}})},bruk:{sikring(){sett('sonar');mist('sikring');Lyd('surr');this.let()}}},
    {navn:'Bord',x:702,y:504,w:72,h:40,bilde:()=>f('bord')?'bordApent':'bord',verb:()=>f('bord')?'Se':'Åpne',se(){sett('bord');si('Kald kaffe og en tegning av en bølge.')}},
    {navn:'Fiskebolle',x:612,y:508,r:19,bilde:()=>'fiskebolle',verb:()=>'Se',feil:'Fisken vil ikke ha det.',se:()=>si(f('fisk')?'Fisken har flyttet inn i skjellet.':'Fisken passer på en nøkkel. Den ønsker seg et lite hus.'),bruk:{skjell(){sett('fisk');mist('skjell');Lyd('plask');finn('stovelnokkel','Blubb! Fisken flyttet inn i skjellet, og du fikk nøkkelen.')}}},
    {navn:'Sjøkart',x:520,y:506,w:74,h:44,bilde:()=>'kart',verb:()=>'Se',se:()=>si('Kartet viser to øyer og en hemmelig rute.')},
    {navn:'Verktøykasse',x:420,y:508,w:54,h:36,bilde:()=>f('kasse')?'verktoyApen':'verktoy',verb:()=>f('kasse')?'Se':'Åpne',feil:'Det passer ikke i verktøykassa.',se:()=>si(f('kasse')?'Bare skruer og en halvspist kjeks igjen.':'Verktøykassa er låst med en liten lås.'),bruk:{stovelnokkel(){sett('kasse');mist('stovelnokkel');Lyd('apne');finn('rordel','Klikk! I verktøykassa lå det en rørbit.')}}},
    {navn:'Livbøye',x:322,y:506,r:24,bilde:()=>'bolye',verb:()=>'Se',se:()=>si('En livbøye. Den er god å ha på en båt.')},
    {navn:'Støvler',x:224,y:492,r:17,bilde:()=>'stovler',verb:()=>'Rist',se(){if(f('stovler'))return si('Støvlene er tomme nå. Litt våte, bare.');sett('stovler');finn('svamp','Plopp! En svamp falt ut av støvelen. Hva er skittent her?')}},
    {navn:'Matkasse',x:124,y:420,w:46,h:38,bilde:()=>'kasse',verb:()=>'Se',se:()=>si('Knekkebrød. Knas, knas!')},
    {navn:'Krabbe',x:420,y:330,r:14,bilde:()=>'krabbe',verb:()=>'Hils',se:()=>si('Krabben vinker med klørne. Den bor visst her.')},
    {navn:'Theo',x:590,y:250,r:20,puster:1,bilde:()=>'theo',verb:()=>'Klapp',se(){Lyd('purr');si('Theo drømmer om alle fiskene der ute.')}},
    {navn:'Skjell',x:770,y:350,r:10,flat:1,naar:()=>!f('skjell'),bilde:()=>'skjell',verb:()=>'Ta',se(){sett('skjell');finn('skjell','Et rosa skjell. Det er som et lite hus.')}}
  ],
  hint(){
    if(f('ratt')&&f('opp'))return['ut','Alt er klart!','Gå til døra og trykk Åpne.'];
    if(har('hjul')&&f('opp'))return['ratt','Døra mangler et ratt.','Bruk rattet på døra.'];
    if(har('skjell'))return['skjell','Hvem kan bo i et skjell?','Gi skjellet til fisken i bollen.'];
    if(har('stovelnokkel'))return['kasse','Nøkkelen er liten. Hva er låst?','Bruk nøkkelen på den røde verktøykassa.'];
    if(har('rordel'))return['ror','Hør, noe lekker!','Bruk rørbiten på rørene ved motoren.'];
    if(f('ror')&&!f('vann'))return['vann','To hjul mangler i motoren.','Det lille hullet til venstre vil ha det nest minste hjulet.','Det andre hullet vil ha det aller største.'];
    if(har('svamp'))return['vindu','Hva er så skittent at vi ikke ser ut?','Bruk svampen på det grønne vinduet.'];
    if(har('sikring'))return['sonar','Noe er mørkt fordi det mangler en sikring.','Bruk sikringen på sonaren.'];
    if(f('sonar')&&!f('funnet'))return['let','Finn hvalen på sonaren først.','Gå rett ned fra hvalen, til raden der blekkspruten er.'];
    if(f('funnet')&&!f('luft'))return['luft','Sonaren sa hvor rattet er.','Let bak lufttankene oppe til høyre.'];
    if(har('spake'))return['panel','Hvor kan man dra i en spake?','Bruk spaken på styrepanelet helt til høyre.'];
    if(f('panel')&&f('vann')&&!f('opp'))return['styr','Ubåten stopper bare når den treffer noe.','Veien er: høyre, opp, venstre, opp, høyre.'];
    if(!f('skjell'))return['ta','Fisken i bollen ønsker seg et hus.','Ta skjellet på gulvet.'];
    if(!f('stovler'))return['stovler','Noen har mistet noe i støvelen sin.','Rist de gule støvlene.'];
    if(f('vindu')&&!f('safe'))return['safe','Safen vil vite hvor mange dyr det er.','Tell fiskene, krabbene og sjøstjernene i vinduet.','Det er fem fisker, to krabber og tre sjøstjerner.'];
    return['suppe','Det skrangler i suppegryta.','Rør i suppa på komfyren til høyre.'];
  }
});
}
