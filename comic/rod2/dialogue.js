// A buborékok helye és szélessége az oldal százalékában.
const rod2Alt = [
  "Rod Thodor az ezüsttőr fölött összekulcsolja az ujjait. A pengén lángoló város tükröződik. Mögötte Holden, Uther és a lila szemű Helas.",
  "A palota lépcsőzetes tanácstermében csak néhányan ülnek. Holden a kőpadon dobol. Apja egy repedést néz a falon.",
  "Holden fészkelődik. Rod a vállára csap. A fia a talárját markolva az aranyhadseregben töltött éveire gondol.",
  "Kivágódik a tölgyfa ajtó. Uther király egy aranyköpenyes tiszttel és egy kék hajú férfival lép be. A tanács tagjai meghajolnak.",
  "Rod felismeri Berington Ortheát. A másik kísérő egy tőrt tart a magasba. Megjelenik apja, az agancskoronás Rohan képe.",
  "Peris a tanács felé fordítja a tőrt. A markolatán lepkék fognak közre egy kardot. Thomas arca tükröződik a pengében. Holden az apjára mered.",
  "Peris mosolyogva forgatja a fegyvert. Rod előtt egy régi árulás képei peregnek. Arany cserél gazdát, munkások indulnak rohamra.",
  "Uther csendre int. A négy elfogott nefilin rácsok mögött hallgat. Rod a gallérját lazítja, és lerázza Holden kezét a válláról.",
  "A király kihirdeti a háborút. Rod és Holden egy pillanatra megdermed. Rod tenyere eltakarja a fia remegő kezét.",
  "Uther Beringtont mutatja be a hadsereg új vezetőjeként. A tiszt meghajol, majd egyenesen Rodra néz.",
  "Berington bőrkötéses könyvet szorít a melléhez. A körme alatt beszáradt vér. Rod a négy fogolyra gondol.",
  "A király újabb parancsot ad. Berington közel hajol hozzá. Rod ökle megfeszül a király tekintete alatt.",
  "Christen Garth felpattan, a papírjai szétrepülnek. Rod feszülten figyel. Egy tanterem ajtajában aranyvértes katonák jelennek meg.",
  "A hosszú nyakú Fodor Ladvig lenéz Christenre. A nő a szemüvegét igazítja. Peris megköszörüli a torkát.",
  "Peris felmutatja a lepkés tőrt. Udor Fosterlick és felesége a Véres Kapu előtt áll. A vörös égbolton egy penge rajzolódik ki.",
  "Rod közbevág. Az ő emlékében Udor rejt tőrt a háta mögé. Peris arcáról eltűnik a mosoly. Rod kihajol a kőpad fölött.",
  "Berington hátraveti a fejét. A magasból figyelő Rodra mutat, miközben Peris feltartja a tőrt.",
  "Peris széttárja a kezét. A vörös bőrű Dolor levelet ír. Rod kérdésére a követ a királyhoz fordul.",
  "Holden már szólna, de apja lefogja az öklét. Uther elmosolyodik, Rod lehunyja a szemét.",
  "Uther int. Ginerva téli hintóban utazik a havas hegyek között. A határon aranypáncélos gárdisták sorakoznak.",
  "Berington készségesen vállalja a határ őrzését. Peris Soras sashadtestéről beszél. Rod megjegyzésére gúnyosan elfordul.",
  "Gidion Colt odalép a királyhoz. Egy fejjel magasodik fölé. Emlékeiben félnefilin felesége levest mer Uthernek.",
  "Gidion a királyra mutat. Uther koronája körül kék szikrák cikáznak. A fényűző védőtornyok alatt éhes családok állnak sorba.",
  "Ladvig ásít. Gidion fölé hajol. A kincstárnok levegő után kapkod. Rod a tenyerével takarja el a mosolyát.",
  "Rod tenyere felemelkedik. Gidion a szakállát simítja, majd kiviharzik a két vendég között. Christen a papírjait rendezgeti.",
  "Christen mögött két ibolyaszín szem gyullad ki. A kövön rezegni kezd a por. A csuklyás kőlény kilép az árnyékból.",
  "Helas széttárja a karját. Lila viharfelhők alatt két mágussereg csap össze. Holden apja tekintetét keresi.",
  "Peris felidézi a fesztivált. Egy öreg nefilin tőrrel ront Prixyre. A tömeg a Lurthea-ház ellen kiált. Peris Christenre mutat.",
  "Helas Berington felé fordul. Lila szeme a csupasz acélban tükröződik. A tiszt kihívó kérdésére a léva elmosolyodik.",
  "Christen remegő kézzel a füle mögé simítja a haját. Rod félbeszakítja. Uther megvetően int.",
  "Uther a mellére teszi a kezét. A csuklyás Helas figyelmezteti. Rod figyeli, ahogy a király sarkon fordul.",
  "Peris elteszi a tőrét. A kivonulók között Berington még egyszer hátranéz. Rod és Holden egyedül ülnek a lépcsős padsorban.",
  "Rod megszorítja a fia kezét, majd az ajtó felé int. A kihalt csarnokba besüt a lemenő nap.",
  "Rod lángokban látja Valesterát. Könny csordul végig az arcán. Holden szavak nélkül magához öleli.",
  "Rod a fia arcára teszi a kezét, majd a füléhez hajol. Johanna vörös haja megvillan a lakoma aranyfényében.",
  "Holden lehajtja a fejét. Johanna beteg édesanyjuk homlokára csókol. Rod megszorítja a fia vállát. Kék pecsétes levél hever az ablakban.",
  "Holden bólint, és kilép a napfényre. Rod három ujját a homlokára téve imádkozik. Hosszú árnyéka végignyúlik az üres termen."
];

const rod2Lettering = [
  [],
  [ // 1. oldal
    ["box",3,2,43,"Limpia, 2210 második nyara.<br>A belső tanács ülése."],
    ["box dark",53,26,44,"Itt még egy sóhajt is tisztán hallottál a legfelső sorból."],
    ["fx white",69,46,27,"Kopp",-7],
    ["fx white",74,53,24,"Kopp",4],
    ["tl",2,83,37,"Hol késik már?"],
    ["tr",44,81,53,"A királynak dolga van. Úgy hallom, ma nem egyedül jön."]
  ],
  [ // 2. oldal
    ["tl",3,16,50,"Remélem, végre szó lesz az Ezüst Rend elfogott követeiről."],
    ["fx",61,36,34,"Csatt!",-9],
    ["east",3,55,34,"Maradj veszteg!"],
    ["box dark",3,87,52,"Más négy évig tanul az Akadémián ezért a helyért. Holdennek elég volt a nevem."],
    ["box dark",58,83,39,"Ő meg visszavágyott az aranyhadseregbe."]
  ],
  [ // 3. oldal
    ["fx white",3,8,36,"Bamm!",-8],
    ["tl",24,48,47,"Elnézést a késésért!"],
    ["box dark",3,67,31,"Felálltunk."],
    ["box dark",47,86,50,"Csak a belső kör volt jelen. Azt lesték, ki hibázik először."]
  ],
  [ // 4. oldal
    ["box dark",3,4,43,"Berington Orthea. Ha nem ismerem, énekmondónak nézem."],
    ["box dark",47,30,50,"A másikat a lakomán láttam a királyné mellett. A tőrre emlékeztem volna."],
    ["east",2,50,37,"Tisztelt Tanács!"],
    ["tl",48,64,50,"Peris Kékszárny vagyok. Rohan Fosterlick fattyú fia."],
    ["",48,80,49,"Apám küldött, hogy átadjam, amit a kémeink a határvidék sarában találtak."]
  ],
  [ // 5. oldal
    ["tl",4,19,44,"Családi ereklye. Nemzedékek óta öröklődik."],
    ["",52,24,46,"Ilyen acélért adraminnal fizetnek."],
    ["",2,35,29,"A Florento-ház címere."],
    ["",70,39,28,"A vért le akarták maratni."],
    ["",58,53,40,"De a sorasi mesterek azonosították."],
    ["loud",14,64,71,"Thomas Lurthea vére volt rajta!"],
    ["box dark",3,90,52,"A fiam rám nézett. Én Perist figyeltem."]
  ],
  [ // 6. oldal
    ["box dark",3,18,46,"Úgy élvezte, mint egy vásári mutatványos."],
    ["box dark",3,32,49,"Dontos lázadásakor elég volt megvenni a Titkok Mesterét."],
    ["box dark",49,42,48,"Az ellenség minden döntésünkről tudott."],
    ["box dark",3,54,49,"A varázstalan munkásokat mágusok küldték a halálba."],
    ["box dark",50,68,47,"A hátuk mögött még nevettek is rajtuk."],
    ["box dark",3,79,67,"Soras himnusza is a nefilinek legyőzését ünnepli."],
    ["box dark",3,93,46,"Egy szavát sem hittem."]
  ],
  [ // 7. oldal
    ["tl",2,14,47,"A négy követ hallgat. A vallatóink sem jutottak velük semmire."],
    ["",55,17,42,"De megfizetnek a tetteikért."],
    ["",3,43,49,"Nem várok tovább a Mágus Tanács aktáira."],
    ["west",65,57,33,"Sem arra, hogy Rod végre igazat mondjon."],
    ["box dark",3,89,47,"A tőrről egyetlen jelentést sem kaptam."],
    ["box dark",56,90,41,"Kihagytak belőle."]
  ],
  [ // 8. oldal
    ["loud tl",15,30,70,"A mai naptól háborút hirdetek az Ezüst Rend ellen!"],
    ["box dark",30,67,40,"Holden keze remegett."],
    ["box dark",56,88,41,"Lenyomtam a kőre. Ne lássák."]
  ],
  [ // 9. oldal
    ["tl",3,16,48,"A sereget Berington Orthea vezeti. Mától mindenki neki jelent."],
    ["",53,21,45,"A hadvezérekkel már egyeztettem."],
    ["",2,35,41,"Családja Vermer ura. Az ereiben Lurthea-vér is folyik."],
    ["west",71,49,27,"Örülök, hogy szolgálhatok, felség."],
    ["box dark",39,87,58,"A királynak felelt, de közben egyenesen a szemembe nézett."]
  ],
  [ // 10. oldal
    ["box dark",3,4,34,"Még idefent is éreztem rajta a mézvirág illatát."],
    ["box dark",61,30,36,"Aztán megláttam a körmét."],
    ["box dark",3,42,37,"Beszáradt vér."],
    ["box dark",62,55,35,"A vallatásról jöhetett."],
    ["box dark",44,88,53,"Nem sok időt adtam annak a négy követnek."]
  ],
  [ // 11. oldal
    ["tl",2,14,49,"A korona földjén az Ezüst Rend minden mágusát fogják el!"],
    ["",53,19,45,"A háború végéig láncon maradnak."],
    ["tl",2,51,53,"Bölcs döntés, felség. Még ma este hozzálátunk."],
    ["tr",56,51,42,"Ezt a lelkesedést várom el mindenkitől."],
    ["box dark",57,77,40,"Elszámítottam magam."],
    ["box dark",36,87,61,"Ha időben bólogatok a hazugságaihoz, talán még bízna bennem."]
  ],
  [ // 12. oldal
    ["loud tl",3,20,39,"Királyom!"],
    ["",44,21,53,"Sok nefilin itt született Limpiában!"],
    ["box dark",3,51,42,"Christen Garth. Az ég szerelmére, hallgass!"],
    ["",56,47,42,"A Kolosszus Akadémián a világ minden tájáról tanulnak fiatalok."],
    ["",6,89,79,"Talán tanóra közben törnek rájuk a katonák, hogy elhurcolják a gyerekeket?"]
  ],
  [ // 13. oldal
    ["west",51,4,45,"A háború… az háború."],
    ["box dark",3,19,51,"Fodor Ladvig, a kincstárnok. Magunk közt csak a Zsiráf."],
    ["tl",3,40,52,"A Főházasszony megölte Thomast."],
    ["",51,46,46,"Mit szólnak majd, ha most kegyelmezünk?"],
    ["west",52,58,37,"Öreg bolond."],
    ["box dark",53,67,44,"Alig mozgott a szája. Mégis tisztán értettem."],
    ["fx white",7,82,32,"Khm!",-5]
  ],
  [ // 14. oldal
    ["west",51,3,46,"A kincstárnoknak igaza van."],
    ["",39,21,58,"A Véres Kapu háborúját is egy ilyen tőr indította el."],
    ["",3,49,49,"A nefilinek akkori főháza hasba szúrta az ősünk várandós feleségét."],
    ["loud",60,55,35,"Hétszer!"],
    ["",3,69,38,"Azt mondják, közben nevetett."],
    ["",48,87,49,"A nefilinek megtestesült démonok."]
  ],
  [ // 15. oldal
    ["east",3,6,51,"Az idő minden történetet kiszínez, Peris."],
    ["",3,16,54,"Én úgy tudom, Udor Fosterlick maga szúrta meg a feleségét."],
    ["",53,43,45,"Lopott tőrrel. Ürügy kellett, hogy lerohanja északot."],
    ["",63,62,35,"És ha Soras most is csak ürügyet keres?"],
    ["tr",26,87,43,"A követük bevallotta, hogy kémkednek nálunk."],
    ["",71,85,27,"A büntetést is vállalják?"]
  ],
  [ // 16. oldal
    ["loud east",2,5,45,"Talán áruló lennél, Rod?"],
    ["",3,21,52,"Megkérdőjelezed a király ítéletét?"],
    ["tl",2,51,48,"A herceg vére van rajta! Szerinted odalopóztak a testéhez…"],
    ["",52,53,46,"…és belemártották a tőrt, hogy háborút szítsanak?"],
    ["",3,70,43,"Badarság. Sorasnak semmi oka a harcra."],
    ["",35,85,60,"Túl élénk a fantáziád, Háború Mestere."]
  ],
  [ // 17. oldal
    ["west",47,2,51,"A kémek ügyét már tisztáztuk a királlyal."],
    ["",37,15,61,"Maga a főbíró kérte Soras segítségét."],
    ["",52,28,46,"A nefilinek elvágják a kereskedelmi utakat."],
    ["",3,41,57,"Titokban vállalnak munkát, hogy ne kelljen adózniuk. Megvannak a levelek."],
    ["west",43,54,55,"És ha idehívnánk az Ezüst Rend főbíráját, ő mit mondana?"],
    ["",65,66,33,"Az igazat."],
    ["tr far",2,86,50,"Bíróság előtt állok, felség? Én csak hírhozó vagyok."],
    ["",57,88,41,"Holnap már a torkunknak ugranak!"]
  ],
  [ // 18. oldal
    ["box dark",51,4,46,"Tudtam, mit készül kimondani a fiam."],
    ["box dark",46,40,52,"Itt egy ilyen mondatért a fejével fizetne."],
    ["east",3,54,49,"Rod okos ember. Szükségünk lesz rá a haditervhez."],
    ["box dark",63,82,34,"Egy hajszálnyit engedett a hurok."]
  ],
  [ // 19. oldal
    ["tl",3,17,51,"Amíg nem kapunk hírt Frostából, nincs általános támadás."],
    ["",3,35,41,"A királyné hamarosan útra kel."],
    ["",45,56,52,"Megerősíti a szövetségünket a jég népével."],
    ["",2,70,53,"A határt viszont ma lezárom. Küldjék ki a gárdát!"],
    ["loud",44,88,54,"Aki átszökik, halott."]
  ],
  [ // 20. oldal
    ["tl",2,14,55,"A szökevények testét a fákra szögezzük. Intő jel lesz a többieknek."],
    ["box dark",59,18,38,"Uther bólintott."],
    ["east",3,29,44,"Én hazatérek. Átadom atyámnak a követeléseidet."],
    ["",3,42,51,"Soras sashadteste melletted áll, felség."],
    ["",52,66,46,"Csak a parancsodra vár."],
    ["tl",22,91,56,"Úgy beszélsz, mintha te lennél a hadvezér."]
  ],
  [ // 21. oldal
    ["fx white",39,7,32,"Döng",-6],
    ["box dark",3,17,55,"Gidion Colt, az építészet mestere. Minden lépését éreztük."],
    ["tl",3,50,45,"A feleségem félnefilin, Uther. Jól tudod."],
    ["",51,54,46,"Semmi köze Prixy terveihez."],
    ["",3,87,44,"Az asztalánál ültél. Etted a levesét."],
    ["",50,89,48,"Most verjem láncra?"]
  ],
  [ // 22. oldal
    ["tl",2,16,50,"Egy gyilkos dührohamát akarod törvénynek álcázni!"],
    ["east",3,33,45,"Vigyázz, Gidion! A királyoddal beszélsz."],
    ["box dark",3,45,54,"Ha Gidion ütésre emeli a kezét, már halott."],
    ["",4,60,48,"Elnézést, felség. Hiába vártunk a tornyok átadásán."],
    ["",51,68,46,"Mennyi arany ment el rájuk?"],
    ["",32,87,65,"Az emberek éheznek. Segítség kell nekik, nem még egy háború!"]
  ],
  [ // 23. oldal
    ["box dark",3,4,37,"A Zsiráf épp rosszkor ásított."],
    ["tl",2,37,48,"Te szóltál neki, hogy üres a kincstár?"],
    ["",52,42,46,"Hogy a nyakunkon az oázisi törlesztés?"],
    ["",57,56,41,"Végzed a munkádat, vagy csak bólintani tudsz?"],
    ["box dark",50,78,47,"Alig bírtam elrejteni a vigyoromat."],
    ["box dark",42,89,55,"De ha így folytatja, Uther megöli."]
  ],
  [ // 24. oldal
    ["west",59,3,39,"Kérlek, mestertársam! Meghallgattunk."],
    ["",34,16,63,"Gondoskodunk róla, hogy a népnek ismét jusson kenyér."],
    ["",60,28,38,"Az Ezüst Rend vérrel és arannyal is fizetni fog."],
    ["box dark",3,66,58,"Peris és Orthea alig győztek félreugrani előle."],
    ["east",3,80,40,"Ez nem helyes. A mágus nemzet egy."]
  ],
  [ // 25. oldal
    ["tl",3,17,54,"Meredy szerint együtt kell élnünk, hogy tisztábbak legyünk."],
    ["box dark",44,30,53,"Először a talpamban éreztem a hangját."],
    ["box dark",3,47,36,"Helas. A Titkok Mestere."],
    ["box dark",3,59,39,"A várost őrző lévák szeme jégkék. Az övé sosem volt az."],
    ["box oracle",32,83,64,"Tudjátok, mi tudott végezni a Bajnokokkal?"]
  ],
  [ // 26. oldal
    ["box oracle",3,4,29,"Ők maguk."],
    ["box oracle",49,24,48,"Mágus ontotta a mágus vérét. Előttük ember az emberét."],
    ["box oracle",3,38,53,"Csak a gyűlölet tartott össze titeket. Egy közös ellenség képe."],
    ["box oracle",39,52,58,"Egy nap eljön. Akkor megbánjátok, hogy egymás ellen fordultatok."],
    ["tl",3,87,44,"Mire gondol, apám?"],
    ["box dark",53,90,44,"Nem tudtam felelni."]
  ],
  [ // 27. oldal
    ["east",3,9,41,"Szép dolog a béke, Christen mester."],
    ["",48,15,49,"Csakhogy Prixyt a saját népéből támadta meg valaki."],
    ["",4,41,38,"Egy ezüsttőrrel."],
    ["",47,43,51,"Amikor lefejezték a merénylőt, ezrek kiáltották…"],
    ["loud",13,65,74,"Vesszen a Lurthea-ház!"],
    ["tr",46,88,52,"Ez a háború nemzedékek óta tart. Könyörgéssel nem állítja meg."]
  ],
  [ // 28. oldal
    ["box oracle",3,15,45,"A gyűlölet olyan, mint a kórság. Megfertőz."],
    ["box oracle",51,18,47,"Ti most fegyvert kovácsoltok belőle."],
    ["box oracle",3,36,55,"De a kardnak nincs hűsége. Aki markolja, azt is megsebzi."],
    ["east",3,49,47,"Fogtál már kardot valaha, Helas?"],
    ["",3,61,57,"Tudod, milyen érzés, amikor a halál hideg acélja a tenyeredbe simul?"],
    ["box dark",52,88,45,"A csuklya alól száraz kacaj hallatszott."]
  ],
  [ // 29. oldal
    ["west",47,3,50,"Az én dolgom, hogy minden mágus tudást kapjon."],
    ["",48,16,49,"Hogy felelős polgárként lépjen ki az iskolából."],
    ["",3,24,44,"Ha én is feladom a reményt, ki marad…"],
    ["east",2,36,43,"Megértem, mester."],
    ["",4,49,55,"De az első vért már kiontották."],
    ["west",49,65,41,"Asszonyi szív."],
    ["",36,82,61,"Egy asszony mindig az érzéseit követi. Talán most én is a bosszúmra hallgatok."]
  ],
  [ // 30. oldal
    ["east",3,3,45,"De nem csak a fiamért indítom ezt a háborút."],
    ["",4,15,53,"Helyreállítom a világ rendjét. Bármi áron."],
    ["box oracle",53,30,44,"Vigyázz az érzésekkel és a vágyakkal. Megmérgezik a szívedet."],
    ["box dark",3,54,45,"Uther még a Titkok Mesterét is megmosolyogta."],
    ["tr",22,83,46,"Remélem, világos volt a parancs."]
  ],
  [ // 31. oldal
    ["box dark",3,3,42,"A király döntött. A többit ránk hagyta."],
    ["box dark",52,17,45,"A számokat, a törvényeket. Az éhezőket."],
    ["box dark",54,48,43,"Orthea még egyszer visszanézett."],
    ["box dark",38,67,58,"Megvártam, míg az utolsó léptek is elhalnak."]
  ],
  [ // 32. oldal
    ["box dark",3,3,38,"Most az én kezem remegett."],
    ["",57,15,39,"Menned kell."],
    ["tl",4,44,31,"Tessék?"],
    ["tr",47,44,50,"Szedd össze a holmidat. Kijárom, hogy a királynéval mehess északra."],
    ["",3,60,54,"Hasznát veszed majd annak, amit az elmúlt évben mellettem tanultál."],
    ["",53,81,44,"Bízom benned, fiam. De itt nem maradhatsz."]
  ],
  [ // 33. oldal
    ["",3,11,52,"Valestera égni fog ebben a háborúban."],
    ["east",3,26,38,"Szeretlek, fiam. Te vagy a családunk jövője."],
    ["",3,40,48,"Nem akarlak elveszíteni."],
    ["box dark",53,88,44,"Addig öleltem, amíg újra egyenletesen nem lélegzett."]
  ],
  [ // 34. oldal
    ["tl",2,22,47,"Megteszem, apám. De hogy hagyjalak itt ezekkel a viperákkal?"],
    ["",51,24,46,"A király is idegenként nézett rád. Én is féltelek."],
    ["",4,55,45,"Engem sose félts."],
    ["tl",52,54,45,"Johanna elvégzi a feladatát…"],
    ["",3,67,38,"…és akkor újra én diktálok a királynak."]
  ],
  [ // 35. oldal
    ["west",46,3,51,"Irigylem a nővéremet. Ő elbúcsúzhatott anyánktól."],
    ["",44,15,53,"Ha most elindulok északra…"],
    ["",3,43,59,"…félek, hogy mire visszatérek, késő lesz."],
    ["tr",36,69,62,"Anyád a legmakacsabb mágus a világon."],
    ["",3,80,54,"Még sokáig velünk lesz. Írj neki, amint Frostába érsz."],
    ["",59,90,38,"De csak a jóról, fiam."]
  ],
  [ // 36. oldal
    ["west",47,8,47,"Értettem, apám."],
    ["fx white",7,32,28,"Kopp",-7],
    ["fx white",68,40,23,"Kopp",4],
    ["box dark",3,52,32,"Imádkoztam."],
    ["box dark",3,77,39,"Még nem ment le a nap."],
    ["box dark",50,88,47,"De a háborút már nem lehetett megállítani."]
  ]
];
