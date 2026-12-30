// Rom: Nattoget.
// Løsning: spisebord → kopp → kaffemaskin → kaffe → konduktøren våkner. Køye → klut → vinduet, tell blinkene 4-1-6 → skapet → briller → konduktøren. Setet nede til venstre → spillekort → konduktøren → nøkkel → panelet, knekk fargekoden → grønt lys.
// Rutetavla, forbokstavene: TOGET → kofferten → håndtak → bremsen. Når det er grønt lys og toget er bremset, er døra åpen. Fløyta er ødelagt (blindspor).
{
const STOPP=[['Tangen','6.20'],['Odden','7.05'],['Granli','7.45'],['Elvebakken','8.15'],['Toppen','9.30']];
const blink=()=>blinklys({navn:'Lyset i mørket',intro:'Noen blinker til toget! Tell blinkene. Det er tre tall.',tall:[4,1,6]});
const panelet=()=>knekkoden({navn:'Fargekoden',intro:'Her må du prøve deg fram. Velg tre forskjellige farger, og trykk på Prøv.',kode:[3,0,2],farger:5,maks:8,feil:'Ikke ennå. Hake er riktig, pil betyr feil plass, og kryss er feil farge.',tomt:'Velg tre farger først.',ok(){sett('spor');Lyd('tog');si(f('handtak')?'Grønt lys! Stasjonen er rett foran oss. Dra i bremsen!':'Grønt lys! Stasjonen er rett foran oss. Nå må toget bremse.')}});
const bremse=()=>{if(!f('spor')){Lyd('feil');return si('Rødt lys! Toget får ikke lov til å stoppe her.')}sett('stopp');Lyd('krra');si('Iiik! Toget står stille. Døra har fått grønt lys.')};
ROMLISTE.push({
  id:'romningsrom-tog',sett:'tog',ver:3,navn:'Nattoget',katt:'Tarzan',premie:'i_billett',ferdig:'Du kom deg av toget i Månebyen.',
  intro:'Nattoget suser forbi alle stasjonene! Få det til å stoppe, så du kan gå av.',velkommen:'Toget må få grønt lys og bremse. Konduktøren sover visst!',
  start:()=>({x:180,y:285,v:1.6,sekk:[],valgt:null,f:{},siffer:[0,0,0]}),
  vegg:[[90,92],...bue([1010,92],[1060,92],[1060,142],5),...bue([1060,428],[1060,478],[1010,478],5),...bue([90,478],[40,478],[40,428],5),...bue([40,142],[40,92],[90,92],5)],
  ting:{kopp:{navn:'Koppen',en:'en kopp'},kaffekopp:{navn:'Kaffen',en:'en kopp kaffe'},klut:{navn:'Kluten',en:'en klut'},briller:{navn:'Brillene',en:'et par briller'},kort:{navn:'Kortene',en:'to spillekort'},panelnokkel:{navn:'Nøkkelen',en:'en nøkkel'},handtak:{navn:'Håndtaket',en:'et håndtak'},floyte:{navn:'Fløyta',en:'en fløyte'}},
  objekter:[
    {navn:'Dør',x:44,y:285,w:16,h:100,foran:14,flat:1,dx:-4,naar:()=>!f('dor'),bilde:()=>f('stopp')?'dorGronn':'dor',verb:()=>'Åpne',feil:'Døra trenger ikke det. Den venter på at toget stopper.',se(){if(f('stopp'))return vunnet();si(f('spor')?'Toget ruller ennå. Det må bremse først.':'Døra er låst mens toget kjører.')}},
    {x:44,y:285,r:1,flat:1,dx:-4,bilde:()=>'apning',naar:()=>f('dor')},
    {navn:'Køye',x:166,y:122,w:112,h:46,bilde:()=>f('koye')?'koyeApen':'koye',verb:()=>'Let',se(){if(f('koye'))return si('En varm og god seng. Men nå er det ikke leggetid.');sett('koye');finn('klut','Under puta lå det en ren klut. Hva kan den tørke av?')}},
    {navn:'Hattehylle',x:280,y:114,w:72,h:36,bilde:()=>'hattehylle',verb:()=>'Let',se(){if(f('hatt'))return si('To hatter. Ingen av dem passer.');sett('hatt');finn('floyte','I hatten lå det en gammel fløyte.')}},
    {navn:'Vindu',x:376,y:108,w:78,h:26,bilde:()=>f('vindu')?'vinduRent':'vindu',verb:()=>'Se ut',feil:'Duggen blir ikke borte av det.',se(){f('vindu')?blink():si('Vinduet er fullt av dugg. Det blinker noe der ute!')},bruk:{klut(){sett('vindu');mist('klut');Lyd('bit');blink()}}},
    {navn:'Sete',x:464,y:122,w:60,h:46,bilde:()=>'seteRod',verb:()=>'Sitt',se:()=>si('Dunk-dunk, dunk-dunk. Det er deilig å kjøre tog.')},
    {navn:'Sete',x:538,y:122,w:60,h:46,bilde:()=>'seteBla',verb:()=>'Let',se:()=>si('Mellom setene ligger det tretten kjeksmuler.')},
    {navn:'Rutetavle',x:636,y:114,w:78,h:36,bilde:()=>'rutetavle',verb:()=>'Les',se(){ark(`<h1>Rutetavle</h1><table class="tabell">${STOPP.map(([s,t])=>`<tr><td><b style="color:#C9372C">${s[0]}</b>${s.slice(1)}</td><td>${t}</td></tr>`).join('')}</table>`);si('Fem stasjoner. Den første bokstaven er rød på alle sammen.')}},
    {navn:'Koffert',x:738,y:122,w:68,h:48,bilde:()=>f('koffert')?'koffertRot':'koffert',verb:()=>f('koffert')?'Se':'Åpne',feil:'Kofferten har ikke nøkkelhull. Den vil ha et ord.',se(){if(f('koffert'))return si('Sokker, tannbørste og en bok om lokomotiver.');ordlas({navn:'Koffert',intro:'Låsen vil ha et ord med fem bokstaver. På kofferten er det et merke med en rutetavle.',hjul:['BLTS','AOEU','GKNR','ERIA','NSTR'],ord:'TOGET',feil:'Nei. Les de røde bokstavene på rutetavla.',ok(){sett('koffert');Lyd('apne');finn('handtak','Toget var riktig! I kofferten lå det et håndtak.')}})}},
    {navn:'Skap',x:832,y:120,w:50,h:44,bilde:()=>f('skap')?'skapApen':'skap',verb:()=>f('skap')?'Se':'Åpne',feil:'Skapet har ikke nøkkelhull. Det vil ha tre tall.',se(){if(f('skap'))return si('Bare en skiftenøkkel som sitter fast.');sifferlas({navn:'Skap',intro:'På skapet er det en tegning av et lys som blinker. Det vil ha tre tall.',kode:[4,1,6],feil:()=>f('vindu')?'Ikke riktig. Se ut av vinduet og tell en gang til.':'Ikke riktig. Hvor kan man se noe som blinker?',ok(){sett('skap');Lyd('apne');finn('briller','Skapet gikk opp! Der lå det et par briller.')}})}},
    {navn:'Spisebord',x:930,y:122,w:74,h:46,bilde:()=>'spisebordTomt',verb:()=>f('kopp')?'Smak':'Ta',se(){if(f('kopp'))return si('Suppa er kald. Den skvulper i svingene.');sett('kopp');finn('kopp','En ren kopp. Hva kan den fylles med?')}},
    {navn:'Kaffemaskin',x:1024,y:192,w:50,h:44,bilde:()=>'kaffe',verb:()=>'Se',feil:'Det skal ikke i kaffemaskinen!',se:()=>si('Kaffe er bare for voksne. Voksne våkner av kaffe.'),bruk:{kopp(){mist('kopp');Lyd('plask');finn('kaffekopp','Blubb, blubb! En kopp varm kaffe. Hvem trenger å våkne?')}}},
    {navn:'Styrepanel',x:1024,y:290,w:54,h:90,bilde:()=>'panel'+(f('spor')?2:f('panel')?1:0),verb:()=>f('panel')&&!f('spor')?'Prøv':'Se',feil:'Det passer ikke i låsen på panelet.',se(){if(f('spor'))return si('Grønt lys! Toget har lov til å stoppe.');if(f('panel'))return panelet();si('Panelet er låst. Bare konduktøren har nøkkel.')},bruk:{panelnokkel(){sett('panel');mist('panelnokkel');Lyd('apne');panelet()}}},
    {navn:'Brems',x:1020,y:392,w:46,h:52,bilde:()=>'brems'+(f('stopp')?2:f('handtak')?1:0),verb:()=>f('handtak')&&!f('stopp')?'Dra':'Se',feil:'Det passer ikke på bremsen.',se(){if(f('stopp'))return si('Toget står bom stille.');if(f('handtak'))return bremse();si('Bremsen mangler håndtak.')},bruk:{handtak(){sett('handtak');mist('handtak');Lyd('bit');if(f('spor'))return bremse();si('Håndtaket passer! Men toget må få grønt lys før vi bremser.')}}},
    {navn:'Postsekk',x:930,y:444,r:23,bilde:()=>'postsekk',verb:()=>'Se',se:()=>si('Brev til hele landet. Ett av dem lukter parfyme.')},
    {navn:'Sete',x:834,y:450,w:60,h:46,v:180,bilde:()=>'seteBla',verb:()=>'Sitt',se:()=>si('Her er det varmt. Noen har nettopp gått.')},
    {navn:'Sete',x:760,y:450,w:60,h:46,v:180,bilde:()=>'seteRod',verb:()=>'Sitt',se:()=>si('Setet knirker som en frosk.')},
    {navn:'Sjakkbrett',x:672,y:450,w:46,h:46,bilde:()=>'sjakkbrett',verb:()=>'Se',se:()=>si('En sjakkbrikke har falt i svingen.')},
    {navn:'Bagasje',x:560,y:455,w:114,h:34,bilde:()=>'bagasje',verb:()=>'Se',se:()=>si('Kofferter i alle farger. Den lilla snorker!')},
    {navn:'Paraply',x:446,y:462,w:72,h:18,bilde:()=>'paraply',verb:()=>'Se',se:()=>si('En glemt paraply. Den er alltid på reise.')},
    {navn:'Sete',x:346,y:450,w:60,h:46,v:180,bilde:()=>'seteBla',verb:()=>f('sete')?'Sitt':'Let',se(){if(f('sete'))return si('Dunk-dunk, dunk-dunk. Setet vugger.');sett('sete');finn('kort','Under setet lå det to spillekort! Hvem mangler dem?')}},
    {navn:'Sete',x:272,y:450,w:60,h:46,v:180,bilde:()=>'seteRod',verb:()=>'Sitt',se:()=>si('Herfra ser man hele vogna.')},
    {navn:'Lampe',x:178,y:454,r:17,bilde:()=>'lampe',verb:()=>'Se',se:()=>si('En grønn leselampe. Klikk, klikk!')},
    {navn:'Konduktør',x:640,y:345,w:56,h:50,bilde:()=>'konduktor'+(f('briller')?2:f('vaken')?1:0),verb:()=>'Snakk',feil:'Nei takk, sier konduktøren.',
      se:()=>si(f('kort')?'Kabalen gikk opp! Konduktøren vinker.':f('briller')?'Nå ser jeg! Men kabalen min mangler to kort.':f('vaken')?'Hvem der? Jeg ser ingenting uten brillene mine.':'Konduktøren sover som en stein. Han drømmer om kaffe.'),
      bruk:{kaffekopp(){sett('vaken');mist('kaffekopp');Lyd('plask');si('Slurp! Konduktøren våknet. Men hvor er brillene?')},floyte(){Lyd('feil');si('Pff! Fløyta er ødelagt. Ikke en lyd kommer ut.')},
        briller(){if(!f('vaken')){Lyd('feil');return si('Konduktøren sover. Vekk ham først.')}sett('briller');mist('briller');Lyd('bit');si('Tusen takk! Men kabalen min mangler to kort.')},
        kort(){if(!f('briller')){Lyd('feil');return si(f('vaken')?'Jeg kan ikke se kortene uten briller.':'Konduktøren sover. Vekk ham først.')}sett('kort');mist('kort');Lyd('funn');finn('panelnokkel','Kabalen gikk opp! Skal du av? Ta nøkkelen til panelet.')}}},
    {navn:'Tarzan',x:320,y:225,r:20,puster:1,bilde:()=>'tarzan',verb:()=>'Klapp',se(){Lyd('purr');si('Tarzan har ikke billett. Ikke si det til noen!')}}
  ],
  hint(){
    if(f('stopp'))return['ut','Toget står stille.','Gå til døra og trykk Åpne.'];
    if(har('kopp'))return['kopp','Koppen er tom.','Bruk koppen på kaffemaskinen.'];
    if(har('kaffekopp'))return['kaffe','Hvem trenger å våkne?','Gi kaffen til konduktøren.'];
    if(har('briller')&&f('vaken'))return['briller','Hvem ser dårlig?','Gi brillene til konduktøren.'];
    if(har('kort')&&f('briller'))return['kort','Hvem spiller kabal?','Gi kortene til konduktøren.'];
    if(har('panelnokkel'))return['panel','Nå kan du få grønt lys.','Bruk nøkkelen på styrepanelet til høyre.'];
    if(har('klut'))return['klut','Noe er fullt av dugg.','Bruk kluten på vinduet.'];
    if(f('panel')&&!f('spor'))return['spor','Hake betyr at fargen står på riktig plass.','Prøv tre nye farger, og se på merkene.','Koden har rød, blå og grønn.','Koden er grønn, rød og blå.'];
    if(har('handtak'))return['handtak','Hva mangler et håndtak?','Bruk håndtaket på bremsen.'];
    if(f('spor')&&f('handtak'))return['brems','Vi har grønt lys!','Dra i bremsen nede til høyre.'];
    if(!f('vaken'))return['bord','Konduktøren drømmer om kaffe.','Ta koppen på spisebordet oppe til høyre.'];
    if(!f('koye'))return['koye','Vinduet må tørkes med noe.','Let under puta i køya.'];
    if(!f('skap'))return['skap','Skapet vil vite hvor mange blink det er.','Se ut av vinduet og tell blinkene.','Tallene er fire, en og seks.'];
    if(!f('sete'))return['sete','Noen har mistet to kort på gulvet.','Let i det blå setet nede til venstre.'];
    return['koffert','Rutetavla har fem røde bokstaver.','Les de røde bokstavene ovenfra og ned.','Ordet er toget.'];
  }
});
}
