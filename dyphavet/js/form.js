// Flaskeformene og væskefysikken: arealet er alltid riktig, og overflaten er vannrett uansett hvor mye flasken heller.
// Lokale mål: x=0 midt i flasken, y=0 i bunnen, negativ y oppover.
const Form=(()=>{
  const kv=(a,b,c,n=7)=>{const r=[];for(let i=1;i<=n;i++){const t=i/n,u=1-t;r.push([u*u*a[0]+2*u*t*b[0]+t*t*c[0],u*u*a[1]+2*u*t*b[1]+t*t*c[1]])}return r};
  // Høyre side fra bunn til munning. d = glasstykkelse (0 for yttersiden)
  const former={
    apotek(k,d){const H=k+76,w=45-d,b=-d*1.7,n=19-d*.8,r=15-d*.5;return[[0,b],[w-r,b],...kv([w-r,b],[w,b],[w,b-r]),[w,-k+4],...kv([w,-k+4],[w,-k-22],[w-13,-k-29]),...kv([w-13,-k-29],[n,-k-36],[n,-k-48]),[n,-H+(d?0:12)],...(d?[]:[[n+6,-H+10],[n+7,-H+5],[n+5,-H]])]},
    ror(k,d){const H=k+58,w=37-d,b=-d*1.2,r=w;const p=[];for(let i=0;i<=12;i++){const t=i/12*Math.PI/2;p.push([Math.sin(t)*w,b-(1-Math.cos(t))*r*.92])}return[...p,[w,-H+12],...(d?[[w,-H]]:[...kv([w,-H+12],[w,-H+6],[w+7,-H+5],4),[w+7,-H]])]},
    krukke(k,d){const H=k+58,w=47-d,b=-d*1.3,r=27-d,n=30-d;return[[0,b],[w-r,b],...kv([w-r,b],[w,b],[w,b-r]),[w,-k+2],...kv([w,-k+2],[w,-k-24],[n,-k-27]),[n,-H+(d?0:14)],...(d?[]:[[n+7,-H+14],[n+7,-H]])]}
  };
  const under=(p,y)=>{let a=0,fx,fy,px,py,har=0;const ut=(x,v)=>{if(har)a+=px*v-x*py;else{fx=x;fy=v;har=1}px=x;py=v};
    for(let i=0;i<p.length;i++){const A=p[i],B=p[(i+1)%p.length],ia=A[1]>=y,ib=B[1]>=y;if(ia)ut(A[0],A[1]);if(ia!==ib){const t=(y-A[1])/(B[1]-A[1]);ut(A[0]+(B[0]-A[0])*t,y)}}
    return har?Math.abs(a+px*fy-fx*py)/2:0};
  const snu=(p,v)=>{const c=Math.cos(v),s=Math.sin(v);return p.map(([x,y])=>[x*c-y*s,x*s+y*c])};
  const lager={};
  function lag(navn,cap){const id=navn+cap;if(lager[id])return lager[id];
    const k=cap*50+12,hel=d=>{const h=former[navn](k,d);return[...h,...h.slice(1).reverse().map(([x,y])=>[-x,y])]};
    const ytre=hel(0),indre=hel(6),H=-Math.min(...ytre.map(p=>p[1])),munn=former[navn](k,6).at(-1)[0];
    const enhet=under(indre,-k+2)/cap,tab=[];
    for(let g=0;g<=150;g+=2){const v=g*Math.PI/180,p=snu(indre,v),l=munn*Math.sin(v)-H*Math.cos(v);tab.push([v,under(p,l)/enhet])}
    return lager[id]={ytre,indre,H,munn,enhet,k,b:Math.max(...ytre.map(p=>p[0])),
      vinkel(v){for(let i=1;i<tab.length;i++)if(tab[i][1]<=v){const a=tab[i-1],b=tab[i],t=(a[1]-v)/((a[1]-b[1])||1);return a[0]+(b[0]-a[0])*Math.min(1,Math.max(0,t))}return tab.at(-1)[0]}}}
  // Overflatehøyder for summerte volum, i et vannrett system
  function nivaa(g,vinkel,vol){const p=snu(g.indre,vinkel);let lo=1e9,hi=-1e9;for(const q of p){if(q[1]<lo)lo=q[1];if(q[1]>hi)hi=q[1]}
    return vol.map(v=>{let a=lo,b=hi;for(let i=0;i<17;i++){const m=(a+b)/2;under(p,m)>v*g.enhet?a=m:b=m}
      const y=(a+b)/2;let x0=1e9,x1=-1e9;for(let i=0;i<p.length;i++){const A=p[i],B=p[(i+1)%p.length];if((A[1]>=y)!==(B[1]>=y)){const x=A[0]+(B[0]-A[0])*(y-A[1])/(B[1]-A[1]);if(x<x0)x0=x;if(x>x1)x1=x}}
      if(x0>x1)x0=x1=0;return{y,x0,x1}})}
  return{lag,nivaa};
})();
