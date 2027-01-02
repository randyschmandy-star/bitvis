// Midgardsormen: gir følelsen av hast. Den legger seg rundt langhuset og klemmer til i fem trinn, og blir så liggende.
// Ingenting tar slutt av seg selv: spilleren kan holde på så lenge han vil. Ønsket av Runar 02.01.2027.
// TEMPO er sekunder til det verste trinnet er nådd fullt ut. 0 slår ormen av. Bildene lages av kilde/orm.py
const TEMPO=20*60,TRINN=[0,.18,.36,.55,.74,.9];
const KLEM=['','Det knaker i veggen ved hylla. Noe stort gnir seg mot huset utenfra.','Bjelken over døra knekker! Ormen har lagt seg rundt huset.','Veggen bak gudene sprekker, og huset blir trangere for hvert minutt.','Stolpene splintres! Ormen har tatt en runde til.','Midgardsormen hugger inn over veggen! Du må ut herfra!'];
// Hvor skadene sitter, og på hvilket trinn de kommer: [x0,y0,x1,y1,trinn]
const SKADER=[[60,30,112,140,1],[0,110,62,260,2],[105,0,245,110,2],[245,0,425,110,3],[510,20,645,180,3],[0,260,62,420,4],[645,90,725,400,4],[62,330,330,420,5],[260,330,645,440,5]];
const trinn=()=>TRINN.findLastIndex(x=>(S.press||0)>=x*TEMPO);
const flate2=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});

// --- veggene: skader og bøyning legges på det ferdige rombildet ---
let bytte,laast2=false; // laast2: nettleseren nekter å lese bildene (filer fra en annen adresse uten lov), da bøyes ikke veggene
function bulk(q){const n=f('ute')||f('dor')?f('dor')?Math.min(3,trinn()):0:trinn();if(!TEMPO||!n)return;
  for(const[a,b,d,e,t]of SKADER)if(t<=n){if(f('dor')&&a===105)continue;const r=[a*X,b*X,(d-a)*X,(e-b)*X];q.globalCompositeOperation='destination-out';q.drawImage(IM.kutt,...r,...r);q.globalCompositeOperation='source-over';q.drawImage(IM.knust,...r,...r)}}
function bend(q){if(laast2)return;try{boy(q)}catch{laast2=true}}
function boy(q){const n=f('dor')?0:trinn();if(!TEMPO||!n)return;const W=B*X,V=H*X,g=n*3.1;
  if(!bytte){const k=flate2(W,V),z=k.getContext('2d',{willReadFrequently:true});z.imageSmoothingQuality='high';z.drawImage(IM.boy,0,0,W,V);const d=z.getImageData(0,0,W,V).data,m=[];for(let i=0;i<W*V;i++){const x=d[i*4]-128,y=d[i*4+1]-128;if(x*x+y*y>8)m.push(i,x/127,y/127)}bytte={z,k,m:new Float32Array(m)}}
  const{z,k,m}=bytte;z.clearRect(0,0,W,V);z.drawImage(q.canvas,0,0);const I=z.getImageData(0,0,W,V),s=new Uint8ClampedArray(I.data),d=I.data;
  for(let j=0;j<m.length;j+=3){const i=m[j],x=Math.max(0,Math.min(W-2,i%W-m[j+1]*g)),y=Math.max(0,Math.min(V-2,(i/W|0)-m[j+2]*g)),a=x|0,b=y|0,u=x-a,v=y-b,p=(b*W+a)*4,w=[(1-u)*(1-v),u*(1-v),(1-u)*v,u*v],o=i*4;
    for(let c=0;c<4;c++)d[o+c]=s[p+c]*w[0]+s[p+4+c]*w[1]+s[p+W*4+c]*w[2]+s[p+W*4+4+c]*w[3]}
  z.putImageData(I,0,0);q.clearRect(0,0,W,V);q.drawImage(k,0,0)}

// --- ormen: kroppen følger husets omriss med klokka, hodet først ---
const STI=(()=>{let p=[[52,400],[12,232],[66,126],[127,46],[250,34],[366,24],[470,11],[530,62],[620,126],[719,196],[696,300],[671,398],[535,413],[420,424],[325,452],[240,492],[130,502],[66,500],[36,472],[46,432]];
  for(let k=0;k<3;k++)p=p.flatMap((a,i)=>{const b=p[(i+1)%p.length];return[[a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25],[a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75]]});
  const ut=[];let rest=0,sum=0;p.forEach((a,i)=>{const b=p[(i+1)%p.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]),c=(b[0]-a[0])/l,s=(b[1]-a[1])/l;for(;rest<l;rest+=2)ut.push([a[0]+c*rest,a[1]+s*rest,c,s]);rest-=l});return ut})(),RUNDE=STI.length*2;
const FORAN=[STI.findIndex(p=>p[0]<690&&p[1]>380)*2,RUNDE-10],TYKK=.43; // delen av runden som ligger foran huset
const FORANTOPP=Math.min(...STI.slice(FORAN[0]/2,FORAN[1]/2).map(p=>p[1]))+70-60; // laget foran huset er tomt over denne høyden
let bakl,forl,sistS=-99,puls=-9e9,slipp=0,hugg=0;
const ormS=()=>RUNDE*(.1+1.62*Math.min(1,(S.press||0)/TEMPO));
function sted2(s,o){const i=s/2,a=STI[(i|0)%STI.length],b=STI[((i|0)+1)%STI.length],u=i%1,x=a[0]+(b[0]-a[0])*u,y=a[1]+(b[1]-a[1])*u;let c=a[2]+(b[2]-a[2])*u,t=a[3]+(b[3]-a[3])*u;const l=Math.hypot(c,t)||1;c/=l;t/=l;return[x+t*o,y-c*o,c,t]}
const erForan=s=>(s%=RUNDE,s>FORAN[0]&&s<FORAN[1]);
function tegnOrm(hode,stram,k){const R=innerWidth<700?1.25:1.6,M=70;
  if(!bakl){bakl=flate2((B+M*2)*R,(H+M*2)*R);forl=flate2(bakl.width,bakl.height)}
  const G=[bakl,forl].map(l=>{const g=l.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,l.width,l.height);g.setTransform(R,0,0,R,M*R,M*R);g.imageSmoothingQuality='high';return g});
  const kr=IM.kropp,flis=tegnOrm.flis||=(()=>{const k=flate2(kr.width+60,kr.height),z=k.getContext('2d');z.drawImage(kr,0,0);z.drawImage(kr,kr.width,0);return k})(),hh=kr.height*TYKK,steg=3,av=s=>17-stram+Math.max(0,s-RUNDE*.93)/RUNDE*46*(s>RUNDE?1:Math.min(1,(s-RUNDE*.93)/(RUNDE*.07))),hals=58;
  const bit=s=>{const g=G[erForan(s)?1:0],[x,y,c,t]=sted2(s,av(s)),u=((s-hode)/TYKK%kr.width+kr.width*9)%kr.width,uw=steg*(s>RUNDE?3.4:2.6)/TYKK,w=uw*TYKK;
    let a=Math.min(1,s/170);if(erForan(hode))a*=Math.max(0,Math.min(1,(hode-s-30)/130));else if(erForan(s)&&hode-s<160)a*=Math.max(0,Math.min(1,(hode-s-60)/100));if(a<=0)return;
    g.globalAlpha=a;g.setTransform(R*c,R*t,-R*t,R*c,(x+M)*R,(y+M)*R);g.drawImage(flis,u,0,uw,kr.height,-steg/2,-hh*.54,w,hh)};
  // Andre runde ligger utenfor, altså under den første
  for(const[fra,til]of hode>RUNDE?[[RUNDE,hode-hals+4],[0,RUNDE]]:[[0,hode-hals+4]]){
    for(let s=fra;s<til;s+=steg)bit(s);
    if(til<RUNDE||fra){const v=erForan(hode)?0:Math.min(1,Math.max(0,(hode%RUNDE-(hode>RUNDE?75:0))/60),hode%RUNDE<FORAN[0]?Math.max(0,FORAN[0]-hode%RUNDE)/80:1);if(v>0){const s=hode-hals,[x,y,c,t]=sted2(s,av(s)),[x2,y2]=sted2(hode-5,av(hode)+5),vi=Math.atan2(y2-y,x2-x),g=G[0],h=IM.hode,z=TYKK*.84;
      g.globalAlpha=v;g.setTransform(R*Math.cos(vi),R*Math.sin(vi),-R*Math.sin(vi),R*Math.cos(vi),(x+M)*R,(y+M)*R);g.drawImage(h,15,0,h.width-15,h.height,0,-h.height*.5*z,(h.width-15)*z,h.height*z)}}}
  for(const g of G)g.globalAlpha=1;
  // Mørket: ormen er dunkel, men får litt varmt lys fra huset
  for(const g of G){g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-atop';g.fillStyle='rgba(8,10,14,.3)';g.fillRect(0,0,bakl.width,bakl.height);g.globalCompositeOperation='source-over'}
  tegnOrm.M=M}
function ormLag(c,foran,t){if(!TEMPO||!IM.kropp||S.f.ute)return;
  if(!foran){const stram=trinn()*1.3,hode=ormS();if(Math.abs(hode-sistS)>1.2||Math.abs(stram-(ormLag.s??9))>.15){sistS=hode;ormLag.s=stram;tegnOrm(hode,stram)}}
  const l=foran?forl:bakl,M=70;if(!l)return;const a=slipp?Math.max(0,1-(t-slipp)/2600):1;if(!a)return;
  // Klemmen: hele det ferdige laget trekkes litt sammen, så ormen slipper å tegnes på nytt for hvert bilde
  const p=(t-puls)/1500,ut=slipp?1+(1-a)*.16:p>0&&p<1&&!rolig?1-Math.sin(p*Math.PI)*.017:1,R=l.width/(B+M*2),y0=foran?FORANTOPP:0;c.save();c.globalAlpha=a;c.imageSmoothingQuality='low';c.translate(B/2,H/2);c.scale(ut,ut);c.drawImage(l,0,y0*R,l.width,l.height-y0*R,-B/2-M,-H/2-M+y0,B+M*2,H+M*2-y0);c.restore();
  // På det verste trinnet hugger den inn over veggen én gang, og trekker seg ut igjen
  if(foran&&hugg&&(t-hugg>2900||f('dor')))hugg=0;
  if(foran&&hugg){const u=Math.max(0,Math.min(1,(t-hugg)/950,(2900-(t-hugg))/950)),e=u*u*(3-2*u),h=IM.hode,z=.5+e*.85;c.save();c.globalAlpha=Math.min(1,u*5);c.translate(760-e*330,20+e*200);c.rotate(-.55-.1*e);c.scale(-z,z);c.drawImage(h,-h.width*.5,-h.height*.5);
    for(let i=1,w=IM.kropp.width*1.145;i<5;i++)c.drawImage(IM.kropp,-h.width*.5-(w-1)*i+17,-h.height*.5+37,w,IM.kropp.height*1.145);c.restore()}}

// --- klemmene ---
let sisteTrinn=-1,nesteKlem=12,ropt=null,stille=0;
function klem(n){const aapent=apent();Lyd.knirk((aapent?.5:.8)+n*.12);if(n>3)Lyd.brekk();puls=performance.now();if(rolig)return;
  for(const e of[lerret,...(aapent?[$('#ark')]:[])])e.animate([0,1,-1,.7,-.5,.3,0].map(x=>({translate:`${x*(1+n*.6)}px ${-x*(.5+n*.4)}px`})),{duration:800})}
function tikk(dt){const n=trinn();if(n!==sisteTrinn){const opp=sisteTrinn>=0&&n>sisteTrinn;sisteTrinn=n;bygg();if(opp){ropt=KLEM[n];Lyd.brekk();nesteKlem=0}}
  const t=$('#melding').textContent;if(t!==tikk.t||apent()){tikk.t=t;stille=0}else stille+=dt;
  if(ropt&&!apent()&&(stille>4||!t)){if(n===5&&!rolig){hugg=puls=performance.now();Lyd.knirk(1.2)}si(ropt);ropt=null}
  if((nesteKlem-=dt)<=0){klem(n);nesteKlem=[46,40,32,25,18,14][n]*(.8+Math.random()*.4)}}
function nullstillOrm(){sisteTrinn=-1;nesteKlem=12;ropt=null;slipp=hugg=0;sistS=-99}
