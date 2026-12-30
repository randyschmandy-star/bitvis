// Rom: Bankhvelvet.
// Løsning: vakten sover → adgangskort → alarmen, knekk fargekoden → laserne slukker. Frakken → lupe → papiret med liten skrift: høyre 7, venstre 2, høyre 11, venstre 4 → hvelvet → gullbarre → vekta → kvittering → bankboksene: 46 → halv nøkkel.
// Verktøykassa → hammer → sparegrisen → den andre halvdelen. I sekken: sett delene sammen → døra.
{
const TALL=[[12,55,64,37,91,28],[73,46,19,82,48,60],[33,62,50,27,66,44],[15,68,42,95,24,71]],BOKS={};TALL.forEach((r,y)=>r.forEach((n,x)=>BOKS['ABCDEF'[x]+(y+1)]=tekstSvg(0,16,n,46)));
const papiret=()=>plakat('Slik åpnes hvelvet','Nå kan jeg lese den bitte lille skrifta!',`<div class="regnebilder"><div>1. Høyre til 3 + 4</div><div>2. Venstre til 10 − 8</div><div>3. Høyre til 5 + 6</div><div>4. Venstre til 9 − 5</div></div>`);
const bokser=()=>rutekart({navn:'Bankboksene',intro:'Kvitteringen forteller hvilken boks det er. Trykk på den riktige.',B:6,H:4,ting:BOKS,riktig:'B2',bunn:'#C9CFDC',regler:['Tallet er mellom 40 og 70.','Det er et partall.','Sifrene blir 10 når du plusser dem.','Det første sifferet er minst.'],feil:'Nei, den boksen er noen andre sin.',ok(){sett('boks');Lyd('apne');finn('del1','I boks nummer førtiseks lå det en halv nøkkel!')}});
const laser=y=>({x:698,y,r:1,flat:1,naar:()=>!f('alarm'),bilde:()=>'laser'});
ROMLISTE.push({
  id:'romningsrom-bank',sett:'bank',navn:'Bankhvelvet',katt:'Tiko',premie:'i_gull',ferdig:'Du satte nøkkelen sammen og kom deg ut av banken.',
  intro:'Døra gikk i lås, og vakten sover. Nøkkelen er delt i to og gjemt i banken!',velkommen:'Hysj, vakten sover! Nøkkelen er delt i to deler. Vi må finne begge.',
  start:()=>({x:170,y:285,v:1.6,sekk:[],valgt:null,f:{},siffer:[0,0,0]}),
  vegg:rektangel(),
  ting:{lupe:{navn:'Lupa',en:'en lupe'},kort:{navn:'Adgangskortet',en:'et adgangskort'},gull:{navn:'Gullbarren',en:'en tung gullbarre'},kvittering:{navn:'Kvitteringen',en:'en kvittering'},hammer:{navn:'Hammeren',en:'en hammer'},del1:{navn:'Nøkkelhodet',en:'en halv nøkkel'},del2:{navn:'Nøkkelskaftet',en:'den andre halvdelen'},dornokkel:{navn:'Nøkkelen',en:'en hel nøkkel'}},
  kombiner:{'del1+del2'(){mist('del1');mist('del2');Lyd('bit');finn('dornokkel','Klikk! De to delene ble til én nøkkel.')}},
  objekter:[
    ...dora({feil:'Den passer ikke i døra.',se:()=>si('Den tykke bankdøra er låst.'),bruk:{del1(){Lyd('feil');si('En halv nøkkel åpner ingenting.')},del2(){Lyd('feil');si('En halv nøkkel åpner ingenting.')},dornokkel(){mist('dornokkel');vunnet()}}}),
    gjemt('Frakk',96,58,[50,42],'frakk','frakk','frakk','Let','lupe','I lomma lå det en lupe!','Bare en bussbillett.'),
    {navn:'Papir på veggen',x:186,y:56,w:58,h:40,bilde:()=>'kontrakt',verb:()=>'Les',feil:'Det hjelper meg ikke å lese.',se(){f('lest')?papiret():si('Skrifta er så liten at jeg ikke kan lese den.')},bruk:{lupe(){mist('lupe');sett('lest');papiret()}}},
    pynt('Oppslag',284,54,[78,34],'oppslag','Les','Spar pengene dine! står det på plakaten.'),
    pynt('Minibank',380,64,[56,52],'minibank','Trykk','Minibanken sier: Du har null kroner. Æsj!'),
    pynt('Mynteteller',474,62,[64,50],'myntteller','Se','Den teller mynter hele dagen. En, to, tre, fire.'),
    pynt('Plante',554,66,20,'plante','Let','Ingen penger i jorda.'),
    {navn:'Alarm',x:640,y:62,w:54,h:50,bilde:()=>f('alarm')?'alarmAv':'alarm',verb:()=>f('kort')&&!f('alarm')?'Knekk koden':'Se',feil:'Alarmen vil ha et adgangskort.',se(){if(f('alarm'))return si('Alarmen er slått av.');if(!f('kort'))return si('Alarmen er på. Den vil ha et adgangskort.');this.gaate()},gaate(){knekkoden({navn:'Fargekoden',intro:'Her må du prøve deg fram. Velg fire forskjellige farger, og trykk på Prøv.',kode:[2,0,4,1],farger:6,maks:7,feil:'Ikke ennå. Hake er riktig, pil betyr feil plass, og kryss er feil farge.',tomt:'Velg fire farger først.',ok(){sett('alarm');Lyd('apne');si('Pling! Alarmen er av, og laserne slukket!')}})},bruk:{kort(){mist('kort');sett('kort');this.gaate()}}},
    laser(158),laser(412),
    {navn:'Laserstråler',x:698,y:285,w:10,h:506,naar:()=>!f('alarm'),verb:()=>'Se',feil:'Bip! Det går ikke gjennom.',se:()=>si('Røde laserstråler! Går jeg gjennom dem, ringer alarmen.')},
    {navn:'Hvelv',x:880,y:70,w:110,h:56,bilde:()=>f('hvelv')?'hvelvApent':'hvelv',verb:()=>f('hvelv')?'Se':'Drei',feil:'Hvelvet åpnes med hjulet.',se(){if(f('hvelv'))return si('Så mye gull! Men det er ikke mitt.');safehjul({navn:'Hvelvet',intro:f('lest')?'Drei hjulet til riktig tall, og trykk på knappen. Husk hvilken vei!':'Et stort hjul med tall. Jeg vet ikke koden.',sekvens:[[7,'h'],[2,'v'],[11,'h'],[4,'v']],feil:'Klikk! Nei, begynn på nytt. Pass på hvilken vei du dreier.',bra:'Klikk! Det var riktig.',ok(){sett('hvelv');Lyd('apne');finn('gull','Den tunge døra gled opp! Jeg låner en gullbarre.')}})}},
    {navn:'Bankbokser',x:1030,y:285,w:48,h:170,bilde:()=>f('boks')?'bokserApen':'bokser',verb:()=>'Se',feil:'Det åpner ingen boks.',se(){if(f('boks'))return si('Boks nummer førtiseks er tom nå.');if(f('kvitt'))return bokser();si('Så mange små bokser. Hvilken er den riktige?')},bruk:{kvittering(){mist('kvittering');sett('kvitt');bokser()}}},
    {navn:'Vekt',x:850,y:290,w:70,h:46,bilde:()=>f('veid')?'vektGull':'vekt',verb:()=>'Se',feil:'Vekta vil bare veie gull.',se:()=>si(f('veid')?'Gullet veier akkurat ett kilo.':'En vekt for gull. Den skriver ut en kvittering.'),bruk:{gull(){mist('gull');sett('veid');Lyd('kasse');finn('kvittering','Pling! Vekta skrev ut en kvittering til en bankboks.')}}},
    pynt('Pengebunker',780,506,[64,38],'seddelbunker','Tell','Tusen, to tusen, tre tusen. Oi!'),
    pynt('Kofferter',930,512,[112,36],'kofferter','Let','Koffertene er fulle av gamle aviser.'),
    pynt('Lampe',1030,440,17,'lampe','Se','Lampa lyser på alle boksene.'),
    gjemt('Verktøykasse',610,512,[58,40],'verktoy','verktoyApen','kasse','Åpne','hammer','En hammer! Hva kan jeg knuse med den?','Bare en tommestokk igjen.'),
    gjemt('Vakt',496,494,27,'vakt','vakt','vakt','Se','kort','Vakten snorker. Adgangskortet hans lå på gulvet, så jeg låner det litt.','Snork! Vakten drømmer om kaker.',{puster:1}),
    {navn:'Sparegris',x:392,y:508,r:19,bilde:()=>f('gris')?'grisKnust':'gris',verb:()=>'Rist',feil:'Grisen lar seg ikke åpne sånn.',se:()=>si(f('gris')?'Stakkars gris. Men den var av porselen.':'Det rasler av noe som ikke er en mynt. Men den har ingen luke.'),bruk:{hammer(){mist('hammer');sett('gris');Lyd('krra');finn('del2','Knus! Mellom myntene lå det en halv nøkkel.')}}},
    pynt('Benk',250,512,[94,32],'benk','Sitt','Her må man vente på tur.'),
    {navn:'Skranke',x:420,y:270,w:54,h:194,bilde:()=>'skranke',verb:()=>'Ring på',se(){Lyd('trykk');si('Pling! Ingen kommer. Banken er stengt.')}},
    pynt('Kontorstol',488,300,17,'stol','Snurr','Rundt og rundt. Nå er jeg svimmel.'),
    pynt('Palme',586,372,28,'palme','Se','Palmen er av ekte plast.'),
    katten('Tiko',130,440,'Tiko sparer på leverpostei.')
  ],
  hint(){
    if(har('dornokkel'))return['ut','Nøkkelen er hel!','Bruk nøkkelen på døra.'];
    if(har('del1')&&har('del2'))return['sett','To halve blir en hel.','Trykk på den ene halvdelen og så på den andre i sekken.'];
    if(!f('vakt'))return['vakt','Hvem har et adgangskort?','Gå bort til vakten som sover nederst.'];
    if(!f('alarm'))return['alarm','Laserne må slås av.','Bruk adgangskortet på alarmen, og knekk fargekoden.','Blå er først, og gul er sist.'];
    if(!f('frakk'))return['frakk','Noe på veggen er skrevet med bitte små bokstaver.','Let i frakken oppe til venstre.'];
    if(har('lupe'))return['les','Med lupe kan man lese liten skrift.','Bruk lupa på papiret på veggen.'];
    if(!f('hvelv'))return['hvelv','Papiret forteller hvordan hvelvet åpnes.','Drei hjulet på hvelvet. Annenhver gang høyre og venstre.','Høyre til sju, venstre til to, høyre til elleve og venstre til fire.'];
    if(har('gull'))return['vekt','Hva gjør man med gull i en bank?','Bruk gullbarren på vekta.'];
    if(!f('boks'))return['boks','Kvitteringen hører til en bankboks.','Bruk kvitteringen på bankboksene til høyre.','Seks pluss fire er ti. Det minste sifferet er først.'];
    if(!f('kasse'))return['hammer','Den andre halvdelen er gjemt i noe som rasler.','Let i verktøykassa nederst.'];
    return['gris','Hvor sparer man på mynter?','Bruk hammeren på sparegrisen nederst.'];
  }
});
}
