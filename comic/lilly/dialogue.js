// Lilly I. • Alku a Holdért
const lillyAlt = [
  "Lilly a faragott ajtószárnyak között visszanéz. A király pecsétes levelét szorítja magához, könnyes arcán halvány mosoly.",
  "A Büszkeségek Völgyében vízesések fölé magasodik a palota. Lilly megtorpan, és selyemkendőt szorít az orrára.",
  "Mangus herceg belesüpped a párnákba. Az ágya mellett álló fekete hajú udvarhölgy összerezzen, amikor a férfi felé nyúl.",
  "Lilly a saját fiatalságát ismeri fel az udvarhölgyben. Az aranykeretes tükör előtt az állát tapogatja, majd belemar a szoknyájába.",
  "Mangus Lillyre förmed. Az asszony hűvösen felmutatja a király levelét. Gondolatban kalapácsot emel a férfi keze fölé.",
  "Lilly az udvarhölgy előtt megőrzi a látszatot. A fuldokló Mangus felül, Lilly elfordul, a lány összerándul az ütéstől.",
  "Az udvarhölgy kiszalad a napos árkádra. Lilly megemeli a ruhája szegélyét, bezárja az ajtót, majd az ágyhoz lép.",
  "Lilly az ágyra támaszkodva suttogja el a hírt. Mangus elkerekedő szemmel mered rá, aztán felveti a fejét és nevet.",
  "Lilly szánakozva nézi nevető férjét. Egy felnyíló sírt képzel maga elé. Ezután az esküvőjük jut eszébe.",
  "Képzeletbeli bérgyilkos árnyéka és egy smaragd nyaklánc. A fiatal Lilly az öreg herceg fülébe súg, a férfi a borát nézi.",
  "Mangus bort iszik a vöröslámpás negyedben, az ágy üres. Három pár kis aranycipő sorakozik a tükör előtt. Lilly kezében levél.",
  "Mangus nagy nehezen feltápászkodik az ágyról és Lilly elé biceg. Az asszony egy fejjel magasabb nála.",
  "Mangus Lilly nyakláncához ér, és gúnyosan felnéz rá. A hercegnő levegőt sem mer venni.",
  "Lilly ajka megremeg, ökölbe szorítja a kezét. Egy könnycsepp fut végig az arcán, mielőtt újra megszólal.",
  "Heralda bordóban a rózsák közt, Olivia kéken a vízesések előtt, Danzoo herceg a naplementében. A portrék Lilly szavait kísérik.",
  "Lilly közel hajol, és feltételt szab. A tervezett frigyet két gyűrű jelzi a sakktáblán. Mangus elengedi Lillyt.",
  "Mangus hátrál, gúnyosan Lillyre mutat, aztán visszaereszkedik az ágy szélére.",
  "Mangus beleegyezik az alkuba. Lilly szeme elkerekedik. A herceg közli, hogy másnap reggel indulnak, majd figyelmezteti feleségét.",
  "Mangus az ágy szélén ülve a köntösébe markol, és befejezi a fenyegetést. Lilly elmosolyodik, majd kisiet a napfényes árkádsorra."
];

const lillyLettering = [
  [],
  [ // 1. oldal
    ["box",2,1.4,44,"A forradalom utáni 2210. esztendő, a második nyár."],
    ["box",2,15.7,36,"Limpia birodalma, a Büszkeségek Völgye."],
    ["box dark",58,52.8,40,"A küszöbön arcul csapott a meleg, állott levegő. Mintha romlott húst tartottak volna odabent."],
    ["box dark",62,69,36,"A genny és a savanyú izzadság szaga szinte a bőrömre tapadt."],
    ["box dark",72,85,26,"Összerándult a gyomrom. Nyelni sem tudtam."]
  ],
  [ // 2. oldal
    ["box dark",2,35.8,39,"Mangus Lurthea herceg, a férjem. Szinte belerohadt abba a hatalmas ágyba."],
    ["box dark",56,39,42,"A fehér paplanon sárga foltokban ütközött ki a verejtéke."],
    ["box dark",2,51.3,42.8,"Mellette egy fiatal udvarhölgy állt. A bőre fehéren világított a félhomályban."],
    ["box dark",2,83,42,"Mangus végighúzta a májfoltos, rücskös ujjait a lány combján. Az undortól libabőrös lett."],
    ["box dark",49,87.5,49,"A vállát a füléig húzta. Némán, tágra nyílt szemmel meredt maga elé, mint a vágóhídra szánt állat."]
  ],
  [ // 3. oldal
    ["box dark",2,25.6,45,"Undorral néztem végig rajta. Az ébenfekete haj, a feszes bőr, a telt keblek… Ilyen voltam én is."],
    ["box dark",52,28,46,"Az én hajam már fakult, őszült. Negyvenéves voltam. Akkor száznak éreztem magam."],
    ["box dark",54,41,43,"Három szülés és annyi küzdelem után már gyűlöltem tükörbe nézni."],
    ["box dark",52,62,46,"Hiába volt arany a kerete. Csak azt láttam, hol ereszkedett meg a bőröm, hogyan mosódott el az állam vonala."],
    ["box dark",2,86,42,"A tokám, a narancsbőr a combomon… Mindenütt ott voltak az idő ujjnyomai."]
  ],
  [ // 4. oldal
    ["east",3,2,26,"Mit akarsz?"],
    ["",2,14,24,"Elfoglalt vagyok."],
    ["west",56,35,42,"Nem kívántalak zavarni, férjem."],
    ["long",57,50,41,"Viszont fontos üzenet érkezett a királytól."],
    ["box dark",66,63,32,"Jéghideg volt a hangom, pedig a hányinger a torkomban lüktetett."],
    ["box dark",2,78.4,39,"Már láttam is a kalapácsot. Hallottam, ahogy reccsen a csont."],
    ["box dark",2,89.5,50,"Legszívesebben darabokra zúztam volna azt a remegő, húsos kezet."]
  ],
  [ // 5. oldal
    ["box dark",49,1.5,49,"A lány előtt mégis eljátszottam a tökéletes feleséget. Magam sem tudtam, miért."],
    ["box dark",49,12,49,"Talán így akartam magamhoz láncolni. Pedig az egész udvar tudta, milyen férj Mangus."],
    ["east",5,26,30,"Az a kis pöcs!"],
    ["box dark",2,34,32,"Mély, rekedt hörgését váladék fojtotta el. Levegőért kapkodva tornázta fel magát."],
    ["long",1.8,50,27,"Ha akar valamit, jöjjön ide, és mondja a szemembe!"],
    ["box dark",1.5,89.8,38,"Rázkódott rajta a háj. Majdnem a selyemruhámra hánytam."],
    ["fx",75,78,23,"Csatt!",-9],
    ["box dark",58,89.4,40,"Dühében akkorát csapott a lány fenekére, hogy az futva menekült."]
  ],
  [ // 6. oldal
    ["box dark",2,22.9,46,"Őt néztem, s már a halálát terveztem. Azt a lányt láttam benne, akit Mangus annak idején elvett."],
    ["box dark",53,23.8,45,"Akkor még elég volt a szépségem, hogy elérjem, amit akarok. Most már nem bízhattam benne."],
    ["fx",75,46,22,"Katt!",-2],
    ["box dark",2,57,38,"Egyvalamim maradt. A rangom."],
    ["box dark",2,68,35,"Én voltam a Büszkeségek Völgyének úrnője. Ezt senki sem vehette el tőlem."],
    ["box dark",64,87,34,"Ketten maradtunk. Véget ért a színjáték."]
  ],
  [ // 7. oldal
    ["west",65,3,33,"Szedd össze magad, öregember!"],
    ["",58,19,40,"A dédunokaöcséd, Uther hívat."],
    ["long",56,31,42,"Ki akar nevezni a Birodalom Holdjának."],
    ["box dark",57,42,41,"Üvölteni akartam. Mégis csak suttogtam."],
    ["box dark",2,66.8,40,"Elhallgatott. Egy pillanatig még haragosan meredt rám."],
    ["fx white",3,78,43,"Ha ha ha!",-9]
  ],
  [ // 8. oldal
    ["box dark",2,21,45,"Szánakozva néztem, ahogy rázkódik. Vártam, hátha végre kileheli a lelkét."],
    ["box dark",51,21.5,47,"Kilencvenöt éves volt. Azt mondogatta, nála nincs erősebb férfi a világon."],
    ["box dark",2,35,34,"Csak az apja végezhetne vele, ha kikelne a sírjából."],
    ["box dark",57,48,41,"Talán tényleg fel kéne keresnem egy nekromantát, hogy végre a föld alá kerülj."],
    ["box dark",3,89,44,"Tizennyolc év kínszenvedés e falak között."],
    ["box dark",53,89,44,"Egyetlen nap sem telt el úgy, hogy ne terveztem volna meg a halálát."]
  ],
  [ // 9. oldal
    ["box dark",2,28,48,"Melyik bérgyilkos végezné el helyettem a piszkos munkát? De Mangus bosszújától jobban féltem, mint amennyire gyűlöltem."],
    ["box dark",55,31.8,43,"Még jobban rettegtem attól, hogy ha meghal, mindenem odavész. Ő volt a hatalom ára."],
    ["box dark",2,44.7,51,"A házasságunk elején öregen is erős, kőkemény zsarnok volt."],
    ["box dark",2,84,47,"Pletykákat súgtam a fülébe Uther hűtlenségéről, szentségtelen terveiről. Azt reméltem, fellázad a király ellen."],
    ["box dark",52,80,46,"A politika hidegen hagyta."],
    ["box dark",52,87,46,"Azért emelt ki a szajhasorból, mert a kegyeiért cserébe minden perverz kívánságát teljesítettem."]
  ],
  [ // 10. oldal
    ["box dark",2,25,50,"Aztán a bor és a vöröslámpás negyedek fontosabbak lettek neki a hitvesi ágynál."],
    ["box dark",57,23,41,"Ő leépült. Én minden szüléssel veszítettem a régi alakomból, a bájaimból."],
    ["box dark",2,38.8,45,"Megkönnyebbültem, amikor végleg elfordult tőlem. Mégis mart a düh."],
    ["box dark",2,49.5,42,"Már csak az örökösök anyját tűrték meg bennem. Semmi többet."],
    ["box dark",58,64,39,"A pompa és a rang sokáig elég volt ahhoz, hogy hallgassak."],
    ["box dark",67,83,30,"Egészen addig, míg kezembe nem került az a levél."]
  ],
  [ // 11. oldal
    ["box dark",2,31,45,"Mangus feltápászkodott az ágyról."],
    ["box dark",67,32.2,31,"Lassan elém bicegett."],
    ["box dark",48,41.7,49,"Egy fejjel alacsonyabb volt nálam. Máskor talán elmosolyodtam volna ezen."],
    ["box dark",2,80,43,"A király jobbkeze lehetett volna. Az egész birodalomban a második ember."],
    ["box dark",54,83,43,"Most meg attól féltem, hogy ez a vén bolond elkótyavetyéli az egészet."]
  ],
  [ // 12. oldal
    ["tl long",46,32.2,52,"Egy Szarvkőről jött farmerlány, aki a farkakon kapaszkodik egyre feljebb…"],
    ["box dark",2,25,27,"Selymesen suttogott. Amikor a keze a mellemre tévedt, megfeszültem."],
    ["box dark",2,63.5,46,"Mosdatlan test, olcsó szesz. Pár ujjnyira volt tőlem. Az arcomon éreztem a forró leheletét."],
    ["box dark",2,75,42,"Az odvas fogai közül dőlt a halálszag, mintha belülről rothadna."],
    ["east long",2,86.2,54,"Biztosan benedvesedett a puncid a hír hallatán, mi?"]
  ],
  [ // 13. oldal
    ["box dark",2,13,47,"Visszatartottam a lélegzetem, míg égni nem kezdett a tüdőm."],
    ["box dark",62,25.9,36,"Megremegett az ajkam. Hallottam, ahogy a fogamat csikorgatom."],
    ["box dark",61,38,37,"Egyetlen könnycsepp. A szemem ki sem vörösödött, a tekintetem sem lágyult meg."],
    ["box dark",59,52,39,"Minden erőm kellett hozzá, hogy ott helyben a halálba ne taszítsam."],
    ["box dark",61,65,37,"Nagy nehezen újra ártatlan arcot vágtam."],
    ["west",59,80,39,"Én csak a lányokra gondolok."]
  ],
  [ // 14. oldal
    ["long",3,4,43,"Heralda már tizennyolc éves, de szegény egy otromba teremtés."],
    ["long",4,19,41,"Csak remélhetjük, hogy valaha lesz belőle valami."],
    ["",56,42.5,35,"Olivia viszont…"],
    ["long",51,52,46,"Ő gyönyörűbb bárkinél, akit életemben láttam."],
    ["",3,73.6,43,"Épp most töltötte a tizenötöt,"],
    ["long",6,85,45,"pont annyi idős, mint Danzoo Lurthea, a herceg."]
  ],
  [ // 15. oldal
    ["box dark",2,20,33,"Közelebb hajoltam. A hangom jéghideg volt."],
    ["bl",40,21,49,"Fogadd el a rangot azzal a feltétellel,"],
    ["long",41,62,52,"hogy a fiukat a mi lányunkhoz adják."]
  ],
  [ // 16. oldal
    ["east long",3,2,47,"Azt hiszed, nem látok át rajtad, te kígyó?"],
    ["box dark",2,21.5,53,"Gúnyosan horkantott. Sárgás nyálcsepp ült a szája szélén."],
    ["fx",3,33,26,"Nyikk!",-8],
    ["long",33.5,33,30.5,"Nem a lányokért aggódsz te,"],
    ["long",35,45.5,36,"hanem a saját nyakadról félted az aranyat."],
    ["box dark",14,63,33,"Elhallgatott. Lassan visszaült az ágy szélére."],
    ["box dark",3,84,34,"Az ágy nagyot sóhajtott alatta."]
  ],
  [ // 17. oldal
    ["east",8,8,36,"Rendben van."],
    ["box dark",2,40,39,"Azt hittem, rosszul hallok."],
    ["east long",3,49,44,"Épp elég volt, hogy a jeges fartúró népnek a lányait házasítják be hozzánk…"],
    ["",3,61,45,"Holnap reggel indulunk a családomhoz."],
    ["long",49,75,47,"De tudd meg, asszony, ha bemocskolod a Lurthea-ház nevét…"],
    ["long",50,87.6,48,"…én magam adom el a lányaidat a déli rabszolgapiacon…"]
  ],
  [ // 18. oldal
    ["east long",4,8,45,"…téged pedig visszaküldelek a sárba, ahonnan kikapartalak."],
    ["box dark",2,57.5,41,"Szánakozva néztem rá. És elmosolyodtam."],
    ["box dark",47,82,49,"Megkönnyebbülten fordultam sarkon. Siettem ki a fojtogató bűzből."],
    ["box dark",52,91,44,"Végre ugyanazt akartuk mind a ketten."]
  ]
];
