// Rom: Heksekjøkkenet.
// Løsning: vedkurv → ved → gryta. Oppskriften vil ha rødt, blått og gult, og tre runder med sleiva.
// Rødt: kasse → magnet → vasken → skapnøkkel → skap → sopp. Blått: kakeboksens mønster → kjeks → ugla → fjær. Gult: spåkula → riktig gresskar → sitron.
// Drikken → spiren vokser → gullnøkkel → døra.
{
const oppskrift=()=>{ark(`<h1>Voksedrikk</h1><svg class="utsikt" viewBox="0 0 620 300"><rect x="6" y="6" width="608" height="288" rx="14" fill="#FFF9E8" ${BLEKK}/><path d="M310 10V290" ${BLEKK} opacity=".35"/>${[['1','#D8402F'],['2','#2F7FCB'],['3','#F2C230']].map(([n,g],i)=>`<text x="50" y="${78+i*82}" font-size="52" fill="#2B2B44">${n}</text><circle cx="140" cy="${60+i*82}" r="30" fill="${g}" ${BLEKK}/><path d="M184 ${60+i*82}H280M262 ${46+i*82}l18 14l-18 14" fill="none" ${BLEKK}/>`).join('')}<path d="M345 90H575Q580 220 460 224Q340 220 345 90Z" fill="#5A5A78" ${BLEKK}/><ellipse cx="460" cy="92" rx="115" ry="32" fill="#74C266" ${BLEKK}/><path d="M400 58Q460 20 520 58M520 58l-22 -4M520 58l-4 -22" fill="none" ${BLEKK}/><text x="460" y="272" text-anchor="middle" font-size="40" fill="#2B2B44">3 runder</text></svg>`);si('Oppskriften sier: Først noe rødt, så noe blått, så noe gult. Rør tre runder.')};
const rorNaa=()=>ror({intro:'Rør med sleiva. Tre hele runder!',runder:3,farge:'#F2C230',ok(){sett('rort');Lyd('plask');finn('drikk','Puff! Voksedrikken er ferdig. Hva trenger å vokse?')}});
const oppi=(id,nr,tekst)=>()=>{if(!f('ild')){si('Gryta er kald. Den må varmes opp først.');Lyd('feil');return}if(S.oppi!==nr){si('Pøh! Gryta spruter. Det var feil rekkefølge.');Lyd('feil');return}S.oppi++;mist(id);Lyd('plask');if(S.oppi===3)rorNaa();else si(tekst)};
const gresskar=(id,tekst)=>({verb:()=>f(id)?'Se':'Åpne',se(){if(!f(id))Lyd('trykk');sett(id);si(tekst)}});
ROMLISTE.push({
  id:'romningsrom-heks',sett:'heks',navn:'Heksekjøkkenet',katt:'Theo',premie:'gryte3',ferdig:'Du kom deg ut av heksekjøkkenet.',
  intro:'Heksa er ute og flyr. Lag en trylledrikk, og kom deg ut før hun er hjemme!',velkommen:'Døra er låst, og heksa har nøkkelen gjemt. Se deg rundt!',
  start:()=>({x:190,y:300,v:1.6,sekk:[],valgt:null,f:{},oppi:0,monster:[-1,-1,-1]}),
  vegg:[[58,58],[772,58],[800,42],[840,34],[880,32],[960,46],[1020,96],[1056,180],[1070,285],[1056,390],[1020,474],[960,524],[880,538],[840,536],[800,528],[772,512],[58,512]],
  ting:{ved:{navn:'Veden',en:'ved'},magnet:{navn:'Magneten',en:'en magnet'},skapnokkel:{navn:'Skapnøkkelen',en:'en nøkkel'},sopp:{navn:'Soppen',en:'en rød sopp'},kjeks:{navn:'Kjeksen',en:'en kjeks'},fjaer:{navn:'Fjæra',en:'en blå fjær'},sitron:{navn:'Sitronen',en:'en sitron'},drikk:{navn:'Voksedrikken',en:'voksedrikk'},gullnokkel:{navn:'Gullnøkkelen',en:'gullnøkkelen'},frosk:{navn:'Frosken',en:'en frosk'}},
  objekter:[
    {navn:'Edderkoppnett',x:92,y:92,r:26,flat:1,dx:6,dy:6,bilde:()=>'nett',verb:()=>'Se',se:()=>si('En edderkopp har laget nett. Den vinker med tre bein.')},
    {navn:'Dør',x:62,y:285,w:16,h:100,foran:14,flat:1,dx:-6,naar:()=>!f('dor'),bilde:()=>'dor',verb:()=>'Åpne',feil:'Det passer ikke. Låsen er av gull.',se:()=>si('Døra er låst. Låsen er av gull.'),bruk:{gullnokkel(){mist('gullnokkel');vunnet()}}},
    {x:62,y:285,r:1,flat:1,dx:-6,bilde:()=>'apning',naar:()=>f('dor')},
    {navn:'Vask',x:200,y:84,w:82,h:48,bilde:()=>f('vask')?'vaskTom':'vask',verb:()=>'Se',feil:'Det får ikke tak i det som ligger i sluket.',se:()=>si(f('vask')?'Drypp, drypp. Vasken er tom.':'Noe blinker nede i sluket! Fingrene når ikke ned.'),
      bruk:{magnet(){sett('vask');mist('magnet');Lyd('bit');finn('skapnokkel','Klikk! Magneten dro opp en nøkkel fra sluket.')}}},
    {navn:'Kakeboks',x:315,y:82,w:92,h:46,bilde:()=>f('boks')?'kakeboksApen':'kakeboks',verb:()=>f('boks')?'Se':'Åpne',feil:'Kakeboksen har ikke nøkkelhull. Den vil ha riktige tegn.',
      se(){if(f('boks'))return si('Bare smuler igjen.');monster({navn:'Kakeboks',intro:'Hva kommer til slutt i hver rad?',rader:[{vis:['stjerne','maane','stjerne','maane'],svar:'stjerne'},{vis:['hjerte','hjerte','sopp','hjerte','hjerte'],svar:'sopp'},{vis:['maane','sopp','stjerne','maane','sopp'],svar:'stjerne'}],feil:'Ikke helt. Se hvordan tegnene gjentar seg.',ok(){sett('boks');Lyd('apne');finn('kjeks','Lokket spratt av! En kjeks med sjokolade. Hvem er sulten?')}})}},
    {navn:'Flaskehylle',x:452,y:76,w:136,h:32,bilde:()=>'flaskehylle',verb:()=>'Se',se:()=>si('Froskespytt, månestøv og blåbærsaft. Best å la dem stå.')},
    {navn:'Skap',x:582,y:82,w:84,h:44,dy:3,bilde:()=>f('skap')?'skapApent':'skap',verb:()=>f('skap')?'Se':'Åpne',feil:'Det passer ikke i låsen på skapet.',se:()=>si(f('skap')?'Tørkede urter og en veldig gammel ost.':'Skapet er låst. Det har et lite nøkkelhull.'),
      bruk:{skapnokkel(){sett('skap');mist('skapnokkel');Lyd('apne');finn('sopp','Skapet gikk opp. Der lå det en rød sopp!')}}},
    {navn:'Ugle',x:684,y:82,w:58,h:40,bilde:()=>'ugle',verb:()=>'Snakk',feil:'Hoho! Nei takk. Det kan jeg ikke spise.',se(){Lyd('hoho');si(f('ugle')?'Hoho! Takk for maten. Lykke til!':'Hoho! Jeg bytter gjerne en fjær mot noe godt å spise.')},
      bruk:{kjeks(){sett('ugle');mist('kjeks');Lyd('hoho');finn('fjaer','Hoho, nam! Her får du en blå fjær.')}}},
    {navn:'Lys',x:752,y:84,r:17,bilde:()=>'lys',verb:()=>'Blås',se:()=>si('Fuuu! Lysene tente seg selv igjen.')},
    {navn:'Morter',x:930,y:72,r:17,bilde:()=>'morter',verb:()=>'Lukt',se:()=>si('Knuste urter. Det lukter mynte og sokker.')},
    {navn:'Heksehatt',x:1022,y:195,r:22,bilde:()=>'heksehatt',verb:()=>'Prøv',se:()=>si('Hatten kiler! Det bor visst en mus i den.')},
    {navn:'Oppskriftsbok',x:700,y:270,w:88,h:68,bilde:()=>'bokbord',verb:()=>'Les',feil:'Boka vil bare leses.',se(){sett('lest');oppskrift()}},
    {navn:'Gryte',x:905,y:285,r:45,bilde:()=>f('ild')?'gryte'+S.oppi:'gryteKald',verb:()=>S.oppi===3&&!f('rort')?'Rør':'Se',feil:'Nei, det skal ikke i gryta.',
      se(){if(S.oppi===3&&!f('rort'))return rorNaa();si(f('rort')?'Det er bare litt gult skum igjen.':!f('ild')?'Gryta er iskald. Bålet trenger ved.':S.oppi===0?'Det bobler grønt. Hva skal oppi først?':S.oppi===1?'Det bobler rødt. Hva skal oppi nå?':'Det bobler lilla. Bare én ting igjen!')},
      bruk:{ved(){sett('ild');mist('ved');Lyd('apne');si('Fyr! Bålet brenner, og gryta bobler grønt.')},sopp:oppi('sopp',0,'Plopp! Gryta ble rød.'),fjaer:oppi('fjaer',1,'Svisj! Fjæra smeltet, og gryta ble lilla.'),sitron:oppi('sitron',2,'')}},
    {navn:'Vedkurv',x:835,y:480,r:25,bilde:()=>'vedkurv',verb:()=>'Ta',se(){if(har('ved')||f('ild'))return si('Du trenger ikke mer ved.');finn('ved','Tørr ved. Den brenner godt.')}},
    {navn:'Gresskar',x:985,y:420,r:18,bilde:()=>'gresskarLite',...gresskar('g1','Pip! Det bor en mus i det minste gresskaret.')},
    {navn:'Gresskar',x:330,y:480,w:50,h:42,bilde:()=>'gresskar',...gresskar('g2','Dette gresskaret er helt tomt.')},
    {navn:'Gresskar',x:640,y:476,w:50,h:42,dx:0,bilde:()=>f('g3')?'gresskarApent':'gresskar',verb:()=>f('g3')?'Se':'Åpne',se(){if(f('g3'))return si('Bare kjerner igjen.');sett('g3');finn('sitron','Inni gresskaret lå det en gul sitron! Så rart.')}},
    {navn:'Theo',x:255,y:478,r:20,puster:1,bilde:()=>'theo',verb:()=>'Klapp',se(){Lyd('purr');si('Theo maler. Trykk på Theo øverst hvis du vil ha hjelp.')}},
    {navn:'Kasse',x:530,y:480,w:60,h:48,bilde:()=>f('kasse')?'kasseApen':'kasse',verb:()=>f('kasse')?'Se':'Åpne',se(){if(f('kasse'))return si('En stein og en mynt av sjokolade. Den er for gammel.');sett('kasse');finn('magnet','Tauet løsnet! En magnet. Den liker ting av jern.')}},
    {navn:'Krukke',x:160,y:482,r:20,bilde:()=>f('blomst')?(f('gull')?'blomstTom':'blomst'):'spire',verb:()=>f('blomst')&&!f('gull')?'Ta':'Se',feil:'Spiren rister på bladene. Den vil ha noe annet.',
      se(){if(!f('blomst'))return si('En bitte liten spire. Den vil så gjerne vokse.');if(f('gull'))return si('Så fin blomst! Den lukter jordbær.');sett('gull');finn('gullnokkel','Gullnøkkelen lå midt i blomsten!')},bruk:{drikk(){sett('blomst');mist('drikk');Lyd('seier');si('Svisj! Spiren ble en kjempeblomst. Noe skinner i midten!')}}},
    {navn:'Kost',x:78,y:420,w:16,h:100,bilde:()=>'kost',verb:()=>'Prøv',se:()=>si('Kosten rykker litt. Den vil visst ut og fly!')},
    {navn:'Tønne',x:82,y:180,r:20,bilde:()=>'tonne',verb:()=>'Se',se:()=>si('Tønna er full av slim. Blubb!')},
    {navn:'Spåkule',x:420,y:285,r:30,bilde:()=>'kule',verb:()=>'Spør',feil:'Kula blir helt tåkete. Den vil bare ha spørsmål.',se:()=>si('Kula sier: Se i et gresskar! Ikke det minste, og ikke det ved siden av Theo.')},
    {x:420,y:352,r:15,bilde:()=>'krakk'},
    {navn:'Frosk',x:770,y:400,r:12,flat:1,naar:()=>!f('frosk'),bilde:()=>'frosk',verb:()=>'Ta',se(){sett('frosk');finn('frosk','Kvekk! Frosken ville gjerne være med.')}}
  ],
  hint(){
    if(har('gullnokkel'))return['ut','Du har gullnøkkelen!','Bruk gullnøkkelen på døra.'];
    if(f('blomst')&&!f('gull'))return['ta','Noe skinner i blomsten.','Gå til blomsten og ta nøkkelen.'];
    if(har('drikk'))return['drikk','Hvem i rommet er liten og vil vokse?','Bruk voksedrikken på den lille spiren i krukka.'];
    if(har('ved'))return['ved','Noe i rommet er kaldt.','Bruk veden på gryta.'];
    if(S.oppi===3)return['ror','Oppskriften er nesten ferdig.','Gå til gryta og rør tre runder.'];
    if(har('magnet'))return['magnet','Magneten liker jern. Hvor har noe falt ned?','Bruk magneten på vasken.'];
    if(har('skapnokkel'))return['skap','Nøkkelen kom fra vasken. Hva er låst?','Bruk nøkkelen på det lilla skapet.'];
    if(har('kjeks'))return['kjeks','Hvem i rommet er sulten?','Gi kjeksen til ugla.'];
    if(!f('ild'))return['kald','Gryta er kald. Hva kan brenne?','Ta ved i vedkurven, nede til høyre.'];
    if(!f('lest'))return['bok','Heksa har skrevet ned hvordan hun gjør det.','Les i oppskriftsboka midt i rommet.'];
    if(S.oppi===0&&har('sopp')||S.oppi===1&&har('fjaer')||S.oppi===2&&har('sitron'))return['oppi'+S.oppi,'Husk rekkefølgen i oppskriften: rødt, blått, gult.',...(S.oppi===0?['Bruk den røde soppen på gryta.']:S.oppi===1?['Bruk den blå fjæra på gryta.']:['Bruk den gule sitronen på gryta.'])];
    if(!f('kasse'))return['kasse','Har du åpnet alt som er bundet igjen?','Åpne kassen med tau rundt.'];
    if(!f('boks'))return['boks','Noen har låst inn kjeksen.','Se på radene på kakeboksen. Hva kommer etter det siste tegnet?','Svaret er stjerne, sopp og stjerne.'];
    return['kule','Spåkula vet hvor det gule er.','Åpne det store gresskaret som ikke står ved Theo.'];
  }
});
}
