// Alle lydene lages her, uten lydfiler.
const Lyd=(()=>{let c=null,ut=null;
  const start=()=>{if(!c){const A=window.AudioContext||window.webkitAudioContext;if(!A)return false;c=new A();ut=c.createGain();ut.gain.value=.5;const k=c.createDynamicsCompressor();ut.connect(k).connect(c.destination)}if(c.state!=='running')c.resume().catch(()=>{});return true};
  const tone=(f,t,l,{til=f,type='sine',v=.25}={})=>{const n=c.currentTime+t,o=c.createOscillator(),a=c.createGain();o.type=type;o.frequency.setValueAtTime(f,n);o.frequency.exponentialRampToValueAtTime(til,n+l);a.gain.setValueAtTime(.0001,n);a.gain.linearRampToValueAtTime(v,n+.01);a.gain.exponentialRampToValueAtTime(.0001,n+l);o.connect(a).connect(ut);o.start(n);o.stop(n+l+.02)};
  const sus=(t,l,f,til,v,q=2)=>{const n=c.currentTime+t,b=c.createBuffer(1,Math.ceil(c.sampleRate*l),c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const s=c.createBufferSource(),x=c.createBiquadFilter(),a=c.createGain();s.buffer=b;x.type='bandpass';x.Q.value=q;x.frequency.setValueAtTime(f,n);x.frequency.linearRampToValueAtTime(til,n+l);a.gain.setValueAtTime(.0001,n);a.gain.linearRampToValueAtTime(v,n+.05);a.gain.setValueAtTime(v,n+l*.8);a.gain.linearRampToValueAtTime(.0001,n+l);s.connect(x).connect(a).connect(ut);s.start(n)};
  const skala=[523,587,659,784,880,1047,1175,1319,1568,1760,2093,2349];
  const L={
    loft:()=>{tone(1240,0,.16,{v:.1});tone(2490,0,.1,{v:.05})},
    ned:()=>tone(880,0,.12,{til:700,v:.09}),
    nei:()=>{tone(230,0,.12,{type:'triangle',v:.2});tone(190,.1,.18,{type:'triangle',v:.2})},
    // Vann som fyller et rør: tonen stiger etter hvert som det blir fullt
    hell:({fra,til,tid})=>{const a=380+fra*170,b=380+til*170;sus(.28,tid,a,b,.2,3);sus(.28,tid,1900,2300,.035,1);for(let i=0;i<tid*17;i++){const p=i/(tid*17),f=(a+(b-a)*p)*(.85+Math.random()*.4);tone(f,.28+p*tid+Math.random()*.03,.05+Math.random()*.04,{til:f*1.5,v:.05+Math.random()*.05})}},
    ferdig:n=>{const f=skala[Math.min(n,8)];tone(f,0,.5,{v:.18});tone(f*1.5,.08,.55,{v:.13});tone(f*2,.16,.8,{v:.1})},
    laas:()=>{tone(150,0,.12,{type:'square',v:.06});tone(660,.08,.2,{til:1320,v:.16});sus(0,.1,2600,1200,.1)},
    is:()=>{for(let i=0;i<9;i++)tone(1700+Math.random()*2600,i*.035,.14,{type:'triangle',v:.08});sus(0,.3,5200,2400,.12)},
    fisk:()=>{for(let i=0;i<8;i++)tone(200+i*70+Math.random()*60,i*.05,.09,{til:420+i*90,v:.1})},
    virvel:()=>{for(let i=0;i<10;i++)tone(300+Math.sin(i*.9)*120+i*30,i*.04,.09,{til:520+i*30,v:.07})},
    nokkel:()=>[1319,1661,1976].forEach((f,i)=>tone(f,i*.07,.35,{type:'triangle',v:.13})),
    vunnet:()=>[523,659,784,1047,1319].forEach((f,i)=>{tone(f,i*.1,.7,{v:.15});tone(f*2,i*.1+.02,.5,{v:.05})}),
    sone:()=>[392,523,659,784,1047,784,1047,1319].forEach((f,i)=>{tone(f,i*.13,.8,{v:.15});tone(f/2,i*.13,.8,{type:'triangle',v:.08})}),
    dykk:()=>{sus(0,.6,900,240,.14,1);for(let i=0;i<9;i++)tone(300+Math.random()*500,.05+i*.05,.08,{til:900+Math.random()*500,v:.05})}};
  return{spill(n,a){if(!Lager.d.lyd)return;try{if(start())L[n](a)}catch{/* uten lyd */}}}})();
