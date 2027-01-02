// Banene som er lagt ut. Legg til en linje her når en bane er klar, så får den knappen «Spill» på siden.
// Navn: viking, hjemsokt, forbud, stormflo, stille
const UTE = {
  viking: 'https://ulvulv-scene.no/utbryter/viking',
  hjemsokt: 'https://ulvulv-scene.no/utbryter/hjemsokt',
  forbud: 'https://ulvulv-scene.no/utbryter/forbudstiden',
  stormflo: 'https://ulvulv-scene.no/utbryter/stormflo',
  stille: 'https://ulvulv-scene.no/utbryter/stillheten',
};
for (const a of document.querySelectorAll('[data-bane]')) {
  const adresse = UTE[a.dataset.bane];
  if (!adresse) continue;
  a.href = adresse; a.textContent = 'Spill';
  a.setAttribute('aria-label', 'Spill ' + a.closest('.tekst').querySelector('h3').lastChild.textContent.trim());
}
