// Rom: Piratkahytten. Alt som finnes i rommet, hva det sier og hva det kan brukes til.
// Løsning: teppe → nøkkel → skap → banan → papegøye → kiste (rød, gul, blå, grønn) → kartbit og brekkjern → tønne. Pute → fyrstikker → lykt → luke. Kartet → tell tønner, kuler og flasker: 4-6-3.
const KODE=[4,6,3],RIKTIG=[0,1,2,3];
const bitTekst=()=>'En bit av kartet! Den må passe et sted.';
const PIRAT={
  id:'romningsrom-pirat',sett:'pirat',navn:'Piratkahytten',katt:'Tiko',premie:'kisteApen',
  intro:'Døra er låst! Let i rommet, bruk tingene du finner, og kom deg ut.',ferdig:'Du kom deg ut av piratkahytten.',
  velkommen:'Døra er låst. Skyv fingeren dit jenta skal gå. Finn en vei ut!',
  start:()=>({x:190,y:285,v:1.6,sekk:[],valgt:null,f:{},lagt:[],farge:[-1,-1,-1,-1],siffer:[0,0,0]}),
  vegg:[[58,32],[854,32],[915,70],[970,125],[1020,195],[1050,250],[1060,285],[1050,320],[1020,375],[970,445],[915,500],[854,538],[58,538],[50,480],[44,400],[42,285],[44,170],[50,90]],
  ting:{nokkel:{navn:'Nøkkelen',en:'en nøkkel'},fyrstikker:{navn:'Fyrstikkene',en:'fyrstikker'},lykt:{navn:'Lykta',en:'en lykt som lyser'},banan:{navn:'Bananen',en:'en banan'},eple:{navn:'Eplet',en:'et eple'},kubein:{navn:'Brekkjernet',en:'et brekkjern'},bit0:{navn:'Kartbiten',en:'en kartbit'},bit1:{navn:'Kartbiten',en:'en kartbit'},bit2:{navn:'Kartbiten',en:'en kartbit'}},
  objekter:[
    {navn:'Teppe',x:270,y:262,r:48,flat:1,foran:-34,bilde:()=>f('teppe')?'teppeFlyttet':'teppe',verb:()=>f('teppe')?'Se':'Løft',
      se(){if(f('teppe'))return si('Det er ikke mer under teppet.');sett('teppe');finn('nokkel','Det var en nøkkel under teppet! Hva kan den åpne?')}},
    {navn:'Luke',x:690,y:476,w:80,h:86,dy:10,bilde:()=>f('luke')?'lukeLys':'lukeMork',verb:()=>'Se ned',
      se(){si(f('luke')?'Nå lyser lykta der nede. Det er ikke mer å finne.':'Det er helt mørkt der nede. Jeg trenger lys.')},feil:'Det hjelper ikke. Det er for mørkt der nede.',
      bruk:{lykt(){sett('luke');mist('lykt');finn('bit2','Lykta lyste opp rommet under gulvet. '+bitTekst())}}},
    {x:690,y:436,r:1,flat:1,bilde:()=>'lem'},
    {navn:'Dør',x:46,y:285,w:16,h:100,foran:14,flat:1,dx:-6,dy:0,bilde:()=>'dor',naar:()=>!f('dor'),verb:()=>'Åpne',se:()=>hengelasPirat(),feil:'Hengelåsen har ikke nøkkelhull. Den vil ha tre tall.'},
    {x:46,y:285,r:1,flat:1,dx:-6,bilde:()=>'dorApen',naar:()=>f('dor')},
    {navn:'Køye',x:128,y:84,w:124,h:80,bilde:()=>f('pute')?'sengLoft':'seng',verb:()=>'Let',
      se(){if(f('pute'))return si('Bamsen passer på senga.');sett('pute');finn('fyrstikker','Fyrstikkene lå under puta. De kan tenne noe.')}},
    {x:98,y:84,r:1,flat:1,v:90,bilde:()=>'bamse'},
    {navn:'Plante',x:78,y:168,r:20,bilde:()=>'plante',verb:()=>'Se',se:()=>si('En palme i potte. Den lukter sommer.')},
    {navn:'Globus',x:222,y:62,r:18,bilde:()=>'globus',verb:()=>'Snurr',se:()=>si('Surr! Fingeren stoppet midt i havet.')},
    {navn:'Skap',x:300,y:62,w:84,h:40,dy:4,bilde:()=>f('skap')?'skapApent':'skap',verb:()=>f('skap')?'Se':'Åpne',feil:'Det passer ikke i låsen på skapet.',
      se(){si(f('skap')?'Bare klær og tallerkener igjen.':'Skapet er låst. Det har et lite nøkkelhull.')},
      bruk:{nokkel(){sett('skap');mist('nokkel');Lyd('apne');finn('banan','Klikk! Skapet gikk opp. Det lå en banan der.')}}},
    {navn:'Bokhylle',x:410,y:54,w:136,h:38,bilde:()=>'bokhylle',verb:()=>'Les',se:()=>si('«Papegøyer elsker gul mat», står det i en bok.')},
    {navn:'Papegøye',x:530,y:76,r:26,bilde:()=>'papegoye',verb:()=>'Snakk',
      se(){Lyd('krra');si(f('pap')?'Krra! Rød, gul, blå, grønn!':'Krra! Sulten! Jeg vil ha noe gult!')},feil:'Krra! Nei! Jeg vil ha noe gult!',
      bruk:{banan(){sett('pap');mist('banan');Lyd('krra');si('Krra! Takk! Rød, gul, blå, grønn!')}}},
    {navn:'Komfyr',x:640,y:62,w:72,h:50,bilde:()=>'ovn',verb:()=>'Lukt',se:()=>si('Mmm, fiskesuppe. Den er litt for varm.')},
    {navn:'Bøtte',x:714,y:62,r:20,bilde:()=>'botte',verb:()=>'Se',se:()=>si('Blubb! En liten fisk svømmer rundt i bøtta.')},
    {navn:'Tau',x:782,y:66,r:24,bilde:()=>'tau',verb:()=>'Se',se:()=>si('Et langt tau. Det sitter helt fast.')},
    {navn:'Kanon',x:880,y:106,r:28,v:-62,bilde:()=>'kanon',verb:()=>'Se',se:()=>si('Kanonen er tom. Heldigvis!')},
    {navn:'Kikkert',x:968,y:172,r:20,v:60,bilde:()=>'kikkert',verb:()=>'Kikk',se:()=>si('Du ser en hval langt der ute!')},
    {navn:'Ratt',x:1004,y:285,r:31,bilde:()=>'ratt',verb:()=>'Drei',se:()=>si('Skuta svinger litt. Hei og hå!')},
    {navn:'Anker',x:978,y:392,r:22,v:-30,bilde:()=>'anker',verb:()=>'Løft',se:()=>si('Uff! Ankeret er altfor tungt.')},
    {navn:'Kanon',x:880,y:464,r:28,v:62,bilde:()=>'kanon',verb:()=>'Se',se:()=>si('Kanonen peker ut mot havet.')},
    {navn:'Kanonkuler',x:800,y:498,r:28,bilde:()=>'kuler',verb:()=>'Se',se:()=>si('Tunge, runde kanonkuler. Hvor mange er det?')},
    {navn:'Sekk',x:602,y:508,r:24,bilde:()=>'sekk',verb:()=>'Let',se:()=>si('Bare mel. Atsjo!')},
    {navn:'Eplekasse',x:532,y:506,w:58,h:48,bilde:()=>'kasse',verb:()=>'Ta',se(){if(har('eple'))return si('Du har allerede et eple.');finn('eple','Et rødt og fint eple.')}},
    {navn:'Tønne',x:440,y:506,r:26,dx:0,bilde:()=>f('tonne')?'tonneApen':'tonneSpikret',verb:()=>f('tonne')?'Se':'Åpne',feil:'Det virker ikke. Plankene er spikret fast.',
      se(){si(f('tonne')?'Tønna er tom nå.':'Lokket er spikret fast. Jeg trenger noe å brekke med.')},
      bruk:{kubein(){sett('tonne');mist('kubein');Lyd('apne');finn('bit1','Knekk! Lokket er av. '+bitTekst())}}},
    {navn:'Kiste',x:330,y:504,w:74,h:48,bilde:()=>f('kiste')?'kisteApen':'kiste',verb:()=>f('kiste')?'Se':'Åpne',feil:'Kista har ikke nøkkelhull. Den vil ha fire farger.',se(){f('kiste')?si('Bare noen gullmynter igjen.'):fargelasPirat()}},
    {navn:'Tønne',x:84,y:509,r:26,bilde:()=>'tonne',verb:()=>'Se',se:()=>si('Tønna er full av vann.')},
    {navn:'Tønne',x:152,y:510,r:26,bilde:()=>'tonne',verb:()=>'Se',se:()=>si('Saltet fisk. Æsj, for en lukt!')},
    {navn:'Tønne',x:84,y:447,r:26,bilde:()=>'tonne',verb:()=>'Se',se:()=>si('Denne tønna er tom.')},
    {navn:'Kartbord',x:520,y:285,w:146,h:96,bilde:()=>'bord'+Math.min(3,S.lagt.length),verb:()=>'Se',se:()=>puslespill(),bruk:{bit0:()=>puslespill(),bit1:()=>puslespill(),bit2:()=>puslespill()}},
    {x:520,y:360,r:15,bilde:()=>'krakk'},
    {navn:'Lykt',x:748,y:272,w:52,h:52,bilde:()=>f('lykt')?'lyktbordTomt':'lyktbord',verb:()=>'Se',feil:'Det kan ikke tenne lykta.',
      se(){si(f('lykt')?'Bordet er tomt.':'Lykta er slukket. Jeg trenger noe å tenne den med.')},
      bruk:{fyrstikker(){if(f('lykt'))return si('Lykta er allerede tent.');sett('lykt');mist('fyrstikker');finn('lykt','Nå lyser lykta. Hvor er det mørkt?')}}},
    {navn:'Gitar',x:862,y:318,r:16,v:35,bilde:()=>'gitar',verb:()=>'Spill',se(){Lyd('gitar');si('Pling, plong! En ekte sjørøversang.')}},
    {navn:'Tiko',x:645,y:392,r:20,v:-40,puster:1,bilde:()=>'tiko',verb:()=>'Klapp',se(){Lyd('purr');si('Tiko maler. Trykk på Tiko øverst hvis du vil ha hjelp.')}},
    {navn:'Flaske',x:216,y:514,r:12,v:70,flat:1,bilde:()=>'flaske',verb:()=>'Se',se:()=>si('En tom, grønn flaske.')},
    {navn:'Flaske',x:912,y:208,r:12,v:-30,flat:1,bilde:()=>'flaske',verb:()=>'Se',se:()=>si('En grønn flaske. Ingen brev i den.')},
    {navn:'Flaske',x:392,y:152,r:12,v:110,flat:1,bilde:()=>'flaske',verb:()=>'Se',se:()=>si('En flaske som triller når skuta gynger.')}
  ],
  tegnOver(){if(f('pap'))prikker(566,92,553,95,RIKTIG.map(n=>FARGER[n][1]))},
  // Hint: første linje er litt, neste er mer. Velger alltid noe hun faktisk kan gjøre nå.
  hint(){
    if(f('dor'))return['ut','Døra er åpen!'];
    if(har('nokkel'))return['skap','Nøkkelen er liten. Hva har et lite nøkkelhull?','Trykk på nøkkelen, gå til skapet og trykk Bruk.'];
    if(har('banan'))return['pap','Hvem liker gul mat?','Gi bananen til papegøyen.'];
    if(har('kubein'))return['tonne','Noe er spikret fast. Brekkjernet kan hjelpe.','Bruk brekkjernet på tønna med planker over.'];
    if(har('lykt'))return['luke','Finn et sted som er mørkt.','Bruk lykta på luka i gulvet.'];
    if(har('fyrstikker'))return['tenn','Noe i rommet er slukket.','Bruk fyrstikkene på lykta, på det lille bordet.'];
    if(har('bit0')||har('bit1')||har('bit2'))return['bit','Kartbiten hører til et sted.','Gå til kartbordet og dra biten på plass.'];
    if(!f('teppe'))return['teppe','Noen har gjemt noe på gulvet.','Løft det blå teppet.'];
    if(f('pap')&&!f('kiste'))return['kiste','Papegøyen sier fire farger. Hva kan de åpne?','Still fargene på kista: rød, gul, blå, grønn.'];
    if(!f('pute'))return['pute','Har du lett der noen sover?','Let under puta i køya.'];
    return['kode','Kartet spør hvor mange. Du må telle!','Tell tønnene, så kanonkulene, så de grønne flaskene.','Ta med tønna du åpnet. Kulene ligger ved kanonen, og flaskene ligger på gulvet.'];
  }
};

// --- låsene ---
const fargelasPirat=()=>fargelas({intro:'Kista har fire fargeknapper. Hvilke farger er riktige?',riktig:RIKTIG,feil:'Nei, det var ikke riktig. Kanskje noen i rommet kan fargene?',ok(){sett('kiste');Lyd('apne');S.sekk.push('kubein');finn('bit0','Kista gikk opp! '+bitTekst());setTimeout(()=>{if(ROM===PIRAT)visFunn('kubein','Og et brekkjern! Hva kan det brukes til?',true)},1700)}});
const hengelasPirat=()=>sifferlas({navn:'Hengelås',intro:'Hengelåsen vil ha tre tall.',kode:KODE,ok:vunnet,feil:()=>S.lagt.length===3?'Ikke riktig ennå. Tell en gang til!':'Ikke riktig. Kanskje kartet på bordet kan hjelpe?'});
// --- kartet på bordet ---
const HELE=[0,1,2,6,7,8];
function bitform(r,k){ // rad, kolonne: 110 bred, med tapper
  const v=[[1,-1],[-1,1],[1,1]],h=[[1,-1,1],[-1,1,-1]],s=110; // v = tapp mot høyre, h = tapp nedover
  const topp=r?-h[r-1][k]:0,hoy=k<2?v[r][k]:0,bunn=r<2?h[r][k]:0,ven=k?-v[r][k-1]:0;
  const kant=(x,y,dx,dy,nx,ny,t)=>{const p=(a,b)=>`${(x+dx*a*s+nx*b*s).toFixed(1)} ${(y+dy*a*s+ny*b*s).toFixed(1)}`;return t?`L${p(.38,0)}C${p(.3,.24*t)} ${p(.7,.24*t)} ${p(.62,0)}L${p(1,0)}`:`L${p(1,0)}`};
  return`M0 0${kant(0,0,1,0,0,-1,topp)}${kant(s,0,0,1,1,0,hoy)}${kant(s,s,-1,0,0,1,bunn)}${kant(0,s,0,-1,-1,0,ven)}Z`;
}
function puslespill(){
  const mine=[0,1,2].filter(i=>har('bit'+i)),x0=14,y0=15;
  const a=ark('<svg id="pusle" viewBox="0 0 640 360" role="img" aria-label="Kartet"></svg>'),svg=$('pusle');
  const stk=(n,klasse='')=>{const r=Math.floor(n/3),k=n%3,d=bitform(r,k);return`<g class="${klasse}" data-n="${n}"><clipPath id="kl${n}"><path d="${d}"/></clipPath><image href="${url('kart')}" x="${-k*110}" y="${-r*110}" width="330" height="330" clip-path="url(#kl${n})"/><path d="${d}" stroke="#2B2B44" stroke-width="2.5" stroke-linejoin="round" fill="none"/></g>`};
  svg.innerHTML=`<rect x="${x0-8}" y="${y0-8}" width="346" height="346" rx="10" fill="#A8642F" stroke="#2B2B44" stroke-width="3"/><rect x="${x0}" y="${y0}" width="330" height="330" fill="#8F5226"/>`+[...HELE,...S.lagt.map(i=>i+3)].map(n=>stk(n)).join('')+mine.map(i=>stk(i+3,'los')).join('');
  const sett2=(g,x,y)=>{g.setAttribute('transform',`translate(${x} ${y})`);g._x=x;g._y=y};
  svg.querySelectorAll('g').forEach(g=>{const n=+g.dataset.n;if(!g.classList.contains('los'))sett2(g,x0+n%3*110,y0+Math.floor(n/3)*110)});
  const los=[...svg.querySelectorAll('.los')].reverse();los.forEach((g,i)=>{const hx=los.length>1&&i%2?510:los.length>1?385:450,hy=los.length<3?120:i<2?40:200;g._hjem=[hx,hy];sett2(g,hx,hy);
    let d=null;const pkt=e=>{const p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(svg.getScreenCTM().inverse())};
    g.addEventListener('pointerdown',e=>{if(!g.classList.contains('los'))return;e.preventDefault();const p=pkt(e);d={id:e.pointerId,x:p.x-g._x,y:p.y-g._y};svg.append(g);try{g.setPointerCapture(e.pointerId)}catch(x){}Lyd('trykk')});
    g.addEventListener('pointermove',e=>{if(!d||e.pointerId!==d.id)return;const p=pkt(e);sett2(g,p.x-d.x,p.y-d.y)});
    const slutt=e=>{if(!d||e.pointerId!==d.id)return;d=null;const i=+g.dataset.n-3,mx=x0+i*110,my=y0+110;
      if(Math.hypot(g._x-mx,g._y-my)<42){sett2(g,mx,my);g.classList.remove('los');S.lagt.push(i);mist('bit'+i);Lyd('bit');lagre();if(S.lagt.length===3){Lyd('seier');si('Kartet er ferdig! Hvor mange tønner, kuler og flasker er det i rommet?')}else si('Den passet! Noen biter mangler ennå.')}
      else{if(g._x<330){Lyd('feil');si('Den passer ikke der. Prøv et annet hull.')}sett2(g,...g._hjem)}};
    g.addEventListener('pointerup',slutt);g.addEventListener('pointercancel',slutt)});
  si(S.lagt.length===3?'Hvor mange tønner, kuler og flasker er det i rommet?':mine.length?'Dra biten til riktig plass på kartet.':S.lagt.length?'Det mangler fortsatt noe på kartet.':'Et kart! Men tre biter mangler.');
}
ROMLISTE.push(PIRAT);
