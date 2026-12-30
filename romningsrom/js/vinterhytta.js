// Rom: Vinterhytta.
// Løsning: lue, skjerf og votter, og en spade til snøen.
// Lue: matta → briller → bestefar → gåta: 2-4-8 → skrinet. Votter: juletreet, hva kommer nå. Skjerf: bak veden → garn → strikketøyet, tegn hjertet. Spade: skiboden, dytt eskene på plass.
{
const HJERTE=['.#.#.','#####','#####','.###.','..#..'];
const strikke=()=>tallbilde({navn:'Strikketøy',intro:'Tallene sier hvor mange masker på rad som skal være røde. Hva blir det?',bilde:HJERTE,felt:'hjerte',farge:'#D8402F',ok(){sett('strikk');Lyd('seier');finn('skjerf','Et hjerte! Skjerfet er ferdig. Så varmt og mykt!')}});
const gaata=()=>{ark(`<h1>Gåta til bestefar</h1>${regel(['Det første tallet er to.','Hvert tall er dobbelt så stort som det forrige.'])}`);si('Skrinet vil ha tre tall. Det første er to, og så dobler du hver gang.')};
const klaer=()=>['lue','skjerf','votter'].every(har);
const doren=()=>{if(!f('sno'))return si('Snøen sperrer døra. Jeg trenger noe å måke med.');if(!klaer())return si('Brr! Det er for kaldt. Jeg trenger lue, skjerf og votter.');['lue','skjerf','votter'].forEach(mist);vunnet()};
ROMLISTE.push({
  id:'romningsrom-vinter',sett:'vinter',ver:2,navn:'Vinterhytta',katt:'Tarzan',premie:'kjelke',ferdig:'Du kom deg ut i snøen, varm og god.',
  intro:'Hytta er snødd inne! Finn varme klær og en spade, og kom deg ut i snøen.',velkommen:'Ute er det snø og kaldt. Finn lue, skjerf, votter og en spade!',
  start:()=>({x:190,y:300,v:1.6,sekk:[],valgt:null,f:{},siffer:[0,0,0],monster:[-1,-1,-1]}),
  vegg:[[40,62],[640,62],[640,32],[1060,32],[1060,538],[740,538],[740,508],[40,508]],
  ting:{briller:{navn:'Brillene',en:'et par briller'},lue:{navn:'Lua',en:'en varm lue'},votter:{navn:'Vottene',en:'varme votter'},ullgarn:{navn:'Garnet',en:'blått garn'},skjerf:{navn:'Skjerfet',en:'et varmt skjerf'},spade:{navn:'Spaden',en:'en spade'},kongle:{navn:'Kongla',en:'en kongle'}},
  objekter:[
    {navn:'Saueskinn',x:560,y:300,r:52,flat:1,foran:-38,bilde:()=>'teppe',verb:()=>'Kjenn',se:()=>si('Mykt og varmt. Her kunne jeg sovet.')},
    {navn:'Dør',x:44,y:285,w:16,h:100,foran:14,flat:1,dx:-4,naar:()=>!f('dor'),bilde:()=>f('sno')?'dor':'dorSno',verb:()=>'Åpne',feil:'Det hjelper ikke mot snøen.',se:()=>doren(),
      bruk:{spade(){sett('sno');mist('spade');Lyd('plask');if(klaer())return doren();si('Snøen er borte! Men det er for kaldt ute uten varme klær.')},lue:()=>doren(),skjerf:()=>doren(),votter:()=>doren()}},
    {x:44,y:285,r:1,flat:1,dx:-4,bilde:()=>'apning',naar:()=>f('dor')},
    {navn:'Matte',x:136,y:285,w:54,h:36,flat:1,foran:-14,bilde:()=>f('matte')?'matteBrettet':'matte',verb:()=>f('matte')?'Se':'Løft',se(){if(f('matte'))return si('Bare litt smeltet snø under matta.');sett('matte');finn('briller','Under matta lå det et par briller! Hvem har mistet dem?')}},
    {navn:'Peis',x:200,y:88,w:114,h:48,bilde:()=>'peis',verb:()=>'Varm deg',feil:'Det skal ikke i peisen!',se:()=>si('Knitre, knitre. Så godt og varmt.')},
    {navn:'Ved',x:306,y:88,w:62,h:36,bilde:()=>'ved',verb:()=>f('ved')?'Se':'Let bak',se(){if(f('ved'))return si('Mye ved. Peisen brenner fint allerede.');sett('ved');finn('ullgarn','Bak veden lå det et nøste med garn!')}},
    {navn:'Elg',x:390,y:86,w:52,h:38,bilde:()=>'elg',verb:()=>'Hils',se:()=>si('En elg av tre. Den heter Torleif.')},
    {navn:'Vindu',x:490,y:76,w:80,h:26,bilde:()=>'vinduRent',verb:()=>'Se ut',se:()=>si('Månen skinner på snøen. En rev lusker forbi.')},
    {navn:'Kjøkkenskap',x:590,y:86,w:66,h:38,bilde:()=>f('skap')?'kjokkenskapApent':'kjokkenskap',verb:()=>f('skap')?'Se':'Åpne',se(){sett('skap');si('Tallerkener og en boks med havregryn.')}},
    {navn:'Kakao',x:704,y:60,w:56,h:48,bilde:()=>'kakao',verb:()=>'Lukt',feil:'Ikke putt det i kakaoen!',se:()=>si('Mmm, varm kakao! Den er til når vi kommer inn igjen.')},
    {navn:'Iskasse',x:786,y:58,w:50,h:42,bilde:()=>'iskasse',verb:()=>'Kjenn',se:()=>si('Brr! En stor isklump. Den er for kald å holde i.')},
    {navn:'Bord',x:882,y:66,w:82,h:52,bilde:()=>'bord',verb:()=>'Smak',se:()=>si('Egg og boller. Smulene er til musa.')},
    {x:882,y:114,r:14,bilde:()=>'stol'},
    {navn:'Ski',x:984,y:90,w:30,h:104,bilde:()=>'ski',verb:()=>'Se',se:()=>si('Fine ski. Men først må vi komme ut.')},
    {navn:'Skrin',x:1030,y:172,w:48,h:36,bilde:()=>f('skrin')?'skrinApent':'skrin',verb:()=>f('skrin')?'Se':'Åpne',feil:'Skrinet har ikke nøkkelhull. Det vil ha tre tall.',se(){if(f('skrin'))return si('Skrinet er tomt. Det lukter ull.');sifferlas({navn:'Skrin',intro:f('bestefar')?'Det første tallet er to. Hvert tall er dobbelt så stort som det forrige.':'Skrinet til bestefar vil ha tre tall.',kode:[2,4,8],feil:()=>f('bestefar')?'Ikke riktig. Dobbelt så stort betyr to ganger så mye.':'Ikke riktig. Bestefar kan sikkert hjelpe.',ok(){sett('skrin');Lyd('apne');finn('lue','Skrinet gikk opp! Der lå det en varm lue.')}})}},
    {navn:'Sofa',x:1030,y:290,w:48,h:124,v:90,bilde:()=>'sofa',verb:()=>'Let',se:()=>si('Mellom putene lå det bare popkorn fra i fjor.')},
    {navn:'Strikketøy',x:1022,y:404,w:58,h:38,bilde:()=>f('strikk')?'strikkTom':'strikk',verb:()=>f('garn')&&!f('strikk')?'Strikk':'Se',feil:'Det kan man ikke strikke med.',se(){if(f('strikk'))return si('Bare strikkepinnene er igjen.');if(f('garn'))return strikke();si('Et skjerf som ikke er ferdig. Det er tomt for garn.')},bruk:{ullgarn(){sett('garn');mist('ullgarn');Lyd('bit');strikke()}}},
    {navn:'Juletre',x:1014,y:490,r:26,bilde:()=>'juletre',verb:()=>f('tre')?'Se':'Pynt',se(){if(f('tre'))return si('Så fint treet ble! Stjerna på toppen skinner.');monster({navn:'Juletrepynt',intro:'Pynten henger i rekker. Hva kommer til slutt i hver rad?',rader:[{vis:['stjerne','hjerte','hjerte','stjerne','hjerte'],svar:'hjerte'},{vis:['sopp','maane','stjerne','sopp','maane'],svar:'stjerne'},{vis:['maane','maane','sopp','maane','maane'],svar:'sopp'}],feil:'Ikke helt. Se hvordan pynten gjentar seg.',ok(){sett('tre');Lyd('apne');finn('votter','Så pent! Under treet lå det en pakke med to votter.')}})}},
    {navn:'Skibod',x:850,y:514,w:78,h:42,bilde:()=>f('bod')?'bodApen':'bod',verb:()=>f('bod')?'Se':'Rydd',feil:'Døra på boden er ikke låst, bare full.',se(){if(f('bod'))return si('Nå er det orden i boden.');dyttekasser({navn:'Skibod',intro:'Boden er full av esker! Dytt dem til de røde ringene. Du kan ikke dra dem.',kart:['#######','#..M..#','#.KS..#','#..K..#','#.M...#','#######'],bildeH:'jente0',kasse:'<rect x="-22" y="-22" width="44" height="44" rx="5" fill="#D9A066"/><path d="M-22 -4H22M0 -22V22" stroke="#C9372C" stroke-width="6"/>',ok(){sett('bod');finn('spade','Så ryddig! Bak eskene sto det en spade.')}})}},
    {navn:'Bestefar',x:850,y:330,w:54,h:50,bilde:()=>f('bestefar')?'bestefarVaken':'bestefar',verb:()=>'Snakk',feil:'Hm, nei takk. Har du sett brillene mine?',se(){f('bestefar')?gaata():si('Bestefar finner ikke brillene sine. Uten dem husker han ingenting.')},bruk:{briller(){sett('bestefar');mist('briller');Lyd('funn');gaata()}}},
    {navn:'Kjelke',x:430,y:462,w:34,h:70,bilde:()=>'kjelke',verb:()=>'Prøv',se:()=>si('Hui! Den går ikke så fort inne.')},
    {navn:'Brettspill',x:550,y:482,w:42,h:42,bilde:()=>'spill',verb:()=>'Spill',se:()=>si('Du slo en sekser! Synd at ingen andre spiller.')},
    {navn:'Tarzan',x:400,y:200,r:20,puster:1,bilde:()=>'tarzan',verb:()=>'Klapp',se(){Lyd('purr');si('Tarzan har funnet den varmeste flekken på gulvet.')}},
    {navn:'Kongle',x:690,y:420,r:10,flat:1,naar:()=>!f('kongle'),bilde:()=>'kongle',verb:()=>'Ta',se(){sett('kongle');finn('kongle','En kongle. Med fire pinner blir den en ku!')}}
  ],
  hint(){
    if(f('sno')&&klaer())return['ut','Du har alt du trenger!','Gå til døra og trykk Åpne.'];
    if(har('briller'))return['briller','Hvem ser dårlig?','Gi brillene til bestefar.'];
    if(f('bestefar')&&!f('skrin'))return['skrin','Bestefar vet hva skrinet vil ha.','To og to er fire. Fire og fire er åtte.','Tallene er to, fire og åtte.'];
    if(har('ullgarn'))return['garn','Noe er ikke ferdig strikket.','Bruk garnet på strikketøyet.'];
    if(f('garn')&&!f('strikk'))return['strikk','Begynn med de radene som er helt fulle.','To rader har fem røde på rad.','Bildet blir et hjerte.'];
    if(har('spade')&&!f('sno'))return['sno','Snøen foran døra må bort.','Bruk spaden på døra.'];
    if(!f('matte')&&!f('bestefar'))return['matte','Noe er gjemt på gulvet ved døra.','Løft den grønne matta.'];
    if(!f('tre'))return['tre','Juletreet mangler litt pynt.','Pynt treet. Se hvordan hver rad gjentar seg.','Det er hjerte, stjerne og sopp.'];
    if(!f('ved'))return['ved','Noe mykt er gjemt ved peisen.','Let bak veden.'];
    return['bod','Spaden er i skiboden.','Husk at du bare kan dytte eskene, ikke dra dem.','Begynn slik: ned, høyre, ned, venstre.'];
  }
});
}
