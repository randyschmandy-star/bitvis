// Siste fil: alle rommene er lagt i ROMLISTE, så spillet kan begynne. Utenfor claude.ai virker det også uten nett.
if('serviceWorker'in navigator&&location.protocol==='https:'&&location.hostname.endsWith('github.io'))navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready).then(r=>setTimeout(()=>r.active.postMessage('resten'),8000)).catch(()=>{});
startSpill();
