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
const REKKE = 'BSBSB'; // B = skriv hva som er på bildet, S = sett inn bokstavene som mangler
// Seil til båten: [id, navn, farge, stripe, stjerner som trengs]
const SEIL = [['rod', 'Rødt', '#FFFFFF', '#E5484D', 0], ['bla', 'Blått', '#FFFFFF', '#2A6FD0', 3], ['gull', 'Gull', '#FFCB3D', '#E39A1C', 6], ['natt', 'Mørkt', '#1D3468', '#FF7F4D', 9], ['rosa', 'Rosa', '#F7A9B4', '#B9566C', 13], ['gronn', 'Grønt', '#7CCB7F', '#1E6E4C', 18]];
