# Kattekafé

Et kafespill for iPad og telefon, uten reklame og uten innlogging. Ren HTML, CSS og JavaScript, uten byggesteg.

- `js/tegning.js` katter, møbler og vindu som SVG
- `js/data.js` alle kattene, møblene, prisene og fargene
- `js/retter.js` rettene, valgene og hvordan maten tegnes
- `js/rom.js` bakgrunnene
- `js/lyd.js` lydene, laget i nettleseren
- `js/spill.js` selve spillet
- `sw.js` gjør at spillet virker uten nett. Nye filer må inn i lista der.

Spillet lagres på enheten (localStorage, nøkkelen `kattekafe`), ikke på tvers av enheter.
Fonten er Gabarito, se `font/LISENS.txt`.
