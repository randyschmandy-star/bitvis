// Verdenene: ti rom i hver, og hver verden er vanskeligere enn den forrige. En ny verden er en ny linje her.
// gave: det hun får når alle ti er løst (plass og ting fra UTVALG i jenta.js).
const VERDENER=[
  {navn:'Eventyrveien',farge:'#D5EAFB',gave:['hatt','stjernekrone'],rom:['pirat','loft','heks','leke','rom','ubaat','museum','sirkus','slott','vinter']},
  {navn:'Den store reisen',farge:'#FFE9C2',gave:['hatt','dragehette'],rom:['bakeri','gard','post','tog','fyr','pyramide','drivhus','bibliotek','detektiv','gruve']},
  {navn:'Mysterienes rike',farge:'#E3D8F5',gave:['venn','enhjorning'],rom:['film','lab','tempel','robot','spokelse','luftskip','klokke','bank','trollmann','drage']}
];
// ?alt i adressen åpner alle verdenene, så en voksen kan prøve dem. Det lagres for seg og rører ikke det barnet har spilt.
const PROV=new URLSearchParams(location.search).has('alt'),NOK=n=>(PROV?'prov-':'')+n;
const lesLager=(n,ellers)=>{try{return JSON.parse(localStorage.getItem(NOK(n)))??ellers}catch(e){return ellers}},skrivLager=(n,v)=>{try{localStorage.setItem(NOK(n),JSON.stringify(v))}catch(e){}};
const STJERNER=6,TELLER=3; // hun starter med seks, og høyst tre teller til slutt
let PROFIL=null;
const lagreProfil=()=>skrivLager('romningsrom-profil',PROFIL);
function hentProfil(){
  PROFIL=lesLager('romningsrom-profil',null)||{penger:PROV?3000:0,eier:{},paa:{},stj:{},betalt:{},gaver:[]};
  // Rom som ble løst før stjernene kom, teller som løst med tre stjerner
  for(const id of lesLager('romningsrom-klart',[]))if(!(id in PROFIL.stj)){PROFIL.stj[id]=TELLER;const l=lonn(id,TELLER,false);PROFIL.betalt[id]=l;PROFIL.penger+=l}
  VERDENER.forEach((v,i)=>{if(helt(v))giGave(i)}); // alle ti var løst fra før, så hun får premien også
  lagreProfil();
}
const giGave=i=>{if(PROFIL.gaver.includes(i))return;const[pl,id]=VERDENER[i].gave;PROFIL.gaver.push(i);PROFIL.penger+=100;(PROFIL.eier[pl]??=[]).push(id)};
const romAv=sett=>ROMLISTE.find(r=>r.sett===sett),verdenTil=id=>VERDENER.findIndex(v=>v.rom.some(s=>romAv(s)&&romAv(s).id===id));
const lost=id=>id in PROFIL.stj,antallLost=v=>v.rom.filter(s=>romAv(s)&&lost(romAv(s).id)).length,helt=v=>antallLost(v)===v.rom.length;
const apenVerden=i=>PROV||i===0||helt(VERDENER[i-1])&&apenVerden(i-1);
// Mynter for et rom: litt for å løse det, ti per stjerne, og ekstra når hun ikke brukte noen hint
const lonn=(id,score,uten)=>10*(Math.max(0,verdenTil(id))+1)+10*score+(uten?30:0);
// Regner ut stjerner og mynter når døra åpnes. Spiller hun rommet igjen, får hun bare det hun ikke har fått før.
function registrer(rom,igjen){
  const score=Math.min(TELLER,igjen),uten=igjen===STJERNER,l=lonn(rom.id,score,uten),for_=PROFIL.betalt[rom.id]||0,tjent=Math.max(0,l-for_),vi=verdenTil(rom.id),v=VERDENER[vi],varHel=v&&helt(v);
  PROFIL.stj[rom.id]=Math.max(PROFIL.stj[rom.id]||0,score);PROFIL.betalt[rom.id]=Math.max(for_,l);PROFIL.penger+=tjent;
  const nyVerden=!!v&&!varHel&&helt(v);if(nyVerden)giGave(vi);
  lagreProfil();return{score,uten,tjent,ekstra:uten&&tjent>=30?30:0,verden:nyVerden?vi:-1};
}
function nesteRom(rom){
  const vi=verdenTil(rom.id),v=VERDENER[vi];if(!v)return null;const l=v.rom.map(romAv).filter(Boolean),i=l.indexOf(rom),rekke=[...l.slice(i+1),...l.slice(0,i)];
  return rekke.find(r=>!lost(r.id))||(VERDENER[vi+1]&&apenVerden(vi+1)?VERDENER[vi+1].rom.map(romAv).filter(Boolean).find(r=>!lost(r.id)):null)||null;
}
