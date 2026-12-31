// Rom: Klokketårnet.
// Løsning: verktøykassa, kommoden og kassa → tre tannhjul, spannet → olje → urverket, sett hjulene riktig. Tønna → lodd, taukveilen → kjetting. I sekken: lodd + kjetting → loddsjakta. Brevet på bordet: tre og en halv time før halv seks = klokka to → den store klokka.
// Notetavla: grønn, rød, blå, gul, oransje, rød → klokkespillet → gjøkuret → nøkkel → døra.
{
const KL=[['Rød','#D8402F'],['Gul','#F2C230'],['Grønn','#3E9B4F'],['Blå','#2F7FCB'],['Oransje','#E8803A']],SANG=[2,0,3,1,4,0];
const klokka=(k,s=1)=>`<svg viewBox="-42 -44 84 88"><g ${BLEKK} transform="scale(${s})"><path d="M-10 -34H10" stroke-width="7"/><path d="M-30 26Q-22 14 -22 -8Q-20 -32 0 -32Q20 -32 22 -8Q22 14 30 26Z" fill="${KL[k][1]}"/><path d="M-34 26H34" stroke-width="8"/><circle cy="35" r="6" fill="#5E3416"/></g></svg>`;
const HJ=['hjul1','hjul2','hjul3'],settHjul=(n,t)=>function(){mist(n);sett(n);Lyd('bit');klart(t)};
const klart=t=>{if(HJ.every(n=>f(n))&&f('olje'))return verket();si(t)};
const gang=()=>{Lyd('tikk');si(f('verk')&&f('lodd')?'Tikk, takk! Tårnklokka går igjen! Nå må den stilles.':f('verk')?'Hjulene snurrer! Men loddet som drar klokka, mangler.':'Loddet er på plass. Men urverket står fortsatt.')};
const verket=()=>tannhjul({navn:'Urverket',intro:'Sett hjul på de fire pinnene, så alle griper i hverandre. To hjul blir til overs.',vb:'-10 30 460 310',faste:[[60,150,40],[375,112,36]],pinner:[[120.6,115,30],[187.8,162,52],[236.6,104,24],[298.2,132.7,44]],hjul:[44,24,52,30,38,18],feil:'Krrr! Se på merkene mellom hjulene. Alle skal være haker.',ok(){sett('verk');gang()}});
ROMLISTE.push({
  id:'romningsrom-klokke',sett:'klokke',navn:'Klokketårnet',katt:'Theo',premie:'i_hjul2',ferdig:'Du fikk tårnklokka til å gå igjen og kom deg ut.',
  intro:'Tårnklokka har stoppet, og gjøken har låst seg inne med nøkkelen. Få tida til å gå igjen!',velkommen:'Så stille det er her. Klokka har stoppet, og døra er låst!',
  start:()=>({x:170,y:285,v:1.6,sekk:[],valgt:null,f:{},siffer:[0,0,0],tid:20}),
  vegg:[[40,150],[160,32],[940,32],[1060,150],[1060,420],[940,538],[160,538],[40,420]],
  ting:{hjul1:{navn:'Det rosa tannhjulet',en:'et lite tannhjul'},hjul2:{navn:'Det gule tannhjulet',en:'et tannhjul'},hjul3:{navn:'Det grønne tannhjulet',en:'et stort tannhjul'},olje:{navn:'Oljekanna',en:'ei oljekanne'},lodd:{navn:'Loddet',en:'et tungt lodd'},kjetting:{navn:'Kjettingen',en:'en kjetting'},loddkjede:{navn:'Loddet med kjetting',en:'et lodd med kjetting'},dornokkel:{navn:'Dørnøkkelen',en:'nøkkelen til døra'}},
  kombiner:{'lodd+kjetting'(){mist('lodd');mist('kjetting');Lyd('bit');finn('loddkjede','Nå henger loddet i kjettingen.')}},
  objekter:[
    ...dora({feil:'Den passer ikke i døra.',se:()=>si('Døra er låst. Gjøken har visst nøkkelen.'),bruk:{dornokkel(){mist('dornokkel');vunnet()}}}),
    {navn:'Gjøkur',x:204,y:66,w:52,h:52,bilde:()=>f('sang')?'gjokurApent':'gjokur',verb:()=>f('sang')&&!f('gjok')?'Åpne':'Se',feil:'Gjøken vil ikke ha det.',se(){if(f('gjok'))return si('Koko! sier gjøken.');if(!f('sang'))return si('Gjøken har låst seg inne. Den kommer bare ut når den hører sangen sin.');sett('gjok');Lyd('apne');finn('dornokkel','Koko! Gjøken kom ut med nøkkelen i nebbet!')}},
    gjemt('Kommode',312,68,[96,58],'kommode','kommodeApen','kommode','Let','hjul2','Et gult tannhjul lå i en skuff!','Resten av skuffene er fulle av visere.'),
    {navn:'Notetavle',x:430,y:54,w:78,h:34,bilde:()=>'notetavle',verb:()=>'Les',se:()=>plakat('Gjøkens sang','Slik går sangen til gjøken. Klokkene har hver sin farge.',`<div class="sangen">${SANG.map(k=>klokka(k)).join('')}</div>`)},
    {navn:'Urverk',x:580,y:86,w:158,h:88,bilde:()=>f('verk')?'urverkOk':'urverk',verb:()=>HJ.every(n=>f(n))&&f('olje')&&!f('verk')?'Bygg':'Se',feil:'Det hører ikke til i urverket.',se(){if(f('verk'))return si('Alle hjulene snurrer.');if(HJ.every(n=>f(n))&&f('olje'))return verket();const m=HJ.filter(n=>!f(n)).length;si(m===3?'Urverket mangler tre tannhjul, og alt er rustent.':m?'Urverket mangler flere tannhjul.':'Hjulene er her, men alt er rustent. Det trengs olje.')},bruk:{hjul1:settHjul('hjul1','Det rosa hjulet hører til her.'),hjul2:settHjul('hjul2','Det gule hjulet hører til her.'),hjul3:settHjul('hjul3','Det grønne hjulet hører til her.'),olje(){mist('olje');sett('olje');Lyd('plask');klart('Litt olje, og rusten slapp taket.')}}},
    gjemt('Verktøykasse',716,60,[58,40],'verktoy','verktoyApen','kasse','Åpne','hjul1','I verktøykassa lå det et lite, rosa tannhjul!','Ingen flere hjul her.'),
    {navn:'Loddsjakt',x:808,y:72,r:29,bilde:()=>f('lodd')?'loddOk':'lodd',verb:()=>'Se ned',feil:'Det er ikke tungt nok.',se:()=>si(f('lodd')?'Loddet synker sakte og drar klokka.':'Et dypt hull med en krok over. Noe tungt pleide å henge her.'),bruk:{lodd(){Lyd('feil');si('Loddet må ha noe å henge i.')},kjetting(){Lyd('feil');si('Kjettingen er ikke tung nok alene.')},loddkjede(){mist('loddkjede');sett('lodd');gang()}}},
    pynt('Duer',904,72,[72,36],'duer','Klapp','Tre duer sover på bjelken.'),
    pynt('Lenestol',996,168,30,'lenestol','Sitt','Her satt klokkemesteren og ventet på klokka fem.'),
    {navn:'Den store klokka',x:1006,y:285,r:40,bilde:()=>'urskive',verb:()=>f('stilt')?'Se':'Still',se(){if(f('stilt'))return si('Klokka er to.');if(!f('verk')||!f('lodd'))return si('Viserne rører seg ikke. Urverket må gå først.');klokke({intro:'Hva skal klokka være? Det står i brevet på bordet.',riktig:4,feil:'Nei. Regn ut klokkeslettet i brevet.',ok(){sett('stilt');Lyd('seier');si('Dong! Dong! Klokka er to. Nå kan klokkespillet brukes.')}})}},
    gjemt('Taukveil',986,402,24,'kveil','kveilTom','kveil','Let','kjetting','Under tauet lå det en kjetting!','Bare en krok i veggen.'),
    pynt('Timeglass',900,484,16,'sandur','Snu','Sanden renner. Den har god tid.'),
    {navn:'Brev på bordet',x:800,y:500,w:74,h:50,bilde:()=>'bord',verb:()=>'Les',se:()=>plakat('Brev fra klokkemesteren','Her står det hva klokka skal være.','<p>Sola går ned klokka halv seks.</p><p>Klokkene skal ringe tre og en halv time før det.</p><p>Still den store klokka, og spill gjøkens sang!</p>')},
    {navn:'Klokkespill',x:624,y:508,w:152,h:42,bilde:()=>'klokker',verb:()=>'Spill',se(){if(f('sang'))return si('Klokkene synger fortsatt litt.');if(!f('stilt')){Lyd('feil');return si('Klokkene er låst til tårnklokka går og viser riktig tid.')}rekkefolge({navn:'Klokkespillet',intro:'Spill gjøkens sang på klokkene, fra venstre mot høyre.',ting:KL.map((k,i)=>[klokka(i),k[0]+' klokke']),riktig:SANG,lyd:note,feil:'Det var feil klokke. Begynn på nytt.',ok(){sett('sang');Lyd('apne');si('Så vakkert! Hør, det rasler i gjøkuret!')}})}},
    gjemt('Tønne',478,504,24,'tonne','tonne','tonne','Let','lodd','Uff, så tungt! Nederst i tønna lå det et lodd.','Tønna er tom.'),
    gjemt('Kasse',400,512,[52,38],'kasseA','kasseA','eske','Let','hjul3','Under eplene lå det et stort, grønt tannhjul!','Bare epler.'),
    gjemt('Spann',328,508,20,'spann','spann','spann','Let','olje','Bak spannet sto det ei oljekanne.','Det drypper i spannet.'),
    pynt('Vindeltrapp',226,466,38,'trapp','Se ned','To hundre trinn ned. Men døra er på toppen, så hit kommer ingen.'),
    pynt('Flaggermus',760,300,[46,26],'flaggermus','Se','Flaggermusa synes at det er for tidlig å stå opp.',{flat:1}),
    {navn:'Loggbok',x:360,y:290,w:46,h:40,bilde:()=>'loggbok',verb:()=>'Les',se:()=>si('I dag stoppet klokka. I morgen leter jeg etter hjulene, står det.')},
    katten('Theo',120,388,'Theo vet alltid når det er middag.')
  ],
  hint(){
    if(har('dornokkel'))return['ut','Tida går, og det gjør vi også!','Bruk nøkkelen på døra.'];
    if(f('sang'))return['gjok','Gjøken har hørt sangen sin.','Åpne gjøkuret oppe til venstre.'];
    if(f('stilt'))return['sang','Gjøken har en egen sang.','Se på notetavla øverst, og spill på klokkespillet nederst.','Grønn, rød, blå, gul, oransje, rød.'];
    if(f('verk')&&f('lodd'))return['tid','Hva skal klokka være? Noen har skrevet det ned.','Les brevet på bordet, og still den store klokka.','Halv seks minus tre og en halv time er klokka to.'];
    if(!f('verk')){if(!f('kommode'))return['h2','Urverket mangler tannhjul.','Let i kommoden oppe til venstre.'];if(!f('kasse'))return['h1','Urverket mangler fortsatt tannhjul.','Åpne verktøykassa øverst.'];if(!f('eske'))return['h3','Det siste hjulet er stort.','Let i kassa med epler nederst.'];if(!f('spann'))return['olje','Urverket er rustent.','Let ved spannet nederst til venstre.'];
      if([...HJ,'olje'].some(har))return['bruk','Hjulene og oljen skal samme sted.','Bruk dem på urverket øverst.'];return['bygg','Hjulene må røre hverandre akkurat passe.','Se på urverket. Fra venstre er det et lite, et stort, et lite og et stort.','Det største hjulet skal på den andre pinnen.']}
    if(!f('tonne'))return['lodd','Klokka trenger noe tungt som drar.','Let i tønna nederst.'];
    if(!f('kveil'))return['kjede','Loddet må henge i noe sterkt.','Let under taukveilen til høyre.'];
    if(har('loddkjede'))return['sjakt','Loddet er klart.','Bruk loddet på loddsjakta øverst til høyre.'];
    return['sammen','To ting i sekken hører sammen.','Trykk på kjettingen og så på loddet i sekken.'];
  }
});
}
