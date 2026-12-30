// Lydene lages her, ingen lydfiler. Lyd('navn') spiller én lyd.
let lydKtx=null,lydAv=false;
const vekkLyd=()=>{try{lydKtx=lydKtx||new (window.AudioContext||window.webkitAudioContext)();if(lydKtx.state==='suspended')lydKtx.resume()}catch(e){}};
addEventListener('pointerdown',vekkLyd,true);addEventListener('keydown',vekkLyd,true);
function tone(f,start,lengde,type='triangle',styrke=.12,til=f){
  if(!lydKtx||lydAv)return;const t=lydKtx.currentTime+start,o=lydKtx.createOscillator(),g=lydKtx.createGain();
  o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(til,t+lengde);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(styrke,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+lengde);
  o.connect(g).connect(lydKtx.destination);o.start(t);o.stop(t+lengde+.02);
}
// Sus: støy gjennom et filter. Brukes til smell og jubel
function sus(lengde,styrke,fra,til,start=0){
  if(!lydKtx||lydAv)return;const t=lydKtx.currentTime+start,b=lydKtx.createBuffer(1,lydKtx.sampleRate*lengde,lydKtx.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  const k=lydKtx.createBufferSource(),f=lydKtx.createBiquadFilter(),g=lydKtx.createGain();k.buffer=b;f.type='lowpass';f.frequency.setValueAtTime(fra,t);f.frequency.exponentialRampToValueAtTime(til,t+lengde);g.gain.setValueAtTime(styrke,t);g.gain.exponentialRampToValueAtTime(.0001,t+lengde);k.connect(f).connect(g).connect(lydKtx.destination);k.start(t);
}
const LYDER={
  steg:()=>tone(150,0,.05,'sine',.05,90), trykk:()=>tone(520,0,.06,'sine',.07),
  funn:()=>[523,659,784,1047].forEach((f,i)=>tone(f,i*.08,.22)),
  apne:()=>{tone(180,0,.25,'sawtooth',.05,320);tone(660,.2,.2)},
  feil:()=>{tone(220,0,.14,'square',.04);tone(175,.13,.2,'square',.04)},
  krra:()=>{tone(900,0,.12,'sawtooth',.05,500);tone(1000,.16,.2,'sawtooth',.05,420)},
  purr:()=>{for(let i=0;i<9;i++)tone(62,i*.07,.06,'sawtooth',.07)},
  gitar:()=>[196,247,294,392,370,294,330,247,196].forEach((f,i)=>tone(f,i*.17,.5,'triangle',.11)),
  bit:()=>tone(700,0,.1,'triangle',.12,1000),
  plask:()=>{tone(300,0,.12,'sine',.12,120);tone(500,.1,.1,'sine',.08,220)},
  tog:()=>{for(let i=0;i<5;i++)tone(130,i*.16,.09,'square',.05,90);tone(880,.1,.5,'triangle',.08)},
  surr:()=>{for(let i=0;i<6;i++)tone(300+i*70,i*.07,.08,'square',.035)},
  hoho:()=>{tone(330,0,.25,'sine',.13,300);tone(300,.32,.4,'sine',.13,260)},
  tikk:()=>tone(980,0,.05,'square',.03),
  kasse:()=>{tone(1319,0,.09,'square',.05);tone(1760,.09,.35,'triangle',.12)},
  stjerne0:()=>[659,988].forEach((f,i)=>tone(f,i*.07,.3)), stjerne1:()=>[784,1175].forEach((f,i)=>tone(f,i*.07,.35)), stjerne2:()=>[988,1319,1568,1976].forEach((f,i)=>tone(f,i*.07,.45)),
  smell:()=>sus(.45,.1,900,120),
  // Fanfare med bass og jubel under
  fanfare:()=>{[[523,0],[523,.15],[523,.3],[698,.45,.5],[659,.95],[698,1.1],[784,1.25,.5],[880,1.75],[988,1.9],[1047,2.05,1]].forEach(([f,s,l=.2])=>{tone(f,s,l,'triangle',.13);tone(f/2,s,l,'square',.03)});[131,175,196,131].forEach((f,i)=>tone(f,i*.6,.5,'triangle',.13));[0,.35,.7,1.1,1.5,1.9,2.3].forEach(t=>sus(.5,.035,2600,1500,t))},
  seier:()=>[523,523,523,659,784,659,784,1047].forEach((f,i)=>tone(f,i*.13,.32))
};
const NOTER=[523,587,659,784,880],note=(n,start=0)=>tone(NOTER[n],start,.45,'triangle',.14);
const Lyd=n=>LYDER[n]();
