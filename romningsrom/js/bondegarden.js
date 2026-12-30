// Rom: Bondegården.
// Løsning: traktoren står foran låvedøra. Nøkkel: bøtte → korn → høna, fang den → traktornøkkel.
// Diesel: høygaffel → høyballen → kanne. Fôrautomaten → kran → tanken, fyll kanna. Kanne og nøkkel i traktoren, kjør gjennom labyrinten.
// Låsen på døra: 5 sauer, 3 griser, 6 andunger. 5+3, 6-3 og 3+6 blir 8-3-9.
{
const MAT={gulrot:'<path d="M-12 -16H12L0 34Z" fill="#E8803A"/><path d="M0 -16V-36M-6 -16L-14 -32M6 -16L14 -32" fill="none" stroke="#3E9B4F" stroke-width="6"/>',hoy:'<path d="M-24 32L-10 -30M-10 32L-2 -34M4 34L4 -34M16 32L10 -32M28 30L20 -26" fill="none" stroke="#C9941A" stroke-width="7"/><path d="M-22 4H26" stroke="#D8402F" stroke-width="7"/>',eple:'<path d="M0 -14Q-30 -26 -30 4Q-26 34 0 28Q26 34 30 4Q30 -26 0 -14Z" fill="#D8402F"/><path d="M0 -14Q0 -28 8 -34" fill="none" stroke-width="5"/>',korn:'<g fill="#F2C230"><ellipse cx="-14" cy="-10" rx="9" ry="12"/><ellipse cx="12" cy="-14" rx="9" ry="12"/><ellipse cx="0" cy="8" rx="9" ry="12"/><ellipse cx="-20" cy="20" rx="9" ry="12"/><ellipse cx="21" cy="18" rx="9" ry="12"/></g>'};
const MATNAVN={gulrot:'Gulrot',hoy:'Høy',eple:'Eple',korn:'Korn'};
const DYRA={hest:'<path d="M-16 36L-22 -8Q-22 -34 4 -34L10 -42L16 -30Q34 -10 34 6Q24 18 10 6L8 36Z" fill="#A8642F"/><path d="M4 -34Q-26 -30 -24 8" fill="none" stroke="#5E3416" stroke-width="8"/><circle cx="12" cy="-14" r="3" fill="#2B2B44"/>',ku:'<path d="M-24 -14L-40 -20L-28 -4ZM24 -14L40 -20L28 -4Z" fill="#fff"/><path d="M-16 -28Q-26 -38 -18 -44M16 -28Q26 -38 18 -44" fill="none" stroke-width="5"/><path d="M-22 -26H22L18 16H-18Z" fill="#fff"/><path d="M4 -26H22L20 0Q6 -4 4 -26Z" fill="#2B2B44"/><ellipse cy="20" rx="24" ry="14" fill="#F7B7C4"/><circle cx="-10" cy="-8" r="3" fill="#2B2B44"/><circle cx="12" cy="-8" r="3" fill="#fff"/><circle cx="-8" cy="20" r="3" fill="#2B2B44"/><circle cx="8" cy="20" r="3" fill="#2B2B44"/>',gris:'<path d="M-24 -20L-30 -40L-8 -28ZM24 -20L30 -40L8 -28Z" fill="#E88AA6"/><circle r="32" fill="#F7B7C4"/><ellipse cy="8" rx="15" ry="11" fill="#E88AA6"/><circle cx="-5" cy="8" r="2.5" fill="#2B2B44"/><circle cx="5" cy="8" r="2.5" fill="#2B2B44"/><circle cx="-13" cy="-10" r="3" fill="#2B2B44"/><circle cx="13" cy="-10" r="3" fill="#2B2B44"/>',hone:'<path d="M-6 -30Q-8 -42 0 -36Q6 -44 10 -32Z" fill="#D8402F"/><path d="M-32 6Q-24 34 4 32Q30 28 22 -8Q22 -32 2 -32Q-14 -30 -14 -8Q-22 4 -32 6Z" fill="#fff"/><path d="M20 -20L36 -14L20 -8Z" fill="#F2C230"/><circle cx="8" cy="-18" r="3" fill="#2B2B44"/>'};
const forauto=()=>bytteplass({navn:'Fôrautomat',intro:'Høna vil ha korn. Kua vil ha høy. Grisen vil ikke ha gulrot.',forklaring:`<div class="dyrerad">${Object.values(DYRA).map(d=>motiv(d,'-48 -48 96 96')).join('')}</div>`,klasse:'mate',rekke:S.mat,riktig:['gulrot','hoy','eple','korn'],vis:n=>motiv(MAT[n]),navnPaa:n=>MATNAVN[n],feil:'Ikke helt. Trykk på to typer mat for å bytte plass.',ok(){sett('auto');Lyd('surr');finn('kran','Alle fikk mat! Automaten spyttet ut en gul kran.')}});
const jage=()=>fanghona({antall:7,tempo:1150,navn:'Fang høna',intro:'Høna stakk av! Trykk på den når den titter fram.',ok(){sett('hone');mist('korn');finn('traktornokkel','Fanget! I redet hennes lå det en nøkkel.')}});
const kjor=()=>labyrint({W:12,H:7,D:62,fro:1245,navn:'Ut på jordet',intro:'Dra traktoren med fingeren gjennom hekkene, helt ut på jordet.',ok(){sett('traktor');Lyd('tog');si('Brum, brum! Traktoren er ute. Nå kommer du til låvedøra.')}});
const start=n=>function(){sett(n);mist(n);Lyd('bit');if(f('fullkanne')&&f('traktornokkel'))return kjor();si(n==='fullkanne'?'Gluck, gluck! Tanken er full. Nå mangler nøkkelen.':'Nøkkelen passer! Men tanken er tom for diesel.')};
ROMLISTE.push({
  id:'romningsrom-gard',sett:'gard',ver:2,navn:'Bondegården',katt:'Tiko',premie:'m_sau',ferdig:'Du kom deg ut av låven.',
  intro:'Traktoren står midt foran låvedøra! Få den vekk, og finn koden til låsen.',velkommen:'Traktoren sperrer døra. Den trenger nøkkel og diesel!',
  start:()=>({x:240,y:290,v:1.6,sekk:[],valgt:null,f:{},siffer:[0,0,0],mat:['korn','gulrot','hoy','eple']}),
  vegg:[[40,32],[1060,32],[1060,538],[620,538],[620,478],[480,478],[480,538],[40,538]],
  ting:{botte:{navn:'Bøtta',en:'en bøtte'},korn:{navn:'Kornet',en:'en bøtte korn'},traktornokkel:{navn:'Traktornøkkelen',en:'nøkkelen til traktoren'},hoygaffel:{navn:'Høygaffelen',en:'en høygaffel'},kanne:{navn:'Kanna',en:'en tom kanne'},fullkanne:{navn:'Dieselkanna',en:'en full kanne'},kran:{navn:'Krana',en:'en kran'},hestesko:{navn:'Hesteskoen',en:'en hestesko'}},
  objekter:[
    {navn:'Låvedør',x:44,y:285,w:16,h:100,foran:14,flat:1,dx:-4,naar:()=>!f('dor'),bilde:()=>'dor',verb:()=>'Åpne',feil:'Låsen på døra vil ha tre tall.',se(){if(!f('traktor'))return si('Jeg får ikke opp døra. Traktoren står i veien.');sifferlas({navn:'Låvedør',intro:'Tell dyrene, og regn ut. Det første tallet er sauer og griser til sammen.',merker:[['m_sau','+','m_gris'],['m_and','−','m_gris'],['m_gris','+','m_and']].map(l=>`<div class="stykke">${l.map(n=>MAAL.gard[n]||MAAL.felles[n]?`<img src="${url(n)}" alt="">`:n).join('')}</div>`),kode:[8,3,9],feil:'Ikke riktig. Tell dyrene en gang til, og regn på nytt.',ok:vunnet})}},
    {x:44,y:285,r:1,flat:1,dx:-4,bilde:()=>'apning',naar:()=>f('dor')},
    {navn:'Traktor',x:104,y:285,w:56,h:92,naar:()=>!f('traktor'),bilde:()=>'traktor',verb:()=>f('fullkanne')&&f('traktornokkel')?'Kjør':'Se',feil:'Det hjelper ikke traktoren.',se(){if(f('fullkanne')&&f('traktornokkel'))return kjor();si(f('fullkanne')?'Traktoren mangler nøkkelen.':f('traktornokkel')?'Traktoren er tom for diesel.':'Traktoren har verken nøkkel eller diesel.')},bruk:{traktornokkel:start('traktornokkel'),fullkanne:start('fullkanne'),kanne(){Lyd('feil');si('Kanna er tom. Den må fylles først.')}}},
    {navn:'Verktøy',x:140,y:54,w:88,h:34,bilde:()=>f('gaffel')?'verktoyTom':'verktoy',verb:()=>f('gaffel')?'Se':'Ta',se(){if(f('gaffel'))return si('Bare en ljå igjen. Den lar jeg henge.');sett('gaffel');finn('hoygaffel','En høygaffel! Den er fin til å løfte høy med.')}},
    {navn:'Bøtte',x:226,y:62,r:17,naar:()=>!f('botte'),bilde:()=>'botte',verb:()=>'Ta',se(){sett('botte');finn('botte','En tom bøtte. Hva kan den fylles med?')}},
    {navn:'Kornsekk',x:290,y:64,r:23,bilde:()=>'kornsekk',verb:()=>'Se',feil:'Det går ikke å ta korn med den.',se:()=>si(f('korn')?'Det er nok korn igjen til hele vinteren.':'En sekk full av korn. Jeg trenger noe å ha det i.'),bruk:{botte(){sett('korn');mist('botte');Lyd('bit');finn('korn','En bøtte full av korn. Hvem spiser korn?')}}},
    {navn:'Gulrøtter',x:366,y:58,w:58,h:40,bilde:()=>'gulrotkasse',verb:()=>'Se',se:()=>si('Gulrøtter på rad og rekke. Hesten følger med.')},
    {navn:'Ku',x:450,y:76,w:68,h:80,bilde:()=>'ku',verb:()=>'Klapp',feil:'Mø! Kua vil heller ha høy.',se:()=>si('Møøø! Kua tygger og tygger.')},
    {navn:'Hest',x:528,y:76,w:68,h:80,bilde:()=>'hest',verb:()=>'Klapp',feil:'Hesten rister på manen.',se:()=>si('Prrr! Hesten har varm og myk mule.')},
    {navn:'Fôrautomat',x:630,y:58,w:80,h:38,bilde:()=>f('auto')?'automatApen':'automat',verb:()=>f('auto')?'Se':'Fyll',feil:'Automaten lager bare mat.',se(){f('auto')?si('Alle dyrene har fått riktig mat.'):forauto()}},
    {navn:'Hønserede',x:726,y:64,r:25,bilde:()=>f('hone')?'rede':'redeHone',verb:()=>'Se',feil:'Høna hakker etter det. Au!',se:()=>si(f('hone')?'To egg. De får ligge i fred.':'Høna sitter på noe som skinner. Den flytter seg ikke.'),bruk:{korn(){jage()}}},
    {navn:'Dieseltank',x:838,y:62,w:78,h:46,bilde:()=>f('kran')?'tankKran':'tank',verb:()=>'Se',feil:'Det passer ikke på tanken.',se:()=>si(f('kran')?'Tanken har fått kran. Nå kan man tappe.':'En tank full av diesel. Men krana er borte.'),bruk:{kran(){sett('kran');mist('kran');Lyd('bit');si('Krana passer! Nå trengs det en kanne.')},kanne(){if(!f('kran')){Lyd('feil');return si('Det kommer ingenting. Tanken mangler krana.')}mist('kanne');Lyd('plask');finn('fullkanne','Skvulp, skvulp! Kanna er full av diesel.')}}},
    {navn:'Hane',x:922,y:66,r:18,bilde:()=>'hane',verb:()=>'Hils',se:()=>si('Kykkeliky! Hanen tror at det er morgen.')},
    {navn:'Brønn',x:1012,y:82,r:32,bilde:()=>'bronn',verb:()=>'Rop',se:()=>si('Hallo der nede! Hallo der nede, svarer brønnen.')},
    {navn:'Sauer',x:994,y:234,w:122,h:80,bilde:()=>'sauer',verb:()=>'Tell',feil:'Bæ! Sauene vil ikke ha det.',se:()=>si('Bæ, bæ! Hvor mange sauer er det?')},
    {navn:'Andedam',x:1000,y:376,w:102,h:62,bilde:()=>'dam',verb:()=>'Tell',se(){Lyd('plask');si('Kvakk! Hvor mange andunger svømmer her?')}},
    {navn:'Griser',x:976,y:500,w:106,h:58,bilde:()=>'griser',verb:()=>'Tell',feil:'Nøff! Grisene lukter på det og går.',se:()=>si('Nøff, nøff! Hvor mange griser er det?')},
    {navn:'Trillebår',x:852,y:510,w:76,h:38,bilde:()=>'trillebar',verb:()=>'Se',se:()=>si('Trillebåra er full av jord og en meitemark.')},
    {navn:'Høyballe',x:760,y:510,w:70,h:42,bilde:()=>'hoy',verb:()=>'Kjenn',feil:'Dette høyet er fast som stein.',se:()=>si('Høyet kiler i nesen. Atsjo!'),bruk:{hoygaffel(){Lyd('feil');si('Ingenting i denne høyballen. Prøv en annen.')}}},
    {navn:'Høyballe',x:676,y:510,w:70,h:42,bilde:()=>'hoy',verb:()=>'Kjenn',feil:'Det hjelper ikke mot så mye høy.',se:()=>si('En helt vanlig høyballe.'),bruk:{hoygaffel(){Lyd('feil');si('Ingenting i denne høyballen. Prøv en annen.')}}},
    {navn:'Melkespann',x:430,y:510,w:50,h:30,bilde:()=>'spann',verb:()=>'Se',se:()=>si('Fersk melk. Kua er stolt.')},
    {navn:'Høyballe',x:330,y:508,w:70,h:42,bilde:()=>f('hoy')?'hoySpredt':'hoy',verb:()=>f('hoy')?'Se':'Kjenn',feil:'Det hjelper ikke mot så mye høy.',se:()=>si(f('hoy')?'Høy over hele gulvet. Oi!':'Det er noe hardt inni her! Høyet må løftes vekk.'),bruk:{hoygaffel(){sett('hoy');mist('hoygaffel');Lyd('bit');finn('kanne','Hopp! Under høyet lå det en tom kanne.')}}},
    {navn:'Tiko',x:200,y:440,r:20,puster:1,bilde:()=>'tiko',verb:()=>'Klapp',se(){Lyd('purr');si('Tiko passer på musene i låven.')}},
    {navn:'Hestesko',x:640,y:290,r:11,flat:1,naar:()=>!f('hestesko'),bilde:()=>'hestesko',verb:()=>'Ta',se(){sett('hestesko');finn('hestesko','En hestesko. Den gir lykke!')}}
  ],
  hint(){
    if(f('traktor'))return['ut','Døra vil vite hvor mange dyr det er.','Tell sauene, grisene og andungene.','Det er fem sauer, tre griser og seks andunger.','Koden er åtte, tre og ni.'];
    if(har('botte'))return['botte','Bøtta er tom.','Bruk bøtta på kornsekken.'];
    if(har('korn'))return['korn','Hvem spiser korn?','Bruk kornet på høna i redet.'];
    if(har('hoygaffel'))return['gaffel','Noe hardt er gjemt i høyet.','Bruk høygaffelen på høyballen nede til venstre.'];
    if(har('kran'))return['kran','Hva mangler en kran?','Bruk krana på dieseltanken.'];
    if(har('kanne')&&f('kran'))return['kanne','Kanna er tom.','Bruk kanna på dieseltanken.'];
    if(har('traktornokkel')||har('fullkanne'))return['traktor','Traktoren trenger både nøkkel og diesel.','Bruk det du har på traktoren.'];
    if(f('fullkanne')&&f('traktornokkel'))return['kjor','Traktoren er klar.','Gå til traktoren og trykk Kjør.'];
    if(!f('gaffel'))return['verktoy','På veggen henger det verktøy.','Ta høygaffelen oppe til venstre.'];
    if(!f('auto'))return['auto','Dyrene er sultne.','Gå til fôrautomaten øverst.','Hesten får gulrot, kua høy, grisen eple og høna korn.'];
    return['bott','Høna vil ha korn. Hva kan du bære det i?','Ta bøtta oppe til venstre.'];
  }
});
}
