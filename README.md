# Bitvis

Et puslespill der du lager biter av dine egne bilder. Velg fra 12 til 192 biter, samle stjerner og lås opp nye brikker og bord. Spillet er laget for iPad, og virker også på telefon og datamaskin.

**Spill her:** https://randyschmandy-star.github.io/bitvis/

**Alle spillene:** https://randyschmandy-star.github.io/bitvis/spill/ (mappen `spill/`)

## Legg det på Hjem-skjermen

- **iPad og iPhone:** Åpne adressen i Safari, trykk på Del og velg «Legg til på Hjem-skjerm».
- **Android:** Åpne adressen i Chrome, trykk på menyen og velg «Installer app» eller «Legg til på startsiden».

Gjør det før du begynner å spille. Appen på Hjem-skjermen har sin egen lagring, så stjerner fra nettleseren følger ikke med.

## Personvern

Bilder du laster opp, blir bare lagret på din egen enhet. De sendes ikke noe sted.

## For utviklere

Ren HTML, CSS og JavaScript uten byggesteg. Start en enkel nettserver i mappen, for eksempel `python3 -m http.server`, og åpne `http://localhost:8000`.

| Fil | Innhold |
| --- | --- |
| `js/bilder.js` | Listen over bilder som følger med |
| `js/kutt.js` | Formen på bitene |
| `js/motor.js` | Brettet, bitskuffen og berøring |
| `js/regler.js` | Vanskelighetsgrader, stjerner og belønninger |
| `js/lager.js` | Lagring på enheten |
| `js/app.js` | Skjermene |
| `sw.js` | Gjør at spillet virker uten nett |

Nye bilder legges i `img/`, med en linje i `js/bilder.js` og filnavnet i listen i `sw.js`.

## Bilder og skrift

Disse bildene er fra Flickr og brukes under [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). De er skalert ned og beskåret.

- Båtene i havna: [Francesco Sgroi](https://www.flickr.com/photos/artistica2004/6108664241)
- Tassen i hagen: [mary klimova](https://www.flickr.com/photos/yma_ma/15137986367)
- Revene: [shrinkin’violet](https://www.flickr.com/photos/samuir/8430822100)
- Byen på hylla: [summer park](https://www.flickr.com/photos/allypark/5686315156)
- Mango: [Sergey Vladimirov](https://www.flickr.com/photos/vlsergey/4195986266)
- Fyret: [Bengt Nyman](https://www.flickr.com/photos/bnsd/9296435600)

De andre bildene er laget av eieren av prosjektet. Skriften Gabarito brukes under SIL Open Font License, se `font/LISENS.txt`.
