// Rom: Gruva.
// Løsning: knaggen → hjelm, batterikassa → batteri. I sekken: hjelm + batteri → lys. Steinraset, dytt steinene på plass → hakke → gullåra → gull. Sidegangen, labyrint i mørket → nøkkelform. Hjelmstativet → spann → kullhaugen → spann med kull → ovnen.
// Så formen og gullet i ovnen → gullnøkkel → porten.
{
const STEIN='<path d="M-24 14L-18 -16L6 -24L26 -8L22 18L-4 24Z" fill="#8A7C6A"/><path d="M-10 -8L4 -12" stroke="#C9BCA8" stroke-width="5"/>';
const lyst=o=>{const se=o.se;return{...o,se(){f('lys')?se.call(o):si('Det er for mørkt til å se. Vi trenger lys først.')}}};
ROMLISTE.push({
  id:'romningsrom-gruve',sett:'gruve',navn:'Gruva',katt:'Tarzan',premie:'i_gull',ferdig:'Du laget din egen gullnøkkel og kom deg ut.',
  intro:'Porten til gruva har en lås av gull. Men nøkkelen må du lage selv!',velkommen:'Så mørkt det er her! Porten er låst. Vi må finne lys først.',
  start:()=>({x:170,y:285,v:1.6,sekk:[],valgt:null,f:{},siffer:[0,0,0]}),
  vegg:[[60,120],[150,44],[330,32],[520,48],[700,30],[900,40],[1040,110],[1062,280],[1050,440],[960,530],[760,540],[540,524],[320,540],[120,526],[40,420],[36,220]],
  ting:{hjelm:{navn:'Hjelmen',en:'en gruvehjelm med lampe'},batteri:{navn:'Batteriet',en:'et batteri'},hakke:{navn:'Hakka',en:'ei hakke'},gull:{navn:'Gullet',en:'en stor klump gull'},spann:{navn:'Spannet',en:'et tomt spann'},kullspann:{navn:'Spannet med kull',en:'et spann med kull'},form:{navn:'Nøkkelformen',en:'en form til å lage nøkler i'},dornokkel:{navn:'Gullnøkkelen',en:'en splitter ny gullnøkkel'}},
  kombiner:{'hjelm+batteri'(){mist('hjelm');mist('batteri');sett('lys');Lyd('seier');si('Klikk! Lampa på hjelmen lyser. Nå ser vi hele gruva!')}},
  tegnOver(){if(!f('lys'))morke(.66)},
  objekter:[
    ...dora({navn:'Port',feil:'Den passer ikke i porten.',se:()=>si('Porten har en lås av gull. Den vil ha en nøkkel av gull.'),bruk:{dornokkel(){mist('dornokkel');vunnet()}}}),
    gjemt('Knagg',206,66,[54,38],'knagg','knaggTom','knagg','Ta','hjelm','En gruvehjelm med lampe! Men lampa lyser ikke.','Bare et rødt skjerf igjen.'),
    lyst({navn:'Steinras',x:340,y:78,w:104,h:62,bilde:()=>f('ras')?'rasApent':'ras',verb:()=>f('ras')?'Se':'Dytt',se(){if(f('ras'))return si('Steinene er ryddet bort.');dyttekasser({navn:'Steinraset',intro:'Dytt steinene bort til de røde ringene. Du kan bare dytte, ikke dra.',kart:['########','#..M...#','#.KK...#','#S.#KM.#','#..M...#','########'],bildeH:'jente0',kasse:STEIN,ok(){sett('ras');finn('hakke','Veien er fri! Bak steinene lå det ei hakke.')}})}}),
    pynt('Edderkopp',446,68,16,'edderkopp','Hils','Hei, edderkopp! Den vinker med tre bein.'),
    lyst({navn:'Smelteovn',x:556,y:98,w:68,h:74,bilde:()=>f('smeltet')||f('kull')&&f('form')?'ovn3':f('kull')?'ovn2':'ovn0',verb:()=>'Se',feil:'Det skal ikke i ovnen.',se:()=>si(f('smeltet')?'Ovnen er fortsatt glovarm.':!f('kull')?'En smelteovn, men den er kald. Den trenger kull.':!f('form')?'Ovnen er varm! Men hva skal gullet renne ned i?':'Ovnen er varm, og formen er klar. Nå trengs det gull.'),bruk:{kullspann(){mist('kullspann');sett('kull');Lyd('surr');si('Det gløder! Ovnen er varm nok til å smelte gull.')},spann(){Lyd('feil');si('Spannet er tomt. Ovnen vil ha kull.')},form(){if(!f('kull')){Lyd('feil');return si('Ovnen er kald. Den trenger kull først.')}mist('form');sett('form');Lyd('bit');si('Formen står klar under ovnen.')},gull(){if(!f('kull')){Lyd('feil');return si('Ovnen er kald. Gullet smelter ikke.')}if(!f('form')){Lyd('feil');return si('Vent! Gullet må ha en form å renne ned i.')}mist('gull');sett('smeltet');Lyd('plask');finn('dornokkel','Gullet rant ned i formen og ble til en nøkkel!')}}}),
    lyst(pynt('Krystaller',690,62,[66,44],'krystaller','Se','De glitrer i lilla og blått. Så vakkert!')),
    gjemt('Batterikasse',800,66,[50,40],'batterikasse','batterikasseApen','kasse','Let','batteri','Et batteri! Hva kan vi bruke det til?','Kassa er tom.'),
    lyst({navn:'Sidegang',x:926,y:88,w:80,h:58,bilde:()=>'sidegang',verb:()=>f('gang')?'Se':'Gå inn',se(){if(f('gang'))return si('Jeg fant alt som var der inne.');labyrint({navn:'Sidegangen',intro:'Dra jenta med fingeren gjennom de mørke gangene, til formen nederst til høyre.',W:13,H:8,D:58,fro:489,vogn:'jente0',mork:125,bunn:'#B8AA96',vegg:'#5B4F42',mal:'<rect x="-22" y="-16" width="44" height="32" rx="4" fill="#C9CFDC"/><path d="M-4 0H14M10 0V7" stroke-width="5"/><circle cx="-9" r="6" fill="none" stroke-width="5"/>',ok(){sett('gang');finn('form','Innerst i gangen lå en form til å lage nøkler i!')}})}}),
    lyst({navn:'Gullåre',x:1022,y:210,w:46,h:78,v:90,bilde:()=>f('aare')?'aareTom':'aare',verb:()=>'Se',feil:'Det er ikke hardt nok til å slå løs gullet.',se:()=>si(f('aare')?'Nå er det bare stein igjen.':'Gull! Men det sitter fast i fjellet.'),bruk:{hakke(){mist('hakke');sett('aare');Lyd('krra');finn('gull','Klonk, klonk! Der løsnet en stor klump med gull.')}}}),
    lyst(pynt('Fuglebur',1016,322,24,'fuglebur','Syng','Kanarifuglen synger høyt. Den er glad for lyset.')),
    lyst(pynt('Underjordisk dam',900,492,[98,54],'dam','Se','Kaldt, klart vann. Det drypper fra taket.')),
    gjemt('Spann',780,508,20,'spann',null,'spann','Ta','spann','Et tomt spann. Det kan bære mye.','',{}),
    lyst({navn:'Kullhaug',x:660,y:500,w:78,h:48,bilde:()=>'kull',verb:()=>'Se',feil:'Kullet må bæres i noe.',se:()=>si('En haug med kull. Jeg blir helt svart på hendene uten noe å bære det i.'),bruk:{spann(){mist('spann');finn('kullspann','Spannet er fullt av kull.')}}}),
    pynt('Hakkestativ',500,500,[68,26],'hakkestativ','Se','Alle hakkene her er sløve og brukket.'),
    pynt('Tønne',392,506,24,'tonne','Let','Tønna er full av regnvann.'),
    pynt('Kasse',300,506,[58,46],'kasse','Let','Bare gamle brødskorper. Æsj!'),
    pynt('Gruvevogn',860,414,[92,58],'vogn','Dytt','Vogna er full av stein. Den rikker seg ikke.'),
    lyst({navn:'Kartbord',x:420,y:276,w:78,h:52,bilde:()=>'bord',verb:()=>'Les',se:()=>plakat('Slik lager du en gullnøkkel','Her står det hvordan man lager en nøkkel av gull.','<ol class="regler"><li>Fyll ovnen med kull.</li><li>Sett formen under ovnen.</li><li>Legg gullet i ovnen.</li></ol>')}),
    {x:640,y:250,r:20,bilde:()=>'stotte'},{x:820,y:250,r:20,bilde:()=>'stotte'},
    pynt('Stein',720,330,18,'stein','Løft','Under steinen bor det en bitte liten bille.'),
    katten('Tarzan',130,440,'Tarzan ser alt i mørket. Men han sier ikke noe.')
  ],
  hint(){
    if(har('dornokkel'))return['ut','Du laget nøkkelen selv!','Bruk gullnøkkelen på porten.'];
    if(!f('lys')){if(!f('knagg'))return['hjelm','Gruvearbeidere har lys på hodet.','Ta hjelmen oppe til venstre.'];if(!f('kasse'))return['batteri','Lampa mangler strøm.','Let i batterikassa øverst til høyre.'];return['lys','To ting i sekken hører sammen.','Trykk på batteriet og så på hjelmen i sekken.']}
    if(!f('ras'))return['ras','Noe ligger bak steinene.','Rydd steinraset oppe til venstre.','Tenk før du dytter. En stein i et hjørne sitter fast. Du kan begynne på nytt.'];
    if(har('hakke'))return['hakke','Hva kan man slå løs med ei hakke?','Bruk hakka på gullåra til høyre.'];
    if(!f('gang'))return['gang','Gangen til høyre er mørk og kronglete.','Gå inn i sidegangen oppe til høyre.'];
    if(!f('spann'))return['spann','Ovnen må bli varm. Hva kan vi bære kull i?','Ta spannet nederst til høyre.'];
    if(har('spann'))return['kull','Hva brenner godt i en ovn?','Bruk spannet på kullhaugen.'];
    if(har('kullspann'))return['ovn','Ovnen er sulten.','Bruk spannet med kull på smelteovnen.'];
    if(har('form'))return['form','Gullet trenger noe å renne ned i.','Bruk formen på smelteovnen.'];
    return['gull','Nå er alt klart.','Bruk gullet på smelteovnen.'];
  }
});
}
