// Klikkelyden: lysbryter valgt av Runar, lavt volum. To opptak fra Kenney (CC0) går på omgang.
const KLIKKSTYRKE=.18;
const klikkRaa=[1,2].map(i=>fetch(`lyd/bryter${i}.wav`).then(r=>r.ok?r.arrayBuffer():null).catch(()=>null)),klikkBuf=[];let klikkNr=0;
async function klikkBuffer(a){const i=klikkNr++%2;if(!klikkBuf[i]){const d=await klikkRaa[i];if(!d)return null;klikkBuf[i]=await a.decodeAudioData(d.slice(0))}return klikkBuf[i]}
