// Jenta: det hun eier og har på seg, tegningen av henne ovenfra og forfra, og menyen der hun kler på seg og handler.
// UTVALG[plass]: [id, navn, pris]. Pris 0 har hun fra start. Pris 'v1' fås bare som premie for verden 1. Tegningene heter det samme i kilde/figurer_jente.py.
const UTVALG={
  frisyre:[['fletter','Fletter',0],['kort','Kort hår',0],['hale','Hestehale',30],['kroller','Krøller',40]],
  farge:[['brun','Brunt',0],['lys','Lyst',0],['svart','Svart',0],['rod','Rødt',0],['rosa','Rosa',40],['blaa','Blått',40],['lilla','Lilla',40],['regnbue','Regnbue',120]],
  klar:[['vanlig','Snekkerbukse',0],['stjerne','Stjernegenser',25],['blomst','Blomsterkjole',35],['regn','Regnjakke',35],['idrett','Fotballdrakt',40],['pirat','Piratdrakt',50],['detektiv','Detektivfrakk',60],['heks','Heksekjole',60],['ridder','Ridderdrakt',70],['prinsesse','Prinsessekjole',80],['rom','Romdrakt',90],['enhjorning','Enhjørningsdrakt',100]],
  sko:[['graa','Grå sko',0],['rode','Røde sko',15],['gule','Gule støvler',15],['glitter','Glittersko',30],['roller','Rulleskøyter',50],['gull','Gullsko',80]],
  hatt:[['sloyfe','Sløyfe',10],['lue','Vinterlue',20],['caps','Caps',20],['blomster','Blomsterkrans',25],['orer','Kattører',30],['pirat','Pirathatt',40],['detektiv','Detektivlue',40],['heks','Heksehatt',45],['flosshatt','Flosshatt',50],['hjelm','Romhjelm',70],['krone','Krone',100],['stjernekrone','Stjernekrone','v1'],['dragehette','Dragehette','v2']],
  briller:[['runde','Runde briller',15],['sol','Solbriller',25],['lapp','Piratlapp',25],['hjerte','Hjertebriller',35],['stjerne','Stjernebriller',35]],
  rygg:[['sekk','Ryggsekk',25],['kappe','Rød kappe',45],['stjernekappe','Stjernekappe',60],['sommerfugl','Sommerfuglvinger',75],['engel','Hvite vinger',75],['rakett','Rakettsekk',110]],
  hand:[['is','Is',10],['blomst','Blomst',10],['ballong','Ballong',20],['lupe','Lupe',30],['lykt','Lykt',30],['sverd','Tresverd',45],['stav','Tryllestav',60]],
  spor:[['poter','Poter',30],['blomster','Blomster',40],['hjerter','Hjerter',40],['bobler','Bobler',40],['noter','Noter',40],['stjerner','Stjerner',60]],
  venn:[['kylling','Kylling',80],['kanin','Kanin',90],['valp','Valp',100],['robot','Robot',120],['drage','Liten drage',150],['enhjorning','Liten enhjørning','v3']],
  bak:[['papir','Lyseblå',0],['sol','Solstråler',15],['hav','Havet',15],['hjerter','Hjerter',20],['jungel','Jungel',20],['natt','Stjernehimmel',30],['regnbue','Regnbue',30],['gull','Gull',60]]
};
const FANER=[['Hår','frisyre','farge'],['Klær','klar'],['Sko','sko'],['På hodet','hatt'],['Briller','briller'],['På ryggen','rygg'],['I hånda','hand'],['Fotspor','spor'],['Venn','venn'],['Bakgrunn','bak']];
const FAST={frisyre:'fletter',farge:'brun',klar:'vanlig',sko:'graa',bak:'papir'}; // plasser som alltid har noe
const paaSeg=()=>({...FAST,...PROFIL.paa}),eier=(p,v)=>v[2]===0||(PROFIL.eier[p]||[]).includes(v[0]);
const lagD=(k,n,x,y,s)=>{const m=MAAL.jente[n];if(!m)throw new Error('Mangler bilde: '+n);const[a,b,w,h,ox,oy]=m;if(w>1)k.drawImage(ATLAS.jente,a,b,w,h,x+ox*s,y+oy*s,w*s,h*s)};
// Forfra. (x,y) er midten av figuren, s er størrelsen på bildet
function tegnForfra(k,x,y,s,p=paaSeg()){
  const t=n=>lagD(k,n,x,y,s),h=p.frisyre+'_'+p.farge;
  if(p.rygg)t('dr_'+p.rygg);t(`d${h}_b`);t('ds_'+p.sko);t('dk_'+p.klar);t('dhode');t(`d${h}_f`);if(p.briller)t('db_'+p.briller);if(p.hatt)t('dh_'+p.hatt);if(p.hand)t('di_'+p.hand);
}
// Ovenfra i rommet. n er hvilket steg hun er midt i
function tegnOvenfra(k,x,y,v,n){
  const p=paaSeg(),t=(b,dy=0)=>lagD(k,b,0,dy,1/3);k.save();k.translate(x,y);k.rotate(v);
  t('ts_'+p.sko+n);t('tk_'+p.klar+n);if(p.rygg)t('tr_'+p.rygg);t(`t${p.frisyre}_${p.farge}`);if(p.briller)t('tb_'+p.briller);if(p.hatt)t('th_'+p.hatt);if(p.hand)t('ti_'+p.hand,[0,-10.5,10.5][n]);k.restore();
}
// Bildet i hjørnet er alltid synlig
function tegnMeg(){
  for(const l of document.querySelectorAll('canvas.meg')){const b=l.width=l.height=264,k=l.getContext('2d'),p=paaSeg();k.clearRect(0,0,b,b);lagD(k,'bg_'+p.bak,b/2,b/2,b/390*1.02);tegnForfra(k,b/2,b*.5+84,.64)}
  for(const e of document.querySelectorAll('.penger b'))e.textContent=PROFIL.penger;
}
// Fotspor etter henne og vennen som følger med
let sporL=[],venn=null;
const nullstillFolge=()=>{sporL=[];venn=null};
function settSpor(){const p=PROFIL.paa.spor;if(!p)return;const s=sporL.length%2?-8:8;sporL.push({n:'sp_'+p,x:S.x+Math.cos(S.v)*s,y:S.y+Math.sin(S.v)*s,v:S.v,t:performance.now()});if(sporL.length>26)sporL.shift()}
function tegnFolge(t,dt){
  const naa=performance.now();for(const s of sporL){const a=1-(naa-s.t)/4500;if(a<=0)continue;c.save();c.globalAlpha=Math.min(1,a*1.4);c.translate(s.x,s.y);c.rotate(s.v);lagD(c,s.n,0,0,1/3);c.restore()}
  const n=PROFIL.paa.venn;if(!n){venn=null;return}
  if(!venn)venn={x:S.x-Math.sin(S.v)*46,y:S.y+Math.cos(S.v)*46,v:S.v,g:0};
  const dx=S.x-venn.x,dy=S.y-venn.y,l=Math.hypot(dx,dy);if(l>44){const f=Math.min(1,dt*7)*(l-44)/l;venn.x+=dx*f;venn.y+=dy*f;const m=Math.atan2(dy,dx)+Math.PI/2;venn.v+=(((m-venn.v+Math.PI)%6.283185+6.283185)%6.283185-Math.PI)*Math.min(1,dt*9);venn.g+=dt*Math.min(3,(l-44)/4)}
  c.save();c.translate(venn.x,venn.y);c.rotate(venn.v+Math.sin(venn.g*9)*.13);c.fillStyle='rgba(43,43,68,.16)';c.beginPath();c.ellipse(2,4,12,14,0,0,7);c.fill();lagD(c,'v_'+n,0,0,1/3);c.restore();
}
// --- menyen hennes ---
const MYNT=()=>`<img src="${jenteUrl('mynt')}" alt="mynter">`;
const jenteUrler={};
function jenteUrl(n){if(jenteUrler[n])return jenteUrler[n];const[x,y,w,h]=MAAL.jente[n],k=document.createElement('canvas');k.width=w;k.height=h;k.getContext('2d').drawImage(ATLAS.jente,x,y,w,h,0,0,w,h);return jenteUrler[n]=k.toDataURL('image/png')}
// Lite bilde av en vare, så stor den blir i ruta
function vareBilde(plass,id){
  const k=document.createElement('canvas');k.width=k.height=180;const x=k.getContext('2d'),p=paaSeg();
  if(plass==='frisyre'||plass==='farge'){const q={...p,[plass]:id},h=q.frisyre+'_'+q.farge;for(const n of[`d${h}_b`,'dhode',`d${h}_f`])lagD(x,n,90,168,.46);return k}
  const n={klar:'dk_',sko:'ds_',hatt:'dh_',briller:'db_',rygg:'dr_',hand:'di_',spor:'sp_',venn:'v_',bak:'bg_'}[plass]+id,[a,b,w,h]=MAAL.jente[n],s=Math.min(160/w,160/h,2.4);x.drawImage(ATLAS.jente,a,b,w,h,90-w*s/2,90-h*s/2,w*s,h*s);return k;
}
let faneNr=1;
function jentemeny(etter){
  let prov={},valgt=null; // prov: det hun prøver uten å eie
  const a=ark(`<div class="skap"><div class="dukke"><canvas id="dukka" width="560" height="760"></canvas><div class="penger">${MYNT()}<b></b></div></div><div class="skaphoyre"><div class="faner"></div><div class="varer"></div><div class="kjop"></div></div></div>`),lukk0=a.querySelector('.lukk');
  a.classList.add('bred');lukk0.onclick=()=>{lukk();tegnMeg();if(etter)etter()};
  const vis=()=>{const k=$('dukka').getContext('2d'),p={...paaSeg(),...prov};k.clearRect(0,0,560,760);k.save();avrundetI(k,6,6,548,748,46);k.clip();lagD(k,'bg_'+p.bak,280,380,2.02);k.restore();k.lineWidth=7;k.strokeStyle='#2B2B44';avrundetI(k,6,6,548,748,46);k.stroke();k.fillStyle='rgba(43,43,68,.2)';k.beginPath();k.ellipse(280,672,130,20,0,0,7);k.fill();tegnForfra(k,280,390,.92,p);if(p.venn){lagD(k,'v_'+p.venn,466,620,1.15)}if(p.spor)for(let i=0;i<3;i++)lagD(k,'sp_'+p.spor,70+i*42,700-i%2*24,.8);tegnMeg()};
  const tegnVarer=()=>{const[,...pl]=FANER[faneNr];a.querySelector('.varer').replaceChildren(...pl.flatMap(q=>UTVALG[q].map(v=>{const mitt=eier(q,v),bruker=paaSeg()[q]===v[0],proves=prov[q]===v[0],premie=typeof v[2]==='string',b=knappEl('vare'+(bruker&&!(q in prov)?' paa':'')+(proves?' proves':'')+(mitt?'':' ikke'),'',()=>{
      if(!mitt){if(proves){delete prov[q];valgt=null}else{prov={[q]:v[0]};valgt=[q,v]}Lyd('trykk')}
      else{prov={};valgt=null;if(bruker&&!(q in FAST))delete PROFIL.paa[q];else PROFIL.paa[q]=v[0];if(q==='venn'||q==='spor')nullstillFolge();Lyd('bit');lagreProfil()}
      vis();tegnVarer();tegnKjop()},v[1]);b.append(vareBilde(q,v[0]));const s=document.createElement('span');s.innerHTML=mitt?v[1]:premie?`<img src="${jenteUrl('laas')}" alt="Låst">Verden ${v[2][1]}`:`${MYNT()}${v[2]}`;b.append(s);return b})))};
  const tegnKjop=()=>{const d=a.querySelector('.kjop');if(!valgt){d.innerHTML='<p>Trykk på det du vil ha på deg.</p>';return}const[q,v]=valgt;if(typeof v[2]==='string'){d.innerHTML=`<p>${v[1]} er premien for å løse alle rommene i verden ${v[2][1]}.</p>`;return}
    const mangler=v[2]-PROFIL.penger;if(mangler>0){d.innerHTML=`<p>${v[1]} koster ${v[2]} mynter. Du mangler ${mangler}.</p>`;return}
    d.replaceChildren(knappEl('stor',`Kjøp ${v[1].toLowerCase()} for ${v[2]} ${MYNT()}`,()=>{PROFIL.penger-=v[2];(PROFIL.eier[q]??=[]).push(v[0]);PROFIL.paa[q]=v[0];prov={};valgt=null;if(q==='venn'||q==='spor')nullstillFolge();lagreProfil();Lyd('kasse');vis();tegnVarer();tegnKjop();$('dukka').classList.remove('hopp');void $('dukka').offsetWidth;$('dukka').classList.add('hopp')}))};
  a.querySelector('.faner').append(...FANER.map(([n],i)=>{const b=knappEl('fane'+(i===faneNr?' valgt':''),n,()=>{faneNr=i;prov={};valgt=null;Lyd('trykk');a.querySelectorAll('.fane').forEach((e,j)=>e.classList.toggle('valgt',j===i));a.querySelector('.varer').scrollTop=0;vis();tegnVarer();tegnKjop()});return b}));
  vis();tegnVarer();tegnKjop();
}
const avrundetI=(k,x,y,w,h,r)=>{k.beginPath();k.moveTo(x+r,y);k.arcTo(x+w,y,x+w,y+h,r);k.arcTo(x+w,y+h,x,y+h,r);k.arcTo(x,y+h,x,y,r);k.arcTo(x,y,x+w,y,r);k.closePath()};
