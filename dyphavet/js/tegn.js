// Rørene, væsken og alt som kan sitte på dem. Lokale mål som i form.js.
const Tegn=(()=>{const TAU=Math.PI*2,SKJULT='#1d3f52';
  const sti=(c,p)=>{c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath()};
  const lin=(c,x0,y0,x1,y1,...s)=>{const g=c.createLinearGradient(x0,y0,x1,y1);s.forEach(([t,f])=>g.addColorStop(t,f));return g};
  const rad=(c,x,y,r,...s)=>{const g=c.createRadialGradient(x,y,0,x,y,r);s.forEach(([t,f])=>g.addColorStop(t,f));return g};
  const rgb=h=>h[0]==='#'?[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)):h.match(/\d+/g).map(Number),mem={};
  const bl=(h,m,t)=>mem[h+m+t]??=(()=>{const a=rgb(h),b=rgb(m);return`rgb(${a.map((v,i)=>Math.round(v+(b[i]-v)*t))})`})();
  const seg=f=>{const r=[];f.u.forEach((x,i)=>{const l=r.at(-1);if(l&&l.c===x&&!l.h&&!f.h[i])l.v++;else r.push({c:x,v:1,h:!!f.h[i]})});return r};
  const visn=f=>({g:Form.lag('ror',f.cap),seg:seg(f),x:0,y:0,o:[0,0],a:0,lof:0,sl:0,slv:0,rist:0,opptatt:0,propp:Regler.ferdig(f)?1:0,las:f.las.slice(),borte:[],lasB:0,is:f.is,smelt:0,fast:f.fast,ut:f.ut,ring:f.ring,ikke:f.ikke??null,sprekk:f.sprekk??null,fisk:f.fisk||0,dro:0,niv:null,
    bob:Array.from({length:4},()=>({x:Math.random()*2-1,t:Math.random(),r:1+Math.random()*2}))});
  // Ett tegn per farge, for dem som har vansker med å skille fargene
  const symbol=(x,i,r)=>{const mange=(n,r2,a=-Math.PI/2)=>{x.moveTo(Math.cos(a)*r,Math.sin(a)*r);for(let k=1;k<n*(r2?2:1);k++){const v=a+k*Math.PI*(r2?1:2)/n,q=r2&&k%2?r2:r;x.lineTo(Math.cos(v)*q,Math.sin(v)*q)}x.closePath()};x.beginPath();
    [()=>x.arc(0,0,r*.85,0,TAU),()=>mange(5,r*.42),()=>mange(3),()=>x.rect(-r*.75,-r*.75,r*1.5,r*1.5),()=>mange(4),()=>{x.moveTo(0,r*.9);x.bezierCurveTo(-r*1.7,-r*.2,-r*.7,-r*1.3,0,-r*.45);x.bezierCurveTo(r*.7,-r*1.3,r*1.7,-r*.2,0,r*.9)},()=>{x.moveTo(0,-r*1.1);x.quadraticCurveTo(r*1.1,r*.3,r*.55,r*.7);x.quadraticCurveTo(0,r*1.15,-r*.55,r*.7);x.quadraticCurveTo(-r*1.1,r*.3,0,-r*1.1)},()=>{const t=r*.34;x.rect(-t,-r,t*2,r*2);x.rect(-r,-t,r-t,t*2);x.rect(t,-t,r-t,t*2)},()=>mange(6),()=>{x.arc(0,0,r*.9,0,TAU);x.arc(0,0,r*.45,0,TAU,true)},()=>{x.arc(0,0,r*.95,.6,TAU-.6);x.quadraticCurveTo(-r*.3,0,r*.78,r*.54)},()=>{for(const k of[-1,0,1])x.rect(-r,k*r*.72-r*.2,r*2,r*.4)}][i]();x.fill()};

  function vaeske(x,v,flat){const g=v.g;if(!v.seg.length)return;let n;const stille=v.a===0&&Math.abs(v.sl)<.0015&&!v.opptatt;
    if(stille&&v.fast_niv)n=v.fast_niv;else{let sum=0;n=Form.nivaa(g,v.a-v.sl,v.seg.map(s=>sum+=s.v));v.fast_niv=stille?n:null}v.niv=n;
    x.save();sti(x,g.indre);x.clip();x.rotate(-v.a+v.sl);
    for(let i=v.seg.length-1;i>=0;i--){const s=v.seg[i],q=n[i],f=s.h?SKJULT:FARGER[s.c],bunn=i?n[i-1].y:0,ry=Math.min(7,(q.x1-q.x0)*.075),mx=(q.x0+q.x1)/2,rx=(q.x1-q.x0)/2+1;if(s.v<.004)continue;
      if(flat){x.fillStyle=s.h?'#0c2a3a':f;x.fillRect(-400,q.y,800,800);continue}
      const topp=i===v.seg.length-1,gr=x.createLinearGradient(0,q.y,0,Math.max(bunn,q.y+30));gr.addColorStop(0,bl(f,'#ffffff',.16));gr.addColorStop(.55,f);gr.addColorStop(1,bl(f,'#001a40',.22));x.fillStyle=gr;
      x.beginPath();x.moveTo(-400,q.y);x.lineTo(mx-rx,q.y);x.ellipse(mx,q.y,rx,ry,0,Math.PI,0,!topp);x.lineTo(400,q.y);x.lineTo(400,600);x.lineTo(-400,600);x.fill();
      if(topp){x.fillStyle=bl(f,'#ffffff',.42);x.beginPath();x.ellipse(mx,q.y,rx,ry,0,0,TAU);x.fill();x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=1.2;x.stroke()}
      else{x.strokeStyle='rgba(255,255,255,.28)';x.lineWidth=1.4;x.beginPath();x.ellipse(mx,q.y,rx,ry,0,Math.PI,0,true);x.stroke()}
      const h=(i?n[i-1].y:-7)-q.y;
      if(s.h){x.fillStyle='rgba(222,246,255,.8)';x.font='600 27px Jost,system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('?',0,q.y+h/2+4)}
      else if(Lager.d.sym&&!v.a){const m=Math.round(s.v);x.fillStyle=[1,5,6,8,9].includes(s.c)?'rgba(6,30,50,.62)':'rgba(255,255,255,.82)';for(let k=0;k<m;k++){x.save();x.translate(0,q.y+h*(k+.5)/m+3);symbol(x,s.c,11);x.restore()}}}
    if(!flat&&!v.seg[0].h){const y1=n.at(-1).y;for(const b of v.bob){const y=-8+b.t*(y1+8),a=Math.sin(b.t*Math.PI)*.5;x.fillStyle=`rgba(255,255,255,${a})`;x.beginPath();x.arc(b.x*24+Math.sin(b.t*9)*2,y,b.r,0,TAU);x.fill()}}
    x.restore()}

  const D={
    glassBak(c,g){sti(c,g.ytre);c.fillStyle='rgba(170,235,245,.15)';c.fill()},
    glassFram(c,g){c.save();sti(c,g.ytre);c.clip();c.fillStyle=lin(c,-g.b+7,0,g.b-7,0,[0,'rgba(2,20,40,.42)'],[.2,'rgba(2,20,40,0)'],[.5,'rgba(255,255,255,.14)'],[.8,'rgba(2,20,40,0)'],[1,'rgba(2,20,40,.42)']);c.fillRect(-60,-g.H+12,120,g.H);
      c.fillStyle=lin(c,0,-g.H,0,-20,[0,'rgba(255,255,255,.78)'],[1,'rgba(255,255,255,.12)']);c.beginPath();c.roundRect(-26,-g.H+20,6,g.H-56,3);c.fill();c.fillStyle='rgba(255,255,255,.2)';c.beginPath();c.roundRect(24,-g.H+26,3,g.H-70,2);c.fill();c.restore();
      sti(c,g.ytre);c.lineWidth=2.6;c.strokeStyle=lin(c,0,-g.H,0,0,[0,'rgba(214,252,255,.95)'],[1,'rgba(120,214,232,.6)']);c.stroke();c.fillStyle='rgba(200,250,255,.2)';c.beginPath();c.ellipse(0,-g.H+1,36,6,0,0,7);c.fill();c.stroke()},
    // Isblokk rundt røret
    is(c,g){const H=g.H,b=g.b+7,r=[[-b,4],[-b-3,-H*.3],[-b+1,-H*.62],[-b-2,-H*.9],[-b+10,-H-9],[-8,-H-14],[18,-H-8],[b-5,-H-12],[b+2,-H*.8],[b-2,-H*.5],[b+3,-H*.22],[b-1,4]];sti(c,r);c.fillStyle=lin(c,-b,-H,b,0,[0,'rgba(236,252,255,.5)'],[.45,'rgba(150,214,240,.24)'],[1,'rgba(206,242,255,.46)']);c.fill();c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=2.4;c.lineJoin='round';c.stroke();
      c.save();c.clip();c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=1.6;for(const l of[[[-b,-H*.7],[-14,-H*.62],[-20,-H*.42]],[[-14,-H*.62],[12,-H*.8],[8,-H]],[[b,-H*.35],[16,-H*.26],[22,-6]],[[16,-H*.26],[-12,-H*.16],[-b,-H*.2]]]){c.beginPath();l.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke()}
      c.fillStyle='rgba(255,255,255,.3)';for(const[x,w]of[[-b+6,12],[-b+24,5]]){c.beginPath();c.moveTo(x,-H);c.lineTo(x+w,-H);c.lineTo(x+w-8,0);c.lineTo(x-8,0);c.fill()}
      for(let i=0;i<5;i++){c.beginPath();const x=-b+8+i*17,h=16+(i*37%19);c.moveTo(x-7,5);c.lineTo(x,5-h);c.lineTo(x+7,5);c.fillStyle='rgba(255,255,255,.55)';c.fill()}c.restore()},
    // Sprekker i glasset
    sprekk(c,g){const H=g.H;c.save();sti(c,g.ytre);c.clip();c.lineJoin='round';const l=[[[-40,-H*.66],[-20,-H*.6],[-24,-H*.5],[-4,-H*.44],[-10,-H*.33]],[[-24,-H*.5],[-40,-H*.4]],[[-4,-H*.44],[10,-H*.5]],[[40,-H*.36],[22,-H*.3],[26,-H*.2],[8,-H*.13]],[[22,-H*.3],[10,-H*.34]],[[26,-H*.2],[40,-H*.15]]];for(const[f,b,d]of[['rgba(2,20,36,.75)',5,1.5],['rgba(240,254,255,.95)',2.2,0]]){c.strokeStyle=f;c.lineWidth=b;for(const p of l){c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x+d,y+d):c.moveTo(x+d,y+d));c.stroke()}}c.restore()},
    // Kjetting rundt foten og et anker foran på hylla
    fast(c,g){c.save();c.lineCap='round';const kj=(y,b)=>{for(let i=-3;i<=3;i++){const x=i*12.5,q=y+(1-(i/3.4)**2)*b;c.lineWidth=5;c.strokeStyle='#2a2f36';c.beginPath();c.ellipse(x,q,7.5,i%2?3:5,i*-.09,0,TAU);c.stroke();c.lineWidth=2.6;c.strokeStyle=i%2?'#a9b7bf':'#dbe6ea';c.stroke()}};kj(-52,9);
      c.translate(0,-4);const anker=()=>{c.beginPath();c.arc(0,-32,6,0,TAU);c.moveTo(0,-26);c.lineTo(0,10);c.moveTo(-12,-16);c.lineTo(12,-16);c.moveTo(-22,-7);c.quadraticCurveTo(-18,12,0,12);c.quadraticCurveTo(18,12,22,-7);c.moveTo(-28,-1);c.lineTo(-22,-9);c.lineTo(-14,-3);c.moveTo(28,-1);c.lineTo(22,-9);c.lineTo(14,-3)};
      c.lineJoin='round';c.translate(0,10);c.strokeStyle='#1f262d';c.lineWidth=11;anker();c.stroke();c.strokeStyle=lin(c,0,-38,0,14,[0,'#f0f5f6'],[1,'#93a5ae']);c.lineWidth=6;anker();c.stroke();c.restore()}};
  const perle=(c,x,y,r,f)=>{c.fillStyle='#4a3340';c.beginPath();c.arc(x,y,r+3,0,TAU);c.fill();c.fillStyle=f;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();c.fillStyle='rgba(255,255,255,.75)';c.beginPath();c.ellipse(x-r*.32,y-r*.38,r*.34,r*.22,-.6,0,TAU);c.fill()};
  function musling(c,g,f,ap){const y=-g.H;c.save();c.translate(0,y+14);
    const skall=(s,a,b)=>{c.save();c.scale(1,s);c.fillStyle=lin(c,0,-46,0,4,[0,a],[1,b]);c.beginPath();c.moveTo(-47,-2);for(let i=0;i<8;i++){const v=Math.PI*(1-(i+.5)/8),w=Math.PI*(1-(i+1)/8);c.quadraticCurveTo(Math.cos(v)*55,-2-Math.sin(v)*52,Math.cos(w)*47,-2-Math.sin(w)*42)}c.quadraticCurveTo(0,9,-47,-2);c.fill();c.strokeStyle='rgba(104,58,74,.42)';c.lineWidth=2;for(let i=1;i<8;i++){const w=Math.PI*(1-i/8);c.beginPath();c.moveTo(Math.cos(w)*9,-1);c.lineTo(Math.cos(w)*45,-2-Math.sin(w)*40);c.stroke()}c.restore()};
    skall(-.42,'#c79a96','#8d6470');c.save();c.rotate(-ap*.9);c.translate(-ap*14,-ap*22);skall(1,'#fff1e2','#d99f97');c.restore();
    f.length>1?[-17,17].forEach((x,i)=>perle(c,x,-11,12.5,f[i])):f.length&&perle(c,0,-13,15,f[0]);c.restore()}
  function manet(c,g,t){const p=Math.sin(t*2.4),y=-g.H-20+p*3;c.save();c.translate(0,y);c.strokeStyle='rgba(255,190,240,.75)';c.lineWidth=2.6;c.lineCap='round';for(let i=-3;i<=3;i++){c.beginPath();c.moveTo(i*7,0);c.bezierCurveTo(i*8+Math.sin(t*2+i)*5,10,i*7-Math.sin(t*2+i)*6,18,i*8+Math.sin(t*2.4+i)*5,28+(i%2?0:8));c.stroke()}
    const w=31-p*1.5,h=29+p*2;c.fillStyle=rad(c,-8,-16,46,[0,'#fff'],[.35,'#ffb4ec'],[1,'#a64fd0']);c.beginPath();c.moveTo(-w,2);c.bezierCurveTo(-w-2,-h*1.3,w+2,-h*1.3,w,2);for(let i=0;i<5;i++)c.quadraticCurveTo(w-(i+.5)*w*.4,8,w-(i+1)*w*.4,1);c.fill();
    c.fillStyle='#3d1b55';for(const x of[-9,9]){c.beginPath();c.arc(x,-8,3,0,TAU);c.fill()}c.strokeStyle='#3d1b55';c.lineWidth=2;c.beginPath();c.arc(0,-6,5,.3,Math.PI-.3);c.stroke();c.restore()}
  function skilt(c,x,y,t,f='#0c4a70'){c.fillStyle=f;c.beginPath();c.arc(x,y,18,0,TAU);c.fill();c.strokeStyle='#eafcff';c.lineWidth=2.6;c.stroke();c.fillStyle='#fff';c.font='700 24px Jost,system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(t,x,y+1.5)}
  function krabbe(c,g,f,t){const y=-g.H-15,p=Math.sin(t*3)*2;c.save();c.translate(0,y);c.lineCap='round';c.strokeStyle='#a82a22';c.lineWidth=4.5;for(const s of[-1,1]){for(let i=0;i<3;i++){c.beginPath();c.moveTo(s*18,3);c.quadraticCurveTo(s*(30+i*3),-4+i*4,s*(33+i*2),12+i*1.500);c.stroke()}c.beginPath();c.moveTo(s*20,-4);c.quadraticCurveTo(s*36,-8,s*36,-20-p*s);c.stroke();c.fillStyle='#f0563f';c.beginPath();c.arc(s*36,-27-p*s,9.5,s>0?-1.1:Math.PI-1.3+2.400,s>0?4.2:Math.PI*2+4.2-3.100+.6);c.lineTo(s*36,-26-p*s);c.fill();c.fillStyle='#fff';c.strokeStyle='#d8432f';c.lineWidth=3.5;c.beginPath();c.moveTo(s*8,-12);c.lineTo(s*9,-22);c.stroke();c.beginPath();c.arc(s*9,-25,5.5,0,TAU);c.fill();c.fillStyle='#2b1020';c.beginPath();c.arc(s*8,-25,2.700,0,TAU);c.fill()}
    c.fillStyle=lin(c,0,-18,0,14,[0,'#ff7a5c'],[1,'#d23a2c']);c.beginPath();c.ellipse(0,-1,26,15,0,0,TAU);c.fill();c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.ellipse(-8,-8,9,3.4,-.2,0,TAU);c.fill();c.strokeStyle='#5c1218';c.lineWidth=2.4;c.beginPath();c.arc(0,6,6,Math.PI+.4,-.4);c.stroke();c.restore();
    // Forbudsskiltet
    const q=-g.H+40;c.fillStyle='#f6fdff';c.beginPath();c.arc(0,q,21,0,TAU);c.fill();c.fillStyle=f;c.beginPath();c.arc(0,q,14.5,0,TAU);c.fill();c.strokeStyle='#e01f35';c.lineWidth=5;c.beginPath();c.arc(0,q,18.500,0,TAU);c.moveTo(-13,q-13);c.lineTo(13,q+13);c.stroke();c.strokeStyle='#fff';c.lineWidth=1.5;c.beginPath();c.arc(0,q,21.500,0,TAU);c.stroke()}
  function kulefisk(c,g,n,t,dro){const p=1+Math.sin(t*2)*.03;c.save();c.globalAlpha=1-dro**3;c.translate(dro*24,-g.H*.63-dro*(g.H*.75));const s=p*(1-dro*.35);c.scale(s,s);c.fillStyle='#d9901a';for(let i=0;i<16;i++){const a=i/16*TAU;c.beginPath();c.moveTo(Math.cos(a-.12)*28,Math.sin(a-.12)*31);c.lineTo(Math.cos(a)*35,Math.sin(a)*40);c.lineTo(Math.cos(a+.12)*28,Math.sin(a+.12)*31);c.fill()}
    c.fillStyle=lin(c,0,-32,0,34,[0,'#ffc93a'],[.52,'#ffb52a'],[.6,'#fff3d2'],[1,'#ffe3a4']);c.beginPath();c.ellipse(0,0,30,34,0,0,TAU);c.fill();c.fillStyle='rgba(190,96,10,.5)';for(const[x,y,r]of[[-9,-25,4],[5,-27,3],[14,-21,3.5],[-19,-15,3]]){c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}
    for(const x of[-12,12]){c.fillStyle='#fff';c.beginPath();c.arc(x,-9,8,0,TAU);c.fill();c.fillStyle='#1d1430';c.beginPath();c.arc(x*.9,-8,4.4,0,TAU);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(x*.9-1.500,-10,1.500,0,TAU);c.fill()}c.fillStyle='#e8674a';c.beginPath();c.ellipse(0,4,5.5,3.8,0,0,TAU);c.fill();c.fillStyle='#7a1f2c';c.beginPath();c.ellipse(0,4,2.800,1.800,0,0,TAU);c.fill();c.restore();if(n>0)skilt(c,0,-g.H*.63+27,n)}
  const propp=(c,g,f)=>{c.fillStyle='rgba(190,240,250,.88)';c.beginPath();c.roundRect(-28,-g.H-3,56,17,5);c.fill();const y=-g.H-22;c.fillStyle=rad(c,-6,y-5,34,[0,'#fff'],[.35,f],[1,'#0b3a52']);c.beginPath();c.arc(0,y,20,0,7);c.fill();c.fillStyle='rgba(255,255,255,.85)';c.beginPath();c.ellipse(-7,y-7,5,3.4,-.6,0,7);c.fill()};

  let sprites={},sskala=0;
  function sprite(g,del,skala){if(skala!==sskala){sprites={};sskala=skala}const id=del+g.H;if(sprites[id])return sprites[id];const k=document.createElement('canvas'),m=22,s=skala;k.width=Math.ceil((g.b+m)*2*s);k.height=Math.ceil((g.H+m*2)*s);const x=k.getContext('2d');x.scale(s,s);x.translate(g.b+m,g.H+m);D[del](x,g);return sprites[id]={k,x:-g.b-m,y:-g.H-m,w:k.width/s,h:k.height/s}}
  const sp=(c,g,d,s)=>{const p=sprite(g,d,s);c.drawImage(p.k,p.x,p.y,p.w,p.h)};
  // Tegner ett rør i sitt eget system. mellom() tegnes inne i glasset (strålen).
  function ror(c,v,t,skala,mellom){const g=v.g,uk=(c.fillStyle='#000',v);
    sp(c,g,'glassBak',skala);
    if(v.ring!=null&&!v.seg.length){const f=FARGER[v.ring];c.save();c.globalAlpha=.5;c.strokeStyle=f;c.lineWidth=3;c.setLineDash([7,6]);c.beginPath();c.moveTo(0,-82);c.quadraticCurveTo(28,-46,14,-32);c.quadraticCurveTo(0,-20,-14,-32);c.quadraticCurveTo(-28,-46,0,-82);c.stroke();c.restore()}
    vaeske(c,v);if(mellom)mellom();sp(c,g,'glassFram',skala);
    if(v.ring!=null){const y=-g.H+18,f=FARGER[v.ring];c.fillStyle='#0b2636';c.beginPath();c.roundRect(-g.b+2,y-3,g.b*2-4,19,8);c.fill();c.fillStyle=lin(c,-40,0,40,0,[0,bl(f,'#001a40',.35)],[.3,bl(f,'#ffffff',.45)],[.6,f],[1,bl(f,'#001a40',.4)]);c.beginPath();c.roundRect(-g.b+4.500,y-.5,g.b*2-9,14,6);c.fill()}
    if(v.sprekk!=null){sp(c,g,'sprekk',skala);if(!v.propp)skilt(c,0,-34,v.sprekk,v.sprekk?'#8a3a12':'#4a4f58')}
    if(v.fisk>0||v.dro>0){c.save();c.translate(Math.sin(v.lasB*30)*v.lasB*4,0);kulefisk(c,g,v.fisk,v.a?0:t+v.x,v.fisk>0?0:v.dro);c.restore()}
    if(v.ikke!=null&&!v.propp){c.save();c.globalAlpha=v.manet??1;krabbe(c,g,FARGER[v.ikke],t+v.x);c.restore()}
    if(v.fast)sp(c,g,'fast',skala);
    if(v.propp>0){const p=v.propp;c.save();c.globalAlpha=Math.min(1,p*3);const q=1-(1-p)**3;c.translate(0,-(1-(p<1?q*(1+.12*Math.sin(p*Math.PI)):1))*90);propp(c,g,FARGER[v.seg[0]?.c??0]);c.restore()}
    if(v.las.length||v.borte.length){c.save();const alle=v.las.length?0:(v.avd||0);c.globalAlpha=1-alle**2;c.translate(Math.sin(v.lasB*30)*v.lasB*7,-alle*70);musling(c,g,v.las.map(x=>FARGER[x]),alle);c.restore()}
    if(v.is>0||v.smelt>0){c.save();c.globalAlpha=v.is>0?1:v.smelt;const s=v.is>0?1:1+(1-v.smelt)*.12;c.scale(s,s);c.translate(Math.sin(v.lasB*30)*v.lasB*5,0);sp(c,g,'is',skala);if(v.is>0){const y=-g.H*.5;c.fillStyle='#0c4a70';c.beginPath();c.arc(0,y,22,0,TAU);c.fill();c.strokeStyle='#eafcff';c.lineWidth=3;c.stroke();c.fillStyle='#fff';c.font='700 29px Jost,system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(v.is,0,y+2)}c.restore()}
    if(v.ut&&!v.propp){c.save();c.globalAlpha=v.manet??1;if((v.manet??1)>.02)manet(c,g,t+v.x);c.restore()}}
  // Forklaringsbilde: rørene før og etter, med pil mellom
  function eksempel(k,eks){const d=Math.min(2,devicePixelRatio||1),W=k.clientWidth,H=k.clientHeight;k.width=W*d;k.height=H*d;const c=k.getContext('2d');const ant=eks[0].length+eks[1].length,s=Math.min((H-14)/340,W/(ant*104+90));c.scale(d,d);c.translate(W/2-(ant*104+90)*s/2,H-26*s);c.scale(s,s);let x=0;
    eks.forEach((del,j)=>{del.forEach(o=>{const v=visn(Regler.ror({...o,h:o.h||(o.u||[]).map(()=>0)}));c.save();c.translate(x+52,0);ror(c,v,0,s*d);c.restore();x+=104});if(!j){c.strokeStyle='#ffd23e';c.lineWidth=9;c.lineCap=c.lineJoin='round';c.beginPath();c.moveTo(x+16,-125);c.lineTo(x+70,-125);c.moveTo(x+50,-146);c.lineTo(x+71,-125);c.lineTo(x+50,-104);c.stroke();x+=90}});sskala=0}
  return{sti,lin,rad,bl,seg,visn,vaeske,ror,eksempel,symbol}})();
