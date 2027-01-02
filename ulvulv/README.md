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

Seks gullmynter (`MYNTER` i `motor.js`): hvert hint koster én, og når alle er brukt, gis det ikke flere hint. Mynten tegnes av `mynt.py`.

Åpnes spillet inne i Messenger, Facebook eller Instagram, tilbyr `utAvAppen()` å åpne det i den vanlige nettleseren. På Android prøves det automatisk én gang.

Hasten: trykket i ølanlegget stiger (`TOPP` i `ulvulv.js` er hvor mange sekunder det tar før det er på det verste). Skummet vokser ut fra baren (`skum.webp`, styrt av `skum-tid.webp`) og rørene rister. Det finnes ingen frist: på topp blir det stående, og banen kan fortsatt løses. Bildene lages av `trykk.py`.
