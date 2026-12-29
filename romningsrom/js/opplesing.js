// Opplesing: ferdig innleste replikker på norsk (js/tale/, én fil per rom, laget av kilde/lag_tale.py). Samme stemme på alle enheter.
let lesAv=false,TALE={},lyder={},koLes=[];
try{lesAv=localStorage.getItem('romningsrom-opplesing')==='av'}catch(e){}
const stemme=new Audio();stemme.preload='auto';
const hentTale=n=>fetch(`js/tale/${n}.json`).then(r=>r.json()).catch(()=>({}));
let talerom='';
async function lastTale(rom){if(rom===talerom)return;const d=await Promise.all([hentTale('felles'),hentTale(rom)]);stille();Object.values(lyder).forEach(a=>URL.revokeObjectURL(a));lyder={};TALE=Object.assign({},...d);talerom=Object.keys(d[1]).length?rom:''}
function adresse(t){if(!lyder[t]&&TALE[t])lyder[t]=URL.createObjectURL(new Blob([Uint8Array.from(atob(TALE[t]),c=>c.charCodeAt(0))],{type:'audio/mpeg'}));return lyder[t]}
function spillAv(t){const a=adresse(t);if(!a){console.error('Mangler opplesing: '+t);return}stemme.src=a;const p=stemme.play();if(p)p.catch(()=>{})}
function stille(){koLes=[];stemme.pause()}
stemme.addEventListener('ended',()=>{if(koLes.length)spillAv(koLes.shift())});
// les('tekst') avbryter det som leses. {ko:true} venter på tur. {alltid:true} leser selv om opplesing er slått av.
function les(t,{ko=false,alltid=false}={}){
  if(lesAv&&!alltid)return;
  if(ko&&!stemme.paused&&!stemme.ended){koLes.push(t);return}
  stille();spillAv(t);
}
function byttOpplesing(){lesAv=!lesAv;if(lesAv)stille();try{localStorage.setItem('romningsrom-opplesing',lesAv?'av':'paa')}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(document.hidden)stille()});
