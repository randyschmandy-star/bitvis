// Rom: Ubåten.
// Løsning, motor: støvler → nøkkel → verktøykasse → rørbit → rørene, snu dem så vannet renner.
// Spake: dykkerdrakt → svamp → vinduet → se hvem som svømmer øverst og nederst → safen (hval, fisk, blekksprut, krabbe) → spake → panelet.
// Ratt: bordskuff → sikring → sonar, gjenta lydene → ratt. Opp til overflaten, så rattet på døra.
{
const HAV={hval:'<path d="M-36 4Q-34 -24 0 -24Q30 -22 32 2L42 -12L40 14Q20 26 -8 24Q-34 22 -36 4Z" fill="#5DA5E0"/><circle cx="-20" cy="-2" r="3" fill="#2B2B44"/><path d="M-34 10Q-20 16 -8 10" fill="none"/>',fisk:'<path d="M16 0L38 -20V20Z" fill="#E8803A"/><ellipse rx="28" ry="19" fill="#E8803A"/><circle cx="-14" cy="-5" r="3" fill="#2B2B44"/>',blekksprut:'<path d="M-24 4Q-28 -34 0 -34Q28 -34 24 4L30 28L16 16L10 32L0 16L-10 32L-16 16L-30 28Z" fill="#8A5FC0"/><circle cx="-9" cy="-10" r="4" fill="#fff"/><circle cx="9" cy="-10" r="4" fill="#fff"/>',krabbe:'<path d="M-16 8L-32 20M16 8L32 20M-18 -2L-34 -14M18 -2L34 -14" fill="none"/><ellipse cy="4" rx="22" ry="16" fill="#D8402F"/><circle cx="-34" cy="-18" r="8" fill="#D8402F"/><circle cx="34" cy="-18" r="8" fill="#D8402F"/><circle cx="-7" cy="0" r="3" fill="#2B2B44"/><circle cx="7" cy="0" r="3" fill="#2B2B44"/>',sjostjerne:'<path d="M0 -34L10 -10L34 -8L15 8L22 32L0 18L-22 32L-15 8L-34 -8L-10 -10Z" fill="#F2C230"/>'};
const dyr=(n,x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})" ${BLEKK}>${HAV[n]}</g>`;
const bilder=Object.fromEntries(Object.entries(HAV).map(([n,b])=>[n,`<svg viewBox="-46 -42 92 84"><g ${BLEKK}>${b}</g></svg>`]));
const utsikt=()=>{ark(`<h1>Vinduet</h1><svg class="hav" viewBox="0 0 460 420"><rect x="8" y="8" width="444" height="404" rx="130" fill="#9CC8FA" stroke="#2B2B44" stroke-width="22"/><rect x="8" y="8" width="444" height="404" rx="130" fill="#9CC8FA" stroke="#C9A24A" stroke-width="15"/><path d="M20 190H440V280Q440 400 330 400H130Q20 400 20 280Z" fill="#5DA5E0" opacity=".55"/><path d="M70 372Q160 340 230 364T395 368Q360 402 320 402H140Q90 402 70 372Z" fill="#E8D29A" stroke="#2B2B44" stroke-width="3"/><g fill="none" stroke="#fff" stroke-width="3"><circle cx="350" cy="110" r="8"/><circle cx="366" cy="84" r="5"/><circle cx="110" cy="250" r="7"/></g>${dyr('hval',180,80,1.35)}${dyr('fisk',320,165,1)}${dyr('blekksprut',150,240,1.1)}${dyr('krabbe',285,345,1)}</svg>`);si('Så mange dyr! Hvem svømmer øverst, og hvem er nederst?')};
const safen=()=>bildelas({navn:'Safe',intro:'Safen vil ha fire dyr, fra øverst i havet til nederst.',bilder,felt:'dyr',riktig:['hval','fisk','blekksprut','krabbe'],feil:()=>f('vindu')?'Ikke riktig. Se ut av vinduet en gang til.':'Ikke riktig. Hvor kan man se dyrene i havet?',ok(){sett('safe');Lyd('apne');finn('spake','Safen gikk opp! Der lå det en spake.')}});
const rorene=()=>rorgate({intro:'Trykk på rørene for å snu dem. Vannet skal renne helt fram.',ok(){sett('vann');Lyd('surr');si('Brum, brum! Vannet renner, og motoren går!')}});
ROMLISTE.push({
  id:'romningsrom-ubaat',sett:'ubaat',navn:'Ubåten',katt:'Theo',premie:'dykker',ferdig:'Du kom deg opp og ut av ubåten.',
  intro:'Ubåten ligger på havets bunn! Få den opp igjen, og åpne luka.',velkommen:'Vi er langt nede i havet. Ubåten må opp før døra kan åpnes!',
  start:()=>({x:170,y:300,v:1.6,sekk:[],valgt:null,f:{},ror:[1,0,0,2,0,0,3,1,1,2,1,3],dyr:[-1,-1,-1,-1]}),
  vegg:[...bue([250,32],[850,32],[850,32],1),...bue([850,32],[1068,40],[1068,285]),...bue([1068,285],[1068,530],[850,538]),...bue([850,538],[250,538],[250,538],1),...bue([250,538],[32,530],[32,285]),...bue([32,285],[32,40],[250,32])],
  ting:{stovelnokkel:{navn:'Nøkkelen',en:'en nøkkel'},rordel:{navn:'Rørbiten',en:'en rørbit'},svamp:{navn:'Svampen',en:'en svamp'},spake:{navn:'Spaken',en:'en spake'},sikring:{navn:'Sikringen',en:'en sikring'},hjul:{navn:'Rattet',en:'et rødt ratt'},skjell:{navn:'Skjellet',en:'et skjell'}},
  objekter:[
    {navn:'Dør',x:40,y:285,w:16,h:100,foran:14,flat:1,dx:-4,naar:()=>!f('dor'),bilde:()=>f('ratt')?'dorHjul':'dor',verb:()=>'Åpne',feil:'Det passer ikke på døra. Den mangler noe rundt.',
      se(){if(!f('ratt'))return si('Døra mangler et ratt til å dreie på.');if(!f('opp'))return si('Vent! Vi er under vann. Ubåten må opp først.');vunnet()},
      bruk:{hjul(){sett('ratt');mist('hjul');Lyd('bit');if(f('opp'))return vunnet();si('Rattet passer! Men vi er under vann. Ubåten må opp først.')}}},
    {x:40,y:285,r:1,flat:1,dx:-4,bilde:()=>'apning',naar:()=>f('dor')},
    {navn:'Køye',x:248,y:74,w:122,h:66,bilde:()=>'koye',verb:()=>'Let',se:()=>si('Kapteinens køye. Den lukter litt fisk.')},
    {navn:'Dykkerdrakt',x:370,y:68,w:50,h:54,bilde:()=>'dykker',verb:()=>'Let',se(){if(f('svamp'))return si('Lomma er tom nå. Hjelmen er kjempetung!');sett('svamp');finn('svamp','I lomma lå det en svamp. Hva er skittent her?')}},
    {navn:'Vindu',x:470,y:50,w:80,h:30,bilde:()=>f('vindu')?'vinduRent':'vindu',verb:()=>'Se ut',feil:'Det blir ikke rent av det.',se(){f('vindu')?utsikt():si('Vinduet er grønt av alger. Jeg ser ingenting!')},bruk:{svamp(){sett('vindu');mist('svamp');Lyd('plask');utsikt()}}},
    {navn:'Periskop',x:566,y:66,r:19,bilde:()=>'periskop',verb:()=>'Kikk',se:()=>si(f('opp')?'Jeg ser land! Og en måke som ser rart på oss.':'Bare vann, vann og mer vann.')},
    {navn:'Rør',x:682,y:62,w:102,h:44,bilde:()=>f('ror')?'rorHelt':'ror',verb:()=>f('ror')&&!f('vann')?'Snu':'Se',feil:'Det tetter ikke røret.',se(){if(f('vann'))return si('Alle rørene er tette, og vannet renner.');if(f('ror'))return rorene();si('Pss! Det mangler en bit av røret.')},bruk:{rordel(){sett('ror');mist('rordel');Lyd('bit');rorene()}}},
    {navn:'Motor',x:812,y:70,w:80,h:58,bilde:()=>f('vann')?'motorGar':'motor',verb:()=>'Se',se:()=>si(f('vann')?'Motoren brummer som en fornøyd bjørn.':'Motoren står stille. Den får ikke vann fra rørene.')},
    {navn:'Safe',x:930,y:114,w:50,h:48,bilde:()=>f('safe')?'safeApen':'safe',verb:()=>f('safe')?'Se':'Åpne',feil:'Safen har ikke nøkkelhull. Den vil ha bilder.',se(){f('safe')?si('Safen er tom, bortsett fra en gammel sokk.'):safen()}},
    {navn:'Lufttanker',x:998,y:200,w:70,h:26,bilde:()=>'gasflasker',verb:()=>'Se',se:()=>si('Her er det frisk luft til hele turen.')},
    {navn:'Styrepanel',x:996,y:285,w:98,h:42,bilde:()=>'panel'+(f('opp')?2:f('panel')?1:0),verb:()=>f('panel')&&!f('opp')?'Dra':'Se',feil:'Det passer ikke i hullet på panelet.',
      se(){if(f('opp'))return si('Vi flyter! Sola skinner der oppe.');if(!f('panel'))return si('Her mangler det en spake.');this.opp()},opp(){if(!f('vann')){Lyd('feil');return si('Ingenting skjer. Motoren må gå først.')}sett('opp');Lyd('plask');Lyd('seier');si(f('ratt')?'Opp, opp, opp! Vi er oppe. Nå kan døra åpnes!':'Opp, opp, opp! Vi er oppe. Nå mangler bare rattet til døra.')},
      bruk:{spake(){sett('panel');mist('spake');Lyd('bit');this.opp()}}},
    {navn:'Komfyr',x:1000,y:380,w:66,h:46,bilde:()=>'komfyr',verb:()=>'Lukt',se:()=>si('Tangsuppe. Den smaker bedre enn den ser ut.')},
    {navn:'Matkasse',x:930,y:452,w:46,h:38,bilde:()=>'kasse',verb:()=>'Se',se:()=>si('Hundre bokser med makrell i tomat.')},
    {navn:'Sonar',x:822,y:502,w:46,h:46,bilde:()=>f('sonar')?'sonarPaa':'sonar',verb:()=>f('sonar')&&!f('luke')?'Lytt':'Se',feil:'Det passer ikke i sonaren.',se(){if(f('luke'))return si('Ping! Sonaren hører en stim med sild.');if(f('sonar'))return this.lytt();si('Sonaren er mørk. Det mangler en sikring.')},
      lytt(){gjenta({navn:'Sonar',intro:'Hør på lydene fra havet. Trykk dem i samme rekkefølge.',rekke:[0,2,1,3,2],bra:'Bra! En til.',feil:'Ikke helt. Hør en gang til.',ok(){sett('luke');finn('hjul','Hvalen svarte! En luke spratt opp med et rødt ratt i.')}})},bruk:{sikring(){sett('sonar');mist('sikring');Lyd('surr');this.lytt()}}},
    {navn:'Bord',x:702,y:504,w:72,h:40,bilde:()=>f('bord')?'bordApent':'bord',verb:()=>f('bord')?'Se':'Åpne',se(){if(f('bord'))return si('Kald kaffe og en tegning av en bølge.');sett('bord');finn('sikring','I skuffen lå det en sikring. Den trengs til noe med strøm.')}},
    {navn:'Fiskebolle',x:612,y:508,r:19,bilde:()=>'fiskebolle',verb:()=>'Se',se:()=>si('En fisk i en bolle i en ubåt i havet.')},
    {navn:'Sjøkart',x:520,y:506,w:74,h:44,bilde:()=>'kart',verb:()=>'Se',se:()=>si('Kartet viser to øyer og en hemmelig rute.')},
    {navn:'Verktøykasse',x:420,y:508,w:54,h:36,bilde:()=>f('kasse')?'verktoyApen':'verktoy',verb:()=>f('kasse')?'Se':'Åpne',feil:'Det passer ikke i verktøykassa.',se:()=>si(f('kasse')?'Bare skruer og en halvspist kjeks igjen.':'Verktøykassa er låst med en liten lås.'),bruk:{stovelnokkel(){sett('kasse');mist('stovelnokkel');Lyd('apne');finn('rordel','Klikk! I verktøykassa lå det en rørbit.')}}},
    {navn:'Livbøye',x:322,y:506,r:24,bilde:()=>'bolye',verb:()=>'Se',se:()=>si('En livbøye. Den er god å ha på en båt.')},
    {navn:'Støvler',x:224,y:492,r:17,bilde:()=>'stovler',verb:()=>'Rist',se(){if(f('stovler'))return si('Støvlene er tomme nå. Litt våte, bare.');sett('stovler');finn('stovelnokkel','Klirr! En nøkkel falt ut av støvelen.')}},
    {navn:'Matkasse',x:124,y:420,w:46,h:38,bilde:()=>'kasse',verb:()=>'Se',se:()=>si('Knekkebrød. Knas, knas!')},
    {navn:'Krabbe',x:420,y:330,r:14,bilde:()=>'krabbe',verb:()=>'Hils',se:()=>si('Krabben vinker med klørne. Den bor visst her.')},
    {navn:'Theo',x:590,y:250,r:20,puster:1,bilde:()=>'theo',verb:()=>'Klapp',se(){Lyd('purr');si('Theo drømmer om alle fiskene der ute.')}},
    {navn:'Skjell',x:770,y:350,r:10,flat:1,naar:()=>!f('skjell'),bilde:()=>'skjell',verb:()=>'Ta',se(){sett('skjell');finn('skjell','Et rosa skjell. Jeg kan høre havet i det.')}}
  ],
  hint(){
    if(f('ratt')&&f('opp'))return['ut','Alt er klart!','Gå til døra og trykk Åpne.'];
    if(har('hjul')&&f('opp'))return['ratt','Døra mangler et ratt.','Bruk rattet på døra.'];
    if(har('stovelnokkel'))return['kasse','Nøkkelen er liten. Hva er låst?','Bruk nøkkelen på den røde verktøykassa.'];
    if(har('rordel'))return['ror','Hør, noe lekker!','Bruk rørbiten på rørene ved motoren.'];
    if(f('ror')&&!f('vann'))return['vann','Begynn med røret øverst til venstre.','Snu ett rør om gangen, så det blå vannet kommer lenger.'];
    if(har('svamp'))return['vindu','Hva er så skittent at vi ikke ser ut?','Bruk svampen på det grønne vinduet.'];
    if(har('sikring'))return['sonar','Noe er mørkt fordi det mangler en sikring.','Bruk sikringen på sonaren.'];
    if(har('spake'))return['panel','Hvor kan man dra i en spake?','Bruk spaken på styrepanelet helt til høyre.'];
    if(!f('stovler'))return['stovler','Noen har mistet noe i støvelen sin.','Rist de gule støvlene.'];
    if(f('panel')&&f('vann')&&!f('opp'))return['dra','Motoren går!','Gå til styrepanelet og dra i spaken.'];
    if(!f('svamp'))return['drakt','Dykkerdrakten har lommer.','Let i dykkerdrakten.'];
    if(f('vindu')&&!f('safe'))return['safe','Safen vil ha dyrene du ser gjennom vinduet.','Hvalen er øverst, og krabben er nederst.','Det er hval, fisk, blekksprut og krabbe.'];
    if(!f('bord'))return['bord','Har du sett i skuffen på bordet?','Åpne bordet nederst i ubåten.'];
    return['lytt','Sonaren spiller en melodi. Syng den inni deg.','Rekka er rød, grønn, gul, blå, grønn.'];
  }
});
}
