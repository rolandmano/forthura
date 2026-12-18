// A buborékok helye és szélessége az oldal százalékában.
const ginerva3Alt = [
  "Az első hóig. Ginerva a hóláncot tartja a kezében, Martin az anyjához bújik. Danzoo és Liona a palotából integetnek.",
  "Uther az árnyékból nézi az Isteni Palota udvarát. A szolgák vasládákat emelnek a kék hintóba. A király nem mozdul.",
  "Négy fehér Harparia a fogat előtt. Karmuk a kőbe váj. A gondozók sárga almát kínálnak a madaraknak.",
  "Huszonegy aranypáncélos lovas várakozik fehér szárnyas Numpilléken. Egy hátas homlokán kék szem ragyog. A dajkákat és az orvosokat két másik kocsi várja.",
  "Joben a téli ruhákat készítteti. Az udvaron Ginerva ezüstkék uszályos selyemruhában várakozik, kezét a hasán pihenteti. Az aranyhímzésen sas és hószarvas küzd.",
  "Ginerva megszorítja a hólánc üvegcséjét. Martin a szoknyájába kapaszkodik. Anya és fia a kaput figyelik.",
  "Rod Thodor kezet csókol Ginervának. A királyné a frostai vadonra figyelmezteti. A hegyek között végtelen fenyves húzódik.",
  "Rod kihúzza magát. Holden az udvaron gyakorolja a kardforgatást. Ginerva arról kérdezi az apját, tud-e a fia varázsolni.",
  "Rod a fia bölcsességét dicséri. Ginerva közelebb lép. Hideg árad a ruhájából. Az üres trónra egy palástos férfi árnyéka vetül.",
  "Rod tiltakozik. Ginerva a befagyott tűzszigetekre emlékezteti, majd egy mozdulattal elbocsátja.",
  "Rod ökölbe szorítja kezét a palástján, majd a nyeregben váró Holdenhez lép. Martin meghúzza Ginerva szoknyáját.",
  "Az ifjú Ginerva hosszú fehér haját fésüli egy tükör előtt Frostában. Aranyruháról és udvari bálokról ábrándozik. Felidézi a nővére, Paulina arcát.",
  "Ginerva édesanyja ezüstláncot kapcsol lánya nyakába. A kristályok között apró üveg függ, benne örök hó. Az asszony arcon csókolja a lányát.",
  "Az asszony csendben kimegy. Odakint még integet a hintó után. Az ifjú Ginerva elfordítja a fejét. A jelenben a királyné megszorítja a medált.",
  "Lilly a három lányával a kapuban áll. Az ikrek előreszaladnak. Ginerva óvja a hasát, amikor Danzoo és Liona átölelik.",
  "Danzoo könnyes szemmel kérdez. Ginerva megsimítja az arcát, majd mindkét gyermekét megnyugtatja. Mosolyog, de a szemében könny csillog.",
  "Liona aranyláncot nyújt az anyjának. A farkasfejes függő párja ott van a lány csuklóján. Ginerva a szívéhez szorítja az ajándékot.",
  "A smaragdzöld selyembe öltözött Lilly mögött Heralda, Olivia és Mimi meghajolnak. Ginerva élesen kérdez. Lilly elmosolyodik.",
  "Lilly és Ginerva egymással szemben állnak. A királyné a gyermekeire mutat. Felidézi, hogy Lilly kiállt érte a vacsorán.",
  "Lilly Danzoo vállára teszi a kezét. A két anya egymás szemébe néz. Lilly megígéri, hogy megvédi az ikreket.",
  "Ginerva mindkét ikret magához szorítja. Danzoo az északi rokonokról beszél. Liona a hómezőkre vágyik.",
  "Ginerva megcsókolja a gyermekeit. Kék kendőjével felitatja a könnyeit. Uther a kapuban áll, karját összefonja.",
  "Clarisse Cox aranypáncélban jelenti, hogy indulhatnak. Martin átöleli az ikreket, majd Ginerva kezét fogva elindul a hadnagy után.",
  "Ginerva a láthatárt fürkészi. Clarisse elmondja az útvonalat Tél Kikötőjén és a Monstros-szoroson át. Keze a kardja markolatán.",
  "Ginerva felsegíti Martint a vörös bársonyülésre. A kocsis aranyszínű mágiával köti magát a bakhoz. Egy Harparia hátrakap.",
  "A vörös csőr a hintóablak felé csap. Clarisse keze a markolaton. A penge a hüvelyben marad, a Harparia mégis meghátrál. Az öregek elengedik a fogatot.",
  "Ginerva és Martin az ablakon át keresik a gyerekeket. Danzoo és Liona a magasba emelik a kezüket. Ginerva ezúttal visszainteget.",
  "Négy Harparia emeli a hintót a felhők fölé. A szárnyas lovasok követik őket. A hirtelen emelkedéstől Martin felsír, Ginerva magához vonja.",
  "Az ablakon át az Isteni Birodalom egyre kisebbnek látszik. Ginervának eszébe jut apja ajándéka, a bádog babaház. Martin elcsendesedik a karjában. A királyné könnyei az ezüstkék selyemre hullanak."
];

const ginerva3Lettering = [
  [],
  [ // 1. oldal
    ["box",28,2,46,"Limpia, az Isteni Birodalom.<br>2210, a második nyár."],
    ["box dark",41,27,56,"A lépcsőforduló árnyékából Uther mindent látott."],
    ["fx white",3,47,28,"Klang!",-10],
    ["box dark",44,56,53,"Martin holmiját. Az enyémet. Az utolsó vasládát is."],
    ["box dark",3,85,42,"Mégsem jött le hozzánk."]
  ],
  [ // 2. oldal
    ["box dark",3,17,50,"Négy Harpariát fogtak a hintónk elé."],
    ["fx white",3,33,35,"Krrr!",-10],
    ["box dark",46,40,51,"A morgásukat a csontjaimban éreztem."],
    ["box dark",3,69,56,"Az öregek tudták, mi kell nekik."],
    ["box dark",54,77,43,"Egy-egy sárga alma."],
    ["fx",3,89,34,"Ropp!",-6]
  ],
  [ // 3. oldal
    ["box dark",50,3,47,"Huszonegy aranylovast kaptunk kíséretül."],
    ["box dark",47,29,50,"A Numpillék úgy álltak a napon, mint a hófehér szobrok."],
    ["box dark",3,41,26,"Csak az a fordított szem a homlokukon…"],
    ["box dark",58,59,39,"Vajon mit látnak odafönt?"],
    ["box dark",31,88,66,"A dajkák, az udvarhölgyek és az orvosok két kopottabb kocsiban jöttek velünk."]
  ],
  [ // 4. oldal
    ["box dark",3,2,33,"Joben hetek óta éjjel is dolgoztatta a szabókat."],
    ["box dark",47,17,50,"A frostai télre varrtak. Itt még a selymet is sokalltam."],
    ["box dark",3,32,34,"A tenyerem alatt megmozdult a kicsi."],
    ["box dark",60,63,37,"A ruhámon a két családunk viaskodott."],
    ["box dark",3,89,44,"A Lurtheák villámszóró sasa."],
    ["box dark",52,91,45,"A Volumberek hószarvasa."]
  ],
  [ // 5. oldal
    ["box dark",55,3,42,"Anyám halála óta először vettem fel a hóláncot."],
    ["box dark",3,25,26,"Bárcsak bátrabb lettem volna."],
    ["box dark",60,36,37,"Danzoot és Lionát itt kell hagynom."],
    ["box dark",3,46,37,"Még azt is Lillynek köszönhetem, hogy Martin velem jöhet."],
    ["box dark",3,70,30,"Csak egy ölelést akartam."],
    ["box dark",54,88,43,"De a kapu még mindig üres volt."]
  ],
  [ // 6. oldal
    ["br",3,2,46,"Úrnőm, hálás vagyok, hogy a fiam is önnel tarthat."],
    ["",5,26,54,"Nyugodtabb vagyok, ha ő vigyáz önre."],
    ["east",3,42,36,"És a fiát nem félti, Rod?"],
    ["",51,58,46,"Frosta nagyobb és kietlenebb egész Valesteránál."],
    ["",3,71,47,"A Jégkirály is alig ismeri a saját északi határait."],
    ["",46,87,51,"A fenyvesek mélyéről még senki sem tért vissza."]
  ],
  [ // 7. oldal
    ["tl",3,18,41,"Holden jól szolgál majd."],
    ["",46,23,51,"Próbáltam íróasztal mögé ültetni. Hiába."],
    ["",3,42,41,"A kardvívás a vérében van."],
    ["west",51,53,41,"Tud varázsolni?"],
    ["tr",3,87,52,"Az alapokat. Amit egy nemes kardforgatónak tudnia kell."],
    ["tr",60,88,37,"Odaát ez kevés lesz."]
  ],
  [ // 8. oldal
    ["east",3,2,45,"Több mint egy éve mellettem tanulja a politikát."],
    ["",45,15,52,"A tanácsai aranyat érnek majd. Bölcsebb a koránál."],
    ["tr",3,43,54,"Vagyis alig tud varázsolni, nincs tapasztalata, de vannak „bölcs” gondolatai."],
    ["",54,59,43,"Igazán nagylelkű, Rod."],
    ["",3,73,42,"Sosem kedveltem a családját. Átlátok magán, Rod."],
    ["",45,87,52,"Csak arra várnak, hogy megüresedjen a trón, és egy Thodor üljön rá."]
  ],
  [ // 9. oldal
    ["west",52,2,45,"Félreért, királyné! Az életem az ön családjáé!"],
    ["",3,16,50,"Már a feltételezés is sért!"],
    ["east",3,26,28,"Ebben biztos vagyok…"],
    ["",49,37,48,"Ha féltene, lebeszélte volna a királyt erről az őrült útról."],
    ["",3,51,45,"Frosta urainak ez a föld csak egy sárkupac."],
    ["",51,54,46,"A déli tűzszigetek bukása óta nem érdekli őket Valestera."],
    ["east",3,70,43,"Talán sosem térünk vissza, Rod."],
    ["",35,86,62,"Búcsúzzon el alaposan a fiától. Meglehet, most látja utoljára."]
  ],
  [ // 10. oldal
    ["box dark",3,3,40,"Az állkapcsán megrándult egy izom."],
    ["box dark",3,42,55,"Szó nélkül odament a fiához."],
    ["west",47,56,48,"Hol vannak már, anya?"],
    ["east",3,76,34,"Hamarosan itt lesznek."],
    ["box dark",47,89,50,"Mit mondjak nekik, ha most látom őket utoljára?"]
  ],
  [ // 11. oldal
    ["box dark",3,3,41,"Eszembe jutott, hogyan búcsúztam el én."],
    ["box",3,27,30,"Frosta, huszonkét évvel korábban."],
    ["box dark",51,30,46,"Uther engem választott. Én leszek a királyné!"],
    ["box dark",3,43,35,"Végre el innen, a jég fogságából."],
    ["box dark",48,61,49,"Vártak a selymek, az arany, a bálok…"],
    ["box dark",65,76,32,"És ami a legédesebb volt…"],
    ["box dark",3,89,45,"Legyőztem Paulinát."]
  ],
  [ // 12. oldal
    ["box dark",3,3,33,"Anyám mögém lépett."],
    ["tr",42,29,55,"Hogy mindig veled legyen egy részünk."],
    ["box dark",3,47,35,"Egy üvegcsébe zárt örök havazás."],
    ["box dark",54,81,43,"Még az arcomat is megcsókolta."],
    ["box dark",3,90,44,"Én csak a tükröt néztem."]
  ],
  [ // 13. oldal
    ["box dark",3,3,41,"Hagytam, hogy szó nélkül kimenjen."],
    ["box dark",53,39,44,"Még integetett. Sírt."],
    ["box dark",3,47,38,"Én meg elfordítottam a fejem."],
    ["box dark",3,59,32,"Szándékosan."],
    ["box dark",3,72,37,"Akkor láttam utoljára."],
    ["box dark",47,88,50,"A hideg üveg most égette a tenyerem."]
  ],
  [ // 14. oldal
    ["box dark",3,3,33,"Először Lilly zöld selymét láttam meg."],
    ["box dark",53,15,44,"Mögötte a három lányát."],
    ["box dark",3,41,38,"Aztán végre őket."],
    ["tr loud",57,40,40,"Anya!"],
    ["west",60,52,37,"Csak óvatosan…"],
    ["tl",46,88,49,"Ne menj el!"]
  ],
  [ // 15. oldal
    ["tl",3,18,51,"Mihez kezdünk itt nélküled?"],
    ["west",60,29,37,"Erősek vagytok."],
    ["",3,43,56,"Sokkal erősebbek, mint amit apátok látni akar bennetek."],
    ["",3,54,34,"Átvészelitek."],
    ["",3,65,41,"Mire itt is leesik az első hó…"],
    ["west",66,77,31,"…újra látni fogjuk egymást."],
    ["box dark",3,93,81,"Hazudtam nekik. Még mosolyogtam is."]
  ],
  [ // 16. oldal
    ["tl",3,18,42,"Ezt neked és Martinnak hoztam."],
    ["",54,32,43,"Látod? Nekem is van. Danzoo is kapott egyet."],
    ["",3,46,48,"Hogy összekössön minket, amíg távol vagytok."],
    ["east",3,61,36,"Drága kincs ez… Köszönöm."],
    ["box dark",42,88,55,"Úgy szorítottam a farkasfejet, mint az imént anyám üvegcséjét."]
  ],
  [ // 17. oldal
    ["tl",2,24,44,"Gyönyörű ez a ruha, felség."],
    ["east",2,39,39,"Köszönöm. Minek köszönhetem a látogatást, Lilly?"],
    ["",51,58,47,"Annak örvendsz, hogy végre megüresedik a király ágya?"],
    ["west",64,77,34,"Mókás kedvedben vagy."],
    ["",39,89,58,"Pedig nehéz út áll előtted."]
  ],
  [ // 18. oldal
    ["tl",3,17,50,"Csak szerettem volna, ha a család méltón elbúcsúzik tőled."],
    ["",55,21,43,"Szükséged lesz minden erődre Frosta falai között."],
    ["tr",36,46,46,"Nekem ők adják az erőt."],
    ["",49,57,48,"Ahogy neked is a tieid."],
    ["east",3,71,42,"Még nem köszöntem meg, hogy kiálltál értünk a férjem előtt."],
    ["",48,90,49,"Miért tetted, Lilly?"]
  ],
  [ // 19. oldal
    ["box dark",3,3,37,"Mintha a saját fia volna."],
    ["west",43,21,54,"Egy anya isten a gyermeke szemében."],
    ["",44,33,53,"Bízom benne, hogy fordított helyzetben te is megtennéd értem."],
    ["east",3,47,37,"Én is bízom benne, hogy így tennék…"],
    ["",56,59,39,"Köszönöm."],
    ["tl",3,80,54,"Amíg távol vagy, az életem árán is megvédem a gyermekeidet."],
    ["tr",63,87,34,"Úgy legyen."]
  ],
  [ // 20. oldal
    ["",3,30,43,"Éljetek megbánás nélkül."],
    ["",49,34,48,"Ne hagyjátok, hogy bánat nehezítse a szíveteket."],
    ["west",51,48,46,"Békítsd meg a családunkat, anyám."],
    ["",43,62,54,"Liona és én… mindketten meg akarjuk ismerni őket."],
    ["west",49,81,48,"Bárcsak én is láthatnám veled a jeges tundrát, anyám!"]
  ],
  [ // 21. oldal
    ["box dark",3,23,42,"Még egy csók mindkettőjüknek."],
    ["box dark",57,36,40,"És még egy pillantás a kapu felé."],
    ["box dark",3,59,45,"A vacsora óta egy szót sem váltottunk."],
    ["box dark",51,80,46,"Egy pillanatra azt hittem, elindul felém."],
    ["box dark",60,91,37,"Nem mozdult."]
  ],
  [ // 22. oldal
    ["tr",45,20,52,"Felség, készen állunk az indulásra."],
    ["tl",3,29,39,"Köszönöm, Clarisse."],
    ["box dark",3,60,55,"Martin még egyszer átölelte a testvéreit."],
    ["box dark",3,82,41,"Clarisse Cox, az elit gárda egyetlen női kardforgatója."],
    ["box dark",51,85,46,"Lance Selavir mellett aprónak tűnt. De gyorsabb volt egy nefilinnél is."]
  ],
  [ // 23. oldal
    ["east",3,9,39,"Pár óra alatt átérünk a kontinensre?"],
    ["west",59,34,39,"Fél óra sem kell, és Tél Kikötőjénél járunk."],
    ["",3,46,52,"Onnan átkelünk a Monstros-szoroson."],
    ["",44,65,53,"Ma éjjel már Frostában, Hópatak királyságában alszunk."],
    ["",3,79,41,"Gondolom, nem számítanak ránk."],
    ["",47,85,51,"Nem. Ezért egy pillanatra sem tágítunk ön mellől."]
  ],
  [ // 24. oldal
    ["box dark",3,29,44,"Felsegítettem Martint a hintóba."],
    ["box dark",53,47,44,"A kocsis már a bak deszkáihoz láncolta magát a varázserejével."],
    ["box dark",3,62,47,"Akkor az egyik Harparia hátrakapott."],
    ["fx white",52,87,42,"Klakk!",-9]
  ],
  [ // 25. oldal
    ["fx white",54,5,39,"Csatt!",-9],
    ["box dark",3,41,54,"A szememmel sem tudtam követni a kezét."],
    ["box dark",32,54,28,"A kardja a hüvelyben maradt."],
    ["box dark",3,66,54,"A Harparia mégis visszahőkölt."],
    ["box dark",30,92,41,"Aztán elengedtek."]
  ],
  [ // 26. oldal
    ["box dark",3,23,48,"Az üveghez simultunk. Hol vannak?"],
    ["box dark",42,54,55,"Aztán megláttam két integető kezet."],
    ["box dark",3,65,31,"Huszonkét éve anyám is így állt a hóban."],
    ["box dark",47,90,50,"Most nem fordultam el."]
  ],
  [ // 27. oldal
    ["box dark",3,3,44,"Egyetlen rántásra megbillent a világ."],
    ["box dark",3,43,47,"Már át is törtük a felhőket."],
    ["east loud",2,57,29,"Anya!"],
    ["west",68,67,30,"Itt vagyok."],
    ["box dark",45,89,52,"Addig öleltem, amíg elcsendesedett."]
  ],
  [ // 28. oldal
    ["box dark",3,2,37,"Alattunk egyre kisebb lett a város."],
    ["box dark",45,20,52,"Épp akkora, mint az a bádog babaház…"],
    ["box dark",3,30,31,"…amit apámtól kaptam kislánykoromban."],
    ["box dark",3,50,37,"Huszonkét évet hagytam magam mögött."],
    ["box dark",54,72,43,"Még mindig az ikreket kerestem."],
    ["box dark",40,90,57,"Pedig már a kaput se láttam."]
  ]
];
