// Lagring på enheten (IndexedDB). Bilder og lyder sendes ikke noe sted. Uten IndexedDB brukes minnet, og ingenting overlever en ny innlasting.
const Lager = (() => {
  let db = null;
  const minne = { stokker: new Map(), bilder: new Map(), lyder: new Map(), kv: new Map() };
  const apne = () => new Promise((ok) => {
    const ferdig = setTimeout(() => ok(null), 4000);
    try {
      const q = indexedDB.open('parvis', 1);
      q.onupgradeneeded = () => { for (const n of ['stokker', 'bilder', 'lyder', 'kv']) q.result.createObjectStore(n, { keyPath: 'id' }); };
      q.onsuccess = () => { clearTimeout(ferdig); ok(q.result); };
      q.onerror = q.onblocked = () => { clearTimeout(ferdig); ok(null); };
    } catch { clearTimeout(ferdig); ok(null); }
  });
  const kall = (navn, modus, fn) => new Promise((ok, feil) => {
    const t = db.transaction(navn, modus), q = fn(t.objectStore(navn));
    t.oncomplete = () => ok(q.result);
    t.onerror = t.onabort = () => feil(t.error);
  });
  return {
    async start() { db = await apne(); navigator.storage?.persist?.().catch(() => {}); return !!db; },
    alle: (n) => db ? kall(n, 'readonly', (s) => s.getAll()) : Promise.resolve([...minne[n].values()]),
    lagre: (n, v) => db ? kall(n, 'readwrite', (s) => s.put(v)) : Promise.resolve(minne[n].set(v.id, structuredClone(v))),
    slett: (n, id) => db ? kall(n, 'readwrite', (s) => s.delete(id)) : Promise.resolve(minne[n].delete(id)),
  };
})();
