// Rom: Biblioteket.
// Løsning: bokbordet, sett bøkene i rekkefølge: grønn, gul, rød, lilla, blå → briller → den gamle boka: gåta → skrinet: MÅNE → hjul → stigen → den høye hylla → biblioteksbok → skranken → lånekort → kartskapet → blankt papir.
// Bokvogna → lyspære → leselampa. Papiret på leselampa viser koden 7 2 5 → safen bak ugla → nøkkel → døra.
{
const FB={g:['Grønn','#3E9B4F'],y:['Gul','#F2C230'],r:['Rød','#D8402F'],l:['Lilla','#8A5FC0'],b:['Blå','#2F7FCB']};
const boka=k=>`<svg viewBox="-30 -66 60 132"><g ${BLEKK}><rect x="-24" y="-60" width="48" height="120" rx="6" fill="${FB[k][1]}"/><path d="M-24 -38H24M-24 38H24" stroke="#fff" stroke-width="5"/><rect x="-12" y="-20" width="24" height="34" rx="3" fill="#FFF9E8"/></g></svg>`;
const bokbordet=()=>bytteplass({navn:'Bøker på rad',intro:'Bøkene skal stå i riktig rekkefølge. Les reglene, og bytt plass på dem.',forklaring:regel(['Den røde boka står i midten.','Den gule står mellom den grønne og den røde.','Den blå står helt til høyre.']),klasse:'boker',rekke:S.boker,riktig:['g','y','r','l','b'],vis:boka,navnPaa:k=>FB[k][0]+' bok',feil:'Ikke helt. Se på reglene en gang til.',ok(){sett('boker');Lyd('apne');finn('briller','Klikk! En skuff gikk opp, og der lå det lesebriller.')}});
const gaata=()=>plakat('Den gamle boka','Les gåta. Svaret er et ord med fire bokstaver.','<p class="gaate">Jeg lyser om natta,<br>men er ikke en lampe.<br>Noen ganger er jeg rund,<br>andre ganger smal som en båt.<br>Hva er jeg?</p>');
const hemmelig=()=>plakat('Usynlig skrift','I lyset kommer det fram regnestykker! Svarene er koden.',`<div class="regnebilder"><div>3 + 4 = ?</div><div>10 − 8 = ?</div><div>2 + 2 + 1 = ?</div></div>`);
ROMLISTE.push({
  id:'romningsrom-bibliotek',sett:'bibliotek',navn:'Biblioteket',katt:'Theo',premie:'i_bok',ferdig:'Du løste gåtene i de gamle bøkene og kom deg ut.',
  intro:'Hysj! I det gamle biblioteket er det gåter i bøkene. Finn nøkkelen!',velkommen:'Hysj! Her må vi hviske. Nøkkelen er gjemt bak mange gåter.',
  start:()=>({x:170,y:285,v:1.6,sekk:[],valgt:null,f:{},siffer:[0,0,0],boker:['b','l','g','r','y']}),
  vegg:[[40,100],[108,32],[992,32],[1060,100],[1060,470],[992,538],[108,538],[40,470]],
  ting:{briller:{navn:'Lesebrillene',en:'et par lesebriller'},hjul:{navn:'Hjulet',en:'et lite hjul'},bok:{navn:'Den blå boka',en:'ei bok som er lånt for lenge'},lanekort:{navn:'Lånekortet',en:'et lånekort'},paere:{navn:'Lyspæra',en:'ei lyspære'},papir:{navn:'Papiret',en:'et blankt papir'},dornokkel:{navn:'Dørnøkkelen',en:'nøkkelen til døra'}},
  objekter:[
    ...dora({feil:'Den passer ikke i døra.',se:()=>si('Døra er låst. Bare den som er god til å lese, kommer ut.'),bruk:{dornokkel(){mist('dornokkel');vunnet()}}}),
    pynt('Bokhylle',204,58,[150,40],'hylleA','Les','Alle bøkene her handler om katter.'),
    {navn:'Kartskap',x:346,y:62,w:94,h:48,bilde:()=>f('kart')?'kartskapApent':'kartskap',verb:()=>f('kart')?'Se':'Åpne',feil:'Skapet vil ha et lånekort.',se:()=>si(f('kart')?'Resten av skuffene er fulle av støv.':'Skuffene er låst. Det er en smal sprekk til et kort.'),bruk:{lanekort(){mist('lanekort');sett('kart');Lyd('apne');finn('papir','En skuff gled opp. Der lå det bare et blankt papir. Rart!')}}},
    pynt('Vindu',454,48,[80,24],'vindu','Se ut','Det er blitt kveld, og månen er oppe.'),
    pynt('Peis',570,60,[112,46],'peis','Varm deg','Varmt og godt. Men ikke legg bøker på peisen!'),
    {navn:'Høy hylle',x:718,y:58,w:150,h:40,bilde:()=>f('hoy')?'hylleTom':'hylleHoy',verb:()=>f('stige')&&!f('hoy')?'Klatre':'Se',se(){if(f('hoy'))return si('Jeg har tatt den blå boka herfra.');if(!f('stige'))return si('Helt øverst står det ei blå bok med stjerne. Jeg når ikke opp.');sett('hoy');finn('bok','Opp, opp, opp! Boka skulle vært levert for hundre år siden.')}},
    {navn:'Stige',x:832,y:84,w:36,h:76,bilde:()=>f('stige')?'stige':'stigeKnekt',verb:()=>'Se',feil:'Det hjelper ikke stigen.',se:()=>si(f('stige')?'Stigen triller fint nå. Den når opp til den høye hylla.':'Stigen mangler et hjul, så den står ikke støtt.'),bruk:{hjul(){mist('hjul');sett('stige');Lyd('bit');si('Hjulet passer! Nå kan jeg klatre til den høye hylla.')}}},
    pynt('Veggur',932,66,[50,48],'ur','Hør','Tikk, takk. Hysj, klokke!'),
    {navn:'Safe',x:1026,y:176,w:52,h:62,v:90,bilde:()=>f('safe')?'safeApen':'safe',verb:()=>f('safe')?'Se':'Åpne',feil:'Safen har tall, ikke nøkkelhull.',se(){if(f('safe'))return si('Safen er tom.');sifferlas({navn:'Safe',intro:'En safe med tre tall. Koden er sikkert skrevet ned et sted.',kode:[7,2,5],feil:'Nei. Hva er svarene på regnestykkene?',ok(){sett('safe');Lyd('apne');finn('dornokkel','Safen er åpen, og der lå nøkkelen!')}})}},
    pynt('Ugle',1026,262,20,'ugle','Prat','Uhu! sier ugla. Hun kan alle bøkene utenat.'),
    pynt('Globus',1022,344,26,'globus','Snurr','Rundt og rundt. Hvor vil du reise?'),
    pynt('Bokhylle',920,512,[120,40],'hylleD','Les','Eventyr, eventyr og enda flere eventyr.'),
    pynt('Lenestol',800,496,30,'lenestol','Sitt','Den beste stolen i verden for å lese.'),
    {navn:'Leselampe',x:718,y:506,r:24,bilde:()=>f('lampe')?'leselampeLys':'leselampe',verb:()=>f('kode')?'Les':'Se',feil:'Det skal ikke i lampa.',se(){if(f('kode'))return hemmelig();si(f('lampe')?'Lampa lyser sterkt. Rett gjennom et papir!':'Lampa mangler ei pære.')},bruk:{paere(){mist('paere');sett('lampe');Lyd('bit');si('Lampa lyser! Så sterkt at det går tvers gjennom papir.')},papir(){if(!f('lampe')){Lyd('feil');return si('Lampa er mørk. Jeg ser ikke noe på papiret.')}mist('papir');sett('kode');Lyd('funn');hemmelig()}}},
    pynt('Bokhylle',560,512,[150,40],'hylleC','Les','Kokebøker. Nå ble jeg sulten.'),
    gjemt('Bokvogn',424,508,[78,40],'vogn','vognMindre','vogn','Let','paere','Mellom to bøker lå det ei lyspære!','Bare bøker som skal på plass.'),
    pynt('Bokhylle',290,512,[120,40],'hylleB','Les','Denne hylla har bare bøker om roboter.'),
    pynt('Plante',180,506,20,'plante','Se','En plante som er bokorm.'),
    {navn:'Gammel bok',x:560,y:200,w:104,h:54,bilde:()=>'pult',verb:()=>'Les',feil:'Det hjelper ikke på bokstavene.',se(){if(f('gaate'))return gaata();si('Bokstavene er så små at jeg ikke kan lese dem.')},bruk:{briller(){mist('briller');sett('gaate');gaata()}}},
    {navn:'Bokbord',x:370,y:290,w:110,h:46,dy:0,bilde:()=>f('boker')?'bokbordApent':'bokbord',verb:()=>f('boker')?'Se':'Rydd',se(){f('boker')?si('Bøkene står akkurat riktig.'):bokbordet()}},
    {navn:'Skrin',x:560,y:372,w:48,h:42,bilde:()=>f('skrin')?'skrinApent':'skrin',verb:()=>f('skrin')?'Se':'Åpne',feil:'Skrinet åpnes med et ord.',se(){if(f('skrin'))return si('Skrinet er tomt.');ordlas({navn:'Ordlås',intro:'Låsen vil ha et ord med fire bokstaver.',hjul:['SKMB','OÅAI','LNRT','AETU'],ord:'MÅNE',feil:'Nei, det er ikke svaret på gåta.',ok(){sett('skrin');Lyd('apne');finn('hjul','Månen er riktig! I skrinet lå det et lite hjul.')}})}},
    {navn:'Skranke',x:780,y:290,w:144,h:52,bilde:()=>'skranke',verb:()=>'Se',feil:'Det kan man ikke levere her.',se:()=>si(f('levert')?'Takk for at du leverte, står det på lappen.':'Her leverer man bøker. Da får man et lånekort.'),bruk:{bok(){mist('bok');sett('levert');Lyd('kasse');finn('lanekort','Boka er levert! Ut av skranken kom et lånekort.')}}},
    pynt('Sjakkbrett',900,400,24,'sjakk','Flytt','Hesten hopper. Sjakk!'),
    katten('Theo',150,410,'Theo har sovnet på ei bok om hunder.')
  ],
  hint(){
    if(har('dornokkel'))return['ut','Nøkkelen er vår!','Bruk nøkkelen på døra.'];
    if(f('kode'))return['safe','Svarene på regnestykkene er en kode.','Åpne safen til høyre.','Koden er sju, to og fem.'];
    if(har('papir')){if(f('lampe'))return['papir','Kanskje papiret ikke er helt blankt?','Bruk papiret på leselampa nederst.'];return f('vogn')?['paere','Lampa mangler noe.','Bruk lyspæra på leselampa nederst.']:['vogn','Vi trenger sterkt lys.','Let etter ei pære i bokvogna nederst.']}
    if(har('lanekort'))return['kort','Et kort passer i en sprekk.','Bruk lånekortet på kartskapet øverst.'];
    if(har('bok'))return['lever','Boka er lånt for lenge.','Lever boka i skranken til høyre.'];
    if(f('stige'))return['klatre','Nå kan vi nå høyt opp.','Gå til den høye hylla øverst.'];
    if(har('hjul'))return['stige','Noe mangler et hjul.','Bruk hjulet på stigen øverst.'];
    if(f('gaate'))return['ord','Hva lyser på himmelen om natta?','Skriv svaret på skrinet midt i rommet.','Svaret er måne.'];
    if(har('briller'))return['les','Med briller ser man små bokstaver.','Bruk brillene på den gamle boka.'];
    return['boker','Bøkene på bordet er i uorden.','Begynn med den røde i midten og den blå til høyre.','Grønn, gul, rød, lilla, blå.'];
  }
});
}
