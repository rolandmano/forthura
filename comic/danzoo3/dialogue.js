// A buborékok helye és szélessége az oldal százalékában.
const danzoo3Alt = [
  "Danzoo ezüstkanalat tart a kezében. Mögötte Liona, Ginerva és a király. Az asztalon felborult pohár és törött kristályszilánkok csillognak.",
  "Holdfényben úszik a lebegő város. A torony ablakai világítanak. Danzoo az asztal alatt a térdébe vájja az ujjait. Uther az asztalfőn ül.",
  "Uther tépi a kacsasültet. Liona csipkekesztyűs kézzel próbál rizst szedni a villájára. Danzoo a leves gőze mögül figyel.",
  "Heralda gondosan megrág egy falatot. Olivia fekete ruhája ujján aranytorony csillan. Martin és Mimi az asztal fölött játszanak.",
  "Lilly zöld selyemben, gyűrűs kezében borospohárral ül. Ginerva zöldborsószemeket tologat. A tányérja érintetlen.",
  "Lilly Danzoo felé emeli a poharát. A fiú udvariasan viszonozza a részvétnyilvánítást. Uther tekintete elsötétül.",
  "Uther felnevet. Ginerva felemelt ujjal inti rendre. Olivia hófehér kendővel törölgeti a szemét.",
  "Uther összefűzi az ujjait. Elhallgat az evőeszközök zaja. Délelőtt egy katona állt a király elé. Lilly kezében megáll a kehely.",
  "A katona történetében Mangus két katonával iszik. Mögöttük az udvarhölgy az arcába temeti a kezét. Lilly késsel lép a kocsmába. A padlón törött pohár mellett fehér virág hever.",
  "Martin és Mimi keze megáll a levegőben. Heralda tátva maradt szájjal bámul. Ginerva elejti a villáját. Danzoo összerezzen.",
  "Lilly a poharát szorítja. Uther válaszára inni próbál. A kristály a fogához koccan. Erőltetett mosollyal néz körbe.",
  "Uther hátradől. Két őr láncon kíséri el a katonát. Lilly arcára rávetül a korona árnyéka.",
  "Uther széttárja a karját. Lilly a mellére teszi a kezét. Danzoo a pohara fölött figyeli az asszonyt.",
  "Ginerva a villájával Lilly felé int. A két asszony farkasszemet néz. Lilly felemeli gyűrűs kezét.",
  "Ginerva felnevet. Lilly egy kivételesen hűséges katonát említ. Ered Dandarion lovasokat vezet a Völgyben. Uther az ujjai mögé rejti a mosolyát.",
  "A királyné az asztal fölé hajol. Lilly egy korty bor mellett a katonája sorsáról beszél. Ginerva felvonja a szemöldökét.",
  "Lilly könnyed kézmozdulattal magyarázza Szarvkő törvényeit. Ginerva a zafírjához nyúl. Uther félbeszakítja őket.",
  "Uther a kisfiú felé mutat. Ginerva és Lilly egyszerre fordulnak felé. Martin kanállal a kezében ül a hatalmas székben.",
  "Lilly Heraldára mutat, de Uther felemelt tenyérrel leinti. Ginerva védelmezően Martin hajába túr.",
  "Ginerva Olivia szőke haját dicséri. Olivia megérinti a fonatát. Mimi felnéz a tányérja fölül. Danzoo kanala megáll a levegőben. Olivia a herceg felé fordul, Lilly pedig leteszi a poharát.",
  "Lilly ujjai megfeszülnek a pohár szárán. Bejelenti másik kérését. Olivia aranyszínű fényben ül. Danzoo döbbenten nézi.",
  "Ginerva felpattan és lesöpri maga elől a terítéket. A márványon széttörik egy borospohár. A királyné Lillyre mutat.",
  "Uther feláll. Ginerva visszarogy a székébe, kezét a hasán pihenteti. Lilly higgadtan várja a király válaszát.",
  "Egy lovas kilép a havas csatatérre a két hadsereg közé. Foribius Lurthea és Richard Iceberg kezet fog. Két gyűrű között megreped a jég.",
  "Uther kihúzza magát. Lilly a hazatérést említi. A király az asztalra csap. Liona a kesztyűjébe temeti az arcát.",
  "Uther az ablak felé int. A palota tornyai között lévák siklanak. Ered lovasokat vezet az alkonyatban. Lilly elmosolyodik, miközben meghajol.",
  "Olivia könnyes szemmel néz Lillyre, de Uther felel helyette. Ginerva tekintete a hasára siklik.",
  "Uther keze megáll a kehely fölött. Danzoo felpattan, és a két szülő közé hajol. Ginerva felnéz a fiára.",
  "Uther Ginervára mutat. Richard Iceberg és serege hóviharban áll. Ezüst Város fölött vörös viharfelhők gyűlnek. Ginerva védi a hasát.",
  "Martin felnéz az anyjára. Ginerva sírva magához vonja. Uther a dajkát említi. A gyerekszobában üres az ágy.",
  "Lilly feláll, és Uther felé nyújtja a kezét. Két aranygyűrű fekszik Frosta térképén. Lilly Ginervára pillant.",
  "Uther mérlegel. Ginerva megkönnyebbülten csókolja Martin feje búbját. Az ikrek rémülten hallgatnak.",
  "Liona aggódva kérdez. Danzoo a palota orvosára gondol, majd Thomasra, aki szikrákat csihol az ujjaival. A fiú lehajtja a fejét.",
  "Uther bort tölt. Liona a szék karfájába kapaszkodik. Mimi a kenyerét morzsolja. Liona először halkan, majd kiabálva felel.",
  "Uther megállítja a kelyhet a szája előtt. Liona a kés felé nyúl, de Danzoo elkapja kesztyűs kezét.",
  "Uther int. Két aranypáncélos gárdista elvezeti Lionát. Az asztalnál a király újra a borába kortyol. Lilly a tányérját nézi.",
  "A király újra enni kezd. Ginerva a kisfiút öleli. Lilly a pohara mögött mosolyog. Olivia mozdulatlanul néz át az asztalon.",
  "Olivia zöld szeme Danzoo arcát fürkészi. A fiú elfordul. Zsírkarikák úsznak a kihűlt levesen. Az ezüstkanál az asztalhoz koccan."
];

const danzoo3Lettering = [
  [],
  [ // 1. oldal
    ["box",3,12,43,"Limpia, 2210 második nyara."],
    ["box dark",53,24,44,"Az asztal alatt a combomba vájtam a körmöm."],
    ["box dark",3,45,38,"Kilencen ültünk a toronyszobában."],
    ["box dark",32,71,46,"Csak az ezüst csörrent néha."],
    ["box dark",42,93,54,"A kezem még mindig remegett."]
  ],
  [ // 2. oldal
    ["box dark",3,3,36,"Apa úgy tépte a kacsát, mintha az is az ellensége volna."],
    ["box dark",43,29,53,"Lionának csak harmadszorra sikerült egy falat rizst a villájára tűznie."],
    ["box dark",3,65,58,"A vállam még sajgott a körmei nyomán. Ő azóta is kesztyűt hordott."],
    ["box dark",57,77,40,"Lurtheának születtem. Ez ellen nem tehettem."],
    ["box dark",3,92,57,"De nem kell olyanná válnom, mint apa."]
  ],
  [ // 3. oldal
    ["box dark",3,3,38,"A legidősebb úgy evett, mintha számolná, hányat rág."],
    ["box dark",3,34,32,"A középsőnek a neve sem jutott eszembe."],
    ["box dark",3,55,50,"Azt az aranytornyot bezzeg rögtön megjegyeztem."],
    ["box dark",35,89,62,"Martin és a kislány közben csatát vívott egy szem borsóval."]
  ],
  [ // 4. oldal
    ["box dark",59,4,38,"Lillyn semmi nyomát nem láttam a gyásznak."],
    ["box dark",4,26,52,"Majdnem annyi gyűrű volt rajta, mint anyámon."],
    ["box dark",4,46,43,"Anya még egy falatot sem evett."],
    ["box dark",3,63,38,"Mintha az összes ereje arra ment volna el…"],
    ["box dark",44,87,53,"…hogy a tányérján tartsa a borsószemeket."]
  ],
  [ // 5. oldal
    ["east",3,4,50,"Őszinte részvétem a bátyád miatt."],
    ["",5,20,61,"És engedd meg, hogy gratuláljak a kinevezésedhez, ifjú örökös."],
    ["west",49,37,48,"Köszönöm. Én is osztozom a fájdalmadban."],
    ["",42,54,55,"Mangus bácsi… legenda volt a maga nemében."],
    ["box dark",3,87,38,"Bár ne mondtam volna."]
  ],
  [ // 6. oldal
    ["west",48,4,48,"Legenda? Legendásan tudta pusztítani a hordókat, az biztos."],
    ["fx white",3,23,30,"Csörr!",-7],
    ["tr",30,49,59,"Uther! A lányok még gyászolnak. Tiszteld meg őket ennyivel."],
    ["box dark",55,72,42,"A középső erre előkapott egy kendőt."],
    ["box dark",52,87,45,"A szeme tökéletesen száraz volt."]
  ],
  [ // 7. oldal
    ["tl",3,18,47,"Valóban. Minden csepp Lurthea-vér pótolhatatlan."],
    ["",52,19,45,"Fontos bejelentést kell tennem."],
    ["box dark",29,41,44,"A kések elhallgattak."],
    ["",45,57,52,"Lilly… ma délelőtt meglátogatott az egyik katonád."],
    ["",3,79,34,"Panaszkodott."]
  ],
  [ // 8. oldal
    ["",3,23,48,"Azt mesélte, az urad éppen egy kocsmában mulatott."],
    ["",54,26,43,"Iszogattak, jól érezték magukat…"],
    ["",3,43,36,"…amikor te késsel a kezedben berontottál."],
    ["",59,61,39,"És ott, mindenki szeme láttára…"],
    ["",22,83,68,"…elvágtad egy fiatal lány torkát."]
  ],
  [ // 9. oldal
    ["box dark",25,13,51,"A borsócsatának vége lett."],
    ["box dark",3,26,32,"Heralda még rágni is elfelejtett."],
    ["fx white",52,55,43,"Csörr!",-8],
    ["box dark",21,88,58,"Vártam, hogy valaki megszólaljon. Bárki."]
  ],
  [ // 10. oldal
    ["west",42,3,55,"Valóban? És mit hordott még össze ez az… áruló?"],
    ["east",3,30,47,"Azt, hogy az urad szerint már régóta tervezted a meggyilkolását."],
    ["fx white",3,54,30,"Kocc!",-8],
    ["west",49,72,47,"Hiszen ezek a vádak… nevetségesek!"],
    ["box dark",52,87,45,"Sorban ránk nézett. Senki sem mosolygott vissza."]
  ],
  [ // 11. oldal
    ["east",3,6,40,"Bizonyára azok."],
    ["",3,19,51,"A katona mindenesetre már megfizetett a szavaiért."],
    ["",3,36,35,"A nyelvével."],
    ["",56,51,42,"Többé nem terjeszt hazugságokat."],
    ["box dark",54,69,43,"A kehely megállt Lilly kezében."],
    ["",46,84,51,"A gyilkosságért halál jár. Még a saját véremnek is."]
  ],
  [ // 12. oldal
    ["tr",3,18,45,"De a családomért a törvényt is félreteszem."],
    ["",51,21,47,"Lilly, tizennyolc éve vagy Lurthea. Három lányt adtál a házunknak."],
    ["east",3,41,43,"Köszönöm a kegyes szavakat, királyom."],
    ["",3,54,53,"Ezentúl jobban megválogatom a katonáimat."],
    ["box dark",54,72,43,"Vajon ő ölte meg Mangust? Méreggel? Átokkal?"],
    ["box dark",43,86,54,"Az igazság olyan, mint egy kopott jelmez. Mindenki magára igazítja."]
  ],
  [ // 13. oldal
    ["west",43,4,49,"Ki igazgatja ezután a Büszkeségek Völgyét?"],
    ["east",6,32,49,"Örömmel vállalom ezt a terhet, királyném."],
    ["west",47,52,51,"A férjedet sem tudtad kordában tartani. Hogy irányítanál egy egész tartományt?"],
    ["east",3,76,45,"Mangus állapota miatt már régóta én vezetem a várost."],
    ["",43,90,54,"Csak a pecsétnyomó változna a kezemben."]
  ],
  [ // 14. oldal
    ["west",44,4,53,"És rád hallgatnának? A saját katonád is elárult, amint tehette."],
    ["east",3,29,53,"A Völgyben kevesen lesik a király kegyeit. Hűséges embert is nehezebb találni."],
    ["",49,43,48,"Ered Dandarion a becses kivétel."],
    ["",50,63,47,"Bárcsak minden katonám olyan lenne, mint ő."],
    ["box dark",3,82,47,"Apa az ujjai mögül figyelte őket. Élvezte."]
  ],
  [ // 15. oldal
    ["tr",34,16,58,"És a néped? Ha elterjed a híre, követni fognak egy asszonyt?"],
    ["west",57,31,41,"Nyelv nélkül nehéz lesz pletykálnia annak a katonának."],
    ["",65,47,32,"Vagy fej nélkül."],
    ["",3,55,61,"Ha Ered példája kevés, a kard éle majd tiszteletre tanítja őket."],
    ["east",3,71,42,"Lefejeztetnéd árulásért?"],
    ["",6,86,57,"Akkor a fél királyság fej nélkül rohangálna."]
  ],
  [ // 16. oldal
    ["tl",3,17,45,"Szarvkőn nincs kegyelem az árulóknak."],
    ["",51,19,46,"A tolvajnak levágjuk a kezét. Nálunk senki sem lop kétszer."],
    ["east",3,36,47,"A Völgy Limpiához tartozik, Lilly. Itt még ismerjük az irgalmat."],
    ["",3,52,48,"A megbocsátás isteni kegyelem. Ezt egy hívőnek tudnia kellene."],
    ["tl",26,86,52,"Nekem tetszik az elszántsága."]
  ],
  [ // 17. oldal
    ["east",3,4,47,"Lilly lesz a Büszkeségek Völgyének úrnője és régense."],
    ["",29,20,60,"Amíg a mi kis Martinunk be nem tölti a húszat."],
    ["box dark",22,55,56,"A két asszony ugyanazzal a mozdulattal kapta fel a fejét."],
    ["box dark",53,74,44,"Most láttam először, mennyire hasonlítanak."],
    ["box dark",49,88,48,"Martin azt sem értette, miért néz rá mindenki."]
  ],
  [ // 18. oldal
    ["tl",2,19,51,"Királyom, Heralda a legidősebb!"],
    ["",54,22,44,"Mangus rá hagyta a birtokot."],
    ["tr",4,46,45,"A törvény szerint a fiúörökösé az elsőbbség."],
    ["",51,55,47,"A Völgy a házunk ősi fészke. A kisebbik fiamé lesz."],
    ["west",5,59,39,"Legyen meg az akaratod."],
    ["box dark",3,69,34,"Martin rám nézett."],
    ["box dark",56,87,41,"Rámosolyogtam. Most ez is kevés volt."]
  ],
  [ // 19. oldal
    ["east",5,5,50,"Jól áll neked a szőke haj, Olivia. Tegnap még fekete volt, ha jól emlékszem."],
    ["west",47,27,48,"Anyám szőkítette ki, felség. A Lurthea család tiszteletére."],
    ["east",10,52,47,"Azt mondtad, Danzoo miatt."],
    ["west",68,67,30,"Danzoo herceg is a családhoz tartozik."],
    ["east",5,86,42,"Éppen erről szerettem volna beszélni, királyom."]
  ],
  [ // 20. oldal
    ["tl",3,32,55,"Volt a férjemnek egy másik kívánsága is. A királyné már hallotta."],
    ["tr",61,36,36,"Halljuk hát!"],
    ["",52,49,45,"Olivia ereiben tiszta Lurthea-vér folyik."],
    ["",36,63,61,"Miért adnánk idegennek, ami a miénk?"],
    ["",26,91,70,"Danzoo vegye feleségül Oliviát."]
  ],
  [ // 21. oldal
    ["loud tr",4,29,60,"Szó sem lehet róla!"],
    ["fx white",54,53,43,"Csörr!",-9],
    ["",2,57,51,"A mi házunkban nem divat a vérfertőzés!"],
    ["tl",3,83,56,"Elkésel a fiam temetéséről, és máris az öröklést akarod megmérgezni?"],
    ["",60,87,38,"Kinek képzeled magad?!"]
  ],
  [ // 22. oldal
    ["box dark",3,4,33,"Apa felállt."],
    ["box dark",54,32,43,"Egy szót sem szólt."],
    ["box dark",3,49,41,"Anyának ennyi is elég volt."],
    ["tl",3,85,49,"Értem a szándékod, Lilly."],
    ["",54,87,44,"Én is örülnék, ha a fiam egy Lurtheát venne el."]
  ],
  [ // 23. oldal
    ["",3,2,47,"De ne feledd az alkut, ami megmentette Limpiát."],
    ["",53,14,44,"Foribius Lurthea vérszerződést kötött Richard Iceberggel."],
    ["",4,46,47,"Frosta támogatásának ára örök időkre a trónörökös ágya."],
    ["",51,64,47,"Ha Danzoo máshonnan házasodik, oda a szövetség."],
    ["",4,90,42,"Nem szeghetem meg. Még nem."],
    ["",48,89,50,"De megfontolom az ajánlatodat."]
  ],
  [ // 24. oldal
    ["east",3,4,50,"Addig is élvezzétek a vendégszeretetünket!"],
    ["west",51,27,46,"Királyom, holnap indultunk volna haza, hogy eltemessük a férjemet."],
    ["loud tr",2,51,43,"Szó sem lehet róla!"],
    ["fx white",52,65,41,"Bamm!",-8],
    ["",6,92,85,"Háború közeleg. Hosszú, kegyetlen háború."]
  ],
  [ // 25. oldal
    ["east",3,3,44,"A családod itt marad a palotában."],
    ["",3,15,51,"Ősi mágia, lévák és a gárdám vigyáz rátok."],
    ["",51,34,46,"A Völgybe küldd vissza azt a becsületes Dandariont."],
    ["",48,55,49,"Ő hajtja végre a parancsaidat. Állítsa hadrendbe a sereget!"],
    ["west",46,79,51,"Köszönjük a védelmet és a bölcsességedet, királyom!"],
    ["box dark",39,92,58,"Lilly mosolygott, amikor meghajolt."]
  ],
  [ // 26. oldal
    ["tl",3,21,51,"Anyám… akkor tényleg jön a háború?"],
    ["box dark",58,22,39,"Ezek már igazi könnyek voltak."],
    ["east",3,37,43,"Igen, lányom."],
    ["",6,52,59,"Ezért kell a feleségemnek is hamarosan útra kelnie."],
    ["box dark",55,72,42,"Anya a hasára tette a kezét."],
    ["box dark",48,87,49,"Aztán végignézett rajtunk."]
  ],
  [ // 27. oldal
    ["loud",44,2,53,"Mégis mit jelentsen ez?!"],
    ["box dark",3,23,32,"A saját hangomra sem ismertem rá."],
    ["tl",43,46,54,"Anya a testvéreimet várja! Bármelyik nap szülhet!"],
    ["loud tl",21,87,63,"Te meg elküldenéd?!"]
  ],
  [ // 28. oldal
    ["tl",3,13,57,"Egyedül anyád érti az északiak nyelvét és észjárását."],
    ["",49,27,48,"Richard Iceberg óta csak a vérszövetségben hisznek."],
    ["",53,40,44,"Ha mellénk állnak, eltörlöm az Ezüst Rendet."],
    ["",3,53,49,"Egyetlen nefilint sem hagyok életben."],
    ["",47,62,50,"Se aggastyánt, se bölcsőben fekvő gyereket."],
    ["tl",6,85,54,"Ezért kell anyádnak hazatérnie."]
  ],
  [ // 29. oldal
    ["west",62,12,35,"Elhagysz minket?"],
    ["tr",3,42,52,"Uther, könyörgöm… hadd jöjjön velem a fiú!"],
    ["",61,45,37,"Még csak ötéves. Szüksége van rám!"],
    ["east",4,61,44,"Hagyd abba a hisztériát! Nem örökre mész."],
    ["",50,84,47,"Ott van neki a dajka."]
  ],
  [ // 30. oldal
    ["west",48,4,49,"Királyom, kérlek, fontold meg."],
    ["tr",3,25,60,"Ha Martin is vele megy, az északiak szíve könnyebben megenyhül."],
    ["",3,39,52,"Ígérd meg, hogy ha felnő, ő is frostai nemeslányt vesz el."],
    ["",64,54,34,"Két házasság. Kétszeres vérszövetség."],
    ["box dark",3,71,39,"Lilly anyára nézett."],
    ["box dark",3,89,55,"Egy pillanatra úgy láttam, hogy sajnálja."]
  ],
  [ // 31. oldal
    ["west",50,3,46,"Legyen. Martin veled megy."],
    ["",4,16,56,"De egy szót se arról, hogy ő örökli a Völgyet."],
    ["",3,30,34,"Ő Limpia hercege."],
    ["",60,52,38,"Őt adom nekik a győzelemért cserébe."],
    ["tr",3,61,37,"Köszönöm… köszönöm…"],
    ["box dark",17,90,66,"Anya már nem is hallotta az utolsó mondatot. Mi igen."]
  ],
  [ // 32. oldal
    ["west",51,3,46,"És ha útközben születnek meg a testvéreink?"],
    ["tr",44,39,53,"Anyátokkal tart a doktor is."],
    ["box dark",3,42,38,"Az a fajankó."],
    ["",53,53,45,"Danzoo, téged felkészítünk az Akadémiára."],
    ["",3,65,58,"Thomas a te korodban már szikrákat csiholt az ujjaival."],
    ["",48,78,50,"Hamarosan itt a mestered. A háború után indulsz."],
    ["box dark",3,91,57,"Bólintottam. Az asztal alatt ökölbe szorult a kezem."]
  ],
  [ // 33. oldal
    ["tl",2,16,52,"Liona, te visszamész az iskolába."],
    ["east",3,31,34,"Egyedül?"],
    ["",2,42,49,"Miért, kíséret kell a betűvetéshez?"],
    ["",58,54,40,"Szép nem vagy, erős sem. Legalább az eszedet használd."],
    ["box dark",3,65,33,"Senki sem nézett rá."],
    ["west",56,77,39,"Nem megyek."],
    ["loud",44,89,54,"Itthon maradok!"]
  ],
  [ // 34. oldal
    ["west",56,8,42,"Akkor megint meg kell büntesselek."],
    ["box dark",2,28,35,"Ez a tekintet…"],
    ["box dark",58,47,39,"A kés felé nyúlt."],
    ["box dark",3,58,47,"Épp időben kaptam el a kezét."],
    ["tl",3,85,44,"Aludnod kellene."],
    ["loud tr",52,88,45,"Nem vagyok álmos!"]
  ],
  [ // 35. oldal
    ["loud east",2,8,36,"Vigyétek!"],
    ["box dark",3,46,36,"Hallottam, ahogy a sarka végigszántja a márványt."],
    ["box dark",54,58,43,"Aztán már csak a páncél csörgött."],
    ["tl",2,85,50,"Elnézést. A Lurthea nők vagy túl puhányak, vagy megőrülnek."],
    ["",56,88,40,"Nincs más út."]
  ],
  [ // 36. oldal
    ["box dark",3,4,36,"Apa visszatért a kacsájához."],
    ["box dark",3,28,34,"Martin már szabadult volna az ölelésből."],
    ["box dark",3,54,43,"Lilly mosolyát alig takarta el a pohár."],
    ["box dark",3,76,31,"Csak Olivia nem evett."]
  ],
  [ // 37. oldal
    ["box dark",3,15,41,"Még csak nem is pislogott."],
    ["box dark",62,25,35,"Úgy nézett rám, mintha már az övé volnék."],
    ["box dark",3,45,56,"Elfordultam. Még mindig éreztem a tekintetét."],
    ["box dark",3,61,40,"A tyúklevesem rég kihűlt."],
    ["fx white",3,78,27,"Kopp.",-8],
    ["box dark",51,91,46,"A vacsorának vége volt. A háború most kezdődött."]
  ]
];
