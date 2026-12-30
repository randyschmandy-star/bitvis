// Rom: Dinomuseet.
// Løsning: skjelettet mangler tre bein. Låret: matpakka på benken → mynt → fontenen → kottnøkkel → kott → pensel → sandkassa.
// Halen: bokhylla, sorter dyrene etter hvor mange bein de har. Hodet: glassmonteret, ordet EGG.
// Legg beina på plass → museumsnøkkel → døra.
{
const FISK='<path d="M16 0L38 -20V20Z" fill="#E8803A"/><ellipse rx="28" ry="19" fill="#E8803A"/><circle cx="-14" cy="-5" r="3" fill="#2B2B44"/>',HONE='<path d="M-6 -30Q-8 -42 0 -36Q6 -44 10 -32Z" fill="#D8402F"/><path d="M-32 0Q-24 24 4 22Q30 18 22 -12Q22 -32 2 -32Q-14 -30 -14 -10Q-22 -2 -32 0Z" fill="#fff"/><path d="M20 -22L36 -16L20 -10Z" fill="#F2C230"/><circle cx="8" cy="-20" r="3" fill="#2B2B44"/><path d="M-6 22V38M8 21V38" fill="none"/>',dyrebilde=n=>`<img src="${url(n)}" alt="" style="max-width:90%;max-height:90%;object-fit:contain">`;
const DYR=()=>[[motiv(HONE),'Høne',1],[dyrebilde('dinobla'),'Triceratops',2],[motiv(FISK),'Fisk',0],[dyrebilde('hode_Tiko'),'Katt',2],[motiv(MOTIV.fugl),'Fugl',1],[motiv(MOTIV.slange),'Slange',0],[dyrebilde('dinogronn'),'Stegosaurus',2]];
const DELER=[{id:'b_hode',sekk:'hodebein',bilde:'b_hode',w:180,h:105,x:180,y:-8,hjem:[250,150]},{id:'b_laar',sekk:'laarbein',bilde:'b_laar',w:120,h:135,x:-72,y:66,hjem:[90,140]},{id:'b_hale',sekk:'halebein',bilde:'b_hale',w:165,h:81,x:-168,y:10,hjem:[-230,150]}];
const puslespillet=()=>leggpaa({navn:'Skjelettet',intro:'Dra beina til riktig plass på dinosauren.',vb:'-330 -150 660 360',bakgrunn:`<rect x="-326" y="-146" width="652" height="352" rx="20" fill="#E3C48A" stroke="#2B2B44" stroke-width="4"/><image href="${url('skjelett')}" x="-247.5" y="-127.5" width="495" height="255"/>`,deler:DELER,passet:'Klikk! Den passet. Noen bein mangler ennå.',feil:'Den passer ikke der. Se på de stiplede strekene.',ok(){Lyd('seier');finn('museumsnokkel','Hele dinosauren! Den åpnet munnen, og der lå nøkkelen!')}});
const beinBruk=()=>puslespillet();
ROMLISTE.push({
  id:'romningsrom-museum',sett:'museum',ver:2,navn:'Dinomuseet',katt:'Tiko',premie:'dinobla',ferdig:'Du kom deg ut av dinosaurmuseet.',
  intro:'Museet har stengt, og skjelettet mangler tre bein! Finn dem, og kom deg ut.',velkommen:'Dinosauren mangler hodet, halen og et lårbein. Finn dem!',
  start:()=>({x:170,y:290,v:1.6,sekk:[],valgt:null,f:{}}),
  vegg:[[40,32],[1060,32],[1060,538],[680,538],[680,486],[420,486],[420,538],[40,538]],
  ting:{mynt:{navn:'Mynten',en:'en mynt'},kottnokkel:{navn:'Kottnøkkelen',en:'en nøkkel'},pensel:{navn:'Penselen',en:'en pensel'},hodebein:{navn:'Hodeskallen',en:'en hodeskalle'},laarbein:{navn:'Lårbeinet',en:'et lårbein'},halebein:{navn:'Halen',en:'en hale av bein'},leke:{navn:'Flygeøgla',en:'en flygeøgle'},museumsnokkel:{navn:'Museumsnøkkelen',en:'museumsnøkkelen'}},
  objekter:[
    {navn:'Fotspor',x:225,y:200,r:20,flat:1,bilde:()=>'fotspor',verb:()=>'Se',se:()=>si('Fotspor i gulvet. Tre tær på hver fot!')},
    {navn:'Dør',x:44,y:285,w:16,h:100,foran:14,flat:1,dx:-4,naar:()=>!f('dor'),bilde:()=>'dor',verb:()=>'Åpne',feil:'Den passer ikke i døra.',se:()=>si('Døra er låst. Vakta har gjemt nøkkelen godt.'),bruk:{museumsnokkel(){mist('museumsnokkel');vunnet()}}},
    {x:44,y:285,r:1,flat:1,dx:-4,bilde:()=>'apning',naar:()=>f('dor')},
    {navn:'Dinosaur',x:560,y:262,w:272,h:64,bilde:()=>'skjelett',verb:()=>'Se',feil:'Det er ikke et bein.',se(){if(DELER.every(d=>f(d.id)))return si('Hele dinosauren er på plass. Den ser fornøyd ut!');if(['hodebein','laarbein','halebein'].some(har))return puslespillet();si('Et stort skjelett. Det mangler noen bein.')},bruk:{hodebein:beinBruk,laarbein:beinBruk,halebein:beinBruk}},
    {navn:'Billettluke',x:132,y:60,w:90,h:40,dy:2,bilde:()=>f('luke')?'lukeApen':'luke',verb:()=>f('luke')?'Se':'Åpne',se(){sett('luke');si('Bare gamle billetter. Vakta har gått hjem.')}},
    {navn:'Bokhylle',x:284,y:56,w:116,h:34,bilde:()=>'bokhylle',verb:()=>f('bok')?'Les':'Ordne',se(){if(f('bok'))return si('En bok om bein. Den er tykk som en murstein.');sorter({navn:'Hvor mange bein?',intro:'Dyrekortene er blandet! Hvor mange bein har hvert dyr?',bokser:['Ingen bein','To bein','Fire bein'],kort:DYR(),feil:'Noen dyr ligger feil. Tell beina en gang til.',ok(){sett('bok');Lyd('apne');finn('halebein','Alt er i orden! Bak bøkene lå det en hel hale av bein.')}})}},
    {navn:'Tidslinje',x:432,y:56,w:130,h:34,bilde:()=>'tidslinjeHel',verb:()=>'Se',se:()=>si('Først et egg, så en liten unge, og til slutt en kjempe.')},
    {navn:'Vekt',x:582,y:62,w:100,h:40,bilde:()=>'vektLik',verb:()=>'Se',se:()=>si('Et egg på den ene siden og fire lodd på den andre.')},
    {navn:'Glassmonter',x:702,y:66,w:58,h:52,bilde:()=>f('monter')?'monterApen':'monter',verb:()=>f('monter')?'Se':'Åpne',feil:'Glasset går ikke opp av det. Låsen vil ha et ord.',se(){if(f('monter'))return si('Monteret er tomt nå.');ordlas({navn:'Glassmonter',intro:'En hodeskalle bak glass! Låsen spør: Hva kom dinosauren ut av?',hjul:['AEOU','LGKN','SGTR'],ord:'EGG',feil:'Nei. Se på tidslinja. Hva kommer aller først?',ok(){sett('monter');Lyd('apne');finn('hodebein','Egg var riktig! En ekte hodeskalle. Så store tenner!')}})}},
    {navn:'Fossil',x:784,y:62,r:20,bilde:()=>'ammonitt',verb:()=>'Se',se:()=>si('En snegl av stein. Den er eldre enn bestefar.')},
    {navn:'Kott',x:862,y:58,w:44,h:38,bilde:()=>f('kott')?'kottApent':'kott',verb:()=>f('kott')?'Se':'Åpne',feil:'Det passer ikke i kottet.',se:()=>si(f('kott')?'Koster, bøtter og en edderkopp som sover.':'Kottet er låst.'),bruk:{kottnokkel(){sett('kott');mist('kottnokkel');Lyd('apne');finn('pensel','Kottet gikk opp! Der hang en stor pensel.')}}},
    {navn:'Vifte',x:936,y:60,r:20,bilde:()=>'vifte',verb:()=>'Se',se:()=>si('Suuus! Vifta blåser håret rett opp.')},
    {navn:'Stegosaurus',x:1012,y:118,w:52,h:88,bilde:()=>'dinogronn',verb:()=>'Klapp',se:()=>si('Den er av plast. Heldigvis!')},
    {navn:'Rede',x:1016,y:244,r:27,bilde:()=>'rede',verb:()=>'Se',se:()=>si('Tre egg i et rede. Beveget ett av dem seg?')},
    {navn:'Sandkasse',x:1002,y:350,w:90,h:58,bilde:()=>f('sand')?'sandTom':'sand',verb:()=>'Se',feil:'Det er ikke bra å grave med.',se:()=>si(f('sand')?'Bare sand igjen.':'Noe hvitt stikker opp av sanden! Det må børstes forsiktig.'),bruk:{pensel(){borst({intro:'Børst bort sanden med fingeren.',bilde:'b_laar',ok(){sett('sand');mist('pensel');finn('laarbein','Et stort lårbein lå i sanden!')}})}}},
    {navn:'Plante',x:1016,y:492,r:18,bilde:()=>'potte',verb:()=>'Se',se:()=>si('En bregne. Dinosaurer elsket slike.')},
    {navn:'Benk',x:880,y:510,w:80,h:26,bilde:()=>'benk',verb:()=>'Sitt',se:()=>si('Ah, det var godt å hvile litt.')},
    {navn:'Triceratops',x:770,y:486,w:38,h:66,bilde:()=>'dinobla',verb:()=>'Klapp',se:()=>si('Rooar! Du skremte nesten deg selv.')},
    {navn:'Tiko',x:560,y:420,r:20,puster:1,bilde:()=>'tiko',verb:()=>'Klapp',se(){Lyd('purr');si('Tiko passer på. Ingen dinosaur tør å komme nær.')}},
    {navn:'Fontene',x:260,y:390,r:36,bilde:()=>'fontene',verb:()=>'Se',feil:'Fontenen vil ha en mynt.',se:()=>si(f('fontene')?'Vannet plasker. Ønsket ditt gikk i oppfyllelse!':'En ønskebrønn! Man må kaste en mynt for å få et ønske.'),bruk:{mynt(){sett('fontene');mist('mynt');Lyd('plask');finn('kottnokkel','Plopp! Du ønsket deg en nøkkel, og der fløt den opp.')}}},
    {navn:'Postkort',x:378,y:506,r:17,bilde:()=>'postkort',verb:()=>'Snurr',se:()=>si('Postkort med dinosaurer på ski.')},
    {navn:'Benk',x:240,y:512,w:80,h:26,bilde:()=>'benk',verb:()=>f('benk')?'Sitt':'Let',se(){if(f('benk'))return si('Ah, det var godt å hvile litt.');sett('benk');finn('mynt','Noen har glemt en matpakke. Under den lå det en mynt!')}},
    {navn:'Plante',x:78,y:500,r:18,bilde:()=>'potte',verb:()=>'Let',se:()=>si('Bare store blader og en liten bille.')},
    {navn:'Leke',x:830,y:380,r:11,flat:1,naar:()=>!f('leke'),bilde:()=>'leke',verb:()=>'Ta',se(){sett('leke');finn('leke','En flygeøgle av tre. Svisj!')}}
  ],
  tegnOver(){for(const[n,x,y]of[['b_hode',120,-3],['b_laar',-47,44],['b_hale',-111,6]])if(f(n))bilde(n,560+x,262+y)},
  hint(){
    if(har('museumsnokkel'))return['ut','Du har museumsnøkkelen!','Bruk nøkkelen på døra.'];
    if(har('mynt'))return['mynt','Hvor kan man ønske seg noe?','Bruk mynten på fontenen.'];
    if(har('kottnokkel'))return['kott','Hvor kan det være et kott?','Bruk nøkkelen på det lille skapet øverst til høyre.'];
    if(har('pensel'))return['sand','Med en pensel kan man børste forsiktig.','Bruk penselen på sandkassa.'];
    if(har('hodebein')||har('laarbein')||har('halebein'))return['bein','Dinosauren vil ha beina sine.','Gå til skjelettet og dra beinet på plass.'];
    if(!f('bok'))return['bok','Noen har rotet i bokhylla.','Sorter dyrene. En fugl har to bein, og en slange har ingen.'];
    if(!f('monter'))return['monter','Se på det første bildet på tidslinja.','Åpne glassmonteret. Ordet har tre bokstaver.','Ordet er egg.'];
    return['benk','Noen har glemt noe på en benk.','Let under matpakka på benken nederst til venstre.'];
  }
});
}
