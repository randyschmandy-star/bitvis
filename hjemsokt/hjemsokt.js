/* Bane: Hjemsøkt, november 1895.
LØSNING (RØPER ALT)
 1 Notestativet: melodien E G A G E D C, og i speilskrift: fra slutt til begynnelse. Klokkebrettet: C D E G A G E. Garderoben åpnes: pastillesken og et lysbilde.
 2 Lysbildet i lanternen: snu det rett vei, og strekene på glasset og tapetet blir 372. Kofferten: doktorens monokkel og apotekerens bok.
 3 Orgelet: trekk i register 1, 2, 4 og 6, så bare 4 og 6 står ute. Nøkkel til den røde kommoden: åndehjerte uten linse. Monokkel + hjerte.
 4 Åndebrettet staver SVIKT. Det åpner kista: viserne til gulvuret.
 5 Husboka på skrivebordet gir fire tider: 8.30, 9.15, 9.45, 10.15. Uret viser hvem som var hvor.
 6 9.45 forteller fru Gjerde om brevet i fyrfatet. Sukkerklypa fra teserviset: telegrammet.
 7 Vekta på baren: ni pastiller, to veiinger (3 mot 3, så 1 mot 1). Dråpene: blå ingenting, rød gul, klar hvit = stormhatt etter boka.
 8 10.15: Lerka. Direktør Falck, stormhatt i en pastill, hun ville forlate ham. */
const SANG=['E','G','A','G','E','D','C'],TIDER={510:'apotek',555:'sofa',585:'te',615:'sang'};
const arkMed=(t,...x)=>ark(t,papir(...x.map(y=>typeof y==='string'?el('p',{},y):y)));
const liste=(...x)=>el('ul',{style:'margin:0 0 14px;padding-left:1.2em'},...x.map(t=>el('li',{},t)));
const lesNoter=()=>arkMed('Noten',notelinje(SANG),'Lerkas vise. Slik sang hun den mens hun levde.',el('p',{},el('span',{class:'speilvendt'},'De døde synger fra slutt til begynnelse.')));
const lesBok=()=>arkMed('Apotekerens bok','Tre planter jeg aldri selger uten resept, og hvordan man finner dem igjen med dråpene mine:',liste('Hver av dem slår ut på nøyaktig to av de tre dråpene.','Revebjelle bryr seg aldri om de røde.','Belladonna lar de klare være klare.','Stormhatt rører ikke de blå.','Rent sukker slår ikke ut på noe.'),'Doktor Brun har alle tre i veska si. Jeg har bedt ham låse den.','Lerka får ti pastiller til hver konsert, og hun tar alltid én før tredje vers. E. Lie.');
const lesTelegram=()=>arkMed('Det brente telegrammet','… KØBENHAVN 12 NOV …','… TILBYDER DEM FAST PLASS … REIS I MORGEN TIDLIG …','… SI INGENTING TIL FALCK FØR DE ER OM BORD …','Resten er aske.');
const lesHusbok=()=>arkMed('Fru Gjerdes husbok, 13. november 1894','Åpnet dørene klokka sju. Tåke. Fullt hus likevel.',liste('Apotekeren kom til Lerka med pastiller halvannen time etter at jeg åpnet.','Doktoren sovnet i sofaen tre kvarter etter apotekeren.','Lerka begynte på den siste visen en time etter at doktoren sovnet.','Teen bar jeg inn midt mellom doktoren og visen. Ingen rørte den.'),'Siden har ingen stilt det store uret. Jeg tok av viserne selv og ga dem til Lerka i kista hennes.');
const PLATER=[["The Lark’s Last Waltz", "Madame Mørk’s Salon Trio"], ["Frost on the Keys", "The Quiet Congregation"], ["Galop for the Dead", "Kapellmester Krull & The Midnight Pit"]];
const rolig=matchMedia('(prefers-reduced-motion:reduce)').matches;

// Hvem som sto hvor. n er plassen i gjenferd.webp, tekst er det de sier
const SCENER={
apotek:{hva:'Halv ni. Kulda kommer først, så stemmene.',folk:[
  {id:'lie',navn:'Apoteker Lie',n:4,x:428,y:268,t:['«Ti pastiller mot heshet. Jeg veide dem selv, og alle ti veide akkurat det samme.»','«Jeg har spurt om hun vil gifte seg med meg. Hun sa nei, men hun sa det pent.»']},
  {id:'lerka1',navn:'Lerka',n:0,x:392,y:240,t:['«Takk, Elias. Jeg tar én før tredje vers, som alltid.»','«Ikke se så trist ut. I morgen ser alt annerledes ut.»']},
  {id:'gjerde1',navn:'Fru Gjerde',n:3,x:548,y:296,t:['«Hun skylder meg for tre uker. Jeg skal nok få pengene mine.»']}]},
sofa:{hva:'Kvart over ni. Noen snorker.',folk:[
  {id:'brun1',navn:'Doktor Brun',n:6,x:392,y:290,t:['«… tre flasker i veska … revebjelle … belladonna … stormhatt … ikke rør …»','Han sover tungt, og det lukter brennevin.']},
  {id:'rygg',navn:'En skikkelse med ryggen til',n:7,x:300,y:250,t:['Han snur seg ikke. Ved føttene hans står en doktorveske på vidt gap.','Han drypper noe ned på noe hvitt og rundt, og lukker en blikkeske uten en lyd.']}]},
te:{hva:'Kvart på ti. Det klirrer i porselen.',folk:[
  {id:'gjerde2',navn:'Fru Gjerde',n:8,x:505,y:296,t:['«Te til alle sammen, og ingen drikker den.»','«Og direktøren brenner post i fyrfatet, i min stue! Posten til Lerka er ikke hans.»']},
  {id:'falck1',navn:'Direktør Falck',n:2,x:550,y:284,t:['«Bare gamle regninger, frue. Gå med teen Deres.»']},
  {id:'brun2',navn:'Doktor Brun',n:1,x:300,y:318,t:['«Noen har vært i veska mi. Én av flaskene er lettere enn den var.»','«Jeg burde si det til noen. Men da må jeg også si at jeg sov.»']}]},
sang:{hva:'Kvart over ti. Hun synger, og midt i et vers blir det stille.',folk:[
  {id:'lerka2',navn:'Lerka',n:5,x:178,y:412,lerka:true},
  {id:'lie2',navn:'Apoteker Lie',n:9,x:318,y:330,t:['«Hun hoster. Hvorfor hoster hun? Jeg laget dem jo selv.»']},
  {id:'falck2',navn:'Direktør Falck',n:2,x:424,y:326,t:['«Uten meg ville ingen kjent navnet hennes. Husk det.»']}]}};
const folkNaa=()=>S.scene&&SCENER[S.scene]?.folk||[];
const folk=Object.entries(SCENER).flatMap(([s,o])=>o.folk.map(g=>{const h=hoyde(g.y)*(g.n===6?.62:.95);return{id:g.id,navn:g.navn,forst:true,flate:[g.x-h*.17,g.y-h,g.x+h*.17,g.y],staa:[g.x+(g.x>300?-34:38),g.y+10],se:'side',naar:()=>S.scene===s,
  trykk(){if(g.lerka)return samtale();Lyd.hvisk();ark(g.navn,el('div',{class:'vitne'},el('i',{style:`background-position-x:${g.n/9*100}%`}),el('div',{},...g.t.map(t=>el('p',{},t)))));if(g.id==='gjerde2')sett('v_brev')}}}));
// Tegner gjenferdene, de bak spilleren først
let sidenScene=-9e9;
function gjenferd(c,t,foran){if(naer1&&naer1.y>S.y===foran)aand(c,t,0,naer1.x,naer1.y,Math.max(0,naer1.a));const ny=Math.min(1,(t-sidenScene)/1600);for(const g of folkNaa())if(g.y>S.y===foran)aand(c,t,g.n,g.x,g.y,ny);
  if(!foran||naer1||!glimt.til||t>glimt.til)return;aand(c,t,0,glimt.x,glimt.y,.75)}
function aand(c,t,n,x,y,a){const h=hoyde(y)*1.08,b=h*2/3,f2=x*.07+n,sv=rolig?0:Math.sin(t/900+f2)*1.6;c.globalAlpha=a*(rolig?.85:.8+.12*Math.sin(t/620+f2));c.drawImage(IM.gjenferd,n*200,0,200,300,x-b/2,y-h*.95+sv-2,b,h);c.globalAlpha=1}
// Lysene flakker av og til, og da står hun et sted i rommet
const GLIMT=[[455,300],[300,330],[250,330],[420,330]],glimt={neste:25e3,start:0,til:0,x:0,y:0};
function glimte(t){if(f('fred')||apent()||laast||S.scene)return;if(t>glimt.neste){const p=GLIMT.filter(p=>Math.hypot(p[0]-S.x,p[1]-S.y)>70);[glimt.x,glimt.y]=p[Math.random()*p.length|0];if(naer1){glimt.x=naer1.x;glimt.y=naer1.y}glimt.start=t;glimt.til=t+1500;glimt.neste=t+38e3+Math.random()*3e4;Lyd.hvisk()}}
const STOV=Array.from({length:46},(_,i)=>{const r=n=>{const x=Math.sin(i*127.1+n*311.7)*43758.5453;return x-Math.floor(x)};return{x:r(1),y:r(2),v:.4+r(3),s:r(4),f:r(5)*6.28}});
const LYS=[[210,212,74],[548,182,105],[481,315,62],[540,303,62],[565,244,52],[608,281,46]];
let blaff=-9e9,vind;

// --- Frosten gjør at det haster, men den tar aldri slutt på spillet. Når den er på det verste, blir den der ---
const FULL_FROST=20*60; // sekunder til hele rommet er frosset og alle lysene er ute
let tint=-9e9,tinFra=0;
const kulde=()=>f('fred')?tinFra*Math.max(0,1-(performance.now()-tint)/3500):Math.min(1,(S.klokke||0)/FULL_FROST);
// Flammene i rommet, i den rekkefølgen de slukner, og hvor langt tiden er kommet da. Plassene er de samme som i kilde/frost.py
const FLAMMER=[[209.9,208.5,.16],[482,308.8,.32],[540.4,300,.48],[536.3,178.6,.6],[560.3,179.8,.66],[542.7,182,.72],[554.5,175.2,.78],[549.3,170.2,.84]];
const sluknet=()=>f('fred')?0:FLAMMER.filter(l=>kulde()>=l[2]).length;
const VARSEL=[[.16,'Lyset på skrivebordet slukner. Frosten kryper innover fra veggene.'],[.32,'Et lys til. Kulda kommer nærmere, og det gjør hun også.'],[.5,'Du kjenner ikke fingertuppene lenger. Lysene på langbordet er døde.'],[.68,'Lysene i staken slukner ett etter ett. Hun hvisker noe du nesten hører.'],[.9,'Bare glørne er igjen. Hun står rett ved siden av deg og venter på svaret.']];
const lerret2=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
let frost,tegnetG=-1,tegnetN=0,naer1=null,sistT=0;const royk=[];
// Frosten tegnes inn i selve rombildet, så den også ligger på møblene foran spilleren
function tegnFrost(q){const g=kulde(),n=sluknet();tegnetG=g;tegnetN=n;
  for(const[x,y]of FLAMMER.slice(0,n)){const k=lerret2(44,44),z=k.getContext('2d');z.drawImage(IM.slukket,x*2-22,y*2-22,44,44,0,0,44,44);z.globalCompositeOperation='destination-in';const a=z.createRadialGradient(22,22,10,22,22,22);a.addColorStop(0,'#000');a.addColorStop(1,'transparent');z.fillStyle=a;z.fillRect(0,0,44,44);q.drawImage(k,x*2-22,y*2-22)}
  // Ligger bildene på en annen adresse som ikke tillater lesing, går spillet uten selve frosten. Lysene, Lerka og måleren virker likevel
  if(g>0&&frost!==0)try{if(!frost){const k=lerret2(B,H*2),z=k.getContext('2d',{willReadFrequently:true});z.drawImage(IM.frost,0,0);const d=z.getImageData(0,0,B,H*2).data,t=lerret2(B,H),tc=t.getContext('2d');frost={t:new Uint8Array(B*H),i:new Uint8Array(B*H),k:t,c:tc,ut:tc.createImageData(B,H)};for(let i=0;i<B*H;i++){frost.t[i]=d[i*4];frost.i[i]=d[(i+B*H)*4]}}
    const{t,i:is,ut}=frost,d=ut.data,v=g*268;for(let i=0;i<B*H;i++){const o=v-t[i],j=i*4;if(o<=0||t[i]>251){d[j+3]=0;continue}const k=is[i],rand=o<9?1-o/9:0;d[j]=150+k*.38;d[j+1]=182+k*.28;d[j+2]=212+k*.17;d[j+3]=Math.min(1,o/5)*Math.min(200,k*(.3+.5*Math.exp(-o/24))+rand*45+26)}
    frost.c.putImageData(ut,0,0);q.imageSmoothingQuality='high';q.drawImage(frost.k,0,0,B*2,H*2)}catch(e){frost=0;console.warn('Frosten kan ikke tegnes her:',e.message)}
  $('#ark').style.setProperty('--kulde',g)}
// Kalles for hvert bilde: slukker lys, sier fra, og lar henne komme nærmere
function kulden(t){const dt=Math.min(.1,(t-sistT)/1000);sistT=t;const g=kulde(),n=sluknet(),ro=!apent()&&!laast;
  if(n!==tegnetN||Math.abs(g-tegnetG)>(f('fred')?.05:sti.length?.02:.008)||(g===0)!==(tegnetG===0)){const fra=tegnetN;bygg();if(n>fra){for(const[x,y]of FLAMMER.slice(fra,n))royk.push([x,y-4,t]);Lyd.slukk()}}
  if(!f('fred')&&ro&&t-siTid>5000){const k=VARSEL.filter(v=>g>=v[0]).length;if(k>(S.varsel||0)){S.varsel=k;si(VARSEL[k-1][1]);lagre()}}
  if(n&&!f('fred')&&!S.scene){if(!naer1){const[x,y]=GLIMT.slice().sort((a,b)=>Math.hypot(b[0]-S.x,b[1]-S.y)-Math.hypot(a[0]-S.x,a[1]-S.y))[0];naer1={x,y,a:0}}
    const maal=205-n*20,dx=S.x-naer1.x,dy=S.y-naer1.y,l=Math.hypot(dx,dy)||1,s=Math.min(l-maal,24*dt);if(l>maal&&!apent()){naer1.x+=dx/l*s;naer1.y+=dy/l*s}
    naer1.a+=((.3+n*.055)*Math.min(1,l/maal)-naer1.a)*Math.min(1,dt*1.5)}else if(naer1&&(naer1.a-=dt*1.2)<=0)naer1=null}
function pust(c,t){const g=kulde();
  for(let i=royk.length;i--;){const[x,y,t0]=royk[i],u=(t-t0)/3200;if(u>1){royk.splice(i,1);continue}for(let j=0;j<5;j++){const v=u*1.3-j*.08;if(v<0||v>1)continue;c.globalAlpha=.4*(1-v)*Math.min(1,v*6);c.fillStyle='#c9ccd6';c.beginPath();c.arc(x+Math.sin(v*7+j)*2.5*v,y-v*26,1+v*3.5,0,7);c.fill()}}
  // frostrøyk fra munnen
  if(g>.2&&!rolig&&!S.borte){const u=(t%3400)/1500,h=hoyde(S.y),r=retning==='side'?(speilet?-1:1):0;if(u<1&&retning!=='opp'){c.globalAlpha=Math.min(.34,g*.45)*Math.sin(u*3.14);c.fillStyle='#e6f0f8';for(let j=0;j<3;j++){c.beginPath();c.arc(S.x+r*(5+u*9+j*2)+(r?0:Math.sin(j*2)*2),S.y-h*.83-u*(r?3:7)-j,1.4+u*3.2+j*.4,0,7);c.fill()}}}c.globalAlpha=1}

begynn({
id:'ulvulv-hjemsokt',start:[400,345],
bilder:{rom:'img/rom.webp',aapen:'img/aapen.webp',mann:'img/mann.webp',kvinne:'img/kvinne.webp',maske:'img/maske.webp',maskeAapen:'img/maske-aapen.webp',frost:'img/frost.webp',slukket:'img/slukket.webp',gjenferd:'img/gjenferd.webp'},
ting:{
  hjerte:{nr:0,navn:'Trehjerte med hull',om:'Et hjerte av tre på små messinghjul. Midt i er det et rundt hull der det mangler noe.'},
  monokkel:{nr:1,navn:'Monokkel',om:'Doktor Bruns monokkel. Glasset er tykt og klart.'},
  peker:{nr:2,navn:'Hjerte med linse',om:'Trehjertet med linse. Det rykker svakt i det når du holder det stille.'},
  visere:{nr:3,navn:'To visere',om:'En lang og en kort viser i svart jern. De er iskalde.'},
  lysbilde:{nr:4,navn:'Lysbilde',om:'En glassplate i treramme, full av riper. Mot lyset ligner de halve tegn.'},
  nokkel:{nr:5,navn:'Messingnøkkel',om:'En tung nøkkel med rødmaling i skjegget.'},
  eske:{nr:6,navn:'Pastilleske',om:'«Lies halspastiller, til Lerka.» Det er ni igjen av ti. Den siste tok hun før tredje vers.'},
  pastill:{nr:7,navn:'Den tunge pastillen',om:'Tyngre enn de andre og sprukket. Den lukter svakt av noe som ikke er sukker.'},
  klype:{nr:8,navn:'Sukkerklype',om:'En sølvklype med lange armer. Den tåler varme.'},
  bok:{nr:9,navn:'Apotekerens bok',les:lesBok,bareLes:true},
  noter:{nr:10,navn:'Noten',les:lesNoter,bareLes:true},
  telegram:{nr:11,navn:'Brent telegram',les:lesTelegram,bareLes:true}},
musikkKlar:()=>(S.trukket||0)>=OMDREININGER,
par:['hjerte','monokkel'],
kombiner:{'hjerte+monokkel':()=>{mist('hjerte');mist('monokkel');finn('peker');si('Glasset klikker på plass i hullet, som om det alltid har hørt til der. Hjertet rykker i hånda di.')},
  'pastill+bok':()=>lesBok()},
gulv:[[[158,190],[178,172],[290,163],[362,158],[372,170],[404,216],[432,212],[488,284],[530,276],[542,262],[552,280],[580,306],[586,332],[606,338],[612,362],[536,368],[330,372],[312,392],[300,392],[296,350],[150,362],[128,330],[116,306],[128,262],[140,225]],
  [[95,378],[200,366],[288,358],[300,366],[330,372],[322,396],[302,398],[306,452],[60,466]]],
hindre:[[[170,202],[200,186],[245,181],[262,196],[274,222],[172,222]],[[178,262],[232,257],[238,302],[186,307]],[[135,262],[176,258],[180,290],[145,297]],[[290,183],[345,178],[357,206],[310,216],[292,201]],[[313,224],[341,224],[341,238],[315,238]],[[318,264],[352,260],[360,302],[336,304],[326,286]],[[357,248],[397,238],[422,286],[383,296]],
  [[146,174],[180,174],[182,190],[150,189]],[[442,312],[472,308],[474,331],[447,334]],[[511,290],[542,288],[542,302],[512,304]],[[430,350],[466,346],[468,373],[430,373]],[[470,326],[560,313],[592,346],[588,375],[480,375]],[[88,330],[142,320],[142,352],[94,362]],[[236,378],[266,376],[268,393],[236,395]],[[84,424],[126,424],[126,450],[92,452]],[[221,426],[284,420],[286,436],[238,458],[222,447]],[[194,370],[232,374],[232,392],[196,388]]],
// Møbler som dekker figuren når han står bak dem, se motor.js og img/maske.webp
foran:[{l:[[150,188],[182,184]],p:[[144,90],[176,90],[180,150],[184,186],[154,190]]},
  {l:[[172,222],[272,222]],p:[[166,182],[188,180],[186,163],[238,158],[262,172],[276,205],[274,228],[246,230],[236,212],[222,214],[212,206],[200,206],[198,224],[168,226]]},
  {l:[[286,200],[357,206]],p:[[282,156],[290,152],[310,145],[345,145],[349,164],[360,166],[362,212],[348,218],[344,210],[318,206],[313,224],[304,222],[284,202]]},
  {l:[[314,236],[341,236]],p:[[312,232],[313,200],[326,198],[339,206],[342,218],[330,232]]},
  {l:[[312,264],[354,280]],p:[[306,238],[320,234],[326,216],[350,215],[352,250],[359,266],[331,271],[329,292],[318,292],[308,262]]},
  {l:[[332,304],[361,304]],p:[[329,262],[345,260],[363,264],[363,310],[331,312]]},
  {l:[[360,262],[421,290]],p:[[352,206],[395,204],[424,244],[424,294],[382,300],[374,278],[352,250]]},
  {l:[[144,292],[178,292]],p:[[129,224],[141,222],[152,238],[176,238],[179,262],[181,296],[146,300],[128,262]]},
  {l:[[184,305],[235,300]],p:[[177,221],[205,221],[205,204],[217,204],[217,220],[226,220],[236,262],[238,304],[184,308],[178,262]]},
  {l:[[438,336],[474,322]],p:[[436,272],[458,272],[478,300],[464,313],[464,330],[440,338]]},
  {l:[[511,302],[543,300]],p:[[508,258],[545,258],[545,302],[511,306]]},
  {l:[[428,374],[467,364]],p:[[424,316],[446,316],[470,340],[470,370],[448,380],[426,372]]},
  {l:[[470,372],[592,360]],p:[[461,313],[478,303],[484,303],[486,313],[534,302],[538,294],[546,300],[566,322],[597,330],[597,384],[476,406],[470,345]]},
  {l:[[88,362],[142,342]],p:[[82,263],[126,263],[142,290],[148,345],[134,362],[92,364]]},
  {l:[[236,390],[266,390]],p:[[228,312],[272,318],[268,346],[254,350],[254,370],[268,390],[264,395],[234,395],[243,372],[245,348],[228,342]]},
  {l:[[85,452],[128,436]],p:[[72,358],[86,358],[130,412],[130,446],[102,456],[84,442],[86,410]]},
  {l:[[222,450],[285,432]],p:[[217,396],[290,396],[290,436],[238,462],[217,450]],naar:()=>!f('kiste')},{l:[[222,450],[285,432]],p:[[217,384],[296,390],[296,402],[290,440],[238,462],[217,450]],naar:()=>f('kiste')}],
lapper:[{flate:[178,62,291,172],naar:()=>f('dor'),bareBilde:true},{flate:[296,102,360,166],naar:()=>f('kasse'),bareBilde:true},{flate:[386,96,407,212],naar:()=>f('wc'),bareBilde:true},{flate:[604,294,664,368],naar:()=>f('kommode'),bareBilde:true},{flate:[216,392,298,462],naar:()=>f('kiste')}],
tegn(q){tegnFrost(q);const F='18,18,18';for(const[a,b,d,e]of[[0,0,30,0],[725,0,695,0],[0,0,0,12],[0,515,0,500]]){const g=q.createLinearGradient(a*2,b*2,d*2,e*2);g.addColorStop(0,`rgb(${F})`);g.addColorStop(1,`rgba(${F},0)`);q.fillStyle=g;q.fillRect(0,0,1450,1030)}},
bak:(c,t)=>gjenferd(c,t,false),
over(c,t){kulden(t);glimte(t);gjenferd(c,t,true);pust(c,t);
  // viserne på uret
  if(f('visere')&&!f('dor')||f('fred')){const m=S.urtid||0;c.save();c.translate(162,116);c.fillStyle='#17130f';for(const[v,l,b]of[[m/360*Math.PI,3.5,.75],[m/30*Math.PI,5.3,.5]]){c.save();c.rotate(v);c.beginPath();c.moveTo(-b*.5,1.2);c.lineTo(-b*.5,-l*.5);c.lineTo(-b,-l*.66);c.lineTo(0,-l);c.lineTo(b,-l*.66);c.lineTo(b*.5,-l*.5);c.lineTo(b*.5,1.2);c.fill();c.restore()}c.fillStyle='#a97c30';c.beginPath();c.arc(0,0,.8,0,7);c.fill();c.restore()}
  const u0=rolig?0:t/1000;for(const p of STOV){const u=(p.x+u0*.006*p.v)%1,x=70+u*570,y=110+p.y*310+Math.sin(u0*.35*p.v+p.f)*10;c.globalAlpha=Math.sin(u*3.14)*(.2+.25*Math.sin(u0*.6+p.f)**2);c.fillStyle=f('fred')?'#ffe2a0':'#cfe3ee';c.beginPath();c.arc(x,y,.4+p.s*.7,0,7);c.fill()}c.globalAlpha=1},
morke(){if(f('fred'))return null;const t=performance.now(),b=t-blaff<1500,g=t<glimt.til,ku=kulde(),n=sluknet(),s=rolig?0:Math.sin(t/97)*Math.sin(t/231),d=b?.95:g?(rolig?.7:.62+.25*Math.sin(t/45)):.55+.08*ku+.05*s,k=b?.08:g?.35:1;
  // hvor mye hvert lys i LYS gir nå: skrivebordet, staken, de to på langbordet, glørne og kula
  const igjen=[n<1,(8-Math.max(3,n))/5,n<2,n<3,1-.45*ku,1].map(Number);
  return{r:b?90:170-30*ku,flakk:rolig?0:2,farge:`rgba(7,9,26,${d})`,andre:[...LYS.flatMap(([x,y,r],i)=>igjen[i]?[[x,y,r*(.6+.4*igjen[i])*(1+(rolig?0:.05*Math.sin(t/(90+i*23)+i))),.9*k*Math.sqrt(igjen[i])]]:[]),...folkNaa().map(g=>[g.x,g.y-40,80,.75]),...(naer1?[[naer1.x,naer1.y-40,62,Math.max(0,naer1.a)*.8]]:g?[[glimt.x,glimt.y-40,70,.9]]:[])]}},
haster:true,
objekter:[...folk,
{id:'ur',navn:'Gulvuret',flate:[146,92,182,188],staa:[190,188],se:'side',trykk(){f('visere')?uret():si('Et høyt gulvur. Pendelen henger stille, og skiva har ingen visere.')},
  bruk:{visere(){mist('visere');sett('visere');Lyd.laas();uret()}}},
{id:'knagger',navn:'Kåpene på knaggene',flate:[106,122,146,232],staa:[152,234],se:'side',trykk:()=>arkMed('En lapp i doktorens frakk','Brun. Du skylder meg to hundre kroner fra kortbordet. Betal før jul, ellers forteller jeg hvor mye du drikker.','K. Falck')},
{id:'hylle',navn:'Hylla',flate:[72,188,118,262],staa:[126,308],se:'side',trykk:()=>si('Bitter, kamferdråper og en plante som har klart seg uten noen.')},
{id:'knagg2',navn:'Tomme knagger',flate:[48,250,74,298],staa:[126,308],se:'side',trykk:()=>si('Her hang reisekåpa til Lerka. Den var allerede pakket, sies det.')},
{id:'dor',navn:'Ytterdøra',flate:[184,65,290,165],staa:[278,178],se:'opp',trykk:()=>si(f('v_sang')?'Døra er ikke låst. Hun holder den igjen. Hun venter på å høre hvem det var.':'Håndtaket er så kaldt at det brenner. Døra er ikke låst, men noen holder den igjen fra andre siden.'),bruk:{nokkel:()=>si('Det finnes ikke noe nøkkelhull. Det er ikke en lås som holder den.')}},
{id:'kasse',navn:'Reisekofferten',flate:[298,122,357,150],staa:[368,180],se:'side',trykk(){if(f('kasse'))return si('Konsertkjoler, brettet for en lang reise.');gateKode('Reisekofferten',['Låsen har tre siffer. På lokket er det klistret en lapp: «Halve tallet er på glass. Resten har jeg tegnet på veggen.»'],3,'372','Låsen rikker seg ikke.',()=>{lukk();sett('kasse');finn('bok');finn('monokkel');si('Lokket går opp. Mellom kjolene ligger apotekerens bok og monokkelen til doktor Brun.');visKombiner()})}},
{id:'lanterne',navn:'Lanternen',flate:[306,143,346,182],staa:[368,200],se:'side',trykk:()=>f('lysbilde')?gateLysbilde('372'):si('En gammel lysbildelanterne, rettet mot tapetet. Det er ikke noe bilde i den.'),bruk:{lysbilde(){mist('lysbilde');sett('lysbilde');Lyd.laas();gateLysbilde('372')}}},
{id:'gang',navn:'Døra til gangen',flate:[364,70,382,158],staa:[380,186],se:'side',trykk:()=>si('Bak døra er det bare tåke. Den er like tykk innenfor som utenfor.')},
{id:'klokker',navn:'Klokkebrettet',flate:[414,122,440,154],staa:[418,232],se:'opp',trykk:()=>f('wc')?si('Klokkene henger stille.'):gateKlokker(SANG.slice().reverse().join(''),()=>{if(f('wc'))return;lukk();sett('wc');Lyd.laas();si('Døra til garderoben glir opp av seg selv. Det brenner lys der inne.')})},
{id:'wc',navn:'Garderoben',flate:[386,98,408,206],staa:[400,222],se:'side',trykk(){if(!f('wc'))return si('Et messingskilt: «Garderobe. Ring, så åpner vi.» Døra er låst.');ark('Garderoben',naer('speil'),el('p',{},f('eske')?'Rosene har stått her i et år.':'Her gjorde hun seg klar. På bordet står pastillene hennes, og bak speilet er det stukket en glassplate i en treramme.'));if(!f('eske')){sett('eske');finn('eske');finn('lysbilde')}}},
{id:'maskin',navn:'Husboka',flate:[180,212,226,256],staa:[248,294],se:'side',trykk:lesHusbok},
{id:'pult',navn:'Skrivebordet',flate:[184,256,234,304],staa:[248,294],se:'side',trykk:()=>si('Skuffene er tomme. Det viktigste ligger oppå, ved siden av skrivemaskinen.')},
{id:'stol',navn:'Stolen til fru Gjerde',flate:[130,226,178,296],staa:[158,308],se:'opp',trykk:()=>si('Setet er fortsatt varmt. Ingen har sittet her på et år.')},
{id:'bord1',navn:'Bordet ved døra',flate:[168,162,272,226],staa:[282,226],se:'side',trykk:()=>si('Noen har skrevet «GÅ» i støvet, og så angret seg.')},
{id:'bord2',navn:'Bordet ved kofferten',flate:[284,170,360,216],staa:[300,228],se:'opp',trykk:()=>si('Fire stoler. Én av dem står litt ut fra bordet, som om noen nettopp reiste seg.')},
{id:'platespiller',navn:'Grammofonen',flate:[306,216,352,290],staa:[302,300],se:'side',trykk:()=>gramofon()},
{id:'sofa',navn:'Sofaen',flate:[356,208,422,296],staa:[372,308],se:'opp',trykk:()=>si('Grønn fløyel, med et merke etter en som sov tungt. Det lukter brennevin.')},
{id:'bar',navn:'Baren',flate:[431,152,527,280],staa:[456,256],se:'side',trykk:()=>f('veid')?gateProver(()=>f('prove')||sett('prove')):si('En skålvekt i messing, og tre flasker med dråpeteller merket E. Lie. Alt er klart til å veie og prøve noe.'),
  bruk:{eske:()=>gateVekt(()=>{if(f('veid'))return;lukk();mist('eske');sett('veid');finn('pastill');si('Den tunge pastillen er din. Apotekeren sa at alle skulle veie det samme. Noen ville være helt sikker, og nøyde seg ikke med én.')}),pastill:()=>gateProver(()=>f('prove')||sett('prove'))}},
{id:'ylva',navn:'Portrettet til venstre',flate:[536,122,564,180],staa:[540,268],se:'opp',trykk:()=>si('En ulv i dress. Han ser mot scenen, ikke mot deg.')},
{id:'brage',navn:'Portrettet i midten',flate:[566,148,600,222],staa:[552,282],se:'side',trykk:()=>si('Øynene følger deg. Når du ser bort, hører du at rammen knirker.')},
{id:'grim',navn:'Portrettet til høyre',flate:[602,180,640,260],staa:[574,308],se:'side',trykk:()=>si('Nederst på rammen står det: «Han så alt, og ingen spurte ham.»')},
{id:'fyrfat',navn:'Fyrfatet',flate:[552,228,577,268],staa:[546,280],se:'side',trykk:()=>si(f('telegram')?'Bare glør igjen.':f('v_brev')?'Under glørne ligger et papir som aldri brant helt opp. Det er altfor varmt for fingrene.':'Glør som aldri slukner. Det knitrer som av papir.'),
  bruk:{klype(){if(!f('v_brev'))return si('Du roter i glørne uten å vite hva du leter etter.');mist('klype');sett('telegram');finn('telegram');si('Klypa får tak i et hjørne. Det er et telegram, og halvparten er fortsatt til å lese.')}}},
{id:'te',navn:'Teserviset',flate:[570,240,608,290],staa:[560,296],se:'side',trykk(){if(f('klype'))return si('Fem kopper, alle fulle. Ingen rørte teen.');sett('klype');finn('klype');si('Fem kopper, alle fulle. Ingen rørte teen. Du tar med deg sukkerklypa.')}},
{id:'kule',navn:'Krystallkula',flate:[588,268,626,330],staa:[582,324],se:'side',trykk:()=>si(f('fred')?'Kula er klar. Du ser bare deg selv.':f('visere')?'Inne i kula står fire små mennesker i et rom som ligner dette. De venter på riktig klokkeslett.':'Inne i kula snurrer to visere baklengs.')},
{id:'kommode',navn:'Den røde kommoden',flate:[610,296,662,366],staa:[602,350],se:'side',trykk:()=>si(f('kommode')?'Skuffen er tom.':'Den øverste skuffen er låst. Noe der inne ruller frem og tilbake av seg selv.'),bruk:{nokkel(){mist('nokkel');sett('kommode');finn('hjerte');si('Skuffen går opp. Et hjerte av tre ruller mot hånda di på små messinghjul.');visKombiner()}}},
{id:'langbord',navn:'Åndebrettet',flate:[462,300,564,346],staa:[492,306],se:'ned',trykk:()=>f('peker')?gateBrett('SVIKT',()=>f('spurt')||sett('spurt')):si('Et åndebrett mellom to lys. Bokstavene er der, men det mangler noe å peke med.'),
  bruk:{peker(){mist('peker');sett('peker');gateBrett('SVIKT',()=>f('spurt')||sett('spurt'))},hjerte(){Lyd.feil();si('Hjertet triller over bokstavene, men uten glass i hullet stopper det ikke på noen av dem.')}}},
{id:'orgel',navn:'Trøorgelet',flate:[84,264,146,362],staa:[158,350],se:'side',trykk:()=>f('orgel')?si('Lufta siver sakte ut av belgen.'):gateOrgel(()=>{if(f('orgel'))return;lukk();sett('orgel');finn('nokkel');si('En liten luke spretter opp ved siden av tangentene. Der ligger en nøkkel.')})},
{id:'cello',navn:'Celloen',flate:[72,360,130,452],staa:[142,440],se:'side',trykk(){[65,98,147,220].forEach((x,i)=>setTimeout(()=>Lyd.streng(x),i*130));si('Strengene svarer før du rekker å røre dem.')}},
{id:'roser',navn:'Rosene',flate:[190,368,232,396],staa:[212,402],se:'opp',trykk:()=>si('Tre roser med svart silkebånd. «Til Lerka, fra E.»')},
{id:'notestativ',navn:'Notestativet',flate:[226,312,272,395],staa:[278,396],se:'side',trykk(){if(!har('noter')){finn('noter');S.f.noter=1}lesNoter()}},
{id:'kiste',navn:'Kista på scenen',flate:[220,398,286,458],staa:[208,434],se:'side',trykk(){if(f('kiste'))return si('Kista er tom, men den lukter av roser.');gateOrdlaas(['BDFGKLRS','ABEILRTV','AEIOUYØÅ','DGKLNRST','AEIKNRST'],'SVIKT',()=>{lukk();sett('kiste');finn('visere');si('Lokket glir opp. På bunnen ligger to visere av svart jern.')})},bruk:{nokkel:()=>si('Kista har bokstaver, ikke nøkkelhull.')}},
{id:'glass',navn:'Skyvedøra i glass',flate:[333,372,536,425],staa:[420,362],se:'ned',trykk:()=>si('Tåka står helt inntil ruta. På utsiden er det avtrykk av en hånd.')}],
aapning(igjen){if(igjen){suser();return si('Velkommen tilbake. Hun holder fortsatt døra igjen.')}si('');const a=()=>{tell('start');lukk();suser();blaff=performance.now();glimt.neste=performance.now()+14e3;Lyd.hvisk();si('Lysene flakker. Døra bak deg gikk igjen av seg selv.')};
  $('#ark').className='frihet';
  $('#ark').replaceChildren(el('div',{class:'frihetsbrev start'},el('img',{class:'merkelogo',src:'img/ulvulv.webp',alt:'UlvUlv'}),el('h1',{},'Hjemsøkt'),
    el('p',{class:'dato'},'13. november 1895'),
    el('p',{},'For et år siden i kveld døde sangerinnen Solveig Lerke på denne scenen, midt i et vers. Hjertet, sa de.'),
    el('p',{},'Du søkte ly for tåka. Nå slipper Lerka ingen ut før noen har funnet ut hvem som tok livet av henne.'),
    el('p',{},'Frosten kryper innover, og lysene slukner ett etter ett. Skynd deg.'),
    el('p',{class:'hvem',id:'hvem'},'Hvem vil du være?'),figurvalg()),kn('Gå inn i mørket',a,'hoved'));$('#ark').scrollTop=0;$('#slor').hidden=false},
hint(){const n=HINT.find(h=>!h[0]());if(!n)return;const vis=()=>{const k=mynter(),mer=S.hint<n.length-1;ark('Hint',myntrad(),...n.slice(1,1+S.hint).map(t=>el('p',{},t)),
  ...(!mer?[]:k?[el('p',{},k===1?'Du har én mynt igjen. Et hint koster én.':`Du har ${k} mynter igjen. Et hint koster én.`),el('div',{class:'rad'},kn(S.hint===0?'Gi meg et hint':S.hint===n.length-2?'Vis løsningen':'Et hint til',()=>{if(!mynter())return;S.hint++;S.brukt++;lagre();Lyd.mynt();tegnMynter();vis()},'hoved'))]
    :[el('p',{},'Alle myntene er brukt. Herfra må du klare deg selv.')]))};vis()}
});
// Første gang to ting hører sammen, viser spillet selv at ting kan kombineres. Koster ingen mynt
function visKombiner(){if(!BANE.par.every(har))return;ark('Ting kan kombineres',el('div',{class:'kombi','aria-hidden':'true'},bilde('hjerte'),el('b',{},'+'),bilde('monokkel')),el('p',{},'Noen av tingene du finner, kan brukes sammen. Trykk på den ene i sekken, og så på den andre.'),el('p',{},'Prøv med trehjertet og monokkelen.'))}
function uret(){gateUr(TIDER,n=>{lukk();Lyd.slag();blaff=performance.now();S.scene=null;si('');laast=true;setTimeout(()=>{laast=false;S.scene=n;sidenScene=performance.now();S.f['v_'+n]?lagre():sett('v_'+n);Lyd.hvisk();si(SCENER[n].hva)},1300)})}
function samtale(){Lyd.hvisk();if(!f('telegram')||!f('prove'))return ark('Lerka',el('div',{class:'vitne'},el('i',{style:'background-position-x:0'}),el('div',{},el('p',{},'«Jeg vil ikke ha en gjetning. Det har jeg fått nok av.»'),el('p',{},f('prove')?'«Du vet hva det var. Finn ut hvorfor.»':f('telegram')?'«Du vet hvorfor. Finn ut hva som var i halsen min.»':'«Finn ut hva som var i halsen min, og hvorfor noen la det der.»'))));
  gateSvar([['Hvem gjorde det?','Apoteker Lie','Direktør Falck','Doktor Brun','Fru Gjerde'],['Hva brukte han eller hun?','Revebjelle i en pastill','Stormhatt i teen','Belladonna i en pastill','Stormhatt i en pastill'],['Hvorfor?','Lerka skyldte penger','Lerka sa nei til å gifte seg','Lerka ville reise sin vei','Lerka visste om drikkingen']],[1,3,2],fred,()=>{lukk();Lyd.skraal();blaff=performance.now();si('«Nei.» Lysene slukner, og kulda går tvers gjennom deg. Noe av det du sa, stemmer ikke.')})}
function fred(){tinFra=kulde();tint=performance.now();lukk();laast=true;S.scene=null;sett('fred');si('«Falck», sier hun. Alle lysene flammer opp, og for første gang på et år synger hun det tredje verset ferdig.');SANG.forEach((n,i)=>setTimeout(()=>Lyd.klokke(HZ[n]),500+i*430));setTimeout(()=>{sett('dor');Lyd.seier();tell('ferdig',{tid:Math.round(S.tid),hint:S.brukt});si('Tåka letter. Døra går opp.');seier()},4600)}
// Vinden ute, lavt. Nettleseren slipper først lyd til etter et trykk
function suser(){const a=()=>{if(vind||S.stille)return;vind=Sus(true);let n=0;const gang=()=>{vind?.styrke(S.stille||document.hidden||f('fred')||(S.plate&&BANE.musikkKlar())?0:(.016+.009*Math.sin(n++*.9))*(1+1.6*kulde()));if(!document.hidden&&kulde()>.9&&kulde()<1&&!f('fred')&&$('#ark').className!=='frihet')Lyd.hjerte()};gang();setInterval(gang,1500)};a();addEventListener('pointerup',a)}
function seier(){setTimeout(()=>gaa(236,176,()=>{retning='opp';setTimeout(()=>$('#svart').classList.add('paa'),1100);setTimeout(()=>{S.f.ute=1;lagre();const tid=Math.max(S.tid,S.klokke||0),m=Math.floor(tid/60),s=Math.floor(tid%60);
  $('#ark').className='frihet';
  $('#ark').replaceChildren(el('div',{class:'frihetsbrev slutt'},el('img',{class:'merkelogo',src:'img/ulvulv.webp',alt:'UlvUlv'}),el('h1',{},'Lerka har fått fred'),
    el('p',{},'I kveld ble det tredje verset sunget til ende. Direktør Falck nektet, helt til noen la et brent telegram på bordet foran ham.'),el('p',{},'Publikum takkes for tålmodigheten.'),
    el('dl',{},el('div',{},el('dt',{},'Tid'),el('dd',{},`${m}:${String(s).padStart(2,'0')}`)),el('div',{},el('dt',{},'Hint brukt'),el('dd',{},String(S.brukt)))),
    el('p',{class:'gitt'},'UlvUlv Scene, natt til 14. november 1895')),
    kn('Spill på nytt',()=>{$('#slor').hidden=true;$('#ark').className='';omstart()},'hoved'));$('#ark').scrollTop=0;$('#slor').hidden=false;$('#svart').classList.remove('paa');laast=false},2400)}),900)}
// Første punkt som ikke er gjort, gir hintet. Siste tekst er løsningen.
const HINT=[
[()=>f('noter')||f('wc'),'Hun var sangerinne. Hva etterlot hun seg på scenen?','Undersøk notestativet på scenen.'],
[()=>f('wc'),'Seks klokker, og seks forskjellige toner på notearket. Under notene står det noe i speilskrift.','De døde synger fra slutt til begynnelse. Spill den siste noten først.','Ring på klokke 2, 5, 4, 1, 3, 1 og 4.'],
[()=>f('eske'),'En dør har gått opp.','Gå inn i garderoben, den smale døra nærmest baren.'],
[()=>f('lysbilde'),'Glassplata hører hjemme i et apparat.','Bruk lysbildet på lanternen på bordet ved kofferten.'],
[()=>f('kasse'),'Strekene på glasset og strekene på tapetet blir til tre siffer når glasset ligger riktig vei.','Glasset må snus én gang, og kanskje vris. Kofferten vil ha tallet.','Koden til reisekofferten er 372.'],
[()=>f('orgel'),'Orgelet skal stå med to registre ute, de som har blank messing under seg.','Hvert register drar med seg naboene. Begynn med alle inne, og trekk i fire av dem.','Når alle er inne: trekk i register 1, 2, 4 og 6.'],
[()=>f('kommode'),'Nøkkelen har rødmaling på seg.','Bruk nøkkelen på den røde kommoden nederst til høyre.'],
[()=>har('peker')||f('peker'),'Hullet i trehjertet er akkurat så stort som et øyeglass.','Trykk på trehjertet og så på monokkelen.'],
[()=>f('spurt')||f('kiste'),'Et hjerte på hjul hører til et brett med bokstaver.','Bruk hjertet på åndebrettet på langbordet, og spør henne.'],
[()=>f('kiste'),'Hun svarer med ett ord, bokstav for bokstav. Kista på scenen spør om det samme.','Ordet er SVIKT. Still det inn på kista på scenen.'],
[()=>f('visere'),'Noe i rommet mangler visere.','Bruk viserne på gulvuret ved ytterdøra.'],
[()=>f('v_apotek')&&f('v_sofa')&&f('v_te')&&f('v_sang'),'Husboka på skrivebordet forteller når alt skjedde, men du må regne deg frem til tidene.','Dørene åpnet klokka sju. Apotekeren kom halvannen time etter, altså 8.30.','Still uret på 8.30, 9.15, 9.45 og 10.15.'],
[()=>f('v_brev'),'En av dem var rasende på direktøren klokka kvart på ti.','Still uret på 9.45 og snakk med fru Gjerde.'],
[()=>f('klype')||f('telegram'),'Fingrene tåler ikke glørne. Hva bruker man til sukker?','Ta sukkerklypa fra teserviset under portrettene.'],
[()=>f('telegram'),'Papiret ligger fortsatt i glørne.','Bruk sukkerklypa på fyrfatet.'],
[()=>f('veid'),'Apotekeren sa at alle pastillene veide det samme. Stemmer det?','Bruk pastillesken på baren. Del pastillene i tre like store grupper.','Vei tre mot tre. Da vet du hvilken gruppe den tunge er i. Vei så én mot én fra den gruppa.'],
[()=>f('prove'),'Den tunge pastillen må prøves.','Bruk pastillen på baren, og drypp fra alle tre flaskene. Apotekerens bok forteller hva utslagene betyr.'],
[()=>f('fred'),'Still uret på 10.15 og snakk med Lerka på scenen. Hvem hadde rutete dress og ryggen til?','De blå dråpene ga ingenting, og det peker på stormhatt. Telegrammet forteller hvorfor.','Direktør Falck, stormhatt i en pastill, fordi Lerka ville reise sin vei.'],
[()=>f('dor'),'Døra går opp av seg selv.']];
