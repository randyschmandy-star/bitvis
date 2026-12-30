// Rom: Bakeriet.
// Løsning: forkle → øse → melsekken → mel. Kjøleskapet, forbokstavene i dagens varer: BRØD → egg. Egg og mel i bollen, riktig rekkefølge: mel, smør, egg, bær, melk → deig → ovnen, to og en halv time etter klokka to er halv fem → kakebunn.
// Osteklokke → ost → musa, gjennom labyrinten → glasur. Kassa, 50 - 21 = 29 → lys. Alt på kakebordet, bygg kaka som på plakaten, som henger opp ned → kake → døra.
{
const LAGENE='gjkbgbk';
const VN=[['mel','Mel'],['egg','Egg'],['melk','Melk'],['smor','Smør'],['baer','Jordbær']];
const blande=()=>rekkefolge({navn:'Bakebolle',intro:'Alt må oppi i riktig rekkefølge. Les reglene, og trykk på det som skal først.',forklaring:regel(['Melka kommer helt sist.','Jordbærene kommer rett før melka.','Egget kommer rett etter smøret.','Melet kommer før smøret.']),ting:VN.map(([k,n])=>[motiv(VARER[k]),n]),riktig:[0,3,1,4,2],feil:'Æsj, det klumpet seg! Begynn på nytt, og les reglene en gang til.',ok(){sett('deig');Lyd('plask');finn('deig','Plopp, plopp! Deigen er ferdig.')}});
const steke=()=>klokke({intro:'Kaka gikk inn i ovnen klokka to. Den skal steke i to og en halv time. Når er den ferdig?',riktig:9,feil:'Nei, da blir kaka rå eller brent. Regn fra klokka to.',ok(){sett('bunn');Lyd('surr');finn('kakebunn','Pling! Klokka er halv fem, og kakebunnen er gyllen.')}});
const betale=()=>sifferlas({navn:'Kasse',intro:'Ett lys koster sju kroner. Du kjøper tre lys og betaler med en femtilapp. Hvor mye får du igjen?',kode:[2,9],knapp:'Betal',feil:'Det stemmer ikke. Finn først ut hva tre lys koster.',ok(){sett('kasse');Lyd('apne');finn('lys','Pling! Tjueni kroner tilbake, og tre kakelys.')}});
const DELER=['kakebunn','glasur','lys'];
const bygge=()=>lagkake({navn:'Kakebord',intro:'Bygg kaka nedenfra. Husk at plakaten henger opp ned!',riktig:LAGENE,feil:'Ikke helt lik. Plakaten henger opp ned, så snu den i hodet.',ok(){sett('kake');Lyd('seier');finn('kake','For en kake! Bursdagsbarnet venter utenfor døra.')}});
const legg=n=>function(){sett(n);mist(n);Lyd('bit');if(DELER.every(k=>f(k)))return bygge();si('Bra! Kaka trenger bunn, glasur og lys.')};
const bland=n=>function(){sett(n+'i');mist(n);Lyd('plask');if(f('eggi')&&f('meli'))return blande();si(n==='egg'?'Eggene er klare. Nå trengs det mel.':'Melet er klart. Nå trengs det egg.')};
const musa=()=>labyrint({W:12,H:7,D:62,fro:777,navn:'Musa og osten',vogn:'mus',bunn:'#F6E7C1',vegg:'#C98140',mal:'<path d="M-24 14L20 -18L26 14Z" fill="#F2C230"/><circle cx="4" cy="4" r="5" fill="#D9A51F"/>',intro:'Musa kjenner lukten av ost. Dra den gjennom gangene.',ok(){sett('mus');Lyd('funn');finn('glasur','Pip, pip! Musa gumler ost, og du fikk glasuren.')}});
ROMLISTE.push({
  id:'romningsrom-bakeri',sett:'bakeri',ver:3,navn:'Bakeriet',katt:'Theo',premie:'i_kake',ferdig:'Du kom deg ut med verdens fineste kake.',
  intro:'Bakeren slipper deg ikke ut før bursdagskaka er ferdig. Finn alt du trenger, og bak i vei!',velkommen:'Bursdagskaka må bli ferdig! Først da åpner bakeren døra.',
  start:()=>({x:180,y:285,v:1.6,sekk:[],valgt:null,f:{},siffer:[0,0],tid:4}),
  vegg:[[40,32],[780,32],[780,92],[1060,92],[1060,538],[300,538],[300,490],[40,490]],
  ting:{ose:{navn:'Øsa',en:'en øse'},mel:{navn:'Melet',en:'mel'},egg:{navn:'Eggene',en:'fire egg'},deig:{navn:'Deigen',en:'kakedeig'},kakebunn:{navn:'Kakebunnen',en:'en kakebunn'},ost:{navn:'Osten',en:'en ostebit'},glasur:{navn:'Glasuren',en:'rosa glasur'},lys:{navn:'Lysene',en:'tre kakelys'},kake:{navn:'Kaka',en:'bursdagskaka'},kringle:{navn:'Kringla',en:'en kringle'}},
  objekter:[
    {navn:'Dør',x:44,y:285,w:16,h:100,foran:14,flat:1,dx:-4,naar:()=>!f('dor'),bilde:()=>'dor',verb:()=>'Bank på',feil:'Bakeren roper: Det der er ikke en bursdagskake!',se:()=>si('Bakeren roper: Er kaka ferdig snart?'),bruk:{kake(){mist('kake');vunnet()}}},
    {x:44,y:285,r:1,flat:1,dx:-4,bilde:()=>'apning',naar:()=>f('dor')},
    {navn:'Forkle',x:94,y:58,w:50,h:40,bilde:()=>'knagg',verb:()=>'Let',se(){if(f('forkle'))return si('Lomma er tom. Bare litt mel.');sett('forkle');finn('ose','I lomma på forkleet lå det en øse.')}},
    {navn:'Brødhylle',x:210,y:54,w:126,h:36,bilde:()=>'hylle',verb:()=>'Les',se(){ark(`<h1>Dagens varer</h1><table class="tabell">${['Bolle','Rundstykke','Økobrød','Drømmekake'].map(t=>`<tr><td><b style="color:#C9372C">${t[0]}</b>${t.slice(1)}</td></tr>`).join('')}</table>`);si('Dagens varer. Den første bokstaven er rød på alle sammen.')}},
    {navn:'Kjøleskap',x:326,y:60,w:60,h:46,bilde:()=>f('kjol')?'kjoleskapApen':'kjoleskap',verb:()=>f('kjol')?'Se':'Åpne',feil:'Kjøleskapet har ikke nøkkelhull. Det vil ha et ord.',se(){if(f('kjol'))return si('Melk og en ensom agurk. Brr, så kaldt!');ordlas({navn:'Kjøleskap',intro:'Låsen vil ha et ord med fire bokstaver. Bakeren elsker førstebokstaver.',hjul:['KBSM','AOLR','EUØI','TKDN'],ord:'BRØD',feil:'Nei. Se på de røde bokstavene ved brødhylla.',ok(){sett('kjol');Lyd('apne');finn('egg','Brød var riktig! I kjøleskapet lå det fire egg.')}})}},
    {navn:'Ovn',x:426,y:62,w:72,h:50,bilde:()=>f('inne')?'ovnVarm':'ovn',verb:()=>f('inne')&&!f('bunn')?'Still':'Se',feil:'Det skal ikke stekes!',se(){if(f('inne')&&!f('bunn'))return steke();si(f('bunn')?'Ovnen er fortsatt god og varm.':'Ovnen er klar. Hva skal stekes?')},bruk:{deig(){sett('inne');mist('deig');Lyd('surr');steke()}}},
    {navn:'Bakebolle',x:524,y:60,w:66,h:46,bilde:()=>f('deig')?'bolle0':'bolle'+((f('meli')?1:0)+(f('eggi')?2:0)),verb:()=>f('eggi')&&f('meli')&&!f('deig')?'Bland':'Se',feil:'Det skal ikke i kaka!',se(){if(f('deig'))return si('Bollen er slikket ren. Var det deg?');if(f('eggi')&&f('meli'))return blande();si('En stor bolle til kakedeig. Den trenger egg og mel.')},bruk:{egg:bland('egg'),mel:bland('mel')}},
    {navn:'Kjevle',x:620,y:56,w:68,h:34,bilde:()=>'kjevle',verb:()=>'Rull',se:()=>si('Rull, rull, rull. Så flatt det ble!')},
    {navn:'Plakat',x:712,y:56,w:46,h:40,bilde:()=>'plakat',verb:()=>'Se',se(){ark(`<h1>Bursdagskake</h1><div style="transform:rotate(180deg)">${kakeSvg(LAGENE)}</div>`);si('Oi, plakaten henger opp ned! Det nederste laget er øverst på bildet.')}},
    {navn:'Oppskriftsbok',x:836,y:118,w:56,h:42,bilde:()=>'oppskrift',verb:()=>'Les',se:()=>si('Boka sier: Rekkefølgen er det viktigste når man lager deig!')},
    {navn:'Vask',x:926,y:120,w:68,h:44,bilde:()=>'vask',verb:()=>'Vask',se(){Lyd('plask');si('Rene hender er viktig når man baker.')}},
    {navn:'Melsekk',x:1018,y:126,r:24,bilde:()=>'melsekk',verb:()=>'Se',feil:'Det går ikke å ta mel med den.',se:()=>si(f('mel')?'Mel over alt. Atsjo!':'En stor sekk med mel. Jeg trenger noe å ta det med.'),bruk:{ose(){sett('mel');mist('ose');Lyd('bit');finn('mel','En hel øse med mel!')}}},
    {navn:'Kakedisk',x:1028,y:262,w:46,h:144,v:90,bilde:()=>'disk',verb:()=>'Se',se:()=>si('Smultringer, sjokoladekaker og små pakker. Alt er solgt.')},
    {navn:'Kasseapparat',x:1022,y:372,w:54,h:44,bilde:()=>f('kasse')?'kasseapparatApen':'kasseapparat',verb:()=>f('kasse')?'Se':'Kjøp',feil:'Kassa vil bare ha tall.',se(){f('kasse')?si('Skuffen er full av mynter.'):betale()}},
    {navn:'Kjøkkenvekt',x:1026,y:446,w:46,h:40,bilde:()=>'vekt',verb:()=>'Vei',se:()=>si('Hånda mi veier like mye som en bolle.')},
    {navn:'Skuff',x:936,y:504,w:68,h:42,bilde:()=>f('skuff')?'skuffApen':'skuff',verb:()=>f('skuff')?'Se':'Åpne',se(){sett('skuff');si('Bare noen gafler og et sugerør.')}},
    {navn:'Osteklokke',x:842,y:508,r:22,bilde:()=>f('ost')?'osteklokkeTom':'osteklokke',verb:()=>f('ost')?'Se':'Ta',se(){if(f('ost'))return si('Bare noen smuler igjen.');sett('ost');finn('ost','En gul ostebit med hull i. Hvem elsker ost?')}},
    {navn:'Mus',x:738,y:512,r:16,puster:1,bilde:()=>f('mus')?'musGlad':'mus',verb:()=>f('ostut')&&!f('mus')?'Hjelp':'Hils',feil:'Musa rynker på nesen. Den vil ha ost.',se(){if(f('ostut')&&!f('mus'))return musa();si(f('mus')?'Musa gumler så værhårene danser.':'Pip! Musa sitter på en glasurpose. Den er sulten.')},bruk:{ost(){sett('ostut');mist('ost');musa()}}},
    {navn:'Blomst',x:640,y:512,r:20,bilde:()=>'blomst',verb:()=>'Lukt',se:()=>si('En gul blomst. Den lukter kanel.')},
    {navn:'Kakebord',x:560,y:290,w:90,h:58,bilde:()=>f('kakebunn')&&!f('kake')?'kakebordKake':'kakebord',verb:()=>DELER.every(k=>f(k))&&!f('kake')?'Bygg':'Se',feil:'Det skal ikke på kaka!',se(){if(f('kake'))return si('Et par smuler ligger igjen på fatet.');if(DELER.every(k=>f(k)))return bygge();si('Her skal kaka stå. Den trenger bunn, glasur og lys.')},bruk:{kakebunn:legg('kakebunn'),glasur:legg('glasur'),lys:legg('lys')}},
    {navn:'Kafébord',x:440,y:480,r:33,bilde:()=>'bord',verb:()=>'Smak',se:()=>si('En kopp kakao og en bolle. Noen har tatt en bit.')},
    {x:440,y:414,r:14,bilde:()=>'stol'},
    {navn:'Theo',x:200,y:440,r:20,puster:1,bilde:()=>'theo',verb:()=>'Klapp',se(){Lyd('purr');si('Theo har mel på snuten. Hva har han gjort?')}},
    {navn:'Kringle',x:780,y:360,r:11,flat:1,naar:()=>!f('kringle'),bilde:()=>'kringle',verb:()=>'Ta',se(){sett('kringle');finn('kringle','En kringle på gulvet. Fem sekunder er ikke gått ennå!')}}
  ],
  hint(){
    if(har('kake'))return['ut','Kaka er ferdig!','Bruk kaka på døra.'];
    if(har('ose'))return['ose','Hva kan man ta med en øse?','Bruk øsa på melsekken.'];
    if(har('egg')||har('mel'))return['bolle','Alt til deigen skal i samme bolle.','Bruk egg og mel på bakebollen.'];
    if(f('eggi')&&f('meli')&&!f('deig'))return['deig','Finn først det som skal helt sist.','Melka er sist, og jordbærene er rett før. Hva er igjen?','Rekkefølgen er mel, smør, egg, jordbær og melk.'];
    if(har('deig'))return['ovn','Deig må stekes.','Bruk deigen på ovnen.'];
    if(f('inne')&&!f('bunn'))return['steke','To timer etter klokka to er klokka fire.','Så går det en halv time til. Da er klokka halv fem.'];
    if(har('ost'))return['mus','Hvem er glad i ost?','Gi osten til musa.'];
    if(f('ostut')&&!f('mus'))return['laby','Musa finner ikke fram alene.','Dra musa med fingeren. Begynn ved osten og se bakover.'];
    if(DELER.some(har))return['bord','Bunn, glasur og lys skal til kakebordet.','Bruk det på bordet midt i rommet.'];
    if(DELER.every(k=>f(k)))return['bygg','Plakaten henger opp ned.','Det øverste på plakaten er det nederste i kaka.','Pistasj, jordbær, krem, sjokolade, pistasj, sjokolade og krem.'];
    if(!f('forkle'))return['forkle','Bakeren gjemmer ting i lomma.','Let i forkleet oppe til venstre.'];
    if(!f('kjol'))return['kjol','Se på de røde bokstavene ved brødhylla.','Les de røde bokstavene ovenfra og ned.','Ordet er brød.'];
    if(!f('ost'))return['ost','Musa er sulten.','Ta osten under osteklokka.'];
    return['kasse','Hva koster tre lys til sammen?','Sju og sju og sju er tjueen.','Femti minus tjueen er tjueni.'];
  }
});
}
