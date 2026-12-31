// Rom: Drivhuset.
// Løsning: knaggen → hagehansker → tornebusken → potte → jordsekken → potte med jord. Fuglekassa → frø. I sekken: frø + potte → solbenken. Hylla → vannkanne → krana: 4 liter med begrene 5 og 3 → solbenken.
// Blomsterbedet, fire ulike i hver rad, kolonne og firkant → gjødsel → solbenken → kjempeblomst med nøkkel → døra.
{
const FARG=[['Rød','#D8402F','#F2C230'],['Gul','#F2C230','#E8803A'],['Lilla','#8A5FC0','#F2C230'],['Hvit','#fff','#F2C230']];
const BLOM=FARG.map(([,k,m])=>`<svg viewBox="-42 -42 84 84"><g ${BLEKK}>${Array.from({length:6},(_,i)=>`<circle cx="${(Math.cos(i*Math.PI/3)*20).toFixed(1)}" cy="${(Math.sin(i*Math.PI/3)*20).toFixed(1)}" r="14" fill="${k}"/>`).join('')}<circle r="12" fill="${m}"/></g></svg>`);
const bedet=()=>sudoku({navn:'Blomsterbedet',intro:'Hver rad, hver kolonne og hver firkant skal ha én av hver blomst.',n:4,bw:2,bh:2,bilder:BLOM,fasit:[0,1,2,3,2,3,0,1,1,2,3,0,3,0,1,2],gitt:[0,3,6,9,12],felt:'bed',feil:'Nesten! To like blomster kan ikke stå slik. Se på de røde rutene.',ok(){sett('bed');finn('gjodsel','Så vakkert! Under den siste blomsten lå det en pose gjødsel.')}});
const benken=()=>f('blomst')?3:f('vann')?2:f('plantet')?1:0;
ROMLISTE.push({
  id:'romningsrom-drivhus',sett:'drivhus',navn:'Drivhuset',katt:'Tarzan',premie:'i_fro',ferdig:'Du fikk kjempeblomsten til å vokse og kom deg ut.',
  intro:'Nøkkelen har vokst inn i en kjempeblomst. Men blomsten er ikke plantet ennå!',velkommen:'Her vokser alt mulig, også nøkler! Vi må plante noe.',
  start:()=>({x:170,y:285,v:1.6,sekk:[],valgt:null,f:{},siffer:[0,0,0]}),
  vegg:rektangel(),
  ting:{hansker:{navn:'Hanskene',en:'et par hagehansker'},potte:{navn:'Potta',en:'ei tom potte'},pottejord:{navn:'Potta med jord',en:'ei potte med jord'},fro:{navn:'Frøene',en:'en pose med frø'},plantet:{navn:'Potta med frø',en:'ei potte med frø i jorda'},kanne:{navn:'Vannkanna',en:'ei tom vannkanne'},fullkanne:{navn:'Den fulle vannkanna',en:'fire liter vann'},gjodsel:{navn:'Gjødselen',en:'en pose gjødsel'},dornokkel:{navn:'Dørnøkkelen',en:'nøkkelen til døra'}},
  kombiner:{'fro+pottejord'(){mist('fro');mist('pottejord');finn('plantet','Frøet ligger godt nede i jorda.')},'fro+potte'(){Lyd('feil');si('Frø kan ikke vokse i ei tom potte. De trenger jord.')}},
  objekter:[
    ...dora({feil:'Den passer ikke i døra.',se:()=>si('Døra er låst. Hvor kan nøkkelen vokse?'),bruk:{dornokkel(){mist('dornokkel');vunnet()}}}),
    gjemt('Knagger',108,54,[58,30],'knagg','knaggTom','knagg','Ta','hansker','Tykke hagehansker. De beskytter mot torner!','Knaggene er tomme.'),
    pynt('Potteplanter',232,56,[128,36],'hylle','Lukt','Mmm! De lukter honning og sommer.'),
    gjemt('Fuglekasse',346,58,[46,44],'fuglekasse','fuglekasse','kasse','Let','fro','Fuglene har spart på noe. En pose med frø!','Det er ikke noe mer i fuglekassa.'),
    {navn:'Solbenk',x:520,y:66,w:120,h:54,dy:0,bilde:()=>'solbenk'+benken(),verb:()=>'Se',feil:'Det trenger ikke planta.',se:()=>si(['En benk midt i sola. Perfekt for ei potte.','Frøet ligger i jorda. Nå er det tørst.','En liten spire! Den trenger mat for å bli stor.','For en kjempeblomst! Den lukter nøkler.'][benken()]),bruk:{potte(){Lyd('feil');si('Potta er tom. Da vokser det ingenting.')},pottejord(){Lyd('feil');si('Jord er bra, men det må være et frø i den.')},plantet(){mist('plantet');sett('plantet');Lyd('bit');si('Potta står i sola. Nå trenger frøet vann.')},kanne(){Lyd('feil');si('Kanna er tom.')},
      fullkanne(){if(!f('plantet')){Lyd('feil');return si('Det er ikke noe å vanne her ennå.')}mist('fullkanne');sett('vann');Lyd('plask');si('Se! En liten spire tittet fram. Nå trenger den gjødsel for å bli stor.')},gjodsel(){if(!f('vann')){Lyd('feil');return si('Det må være ei plante her først.')}mist('gjodsel');sett('blomst');Lyd('seier');finn('dornokkel','Bom! Blomsten vokste rett opp, og midt i den lå nøkkelen!')}}},
    pynt('Hagesaker',682,54,[88,36],'verktoy','Se','Spade, rive og hakke. De henger pent på rad.'),
    gjemt('Kannehylle',800,60,[52,44],'spann','spann','hylla','Ta','kanne','Bak spannet sto det ei vannkanne.','Bare et gammelt spann.'),
    {navn:'Vannkran',x:910,y:64,w:46,h:42,bilde:()=>'kran',verb:()=>'Skru',feil:'Det trenger ikke vann.',se(){Lyd('plask');si(f('fylt')?'Drypp, drypp, drypp.':'Vannet renner fint. Men jeg har ikke noe å fylle det i.')},bruk:{kanne(){begre({navn:'Vannkrana',intro:'Frøet vil ha akkurat fire liter vann. Vi har bare to begre.',storrelser:[5,3],start:[0,0],mal:4,ok(){mist('kanne');sett('fylt');finn('fullkanne','Akkurat fire liter! Nå er kanna klar.')}})}}},
    pynt('Kaktus',1010,72,18,'kaktus','Klapp','Au! En kaktus vil ikke ha kos.'),
    pynt('Tomater',1030,210,[40,104],'tomater','Smak','Søte små tomater. Jeg tok bare én.'),
    pynt('Palme',1010,372,30,'palme','Rist','Ingen kokosnøtter. Bare en overrasket mark.'),
    pynt('Trillebår',900,506,[82,42],'trillebar','Dytt','Hjulet piper. Den er full av blader.'),
    gjemt('Tornebusk',760,496,30,'tornebusk','tornebusk','busk','Se','potte','','Rosene er fine, og nå er det ingenting mer inni busken.',{se(){si(f('busk')?'Rosene er fine, men det er ingenting mer inni busken.':'Au! Det står noe inni busken, men tornene er skarpe.')},feil:'Au! Det hjelper ikke mot tornene.',bruk:{hansker(){mist('hansker');sett('busk');finn('potte','Med hansker går det fint! Inni busken sto det ei potte.')}}}),
    {navn:'Jordsekk',x:640,y:508,w:52,h:44,bilde:()=>'jordsekk',verb:()=>'Se',feil:'Det skal ikke ha jord på seg.',se:()=>si('God, svart jord. Den må i noe.'),bruk:{potte(){mist('potte');finn('pottejord','Nå er potta full av god jord.')}}},
    pynt('Dam',470,504,[100,52],'dam','Se','En gullfisk svømmer under blomstene.'),
    pynt('Frosk',378,512,16,'frosk','Klapp','Kvekk! Den spiser alle fluene her.'),
    pynt('Busk',290,508,22,'busk','Let','Det var bare blader.'),
    {navn:'Blomsterbed',x:640,y:290,w:120,h:94,bilde:()=>f('bed')?'bedFullt':'bed',verb:()=>f('bed')?'Se':'Plant',se(){f('bed')?si('Alle blomstene står akkurat riktig.'):bedet()}},
    pynt('Humle',420,240,14,'humle','Hør','Bzzz! Humla leter også etter blomster.',{flat:1}),
    pynt('Palme',400,340,30,'palme','Se','Den tror at den er i jungelen.'),
    katten('Tarzan',130,470,'Tarzan sover i sola. Snork!')
  ],
  hint(){
    if(har('dornokkel'))return['ut','Nøkkelen er moden!','Bruk nøkkelen på døra.'];
    if(har('gjodsel')&&f('vann'))return['mat','Spiren vil bli stor.','Bruk gjødselen på solbenken.'];
    if(f('vann'))return['bed','Planter liker gjødsel. Kanskje den er gjemt i jorda?','Gjør blomsterbedet midt i rommet ferdig.','Begynn med en rad som mangler bare to blomster.'];
    if(f('plantet')){if(har('fullkanne'))return['vann','Frøet er tørst.','Bruk vannkanna på solbenken.'];
      if(!f('hylla'))return['kanne','Vi trenger noe å ha vann i.','Se ved spannet øverst til høyre.'];
      return['liter','Fyll kanna ved krana.','Fyll det store begeret, og hell over i det lille. Hva er igjen?','Tøm det lille, hell de to literne over, og fyll det store igjen. Hell til det lille er fullt.']}
    if(har('plantet'))return['sol','Planter elsker sol.','Bruk potta på solbenken øverst.'];
    if(har('pottejord')&&har('fro'))return['fro','Potta og frøene hører sammen.','Trykk på frøene og så på potta i sekken.'];
    if(!f('knagg'))return['hansker','Noen planter stikker.','Ta hanskene oppe til venstre.'];
    if(har('hansker'))return['busk','Hva kan vi gjøre med tykke hansker?','Bruk hanskene på tornebusken nederst.'];
    if(har('potte'))return['jord','Potta er tom.','Bruk potta på jordsekken nederst.'];
    return['kasse','Hvem er glad i frø?','Let i fuglekassa øverst.'];
  }
});
}
