// A feliratok helye és szélessége az oldal százalékában.
const thomasAlt=[
  "Thomas herceg ezüstkarddal, a Varázsszőrrel és egy vörös szemű hollóval.",
  "A herceg két kadéttal lovagol a holdfényben. Spancer az üres batyut nézi, Thomas az utolsó falatot eszi.",
  "Lender védőmágiája visszaveri a kavicsot. Thomas előtt apja, Uther képe jelenik meg.",
  "Spancer kiesik a nyeregből, lova elvágtat. Thomas kezet nyújt neki.",
  "Az úton egy arany sas hever. Thomas maga mögé ülteti Spancert.",
  "Thomas felidézi Spancer görbe estéjét a Két Torony hídján. Spancer a herceg selyempárnáival vág vissza.",
  "Thomas a Kolosszuson együtt töltött időre és Ludovra gondol.",
  "Lender szeme vörösen izzik. Hollók zúdulnak a lovasokra.",
  "A hátas elvágtat. Thomas karján zöld méreg kúszik felfelé, de kardot ránt.",
  "Arany fényoszlop tör az égbe. Thomas térdre rogy. Spancer előbújik.",
  "A két kadét gyalog indul tovább, és újra az arany sasba botlik.",
  "Spancer vonásai eltorzulnak. Lender kezében megvillan az ezüst tőr.",
  "A látomás véget ér. Thomas a földön fekszik, Spancer már nem mozdul.",
  "Anyja gyógyító kezére és Ludov mosolyára emlékezik a haldokló herceg."
];
const thomasLettering=[
  [],
  [
    ["box dark",3,10.8,52,"Ezüst Erdő, az Ezüst Rend birodalma.<br>2210, az első nyár."],
    ["box",3,39,43,"Thomas herceg úgy ült a Varázsszőr hátán, mintha trónon ülne."],
    ["box",2,52,29,"Az utolsó falat is elfogyott."],
    ["tr",2,84,45,"Nem mondták még neked, hogy elviselhetetlenül önző vagy, Thomas Lurthea?"],
    ["tr",54,74,41,"Anyád minden éjjel a fülembe súgja."],
    ["",55,85,43,"De vigyázz a nyelvedre! Ha egyszer király leszek, könnyen elveszítheted."]
  ],
  [
    ["tr",3,16,41,"Valóban megtennéd, herceg?"],
    ["tr",52,15,45,"Lender, kétszer buktál meg. Örülj, hogy velünk tarthatsz!"],
    ["fx white",32,41,20,"Patt!",-16],
    ["loud tr",65,52,32,"Hagyd őt!"],
    ["box dark",3,80,46,"Ha sikerrel jár, apja a Holdjává teszi. Ő lesz a birodalom második embere."],
    ["box",54,89,43,"És még évtizedekig bizonyíthat Uthernek."]
  ],
  [
    ["tr",3,13,39,"Mintha körbe-körbe mennénk. Forduljunk vissza!"],
    ["tr",52,20,45,"Ha illúziómágiába sétáltunk volna, észrevettem volna."],
    ["loud tl",10,47,37,"Az meg ott micsoda?!"],
    ["fx white",66,51,29,"Puff!",-12],
    ["br",51,65,32,"Köszönöm, barátom."],
    ["tr loud",2,80,40,"Nem vagyunk barátok!"],
    ["",53,87,44,"Miféle katona az, aki egy lovat sem tud megülni?"]
  ],
  [
    ["box dark",3,2,29,"Egy arany sas."],
    ["box",3,17,50,"Az uralkodók madara. Egy évszázadban egyszer látni."],
    ["bl",39,27,24,"Aranykort ígér."],
    ["tr",65,42,32,"De ez megdöglött."],
    ["tl",4,45,38,"Valaki ezt üzenetnek szánta."],
    ["bl",55,61,36,"Pattanj fel mögém, Spancer!"],
    ["tl",2,84,47,"Az istenekre… Egy Varázsszőr hátán ülök! Ha ezt anyám megtudja…"]
  ],
  [
    ["tr",21,21,56,"Azt is elmeséled neki, hogy már az első nap berúgtál?"],
    ["box dark",65,35,33,"A Két Torony hídján, az első este…"],
    ["",57,55,40,"Majdnem a Nagy Folyóba estél!"],
    ["bl",47,68,31,"Na és? Legalább jól mulattam!"],
    ["tl",45,81,52,"Te meg a fogadó királyi lakosztályában hortyogtál a selyempárnák közt!"]
  ],
  [
    ["tl",2,13,44,"A Valkűrök óta minden fogadóban jár egy szoba a királyi családnak."],
    ["tr",57,20,40,"Talán a köznép soraiból jöttél, Lender?"],
    ["",15,26,23,"Talán."],
    ["box dark",2,36.5,37,"Thomas gondolatban már a Kolosszuson járt."],
    ["box",49,56.5,48,"Ludovot szerette, de a törvény szerint a Volumber családból kellett feleséget választania."],
    ["box dark",54,69,43,"De Lender kopott köpenye nem hagyta nyugodni."],
    ["tl",3,85,42,"Az akadémia drága. Ösztöndíjat már rég nem oszt a hadtest."],
    ["",50,87,46,"Hogyan kerültél be, Lender?"]
  ],
  [
    ["tr",2,17.8,46,"Tudod, Thomas… Az apád mindig is azt gondolta, hogy gyenge vagy."],
    ["tl",53,17,35,"Mire készülsz? Lender!"],
    ["east",2,32.6,35,"Nézzétek a fákat, hercegem."],
    ["fx white",68,46,29,"Kráá!",13],
    ["box dark",4,89,48,"A hollók egyetlen szárnycsapással eltakarták az eget."]
  ],
  [
    ["loud tr",2,18.5,35,"Ezért megöllek!"],
    ["box dark",53,2,43,"A sűrűből még egy utolsó nyerítés hallatszott."],
    ["box",2,48,35,"Thomas hiába hívta a villámokat."],
    ["box dark",66,55,31,"A méreg már a karján kúszott felfelé."],
    ["loud bl",58,71,38,"Spancer! Felelj!"],
    ["box dark",4,91,42,"Csak Lender nevetett."]
  ],
  [
    ["box dark",3,2,38,"Szent Meredy bajnokának ősi ereje utat talált Thomas lelkébe."],
    ["box",54,58,43,"A hollók szétszéledtek. Lendernek nyoma veszett."],
    ["box dark",2,90,35,"A méreg eltűnt."],
    ["tr",58,84,38,"Mi… mi volt ez?"]
  ],
  [
    ["tl",4,20,45,"Te… te ragyogtál, Thomas. Úgy festettél, mint egy isten."],
    ["tr",58,24,40,"Indulnunk kell. Gyalog is, de továbbmegyünk."],
    ["tr",2,48,41,"Egy Blackwood lehet. Ki más tud parancsolni a hollóknak?"],
    ["tl",56,52.5,42,"Mit keresne egy Blackwood Valesterán?"],
    ["box dark",28,65,41,"Thomas megdermedt."],
    ["tr",48,88,44,"Ugyanaz a sas… Ez nem lehet igaz!"]
  ],
  [
    ["tl",3,16.3,46,"Lender azt mondta, körbe-körbe járunk."],
    ["",51,19,45,"Vajon mióta vagyunk az illúziójában?"],
    ["tr",3,52.2,35,"Mi a baj, királyom?"],
    ["tl",54,52.2,42,"Én… én nem vagyok király!"],
    ["fx white",3,61.3,44,"Nem is leszel!",-5],
    ["box dark",53,90,44,"Ezüst villant a csuklya alatt."]
  ],
  [
    ["box dark",66,2,32,"A fehér fény kihunyt. Visszatért a fájdalom."],
    ["box",47,32,49,"Még mindig ott feküdt a sárban, ahol a hollók lecsaptak rájuk."],
    ["box dark",3,45,33,"Spancer már halott volt."],
    ["box dark",37,58,60,"Thomas végre megértette. Az illúzió csak azért kellett, hogy ne harcoljon a halál ellen."],
    ["box",57,86,40,"Furcsa megkönnyebbülés fogta el. Többé nem kell megfelelnie Uthernek."]
  ],
  [
    ["box dark",3,23,42,"Aztán eszébe jutott az anyja gyógyító keze."],
    ["box",58,55,39,"És a lány, akit az akadémián hagyott."],
    ["box dark",59,69,38,"Mielőtt minden elsötétült, az ajka még egy utolsó szót formált."],
    ["tl",64,87,31,"Ludov."]
  ]
];

