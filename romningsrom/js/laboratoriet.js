// Rom: Laboratoriet.
// Løsning: frakken → vernebriller → kjemiskapet, sorter fargene i glassene → gul og blå væske. I sekken: gul + blå = grønn → planta vokser → magnet → sluket → skuffnøkkel → arbeidsbenken → prøve → mikroskopet: 7 røde, 4 gule, 6 blå → kjøleskapet 7-4-6 → rød væske.
// Tanken: 6 desiliter med begrene 7 og 4 → blå. I sekken: rød + blå = lilla → slimet krymper → nøkkel → døra.
{
const BAK=[['#D8402F',7],['#F2C230',4],['#2F7FCB',6]];
const proven=()=>{let s=0,t=23;const r=()=>(t=t*16807%2147483647)/2147483647,P=[];for(const[k,n]of BAK)for(let i=0;i<n;i++){let x,y,q=0;do{x=r()*300-150;y=r()*230-115}while((x*x+y*y>118*118||P.some(([a,b])=>Math.hypot(a-x,b-y)<42))&&q++<400);P.push([x,y,k,s++])}
  plakat('I mikroskopet','Små prikker i tre farger! Hvor mange er det av hver?',`<svg class="tavle" style="width:calc(400*var(--u));height:calc(400*var(--u))" viewBox="-150 -150 300 300"><g ${BLEKK}><circle r="144" fill="#EAF6FB"/>${P.map(([x,y,k,i])=>`<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${i*47})"><path d="M-14 0q-6 -5 -9 0M14 0q6 5 9 0" fill="none"/><ellipse rx="14" ry="10" fill="${k}"/></g>`).join('')}</g></svg><p>Rød, gul, blå</p>`)};
const FEILBLANDING=(a,b,t)=>()=>{Lyd('feil');si(t)};
ROMLISTE.push({
  id:'romningsrom-lab',sett:'lab',navn:'Laboratoriet',katt:'Theo',premie:'i_gronn',ferdig:'Du blandet de riktige fargene og kom deg ut.',
  intro:'Et kjempeslim har lagt seg foran døra! Bland de riktige fargene og få det bort.',velkommen:'Et svært, grønt slim sitter foran døra. Det vil ikke flytte seg!',
  start:()=>({x:300,y:285,v:1.6,sekk:[],valgt:null,f:{},siffer:[0,0,0]}),
  vegg:rektangel(),
  ting:{briller:{navn:'Vernebrillene',en:'et par vernebriller'},gul:{navn:'Den gule væsken',en:'en gul væske'},blaa:{navn:'Den blå væsken',en:'en blå væske'},gronn:{navn:'Den grønne væsken',en:'en grønn væske'},magnet:{navn:'Magneten',en:'en magnet'},skuffnokkel:{navn:'Skuffnøkkelen',en:'en liten nøkkel'},prove:{navn:'Prøven',en:'en prøve på en glassplate'},rod:{navn:'Den røde væsken',en:'en rød væske'},lilla:{navn:'Den lilla væsken',en:'en lilla væske'},dornokkel:{navn:'Dørnøkkelen',en:'nøkkelen til døra'}},
  kombiner:{'gul+blaa'(){mist('gul');mist('blaa');Lyd('plask');finn('gronn','Gult og blått ble til grønt!')},'rod+blaa'(){mist('rod');mist('blaa');Lyd('plask');finn('lilla','Rødt og blått ble til lilla! Det bobler.')},'rod+gul':FEILBLANDING(0,0,'Rødt og gult blir oransje. Det trenger vi ikke.')},
  objekter:[
    ...dora({feil:'Den passer ikke i døra.',se:()=>si('Døra er låst.'),bruk:{dornokkel(){mist('dornokkel');vunnet()}}}),
    {navn:'Kjempeslim',x:112,y:285,w:74,h:92,puster:1,naar:()=>!f('slim'),bilde:()=>'slim',verb:()=>'Dytt',feil:'Slimet bare ler av det.',se:()=>si('Blubb! Slimet er mykt og klissete, men det rikker seg ikke.'),bruk:{lilla(){mist('lilla');sett('slim');Lyd('seier');finn('dornokkel','Plopp! Slimet krympet og ble bitte lite. Og der lå nøkkelen!')},gronn(){Lyd('feil');si('Nei! Grønt får ting til å vokse. Da blir slimet enda større!')}}},
    {navn:'Lite slim',x:110,y:390,r:13,puster:1,naar:()=>f('slim'),bilde:()=>'slimLite',verb:()=>'Klapp',se:()=>si('Nå er slimet bare søtt.')},
    gjemt('Frakk',96,56,[48,40],'frakk','frakk','frakk','Let','briller','I frakken lå det vernebriller. De beskytter øynene.','Lommene er tomme.'),
    {navn:'Kjemiskap',x:222,y:58,w:124,h:48,bilde:()=>'kjemiskap',verb:()=>f('briller')&&!f('glass')?'Sorter':'Se',feil:'Det skal ikke stå i skapet.',se(){if(f('glass'))return si('Alle fargene er sortert.');if(!f('briller'))return si('Bare for forskere med vernebriller, står det.');this.gaate()},gaate(){fargeglass({navn:'Kjemiskap',intro:'Hell til hvert glass bare har én farge. Du kan bare helle på samme farge eller i et tomt glass.',glass:[[0,1,2,3],[3,0,1,1],[2,3,0,2],[1,2,3,0],[],[]],ok(){sett('glass');S.sekk.push('gul');finn('blaa','Fargene er sortert! Jeg tok med en gul og en blå væske.')}})},bruk:{briller(){mist('briller');sett('briller');this.gaate()}}},
    {navn:'Fargeplakat',x:348,y:54,w:78,h:34,bilde:()=>'plakatF',verb:()=>'Les',se:()=>plakat('Fargene','Tenk deg hva fargene blir når de blandes.',`<div class="regnebilder">${[[0,1],[1,2],[0,2]].map(([a,b])=>`<div>${[a,b].map(n=>`<svg viewBox="-32 -32 64 64"><circle r="28" fill="${FARGER[n][1]}" ${BLEKK}/></svg>`).join(' + ')} = ?</div>`).join('')}</div>`)},
    {navn:'Tavle',x:466,y:52,w:104,h:32,bilde:()=>'tavle',verb:()=>'Les',se:()=>plakat('Forskerens notater','På tavla står det hva fargene gjør.','<p>Grønn væske får ting til å <b>vokse</b>.</p><p>Lilla væske får ting til å <b>krympe</b>.</p><p>Oransje væske lukter bare vondt.</p>')},
    {navn:'Mikroskop',x:570,y:62,w:48,h:46,bilde:()=>'mikroskop',verb:()=>'Se',feil:'Det er for stort til mikroskopet.',se(){f('prove')?proven():si('Mikroskopet er tomt. Det trenger en prøve.')},bruk:{prove(){mist('prove');sett('prove');proven()}}},
    {navn:'Kjøleskap',x:664,y:66,w:60,h:56,bilde:()=>f('kjol')?'kjolB':'kjolA',verb:()=>f('kjol')?'Se':'Åpne',feil:'Kjøleskapet har en lås med tall.',se(){if(f('kjol'))return si('Et matpapir og en gammel gulrot. Æsj.');sifferlas({navn:'Kjøleskap',intro:'Hvem låser et kjøleskap? Koden er rød, gul og blå.',merker:[0,1,2].map(n=>`<svg viewBox="-32 -32 64 64" class="merkeprikk"><circle r="24" fill="${FARGER[n][1]}" ${BLEKK}/></svg>`),kode:[7,4,6],feil:'Nei. Tell prikkene i mikroskopet nøye.',ok(){sett('kjol');Lyd('apne');finn('rod','Inne i kjøleskapet sto det en rød væske!')}})}},
    {navn:'Tank',x:778,y:62,w:86,h:54,bilde:()=>'tank',verb:()=>'Tapp',feil:'Det skal ikke i tanken.',se(){if(f('tappet'))return si('Tanken er tom.');if(!f('plante'))return si('Tanken er full av blått. Jeg har nok blått akkurat nå.');begre({navn:'Tanken',intro:'Slimet er stort, så vi trenger akkurat seks liter blått.',storrelser:[7,4],start:[0,0],mal:6,farge:'#2F7FCB',ok(){sett('tappet');finn('blaa','Akkurat seks liter blå væske!')}})}},
    pynt('Hjerne i glass',878,62,[42,48],'hjerne','Si hei','Den tenker så det bobler.'),
    pynt('Gassflasker',972,56,[68,38],'gasflasker','Se','Best å ikke røre dem.'),
    pynt('Vask',1026,150,[44,66],'vask','Vask','Reine hender! Forskere vasker seg ofte.',{v:90}),
    pynt('Muselabyrint',1026,250,[40,46],'mus','Klapp','Musa løper i hjulet sitt. Den heter Einstein.',{v:90}),
    pynt('Robot',1020,350,[50,46],'robot','Prat','Bip! Jeg blander ingenting, sier roboten.'),
    pynt('Kaktus',1022,440,18,'kaktus','Se','Kaktusen har fått en bitteliten hatt.'),
    {navn:'Kjøttetende plante',x:890,y:488,r:30,bilde:()=>f('plante')?'planteStor':'plante',verb:()=>f('plante')?'Se':'Klapp',feil:'Planta spytter det ut igjen.',se:()=>si(f('plante')?'Så stor den ble! Den smiler med alle tennene.':'Glefs! Det ligger noe under bladene, men planta er for liten til å løfte dem.'),bruk:{gronn(){mist('gronn');sett('plante');Lyd('plask');finn('magnet','Swosj! Planta vokste, og under bladene lå det en magnet.')}}},
    pynt('Datamaskin',742,506,[86,48],'datamaskin','Skriv','Passordet er feil. Prøv igjen om hundre år.'),
    pynt('Papirkurv',640,512,18,'kurv','Let','Krøllete tegninger av slim. Noen har øvd.'),
    pynt('Snurrebass',540,514,16,'snurrebass','Snurr','Den snurrer lenge. Det er vitenskap!'),
    {navn:'Sluk',x:420,y:470,r:20,flat:1,foran:-4,bilde:()=>'sluk',verb:()=>'Se ned',feil:'Det får jeg ikke ned i sluket.',se:()=>si(f('sluk')?'Bare vann der nede nå.':'Noe blankt ligger nede i sluket! Det er av jern.'),bruk:{magnet(){mist('magnet');sett('sluk');Lyd('bit');finn('skuffnokkel','Klikk! Magneten dro opp en liten nøkkel.')}}},
    {navn:'Arbeidsbenk',x:640,y:285,w:150,h:58,bilde:()=>f('skuff')?'benkApen':'benk',verb:()=>'Se',feil:'Det passer ikke i skuffen.',se:()=>si(f('skuff')?'Skuffen er tom.':'Det er en låst skuff i benken.'),bruk:{skuffnokkel(){mist('skuffnokkel');sett('skuff');Lyd('apne');finn('prove','I skuffen lå det en prøve på en glassplate.')}}},
    {x:640,y:346,r:15,bilde:()=>'stol'},
    katten('Theo',240,480,'Theo har vernebriller i pelsen. Han er sjefsforsker.')
  ],
  hint(){
    if(har('dornokkel'))return['ut','Slimet er bort!','Bruk nøkkelen på døra.'];
    if(har('lilla'))return['slim','Lilla får ting til å krympe.','Bruk den lilla væsken på slimet.'];
    if(har('rod')&&har('blaa'))return['bland2','Hvilke to farger blir lilla?','Trykk på den røde og så på den blå væsken i sekken.'];
    if(f('kjol'))return['tank','Rødt må blandes med noe for å bli lilla.','Tapp blå væske fra tanken.','Fyll det store og hell over i det lille. Tøm det lille, og hell resten over. Fyll så det store igjen.'];
    if(f('prove'))return['kjol','Prikkene i mikroskopet er en kode.','Tell de røde, de gule og de blå. Åpne kjøleskapet.','Koden er sju, fire og seks.'];
    if(har('prove'))return['mikro','Noen ting er for små til å se.','Bruk prøven i mikroskopet.'];
    if(har('skuffnokkel'))return['skuff','En liten nøkkel passer i en liten lås.','Bruk nøkkelen på arbeidsbenken.'];
    if(har('magnet'))return['sluk','Noe av jern ligger langt nede.','Bruk magneten på sluket i gulvet.'];
    if(har('gronn'))return['plante','Grønt får ting til å vokse.','Bruk den grønne væsken på den kjøttetende planta.'];
    if(har('gul'))return['bland','Hva får ting til å vokse? Les på tavla.','Gult og blått blir grønt.','Trykk på den gule og så på den blå væsken i sekken.'];
    if(!f('frakk'))return['frakk','Forskere må beskytte øynene.','Let i frakken oppe til venstre.'];
    return['glass','Kjemiskapet er bare for dem med briller.','Bruk vernebrillene på kjemiskapet.','Et tomt glass er nyttig. Spar det til du trenger det.'];
  }
});
}
