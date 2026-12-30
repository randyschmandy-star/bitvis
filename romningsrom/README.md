# Rømningsrom

Tretti rømningsrom for iPad i tre verdener, sett rett ovenfra, uten reklame og uten innlogging. Ren HTML, CSS og JavaScript, uten byggesteg.

- `js/verdener.js` verdenene, stjernene og myntene. En ny verden er en ny linje i `VERDENER`. Hver verden åpnes når alle rommene i den forrige er løst. Med `?alt` i adressen er alt åpent, og det lagres for seg.
- `js/jenta.js` jentas meny med klær og ting (`UTVALG`), og avataren
- `js/feiring.js` feiringen når et rom eller en verden er løst
- `js/motor.js` menyen, styringen, sekken og tegningen av rommet
- `js/gater.js`, `gater2.js`, `gater3.js` og `gater4.js` gåtene som åpner seg i et vindu
- Ett rom i hver fil, med løsningen øverst:
  1. `piratkahytten.js`, `loftet.js`, `heksekjokkenet.js`, `lekebutikken.js`, `romstasjonen.js`, `ubaaten.js`, `museet.js`, `sirkuset.js`, `slottet.js`, `vinterhytta.js`
  2. `bakeriet.js`, `bondegarden.js`, `postkontoret.js`, `nattoget.js`, `fyret.js`, `pyramiden.js`, `drivhuset.js`, `biblioteket.js`, `detektivkontoret.js`, `gruva.js`
  3. `filmstudioet.js`, `laboratoriet.js`, `jungeltempelet.js`, `robotfabrikken.js`, `spokelseshuset.js`, `luftskipet.js`, `klokketaarnet.js`, `bankhvelvet.js`, `trollmannstaarnet.js`, `dragehula.js`
- `js/opplesing.js` og `js/tale/` teksten som leses høyt, lest inn på forhånd med stemmen talesyntese (Nasjonalbiblioteket, CC0). Endres en tekst, må den leses inn på nytt.
- `js/maal.js` laget sammen med bildene: hvor hver figur ligger i `img/<rom>.webp`
- `sw.js` gjør at spillet virker uten nett. Nye filer må inn i lista der, og nummeret på lageret økes. Et rom som endres så mye at gamle lagringer ikke passer, får høyere `ver`.

Fonten er Patrick Hand (SIL Open Font License).
