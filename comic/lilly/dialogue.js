// A buborékok helye és szélessége az oldal százalékában.
const lillyAlt = [
  "Lilly arany sakkvezért tart a kezében. Mögötte a hegyek fölött holdsarló ragyog, Mangus arca árnyékba vész.",
  "A völgy palotájában Lilly selyemkendőt szorít az arcához. Mangus ágya mellett egy fekete hajú udvarhölgy áll.",
  "Lilly a saját fiatalkori arcát látja a rémült lányban. Megmutatja férjének a király levelét.",
  "Az udvarhölgy kifut a szobából. Lilly bezárja mögötte az ajtót.",
  "Lilly közli a király ajánlatát. Mangus előbb elnémul, aztán felnevet.",
  "A menyegző, egy elutasított suttogás és egy serleg bor emléke után Lilly a tükörbe néz.",
  "Mangus feláll, és közel lép a nála magasabb Lillyhez. A nő ökölbe szorítja a kezét, egy könnycsepp fut végig az arcán.",
  "Lilly a lányairól beszél. Heralda vörös rózsák között, Olivia kék virágok előtt látszik.",
  "Olivia és Danzoo portréja egymás mellett. Lilly feltételt szab, két karikagyűrű csillan a sakktáblán.",
  "Mangus Lilly ékszerére mutat, majd visszaül az ágyra. A válaszától Lilly szeme elkerekedik.",
  "Mangus megfenyegeti a feleségét. Lilly elmosolyodik, majd kilép a napsütötte árkádok alá."
];

const lillyLettering = [
  [],
  [ // 1. oldal
    ["box",3,2,43,"2210, a második nyár. Limpia, a Büszkeségek Völgye."],
    ["box dark",3,28,40,"Már a küszöbön megcsapott a szag. Genny és savanyú verejték."],
    ["box",52,78,45,"Mangus Lurthea herceg. A férjem."],
    ["box dark",3,88,49,"Az ágya mellett egy lány állt. A vállát a füléig húzta."]
  ],
  [ // 2. oldal
    ["box dark",3,23,42,"Összerezzent. Ismertem ezt a tekintetet."],
    ["box dark",54,21,44,"Negyvenéves voltam. Mintha a saját múltam nézett volna vissza rám."],
    ["east",4,42,38,"Mit akarsz, Lilly? Elfoglalt vagyok."],
    ["",55,73,42,"Nem akartalak zavarni, férjem."],
    ["",47,87,51,"Fontos üzenet érkezett a királytól."]
  ],
  [ // 3. oldal
    ["east",3,5,45,"Az a kis pöcs! Ha akar valamit, jöjjön ide, és mondja a szemembe!"],
    ["box",3,51,43,"Mangus ráütött. A lány már menekült is."],
    ["box dark",52,56,46,"Magamra emlékeztetett. Már azt terveztem, hogyan végezzek vele."],
    ["fx",5,83,34,"Katt!",-8],
    ["box dark",53,87,44,"A tökéletes házasságot elég az udvar előtt eljátszani."]
  ],
  [ // 4. oldal
    ["",54,3,44,"Szedd össze magad, öregember! A dédunokaöcséd hívat."],
    ["",48,19,49,"Uther ki akar nevezni a Birodalom Holdjának."],
    ["box dark",3,34,41,"Egy pillanatra elnémult."],
    ["fx white",55,80,40,"Ha ha ha!",-7],
    ["box dark",3,73,46,"Kilencvenöt éves. Azt mondja, csak az apja végezhet vele, ha kikel a sírból."],
    ["box dark",4,90,54,"Talán fel kéne keresnem egy nekromantát."]
  ],
  [ // 5. oldal
    ["box dark",3,16,44,"Tizennyolc év. Mindennap kitaláltam, hogyan öljem meg."],
    ["box dark",52,18,45,"De ha meghal, mi marad a rangomból?"],
    ["box dark",3,52,53,"Eleinte Uther ellen uszítottam. Hiába."],
    ["box",63,45,34,"Őt csak a bor meg a bordélyok érdekelték."],
    ["box dark",3,79,47,"Három szülés után már csak az örökösök anyja voltam."],
    ["box dark",55,89,42,"Aztán megérkezett az a levél."]
  ],
  [ // 6. oldal
    ["box dark",3,16,43,"A király jobbkeze. A birodalom második embere lehetne."],
    ["box dark",54,19,43,"És ez az öreg bolond még elszalasztja az alkalmat."],
    ["",2,51.7,50,"Ej, te szarvkői parasztlány…"],
    ["",57,51.7,41,"Hány ágyon át vezet még az út felfelé?"],
    ["box dark",3,67,39,"Egy fejjel alacsonyabb volt nálam. Visszatartottam a lélegzetem."],
    ["box dark",3,85,42,"Egyetlen lökés. Talán fel sem kelne többé."]
  ],
  [ // 7. oldal
    ["tl",3,23,44,"Én csak a lányokra gondolok."],
    ["",3,39,39,"Heralda már tizennyolc. Szegény olyan otromba…"],
    ["",4,54,47,"Csak remélhetjük, hogy lesz belőle valami."],
    ["",54,70,43,"De Olivia…"],
    ["",49,85,48,"Nála szebbet még életemben nem láttam."]
  ],
  [ // 8. oldal
    ["",3,23,45,"Olivia épp most lett tizenöt."],
    ["",54,23,44,"Éppen annyi, mint Danzoo herceg."],
    ["tr",3,54,45,"Fogadd el a rangot, Mangus. Egy feltétellel."],
    ["loud",24,75,52,"Adják a fiukat a mi lányunkhoz!"]
  ],
  [ // 9. oldal
    ["tl",3,23,45,"Azt hiszed, nem látok át rajtad, te kígyó?"],
    ["",51,23,47,"A nyakadban lógó aranyat félted, nem a lányaidat."],
    ["fx",4,47,37,"Nyikk!",-9],
    ["tl loud",5,83,43,"Rendben van."],
    ["box dark",56,79,41,"Azt hittem, rosszul hallok."],
    ["",31,91,66,"Holnap reggel indulunk a családomhoz."]
  ],
  [ // 10. oldal
    ["",2,2,31,"De ha szégyent hozol a házunkra…"],
    ["",52,17.8,46,"…a lányaidat én magam adom el a déli rabszolgapiacon."],
    ["",3,52,44,"Téged pedig visszaküldelek a sárba, ahonnan kikapartalak."],
    ["box dark",54,54,43,"Mégis elmosolyodtam."],
    ["box dark",3,68,35,"Tizennyolc év után először…"],
    ["box dark",57,88,41,"…végre ugyanazt akartuk."]
  ]
];
