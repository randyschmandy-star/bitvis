// Banene som er lagt ut. Legg til en linje her når en bane er klar, så får den knappen «Spill» på siden.
// Navn: viking, hjemsokt, forbud, stormflo, stille
const UTE = {
};
for (const a of document.querySelectorAll('[data-bane]')) {
  const adresse = UTE[a.dataset.bane];
  if (!adresse) continue;
  a.href = adresse; a.textContent = 'Spill';
  a.setAttribute('aria-label', 'Spill ' + a.closest('.tekst').querySelector('h3').lastChild.textContent.trim());
}
