// Rom: Lekebutikken.
// Løsning, skinner: klossene, bygg tårnet → mynt → automat → batteri → roboten, styr den → skinnebit → hullet i togbanen.
// Toget: ballbasseng → liten nøkkel → dukkehus, dyrene på riktig plass → lapp → kassa, 6+6+3=15 → trekknøkkel → toget. Kjør → pakke → dørnøkkel → døra.
{
const bane=document.createElementNS('http://www.w3.org/2000/svg','path');bane.setAttribute('d','M470 190H650Q740 190 740 280V310Q740 400 650 400H470Q380 400 380 310V280Q380 190 470 190Z');
const LEN=bane.getTotalLength(),FART=150;let hjemme=0;for(let s=0,b=1e9;s<LEN;s+=2){const p=bane.getPointAtLength(s),d=Math.hypot(p.x-527,p.y-400);if(d<b){b=d;hjemme=s}}
let avgang=0,tuter=0;
const paaBanen=(s,n)=>{s=(s%LEN+LEN)%LEN;const p=bane.getPointAtLength(s),q=bane.getPointAtLength((s+3)%LEN);bilde(n,p.x,p.y,Math.atan2(q.y-p.y,q.x-p.x)*180/Math.PI)};
const DYR={bamse:'Bamsen',kanin:'Kaninen',and:'Anda',katt:'Katten'};
const vare=n=>`<img src="${url(n)}" alt="" style="width:calc(116*var(--u));height:auto;max-width:none;max-height:none">`;
const kassa=()=>sifferlas({navn:'Kasseapparat',knapp:'Betal',intro:f('lapp')?'To dukker og en ball. Hvor mye koster det til sammen?':'Kassa vil vite hva alt koster. Men hva skal kjøpes?',over:f('lapp')?regnebilder(['{d} + {d} + {b}'],{d:vare('prisdukke'),b:vare('prisball')}):'',kode:[1,5],feil:()=>f('lapp')?'Det stemmer ikke. Se på prislappene og regn sammen.':'Nei. Jeg må vite hva som skal kjøpes først.',ok(){sett('kasse');Lyd('funn');finn('trekknokkel','Pling! Femten kroner stemmer. I skuffen lå det en trekknøkkel.')}});
const styr=()=>robotkode({intro:'Lag en vei med pilene, så henter roboten skinnebiten. Trykk Kjør når du er klar.',brett:['R..#.','.#...','...#K'],maks:8,bildeR:'robotGar',bildeK:'i_skinnebit',krasj:'Dunk! Der var det en vegg. Se på pilene en gang til.',ikkeframme:'Roboten kom ikke helt fram. Den trenger flere piler.',ok(){sett('hentet');Lyd('surr');finn('skinnebit','Bip bop! Roboten hentet en skinnebit til deg.')}});
ROMLISTE.push({
  id:'romningsrom-leke',sett:'leke',ver:2,navn:'Lekebutikken',katt:'Tiko',premie:'prisbamse',ferdig:'Du kom deg ut av lekebutikken.',
  intro:'Butikken er stengt, og du er fortsatt inne! Lek deg fram til nøkkelen.',velkommen:'Butikken er stengt, og døra er låst. Kanskje toget kan hjelpe?',
  start:()=>({x:260,y:290,v:1.6,sekk:[],valgt:null,f:{},siffer:[0,0],hus:['katt','bamse','kanin','and']}),
  vegg:[[30,32],[1070,32],[1070,538],[30,538]],
  ting:{mynt:{navn:'Mynten',en:'en mynt'},batteri:{navn:'Batteriet',en:'et batteri'},skinnebit:{navn:'Skinnebiten',en:'en skinnebit'},lekenokkel:{navn:'Den lille nøkkelen',en:'en liten nøkkel'},lapp:{navn:'Lappen',en:'en lapp'},trekknokkel:{navn:'Trekknøkkelen',en:'en trekknøkkel'},and:{navn:'Badeanda',en:'en badeand'},dornokkel:{navn:'Dørnøkkelen',en:'dørnøkkelen'}},
  objekter:[
    {navn:'Skinner',x:560,y:190,w:58,h:36,flat:1,bilde:()=>f('skinne')?'skinne':'hull',verb:()=>'Se',feil:'Det er ikke en skinne.',se:()=>si(f('skinne')?'Nå er togbanen hel igjen.':'Her mangler det en bit av togbanen.'),bruk:{skinnebit(){sett('skinne');mist('skinnebit');Lyd('bit');si(f('trekk')?'Klikk! Banen er hel. Nå kan toget kjøre!':'Klikk! Banen er hel. Men toget må trekkes opp.')}}},
    {navn:'Dør',x:34,y:285,w:16,h:100,foran:14,flat:1,dx:-4,naar:()=>!f('dor'),bilde:()=>'dor',verb:()=>'Åpne',feil:'Den passer ikke i døra.',se:()=>si('Døra er låst. Ute er det blitt kveld.'),bruk:{dornokkel(){mist('dornokkel');vunnet()}}},
    {x:34,y:285,r:1,flat:1,dx:-4,bilde:()=>'apning',naar:()=>f('dor')},
    {navn:'Kasse',x:150,y:108,w:62,h:122,bilde:()=>f('kasse')?'diskApen':'disk',verb:()=>f('kasse')?'Se':'Trykk',feil:'Kassa vil bare ha tall.',se(){f('kasse')?si('Takk for handelen! Kom snart igjen.'):kassa()},bruk:{lapp(){sett('lapp');mist('lapp');kassa()}}},
    {navn:'Lekehylle',x:290,y:58,w:156,h:42,bilde:()=>'hylle',verb:()=>'Se',se:()=>si('Bamser, puslespill og gaver. Alt på hylla er solgt.')},
    {navn:'Ball',x:430,y:64,w:46,h:40,bilde:()=>'prisball',verb:()=>'Se',se:()=>si('En stripete ball. Den koster tre kroner.')},
    {navn:'Bil',x:530,y:64,w:56,h:38,bilde:()=>'prisbil',verb:()=>'Se',se:()=>si('En grønn bil. Den koster fem kroner.')},
    {navn:'Bamse',x:626,y:68,w:46,h:48,bilde:()=>'prisbamse',verb:()=>'Se',se:()=>si('En myk bamse. Den koster fire kroner.')},
    {navn:'Dukke',x:712,y:68,w:42,h:48,bilde:()=>'prisdukke',verb:()=>'Se',se:()=>si('En dukke med gult hår. Den koster seks kroner.')},
    {navn:'Automat',x:804,y:68,w:58,h:56,bilde:()=>'automat',verb:()=>'Drei',feil:'Automaten vil bare ha mynter.',se:()=>si(f('automat')?'Automaten er tom for batterier.':'Automaten vil ha en mynt.'),bruk:{mynt(){sett('automat');mist('mynt');Lyd('surr');finn('batteri','Rasle, rasle! Ut kom en kule med et batteri.')}}},
    {navn:'Ballonger',x:890,y:72,r:26,bilde:()=>'ballonger',verb:()=>'Se',se:()=>si('Tre ballonger. Ikke stikk hull på dem!')},
    {navn:'Drage',x:966,y:78,w:44,h:66,bilde:()=>'drage',verb:()=>'Se',se:()=>si('En drage med lang hale. Den venter på vind.')},
    {navn:'Dukkehus',x:1012,y:194,w:98,h:76,bilde:()=>f('husOpp')?'dukkehusApent':'dukkehus',verb:()=>f('hus')?'Se':f('husOpp')?'Ordne':'Åpne',feil:'Det passer ikke i låsen på dukkehuset.',se(){if(f('hus'))return si('Alle dyrene bor på riktig plass.');if(!f('husOpp'))return si('Dukkehuset er låst med en bitte liten lås.');this.ordne()},
      ordne(){bytteplass({navn:'Dukkehuset',intro:'Anda bor rett under bamsen. Katten bor nederst til høyre. Hvem bor hvor?',forklaring:'<p>Anda bor rett under bamsen.<br>Katten bor nederst til høyre.</p>',klasse:'hus',rekke:S.hus,riktig:['bamse','kanin','and','katt'],vis:d=>`<img src="${url('d_'+d)}" alt="">`,navnPaa:d=>DYR[d],feil:'Noen bor feil. Trykk på to dyr for å bytte plass.',ok(){sett('hus');Lyd('apne');finn('lapp','Alle er hjemme! På loftet lå det en lapp: To dukker og en ball.')}})},
      bruk:{lekenokkel(){sett('husOpp');mist('lekenokkel');Lyd('apne');this.ordne()}}},
    {navn:'Esker',x:1022,y:300,w:78,h:46,bilde:()=>'esker',verb:()=>'Se',se:()=>si('Et puslespill med tusen biter. Det får vente.')},
    {navn:'Ballbasseng',x:985,y:452,r:62,bilde:()=>'ballbasseng',verb:()=>'Let',feil:'Ikke kast ting i ballbassenget!',se(){if(f('basseng'))return si('Bare baller igjen. Mange baller!');ballbasseng({intro:'Skyv ballene til side. Ligger det noe under?',bilde:'i_lekenokkel',ok(){sett('basseng');finn('lekenokkel','En bitte liten nøkkel under ballene! Hvem har en så liten lås?')}})}},
    {navn:'Robot',x:830,y:488,w:58,h:48,bilde:()=>f('robot')?'robotGar':'robot',verb:()=>f('robot')&&!f('hentet')?'Styr':'Se',feil:'Bip? Roboten trenger strøm.',se(){if(f('hentet'))return si('Bip bop! Takk for turen!');if(f('robot'))return styr();si('Roboten står stille. Den er tom for strøm.')},bruk:{batteri(){sett('robot');mist('batteri');Lyd('surr');styr()}}},
    {navn:'Dukkevogn',x:740,y:490,w:42,h:52,bilde:()=>'dukkevogn',verb:()=>'Se',se:()=>si('Hysj! Dukka sover. La den være i fred.')},
    {navn:'Tromme',x:654,y:500,r:23,bilde:()=>'tromme',verb:()=>'Spill',se(){Lyd('steg');si('Bom, bom! Kunden vil ha trommen, men ikke pappaen.')}},
    {navn:'Gyngehest',x:572,y:484,w:36,h:62,bilde:()=>'hest',verb:()=>'Gyng',se:()=>si('Hopp, hopp! Hesten gynger i vei.')},
    {navn:'Klosser',x:464,y:498,w:82,h:50,bilde:()=>'klosser',verb:()=>'Bygg',se(){if(f('klosser'))return si('Tårnet står støtt. Ikke pust på det!');taarn({navn:'Byggeklosser',intro:'Flytt hele tårnet til stanga til høyre. En stor kloss kan aldri ligge på en liten.',n:3,feil:'En stor kloss kan ikke ligge på en liten.',ok(){sett('klosser');finn('mynt','For et tårn! Under klossene lå det en mynt.')}})}},
    {navn:'Badeand',x:374,y:500,r:12,flat:1,naar:()=>!f('and'),bilde:()=>'and',verb:()=>'Ta',se(){sett('and');finn('and','Kvakk! En gul badeand.')}},
    {navn:'Snurrebass',x:290,y:496,r:16,bilde:()=>'snurrebass',verb:()=>'Snurr',se:()=>si('Svisj! Den snurrer og snurrer og velter.')},
    {navn:'Tiko',x:200,y:484,r:20,puster:1,bilde:()=>'tiko',verb:()=>'Klapp',se(){Lyd('purr');si('Tiko maler. Kanskje katten vil kjøpe en lekemus?')}},
    {navn:'Klosser',x:88,y:492,w:82,h:50,bilde:()=>'klosser',verb:()=>'Se',se:()=>si('Noen har bygget et slott her.')},
    {navn:'Tunnel',x:740,y:295,w:62,h:104,verb:()=>'Kikk',se:()=>si(f('tog')?'Tunnelen er tom nå.':'Det ligger en pakke langt inni tunnelen! Jeg når den ikke.')},
    {navn:'Tog',x:558,y:400,w:136,h:28,foran:4,verb:()=>f('pakke')?'Se':f('tog')?'Ta':f('trekk')&&f('skinne')?'Kjør':'Se',feil:'Toget bruker ikke sånt. Det må trekkes opp.',
      se(){if(avgang)return si('Vent litt, toget kjører!');if(f('pakke'))return si('Tut, tut! Bra kjørt.');if(f('tog')){sett('pakke');finn('dornokkel','I pakken lå dørnøkkelen!');return}
        if(!f('trekk'))return si('Toget står stille. Det har et hull til en trekknøkkel.');if(!f('skinne'))return si('Toget brummer. Men banen er ikke hel.');sett('tog');avgang=performance.now();Lyd('tog');si('Tut, tut! Toget kjører!')},
      bruk:{trekknokkel(){sett('trekk');mist('trekknokkel');Lyd('surr');si(f('skinne')?'Rrrt! Toget er trukket opp. Trykk på toget for å kjøre!':'Rrrt! Toget er trukket opp. Men banen mangler en bit.')}}}
  ],
  klargjor(){avgang=0},
  tegnOver(c,t){
    let s=0;if(avgang){s=(performance.now()-avgang)/1000*FART;if(s>tuter+LEN/3){tuter=s;Lyd('tog')}if(s>=LEN){s=0;avgang=0;tuter=0;Lyd('funn');si('Toget er tilbake. Det ligger en pakke i vogna!')}}
    paaBanen(hjemme+s-66,f('tog')&&!f('pakke')&&(!avgang||s>LEN*.72)?'vognPakke':'vogn');paaBanen(hjemme+s,'lok');bilde('tunnel',740,295)},
  hint(){
    if(har('dornokkel'))return['ut','Du har dørnøkkelen!','Bruk dørnøkkelen på døra.'];
    if(f('tog')&&!f('pakke'))return['pakke','Toget hentet noe i tunnelen.','Gå til toget og ta pakken.'];
    if(f('trekk')&&f('skinne'))return['kjor','Toget er klart!','Gå til toget og trykk Kjør.'];
    if(har('mynt'))return['mynt','Hvor kan man putte en mynt?','Bruk mynten på den røde automaten.'];
    if(har('batteri'))return['batteri','Hvem i butikken trenger strøm?','Bruk batteriet på roboten.'];
    if(f('robot')&&!f('hentet'))return['program','Tell rutene før roboten må svinge.','Hele veien er: høyre, høyre, ned, høyre, høyre, ned.'];
    if(har('skinnebit'))return['skinne','Biten hører til i togbanen.','Bruk skinnebiten på hullet med spørsmålstegn.'];
    if(har('lekenokkel'))return['hus','Nøkkelen er bitte liten. Hvem har en liten lås?','Bruk nøkkelen på det lilla dukkehuset.'];
    if(f('husOpp')&&!f('hus'))return['dyr','Begynn med katten. Den bor nederst til høyre.','Bamsen bor over anda, og kaninen får rommet som er igjen.'];
    if(har('lapp')||f('lapp')&&!f('kasse'))return['kasse','Lappen er til kassa.','En dukke koster seks kroner, og ballen koster tre.','Seks pluss seks pluss tre er femten.'];
    if(har('trekknokkel'))return['trekk','Hva må trekkes opp for å gå?','Bruk trekknøkkelen på toget.'];
    if(!f('klosser'))return['klosser','Noen må bygge et tårn.','Flytt den minste klossen til høyre først.','Så går den mellomste til midten, og den minste oppå den.'];
    return['basseng','Noe lite er gjemt under mange baller.','Let i ballbassenget.'];
  }
});
}
