// Rom: Vinterhytta.
// Løsning: ute er det kaldt, så hun trenger lue, skjerf og votter, og en spade til snøen.
// Lue: matte → skrape → vinduet → stjernene blir 4-7-2 → skrinet. Votter: iskasse → isklump → peisen.
// Skjerf: kjøkkenskap → kopp → kakao → bestefar → garn → strikketøyet, fortsett mønsteret. Spade: skiboden, skyvespill.
{
const TALL=[[[52,100],[52,8],[8,66],[72,66]],[[8,10],[70,10],[50,55],[34,100]],[[10,30],[38,8],[66,30],[42,64],[8,100],[72,100]]];
const stjernene=()=>f('stjerner')?(ark(`<h1>Stjernehimmel</h1><svg class="tavle bred" viewBox="0 0 600 300"><rect width="600" height="300" rx="16" fill="#26305E" stroke="#2B2B44" stroke-width="4"/>${TALL.map((q,i)=>`<path d="M${q.map(([x,y])=>[x*1.9+45+i*188,y*2.15+38]).join('L')}" fill="none" stroke="#FFE27A" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}</svg>`),si('Stjernene ser ut som tre tall!')):stjernetegn({intro:'Trykk på stjernene i rekkefølge: en, to, tre.',tegn:TALL,feil:'Feil stjerne. Finn det neste tallet.',neste:'Fint! Nå kommer det flere stjerner.',ok(){sett('stjerner');si('Stjernene ble til tre tall! Husk dem.')}});
const MONSTER=[0,1,1,2,0,1,1,2,0];
const strikke=()=>fargelas({navn:'Strikketøy',intro:'Skjerfet er nesten ferdig. Hvilke farger kommer nå?',over:`<div class="striper">${MONSTER.map(n=>`<i style="background:${FARGER[n][1]}"></i>`).join('')}<i>?</i><i>?</i><i>?</i><i>?</i></div>`,riktig:[1,1,2,0],feil:'Ikke helt. Se hvordan stripene gjentar seg.',ok(){sett('strikk');Lyd('seier');finn('skjerf','Klikk, klakk! Skjerfet er ferdig. Så varmt og mykt!')}});
const klaer=()=>['lue','skjerf','votter'].every(har);
const doren=()=>{if(!f('sno'))return si('Snøen sperrer døra. Jeg trenger noe å måke med.');if(!klaer())return si('Brr! Det er for kaldt. Jeg trenger lue, skjerf og votter.');['lue','skjerf','votter'].forEach(mist);vunnet()};
ROMLISTE.push({
  id:'romningsrom-vinter',sett:'vinter',navn:'Vinterhytta',katt:'Tarzan',premie:'kjelke',ferdig:'Du kom deg ut i snøen, varm og god.',
  intro:'Hytta er snødd inne! Finn varme klær og en spade, og kom deg ut i snøen.',velkommen:'Ute er det snø og kaldt. Finn lue, skjerf, votter og en spade!',
  start:()=>({x:190,y:300,v:1.6,sekk:[],valgt:null,f:{},siffer:[0,0,0],farge:[-1,-1,-1,-1],skyv:[[0,2],[2,0],[2,4],[1,4],[4,3],[5,1],[3,5]]}),
  vegg:[[40,62],[640,62],[640,32],[1060,32],[1060,538],[740,538],[740,508],[40,508]],
  ting:{skrape:{navn:'Skrapa',en:'en isskrape'},lue:{navn:'Lua',en:'en varm lue'},isklump:{navn:'Isklumpen',en:'en isklump'},votter:{navn:'Vottene',en:'varme votter'},kopp:{navn:'Koppen',en:'en kopp'},kakaokopp:{navn:'Kakaoen',en:'varm kakao'},ullgarn:{navn:'Garnet',en:'blått garn'},skjerf:{navn:'Skjerfet',en:'et varmt skjerf'},spade:{navn:'Spaden',en:'en spade'},kongle:{navn:'Kongla',en:'en kongle'}},
  objekter:[
    {navn:'Saueskinn',x:560,y:300,r:52,flat:1,foran:-38,bilde:()=>'teppe',verb:()=>'Kjenn',se:()=>si('Mykt og varmt. Her kunne jeg sovet.')},
    {navn:'Dør',x:44,y:285,w:16,h:100,foran:14,flat:1,dx:-4,naar:()=>!f('dor'),bilde:()=>f('sno')?'dor':'dorSno',verb:()=>'Åpne',feil:'Det hjelper ikke mot snøen.',se:()=>doren(),
      bruk:{spade(){sett('sno');mist('spade');Lyd('plask');if(klaer())return doren();si('Snøen er borte! Men det er for kaldt ute uten varme klær.')},lue:()=>doren(),skjerf:()=>doren(),votter:()=>doren()}},
    {x:44,y:285,r:1,flat:1,dx:-4,bilde:()=>'apning',naar:()=>f('dor')},
    {navn:'Matte',x:136,y:285,w:54,h:36,flat:1,foran:-14,bilde:()=>f('matte')?'matteBrettet':'matte',verb:()=>f('matte')?'Se':'Løft',se(){if(f('matte'))return si('Bare litt smeltet snø under matta.');sett('matte');finn('skrape','Under matta lå det en isskrape!')}},
    {navn:'Peis',x:200,y:88,w:114,h:48,bilde:()=>'peis',verb:()=>'Varm deg',feil:'Det skal ikke i peisen!',se:()=>si('Knitre, knitre. Så godt og varmt.'),bruk:{isklump(){sett('is');mist('isklump');Lyd('plask');finn('votter','Drypp, drypp! Isen smeltet. Inni lå det to votter!')}}},
    {navn:'Ved',x:306,y:88,w:62,h:36,bilde:()=>'ved',verb:()=>'Se',se:()=>si('Mye ved. Peisen brenner fint allerede.')},
    {navn:'Elg',x:390,y:86,w:52,h:38,bilde:()=>'elg',verb:()=>'Hils',se:()=>si('En elg av tre. Den heter Torleif.')},
    {navn:'Vindu',x:490,y:76,w:80,h:26,bilde:()=>f('vindu')?'vinduRent':'vindu',verb:()=>'Se ut',feil:'Isen på ruta sitter fast.',se(){f('vindu')?stjernene():si('Ruta er full av is. Jeg ser ingenting.')},bruk:{skrape(){sett('vindu');mist('skrape');Lyd('bit');stjernene()}}},
    {navn:'Kjøkkenskap',x:590,y:86,w:66,h:38,bilde:()=>f('skap')?'kjokkenskapApent':'kjokkenskap',verb:()=>f('skap')?'Se':'Åpne',se(){if(f('skap'))return si('Tallerkener og en boks med havregryn.');sett('skap');finn('kopp','En kopp! Den er tom. Hva kan den fylles med?')}},
    {navn:'Kakao',x:704,y:60,w:56,h:48,bilde:()=>'kakao',verb:()=>'Lukt',feil:'Ikke putt det i kakaoen!',se:()=>si('Mmm, varm kakao! Jeg trenger noe å helle den i.'),bruk:{kopp(){mist('kopp');Lyd('plask');finn('kakaokopp','En kopp varm kakao. Hvem i hytta fryser?')}}},
    {navn:'Iskasse',x:786,y:58,w:50,h:42,bilde:()=>f('kasse')?'iskasseTom':'iskasse',verb:()=>f('kasse')?'Se':'Ta',se(){if(f('kasse'))return si('Bare noen dråper igjen.');sett('kasse');finn('isklump','En stor isklump. Det er noe grønt inni den!')}},
    {navn:'Bord',x:882,y:66,w:82,h:52,bilde:()=>'bord',verb:()=>'Smak',se:()=>si('Egg og boller. Smulene er til musa.')},
    {x:882,y:114,r:14,bilde:()=>'stol'},
    {navn:'Ski',x:984,y:90,w:30,h:104,bilde:()=>'ski',verb:()=>'Se',se:()=>si('Fine ski. Men først må vi komme ut.')},
    {navn:'Skrin',x:1030,y:172,w:48,h:36,bilde:()=>f('skrin')?'skrinApent':'skrin',verb:()=>f('skrin')?'Se':'Åpne',feil:'Skrinet har ikke nøkkelhull. Det vil ha tre tall.',se(){if(f('skrin'))return si('Skrinet er tomt. Det lukter ull.');sifferlas({navn:'Skrin',intro:'Skrinet har stjerner på lokket og vil ha tre tall.',kode:[4,7,2],feil:()=>f('stjerner')?'Ikke riktig. Se på stjernehimmelen en gang til.':'Ikke riktig. Hvor kan man se stjerner?',ok(){sett('skrin');Lyd('apne');finn('lue','Skrinet gikk opp! Der lå det en varm lue.')}})}},
    {navn:'Sofa',x:1030,y:290,w:48,h:124,v:90,bilde:()=>'sofa',verb:()=>'Let',se:()=>si('Mellom putene lå det bare popkorn fra i fjor.')},
    {navn:'Strikketøy',x:1022,y:404,w:58,h:38,bilde:()=>f('strikk')?'strikkTom':'strikk',verb:()=>f('garn')&&!f('strikk')?'Strikk':'Se',feil:'Det kan man ikke strikke med.',se(){if(f('strikk'))return si('Bare strikkepinnene er igjen.');if(f('garn'))return strikke();si('Et skjerf som ikke er ferdig. Det er tomt for garn.')},bruk:{ullgarn(){sett('garn');mist('ullgarn');Lyd('bit');strikke()}}},
    {navn:'Juletre',x:1014,y:490,r:26,bilde:()=>'juletre',verb:()=>'Se',se:()=>si('Treet står her hele vinteren. Stjerna på toppen skinner.')},
    {navn:'Skibod',x:850,y:514,w:78,h:42,bilde:()=>f('bod')?'bodApen':'bod',verb:()=>f('bod')?'Se':'Åpne',feil:'Døra på boden er ikke låst, bare full.',se(){if(f('bod'))return si('Nå er det orden i boden.');skyvespill({intro:'Boden er full! Skyv tingene unna, så den røde kjelken kommer ut.',ok(){sett('bod');finn('spade','Kjelken er ute! Bak den sto det en spade.')}})}},
    {navn:'Bestefar',x:850,y:330,w:54,h:50,bilde:()=>f('bestefar')?'bestefarVaken':'bestefar',verb:()=>'Snakk',feil:'Hm, nei takk. Har du noe varmt å drikke?',se:()=>si(f('bestefar')?'Takk for kakaoen! Den smakte nydelig.':'Bestefar fryser litt. Han vil ha noe varmt å drikke.'),bruk:{kakaokopp(){sett('bestefar');mist('kakaokopp');Lyd('funn');finn('ullgarn','Ah, så godt! Bestefar ga deg blått garn til skjerfet.')}}},
    {navn:'Kjelke',x:430,y:462,w:34,h:70,bilde:()=>'kjelke',verb:()=>'Prøv',se:()=>si('Hui! Den går ikke så fort inne.')},
    {navn:'Brettspill',x:550,y:482,w:42,h:42,bilde:()=>'spill',verb:()=>'Spill',se:()=>si('Du slo en sekser! Synd at ingen andre spiller.')},
    {navn:'Tarzan',x:400,y:200,r:20,puster:1,bilde:()=>'tarzan',verb:()=>'Klapp',se(){Lyd('purr');si('Tarzan har funnet den varmeste flekken på gulvet.')}},
    {navn:'Kongle',x:690,y:420,r:10,flat:1,naar:()=>!f('kongle'),bilde:()=>'kongle',verb:()=>'Ta',se(){sett('kongle');finn('kongle','En kongle. Med fire pinner blir den en ku!')}}
  ],
  hint(){
    if(f('sno')&&klaer())return['ut','Du har alt du trenger!','Gå til døra og trykk Åpne.'];
    if(har('skrape'))return['vindu','Hva er dekket av is?','Bruk skrapa på vinduet.'];
    if(har('isklump'))return['is','Hvordan smelter man is?','Bruk isklumpen på peisen.'];
    if(har('kopp'))return['kopp','Koppen er tom. Noe godt putrer.','Bruk koppen på kakaoen.'];
    if(har('kakaokopp'))return['kakao','Hvem fryser litt?','Gi kakaoen til bestefar.'];
    if(har('ullgarn'))return['garn','Noe er ikke ferdig strikket.','Bruk garnet på strikketøyet.'];
    if(f('garn')&&!f('strikk'))return['strikk','Stripene kommer i samme rekkefølge hele tiden.','Etter rød kommer to gule, så blå, så rød.'];
    if(har('spade')&&!f('sno'))return['sno','Snøen foran døra må bort.','Bruk spaden på døra.'];
    if(f('vindu')&&!f('skrin'))return['skrin','Skrinet har stjerner på lokket.','Se på stjernene i vinduet. De blir til tre tall.','Tallene er fire, sju og to.'];
    if(!f('matte')&&!f('vindu'))return['matte','Noe er gjemt på gulvet ved døra.','Løft den grønne matta.'];
    if(!f('kasse'))return['kasse','Noe grønt sitter fast i isen.','Ta isklumpen i kassa øverst.'];
    if(!f('skap'))return['skap','Bestefar vil ha noe varmt å drikke. I hva?','Åpne kjøkkenskapet og finn en kopp.'];
    return['bod','Spaden er bak kjelken i skiboden.','Skyv den oransje klossen helt opp først.','Skyv så den blå til høyre, den lange brune ned og den lilla opp.'];
  }
});
}
