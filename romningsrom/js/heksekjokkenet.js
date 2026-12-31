// Rom: Heksekjøkkenet.
// Løsning: kasse → ved → gryta. Oppskriften vil ha gult, blått og rødt, og fire runder med sleiva.
// Gult: kakeboks, bildesudoku → kjeks → musa i det lille gresskaret → skapnøkkel → skap → sitron. Blått: ugla, finn par → fjær. Rødt: kost → tønna med slim → sopp.
// Froskedrikken → frosken → gullnøkkel → døra.
{
const oppskrift=()=>{ark(`<h1>Froskedrikk</h1><svg class="utsikt" viewBox="0 0 620 300"><rect x="6" y="6" width="608" height="288" rx="14" fill="#FFF9E8" ${BLEKK}/><path d="M310 10V290" ${BLEKK} opacity=".35"/>${[['1','#F2C230'],['2','#2F7FCB'],['3','#D8402F']].map(([n,g],i)=>`<text x="50" y="${78+i*82}" font-size="52" fill="#2B2B44">${n}</text><circle cx="140" cy="${60+i*82}" r="30" fill="${g}" ${BLEKK}/><path d="M184 ${60+i*82}H280M262 ${46+i*82}l18 14l-18 14" fill="none" ${BLEKK}/>`).join('')}<path d="M345 90H575Q580 220 460 224Q340 220 345 90Z" fill="#5A5A78" ${BLEKK}/><ellipse cx="460" cy="92" rx="115" ry="32" fill="#8A5FC0" ${BLEKK}/><path d="M400 58Q460 20 520 58M520 58l-22 -4M520 58l-4 -22" fill="none" ${BLEKK}/><text x="460" y="272" text-anchor="middle" font-size="40" fill="#2B2B44">4 runder</text></svg>`);si('Oppskriften sier: Først noe gult, så noe blått, så noe rødt. Rør fire runder.')};
const rorNaa=()=>ror({intro:'Rør med sleiva. Fire hele runder!',runder:4,farge:'#D8402F',ok(){sett('rort');Lyd('plask');finn('froskedrikk','Puff! Froskedrikken er ferdig. Hvem er den til?')}});
const oppi=(id,nr,tekst)=>()=>{if(!f('ild')){si('Gryta er kald. Den må varmes opp først.');Lyd('feil');return}if(S.oppi!==nr){si('Pøh! Gryta spruter. Det var feil rekkefølge.');Lyd('feil');return}S.oppi++;mist(id);Lyd('plask');if(S.oppi===3)rorNaa();else si(tekst)};
const gresskar=(id,tekst)=>({verb:()=>f(id)?'Se':'Åpne',se(){if(!f(id))Lyd('trykk');sett(id);si(tekst)}});
ROMLISTE.push({
  id:'romningsrom-heks',sett:'heks',ver:2,navn:'Heksekjøkkenet',katt:'Theo',premie:'gryte3',ferdig:'Du kom deg ut av heksekjøkkenet.',
  intro:'Frosken har svelget nøkkelen! Lag froskedrikk, og kom deg ut før heksa er hjemme.',velkommen:'Døra er låst, og frosken ser rar ut i magen. Se deg rundt!',
  start:()=>({x:190,y:300,v:1.6,sekk:[],valgt:null,f:{},oppi:0}),
  vegg:[[58,58],[772,58],[800,42],[840,34],[880,32],[960,46],[1020,96],[1056,180],[1070,285],[1056,390],[1020,474],[960,524],[880,538],[840,536],[800,528],[772,512],[58,512]],
  ting:{ved:{navn:'Veden',en:'ved'},kjeks:{navn:'Kjeksen',en:'en kjeks'},skapnokkel:{navn:'Skapnøkkelen',en:'en nøkkel'},sitron:{navn:'Sitronen',en:'en sitron'},fjaer:{navn:'Fjæra',en:'en blå fjær'},kost:{navn:'Kosten',en:'en kost'},sopp:{navn:'Soppen',en:'en rød sopp'},froskedrikk:{navn:'Froskedrikken',en:'froskedrikk'},gullnokkel:{navn:'Gullnøkkelen',en:'gullnøkkelen'}},
  objekter:[
    {navn:'Edderkoppnett',x:92,y:92,r:26,flat:1,dx:6,dy:6,bilde:()=>'nett',verb:()=>'Se',se:()=>si('En edderkopp har laget nett. Den vinker med tre bein.')},
    {navn:'Dør',x:62,y:285,w:16,h:100,foran:14,flat:1,dx:-6,naar:()=>!f('dor'),bilde:()=>'dor',verb:()=>'Åpne',feil:'Det passer ikke. Låsen er av gull.',se:()=>si('Døra er låst. Låsen er av gull.'),bruk:{gullnokkel(){mist('gullnokkel');vunnet()}}},
    {x:62,y:285,r:1,flat:1,dx:-6,bilde:()=>'apning',naar:()=>f('dor')},
    {navn:'Vask',x:200,y:84,w:82,h:48,bilde:()=>'vaskTom',verb:()=>'Se',se(){Lyd('plask');si('Drypp, drypp. Heksa har ikke vasket opp siden i fjor.')}},
    {navn:'Kakeboks',x:315,y:82,w:92,h:46,bilde:()=>f('boks')?'kakeboksApen':'kakeboks',verb:()=>f('boks')?'Se':'Åpne',feil:'Kakeboksen har ikke nøkkelhull. Den vil ha riktige tegn.',se(){if(f('boks'))return si('Bare smuler igjen.');sudoku({navn:'Kakeboks',intro:'Hver rad, hver kolonne og hver firkant skal ha ett av hvert tegn.',n:4,bw:2,bh:2,bilder:['stjerne','maane','hjerte','sopp'].map(tegnSvg),fasit:[0,1,2,3,2,3,0,1,3,2,1,0,1,0,3,2],gitt:[0,2,3,4,5,7,9,10,12,15],felt:'boks',feil:'Nesten! To like tegn kan ikke stå slik. Se på de røde rutene.',ok(){sett('boks');Lyd('apne');finn('kjeks','Lokket spratt av! En kjeks med sjokolade. Hvem er sulten?')}})}},
    {navn:'Flaskehylle',x:452,y:76,w:136,h:32,bilde:()=>'flaskehylle',verb:()=>'Se',se:()=>si('Froskespytt, månestøv og blåbærsaft. Best å la dem stå.')},
    {navn:'Skap',x:582,y:82,w:84,h:44,dy:3,bilde:()=>f('skap')?'skapApent':'skap',verb:()=>f('skap')?'Se':'Åpne',feil:'Det passer ikke i låsen på skapet.',se:()=>si(f('skap')?'Tørkede urter og en veldig gammel ost.':'Skapet er låst. Det har et lite nøkkelhull.'),bruk:{skapnokkel(){sett('skap');mist('skapnokkel');Lyd('apne');finn('sitron','Skapet gikk opp. Der lå det en gul sitron!')}}},
    {navn:'Ugle',x:684,y:82,w:58,h:40,bilde:()=>'ugle',verb:()=>f('ugle')?'Snakk':'Lek',feil:'Hoho! Nei takk. Jeg vil heller leke.',se(){Lyd('hoho');if(f('ugle'))return si('Hoho! Det var gøy. Lykke til!');par({navn:'Uglas kort',intro:'Hoho! Finn to og to like, så får du noe av meg.',bra:'Hoho! Et par. Finn resten også.',ok(){sett('ugle');Lyd('hoho');finn('fjaer','Hoho, så flink! Her får du en blå fjær.')}})}},
    {navn:'Lys',x:752,y:84,r:17,bilde:()=>'lys',verb:()=>'Blås',se:()=>si('Fuuu! Lysene tente seg selv igjen.')},
    {navn:'Morter',x:930,y:72,r:17,bilde:()=>'morter',verb:()=>'Lukt',se:()=>si('Knuste urter. Det lukter mynte og sokker.')},
    {navn:'Heksehatt',x:1022,y:195,r:22,bilde:()=>'heksehatt',verb:()=>'Prøv',se:()=>si('Hatten kiler! Det bor visst en mus i den.')},
    {navn:'Oppskriftsbok',x:700,y:270,w:88,h:68,bilde:()=>'bokbord',verb:()=>'Les',feil:'Boka vil bare leses.',se(){sett('lest');oppskrift()}},
    {navn:'Gryte',x:905,y:285,r:45,bilde:()=>f('ild')?'gryte'+[2,3,0,1][S.oppi]:'gryteKald',verb:()=>S.oppi===3&&!f('rort')?'Rør':'Se',feil:'Nei, det skal ikke i gryta.',
      se(){if(S.oppi===3&&!f('rort'))return rorNaa();si(f('rort')?'Det er bare litt rødt skum igjen.':!f('ild')?'Gryta er iskald. Bålet trenger ved.':S.oppi===0?'Det bobler lilla. Hva skal oppi først?':S.oppi===1?'Det bobler gult. Hva skal oppi nå?':'Det bobler grønt. Bare én ting igjen!')},
      bruk:{ved(){sett('ild');mist('ved');Lyd('apne');si('Fyr! Bålet brenner, og gryta bobler lilla.')},sitron:oppi('sitron',0,'Plopp! Gryta ble gul.'),fjaer:oppi('fjaer',1,'Svisj! Gult og blått ble grønt.'),sopp:oppi('sopp',2,'')}},
    {navn:'Vedkurv',x:835,y:480,r:25,bilde:()=>'vedkurv',verb:()=>'Se',se:()=>si('Denne veden er våt. Den brenner ikke.')},
    {navn:'Gresskar',x:985,y:420,r:18,bilde:()=>'gresskarLite',verb:()=>'Bank på',feil:'Pip! Musa vil heller ha noe søtt.',se:()=>si(f('mus')?'Pip! Musa gumler på kjeksen.':'Pip! En mus titter ut. Den holder en nøkkel og er sulten.'),bruk:{kjeks(){sett('mus');mist('kjeks');Lyd('funn');finn('skapnokkel','Pip, pip! Musa byttet nøkkelen mot kjeksen.')}}},
    {navn:'Gresskar',x:330,y:480,w:50,h:42,bilde:()=>'gresskar',...gresskar('g2','Dette gresskaret er helt tomt.')},
    {navn:'Gresskar',x:640,y:476,w:50,h:42,dx:0,bilde:()=>f('g3')?'gresskarApent':'gresskar',...gresskar('g3','Bare kjerner. De kiler mellom fingrene.')},
    {navn:'Theo',x:255,y:478,r:20,puster:1,bilde:()=>'theo',verb:()=>'Klapp',se(){Lyd('purr');si('Theo maler. Trykk på Theo øverst hvis du vil ha hjelp.')}},
    {navn:'Kasse',x:530,y:480,w:60,h:48,bilde:()=>f('kasse')?'kasseApen':'kasse',verb:()=>f('kasse')?'Se':'Åpne',se(){if(f('kasse'))return si('En stein og en mynt av sjokolade. Den er for gammel.');sett('kasse');finn('ved','Tauet løsnet! I kassen lå det tørr ved.')}},
    {navn:'Krukke',x:160,y:482,r:20,bilde:()=>'spire',verb:()=>'Se',feil:'Spiren rister på bladene.',se:()=>si('En bitte liten spire. Den hvisker noe om frosken.')},
    gjemt('Kost',78,420,[16,100],'kost',null,'kost','Ta','kost','En lang kost! Den kan nå langt ned.',''),
    {navn:'Tønne',x:82,y:180,r:20,bilde:()=>'tonne',verb:()=>'Se',feil:'Det er for kort. Det når ikke ned i slimet.',se:()=>si(f('sopp')?'Bare grønt slim igjen. Blubb!':'Noe rødt flyter langt nede i slimet! Armen er for kort.'),bruk:{kost(){sett('sopp');mist('kost');Lyd('plask');finn('sopp','Blubb! Kosten fisket opp en rød sopp.')}}},
    {navn:'Spåkule',x:420,y:285,r:30,bilde:()=>'kule',verb:()=>'Spør',feil:'Kula blir helt tåkete. Den vil bare ha spørsmål.',se:()=>si('Kula sier: Det røde ligger i slimet. Det blå sitter på en fugl.')},
    {x:420,y:352,r:15,bilde:()=>'krakk'},
    {navn:'Frosk',x:770,y:400,r:12,bilde:()=>'frosk',verb:()=>'Snakk',feil:'Kvekk! Frosken vil bare ha noe å drikke.',se:()=>si(f('frosk')?'Kvekk! Nå er magen god igjen.':'Kvekk, klirr! Frosken har svelget noe hardt.'),bruk:{froskedrikk(){sett('frosk');mist('froskedrikk');Lyd('hoho');finn('gullnokkel','Hikk, hikk, klirr! Frosken hikket opp gullnøkkelen!')}}}
  ],
  hint(){
    if(har('gullnokkel'))return['ut','Du har gullnøkkelen!','Bruk gullnøkkelen på døra.'];
    if(har('froskedrikk'))return['drikk','Hvem i rommet har vondt i magen?','Gi froskedrikken til frosken på gulvet.'];
    if(har('ved'))return['ved','Noe i rommet er kaldt.','Bruk veden på gryta.'];
    if(S.oppi===3)return['ror','Oppskriften er nesten ferdig.','Gå til gryta og rør fire runder.'];
    if(har('kjeks'))return['kjeks','Noen er sulten i et gresskar.','Gi kjeksen til musa i det lille gresskaret til høyre.'];
    if(har('skapnokkel'))return['skap','Hva i rommet er låst?','Bruk nøkkelen på det lilla skapet.'];
    if(har('kost'))return['kost','Kosten er lang. Hva er langt nede?','Bruk kosten på tønna med slim.'];
    if(!f('ild'))return['kald','Gryta er kald. Hva kan brenne?','Åpne kassen med tau rundt, nederst i rommet.'];
    if(!f('lest'))return['bok','Heksa har skrevet ned hvordan hun gjør det.','Les i oppskriftsboka midt i rommet.'];
    if(S.oppi===0&&har('sitron')||S.oppi===1&&har('fjaer')||S.oppi===2&&har('sopp'))return['oppi'+S.oppi,'Husk rekkefølgen i oppskriften: gult, blått, rødt.',...(S.oppi===0?['Bruk den gule sitronen på gryta.']:S.oppi===1?['Bruk den blå fjæra på gryta.']:['Bruk den røde soppen på gryta.'])];
    if(!f('boks'))return['boks','Kakeboksen vil ha tegnene på riktig plass.','Begynn på en rad der bare ett tegn mangler.'];
    if(!f('ugle'))return['ugle','Hvem har blå fjær?','Lek med ugla øverst. Husk hvor bildene er.'];
    return['kost2','Det røde ligger langt nede i slimet.','Ta kosten til venstre, og bruk den på tønna.'];
  }
});
}
