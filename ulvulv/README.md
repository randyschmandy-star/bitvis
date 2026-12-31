# Innelåst på UlvUlv Scene

Et utbryterspill for voksne, i et tegnet rom sett ovenfra.

**Spill her:** https://ulvulv-scene.no/fanget

Spillet ligger på https://randyschmandy-star.github.io/bitvis/ulvulv/. Siden på ulvulv-scene.no henter alt derfra, så endringer her vises begge steder. Unntaket er `index.html`: endres den, må `fanget.html` og `fanget/index.html` hos one.com endres likt.

`motor.js` er motoren, `gater.js` er gåtene, og `ulvulv.js` er banen. Løsningen står øverst i `ulvulv.js`. Endres spillet, øk `LAGER`-nummeret i `sw.js`.

## Telling

`server/teller.php` ligger i mappen `fanget` hos one.com og teller hvor mange ganger spillet startes og fullføres per dag. Den lagrer ingen IP-adresser, navn eller informasjonskapsler. `server/tall.php` viser tallene.

## Rettigheter

- Musikken i `musikk/` og UlvUlv-logoene eies av eieren av dette repoet og kan ikke brukes uten tillatelse.
- Klikkelyden er fra Kenney (CC0). Skriftene er Special Elite (Apache 2.0), Alegreya Sans og IM Fell English (begge SIL Open Font License).
