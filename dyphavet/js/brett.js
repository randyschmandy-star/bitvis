// Spillebrettet: oppstilling, helling, trykk, hint og angre. Regler.js bestemmer, dette viser.
const Brett=(()=>{const $=i=>document.getElementById(i),TAU=Math.PI*2,DEL=5;let lerret,c;
  const lag_=()=>{const k=document.createElement('canvas');return[k,k.getContext('2d')]},[lysL,lc]=lag_(),[bakL,bc]=lag_(),[gl1,g1]=lag_(),[gl2,g2]=lag_();
  const uskarp=(k,x,fra,del)=>{const w=Math.ceil(fra.width/del),h=Math.ceil(fra.height/del);if(k.width!==w||k.height!==h){k.width=w;k.height=h}else x.clearRect(0,0,w,h);x.imageSmoothingQuality='high';x.drawImage(fra,0,0,w,h)};
  const rolig=matchMedia('(prefers-reduced-motion:reduce)').matches;
  let nr=0,z=0,regel=[],V=[],angre=[],rute=null,valgt=-1,trekk=0,hjelp={hint:false,ekstra:false},W=0,H=0,sk=1,dpr=1,maksDpr=2,rader=[],hell=[],gnist=[],fly=[],plank=[],dyr=[],hint=null,ferdige=0,seier=false,paa=false,sist=0,bilder=0,treg=0;
  const kl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),inn=t=>t<.5?2*t*t:1-(2-2*t)**2/2;

  function start(n,fortsett){nr=n;z=Math.floor((n-1)/20);const N=lesNivaa(n);regel=N.s;rute=N.l;angre=[];trekk=0;hjelp={hint:false,ekstra:false};const p=Lager.d.paag;
    if(fortsett&&p&&p.n===n){regel=p.regel;trekk=p.trekk;hjelp=p.hjelp;angre=p.angre||[];rute=trekk||hjelp.ekstra?null:rute}
    hell=[];gnist=[];fly=[];hint=null;valgt=-1;seier=false;ferdige=regel.filter(Regler.ferdig).length;V=regel.map(Tegn.visn);$('nivaa').textContent='Nivå '+n;$('sted').textContent=`${SONER[z].navn}, ${DYBDE(n).toLocaleString('nb-NO')} m`;paa=true;plasser(true);tall()}
  function lagre(){Lager.d.paag=trekk?{n:nr,regel,trekk,hjelp,angre:angre.slice(-60)}:null;Lager.lagre()}
  function tall(){$('trekk').textContent=trekk+' trekk';$('angre').disabled=!angre.length;$('paany').disabled=!trekk&&!hjelp.ekstra;$('ekstra').disabled=hjelp.ekstra}

  function plasser(alt){const r=lerret.getBoundingClientRect();if(!r.width||!paa)return;const nyW=r.width!==W||r.height!==H;W=r.width;H=r.height;dpr=Math.min(devicePixelRatio||1,maksDpr);lerret.width=W*dpr;lerret.height=H*dpr;
    const n=V.length,topp=H<620?62:92,bunn=(H<620?74:104),hb=V.reduce((m,v)=>Math.max(m,v.g.H),0),over=48;let best=null;
    for(let q=1;q<=4;q++){const per=Math.ceil(n/q),s=Math.min((W-20)/(per*104),(H-topp-bunn)/(q*(hb+over+30)+8),1.3);if(!best||s>best.s*.97&&(s>best.s||q<=2))best={s,q}}
    sk=best.s;const rad=(hb+over+30)*sk,fri=(H-topp-bunn)-best.q*rad,luft=Math.min(Math.max(0,fri)/(best.q+1),60*sk);rader=[];let i=0,y=topp+(fri-luft*(best.q-1))/2;
    for(let q=0;q<best.q;q++){const ant=Math.min(Math.ceil((n-i)/(best.q-q)),n-i);y+=(hb+over)*sk;const b=Math.min((W-20)/ant,138*sk);for(let k=0;k<ant;k++,i++){V[i].x=W/2+(k-(ant-1)/2)*b;V[i].y=y}rader.push({y,t:22*sk});y+=30*sk+luft}
    bakL.width=lerret.width;bakL.height=lerret.height;bc.setTransform(dpr,0,0,dpr,0,0);Hav.bak(bc,W,H,z,rader);lysL.width=Math.ceil(W/DEL);lysL.height=Math.ceil(H/DEL);
    if(alt||nyW){dyr=Hav.dyr(z,W,H);plank=Array.from({length:40},()=>({x:Math.random()*W,y:Math.random()*H,r:.6+Math.random()*1.8,f:Math.random()*TAU,v:3+Math.random()*9}))}}

  const pose=(x,v)=>{x.translate(v.o[0],v.o[1]);x.scale(sk,sk);x.rotate(v.a)};
  function flaske(v,t,mellom){c.save();pose(c,v);Tegn.ror(c,v,t,sk*dpr,mellom&&(()=>{c.save();c.setTransform(dpr,0,0,dpr,0,0);mellom();c.restore()}));c.restore()}

  // Én helling. Regelen er alt utført; her flyttes bare det som vises.
  function steg(h,dt){const A=V[h.a],B=V[h.b],g=A.g,P=[B.x+h.r*-3*sk,B.y-(B.g.H+15)*sk];h.t+=dt;
    const ved=v=>{const a=h.r*v,x=h.r*g.munn*sk,y=-g.H*sk,co=Math.cos(a),s=Math.sin(a);return{a,o:[P[0]-(x*co-y*s),P[1]-(x*s+y*co)]}};
    const T1=.28,T2=h.tid,T3=.28,F=ved(Math.max(0,g.vinkel(h.v0)-.12));
    if(h.t<T1){const p=inn(h.t/T1);A.a=F.a*p;A.o=[h.s[0]+(F.o[0]-h.s[0])*p,h.s[1]+(F.o[1]-h.s[1])*p-Math.sin(p*Math.PI)*24*sk]}
    else if(h.t<T1+T2){const p=(h.t-T1)/T2,f=h.n*p,q=ved(g.vinkel(Math.max(.02,h.v0-f))),m=kl(p*6);A.a=F.a+(q.a-F.a)*m;A.o=[F.o[0]+(q.o[0]-F.o[0])*m,F.o[1]+(q.o[1]-F.o[1])*m];A.seg.at(-1).v=Math.max(0,h.sv-f);
      if(!h.ny){h.ny=1;const l=B.seg.at(-1);if(l&&l.c===h.c&&!l.h)h.bv=l.v;else{B.seg.push({c:h.c,v:0,h:false});h.bv=0}}B.seg.at(-1).v=h.bv+kl(p*1.12-.12)*h.n;B.slv+=(Math.random()-.5)*9*dt*(p<.95);h.str=[P,0]}
    else{if(!h.f){h.f=1;A.seg=h.sA;B.seg=h.sB;h.e=[A.a,...A.o];B.opptatt--;etter(h)}
      const p=kl((h.t-T1-T2)/T3),q=inn(p);h.str=p<.42?[P,kl(p/.42)]:null;A.a=h.e[0]*(1-q);A.o=[h.e[1]+(A.x-h.e[1])*q,h.e[2]+(A.y-h.e[2])*q-Math.sin(q*Math.PI)*18*sk];if(p>=1){A.opptatt--;A.a=0;A.slv+=h.r*1.6;A.lof=0;return false}}
    return true}
  function straale(h){if(!h.str)return;const B=V[h.b],[P,t]=h.str,q=B.niv?.at(-1),ye=B.o[1]+(q?q.y:-8)*sk,xe=B.o[0],y0=P[1]+(ye-P[1])*t**1.6;if(y0>=ye)return;const f=FARGER[h.c],w=(8.5-2*t)*sk;c.lineCap='round';
    const l=(b,st,d)=>{c.strokeStyle=st;c.lineWidth=b;c.beginPath();if(t>0){c.moveTo(xe+d,y0)}else{c.moveTo(P[0]+d,P[1]+1);c.quadraticCurveTo(xe+d,P[1]+4*sk,xe+d,P[1]+34*sk)}c.lineTo(xe+d,ye);c.stroke()};l(w,f,0);l(w*.26,'rgba(255,255,255,.6)',-w*.2);
    c.fillStyle=Tegn.bl(f,'#ffffff',.45);for(let i=0;i<4;i++){const u=(h.t*5+i*.25)%1;c.beginPath();c.arc(xe+(i%2?1:-1)*(6+i*4)*u*sk,ye-Math.sin(u*Math.PI)*(9+i*3)*sk,(2.6-u*1.6)*sk,0,TAU);c.fill()}}
  const sprut=(x,y,f,n)=>{for(let i=0;i<n;i++){const a=Math.random()*TAU,s=60+Math.random()*190;gnist.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-130,t:0,l:.6+Math.random()*.6,f:i%3?f:'#ffffff',r:(2+Math.random()*4)*sk,v:Math.random()*6})}};

  function etter(h){const v=V[h.b],f=FARGER[h.c];if(v.sprekk!=null)v.sprekk=h.sprekk;if(h.res.snudd){v.snu=1;Lyd.spill('virvel')}V.forEach((m,i)=>{if(m.puls){m.puls=regel[i]?.puls||m.puls}});if(h.res.nokkel){const A=V[h.a];A.nok=false;Lyd.spill('nokkel');V.forEach((m,i)=>{if(m.kiste)fly.push({x0:A.x,y0:A.y-40*sk,x1:m.x,y1:m.y-m.g.H*.48*sk,t:0,i})})}
    if(h.res.ferdig){v.propp=.001;Lyd.spill('ferdig',ferdige++);sprut(v.x,v.y-v.g.H*sk,f,26);
      h.res.apnet.forEach(i=>{const m=V[i];m.las=m.las.filter(x=>x!==h.c);sprut(m.x,m.y-m.g.H*sk,f,10);if(!m.las.length){m.borte=[1];m.avd=.001}else m.lasB=1;setTimeout(()=>Lyd.spill('laas'),220)});
      V.forEach((m,i)=>{if(m.fisk>0){m.fisk--;if(m.fisk<=0){m.fisk=0;m.dro=.001;sprut(m.x,m.y-m.g.H*.6*sk,'#ffd98a',12);setTimeout(()=>Lyd.spill('fisk'),220)}else m.lasB=1}if(m.is>0){m.is--;if(m.is<=0){m.is=0;m.smelt=1;sprut(m.x,m.y-m.g.H*.5*sk,'#cdf3ff',18);setTimeout(()=>Lyd.spill('is'),220)}else m.lasB=1}})}
    if(h.vant)setTimeout(()=>paa&&seier&&Start.vunnet(nr,trekk,3-hjelp.hint-hjelp.ekstra),850)}

  function trykk(i){hint=null;Start.melding();if(seier)return;if(i<0){valgt=-1;return}const v=V[i],R=regel[i];if(v.opptatt)return;const nei=()=>{Lyd.spill('nei')};
    if(Regler.stengt(R)){v.lasB=1;valgt=-1;nei();return}
    const kanLoftes=R.u.length&&!R.fast&&!Regler.ferdig(R);
    if(valgt<0){if(kanLoftes){valgt=i;v.slv+=.9;Lyd.spill('loft')}else if(R.u.length||R.fast){v.rist=1;nei()}return}
    if(valgt===i){valgt=-1;Lyd.spill('ned');return}
    if(!flytt(valgt,i)){if(kanLoftes){valgt=i;v.slv+=.9;Lyd.spill('loft')}else{v.rist=1;valgt=-1;nei()}}}
  function flytt(a,b){const n=Regler.kan(regel,a,b);if(!n||V[a].opptatt||V[b].opptatt)return false;const A=V[a],B=V[b],foer=Regler.kopi(regel),v0=regel[a].u.length,b0=regel[b].u.length;
    const res=Regler.hell(regel,a,b);angre.push(foer);trekk++;valgt=-1;if(rute){if(rute[0]&&rute[0][0]===a&&rute[0][1]===b)rute.shift();else rute=null}
    const r=B.x<W*.24?-1:B.x>W*.76?1:(A.x<B.x?1:-1),tid=.15+n*.15,vant=Regler.vunnet(regel);if(vant)seier=true;A.opptatt++;B.opptatt++;Lyd.spill('hell',{fra:b0,til:b0+n,tid});
    hell.push({a,b,n,c:res.c,res,v0,sv:A.seg.at(-1).v,r,t:0,tid,vant,sprekk:regel[b].sprekk,s:A.o.slice(),sA:Tegn.seg(regel[a]),sB:Tegn.seg(regel[b])});tall();lagre();return true}

  function tegn(dt,t){c.setTransform(dpr,0,0,dpr,0,0);c.drawImage(bakL,0,0,W,H);Hav.svom(c,dyr,z,W,H,rolig?0:dt,rolig?0:t);hell=hell.filter(h=>steg(h,dt));const lofter=new Set(hell.map(h=>h.a));
    V.forEach((v,i)=>{const p=hint&&(hint[0]===i||hint[1]===i)&&Math.sin(t*6+(hint[1]===i?Math.PI:0))>0;v.lof+=((valgt===i||p?1:0)-v.lof)*kl(dt*16);if(v.lof<.001)v.lof=0;v.rist=Math.max(0,v.rist-dt*3);v.lasB=Math.max(0,v.lasB-dt*2.4);v.slv+=(-v.sl*130-v.slv*3.2)*dt;v.sl=kl(v.sl+v.slv*dt,-.22,.22);
      if(v.propp>0&&v.propp<1)v.propp=Math.min(1,v.propp+dt*2.6);if(v.avd>0&&(v.avd+=dt*1.5)>=1){v.avd=0;v.borte=[]}if(v.dro>0&&(v.dro+=dt*.9)>=1)v.dro=0;if(v.snu>0)v.snu=Math.max(0,v.snu-dt*1.800);if(v.puls)v.apen+=((v.puls===1?1:0)-v.apen)*kl(dt*9);if(v.opna>0&&(v.opna+=dt*1.700)>=1)v.opna=0;if(v.smelt>0)v.smelt=Math.max(0,v.smelt-dt*1.3);if(v.ut||v.ikke!=null)v.manet=kl((v.manet??1)+(lofter.has(i)?-dt*7:dt*4));
      if(!rolig)v.bob.forEach(b=>{b.t+=dt*(.1+b.r*.05);if(b.t>1){b.t=0;b.x=Math.random()*2-1}});
      if(!lofter.has(i)){v.a=0;v.o=[v.x+Math.sin(v.rist*34)*7*v.rist*sk,v.y-v.lof*26*sk]}});
    // Gløden: væsken tegnes smått, gjøres uskarp ved nedskalering og legges på som lys
    lc.setTransform(1/DEL,0,0,1/DEL,0,0);lc.clearRect(0,0,W,H);V.forEach(v=>{lc.save();pose(lc,v);Tegn.vaeske(lc,v,true);lc.restore()});uskarp(gl1,g1,lysL,2.4);uskarp(gl2,g2,gl1,2.2);
    c.save();c.globalCompositeOperation='lighter';c.imageSmoothingQuality='high';c.globalAlpha=.6;c.drawImage(gl1,0,0,W,H);c.globalAlpha=.8;c.drawImage(gl2,0,0,W,H);c.globalAlpha=.6;c.drawImage(gl2,-14*sk,-14*sk,W+28*sk,H+28*sk);c.restore();
    plank.forEach(p=>{if(!rolig){p.y-=p.v*dt;p.x+=Math.sin(t*.6+p.f)*7*dt;if(p.y<-5)p.y=H+5}c.fillStyle=`rgba(170,255,242,${.2+.3*Math.abs(Math.sin(t*.8+p.f))})`;c.beginPath();c.arc(p.x,p.y,p.r,0,TAU);c.fill()});
    V.forEach((v,i)=>{if(lofter.has(i))return;const h=kl(1-(v.y-v.o[1])/(60*sk));c.save();c.translate(v.x,v.y+2*sk);c.scale(sk,sk*.17);c.fillStyle=Tegn.rad(c,0,0,64,[0,`rgba(0,10,24,${.6*h})`],[.6,`rgba(0,10,24,${.3*h})`],[1,'rgba(0,10,24,0)']);c.fillRect(-70,-70,140,140);c.restore()});
    V.forEach((v,i)=>{if(!lofter.has(i)){const s=hell.filter(h=>h.b===i);flaske(v,t,s.length?()=>s.forEach(straale):null)}});lofter.forEach(i=>flaske(V[i],t));
    if(valgt>=0||hint){const i=hint?hint[1]:-1;if(i>=0){const v=V[i];c.fillStyle='#ffd23e';c.save();c.translate(v.x,v.y-(v.g.H+(v.ut||v.ikke!=null||v.las.length||v.puls?72:v.trang?50:26))*sk+Math.sin(t*6)*5*sk);c.scale(sk,sk);c.beginPath();c.moveTo(-15,-20);c.lineTo(15,-20);c.lineTo(0,0);c.fill();c.restore()}}
    fly=fly.filter(f=>{f.t+=dt*1.500;const p=inn(kl(f.t)),x=f.x0+(f.x1-f.x0)*p,y=f.y0+(f.y1-f.y0)*p-Math.sin(p*Math.PI)*90*sk;if(f.t>=1){const m=V[f.i];if(m&&m.kiste){m.kiste=false;m.opna=.001;sprut(f.x1,f.y1,'#ffd97a',14);Lyd.spill('laas')}return false}Tegn.nokkel(c,x,y,sk*1.500,p*TAU);return true});
    gnist=gnist.filter(g=>{g.t+=dt;if(g.t>g.l)return false;g.vy+=420*dt;g.x+=g.vx*dt;g.y+=g.vy*dt;c.save();c.globalAlpha=1-(g.t/g.l)**2;c.translate(g.x,g.y);c.rotate(g.v+g.t*5);c.fillStyle=g.f;c.beginPath();c.moveTo(0,-g.r*1.6);for(const[x,y]of[[1.6,0],[0,1.6],[-1.6,0],[0,-1.6]])c.quadraticCurveTo(0,0,g.r*x,g.r*y);c.fill();c.restore();return true})}

  const loop=t=>{if(!paa){sist=0;return}requestAnimationFrame(loop);const raa=(t-sist)/1000,dt=sist?Math.min(.034,raa):0;sist=t;
    // Senk oppløsningen litt på enheter som ikke holder følge
    if(raa<.25&&raa>0){treg+=raa;if(++bilder>=90){if(treg/bilder>.024&&maksDpr>1.25&&!hell.length&&!document.hidden){maksDpr=Math.max(1.25,Math.min(dpr,maksDpr)-.35);plasser()}bilder=treg=0}}
    tegn(dt,t/1000)};
  const stille=()=>!hell.length;
  const settRegel=r=>{regel=r;fly=[];ferdige=regel.filter(Regler.ferdig).length;V=regel.map(Tegn.visn);valgt=-1;hint=null;rute=null;seier=false;plasser();tall();lagre()};
  function tilbake(n=1){if(!stille()||angre.length<n)return;let r;for(let i=0;i<n;i++)r=angre.pop();trekk=Math.max(0,trekk-n);Lyd.spill('ned');settRegel(r)}
  function ekstra(){if(hjelp.ekstra||!stille()||seier)return;hjelp.ekstra=true;const r=rute;angre.forEach(s=>s.push(Regler.ror()));regel.push(Regler.ror());settRegel(regel);rute=r;Lyd.spill('loft');Lager.d.paag={n:nr,regel,trekk,hjelp,angre};Lager.lagre()}
  function visHint(){if(!stille()||seier)return;valgt=-1;if(!rute||!rute.length)rute=Regler.los(regel,14000);if(rute&&rute.length){hjelp.hint=true;hint=rute[0];lagre();return}
    // Blindspor: finn det siste stedet det fortsatt går opp
    let lo=0,hi=angre.length-1;while(lo<hi){const m=(lo+hi+1)>>1;Regler.los(angre[m],8000)?lo=m:hi=m-1}const n=Math.max(1,angre.length-lo);hjelp.hint=true;
    if(!angre.length)return Start.melding('Jeg finner ikke veien videre herfra. Prøv ekstra rør, eller start på nytt.');Start.melding(Regler.sikker?'Herfra går det ikke opp lenger.':'Det er lettere å løse herfra hvis du går litt tilbake.',`Angre ${n} trekk`,()=>tilbake(n))}
  function klar(){lerret=$('brett');c=lerret.getContext('2d');lerret.addEventListener('pointerdown',e=>{e.preventDefault();const r=lerret.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;let b=-1,d=1e9;V.forEach((v,i)=>{const dx=Math.abs(x-v.x);if(dx<62*sk&&y<v.y+30*sk&&y>v.y-(v.g.H+46)*sk&&dx<d){d=dx;b=i}});trykk(b)});
    new ResizeObserver(()=>{if(paa&&lerret.clientWidth&&(lerret.clientWidth!==Math.round(W)||lerret.clientHeight!==Math.round(H)))plasser()}).observe(lerret)}
  return{klar,start(n,f){const gikk=paa;start(n,f);if(!gikk)requestAnimationFrame(loop)},stopp(){paa=false;hell=[];seier=false},tilbake,ekstra,hint:visHint,omigjen(){if(stille()){Lager.d.paag=null;start(nr);Lager.lagre()}},plasser,
    proev:{flytt,trykk,stille,regel:()=>regel,vunnet:()=>Regler.vunnet(regel),pos:i=>[V[i].x,V[i].y-60*sk],rute:()=>rute,sk:()=>sk,V:()=>V,hintet:()=>hint}}})();
