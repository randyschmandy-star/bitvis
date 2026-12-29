// Rom: Dinosaurmuseet.
// Løsning: skjelettet mangler tre bein. Halen: billettluke → nøkkel → kott → pensel → sandkassa.
// Låret: bokhylle → bilde → tidslinja, fra egg til voksen. Hodet: potteplante → lodd → vekta, 1+2+7=10 → monteret.
// Legg beina på plass → museumsnøkkel → døra.
{
const T={egg:'<ellipse rx="22" ry="29" fill="#FFF4E0"/><circle cx="-7" cy="-8" r="5" fill="#74C266"/><circle cx="8" cy="8" r="6" fill="#74C266"/>',klekket:'<path d="M-26 6L-16 -4L-6 6L4 -4L14 6L24 -2Q26 34 0 34Q-26 34 -26 6Z" fill="#FFF4E0"/><circle cy="-14" r="15" fill="#74C266"/><circle cx="-5" cy="-17" r="2.5" fill="#2B2B44"/><circle cx="6" cy="-17" r="2.5" fill="#2B2B44"/>',unge:'<path d="M-10 8Q-34 14 -36 -4" fill="none" stroke-width="13"/><path d="M-10 8Q-34 14 -36 -4" fill="none" stroke="#74C266" stroke-width="7"/><ellipse cy="8" rx="20" ry="14" fill="#74C266"/><path d="M-9 20V30M9 20V30" stroke-width="7"/><circle cx="19" cy="-9" r="12" fill="#74C266"/><circle cx="22" cy="-12" r="2.5" fill="#2B2B44"/>',voksen:'<path d="M-14 6Q-42 18 -44 -14" fill="none" stroke-width="19"/><path d="M-14 6Q-42 18 -44 -14" fill="none" stroke="#3E9B4F" stroke-width="13"/><path d="M-16 -10L-10 -24L-4 -12L4 -26L10 -10Z" fill="#E8803A"/><ellipse cy="6" rx="29" ry="21" fill="#3E9B4F"/><path d="M-14 24V38M14 24V38" stroke-width="10"/><circle cx="29" cy="-19" r="17" fill="#3E9B4F"/><circle cx="33" cy="-23" r="3" fill="#2B2B44"/><path d="M28 -11h16" fill="none"/>'};
const NAVN={egg:'Egget',klekket:'Den nyklekte',unge:'Ungen',voksen:'Den voksne'};
const tida=()=>bytteplass({navn:'Tidslinje',intro:'Sett bildene i rekkefølge, fra egg til voksen dinosaur.',forklaring:'<p>Trykk på to bilder for å bytte plass.</p>',klasse:'tider',rekke:S.tider,riktig:['egg','klekket','unge','voksen'],vis:n=>`<svg viewBox="-54 -46 108 92"><g ${BLEKK}>${T[n]}</g></svg>`,navnPaa:n=>NAVN[n],feil:'Ikke helt. Hva kommer aller først?',ok(){sett('tid');Lyd('apne');finn('laarbein','Riktig! En skuff gikk opp. Der lå et stort lårbein.')}});
const veie=()=>vektgate({intro:'Hvilke lodd veier like mye som egget? Trykk på lodd, og så på Vei.',lodd:[1,2,4,7],mal:10,lett:'Egget er tyngst. Legg på mer.',tung:'Loddene er tyngst. Ta bort litt.',ok(){sett('vekt');Lyd('apne');si('Ping! Helt likt. Glassmonteret gikk opp!')}});
const DELER=[{id:'b_hode',sekk:'hodebein',bilde:'b_hode',w:180,h:105,x:180,y:-8,hjem:[250,150]},{id:'b_laar',sekk:'laarbein',bilde:'b_laar',w:120,h:135,x:-72,y:66,hjem:[90,140]},{id:'b_hale',sekk:'halebein',bilde:'b_hale',w:165,h:81,x:-168,y:10,hjem:[-230,150]}];
const puslespillet=()=>leggpaa({navn:'Skjelettet',intro:'Dra beina til riktig plass på dinosauren.',vb:'-330 -150 660 360',bakgrunn:`<rect x="-326" y="-146" width="652" height="352" rx="20" fill="#E3C48A" stroke="#2B2B44" stroke-width="4"/><image href="${url('skjelett')}" x="-247.5" y="-127.5" width="495" height="255"/>`,deler:DELER,passet:'Klikk! Den passet. Noen bein mangler ennå.',feil:'Den passer ikke der. Se på de stiplede strekene.',ok(){Lyd('seier');finn('museumsnokkel','Hele dinosauren! Den åpnet munnen, og der lå nøkkelen!')}});
const beinBruk=()=>puslespillet();
ROMLISTE.push({
  id:'romningsrom-museum',sett:'museum',navn:'Dinomuseet',katt:'Tiko',premie:'dinobla',ferdig:'Du kom deg ut av dinosaurmuseet.',
  intro:'Museet har stengt, og skjelettet mangler tre bein! Finn dem, og kom deg ut.',velkommen:'Dinosauren mangler hodet, halen og et lårbein. Finn dem!',
  start:()=>({x:170,y:290,v:1.6,sekk:[],valgt:null,f:{},tider:['unge','voksen','egg','klekket']}),
  vegg:[[40,32],[1060,32],[1060,538],[680,538],[680,486],[420,486],[420,538],[40,538]],
  ting:{kottnokkel:{navn:'Kottnøkkelen',en:'en nøkkel'},pensel:{navn:'Penselen',en:'en pensel'},bilde:{navn:'Bildet',en:'et bilde'},lodd:{navn:'Loddene',en:'fire lodd'},hodebein:{navn:'Hodeskallen',en:'en hodeskalle'},laarbein:{navn:'Lårbeinet',en:'et lårbein'},halebein:{navn:'Halen',en:'en hale av bein'},leke:{navn:'Flygeøgla',en:'en flygeøgle'},museumsnokkel:{navn:'Museumsnøkkelen',en:'museumsnøkkelen'}},
  objekter:[
    {navn:'Fotspor',x:225,y:200,r:20,flat:1,bilde:()=>'fotspor',verb:()=>'Se',se:()=>si('Fotspor i gulvet. Tre tær på hver fot!')},
    {navn:'Dør',x:44,y:285,w:16,h:100,foran:14,flat:1,dx:-4,naar:()=>!f('dor'),bilde:()=>'dor',verb:()=>'Åpne',feil:'Den passer ikke i døra.',se:()=>si('Døra er låst. Vakta har gjemt nøkkelen godt.'),bruk:{museumsnokkel(){mist('museumsnokkel');vunnet()}}},
    {x:44,y:285,r:1,flat:1,dx:-4,bilde:()=>'apning',naar:()=>f('dor')},
    {navn:'Dinosaur',x:560,y:262,w:272,h:64,bilde:()=>'skjelett',verb:()=>'Se',feil:'Det er ikke et bein.',se(){if(DELER.every(d=>f(d.id)))return si('Hele dinosauren er på plass. Den ser fornøyd ut!');if(['hodebein','laarbein','halebein'].some(har))return puslespillet();si('Et stort skjelett. Det mangler noen bein.')},bruk:{hodebein:beinBruk,laarbein:beinBruk,halebein:beinBruk}},
    {navn:'Billettluke',x:132,y:60,w:90,h:40,dy:2,bilde:()=>f('luke')?'lukeApen':'luke',verb:()=>f('luke')?'Se':'Åpne',se(){if(f('luke'))return si('Bare gamle billetter igjen.');sett('luke');finn('kottnokkel','I skuffen lå det en nøkkel. Det står «kott» på den.')}},
    {navn:'Bokhylle',x:284,y:56,w:116,h:34,bilde:()=>'bokhylle',verb:()=>'Les',se(){if(f('bok'))return si('«Dinosaurer la egg», står det i boka.');sett('bok');finn('bilde','Et bilde falt ut av en bok! En liten dinosaur.')}},
    {navn:'Tidslinje',x:432,y:56,w:130,h:34,bilde:()=>f('bilde')?'tidslinjeHel':'tidslinje',verb:()=>f('bilde')&&!f('tid')?'Ordne':'Se',feil:'Det hører ikke hjemme på tidslinja.',se(){if(f('tid'))return si('Fra egg til voksen. Så stor den ble!');if(f('bilde'))return tida();si('Fire bilder på rad. Men ett av dem mangler.')},bruk:{bilde(){sett('bilde');mist('bilde');Lyd('bit');tida()}}},
    {navn:'Vekt',x:582,y:62,w:100,h:40,bilde:()=>f('vekt')?'vektLik':'vekt',verb:()=>f('lodd')&&!f('vekt')?'Vei':'Se',feil:'Det kan ikke veies.',se(){if(f('vekt'))return si('Vekta står helt rett.');if(f('lodd'))return veie();si('Et egg ligger på den ene siden. Den andre er tom.')},bruk:{lodd(){sett('lodd');mist('lodd');veie()}}},
    {navn:'Glassmonter',x:702,y:66,w:58,h:52,bilde:()=>f('monter')?'monterApen':'monter',verb:()=>f('vekt')&&!f('monter')?'Ta':'Se',feil:'Glasset går ikke opp av det.',se(){if(f('monter'))return si('Monteret er tomt nå.');if(!f('vekt'))return si('En hodeskalle bak glass! En ledning går til vekta.');sett('monter');finn('hodebein','En ekte hodeskalle! Så store tenner.')}},
    {navn:'Fossil',x:784,y:62,r:20,bilde:()=>'ammonitt',verb:()=>'Se',se:()=>si('En snegl av stein. Den er eldre enn bestefar.')},
    {navn:'Kott',x:862,y:58,w:44,h:38,bilde:()=>f('kott')?'kottApent':'kott',verb:()=>f('kott')?'Se':'Åpne',feil:'Det passer ikke i kottet.',se:()=>si(f('kott')?'Koster, bøtter og en edderkopp som sover.':'Kottet er låst.'),bruk:{kottnokkel(){sett('kott');mist('kottnokkel');Lyd('apne');finn('pensel','Kottet gikk opp! Der hang en stor pensel.')}}},
    {navn:'Vifte',x:936,y:60,r:20,bilde:()=>'vifte',verb:()=>'Se',se:()=>si('Suuus! Vifta blåser håret rett opp.')},
    {navn:'Stegosaurus',x:1012,y:118,w:52,h:88,bilde:()=>'dinogronn',verb:()=>'Klapp',se:()=>si('Den er av plast. Heldigvis!')},
    {navn:'Rede',x:1016,y:244,r:27,bilde:()=>'rede',verb:()=>'Se',se:()=>si('Tre egg i et rede. Beveget ett av dem seg?')},
    {navn:'Sandkasse',x:1002,y:350,w:90,h:58,bilde:()=>f('sand')?'sandTom':'sand',verb:()=>'Se',feil:'Det er ikke bra å grave med.',se:()=>si(f('sand')?'Bare sand igjen.':'Noe hvitt stikker opp av sanden! Det må børstes forsiktig.'),bruk:{pensel(){borst({intro:'Børst bort sanden med fingeren.',bilde:'b_hale',ok(){sett('sand');mist('pensel');finn('halebein','En hel hale av bein lå i sanden!')}})}}},
    {navn:'Plante',x:1016,y:492,r:18,bilde:()=>'potte',verb:()=>'Se',se:()=>si('En bregne. Dinosaurer elsket slike.')},
    {navn:'Benk',x:880,y:510,w:80,h:26,bilde:()=>'benk',verb:()=>'Sitt',se:()=>si('Ah, det var godt å hvile litt.')},
    {navn:'Triceratops',x:770,y:486,w:38,h:66,bilde:()=>'dinobla',verb:()=>'Klapp',se:()=>si('Rooar! Du skremte nesten deg selv.')},
    {navn:'Tiko',x:560,y:420,r:20,puster:1,bilde:()=>'tiko',verb:()=>'Klapp',se(){Lyd('purr');si('Tiko passer på. Ingen dinosaur tør å komme nær.')}},
    {navn:'Fontene',x:260,y:390,r:36,bilde:()=>'fontene',verb:()=>'Ønsk',se(){Lyd('plask');si('Plopp! Du ønsket deg noe. Ikke si det høyt!')}},
    {navn:'Postkort',x:378,y:506,r:17,bilde:()=>'postkort',verb:()=>'Snurr',se:()=>si('Postkort med dinosaurer på ski.')},
    {navn:'Benk',x:240,y:512,w:80,h:26,bilde:()=>'benk',verb:()=>'Sitt',se:()=>si('Noen har glemt en matpakke. Den er helt flat.')},
    {navn:'Plante',x:78,y:500,r:18,bilde:()=>'potte',verb:()=>'Let',se(){if(f('potte'))return si('Bare jord igjen i potta.');sett('potte');finn('lodd','Bak bladene lå det fire lodd. De er til å veie med.')}},
    {navn:'Leke',x:830,y:380,r:11,flat:1,naar:()=>!f('leke'),bilde:()=>'leke',verb:()=>'Ta',se(){sett('leke');finn('leke','En flygeøgle av tre. Svisj!')}}
  ],
  tegnOver(){for(const[n,x,y]of[['b_hode',120,-3],['b_laar',-47,44],['b_hale',-111,6]])if(f(n))bilde(n,560+x,262+y)},
  hint(){
    if(har('museumsnokkel'))return['ut','Du har museumsnøkkelen!','Bruk nøkkelen på døra.'];
    if(har('kottnokkel'))return['kott','Hvor kan det være et kott?','Bruk nøkkelen på det lille skapet øverst til høyre.'];
    if(har('pensel'))return['sand','Med en pensel kan man børste forsiktig.','Bruk penselen på sandkassa.'];
    if(har('bilde')||f('bilde')&&!f('tid'))return['tid','Et sted mangler det et bilde.','Bruk bildet på tidslinja. Egget skal stå først.'];
    if(har('lodd')||f('lodd')&&!f('vekt'))return['vekt','Lodd er til å veie med.','Bruk loddene på vekta. Prøv det tyngste loddet først.','Egget veier ti. En pluss to pluss sju er ti.'];
    if(f('vekt')&&!f('monter'))return['monter','Glassmonteret er åpent.','Ta hodeskallen i monteret.'];
    if(har('hodebein')||har('laarbein')||har('halebein'))return['bein','Dinosauren vil ha beina sine.','Gå til skjelettet og dra beinet på plass.'];
    if(!f('luke'))return['luke','Vakta sitter ofte i billettluka.','Åpne billettluka oppe til venstre.'];
    if(!f('bok'))return['bok','Har du lest i bokhylla?','Les i bokhylla øverst.'];
    return['potte','Noe er gjemt bak noen blader.','Let i planten nede til venstre.'];
  }
});
}
