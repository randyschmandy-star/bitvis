// Øyene, kodeordene og alle oppgavene. Nye ord legges rett inn i listene. bilder: [tegning, ord]. staving: [tegning, før, mangler, etter, [feil, feil]].
const OYER = [
  { id: 'fyr', navn: 'Fyrøya', kode: 'LAMPE', bokstaver: 'PALEM', bilde: 'lampe', skatt: 'kompass', skattnavn: 'Kompass', fant: 'Du fant kompasset!',
    bilder: [['sol', 'SOL'], ['baat', 'BÅT'], ['egg', 'EGG'], ['is', 'IS'], ['hus', 'HUS'], ['bil', 'BIL']],
    staving: [['katt', 'KA', 'TT', '', ['T', 'DT']], ['hval', '', 'HV', 'AL', ['V', 'F']], ['stjerne', '', 'STJ', 'ERNE', ['SJ', 'KJ']], ['ball', 'BA', 'LL', '', ['L', 'LD']]] },
  { id: 'palme', navn: 'Palmeøya', kode: 'KOKOS', bokstaver: 'OSKKO', bilde: 'kokos', skatt: 'nokkel', skattnavn: 'Gullnøkkel', fant: 'Du fant gullnøkkelen!',
    bilder: [['palme', 'PALME'], ['banan', 'BANAN'], ['eple', 'EPLE'], ['fisk', 'FISK'], ['oy', 'ØY'], ['fyr', 'FYR']],
    staving: [['nokkel', 'NØ', 'KK', 'EL', ['K', 'G']], ['krabbe', 'KRA', 'BB', 'E', ['B', 'PP']], ['sommerfugl', 'SO', 'MM', 'ERFUGL', ['M', 'NN']], ['hatt', 'HA', 'TT', '', ['T', 'DD']]] },
  { id: 'skilp', navn: 'Skilpaddeøya', kode: 'PERLE', bokstaver: 'LERPE', bilde: 'perle', skatt: 'perle', skattnavn: 'Perle', fant: 'Du fant perlen!',
    bilder: [['bok', 'BOK'], ['kopp', 'KOPP'], ['maane', 'MÅNE'], ['anker', 'ANKER'], ['ring', 'RING'], ['kiste', 'KISTE']],
    staving: [['skilpadde', 'SKILPA', 'DD', 'E', ['D', 'TT']], ['skjell', '', 'SKJ', 'ELL', ['SJ', 'KJ']], ['flagg', 'FLA', 'GG', '', ['G', 'KK']], ['hjerte', '', 'HJ', 'ERTE', ['J', 'GJ']]] },
  { id: 'gran', navn: 'Granholmen', kode: 'FROSK', bokstaver: 'KOSRF', bilde: 'frosk', skatt: 'kikkert', skattnavn: 'Kikkert', fant: 'Du fant kikkerten!',
    bilder: [['sopp', 'SOPP'], ['tre', 'TRE'], ['ugle', 'UGLE'], ['blomst', 'BLOMST'], ['bie', 'BIE'], ['baal', 'BÅL']],
    staving: [['bjorn', 'BJØ', 'RN', '', ['N', 'NN']], ['pinnsvin', 'PI', 'NN', 'SVIN', ['N', 'ND']], ['kongle', 'KO', 'NG', 'LE', ['N', 'GN']], ['telt', 'TE', 'LT', '', ['LLT', 'LTT']]] },
  { id: 'vulkan', navn: 'Vulkanøya', kode: 'STEIN', bokstaver: 'IETNS', bilde: 'stein', skatt: 'ring', skattnavn: 'Ring', fant: 'Du fant ringen!',
    bilder: [['fjell', 'FJELL'], ['klokke', 'KLOKKE'], ['tann', 'TANN'], ['drage', 'DRAGE'], ['gulrot', 'GULROT'], ['robot', 'ROBOT']],
    staving: [['vulkan', 'VUL', 'K', 'AN', ['KK', 'G']], ['rakett', 'RAKE', 'TT', '', ['T', 'DT']], ['lyn', 'LY', 'N', '', ['NN', 'ND']], ['kompass', 'KOMPA', 'SS', '', ['S', 'SK']]] },
  { id: 'fjell', navn: 'Snøtoppen', kode: 'KRONE', bokstaver: 'NOKER', bilde: 'krone', skatt: 'krone', skattnavn: 'Krone', fant: 'Du fant krona!',
    bilder: [['ski', 'SKI'], ['gave', 'GAVE'], ['lue', 'LUE'], ['nisse', 'NISSE'], ['lys', 'LYS'], ['kake', 'KAKE']],
    staving: [['snomann', 'SNØMA', 'NN', '', ['N', 'ND']], ['vott', 'VO', 'TT', '', ['T', 'DT']], ['skjerf', '', 'SKJ', 'ERF', ['SJ', 'KJ']], ['iglo', 'I', 'GL', 'O', ['GGL', 'KL']]] },
];

// Fem verdener med seks øyer hver, og litt vanskeligere for hver øy. rekke: oppgavene på en øy (B = skriv hva som er på bildet, S = sett inn bokstavene som mangler).
// ekstra: hvor mange bokstaver som er til overs på brettet, en for hver øy. raad: så mange feil og hint tåler tre stjerner. valg og farger brukes av app.js.
const VERDENER = [
  { navn: 'Solhavet', rekke: 'BSBSB', ekstra: [1, 1, 2, 2, 2, 2], raad: 2, him: ['#1653B3', '#7DB8F7'], aas: '#4C8DE0', sjo: ['#2F7FE0', '#0D3A94'], sand: ['#FBE5AE', '#EDC277'], skum: '#8CC6F8', tre: 'palme' },
  { navn: 'Kveldshavet', rekke: 'BSBSB', ekstra: [2, 2, 2, 2, 3, 3], raad: 2, him: ['#4636A3', '#F6A6B8'], aas: '#7D62CC', sjo: ['#7A63D8', '#2B2585'], sand: ['#FFD9B0', '#E8A880'], skum: '#C5B4FA', tre: 'gran' },
  { navn: 'Ishavet', rekke: 'BSBSBS', ekstra: [2, 3, 3, 3, 3, 3], raad: 3, him: ['#3F8FE0', '#D3EDFF'], aas: '#A9D2F7', sjo: ['#4FA0EC', '#1652A6'], sand: ['#FFFFFF', '#C4DBF5'], skum: '#BFE4FF', tre: 'gran' },
  { navn: 'Korallhavet', rekke: 'BSBSBS', ekstra: [3, 3, 3, 3, 4, 4], raad: 3, him: ['#3A48C8', '#F3B4E0'], aas: '#8A6FE0', sjo: ['#6A74F0', '#3A2C9C'], sand: ['#FFE0E6', '#F2AFC0'], skum: '#D9C6FF', tre: 'palme' },
  { navn: 'Stjernehavet', rekke: 'BSBSBS', ekstra: [3, 4, 4, 4, 4, 4], raad: 4, him: ['#080E36', '#4A3AA8'], aas: '#3A2F8C', sjo: ['#3C35A0', '#12124E'], sand: ['#D9D2FA', '#9A8FD8'], skum: '#A79BF0', tre: 'krystall' },
];
{
  // Kortform for verden 2 til 5. bilder: ordene, tegningen har samme navn. staving: FØR|MANGLER|ETTER|feil,feil
  const navn = (t) => t.toLowerCase().replaceAll('æ', 'ae').replaceAll('ø', 'o').replaceAll('å', 'aa');
  const ny = (id, oy, kode, skatt, skattnavn, fant, bilder, ...staving) => OYER.push({ id, navn: oy, kode, bokstaver: [...kode].filter((_, i) => i % 2).join('') + [...kode].filter((_, i) => i % 2 === 0).join(''), bilde: navn(kode), skatt, skattnavn, fant: `Du fant ${fant}!`,
    bilder: bilder.split(' ').map((o) => [navn(o), o]), staving: staving.map((s) => { const [a, m, e, f] = s.split('|'); return [navn(a + m + e), a, m, e, f.split(',')]; }) });
  // Kveldshavet
  ny('rev', 'Revøya', 'KANIN', 'rubin', 'Rubin', 'rubinen', 'SEL TOG BALL KATT', 'SO|PP||P,BB', 'TA|NN||N,ND', 'E|GG||G,KK');
  ny('tog', 'Togholmen', 'STIGE', 'klokke', 'Gullklokke', 'gullklokka', 'FLY BUSS REV HATT', 'FI|SK||KS,SKK', 'KLO|KK|E|K,GG', 'NI|SS|E|S,SJ');
  ny('sel', 'Selskjæret', 'TOMAT', 'skjell', 'Skjell', 'skjellet', 'GRIS PÆRE SAKS LYN', 'RI|NG||N,GN', 'KO|PP||P,BB', '|FJ|ELL|FI,SJ');
  ny('gris', 'Grisøya', 'GITAR', 'bok', 'Eventyrbok', 'eventyrboka', 'TELT VOTT HVAL IGLO', '|K|ISTE|KJ,G', '|SK|I|SJ,SKJ', 'TRO|MM|E|M,NN');
  ny('buss', 'Bussøya', 'PIZZA', 'stjerne', 'Stjerne', 'stjerna', 'KRONE STEIN LAMPE KOKOS', 'A|NK|ER|NG,NKK', 'BLO|MS|T|NS,MMS', 'BRI|LL|ER|L,LD');
  ny('gitar', 'Gitarøya', 'SNEGL', 'smaragd', 'Smaragd', 'smaragden', 'FROSK PERLE FLAGG NØKKEL', 'SLA|NG|E|N,NK', 'SY|KK|EL|K,GG', 'BA|LL|ONG|L,LD');
  // Ishavet
  ny('pingvin', 'Pingvinøya', 'SITRON', 'snofnugg', 'Snøkrystall', 'snøkrystallen', 'KANIN TOMAT KRABBE', '|KY|LLING|KJY,TJY', 'KO|FF|ERT|F,FV', 'JO|RD|BÆR|R,RR');
  ny('iglo', 'Igloholmen', 'FLASKE', 'gave', 'Vintergave', 'vintergaven', 'SNEGL BJØRN VULKAN', 'GU|LL|FISK|L,LD', 'RE|GN|BUE|NG,N', 'FLAMI|NG|O|N,GN');
  ny('hval', 'Hvaløya', 'KAKTUS', 'lampe', 'Trollampe', 'trollampa', 'RAKETT KONGLE HJERTE', 'SNØFNU|GG||G,KK', '|SJ|ØHEST|SKJ,KJ', 'STØ|V|EL|VV,F');
  ny('nisse', 'Nisseøya', 'SLANGE', 'tromme', 'Magisk tromme', 'den magiske tromma', 'SKJELL SYKKEL PINGVIN', 'ELE|F|ANT|FF,V', 'KI|KK|ERT|K,GG', 'VA|NN|MELON|N,ND');
  ny('snomann', 'Snømannøya', 'BLYANT', 'hjerte', 'Rubinhjerte', 'rubinhjertet', 'TRAKTOR STJERNE BRILLER', '|KI|RSEBÆR|KJI,TJI', 'HE|NG|ELÅS|N,GN', 'SMU|LT|RING|LLT,TL');
  ny('isfjell', 'Isfjellet', 'TROMME', 'isdiamant', 'Isdiamant', 'isdiamanten', 'SNØMANN BALLONG PARAPLY', 'LO|MM|ELYKT|M,NN', 'PE|PP|ERKAKE|P,BB', 'E|DD|ERKOPP|D,TT');
  // Korallhavet
  ny('flamingo', 'Flamingoøya', 'ANANAS', 'sjostjerne', 'Sjøstjerne', 'sjøstjerna', 'SKJERF BLYANT SLANGE FLASKE', 'HJE|RT|E|T,TT,RTT', 'STJE|RN|E|N,NN,RNN', 'GU|LR|OT|LLR,RL,R');
  ny('delfin', 'Delfinøya', 'VULKAN', 'gullfisk', 'Gullfisk', 'gullfisken', 'SITRON TROMME KAKTUS STØVEL', 'TRA|KT|OR|KKT,GT,TK', 'KO|MP|ASS|MMP,NP,MB', 'BA|LLO|NG|LO,LLÅ,LDO');
  ny('ananas', 'Ananasøya', 'KRABBE', 'gitar', 'Gullgitar', 'gullgitaren', 'ELEFANT KOFFERT KOMPASS DELFIN', 'PAPEG|ØY|E|ØI,ØG,EI', 'SKI|LP|ADDE|LLP,PL,LB', 'SA|ND|SLOTT|N,NN,NT');
  ny('papegoye', 'Papegøyeøya', 'STØVEL', 'flaske', 'Flaskepost', 'flaskeposten', 'KYLLING REGNBUE KIKKERT ANANAS', 'LOMMELY|KT||GT,KKT,TK', 'ASTRON|AU|T|AV,EU,ØU', 'SOMMERFU|GL||LG,GGL,KL');
  ny('blekk', 'Blekksprutøya', 'DELFIN', 'sjohest', 'Sjøhest', 'sjøhesten', 'JORDBÆR SJØHEST GULLFISK', 'KROKODI|LL|E|L,LD,DL', 'HELIKO|PT|ER|PPT,BT,TP', 'EDDERKO|PP||P,BB,PB');
  ny('kroko', 'Krokodilleøya', 'HJERTE', 'ametyst', 'Ametyst', 'ametysten', 'MARIHØNE SNØFNUGG FLAMINGO', 'BLE|KKS|PRUT|KS,X,GGS', 'TANNBØ|RST|E|ST,RS,SRT', 'SJØ|STJ|ERNE|SJ,SKJ,KJ');
  // Stjernehavet
  ny('planet', 'Planetøya', 'SYKKEL', 'maane', 'Måne', 'månen', 'PINNSVIN PAPEGØYE SKILPADDE', 'J|ORDB|ÆR|ORB,OLB,ORTB', 'R|EGN|BUE|EIN,EN,ENG', 'GU|LLF|ISK|LF,LDF,LLV');
  ny('robot', 'Robotøya', 'PLANET', 'lyn', 'Lyn', 'lynet', 'KIRSEBÆR HENGELÅS VANNMELON', 'SNØ|FNU|GG|FNO,VNU,FFNU', 'PI|NNS|VIN|NS,NDS,NNZ', 'SKILP|ADD|E|AD,ATT,ADT');
  ny('astro', 'Romøya', 'KONGLE', 'planet', 'Miniplanet', 'miniplaneten', 'LOMMELYKT SANDSLOTT ASTRONAUT', 'KI|RSE|BÆR|SJE,SKJE,SSE', 'VA|NNM|ELON|NM,NDM,MM', 'HE|NGE|LÅS|NE,GNE,NGGE');
  ny('rakett', 'Rakettøya', 'SKJERF', 'rakett', 'Rakett', 'raketten', 'SMULTRING EDDERKOPP SOMMERFUGL', 'SA|NDSL|OTT|NSL,NNSL,NTSL', 'ASTR|ONAU|T|ONAV,UNAU,ÅNAU', 'P|EPP|ERKAKE|EP,EBB,ÆPP');
  ny('slott', 'Slottsøya', 'RAKETT', 'regnbue', 'Regnbue', 'regnbuen', 'HELIKOPTER KROKODILLE BLEKKSPRUT', 'EDD|ERK|OPP|ÆRK,ERKK,RK', 'SO|MMER|FUGL|MER,MMR,MMÆR', 'FALL|SKJ|ERM|SJ,KJ,SK');
  ny('drage', 'Drageøya', 'NØKKEL', 'egg', 'Drageegg', 'drageegget', 'PEPPERKAKE FALLSKJERM SJØSTJERNE TANNBØRSTE', 'HELI|KOP|TER|KOPP,KOB,COP', 'KROK|ODI|LLE|UDI,ODDI,ÅDI', 'BLEKK|SPR|UT|SBR,SPPR,SRP');
}
OYER.forEach((o, i) => { o.v = Math.floor(i / 6); o.rekke = VERDENER[o.v].rekke; o.ekstra = VERDENER[o.v].ekstra[i % 6]; });
