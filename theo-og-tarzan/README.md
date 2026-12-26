# Theo og Tarzan

Et kjæledyrspill i tamagotchi-stil for iPad og telefon, uten reklame og uten innlogging. Ren HTML, CSS og JavaScript, uten byggesteg.

- `js/tid.js` hvor fort behovene synker, runden der hvert stell utløser neste ønske, og hva som skjer mens spillet er lukket
- `js/lager.js` lagring på enheten
- `js/katt.js` bøyer hele bilder av kattene i WebGL, så de puster, blunker, snur hodet og blir børstet
- `js/scene.js` stua, kameraet, himmelen utenfor vinduet og partiklene
- `js/film.js` filmsnuttene i `film/`, som vises mens den valgte katten spiser eller drikker
- `js/moro.js` frivillige aktiviteter: gjemsel, kamera og fotoalbum (bildene ligger i IndexedDB)
- `js/skatt.js` dagens skatt i stua og samlingen med tolv ting
- `js/triks.js` sitt, gi labb, hopp og rull rundt; fem stjerner per triks huskes for hver katt
- `js/eget.js` steder utenfor stua (kamera og henting av bilder) og dyrlegen, `js/fugler.js` fuglekikking, `js/pynte.js` stua i andre farger
- `js/app.js` knapper, berøring, lek og dialoger
- `js/lyd.js` lydene. Spising og drikking er opptak i `lyd/`, resten lages i nettleseren
- `sw.js` gjør at spillet virker uten nett. Nye filer må inn i lista der.

Alt lagres på enheten (localStorage, nøkkelen `theo-og-tarzan`), ikke på tvers av enheter.
Fonten er Gabarito, se `font/LISENS.txt`.
