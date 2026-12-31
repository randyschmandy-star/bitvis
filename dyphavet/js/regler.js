// Reglene og løseren. Ingen tegning her, så filen kan også kjøres i node.
// Rør: {cap, u:[farge nederst..øverst], h:[skjult?], las:[farger som må samles], fast:kan ikke heve seg (tar bare imot),
//       ut:kan bare tømmes, ring:tar bare imot denne fargen (eller null), is:antall ferdige rør før isen smelter,
//       ikke:farge krabben nekter å ta imot, sprekk:antall påfyllinger røret tåler (eller null), fisk:antall ferdige rør før kulefisken drar (tar halve plassen),
//       nok:nøkkelen ligger i røret til det er tomt, kiste:hengelås til nøkkelen er tatt, trang:én del om gangen, virvel:snur innholdet ved påfylling, puls:sjøanemone, 1 åpen 2 lukket, bytter hvert trekk}
const Regler={
  ror:(o={})=>({cap:4,u:[],h:[],las:[],fast:false,ut:false,ring:null,is:0,ikke:null,sprekk:null,fisk:0,nok:false,kiste:false,trang:false,virvel:false,puls:0,...o}),
  kopi:s=>s.map(f=>({...f,u:f.u.slice(),h:f.h.slice(),las:f.las.slice()})),
  topp(f){let n=f.u.length,i=n;const c=f.u[n-1];while(i&&f.u[i-1]===c)i--;return{c,n:n-i}},
  ferdig:f=>f.cap===4&&f.u.length===4&&f.u[0]===f.u[1]&&f.u[1]===f.u[2]&&f.u[2]===f.u[3],
  plass:f=>f.fisk>0?2:f.cap,
  stengt:f=>f.las.length>0||f.is>0||!!f.kiste||f.puls===2,
  // Hvor mange deler som kan helles fra a til b, 0 hvis det ikke går
  kan(s,a,b){const A=s[a],B=s[b];if(a===b||!A.u.length||A.fast||B.ut||this.stengt(A)||this.stengt(B)||B.sprekk===0||B.u.length>=this.plass(B)||this.ferdig(A))return 0;
    const t=this.topp(A);if(B.ring!=null&&B.ring!==t.c||B.ikke!=null&&B.ikke===t.c)return 0;if(B.u.length&&B.u[B.u.length-1]!==t.c)return 0;return Math.min(t.n,this.plass(B)-B.u.length,A.trang||B.trang?1:9)},
  vis(f){const t=f.u.length?this.topp(f).n:0;for(let i=0;i<t;i++)f.h[f.u.length-1-i]=false},
  hell(s,a,b){const n=this.kan(s,a,b);if(!n)return null;const A=s[a],B=s[b],c=A.u[A.u.length-1];
    for(let i=0;i<n;i++){A.u.pop();A.h.pop();B.u.push(c);B.h.push(false)}
    if(B.sprekk!=null)B.sprekk--;this.vis(A);const snudd=!!B.virvel&&B.u.length>n;if(B.virvel){B.u.reverse();B.h.reverse();this.vis(B)}
    let nokkel=false;if(A.nok&&!A.u.length){A.nok=false;nokkel=true;s.forEach(f=>f.kiste=false)}for(const f of s)if(f.puls)f.puls=3-f.puls;const apnet=[],tint=[],dro=[],ferdig=this.ferdig(B);
    if(ferdig){s.forEach((f,i)=>{if(f.las.includes(c)){f.las=f.las.filter(x=>x!==c);apnet.push(i)}if(f.is>0&&--f.is===0)tint.push(i);if(f.fisk>0&&--f.fisk===0)dro.push(i)})}
    return{n,c,apnet,tint,dro,snudd,nokkel,ferdig}},
  vunnet:s=>s.every(f=>!f.u.length||Regler.ferdig(f)),
  saer:f=>f.ikke!=null||f.sprekk!=null||f.fisk>0||f.trang||f.virvel||f.puls>0||f.nok,
  merke(f){return'k'+(f.ikke??'')+'s'+(f.sprekk??'')+'p'+(f.fisk||0)+(f.nok?'n':'')+(f.kiste?'h':'')+(f.trang?'t':'')+(f.virvel?'v':'')+(f.puls||'')},
  trekkliste(s){const t=[],puls=s.some(f=>f.puls>0);for(let a=0;a<s.length;a++){const A=s[a];if(!A.u.length||A.fast||this.stengt(A)||this.ferdig(A))continue;const r=this.topp(A),sett={},hel=r.n===A.u.length;
    for(let b=0;b<s.length;b++){const n=this.kan(s,a,b);if(!n)continue;const B=s[b];
      if(!B.u.length){const k=B.cap+(B.fast?'f':'')+(B.ring!=null?'r':'')+(this.saer(B)?this.merke(B):'');if(sett[k])continue;
        if(hel&&!puls&&!this.saer(A)&&!this.saer(B)&&!A.ut&&A.ring==null&&!B.fast&&B.ring==null&&B.cap<=A.cap)continue;if(hel&&n<r.n&&!A.trang&&!B.trang)continue;sett[k]=1}
      t.push([(B.u.length?10:0)+(n===r.n?5:0)+(B.u.length+n===B.cap?3:0)+(B.cap===4?1:0)+(B.ring!=null?4:0)+(hel?3:0),a,b])}}
    return t.sort((x,y)=>y[0]-x[0])},
  nokkel(s){return s.map(f=>f.cap+(f.fast?'f':'')+(f.ut?'u':'')+(f.ring??'')+'i'+f.is+'l'+f.las+(this.saer(f)||f.kiste?this.merke(f):'')+':'+f.u).sort().join('|')},
  // Dybde først med hukommelse. Gir [[fra,til],...] eller null. sikker=true når null betyr at det beviselig ikke går opp.
  sikker:true,noder:0,
  los(start,maks=60000){const sett=new Set();this.noder=0;this.sikker=true;
    const gaa=(s,d)=>{if(this.vunnet(s))return[];if(++this.noder>maks||d>220){this.sikker=false;return null}const k=this.nokkel(s);if(sett.has(k))return null;sett.add(k);
      for(const[,a,b]of this.trekkliste(s)){const n=this.kopi(s);this.hell(n,a,b);const l=gaa(n,d+1);if(l){l.unshift([a,b]);return l}if(this.noder>maks)return null}return null};
    return gaa(this.kopi(start),0)}
};
if(typeof module!=='undefined')module.exports=Regler;
