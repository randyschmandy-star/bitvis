// Rom: Bakeriet.
// Løsning: forkle → nøkkel → kjøleskap → egg. Skuff → øse → melsekken → mel. Egg og mel i bollen, bland dobbelt så mye som i oppskrifta → deig → ovnen → kakebunn.
// Osteklokke → ost → musa → glasur. Kassa, betal 3 x 13 = 39 kroner → lys. Kakebunn, glasur og lys på kakebordet, bygg kaka som på plakaten → kake → døra.
{
const FASIT={egg:2,mel:1,smor:1,melk:2,baer:2},DOBBEL=Object.fromEntries(Object.entries(FASIT).map(([k,n])=>[k,2*n]));
const blande=()=>oppskrift({navn:'Bakebolle',intro:'Hvor mye skal oppi? Husk at kaka skal være dobbelt så stor!',fasit:DOBBEL,feil:'Det ble ikke riktig. Ta to ganger så mye av alt i oppskrifta.',ok(){sett('deig');Lyd('plask');finn('deig','Plopp, plopp! Deigen er ferdig.')}});
const betale=()=>mynter({navn:'Kasse',intro:'Ett lys koster tretten kroner. Du trenger tre lys. Hvor mye blir det?',pris:39,skilt:'3 lys à 13 kr',lite:'Det er for lite. Legg på mer.',mye:'Det er for mye. Ta bort litt.',ok(){sett('kasse');Lyd('apne');finn('lys','Pling! Takk for handelen. Her er tre kakelys.')}});
const DELER=['kakebunn','glasur','lys'];
const bygge=()=>lagkake({navn:'Kakebord',intro:'Bygg kaka nedenfra. Den skal bli som på plakaten.',riktig:'bkjbgkj',feil:'Ikke helt lik. Se på plakaten en gang til.',ok(){sett('kake');Lyd('seier');finn('kake','For en kake! Bursdagsbarnet venter utenfor døra.')}});
const legg=n=>function(){sett(n);mist(n);Lyd('bit');if(DELER.every(k=>f(k)))return bygge();si('Bra! Kaka trenger bunn, glasur og lys.')};
const bland=n=>function(){sett(n+'i');mist(n);Lyd('plask');if(f('eggi')&&f('meli'))return blande();si(n==='egg'?'Eggene er klare. Nå trengs det mel.':'Melet er klart. Nå trengs det egg.')};
ROMLISTE.push({
  id:'romningsrom-bakeri',sett:'bakeri',ver:2,navn:'Bakeriet',katt:'Theo',premie:'i_kake',ferdig:'Du kom deg ut med verdens fineste kake.',
  intro:'Bakeren slipper deg ikke ut før bursdagskaka er ferdig. Finn alt du trenger, og bak i vei!',velkommen:'Bursdagskaka må bli ferdig! Først da åpner bakeren døra.',
  start:()=>({x:180,y:285,v:1.6,sekk:[],valgt:null,f:{}}),
  vegg:[[40,32],[780,32],[780,92],[1060,92],[1060,538],[300,538],[300,490],[40,490]],
  ting:{kjolnokkel:{navn:'Nøkkelen',en:'en blå nøkkel'},egg:{navn:'Eggene',en:'fire egg'},ose:{navn:'Øsa',en:'en øse'},mel:{navn:'Melet',en:'mel'},deig:{navn:'Deigen',en:'kakedeig'},kakebunn:{navn:'Kakebunnen',en:'en kakebunn'},ost:{navn:'Osten',en:'en ostebit'},glasur:{navn:'Glasuren',en:'rosa glasur'},lys:{navn:'Lysene',en:'tre kakelys'},kake:{navn:'Kaka',en:'bursdagskaka'},kringle:{navn:'Kringla',en:'en kringle'}},
  objekter:[
    {navn:'Dør',x:44,y:285,w:16,h:100,foran:14,flat:1,dx:-4,naar:()=>!f('dor'),bilde:()=>'dor',verb:()=>'Bank på',feil:'Bakeren roper: Det der er ikke en bursdagskake!',se:()=>si('Bakeren roper: Er kaka ferdig snart?'),bruk:{kake(){mist('kake');vunnet()}}},
    {x:44,y:285,r:1,flat:1,dx:-4,bilde:()=>'apning',naar:()=>f('dor')},
    {navn:'Forkle',x:94,y:58,w:50,h:40,bilde:()=>'knagg',verb:()=>'Let',se(){if(f('forkle'))return si('Lomma er tom. Bare litt mel.');sett('forkle');finn('kjolnokkel','I lomma på forkleet lå det en kald, blå nøkkel.')}},
    {navn:'Brødhylle',x:210,y:54,w:126,h:36,bilde:()=>'hylle',verb:()=>'Lukt',se:()=>si('Ferske brød og boller. Det lukter himmelsk!')},
    {navn:'Kjøleskap',x:326,y:60,w:60,h:46,bilde:()=>f('kjol')?'kjoleskapApen':'kjoleskap',verb:()=>f('kjol')?'Se':'Åpne',feil:'Det passer ikke i låsen på kjøleskapet.',se:()=>si(f('kjol')?'Melk og en ensom agurk. Brr, så kaldt!':'Kjøleskapet er låst. Bakeren er redd for kaketyver.'),bruk:{kjolnokkel(){sett('kjol');mist('kjolnokkel');Lyd('apne');finn('egg','Klikk! I kjøleskapet lå det fire egg.')}}},
    {navn:'Ovn',x:426,y:62,w:72,h:50,bilde:()=>f('bunn')?'ovnVarm':'ovn',verb:()=>'Se',feil:'Det skal ikke stekes!',se:()=>si(f('bunn')?'Ovnen er fortsatt god og varm.':'Ovnen er varm og klar. Hva skal stekes?'),bruk:{deig(){sett('bunn');mist('deig');Lyd('surr');finn('kakebunn','Pling! Deigen ble til en gyllen kakebunn.')}}},
    {navn:'Bakebolle',x:524,y:60,w:66,h:46,bilde:()=>f('deig')?'bolle0':'bolle'+((f('meli')?1:0)+(f('eggi')?2:0)),verb:()=>f('eggi')&&f('meli')&&!f('deig')?'Bland':'Se',feil:'Det skal ikke i kaka!',se(){if(f('deig'))return si('Bollen er slikket ren. Var det deg?');if(f('eggi')&&f('meli'))return blande();si('En stor bolle til kakedeig. Den trenger egg og mel.')},bruk:{egg:bland('egg'),mel:bland('mel')}},
    {navn:'Kjevle',x:620,y:56,w:68,h:34,bilde:()=>'kjevle',verb:()=>'Rull',se:()=>si('Rull, rull, rull. Så flatt det ble!')},
    {navn:'Plakat',x:712,y:56,w:46,h:40,bilde:()=>'plakat',verb:()=>'Se',se(){ark(`<h1>Bursdagskake</h1>${kakeSvg('bkjbgkj')}`);si('Slik skal kaka se ut. Tell lagene nedenfra!')}},
    {navn:'Oppskriftsbok',x:836,y:118,w:56,h:42,bilde:()=>'oppskrift',verb:()=>'Les',se(){ark(`<h1>Kakedeig</h1>${visOppskrift(FASIT)}`);si('Dette blir en liten kake. Vi trenger en som er dobbelt så stor! Ta to ganger så mye av alt.')}},
    {navn:'Vask',x:926,y:120,w:68,h:44,bilde:()=>'vask',verb:()=>'Vask',se(){Lyd('plask');si('Rene hender er viktig når man baker.')}},
    {navn:'Melsekk',x:1018,y:126,r:24,bilde:()=>'melsekk',verb:()=>'Se',feil:'Det går ikke å ta mel med den.',se:()=>si(f('mel')?'Mel over alt. Atsjo!':'En stor sekk med mel. Jeg trenger noe å ta det med.'),bruk:{ose(){sett('mel');mist('ose');Lyd('bit');finn('mel','En hel øse med mel!')}}},
    {navn:'Kakedisk',x:1028,y:262,w:46,h:144,v:90,bilde:()=>'disk',verb:()=>'Se',se:()=>si('Smultringer, sjokoladekaker og små pakker. Alt er solgt.')},
    {navn:'Kasseapparat',x:1022,y:372,w:54,h:44,bilde:()=>f('kasse')?'kasseapparatApen':'kasseapparat',verb:()=>f('kasse')?'Se':'Betal',feil:'Kassa vil bare ha penger.',se(){f('kasse')?si('Skuffen er full av mynter.'):betale()}},
    {navn:'Kjøkkenvekt',x:1026,y:446,w:46,h:40,bilde:()=>'vekt',verb:()=>'Vei',se:()=>si('Hånda mi veier like mye som en bolle.')},
    {navn:'Skuff',x:936,y:504,w:68,h:42,bilde:()=>f('skuff')?'skuffApen':'skuff',verb:()=>f('skuff')?'Se':'Åpne',se(){if(f('skuff'))return si('Bare noen gafler og et sugerør.');sett('skuff');finn('ose','I skuffen lå det en øse.')}},
    {navn:'Osteklokke',x:842,y:508,r:22,bilde:()=>f('ost')?'osteklokkeTom':'osteklokke',verb:()=>f('ost')?'Se':'Ta',se(){if(f('ost'))return si('Bare noen smuler igjen.');sett('ost');finn('ost','En gul ostebit med hull i. Hvem elsker ost?')}},
    {navn:'Mus',x:738,y:512,r:16,puster:1,bilde:()=>f('mus')?'musGlad':'mus',verb:()=>'Hils',feil:'Musa rynker på nesen. Den vil ha ost.',se:()=>si(f('mus')?'Musa gumler så værhårene danser.':'Pip! Musa sitter på en glasurpose. Den er sulten.'),bruk:{ost(){sett('mus');mist('ost');Lyd('funn');finn('glasur','Pip, pip! Musa byttet glasuren mot osten.')}}},
    {navn:'Blomst',x:640,y:512,r:20,bilde:()=>'blomst',verb:()=>'Lukt',se:()=>si('En gul blomst. Den lukter kanel.')},
    {navn:'Kakebord',x:560,y:290,w:90,h:58,bilde:()=>f('kakebunn')&&!f('kake')?'kakebordKake':'kakebord',verb:()=>DELER.every(k=>f(k))&&!f('kake')?'Bygg':'Se',feil:'Det skal ikke på kaka!',se(){if(f('kake'))return si('Et par smuler ligger igjen på fatet.');if(DELER.every(k=>f(k)))return bygge();si('Her skal kaka stå. Den trenger bunn, glasur og lys.')},bruk:{kakebunn:legg('kakebunn'),glasur:legg('glasur'),lys:legg('lys')}},
    {navn:'Kafébord',x:440,y:480,r:33,bilde:()=>'bord',verb:()=>'Smak',se:()=>si('En kopp kakao og en bolle. Noen har tatt en bit.')},
    {x:440,y:414,r:14,bilde:()=>'stol'},
    {navn:'Theo',x:200,y:440,r:20,puster:1,bilde:()=>'theo',verb:()=>'Klapp',se(){Lyd('purr');si('Theo har mel på snuten. Hva har han gjort?')}},
    {navn:'Kringle',x:780,y:360,r:11,flat:1,naar:()=>!f('kringle'),bilde:()=>'kringle',verb:()=>'Ta',se(){sett('kringle');finn('kringle','En kringle på gulvet. Fem sekunder er ikke gått ennå!')}}
  ],
  hint(){
    if(har('kake'))return['ut','Kaka er ferdig!','Bruk kaka på døra.'];
    if(har('kjolnokkel'))return['kjol','Nøkkelen er iskald.','Bruk nøkkelen på kjøleskapet.'];
    if(har('ose'))return['ose','Hva kan man ta med en øse?','Bruk øsa på melsekken.'];
    if(har('egg')||har('mel'))return['bolle','Alt til deigen skal i samme bolle.','Bruk egg og mel på bakebollen.'];
    if(f('eggi')&&f('meli')&&!f('deig'))return['deig','Oppskrifta står i en bok.','Les i oppskriftsboka, og tell hver ting.','Fire egg, to mel, to smør, fire melk og fire jordbær.'];
    if(har('deig'))return['ovn','Deig må stekes.','Bruk deigen på ovnen.'];
    if(har('ost'))return['mus','Hvem er glad i ost?','Gi osten til musa.'];
    if(DELER.some(har))return['bord','Bunn, glasur og lys skal til kakebordet.','Bruk det på bordet midt i rommet.'];
    if(DELER.every(k=>f(k)))return['bygg','Plakaten viser hvordan kaka skal bli.','Se på plakaten, og begynn med det nederste laget.','Sjokolade, krem, jordbær, sjokolade, pistasj, krem og jordbær.'];
    if(!f('forkle'))return['forkle','Bakeren gjemmer ting i lomma.','Let i forkleet oppe til venstre.'];
    if(!f('skuff'))return['skuff','Har du sett i skuffen?','Åpne skuffen nederst til høyre.'];
    if(!f('ost'))return['ost','Musa er sulten.','Ta osten under osteklokka.'];
    return['kasse','Lysene må betales.','Gå til kasseapparatet.','Tretten og tretten og tretten blir trettini.','Tjue, ti, fem og fire enere blir trettini.'];
  }
});
}
