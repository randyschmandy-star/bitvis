// Rom: Trollmannstårnet.
// Løsning: stativet → stav. Runebordet, seks ulike i hver rad, kolonne og boks → stjernestøv. I sekken: stav + støv → tryllestav → frosken → skapnøkkel → skapet → klut → krystallkula: tegnene, men baklengs.
// Drikkehylla, gul, lilla, grønn, rød, blå → flyvedrikk → teppet flyr → den høye hylla → trollmannshatt → trylleboka våkner → tegnene i riktig rekkefølge → nøkkel → døra.
{
const RUNER=['<path d="M-14 28V-28L16 -10L-14 4" fill="none"/>','<path d="M-18 -26L18 26M18 -26L-18 26" fill="none"/>','<path d="M0 28V-28M-18 -10L0 -28L18 -10" fill="none"/>','<path d="M0 -28L18 0L0 28L-18 0Z" fill="none"/>','<path d="M-16 28V-28M16 28V-28M-16 -10L16 10" fill="none"/>','<path d="M14 -28L-14 0L14 28" fill="none"/>'],RF=['#D8402F','#2F7FCB','#3E9B4F','#8A5FC0','#E8803A','#2B2B44'];
const rune=RUNER.map((r,i)=>`<svg viewBox="-40 -40 80 80"><g fill="none" stroke="${RF[i]}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round">${r}</g></svg>`);
const FASIT=[0,1,2,3,4,5,3,4,5,0,1,2,1,2,0,4,5,3,4,5,3,1,2,0,2,0,1,5,3,4,5,3,4,2,0,1],GITT=[0,2,4,7,9,11,12,15,16,19,20,23,24,26,28,31,33,35];
const DR={r:['Rød','#D8402F'],b:['Blå','#2F7FCB'],y:['Gul','#F2C230'],g:['Grønn','#3E9B4F'],l:['Lilla','#8A5FC0']};
const flaska=k=>`<svg viewBox="-34 -46 68 90"><g ${BLEKK}><circle cy="10" r="27" fill="#F4FAFD"/><path d="M-26 8H26Q26 37 0 37Q-26 37 -26 8Z" fill="${DR[k][1]}"/><rect x="-9" y="-34" width="18" height="20" fill="#F4FAFD"/><rect x="-12" y="-42" width="24" height="11" rx="3" fill="#C98140"/><circle cx="-8" cy="20" r="4" fill="#fff"/></g></svg>`;
const TG=['stjerne','maane','hjerte','lyn','dr'],LYN='<path d="M8 -36L-20 6H-2L-10 36L20 -8H2Z" fill="#E8803A"/>',DRO='<path d="M0 -34Q26 2 0 30Q-26 2 0 -34Z" fill="#5DA5E0"/>',tg=n=>n===3?motiv(LYN):n===4?motiv(DRO):tegnSvg(TG[n]);
const ORD=[1,3,0,4,2,0]; // riktig rekkefølge i boka. Kula viser dem baklengs
const kula=()=>plakat('Krystallkula','I kula ser jeg tryllesignet. Men kula viser alltid alt baklengs!',`<div class="sangen">${[...ORD].reverse().map(tg).join('')}</div>`);
const boka=()=>rekkefolge({navn:'Trylleboka',intro:'Boka vil se tegnene i riktig rekkefølge. Husk hva kula gjør med alt den viser!',ting:TG.map((n,i)=>[tg(i),'Tegn '+(i+1)]),riktig:ORD,feil:'Boka fnyser. Det var ikke riktig rekkefølge.',ok(){sett('boka');finn('dornokkel','Simsalabim! Boka bladde om, og mellom sidene lå nøkkelen!')}});
ROMLISTE.push({
  id:'romningsrom-trollmann',sett:'trollmann',navn:'Trollmannstårnet',katt:'Theo',premie:'i_hatt',ferdig:'Du ble en ekte trollmann og kom deg ut.',
  intro:'Trollmannen er på ferie, og døra er låst med magi. Lær å trylle!',velkommen:'Her er det magi i lufta! Bare trylleboka vet hvor nøkkelen er.',
  start:()=>({x:170,y:285,v:1.6,sekk:[],valgt:null,f:{},siffer:[0,0,0],flasker:['b','g','l','y','r']}),
  vegg:[[300,32],[800,32],[1000,100],[1064,285],[1000,470],[800,538],[300,538],[100,470],[36,285],[100,100]],
  ting:{stav:{navn:'Staven',en:'en trestav'},stov:{navn:'Stjernestøvet',en:'en pose stjernestøv'},tryllestav:{navn:'Tryllestaven',en:'en ekte tryllestav'},skapnokkel:{navn:'Skapnøkkelen',en:'en nøkkel med stjerne'},klut:{navn:'Kluten',en:'en myk klut'},drikk:{navn:'Flyvedrikken',en:'en flyvedrikk'},hatt:{navn:'Trollmannshatten',en:'en trollmannshatt'},dornokkel:{navn:'Månenøkkelen',en:'en nøkkel av månelys'}},
  kombiner:{'stav+stov'(){mist('stav');mist('stov');Lyd('funn');finn('tryllestav','Dryss, dryss! Staven begynte å gnistre.')}},
  objekter:[
    {navn:'Flygende teppe',x:400,y:320,w:108,h:52,flat:1,foran:-4,bilde:()=>'teppeFl',verb:()=>f('fly')&&!f('hatt')?'Fly':'Se',feil:'Teppet rister på frynsene.',se(){if(!f('fly'))return si('Et flygende teppe! Men det er visst for slapt til å fly.');if(f('hatt'))return si('Teppet er slitent etter turen.');sett('hatt');Lyd('surr');finn('hatt','Hui! Teppet løftet meg opp til den høye hylla, og jeg tok hatten!')},bruk:{drikk(){mist('drikk');sett('fly');Lyd('plask');si('Teppet drakk alt og begynte å sveve! Hopp på!')}}},
    ...dora({feil:'Den passer ikke i døra.',se:()=>si('Døra glitrer. Den er låst med magi.'),bruk:{dornokkel(){mist('dornokkel');vunnet()}}}),
    pynt('Krystaller',178,122,[60,42],'krystaller','Se','De synger når man går forbi.'),
    gjemt('Paraplystativ',268,82,21,'stativ','stativTom','stativ','Let','stav','Mellom paraplyene sto det en trestav.','Bare paraplyer igjen.'),
    {navn:'Drikkehylle',x:394,y:58,w:144,h:40,bilde:()=>f('drikk')?'drikkerTom':'drikker',verb:()=>f('drikk')?'Se':'Sorter',se(){if(f('drikk'))return si('Resten av drikkene gir bare hikke.');bytteplass({navn:'Trylledrikker',intro:'Flaskene må stå i riktig rekkefølge. Les reglene, og bytt plass på dem.',forklaring:regel(['Den grønne står i midten.','Den røde står til høyre for den grønne, men ikke ytterst.','Den gule står rett til venstre for den lilla.']),klasse:'flasker',rekke:S.flasker,riktig:['y','l','g','r','b'],vis:flaska,navnPaa:k=>DR[k][0]+' flaske',feil:'Flaskene bobler surt. Les reglene igjen.',ok(){sett('drikk');Lyd('plask');finn('drikk','Pling! Den grønne flaska lyste. På den står det: Flyvedrikk.')}})}},
    {navn:'Høy hylle',x:552,y:58,w:126,h:40,bilde:()=>f('hatt')?'hoyhylleTom':'hoyhylle',verb:()=>'Se',se:()=>si(f('hatt')?'Hatten har jeg tatt.':'Der oppe ligger trollmannshatten! Jeg måtte ha kunnet fly for å nå den.')},
    pynt('Stjernekart',668,54,[78,34],'stjernekart','Se','Stjernebildet heter Den store katten.'),
    {navn:'Skap',x:766,y:68,w:72,h:58,bilde:()=>f('skap')?'skapApen':'skap',verb:()=>'Se',feil:'Den passer ikke i skapet.',se:()=>si(f('skap')?'Resten er bare kapper og sokker med måner på.':'Skapet har et nøkkelhull med form som en stjerne.'),bruk:{skapnokkel(){mist('skapnokkel');sett('skap');Lyd('apne');finn('klut','I skapet lå det en myk klut til å pusse med.')}}},
    {navn:'Runebord',x:884,y:124,w:90,h:70,bilde:()=>f('runer')?'runebordOk':'runebord',verb:()=>f('runer')?'Se':'Legg',se(){if(f('runer'))return si('Alle runene lyser svakt.');sudoku({navn:'Runebordet',intro:'Hver rad, hver kolonne og hver boks skal ha én av hver rune.',n:6,bw:3,bh:2,bilder:rune,fasit:FASIT,gitt:GITT,felt:'rune',feil:'Nesten! To like runer kan ikke stå slik. Se på de røde rutene.',ok(){sett('runer');finn('stov','Runene lyste opp! Midt på bordet lå det en pose stjernestøv.')}})}},
    pynt('Teleskop',976,206,22,'teleskop','Se','Jeg ser månen, og noen vinker!'),
    {navn:'Krystallkule',x:1010,y:296,r:26,bilde:()=>f('kule')?'kuleBlank':'kule',verb:()=>'Se',feil:'Det gjør ikke kula renere.',se(){f('kule')?kula():si('Kula er så støvete at jeg ikke ser noe i den.')},bruk:{klut(){mist('klut');sett('kule');Lyd('funn');kula()}}},
    pynt('Ugle',980,386,20,'ugle','Prat','Uhu! Ugla blunker med ett øye av gangen.'),
    pynt('Plante',914,440,20,'plante','Se','Planta skifter farge når ingen ser på.'),
    pynt('Gryte',800,470,42,'gryte2','Lukt','Lilla suppe! Den lukter bringebær og torden.'),
    pynt('Bokhylle',668,512,[120,40],'hylleD','Les','Slik blir du usynlig, står det. Resten av siden er borte.'),
    pynt('Lenestol',552,496,30,'lenestol','Sitt','Stolen gikk to skritt og satte seg igjen.'),
    pynt('Globus',462,506,24,'globus','Snurr','Et sted på globusen blinker det. Det er her!'),
    {navn:'Frosk',x:380,y:510,r:16,bilde:()=>'frosk',naar:()=>!f('frosk'),verb:()=>'Prat',feil:'Kvekk! Frosken vil ikke ha det.',se:()=>si('Kvekk! Frosken peker på seg selv. Noen har visst forhekset den!'),bruk:{stav(){Lyd('feil');si('Det er bare en pinne. Den mangler magi.')},tryllestav(){mist('tryllestav');sett('frosk');Lyd('funn');finn('skapnokkel','Poff! Frosken var en ugle! Den slapp en nøkkel og fløy sin vei.')}}},
    pynt('Lysestake',294,494,18,'lys','Se','Flammene er grønne hvis man blunker.'),
    pynt('Trollspeil',190,452,17,'speil','Se','Speilet sier at jeg er best i verden til å løse gåter.'),
    {navn:'Tryllebok',x:570,y:240,w:104,h:62,bilde:()=>f('vaken')?'bokVaken':'bok',verb:()=>f('vaken')?'Les':'Vekk',feil:'Boka snorker videre.',se(){if(f('boka'))return si('Boka smiler med begge sidene.');if(f('vaken'))return boka();si('Boka sover! Den våkner bare for en trollmann med hatt.')},bruk:{hatt(){mist('hatt');sett('vaken');Lyd('hoho');si('God morgen, trollmann! sa boka og åpnet øynene.')}}},
    pynt('Dragebarn',720,340,20,'drageunge','Klapp','En liten drage! Den nyser små gnister.',{puster:1}),
    katten('Theo',140,392,'Theo har vært en tiger en gang. I fem minutter.')
  ],
  hint(){
    if(har('dornokkel'))return['ut','Månenøkkelen skinner!','Bruk nøkkelen på døra.'];
    if(f('vaken')&&f('kule'))return['bok','Kula viste tegnene baklengs.','Les i trylleboka. Begynn med det siste tegnet fra kula.','Måne, lyn, stjerne, dråpe, hjerte, stjerne.'];
    if(!f('stativ'))return['stav','En trollmann trenger en stav.','Let i paraplystativet oppe til venstre.'];
    if(!f('runer'))return['runer','Runebordet har noen hull.','Legg runer på bordet oppe til høyre.','Se etter en rad som bare mangler én eller to runer.'];
    if(har('stav'))return['dryss','Staven mangler magi.','Trykk på stjernestøvet og så på staven i sekken.'];
    if(har('tryllestav'))return['frosk','Noen er blitt forhekset.','Bruk tryllestaven på frosken nederst.'];
    if(har('skapnokkel'))return['skap','Nøkkelen har en stjerne på seg.','Bruk nøkkelen på skapet øverst.'];
    if(har('klut'))return['kule','Noe er for støvete til å se i.','Bruk kluten på krystallkula til høyre.'];
    if(!f('drikk'))return['drikk','Vi må lære å fly.','Sorter flaskene på drikkehylla øverst.','Gul, lilla, grønn, rød, blå.'];
    if(har('drikk'))return['teppe','Hvem skal ha flyvedrikken?','Bruk drikken på det flygende teppet.'];
    if(!f('hatt'))return['fly','Teppet er klart til å fly.','Gå bort til teppet og fly.'];
    return['vekk','Trylleboka sover.','Bruk trollmannshatten på boka.'];
  }
});
}
