// Rom: Lekebutikken.
// Løsning: dukkevogn → liten nøkkel → dukkehus, dyrene på riktig plass → trekknøkkel → roboten → handleliste → kassa 3+5+4=12 → mynt → automat → batteri → toget.
// Ballbasseng → skinnebit → hullet i togbanen. Toget kjører → pakke → dørnøkkel → døra.
{
const bane=document.createElementNS('http://www.w3.org/2000/svg','path');bane.setAttribute('d','M470 190H650Q740 190 740 280V310Q740 400 650 400H470Q380 400 380 310V280Q380 190 470 190Z');
const LEN=bane.getTotalLength(),FART=150;let hjemme=0;for(let s=0,b=1e9;s<LEN;s+=2){const p=bane.getPointAtLength(s),d=Math.hypot(p.x-527,p.y-400);if(d<b){b=d;hjemme=s}}
let avgang=0,tuter=0;
const paaBanen=(s,n)=>{s=(s%LEN+LEN)%LEN;const p=bane.getPointAtLength(s),q=bane.getPointAtLength((s+3)%LEN);bilde(n,p.x,p.y,Math.atan2(q.y-p.y,q.x-p.x)*180/Math.PI)};
const DYR={bamse:'Bamsen',kanin:'Kaninen',and:'Anda',katt:'Katten'};
const kassa=()=>sifferlas({navn:'Kasseapparat',knapp:'Betal',intro:f('liste')?'Hva koster ball, bil og bamse til sammen?':'Kassa vil vite hva alt koster. Men hva skal kjøpes?',over:f('liste')?`<img class="lapp" src="${url('i_liste')}" alt="Ball, bil og bamse">`:'',kode:[1,2],feil:()=>f('liste')?'Det stemmer ikke. Se på prislappene og regn sammen.':'Nei. Jeg trenger en handleliste først.',ok(){sett('kasse');mist('liste');Lyd('funn');finn('mynt','Pling! Tolv kroner stemmer. Kassa ga deg en mynt!')}});
ROMLISTE.push({
  id:'romningsrom-leke',sett:'leke',navn:'Lekebutikken',katt:'Tiko',premie:'prisbamse',ferdig:'Du kom deg ut av lekebutikken.',
  intro:'Butikken er stengt, og du er fortsatt inne! Lek deg fram til nøkkelen.',velkommen:'Butikken er stengt, og døra er låst. Kanskje toget kan hjelpe?',
  start:()=>({x:260,y:290,v:1.6,sekk:[],valgt:null,f:{},siffer:[0,0],hus:['bamse','and','kanin','katt']}),
  klargjor(){avgang=0},
  vegg:[[30,32],[1070,32],[1070,538],[30,538]],
  ting:{lekenokkel:{navn:'Den lille nøkkelen',en:'en liten nøkkel'},trekknokkel:{navn:'Trekknøkkelen',en:'en trekknøkkel'},liste:{navn:'Handlelista',en:'en handleliste'},mynt:{navn:'Mynten',en:'en mynt'},batteri:{navn:'Batteriet',en:'et batteri'},skinnebit:{navn:'Skinnebiten',en:'en skinnebit'},and:{navn:'Badeanda',en:'en badeand'},dornokkel:{navn:'Dørnøkkelen',en:'dørnøkkelen'}},
  objekter:[
    {navn:'Skinner',x:560,y:190,w:58,h:36,flat:1,bilde:()=>f('skinne')?'skinne':'hull',verb:()=>'Se',feil:'Det er ikke en skinne.',se:()=>si(f('skinne')?'Nå er togbanen hel igjen.':'Her mangler det en bit av togbanen.'),bruk:{skinnebit(){sett('skinne');mist('skinnebit');Lyd('bit');si(f('batteri')?'Klikk! Banen er hel. Nå kan toget kjøre!':'Klikk! Banen er hel. Men toget mangler strøm.')}}},
    {navn:'Dør',x:34,y:285,w:16,h:100,foran:14,flat:1,dx:-4,naar:()=>!f('dor'),bilde:()=>'dor',verb:()=>'Åpne',feil:'Den passer ikke i døra.',se:()=>si('Døra er låst. Ute er det blitt kveld.'),bruk:{dornokkel(){mist('dornokkel');vunnet()}}},
    {x:34,y:285,r:1,flat:1,dx:-4,bilde:()=>'apning',naar:()=>f('dor')},
    {navn:'Kasse',x:150,y:108,w:62,h:122,bilde:()=>f('kasse')?'diskApen':'disk',verb:()=>f('kasse')?'Se':'Trykk',feil:'Kassa vil bare ha tall.',se(){if(f('kasse'))return si('Takk for handelen! Kom snart igjen.');if(har('liste')){sett('liste')}kassa()},bruk:{liste(){sett('liste');kassa()}}},
    {navn:'Lekehylle',x:290,y:58,w:156,h:42,bilde:()=>'hylle',verb:()=>'Se',se:()=>si('Bamser, puslespill og gaver. Alt på hylla er solgt.')},
    {navn:'Ball',x:430,y:64,w:46,h:40,bilde:()=>'prisball',verb:()=>'Se',se:()=>si('En stripete ball. Den koster tre kroner.')},
    {navn:'Bil',x:530,y:64,w:56,h:38,bilde:()=>'prisbil',verb:()=>'Se',se:()=>si('En grønn bil. Den koster fem kroner.')},
    {navn:'Bamse',x:626,y:68,w:46,h:48,bilde:()=>'prisbamse',verb:()=>'Se',se:()=>si('En myk bamse. Den koster fire kroner.')},
    {navn:'Dukke',x:712,y:68,w:42,h:48,bilde:()=>'prisdukke',verb:()=>'Se',se:()=>si('En dukke med gult hår. Den koster seks kroner.')},
    {navn:'Automat',x:804,y:68,w:58,h:56,bilde:()=>'automat',verb:()=>'Drei',feil:'Automaten vil bare ha mynter.',se:()=>si(f('automat')?'Automaten er tom for batterier.':'Automaten vil ha en mynt.'),bruk:{mynt(){sett('automat');mist('mynt');Lyd('surr');finn('batteri','Rasle, rasle! Ut kom en kule med et batteri.')}}},
    {navn:'Ballonger',x:890,y:72,r:26,bilde:()=>'ballonger',verb:()=>'Se',se:()=>si('Tre ballonger. Ikke stikk hull på dem!')},
    {navn:'Drage',x:966,y:78,w:44,h:66,bilde:()=>'drage',verb:()=>'Se',se:()=>si('En drage med lang hale. Den venter på vind.')},
    {navn:'Dukkehus',x:1012,y:194,w:98,h:76,bilde:()=>f('husOpp')?'dukkehusApent':'dukkehus',verb:()=>f('hus')?'Se':f('husOpp')?'Ordne':'Åpne',feil:'Det passer ikke i låsen på dukkehuset.',
      se(){if(f('hus'))return si('Alle dyrene bor på riktig plass.');if(!f('husOpp'))return si('Dukkehuset er låst med en bitte liten lås.');this.ordne()},
      ordne(){bytteplass({navn:'Dukkehuset',intro:'Katten bor rett over anda. Kaninen bor øverst til høyre. Hvem bor hvor?',forklaring:'<p>Katten bor rett over anda.<br>Kaninen bor øverst til høyre.</p>',klasse:'hus',rekke:S.hus,riktig:['katt','kanin','and','bamse'],vis:d=>`<img src="${url('d_'+d)}" alt="">`,navnPaa:d=>DYR[d],feil:'Noen bor feil. Trykk på to dyr for å bytte plass.',ok(){sett('hus');Lyd('apne');finn('trekknokkel','Alle er hjemme! På loftet lå det en trekknøkkel.')}})},
      bruk:{lekenokkel(){sett('husOpp');mist('lekenokkel');Lyd('apne');this.ordne()}}},
    {navn:'Esker',x:1022,y:300,w:78,h:46,bilde:()=>'esker',verb:()=>'Se',se:()=>si('Et puslespill med tusen biter. Det får vente.')},
    {navn:'Ballbasseng',x:985,y:452,r:62,bilde:()=>'ballbasseng',verb:()=>'Let',feil:'Ikke kast ting i ballbassenget!',se(){if(f('basseng'))return si('Bare baller igjen. Mange baller!');ballbasseng({intro:'Skyv ballene til side. Ligger det noe under?',bilde:'i_skinnebit',ok(){sett('basseng');finn('skinnebit','En skinnebit under ballene! Hvor mangler den?')}})}},
    {navn:'Robot',x:830,y:488,w:58,h:48,bilde:()=>f('robot')?'robotGar':'robot',verb:()=>'Se',feil:'Bip? Roboten trenger noe til å trekke den opp.',se:()=>si(f('robot')?'Bip bop! Takk for hjelpen!':'Roboten står stille. Den har et rart hull i magen.'),bruk:{trekknokkel(){sett('robot');mist('trekknokkel');Lyd('surr');finn('liste','Bip bop! Roboten ga deg en handleliste: ball, bil og bamse.')}}},
    {navn:'Dukkevogn',x:740,y:490,w:42,h:52,bilde:()=>f('vogn')?'dukkevognTom':'dukkevogn',verb:()=>f('vogn')?'Se':'Løft',se(){if(f('vogn'))return si('Hysj! Dukka sover.');sett('vogn');finn('lekenokkel','Under teppet lå det en liten nøkkel. Hysj, dukka sover!')}},
    {navn:'Tromme',x:654,y:500,r:23,bilde:()=>'tromme',verb:()=>'Spill',se(){Lyd('steg');si('Bom, bom! Kunden vil ha trommen, men ikke pappaen.')}},
    {navn:'Gyngehest',x:572,y:484,w:36,h:62,bilde:()=>'hest',verb:()=>'Gyng',se:()=>si('Hopp, hopp! Hesten gynger i vei.')},
    {navn:'Klosser',x:464,y:498,w:82,h:50,bilde:()=>'klosser',verb:()=>'Bygg',se:()=>si('Du bygger et tårn. Pang, der falt det!')},
    {navn:'Badeand',x:374,y:500,r:12,flat:1,naar:()=>!f('and'),bilde:()=>'and',verb:()=>'Ta',se(){sett('and');finn('and','Kvakk! En gul badeand.')}},
    {navn:'Snurrebass',x:290,y:496,r:16,bilde:()=>'snurrebass',verb:()=>'Snurr',se:()=>si('Svisj! Den snurrer og snurrer og velter.')},
    {navn:'Tiko',x:200,y:484,r:20,puster:1,bilde:()=>'tiko',verb:()=>'Klapp',se(){Lyd('purr');si('Tiko maler. Kanskje katten vil kjøpe en lekemus?')}},
    {navn:'Klosser',x:88,y:492,w:82,h:50,bilde:()=>'klosser',verb:()=>'Se',se:()=>si('Noen har bygget et slott her.')},
    {navn:'Tunnel',x:740,y:295,w:62,h:104,verb:()=>'Kikk',se:()=>si(f('tog')?'Tunnelen er tom nå.':'Det ligger en pakke langt inni tunnelen! Jeg når den ikke.')},
    {navn:'Tog',x:558,y:400,w:136,h:28,foran:4,verb:()=>f('pakke')?'Se':f('tog')?'Ta':f('batteri')&&f('skinne')?'Kjør':'Se',feil:'Toget bruker ikke sånt. Det trenger strøm.',
      se(){if(avgang)return si('Vent litt, toget kjører!');if(f('pakke'))return si('Tut, tut! Bra kjørt.');if(f('tog')){sett('pakke');finn('dornokkel','I pakken lå dørnøkkelen!');return}
        if(!f('batteri'))return si('Toget står stille. Det trenger et batteri.');if(!f('skinne'))return si('Toget brummer. Men banen er ikke hel.');sett('tog');avgang=performance.now();Lyd('tog');si('Tut, tut! Toget kjører!')},
      bruk:{batteri(){sett('batteri');mist('batteri');Lyd('bit');si(f('skinne')?'Nå har toget strøm. Trykk på toget for å kjøre!':'Toget brummer! Men banen mangler en bit.')}}}
  ],
  tegnOver(c,t){
    let s=0;if(avgang){s=(performance.now()-avgang)/1000*FART;if(s>tuter+LEN/3){tuter=s;Lyd('tog')}if(s>=LEN){s=0;avgang=0;tuter=0;Lyd('funn');si('Toget er tilbake. Det ligger en pakke i vogna!')}}
    paaBanen(hjemme+s-66,f('tog')&&!f('pakke')&&(!avgang||s>LEN*.72)?'vognPakke':'vogn');paaBanen(hjemme+s,'lok');bilde('tunnel',740,295)},
  hint(){
    if(har('dornokkel'))return['ut','Du har dørnøkkelen!','Bruk dørnøkkelen på døra.'];
    if(f('tog')&&!f('pakke'))return['pakke','Toget hentet noe i tunnelen.','Gå til toget og ta pakken.'];
    if(f('batteri')&&f('skinne'))return['kjor','Toget er klart!','Gå til toget og trykk Kjør.'];
    if(har('lekenokkel'))return['hus','Nøkkelen er bitte liten. Hvem har en liten lås?','Bruk nøkkelen på det lilla dukkehuset.'];
    if(har('trekknokkel'))return['robot','Noen må trekkes opp for å gå.','Bruk trekknøkkelen på roboten.'];
    if(har('liste')||f('liste')&&!f('kasse'))return['kasse','Lista viser tre leker. Hva koster de?','Ball, bil og bamse har prislapper. Legg sammen, og slå det inn i kassa.','Tre pluss fem pluss fire er tolv.'];
    if(har('mynt'))return['mynt','Hvor kan man putte en mynt?','Bruk mynten på den røde automaten.'];
    if(har('batteri'))return['batteri','Hva i rommet trenger strøm?','Bruk batteriet på toget.'];
    if(har('skinnebit'))return['skinne','Biten hører til i togbanen.','Bruk skinnebiten på hullet med spørsmålstegn.'];
    if(f('husOpp')&&!f('hus'))return['dyr','Begynn med kaninen. Den bor øverst til høyre.','Sett katten rett over anda. Bamsen får rommet som er igjen.'];
    if(!f('vogn'))return['vogn','Har du sett til dukka?','Løft på teppet i dukkevogna.'];
    return['basseng','Hvor kan en skinnebit gjemme seg?','Let under ballene i ballbassenget.'];
  }
});
}
