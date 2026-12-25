# Parvis

Memory med dine egne bilder. Snu to kort og finn parene, alene eller to sammen. Lag kortstokker av familiens bilder, gi kortene navn og ta opp en stemme som sier navnet når paret er funnet. Laget for iPad, og virker også på telefon og datamaskin. Ingen reklame.

## Legg det på Hjem-skjermen

Åpne spillet i Safari, trykk på Del og velg «Legg til på Hjem-skjerm». Gjør det før dere lager kortstokker, for appen på Hjem-skjermen har sin egen lagring.

## Personvern

Bilder og opptak blir bare lagret på enheten. De sendes ikke noe sted.

## For utviklere

Ren HTML, CSS og JavaScript uten byggesteg. Start med `python3 -m http.server`.

| Fil | Innhold |
| --- | --- |
| `js/kort.js` | Bildene og kortstokkene som følger med |
| `js/regler.js` | Trekk, tur, stjerner og kortbaksider |
| `js/lyd.js` | Lydeffekter, opplesing og opptak |
| `js/lager.js` | Lagring på enheten |
| `js/app.js` | Skjermene og brettet |
| `sw.js` | Gjør at spillet virker uten nett |

Nye bilder legges i `img/`, med en linje i `js/kort.js` og filnavnet i `sw.js`.

## Bilder og skrift

Fra Flickr under [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/), beskåret: fiskebåt (Francesco Sgroi), corgi (mary klimova), rev (shrinkin’violet), Mango (Sergey Vladimirov), fyr (Bengt Nyman), giraff, klosseslott og tårn (summer park). Lenkene står i `js/kort.js`. De andre bildene er laget av eieren av prosjektet. Gabarito brukes under SIL Open Font License, se `font/LISENS.txt`.
