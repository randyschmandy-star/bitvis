// Feiringen når et rom er løst: konfetti, fyrverkeri, dans, stjerner som lander én etter én, og mynter som telles opp.
const ROLIG=matchMedia('(prefers-reduced-motion:reduce)').matches;
let festNr=0;
function konfetti(styrke=1){
  const l=$('fest'),k=l.getContext('2d'),min=++festNr,F=['#D8402F','#F2C230','#2F7FCB','#3E9B4F','#8A5FC0','#E88AA6'],W=l.width=innerWidth,H=l.height=innerHeight,B=[];l.hidden=false;
  const bit=(x,y,vx,vy,type)=>B.push({x,y,vx,vy,v:Math.random()*6,dv:Math.random()*8-4,f:F[Math.floor(Math.random()*6)],s:5+Math.random()*8,type,liv:type==='gnist'?1.1:5});
  const kanon=(x,r)=>{for(let i=0;i<60*styrke;i++){const v=-Math.PI/2+r+(Math.random()-.5)*.8,f=H*(.7+Math.random()*.75);bit(x,H+10,Math.cos(v)*f,Math.sin(v)*f,i%7===0?'stjerne':'papir')}};
  const rakett=()=>{if(min!==festNr)return;const x=W*(.12+Math.random()*.76),y=H*(.1+Math.random()*.3),f=F[Math.floor(Math.random()*6)];Lyd('smell');for(let i=0;i<42;i++){const v=i/42*6.283,q=130+Math.random()*130;bit(x,y,Math.cos(v)*q,Math.sin(v)*q,'gnist');B.at(-1).f=i%3?f:'#FFE98A'}};
  if(ROLIG){for(let i=0;i<50;i++)bit(Math.random()*W,Math.random()*H*.4,0,30,'papir')}else{kanon(W*.04,.42);kanon(W*.96,-.42);const n=Math.round(5*styrke);for(let i=0;i<n;i++)setTimeout(rakett,500+i*650);setTimeout(()=>{if(min===festNr){kanon(W*.04,.5);kanon(W*.96,-.5)}},2400)}
  let for_=performance.now();const slutt=for_+(styrke>1?12000:8500);
  const ga=t=>{if(min!==festNr)return;const dt=Math.min(.05,(t-for_)/1000);for_=t;k.clearRect(0,0,W,H);
    for(const b of B){b.liv-=dt;if(b.liv<=0)continue;if(b.type==='gnist'){b.vx*=1-1.6*dt;b.vy=b.vy*(1-1.6*dt)+90*dt}else{b.vx*=1-1.3*dt;b.vy=Math.min(b.vy+H*.95*dt,150+b.s*5);b.x+=Math.sin(t/300+b.s)*.8}b.x+=b.vx*dt;b.y+=b.vy*dt;b.v+=b.dv*dt;
      k.save();k.globalAlpha=Math.min(1,b.liv);k.translate(b.x,b.y);k.rotate(b.v);k.fillStyle=b.f;if(b.type==='gnist'){k.beginPath();k.arc(0,0,3.4,0,7);k.fill()}else if(b.type==='stjerne'){k.beginPath();for(let i=0;i<10;i++){const r=i%2?b.s*.6:b.s*1.35,v=i*.6283;k.lineTo(Math.sin(v)*r,-Math.cos(v)*r)}k.fill()}else{k.scale(1,Math.cos(t/140+b.s));k.fillRect(-b.s*.6,-b.s*.4,b.s*1.2,b.s*.8)}k.restore()}
    if(t<slutt)requestAnimationFrame(ga);else l.hidden=true};requestAnimationFrame(ga);
}
const stoppFest=()=>{festNr++;$('fest').hidden=true};
const SCORETEKST=['Du klarte det helt til slutt! Prøv gjerne igjen, så får du stjerner.','Bra jobbet! Du fikk én stjerne.','Kjempebra! Du fikk to stjerner.','Fantastisk! Du fikk alle tre stjernene!'];
const UTENTEKST='Helt uten hint! Du er en ekte rømningsmester, og får ekstra mynter.';
function feir(r,b){
  Lyd('fanfare');konfetti(1+(b.score===3?.3:0));
  const katter=['Tiko','Theo','Tarzan'].map((n,i)=>`<img class="festkatt k${i}" src="${url('hode_'+n)}" alt="">`).join(''),neste=nesteRom(r);
  const a=ark(`<div class="festark"><div class="scene">${katter}<canvas id="danser" width="560" height="700"></canvas></div><div class="resultat"><h1>Du klarte det!</h1><p>${r.ferdig}</p><div class="trestj">${[0,1,2].map(i=>`<i><img src="${jenteUrl('tomstjerne')}" alt=""><img class="full" src="${jenteUrl('fullstjerne')}" alt=""></i>`).join('')}</div><div class="tjent"><div class="penger">${MYNT()}<b>${PROFIL.penger-b.tjent-(b.verden>=0?100:0)}</b></div><span></span></div><div class="kol" hidden></div></div></div>`,false);
  a.classList.add('bred');const k=$('danser').getContext('2d');lagD(k,'bg_'+paaSeg().bak,280,350,0.001);tegnForfra(k,280,380,.98);if(PROFIL.paa.venn)lagD(k,'v_'+PROFIL.paa.venn,478,590,1.2);
  const levende=()=>a.querySelector('.trestj')&&$('danser')?.getContext('2d')===k,S_=[...a.querySelectorAll('.trestj i')],start=PROFIL.penger-b.tjent-(b.verden>=0?100:0);
  for(let i=0;i<b.score;i++)setTimeout(()=>{if(!levende())return;S_[i].classList.add('landet');Lyd('stjerne'+i)},900+i*620);
  const etter=900+b.score*620+250;
  setTimeout(()=>{if(!levende())return;si(b.uten?UTENTEKST:SCORETEKST[b.score]);const s=a.querySelector('.tjent span');s.innerHTML=b.tjent?`+${b.tjent} mynter${b.ekstra?`<em>30 ekstra fordi du ikke brukte hint!</em>`:''}`:'Myntene for dette rommet har du fått før.';let n=0;const t=setInterval(()=>{if(!levende())return clearInterval(t);n=Math.min(b.tjent,n+Math.max(1,Math.ceil(b.tjent/22)));a.querySelector('.tjent b').textContent=start+n;if(n<b.tjent)Lyd('tikk');else clearInterval(t)},60);tegnMeg()},etter);
  setTimeout(()=>{if(!levende())return;const d=a.querySelector('.kol');d.hidden=false;const til=(t,f,lys)=>d.append(knappEl('stor'+(lys?' lys':''),t,()=>{stoppFest();f()}));
    if(b.verden>=0)til('Se premien!',()=>feirVerden(b.verden));else if(neste)til(`Neste rom: ${neste.navn}`,()=>startRom(neste));til('Kle på jenta',()=>jentemeny(()=>visMeny()),1);til('Spill en gang til',()=>{nytt();lukk()},1);til('Velg rom',()=>visMeny(),1)},etter+700);
}
// Alle ti rommene i en verden er løst: pokal, gave og ny verden
function feirVerden(i){
  const v=VERDENER[i],n=VERDENER[i+1],[pl,id]=v.gave,vare=UTVALG[pl].find(x=>x[0]===id);Lyd('fanfare');konfetti(2.2);
  const a=ark(`<div class="verdenfest"><h1>${v.navn} er fullført!</h1><div class="rad"><img class="pokal" src="${jenteUrl('pokal')}" alt="Pokal"><div class="gave"></div></div><p>Du får ${vare[1].toLowerCase()} og 100 mynter.${n?` Nå er «${n.navn}» åpen!`:' Du har løst hele spillet!'}</p><div class="kol"></div></div>`,false);
  a.querySelector('.gave').append(vareBilde(pl,id));si(n?'Alle ti rommene er løst! En helt ny verden er åpen.':'Alle rommene er løst! Du er verdensmester i rømningsrom!');
  const d=a.querySelector('.kol');d.append(knappEl('stor','Prøv premien',()=>{stoppFest();PROFIL.paa[pl]=id;lagreProfil();if(pl==='venn')nullstillFolge();faneNr=FANER.findIndex(f=>f.includes(pl));jentemeny(()=>visMeny('',n?i+1:i))}),knappEl('stor lys',n?`Gå til ${n.navn}`:'Velg rom',()=>{stoppFest();visMeny('',n?i+1:i)}));
}
