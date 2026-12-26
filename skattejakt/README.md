# Skattejakt på ord

Et norsk ordspill uten reklame. Skriv hva du ser på bildene og sett inn bokstaver som mangler, finn kodeordet og åpne skattekista. Fem verdener med seks øyer hver, der ordene blir litt vanskeligere for hver øy, og en båt som utvikler seg for hver verden. Laget for iPad, og virker også på telefon og datamaskin.

**Spill her:** https://randyschmandy-star.github.io/bitvis/skattejakt/

## Legg det på Hjem-skjermen

- **iPad og iPhone:** Åpne adressen i Safari, trykk på Del og velg «Legg til på Hjem-skjerm».
- **Android:** Åpne adressen i Chrome, trykk på menyen og velg «Installer app».

Gjør det før dere begynner å spille. Appen på Hjem-skjermen har sin egen lagring.

## Personvern

Stjerner og skatter lagres bare på enheten. Ingenting sendes noe sted.

## For utviklere

Ren HTML, CSS og JavaScript uten byggesteg. Start `python3 -m http.server` i mappen.

| Fil | Innhold |
| --- | --- |
| `js/oppgaver.js` | Verdener, øyer, kodeord, bildeord og staveoppgaver |
| `js/tegn.js`, `js/tegn2.js` | Tegningene |
| `js/baat.js` | Båtens seks trinn, seil, skrog, flagg og mannskap |
| `js/lyd.js` | Lyder og opplesing |
| `js/app.js` | Skjermene og spillets gang |
| `sw.js` | Gjør at spillet virker uten nett |

Skriften Gabarito brukes under SIL Open Font License, se `font/LISENS.txt`.
