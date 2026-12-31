// Fremgangen lagres på enheten.
const Lager=(()=>{const N='dyphavet';let d={stj:{},lyd:true,sym:false,paag:null,sett:[],hvem:null};try{d={...d,...JSON.parse(localStorage.getItem(N)||'{}')}}catch{/* tomt */}
  const alt=new URLSearchParams(location.search).has('alt');
  // Voksne begynner på nivå 81 (Blågrotta), og alt til og med 81 er åpent for dem
  const VOKSEN=81,fra=a=>{for(let i=a;i<=NIVAER.length;i++)if(!d.stj[i])return i};
  return{d,alt,VOKSEN,lagre(){try{if(!alt)localStorage.setItem(N,JSON.stringify(d))}catch{/* fullt eller sperret */}},
    neste(){return d.hvem==='voksen'&&fra(VOKSEN)||fra(1)||NIVAER.length},apen(n){return alt||n===1||d.hvem==='voksen'&&n<=VOKSEN||!!d.stj[n]||!!d.stj[n-1]},sum:()=>Object.values(d.stj).reduce((a,b)=>a+b,0)}})();
