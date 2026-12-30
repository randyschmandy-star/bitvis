// Rom: Jungeltempelet.
// Løsning: ryggsekken → sigd → lianene → liane, og bak dem ligger flisgulvet: gå over alle flisene → solstein. Teltet → krok. I sekken: liane + krok → kasteline → steinhodet → månestein. Bananplanta → banan → apen → stjernestein.
// Steintårnet, flytt skivene → fakkel → ildfatet → brennende fakkel → den mørke gangen: måne, sol, stjerne → alteret → nøkkel → døra.
{
const REKKE=['maane','sol','stjerne'],lagt=()=>REKKE.filter(n=>f('a_'+n)).length;
const legg=n=>function(){if(!f('gang')){Lyd('feil');return si('Tre hull til tre steiner. Men i hvilken rekkefølge? Det må jeg finne ut først.')}
  if(REKKE[lagt()]!==n){Lyd('feil');return si('Steinen spratt ut igjen. Det er ikke dens tur ennå.')}
  mist(n);sett('a_'+n);Lyd('bit');if(lagt()===3){Lyd('seier');finn('dornokkel','Alle steinene lyser! Alteret åpnet seg, og der lå nøkkelen.')}else si('Steinen passer! Alteret brummer.')};
const sletta=()=>plakat('Tegningene i gangen','Tegningene forteller når steinene skal legges.',regel(['Stjernen var ikke først.','Solen kom rett etter månen.','Månen kom ikke sist.']));
ROMLISTE.push({
  id:'romningsrom-tempel',sett:'tempel',navn:'Jungeltempelet',katt:'Tarzan',premie:'i_sol',ferdig:'Du løste tempelets hemmelighet og kom deg ut.',
  intro:'Dypt inne i jungelen ligger et glemt tempel. Finn sola, månen og stjernen, så åpner det seg!',velkommen:'Steindøra smalt igjen! Alteret mangler tre magiske steiner.',
  start:()=>({x:170,y:285,v:1.6,sekk:[],valgt:null,f:{},siffer:[0,0,0]}),
  vegg:[[40,90],[90,32],[1010,32],[1060,90],[1060,480],[1010,538],[90,538],[40,480]],
  ting:{sigd:{navn:'Sigden',en:'en skarp sigd'},liane:{navn:'Lianen',en:'en lang liane'},krok:{navn:'Kroken',en:'en krok'},kasteline:{navn:'Kastelinen',en:'en liane med krok'},banan:{navn:'Bananene',en:'to bananer'},sol:{navn:'Solsteinen',en:'solsteinen'},maane:{navn:'Månesteinen',en:'månesteinen'},stjerne:{navn:'Stjernesteinen',en:'stjernesteinen'},fakkel:{navn:'Fakkelen',en:'en fakkel'},tentfakkel:{navn:'Den brennende fakkelen',en:'en brennende fakkel'},dornokkel:{navn:'Tempelnøkkelen',en:'nøkkelen til tempelet'}},
  kombiner:{'liane+krok'(){mist('liane');mist('krok');finn('kasteline','Kroken sitter fast i lianen. Nå kan jeg kaste den!')}},
  objekter:[
    {navn:'Flisgulv',x:930,y:150,w:112,h:98,flat:1,foran:0,naar:()=>f('lianer'),bilde:()=>f('fliser')?'flisgulvOk':'flisgulv',verb:()=>f('fliser')?'Se':'Gå over',se(){if(f('fliser'))return si('Alle flisene lyser.');flisesti({navn:'Flisgulvet',intro:'Gå over alle flisene, men bare én gang på hver. Dra med fingeren fra den hvite prikken.',kart:['S....#.','#......','....#..','.#.....','...##..'],feil:'Her kommer jeg ikke videre. Gå litt tilbake.',ok(){sett('fliser');finn('sol','Gulvet lyste opp, og en stein steg opp av det. Solsteinen!')}})}},
    ...dora({feil:'Den passer ikke i steindøra.',se:()=>si('Ei tung steindør med en grønn lås.'),bruk:{dornokkel(){mist('dornokkel');vunnet()}}}),
    gjemt('Ryggsekk',120,72,[46,48],'ryggsekk','ryggsekk','sekk','Let','sigd','En annen oppdager har glemt sekken sin. I den lå det en sigd!','Bare et gammelt kart som er helt klissvått.'),
    {navn:'Steinhode',x:232,y:70,w:62,h:58,bilde:()=>f('hode')?'hodeTom':'hode',verb:()=>'Se',feil:'Det når ikke helt opp.',se:()=>si(f('hode')?'Steinhodet ser litt snytt ut.':'En stein med en måne ligger høyt oppe på hodet. Jeg når ikke opp.'),bruk:{liane(){Lyd('feil');si('Lianen når opp, men den får ikke tak i steinen.')},krok(){Lyd('feil');si('Kroken må henge i noe langt.')},kasteline(){mist('kasteline');sett('hode');Lyd('bit');finn('maane','Jeg kastet kroken opp og dro ned månesteinen!')}}},
    pynt('Søyle',330,64,22,'soyle','Se','På søyla er det hogd inn små apekatter.'),
    {navn:'Steintårn',x:450,y:62,w:104,h:42,bilde:()=>f('taarn')?'taarnetOk':'taarnet',verb:()=>f('taarn')?'Se':'Flytt',se(){if(f('taarn'))return si('Tårnet står der det skal.');taarn({navn:'Steintårnet',intro:'Flytt hele tårnet til stanga til høyre. En stor skive kan aldri ligge oppå en liten.',n:4,feil:'En stor skive kan ikke ligge på en liten.',ok(){sett('taarn');Lyd('apne');finn('fakkel','Veggen gled til side. Bak den hang det en fakkel!')}})}},
    pynt('Maske',560,66,22,'maske','Prøv','Uga buga! Masken lukter mugg.'),
    {navn:'Mørk gang',x:676,y:66,w:84,h:52,bilde:()=>f('gang')?'gangLys':'gang',verb:()=>'Se',feil:'Det lyser ikke.',se(){f('gang')?sletta():si('Bekmørkt! To øyne blinker der inne. Jeg går ikke inn uten lys.')},bruk:{fakkel(){Lyd('feil');si('Fakkelen er ikke tent.')},tentfakkel(){mist('tentfakkel');sett('gang');Lyd('funn');sletta()}}},
    {navn:'Lianer',x:930,y:150,w:112,h:98,naar:()=>!f('lianer'),bilde:()=>'lianer',verb:()=>'Dra',feil:'Det kan ikke skjære over lianene.',se:()=>si('Lianene er tykke som tau. Det er noe bak dem!'),bruk:{sigd(){mist('sigd');sett('lianer');Lyd('krra');finn('liane','Swisj! Bak lianene var det et gulv av lysende fliser.')}}},
    pynt('Papegøye',1026,262,20,'papegoye','Prat','Krra! Månen først! Nei, sola! Nei, kjeks!'),
    pynt('Brønn',1010,360,30,'bronn','Rop','Hallo, sa jeg. Hallo, sa brønnen.'),
    {navn:'Ape',x:950,y:470,r:26,puster:1,bilde:()=>f('ape')?'apeGlad':'ape',verb:()=>'Hils',feil:'Apen rister på hodet og kaster det tilbake.',se:()=>si(f('ape')?'Apen klapper i hendene.':'Apen har en stein med en stjerne på, og vil ikke gi den fra seg. Den er sulten.'),bruk:{banan(){mist('banan');sett('ape');finn('stjerne','Nam! Apen tok bananene og ga meg stjernesteinen.')}}},
    pynt('Krukke',862,512,17,'krukke','Let','Krukka er full av regnvann.'),
    {navn:'Ildfat',x:760,y:504,r:24,bilde:()=>'ildfat',verb:()=>'Se',feil:'Det bør ikke brenne opp.',se:()=>si('En flamme som har brent i tusen år.'),bruk:{fakkel(){mist('fakkel');finn('tentfakkel','Fakkelen tok fyr!')}}},
    pynt('Palme',640,496,30,'palme','Rist','En kokosnøtt falt ned og spratt av gårde.'),
    pynt('Frosk',540,514,16,'frosk','Klapp','En jungelfrosk. Den ser klok ut.'),
    gjemt('Bananplante',424,496,28,'bananer','bananerTom','banan','Plukk','banan','To modne bananer!','Resten av bananene er grønne ennå.'),
    pynt('Statue',318,506,[48,48],'statue','Se','Statuen smiler som om den vet noe.'),
    gjemt('Telt',206,480,[92,66],'telt','teltTom','telt','Let','krok','Inne i teltet lå det en krok.','Teltet er tomt.'),
    {navn:'Alter',x:560,y:285,w:130,h:60,bilde:()=>'alter'+lagt(),verb:()=>'Se',feil:'Det passer ikke i hullene.',se:()=>si(lagt()===3?'De tre steinene lyser.':'Et alter med tre runde hull. Noe skal ligge i dem.'),bruk:{maane:legg('maane'),sol:legg('sol'),stjerne:legg('stjerne')}},
    pynt('Slange',760,300,[50,34],'slange','Se','Ssss! Den er mest opptatt av å sove.',{flat:1}),
    katten('Tarzan',130,420,'Tarzan er endelig hjemme i jungelen.')
  ],
  hint(){
    if(har('dornokkel'))return['ut','Tempelet slipper oss ut!','Bruk nøkkelen på steindøra.'];
    if(f('gang')&&REKKE.every(n=>har(n)||f('a_'+n)))return['alter','Steinene må legges i riktig rekkefølge.','Tegningene sier at stjernen ikke er først, og at månen kommer rett før sola.','Bruk månen, så sola og så stjernen på alteret.'];
    if(!f('sekk'))return['sekk','Noen har vært her før oss.','Let i ryggsekken oppe til venstre.'];
    if(har('sigd'))return['lianer','Noe tykt og grønt er i veien.','Bruk sigden på lianene oppe til høyre.'];
    if(!f('fliser'))return['fliser','Bak lianene lå det et gulv.','Gå over alle flisene oppe til høyre.','Ta hjørnene først. De er lette å glemme.'];
    if(!f('telt'))return['telt','Hvor sover en oppdager?','Let i teltet nederst til venstre.'];
    if(har('krok')&&har('liane'))return['line','To ting i sekken hører sammen.','Trykk på lianen og så på kroken i sekken.'];
    if(har('kasteline'))return['hode','Nå når vi høyt.','Bruk kastelinen på steinhodet øverst.'];
    if(!f('ape'))return f('banan')?['ape','Hvem er glad i bananer?','Gi bananene til apen nederst til høyre.']:['banan','Apen vil ha noe for steinen sin.','Plukk bananer nederst.'];
    if(!f('taarn'))return['taarn','Skivene i steintårnet kan flyttes.','Flytt alle skivene til stanga til høyre.','Flytt først den minste til midten. Bruk alle tre stengene.'];
    if(har('fakkel'))return['ild','En fakkel må brenne.','Bruk fakkelen på ildfatet nederst.'];
    return['gang','Nå har vi lys.','Bruk den brennende fakkelen på den mørke gangen øverst.'];
  }
});
}
