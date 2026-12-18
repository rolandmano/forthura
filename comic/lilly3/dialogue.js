// A buborékok helye és szélessége az oldal százalékában.
const lilly3Alt = [
  "Lilly levendulás kendőt szorongat. Mögötte a gyászruhás Ginerva és Szent Meredy szárnyas szobra.",
  "Meredy márványszobra fölé magasodik az ötszirmú virág közepén álló Lillynek. A talapzaton ezernyi gyertya ég.",
  "Akron termést tart a kezében. Alatta Aqrobius, Ziász, Pholine és Tailez szobra áll a színes üvegablakok előtt.",
  "Lilly a ravatal mellett áll. Mangus szemhéját két pitypang takarja. Lilly az orrához emeli a csipkés kendőt.",
  "Lilly hátrafordul. A félhomályból pitypangokkal hímzett fehér főkötős Anya lép elő.",
  "Egy toll hamuvá ég. Meredy könnyei esőként hullanak a kiszáradt földre. A repedések között hajtás bújik elő.",
  "Az Anya hűvös keze Lilly kezére zárul. A papnő szeme felragyog. Mögötte Heralda, Olivia és Mimi képe dereng.",
  "Fehér ruhás papnők újszülöttet tartanak a szent víz fölött. A medence vize vörösre vált. Egy Anya eltakarja az arcát.",
  "Lilly elhúzza a kezét. Az Anya elsétál az oszlopok közé. Lilly a férje füléhez hajol.",
  "Lilly felkapja a fejét. Ginerva talpig feketében, egyedül lép be a templomba. Lilly mélyen meghajol.",
  "Lilly meghajlás után a szívére teszi a kezét. Ginerva két ujja közé fogja Lilly zöld selyemruhájának ujját.",
  "Ginerva felidézi a palota alatti kamrát. Uther és a doktor egy letakart test mellett állnak. Felvillan Thomas nevető arca. Ginerva lehajtja a fejét.",
  "Ginerva a ravatalra pillant. Lilly bizonytalanul felé nyújtja a kezét, majd kendőjébe rejti a megkönnyebbülését.",
  "A fiatal Lilly előtt virágtenger zárja el Sebastian ravatalát. Otis király nyíltan sír. Évekkel később Lilly is elmorzsol egy könnyet.",
  "Lilly elmosolyodik. Emlékeiben Sebastian egy lovag szemébe néz az almafa alatt. A fiatal Lilly egyedül ül a holdfényes hálóban.",
  "A szarvkői koronát arany kosszarvak díszítik. Colt Serman hidegen méri végig a fiatal Lillyt, majd hátat fordít neki.",
  "Ginerva félbeszakítja Lillyt, aki a szeméhez emeli a kendőjét. A királyné hitetlenkedve felvonja a szemöldökét.",
  "Lilly a lányáról beszél. Olivia kék ruhában a kertben, Danzoo fekete gyászruhában a palotában. Lilly egyenesen a királyné szemébe néz.",
  "Ginerva hátrahőköl. Lilly hűvösen válaszol. A királyné felháborodva vág vissza. Lilly ökölbe szorítja a kendőt.",
  "Lilly felidézi szüleit. Lehunyja a szemét, majd válaszol. Ginerva fekete uszálya megperdül a gyertyalángok között.",
  "Ginerva kilép a fénybe. Becsukódik a tölgyfa ajtó. Lilly az üres templomnak suttog, a viasz tovább csorog Mangus ravatalán."
];

const lilly3Lettering = [
  [],
  [ // 1. oldal
    ["box",3,2,35,"Limpia, 2210 második nyara."],
    ["box dark",63,36,34,"Meredy szemében két drágakő ragyogott."],
    ["box dark",3,52,43,"A lábánál ezer gyertya. Mindegyiken az ő pecsétje."],
    ["box dark",3,85,42,"A márványba vésett virág öt szirma az Arkánumokhoz vezetett."]
  ],
  [ // 2. oldal
    ["box dark",3,22,44,"Akronhoz bő termésért fohászkodnak."],
    ["box dark",2,55,45,"Aqrobiushoz, a vizek urához, jóságért."],
    ["box dark",53,55,45,"Ziász lángjától tiszta, őszinte szívet kérnek."],
    ["box dark",2,87,45,"Pholine-tól otthont és gazdagságot."],
    ["box dark",53,87,45,"Taileztől oltalmat a sötét órákra."]
  ],
  [ // 3. oldal
    ["box dark",3,3,44,"Én csak néztem a halott férjemet."],
    ["box dark",3,29,53,"Az Anyák pitypangot tettek a szemére."],
    ["box dark",52,56,45,"A szagával a balzsamozó mágusok sem bírtak."],
    ["box dark",60,71,37,"Beszívtam a kendőm levendulaillatát."],
    ["box dark",61,84,36,"Soha többé nem ér hozzám."],
    ["box dark",3,92,46,"Egy könnyem sem volt rá."]
  ],
  [ // 4. oldal
    ["br",50,2,43,"Miért imádkozol, lányom?"],
    ["box dark",3,29,42,"Egy felesküdött Anya előtt nem mertem hazudni."],
    ["west",51,52,43,"Nem imádkozom."],
    ["",44,60,54,"A férjem bántott. Megcsalt, megbecstelenített."],
    ["",2,72,43,"Talán már az is bűn, hogy idehozták."],
    ["tl",54,87,44,"Ne hordozz ekkora haragot a szívedben."]
  ],
  [ // 5. oldal
    ["",3,3,43,"A máglyán Meredy teste hamuvá lett."],
    ["",55,16,42,"A lelke bosszúért kiáltott."],
    ["",3,30,47,"Aztán rátalált a Tisztaság Fényére."],
    ["",3,50,53,"Megbocsátott az éhezőknek, és esőt sírt a földjeikre."],
    ["box",43,67,54,"„Fényem civilizációkon át kísér majd titeket…"],
    ["box",3,89,55,"…és bástyaként óv a sötétségtől.”"]
  ],
  [ // 6. oldal
    ["tl",2,20,45,"Nemes szavak, anyám."],
    ["",49,21,49,"Kétlem, hogy bennem volna ennyi irgalom."],
    ["box dark",3,36,29,"Jéghideg volt a keze."],
    ["box dark",65,41,33,"A hangja hirtelen elmélyült."],
    ["tl",4,78,43,"Légy bátor. A gyermekeidnek most rád van szükségük."],
    ["",49,86,48,"Ha elengeded a kezüket, elnyeli őket a mélység."]
  ],
  [ // 7. oldal
    ["box dark",3,2,35,"Vajon Látó?"],
    ["box dark",44,29,53,"A Szeptában az Anyák szent vízben hozzák világra a gyermekeiket."],
    ["box dark",56,39,41,"Egyikük gyógyítani tud utána. Másikuk a jövőbe lát."],
    ["box dark",3,59,46,"De ha a víz vérvörösre vált, csontig marja a bőrt."],
    ["box dark",52,82,45,"Úgy hallottam, volt, akit vakon és némán emeltek ki belőle."]
  ],
  [ // 8. oldal
    ["tl",2,19,45,"Köszönöm a figyelmeztetést."],
    ["",49,22,49,"Minden porcikámmal értük harcolok."],
    ["box dark",3,34,46,"Megvártam, míg az Anya elég messze jár."],
    ["box dark",52,55,45,"Aztán olyan halkan szóltam, hogy még az istenek se hallják."],
    ["tr",2,86,42,"Hogy is bocsáthatnék meg neked…"],
    ["",46,90,52,"…te utolsó, szánalmas szarházi."]
  ],
  [ // 9. oldal
    ["",44,2,41,"Oly békés itt, nemde?"],
    ["br",3,33,33,"Már csak itt találok egy kis csendet."],
    ["",63,46,34,"Idebent tilos a fegyver és a páncél."],
    ["",3,59,46,"Kint marad a háború zaja…"],
    ["tr",43,85,49,"…és az undok férjek követelése is."]
  ],
  [ // 10. oldal
    ["tl",2,26,44,"Köszönöm, királyném. Megtisztelsz a jelenléteddel."],
    ["tr",51,30,46,"Hiszen a családunkhoz tartozol, Lilly."],
    ["",3,49,35,"Ezt soha ne feledd el."],
    ["east",3,84,38,"Akármi is történjék."]
  ],
  [ // 11. oldal
    ["tl",2,16,47,"Szomorú hetek ezek. Szegény fiad… és most Mangus."],
    ["tr",51,19,47,"Az én fiam közelébe Uther nem engedte az Anyákat."],
    ["",2,42,37,"A palota alatti labirintusba zárták."],
    ["",55,44,43,"Doktorok szurkálták. Hadurak, kémek vizsgálták a sebeit."],
    ["",3,59,33,"Mire végre odaengedtek hozzá…"],
    ["",56,66,42,"…már nem a fiamat láttam azon az ezüsttálcán."],
    ["east",3,81,39,"Csak egy darab meggyalázott húst."]
  ],
  [ // 12. oldal
    ["tl",2,16,43,"Ez itt szinte szép. Virágok. Szentelt víz."],
    ["",50,21,48,"Ennyit ér, ha Uthert már nem érdekli az ember."],
    ["tl",2,50,39,"Nem lesz… temetési szertartás?"],
    ["tr",47,53,51,"Uther szerint a népnek elég volt a gyászból. Vigyék haza a Büszkeségek Völgyébe."],
    ["",57,71,41,"Holnap a családi vacsorán majd többet mond."],
    ["box dark",55,87,42,"Hát mégsem kell ezrek előtt zokognom."]
  ],
  [ // 13. oldal
    ["",42,2,55,"Az első férjem ravatalánál majd megfulladtam a virágillattól."],
    ["",3,22,52,"Annyi virágot hoztak, hogy oda sem fértem elbúcsúzni tőle."],
    ["",3,37,35,"Otis Serman királynak kőből volt a szíve."],
    ["",55,55,42,"Még ő sem takarta el a könnyeit."],
    ["west",57,71,40,"Sebastian jó férj volt."],
    ["",60,86,37,"Legalábbis… a maga módján."]
  ],
  [ // 14. oldal
    ["tr",38,13,39,"Szarvkő hercege, ugye?"],
    ["tl",2,23,49,"A birodalom legszebb férfija."],
    ["tr",56,26,41,"Azt mondják…"],
    ["",3,53,45,"Igaz. Sebastian a férfiakat szerette."],
    ["",54,59,43,"Hozzám sosem ért."],
    ["",57,70,40,"Örökös nélkül csak egy megtűrt özvegy lettem."],
    ["",3,90,51,"Nekem ez kevés volt."]
  ],
  [ // 15. oldal
    ["",3,2,34,"Királyné akartam lenni."],
    ["",53,11,45,"Könyörögtem, hogy adjanak a fivéréhez, Colt Sermanhoz."],
    ["",3,40,44,"És mi történt, Lilly?"],
    ["",50,41,48,"Hát… mindent bevetettem."],
    ["",2,55,31,"Akkoriban egy pillantásom is elég volt."],
    ["",66,65,31,"De Colt jéghideg maradt."],
    ["",34,78,33,"Sem a testem, sem a szavam nem kellett neki."],
    ["",58,92,37,"És aztán…"]
  ],
  [ // 16. oldal
    ["tr",37,14,61,"Aztán elhagytad a hazádat, és valahogy nálunk kötöttél ki."],
    ["west",48,25,48,"Talán majd később mesélek erről."],
    ["",56,38,41,"Még túl friss a fájdalom."],
    ["east",3,53,34,"Azt elhiszem."],
    ["box dark",61,64,36,"Egy szavamat sem hitte."],
    ["tl",3,86,45,"Tizennyolc év házasság. Három gyerek és egy özvegy."],
    ["",53,89,44,"Ennyit hagyott hátra Mangus."]
  ],
  [ // 17. oldal
    ["tl",2,19,45,"Nyers ember volt. De a maga módján törődött a lányaival."],
    ["",49,23,49,"Mostanában másra sem gondolt, csak Oliviára."],
    ["",3,55,44,"A lányunk lassan tizenhat éves."],
    ["",54,56,43,"Mangus már azt is tudta, kit szán neki."],
    ["",16,90,68,"Danzoóhoz akarta adni feleségül."]
  ],
  [ // 18. oldal
    ["loud br",2,2,39,"Hiszen rokonok!"],
    ["tl",47,20,50,"Mégis mit képzelt az az ember?!"],
    ["west",51,33,47,"Van rá példa a történelemben, királyném."],
    ["",43,46,54,"A vér tisztasága olykor fontosabb a családfa ágainál."],
    ["east",3,58,43,"Mi, a jég népe, tudjuk, hol a helyünk."],
    ["tr",21,71,59,"Nálunk nincs helye az efféle… elfajzottságnak."],
    ["box dark",58,86,39,"Legszívesebben letöröltem volna az arcáról azt az undort."]
  ],
  [ // 19. oldal
    ["box dark",2,3,30,"Az én szüleim is rokonok voltak."],
    ["box dark",70,8,28,"Távoliak. De azért rokonok."],
    ["box dark",61,24,36,"Egy lélegzet. Még egy."],
    ["box dark",70,37,27,"A harmadik."],
    ["west",32,50,40,"Ez a templom nem való az efféle beszédre."],
    ["east",2,78,43,"Megnyugvást kívánok neked és a lányaidnak, Lilly."],
    ["",52,86,46,"Naphosszat fogok imádkozni a lelketekért."]
  ],
  [ // 20. oldal
    ["fx white",54,23,39,"Dörr!",-6],
    ["west",64,46,34,"Köszönjük, királyném."],
    ["box dark",3,67,44,"A háború zaja tényleg kint maradt."],
    ["box dark",44,87,53,"Az első csatát Olivia jövőjéért mégis itt vívtuk meg. A férjem ravatalánál."]
  ]
];
