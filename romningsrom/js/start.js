// Siste fil: alle rommene er lagt i ROMLISTE, så spillet kan begynne. Utenfor claude.ai virker det også uten nett.
if('serviceWorker'in navigator&&location.protocol==='https:'&&location.hostname.endsWith('github.io'))navigator.serviceWorker.register('sw.js').catch(()=>{});
startSpill();
