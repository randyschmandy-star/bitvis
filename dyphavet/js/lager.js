// Fremgangen lagres på enheten.
const Lager=(()=>{const N='dyphavet';let d={stj:{},lyd:true,sym:false,paag:null,sett:[]};try{d={...d,...JSON.parse(localStorage.getItem(N)||'{}')}}catch{/* tomt */}
  const alt=new URLSearchParams(location.search).has('alt');
  return{d,alt,lagre(){try{if(!alt)localStorage.setItem(N,JSON.stringify(d))}catch{/* fullt eller sperret */}},
    neste(){for(let i=1;i<=NIVAER.length;i++)if(!d.stj[i])return i;return NIVAER.length},apen(n){return alt||n===1||!!d.stj[n]||!!d.stj[n-1]},sum:()=>Object.values(d.stj).reduce((a,b)=>a+b,0)}})();
