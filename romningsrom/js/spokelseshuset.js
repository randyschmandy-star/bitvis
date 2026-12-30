// Rom: Spøkelseshuset.
// Løsning: peisen → fyrstikker → lysestaken. Spisebordet, sett spøkelsene riktig → noter → orgelet, spill etter → bokhylla åpner seg → saks. Portrettene, eldst først: UGLE → skapet → kost → spindelvevet → kistenøkkel → kista → laken. I sekken: laken + saks → spøkelseskostyme.
// Boka i lenestolen: uret stilles på halv tolv → storspøkelset kommer → vis kostymet → nøkkel → døra.
{
const FS={h:['Hvit','#fff'],g:['Grønn','#A9DDB0'],r:['Rosa','#F2B0C6'],b:['Blå','#A6D3F2'],y:['Gul','#FFE48A']};
const spok=k=>`<svg viewBox="-34 -44 68 84"><g ${BLEKK}><path d="M-24 30V-8Q-22 -34 0 -34Q22 -34 24 -8V30L16 20L8 30L0 20L-8 30L-16 20Z" fill="${FS[k][1]}"/><ellipse cx="-8" cy="-10" rx="3.5" ry="5" fill="#2B2B44"/><ellipse cx="8" cy="-10" rx="3.5" ry="5" fill="#2B2B44"/><path d="M-6 4q6 6 12 0" fill="none"/></g></svg>`;
const bordet=()=>bytteplass({navn:'Spøkelsesmiddag',intro:'Spøkelsene krangler om plassene. Les reglene, og bytt plass på dem.',forklaring:regel(['Den hvite vil sitte helt til venstre.','Den rosa vil sitte mellom den blå og den gule.','Den grønne vil sitte ved siden av den hvite.','Den gule vil ikke sitte ved siden av den grønne.']),klasse:'spokelser',rekke:S.bord,riktig:['h','g','b','r','y'],vis:spok,navnPaa:k=>FS[k][0]+' spøkelse',feil:'Buu! Noen er fortsatt sure. Les reglene igjen.',ok(){sett('bordet');finn('noter','Endelig ro ved bordet! Som takk fikk jeg noen noter.')}});
const PORT=[['Lars','73 år',2],['Ugolin','99 år',0],['Eva','41 år',3],['Gunnar','88 år',1]],FJES=['<path d="M-34 -10Q0 -70 34 -10" fill="none" stroke="#C9CFDC" stroke-width="18"/>','<rect x="-30" y="-52" width="60" height="26" fill="#2B2B35"/><path d="M-16 18H16" stroke-width="8"/>','<path d="M-32 -16Q0 -50 32 -16" fill="none" stroke="#5E3416" stroke-width="16"/>','<path d="M-32 -10Q0 -62 32 -10M-34 0V40M34 0V40" fill="none" stroke="#D8402F" stroke-width="16"/>'];
const bilder=()=>plakat('Familien Skummel','Første bokstav i navnet. Den eldste først!',`<div class="portretter">${PORT.map(([n,a,k])=>`<div><svg viewBox="-60 -66 120 120"><g ${BLEKK}><circle r="34" fill="#F3C98B"/>${FJES[k]}<circle cx="-12" cy="-2" r="3" fill="#2B2B44"/><circle cx="12" cy="-2" r="3" fill="#2B2B44"/></g></svg>${n}<br>${a}</div>`).join('')}</div>`);
const lyst=o=>{const se=o.se;return{...o,se(){f('lys')?se.call(o):si('Huff, det er for mørkt! Vi må tenne et lys.')}}};
ROMLISTE.push({
  id:'romningsrom-spokelse',sett:'spokelse',navn:'Spøkelseshuset',katt:'Theo',premie:'i_kostyme',ferdig:'Du ble venn med alle spøkelsene og kom deg ut.',
  intro:'I det gamle huset bor det snille spøkelser. Bare storspøkelset har nøkkelen!',velkommen:'Uhu! Det er mørkt her inne. Men spøkelsene er visst snille.',
  start:()=>({x:170,y:285,v:1.6,sekk:[],valgt:null,f:{},siffer:[0,0,0],bord:['y','b','h','r','g'],tid:8}),
  vegg:[[40,90],[100,32],[470,32],[470,60],[640,60],[640,32],[1000,32],[1060,90],[1060,480],[1000,538],[100,538],[40,480]],
  ting:{fyrstikker:{navn:'Fyrstikkene',en:'fyrstikker'},noter:{navn:'Notene',en:'et ark med noter'},saks:{navn:'Saksa',en:'en saks'},kost:{navn:'Kosten',en:'en liten kost'},kistenokkel:{navn:'Kistenøkkelen',en:'nøkkelen til kista'},laken:{navn:'Lakenet',en:'et hvitt laken'},kostyme:{navn:'Spøkelseskostymet',en:'et spøkelseskostyme'},dornokkel:{navn:'Dørnøkkelen',en:'nøkkelen til døra'}},
  kombiner:{'laken+saks'(){mist('laken');mist('saks');Lyd('bit');finn('kostyme','Klipp, klipp! To hull til øynene. Buu!')}},
  tegnOver(){if(!f('lys'))morke(.62)},
  objekter:[
    ...dora({feil:'Den passer ikke i døra.',se:()=>si('Døra knirker, men den er låst.'),bruk:{dornokkel(){mist('dornokkel');vunnet()}}}),
    lyst({navn:'Portretter',x:226,y:56,w:170,h:42,bilde:()=>'portretter',verb:()=>'Se',se:bilder}),
    lyst({navn:'Skap',x:374,y:66,w:78,h:60,bilde:()=>f('skap')?'skapApen':'skap',verb:()=>f('skap')?'Se':'Åpne',feil:'Skapet åpnes med et ord.',se(){if(f('skap'))return si('Et par gamle sko og en møll.');ordlas({navn:'Skapet',intro:'Låsen vil ha fire bokstaver. Kanskje familien på veggen vet svaret?',hjul:['LUGE','EGAR','GLNU','VARE'],ord:'UGLE',feil:'Nei. Hvem er eldst av dem på veggen?',ok(){sett('skap');Lyd('apne');finn('kost','Ugle er riktig! I skapet sto det en liten kost.')}})}}),
    {navn:'Peis',x:555,y:84,w:112,h:46,bilde:()=>'peis',verb:()=>f('peis')?'Se':'Let',se(){if(f('peis'))return si('Det knitrer koselig.');sett('peis');finn('fyrstikker','På kanten av peisen lå det fyrstikker.')}},
    lyst({navn:'Orgel',x:722,y:62,w:118,h:54,bilde:()=>f('noter')?'orgelNoter':'orgel',verb:()=>'Spill',feil:'Det er ikke musikk.',se(){if(f('gang'))return si('Tuuut! Orgelet synger av seg selv.');if(!f('noter')){Lyd('hoho');return si('Skrekkelig ulyd! Jeg trenger noter for å spille riktig.')}this.gaate()},gaate(){gjenta({navn:'Orgelet',intro:'Hør og se. Spill det samme etterpå. Sangen blir lengre og lengre.',rekke:[2,0,3,3,1,2,0],forste:3,bra:'Riktig! Og nå én tone til.',feil:'Ikke helt. Hør en gang til.',ok(){sett('gang');Lyd('krra');si('Hør! Bokhylla flyttet på seg!')}})},bruk:{noter(){mist('noter');sett('noter');this.gaate()}}}),
    lyst({navn:'Bokhylle',x:884,y:58,w:122,h:40,bilde:()=>f('gang')?'hylleApen':'hylle',verb:()=>f('gang')&&!f('hylla')?'Let bak':'Les',se(){if(f('hylla'))return si('Det hemmelige rommet er tomt.');if(!f('gang'))return si('Bøker om skrekk og gru. Det trekker kaldt fra veggen bak.');sett('hylla');finn('saks','Bak bokhylla var det et hemmelig rom. Der lå det en saks!')}}),
    pynt('Rustning',1014,132,24,'rustning','Bank på','Klonk! Hvem der? sa rustningen.'),
    lyst({navn:'Spindelvev',x:1022,y:220,r:28,flat:1,foran:6,naar:()=>!f('vev'),bilde:()=>'vev',verb:()=>'Se',feil:'Æsj, det bare kleber seg fast.',se:()=>si('Et svært spindelvev. Noe blankt henger i det!'),bruk:{kost(){mist('kost');sett('vev');finn('kistenokkel','Jeg kostet bort vevet, og ned falt en nøkkel.')}}}),
    lyst({navn:'Kiste',x:1020,y:326,w:58,h:46,bilde:()=>f('kiste')?'kisteApen':'kiste',verb:()=>'Se',feil:'Den passer ikke i kista.',se:()=>si(f('kiste')?'Kista er tom.':'Ei gammel kiste. Den er låst.'),bruk:{kistenokkel(){mist('kistenokkel');sett('kiste');Lyd('apne');finn('laken','Kista var full av laken. Jeg tok ett.')}}}),
    pynt('Vampyrseng',950,492,[86,42],'kistegrav','Bank på','Snork! Vampyren sover til i morgen kveld.'),
    pynt('Gresskar',850,510,[46,38],'gresskar','Se','Gresskaret smiler bredt.'),
    pynt('Sofa',736,506,[116,50],'sofa','Sitt','Støvet danser. Sofaen er myk.',{v:180}),
    lyst({navn:'Veggur',x:626,y:500,w:54,h:52,bilde:()=>'ur',verb:()=>f('time')?'Se':'Still',se(){if(f('time'))return si('Uret viser halv tolv.');klokke({intro:'Når kommer storspøkelset? Still uret på riktig tid.',riktig:23,feil:'Ingenting skjer. Regn ut klokkeslettet i boka.',ok(){sett('time');Lyd('hoho');si('Dong! Der kom storspøkelset fram midt i rommet!')}})}}),
    lyst({navn:'Lenestol',x:520,y:496,w:62,h:52,bilde:()=>'lenestol',verb:()=>'Les',se:()=>plakat('Boka i lenestolen','Her står det når storspøkelset kommer.','<p>Spøkelsene spiser middag klokka 7.</p><p>Middagen varer i 2 timer.</p><p>To og en halv time etter middagen kommer storspøkelset.</p><p>Det snakker bare med andre spøkelser.</p>')}),
    pynt('Speil',408,512,18,'speil','Se','Bak meg i speilet vinker noen. Hei!'),
    pynt('Edderkopp',322,510,16,'edderkopp','Hils','Den strikker et nytt nett.'),
    pynt('Globus',232,506,24,'globus','Snurr','Globusen viser bare land som ikke finnes.'),
    lyst({navn:'Spisebord',x:500,y:285,w:166,h:62,bilde:()=>'spisebord',verb:()=>f('bordet')?'Hils':'Hjelp',se(){f('bordet')?si('Skål! roper spøkelsene. De har det kjempefint.'):bordet()}}),
    {navn:'Lysestake',x:330,y:200,r:20,bilde:()=>f('lys')?'lysestakeTent':'lysestake',verb:()=>'Se',feil:'Det gir ikke lys.',se:()=>si(f('lys')?'Lysene blafrer.':'Fem lys, men ingen av dem er tent.'),bruk:{fyrstikker(){mist('fyrstikker');sett('lys');Lyd('funn');si('Så lyst det ble! Oi, der sitter det spøkelser ved bordet!')}}},
    {navn:'Storspøkelse',x:780,y:300,w:64,h:78,puster:1,naar:()=>f('time'),bilde:()=>'stort',verb:()=>'Prat',feil:'Storspøkelset rister på hodet.',se:()=>si(f('venn')?'Kom gjerne på besøk igjen!':'Buu! Jeg snakker bare med andre spøkelser, sier det.'),bruk:{kostyme(){mist('kostyme');sett('venn');Lyd('hoho');finn('dornokkel','Buu! sa jeg. Et nytt spøkelse! Her, ta nøkkelen til huset.')},laken(){Lyd('feil');si('Lakenet mangler hull til øynene.')}}},
    pynt('Flaggermus',900,250,[46,26],'flaggermus','Se','Den henger opp ned og synes at jeg er rar.',{flat:1}),
    katten('Theo',130,420,'Theo er ikke redd. Han gjemmer seg bare litt.')
  ],
  hint(){
    if(har('dornokkel'))return['ut','Nå er du et ekte spøkelse!','Bruk nøkkelen på døra.'];
    if(!f('lys'))return f('peis')?['lys','Fem lys venter på å bli tent.','Bruk fyrstikkene på lysestaken.']:['peis','Vi trenger lys. Hvor er det ild?','Let ved peisen øverst.'];
    if(!f('bordet'))return['bord','Spøkelsene ved bordet er uenige.','Hjelp spøkelsene på spisebordet.','Hvit, grønn, blå, rosa, gul.'];
    if(!f('gang'))return['orgel','Noter er til å spille etter.','Bruk notene på orgelet øverst.','Hør på hele sangen før du begynner.'];
    if(!f('hylla'))return['hylle','Noe flyttet på seg.','Let bak bokhylla øverst til høyre.'];
    if(!f('skap'))return['skap','Se på bildene av familien Skummel.','Ta den første bokstaven i navnet. Den eldste først.','Ordet er ugle.'];
    if(har('kost'))return['vev','Hva kan man gjøre med en kost?','Bruk kosten på spindelvevet til høyre.'];
    if(har('kistenokkel'))return['kiste','Nøkkelen er gammel, akkurat som kista.','Bruk nøkkelen på kista til høyre.'];
    if(har('laken'))return['klipp','Hvordan ser et spøkelse ut?','Trykk på saksa og så på lakenet i sekken.'];
    if(!f('time'))return['ur','Storspøkelset kommer til en bestemt tid.','Les boka i lenestolen, og still uret.','Sju pluss to er ni. To og en halv time til er halv tolv.'];
    return['venn','Storspøkelset snakker bare med spøkelser.','Bruk kostymet på storspøkelset.'];
  }
});
}
