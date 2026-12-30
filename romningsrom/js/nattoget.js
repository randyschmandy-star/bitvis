// Rom: Nattoget.
// Løsning: hattehylle → fløyte → vekk konduktøren. Køye → briller → konduktøren. Koffert, pakk alt → billett → konduktøren → panelnøkkel → panelet, still sporvekslene.
// Spisebord → klut → vinduet: Månebyen. Rutetavla: Månebyen 7.45, og toget er 15 minutter forsinket → skapet 8-0-0 → håndtak → bremsen. Når toget er framme og bremset, er døra åpen.
{
const TIDER=[['Havna','6.20'],['Skogen','8.15'],['Månebyen','7.45'],['Fjellet','9.30']];
const pakke=()=>pakkekoffert({navn:'Koffert',intro:'Kofferten er full av rot. Dra tingene på plass, så alt får rom.',ok(){sett('koffert');Lyd('apne');finn('billett','Klikk! Kofferten gikk igjen. Under den lå det en billett.')}});
const sporet=()=>sporveksler({navn:'Skinner',intro:'Trykk på de gule prikkene for å snu sporet. Først til vannet, så til Månebyen.',feil:{vann:'Toget må fylle vann på veien.',stein:'Stopp! Det ligger en stein på skinnene.',sted:'Dette er ikke Månebyen. Prøv et annet spor.'},ok(){sett('spor');Lyd('tog');si(f('handtak')?'Tut, tut! Vi er framme i Månebyen. Dra i bremsen!':'Tut, tut! Vi er framme i Månebyen. Nå må toget bremse.')}});
const bremse=()=>{if(!f('spor')){Lyd('feil');return si('Ikke stopp her! Toget er midt i skogen.')}sett('stopp');Lyd('krra');si('Iiik! Toget står stille. Døra har fått grønt lys.')};
ROMLISTE.push({
  id:'romningsrom-tog',sett:'tog',ver:2,navn:'Nattoget',katt:'Tarzan',premie:'i_billett',ferdig:'Du kom deg av toget i Månebyen.',
  intro:'Du skal av i Månebyen, men toget kjører feil vei! Få det dit, og stopp det.',velkommen:'Toget må til Månebyen og stoppe der. Konduktøren sover visst!',
  start:()=>({x:180,y:285,v:1.6,sekk:[],valgt:null,f:{},siffer:[0,0,0],spor:[0,0,1,0,1],pakk:Array(6).fill(null)}),
  vegg:[[90,92],...bue([1010,92],[1060,92],[1060,142],5),...bue([1060,428],[1060,478],[1010,478],5),...bue([90,478],[40,478],[40,428],5),...bue([40,142],[40,92],[90,92],5)],
  ting:{floyte:{navn:'Fløyta',en:'en fløyte'},briller:{navn:'Brillene',en:'et par briller'},billett:{navn:'Billetten',en:'en billett'},panelnokkel:{navn:'Nøkkelen',en:'en nøkkel'},klut:{navn:'Kluten',en:'en klut'},handtak:{navn:'Håndtaket',en:'et håndtak'},kort:{navn:'Kortene',en:'noen spillekort'}},
  objekter:[
    {navn:'Dør',x:44,y:285,w:16,h:100,foran:14,flat:1,dx:-4,naar:()=>!f('dor'),bilde:()=>f('stopp')?'dorGronn':'dor',verb:()=>'Åpne',feil:'Døra trenger ikke det. Den venter på at toget stopper.',se(){if(f('stopp'))return vunnet();si(f('spor')?'Toget ruller ennå. Det må bremse først.':'Døra er låst mens toget kjører.')}},
    {x:44,y:285,r:1,flat:1,dx:-4,bilde:()=>'apning',naar:()=>f('dor')},
    {navn:'Køye',x:166,y:122,w:112,h:46,bilde:()=>f('koye')?'koyeApen':'koye',verb:()=>'Let',se(){if(f('koye'))return si('En varm og god seng. Men nå er det ikke leggetid.');sett('koye');finn('briller','Under puta lå det et par briller. Hvem har mistet dem?')}},
    {navn:'Hattehylle',x:280,y:114,w:72,h:36,bilde:()=>'hattehylle',verb:()=>'Let',se(){if(f('hatt'))return si('To hatter. Ingen av dem passer.');sett('hatt');finn('floyte','I hatten lå det en fløyte. Den er skikkelig høy!')}},
    {navn:'Vindu',x:376,y:108,w:78,h:26,bilde:()=>f('vindu')?'vinduRent':'vindu',verb:()=>'Se ut',feil:'Duggen blir ikke borte av det.',se(){if(!f('vindu'))return si('Vinduet er fullt av dugg.');this.ut()},ut(){si('Et skilt suser forbi: Månebyen, ti minutter. Når kommer toget dit?')},bruk:{klut(){sett('vindu');mist('klut');Lyd('bit');this.ut()}}},
    {navn:'Sete',x:464,y:122,w:60,h:46,bilde:()=>'seteRod',verb:()=>'Sitt',se:()=>si('Dunk-dunk, dunk-dunk. Det er deilig å kjøre tog.')},
    {navn:'Sete',x:538,y:122,w:60,h:46,bilde:()=>'seteBla',verb:()=>'Let',se:()=>si('Mellom setene ligger det tretten kjeksmuler.')},
    {navn:'Rutetavle',x:636,y:114,w:78,h:36,bilde:()=>'rutetavle',verb:()=>'Les',se(){ark(`<h1>Rutetavle</h1><table class="tabell">${TIDER.map(([s,t])=>`<tr><td>${s}</td><td>${t}</td></tr>`).join('')}</table>`);si('Slik er planen. Men i dag er toget femten minutter forsinket!')}},
    {navn:'Koffert',x:738,y:122,w:68,h:48,bilde:()=>f('koffert')?'koffert':'koffertRot',verb:()=>f('koffert')?'Se':'Pakk',feil:'Kofferten er full nok.',se(){f('koffert')?si('Kofferten er lukket. Ikke rør den!'):pakke()}},
    {navn:'Skap',x:832,y:120,w:50,h:44,bilde:()=>f('skap')?'skapApen':'skap',verb:()=>f('skap')?'Se':'Åpne',feil:'Skapet har ikke nøkkelhull. Det vil ha tre tall.',se(){if(f('skap'))return si('Bare en skiftenøkkel som sitter fast.');sifferlas({navn:'Skap',intro:'På skapet står det: Når er vi framme i Månebyen?',kode:[8,0,0],feil:()=>f('vindu')?'Ikke riktig. Finn Månebyen på rutetavla, og husk at toget er forsinket.':'Ikke riktig. Finn tiden på rutetavla.',ok(){sett('skap');Lyd('apne');finn('handtak','Skapet gikk opp! Der lå det et håndtak.')}})}},
    {navn:'Spisebord',x:930,y:122,w:74,h:46,bilde:()=>f('klut')?'spisebordTomt':'spisebord',verb:()=>f('klut')?'Smak':'Ta',se(){if(f('klut'))return si('Suppa er kald. Den skvulper i svingene.');sett('klut');finn('klut','En ren klut. Hva kan den tørke av?')}},
    {navn:'Kaffemaskin',x:1024,y:192,w:50,h:44,bilde:()=>'kaffe',verb:()=>'Se',se:()=>si('Kaffe er bare for voksne. Den lukter rart.')},
    {navn:'Styrepanel',x:1024,y:290,w:54,h:90,bilde:()=>'panel'+(f('spor')?2:f('panel')?1:0),verb:()=>f('panel')&&!f('spor')?'Styr':'Se',feil:'Det passer ikke i låsen på panelet.',se(){if(f('spor'))return si('Alle lampene er grønne. Vi er på rett spor.');if(f('panel'))return sporet();si('Panelet er låst. Bare konduktøren har nøkkel.')},bruk:{panelnokkel(){sett('panel');mist('panelnokkel');Lyd('apne');sporet()}}},
    {navn:'Brems',x:1020,y:392,w:46,h:52,bilde:()=>'brems'+(f('stopp')?2:f('handtak')?1:0),verb:()=>f('handtak')&&!f('stopp')?'Dra':'Se',feil:'Det passer ikke på bremsen.',se(){if(f('stopp'))return si('Toget står bom stille.');if(f('handtak'))return bremse();si('Bremsen mangler håndtak.')},bruk:{handtak(){sett('handtak');mist('handtak');Lyd('bit');if(f('spor'))return bremse();si('Håndtaket passer! Men vi må til Månebyen før vi bremser.')}}},
    {navn:'Postsekk',x:930,y:444,r:23,bilde:()=>'postsekk',verb:()=>'Se',se:()=>si('Brev til hele landet. Ett av dem lukter parfyme.')},
    {navn:'Sete',x:834,y:450,w:60,h:46,v:180,bilde:()=>'seteBla',verb:()=>'Sitt',se:()=>si('Her er det varmt. Noen har nettopp gått.')},
    {navn:'Sete',x:760,y:450,w:60,h:46,v:180,bilde:()=>'seteRod',verb:()=>'Sitt',se:()=>si('Setet knirker som en frosk.')},
    {navn:'Sjakkbrett',x:672,y:450,w:46,h:46,bilde:()=>'sjakkbrett',verb:()=>'Se',se:()=>si('En sjakkbrikke har falt i svingen.')},
    {navn:'Bagasje',x:560,y:455,w:114,h:34,bilde:()=>'bagasje',verb:()=>'Se',se:()=>si('Kofferter i alle farger. Den lilla snorker!')},
    {navn:'Paraply',x:446,y:462,w:72,h:18,bilde:()=>'paraply',verb:()=>'Se',se:()=>si('En glemt paraply. Den er alltid på reise.')},
    {navn:'Sete',x:346,y:450,w:60,h:46,v:180,bilde:()=>'seteBla',verb:()=>'Let',se:()=>si('En lapp: Kjære deg, husk å vinke.')},
    {navn:'Sete',x:272,y:450,w:60,h:46,v:180,bilde:()=>'seteRod',verb:()=>'Sitt',se:()=>si('Herfra ser man hele vogna.')},
    {navn:'Lampe',x:178,y:454,r:17,bilde:()=>'lampe',verb:()=>'Se',se:()=>si('En grønn leselampe. Klikk, klikk!')},
    {navn:'Konduktør',x:640,y:345,w:56,h:50,bilde:()=>'konduktor'+(f('briller')?2:f('vaken')?1:0),verb:()=>'Snakk',
      feil:'Nei takk, sier konduktøren.',se:()=>si(f('billett')?'God tur videre! Konduktøren vinker.':f('briller')?'Nå ser jeg deg! Har du billett?':f('vaken')?'Hvem der? Jeg ser ingenting uten brillene mine.':'Konduktøren sover som en stein. Her trengs det bråk.'),
      bruk:{floyte(){sett('vaken');mist('floyte');Lyd('tog');si('Tuuut! Konduktøren våknet. Men hvor er brillene?')},
        briller(){if(!f('vaken')){Lyd('feil');return si('Konduktøren sover. Vekk ham først.')}sett('briller');mist('briller');Lyd('bit');si('Tusen takk! Nå ser jeg deg. Har du billett?')},
        billett(){if(!f('briller')){Lyd('feil');return si(f('vaken')?'Jeg kan ikke lese billetten uten briller.':'Konduktøren sover. Vekk ham først.')}sett('billett');mist('billett');Lyd('funn');finn('panelnokkel','Til Månebyen? Da kjører vi feil! Ta nøkkelen til panelet.')}}},
    {navn:'Tarzan',x:320,y:225,r:20,puster:1,bilde:()=>'tarzan',verb:()=>'Klapp',se(){Lyd('purr');si('Tarzan har ikke billett. Ikke si det til noen!')}},
    {navn:'Spillekort',x:800,y:240,r:10,flat:1,naar:()=>!f('kort'),bilde:()=>'kort',verb:()=>'Ta',se(){sett('kort');finn('kort','To spillekort. Et av dem er hjerter.')}}
  ],
  hint(){
    if(f('stopp'))return['ut','Toget står stille.','Gå til døra og trykk Åpne.'];
    if(har('floyte'))return['floyte','Konduktøren sover tungt.','Bruk fløyta på konduktøren.'];
    if(har('briller')&&f('vaken'))return['briller','Hvem ser dårlig?','Gi brillene til konduktøren.'];
    if(har('billett')&&f('briller'))return['billett','Konduktøren vil se noe.','Gi billetten til konduktøren.'];
    if(har('panelnokkel'))return['panel','Nå kan du styre toget.','Bruk nøkkelen på styrepanelet til høyre.'];
    if(har('klut'))return['klut','Noe er fullt av dugg.','Bruk kluten på vinduet.'];
    if(f('panel')&&!f('spor'))return['spor','Toget må innom vanndråpen først.','Følg de røde strekene med fingeren før du kjører.','Fra vannet skal toget ned mot høyre, og så til månen.'];
    if(har('handtak'))return['handtak','Hva mangler et håndtak?','Bruk håndtaket på bremsen.'];
    if(f('spor')&&f('handtak'))return['brems','Vi er framme!','Dra i bremsen nede til høyre.'];
    if(!f('hatt'))return['hatt','Konduktøren må vekkes med bråk.','Let i hattene på hylla.'];
    if(!f('koye'))return['koye','Noen har sovet med brillene på.','Let under puta i køya.'];
    if(!f('koffert'))return['koffert','Kofferten lukker seg ikke.','Pakk kofferten. Begynn med de største tingene.','Den gule skal øverst til høyre, og den røde øverst til venstre.'];
    if(!f('klut'))return['bord','Det ligger noe nyttig på spisebordet.','Ta kluten på spisebordet.'];
    return['skap','Skapet vil vite når vi er i Månebyen.','Les på rutetavla. Legg til femten minutter.','Et kvarter etter kvart på åtte er klokka åtte.','Koden er åtte, null og null.'];
  }
});
}
