// A buborékok helye és szélessége az oldal százalékában.
const lilly4Alt = [
  "Egyetlen tollvonás. Lilly aranytollának hegyén korona rajzolódik ki. Alatta Johanna és Olivia, köztük elszakított kék selyem és egy ezüstolló.",
  "Ered vértje az erkélyajtónál áll. A nyári napfényben Lilly és Ered megcsókolják egymást. Lilly diadalmasan felnevet.",
  "Ered halkan kérdez. Lilly hátraveti a fejét és nevet. Az ágy faragott támlájának dőlve felidézik, hogyan beszélt Lilly valaha az udvarban.",
  "Ered bókjára Lilly szeme összeszűkül. Emlékében a kapitány hátat fordít neki, és Mangus gyaloghintaját követi. Lilly ökölbe szorítja a kezét.",
  "Lilly emlékezteti Eredet, kinek köszönheti a rangját. A férfi felidézi a Völgyet építő Benjamin Lurthea és Rebeka királynő történetét.",
  "Lilly megemeli Ered állát. A férfi félrenéz. Az asszony kérdés nélküli engedelmességet követel. Ered végül beleegyezik.",
  "Lilly Ered mellkasához hajtja a fejét. A férfi szíve egyre hevesebben dobog a tenyere alatt. Veríték gyöngyözik a homlokán.",
  "Lilly parancsot ad Erednek. Alkonyatkor katonák viszik Mangus koporsóját a várkapu felé. A kocsmai gyilkosság tanúja visszanéz az ajtóból.",
  "Ered meglepetten felkapja a fejét. Lilly maga elé képzeli a palota alatti útvesztőben bolyongó katonát.",
  "Egy fiola méreg és súlyos láncok. Lilly képzeletében a katona az ő árnyékában térdel. Az asszony arca egy ezüsttükörben.",
  "Lilly Eredet figyeli, majd a saját arcával találkozik a tükörben. A férfi kérdésére egy régi mosoly jut eszébe.",
  "Sebastian a kertésszel beszélget. Éjszaka aranytollal ír a gyertyafényben. Lilly az ajtóból figyeli a holdfényben ülő férjét.",
  "Sebastian a holdfényben egy távozó férfi után néz. Az ifjú Lilly a kezét fogja, mögöttük a megálmodott Oázis. A jelenben egy könny hull Ered vállára.",
  "Sebastian hadba vonul. A csatatéren Lilly a letakart halottak között keresi. Hamuban, fehér virágszirmok között hever a herceg törött rubintűje.",
  "Lilly közli a hírt Colttal. Egy könnycsepp fut le a férfi arcán. Az istenek kertjében Sebastian egy férfi kezét fogva sétál.",
  "Ered Lilly vállát fogja. Lilly az ablak felé fordul. Amikor felel a férfi kérdésére, szemében aranykorona tükröződik.",
  "Ered az apjáról beszél. Lord Dén a lángoló oltár mellett áll. Tűzmágusai felgyújtanak egy házat. Lilly visszafojtja a mosolyát.",
  "Ered házasságról kérdezi Lillyt. Porsha az ajtóban meghajol. A kapitány a takaró mögé bújik, Lilly még egyszer emlékezteti a parancsra.",
  "Porsha feltűzi Lilly haját. A kertben az asszony a selyemruhájával legyezi magát. A szolgálólány egy babonát mesél. Vörös hold és kék nap ragyog az elképzelt őszi táj fölött.",
  "Lilly megáll a függőkertek és vízesések fölé emelkedő palota előtt. Eszébe jut a kalózkapitány. A tornyok a szemében tükröződnek.",
  "A lépcsőn Lilly és Porsha szembetalálkozik Roddal és egy vörös hajú nővel. Rod kezet csókol. Lilly a nőt figyeli.",
  "Johanna vörös és kék bársonyban pukedlizik. Arany nyakpántján állatok vesznek körül egy koronát. Porsha elámul.",
  "Lilly megemlíti Ivan Thodort. Rod felvonja a szemöldökét. A kopasz Ivan előtt egy korona képe sejlik fel. Lilly témát vált.",
  "Johanna apja mellett áll. Lilly a bársony virágait csodálja. Johanna az ujjával követi a kék szirmokat.",
  "Lilly Olga betegségéről kérdez. A sagari asszony párnákon fekszik. Apa és lánya összenéznek, Rod átkarolja Johannát.",
  "Lilly Johanna haját figyeli. A vörös haj a főnixkirálynőket idézi. Rod tiltakozik. Johanna ujjai között láng lobban.",
  "Lilly meglepetten hallja, hogy Johanna tűzmágus. Drogonia kohói körül női mágusok dolgoznak. Johanna az ősz színeiről mesél.",
  "Lilly óva inti Johannát a Vörös Erdőtől. A lány varangyembereket, szitakötőtündéreket és apró népeket idéz fel.",
  "Rod elköszön. Lilly és Porsha a rézveretes felvonóba lépnek. A szolgálólány megnyomja a nyolcas gombot.",
  "Lilly maga elé képzeli a magányos Ginervát, a vörös hajtól rettegő Uthert és Seneca háborúját. Johanna gyertyafényben.",
  "Porsha a felvonóban marad. Lilly sikolyt hall. Gyors léptekkel indul a nyitott ajtónál kuncogó szolgálók felé.",
  "Heralda szakadt szoknyáját markolva kirohan. Lilly a lánya arcában Mangusét látja, és hátrahőköl. Heralda meg sem áll.",
  "Lilly elküldi a szolgákat, és bevágja az ajtót. Olivia a padlón térdel a feldúlt szobában, és kék selyemfoszlányokat ölel magához.",
  "Ezüstolló csillan a kék selyem cafatjai között. Olivia az anyjának mutatja szétvágott kedvenc ruháját. Lilly rászól.",
  "Lilly térdre ereszkedik és megsimítja a lánya haját. Olivia ujjai még szorítják az elszakított selymet. Lilly közelebb hajol.",
  "Olivia elmosolyodik, majd anyja szemébe néz. Lilly megdermed. Heralda mögött újra Mangus arca dereng fel.",
  "Lilly és Olivia rendet raknak. A könyvek a helyükre kerülnek, Olivia az üvegcséit rendezgeti. Lilly kígyóbőr cipőt csúsztat a szekrénybe.",
  "Olivia vállat von. A herceget idézi fel, amint egy esőverte ablakon bámul kifelé. Lilly figyelmesen hallgatja.",
  "Lilly végigsimít az ágytakaró hímzésén. Danzoo Thomas temetésén lehajtja a fejét. Liona a vállára teszi a kezét. Lilly csendre inti Oliviát.",
  "Hilda titkot súg Olivia fülébe. Két bölcsőt látunk, majd Danzoo Valkűr királyt az öröklési törvénnyel. Olivia dacosan felnéz.",
  "Lilly a kezébe fogja Olivia kezét. Limpia királynői mögött szétszakadnak a láncok. Egy aranytoll fekete vonalat húz a pergamenre.",
  "Olivia megérti, mit vár tőle az anyja. Elképzeli a felnőtt Danzoot koronával a fején. Mellette üres a másik trón. Lilly megsimítja a lánya arcát.",
  "Olivia elszántan felel. Lilly arcon csókolja. Egy sakktáblán az anya keze az elefántcsont vezért mozdítja, mellette aranytoll és kék selyem."
];

const lilly4Lettering = [
  [],
  [ // 1. oldal
    ["box",3,2,47,"Limpia, az Isteni Birodalom.<br>2210, a második nyár."],
    ["box dark",47,17,50,"Már az első házasságom alatt is erről álmodoztam."],
    ["box dark",3,49,40,"Hogy Ered így akarjon engem."],
    ["box dark",48,53,49,"Ehhez a Büszkeségek Völgyének úrnőjévé kellett válnom."],
    ["box dark",3,83,42,"Mangus ma a föld alá kerül."],
    ["box dark",52,91,45,"Én pedig szabad vagyok."]
  ],
  [ // 2. oldal
    ["tl",3,16,50,"Nem fél az úrnőm, hogy meghallják?"],
    ["west",51,28,47,"Hadd hallja a világ az üvöltésemet!"],
    ["",3,42,45,"Elég drámai lettél az évek alatt."],
    ["tr",42,63,55,"Fel kellett vennem a nemesek modorát, ha túl akartam élni közöttük."],
    ["",3,75,31,"Régen nem így beszéltél?"],
    ["west",63,79,35,"Szajha koromban? Akkor mindent elnéztek nekem."]
  ],
  [ // 3. oldal
    ["west",52,21,45,"Most is ragyogó vagy."],
    ["box dark",3,24,44,"Most."],
    ["box dark",3,35,28,"És azokon az éjszakákon?"],
    ["box dark",39,53,58,"Istállókban, elhagyott házakban kerestem valakit, aki mellett megérem a reggelt."],
    ["box dark",3,72,55,"Te csak mentél Mangus után."],
    ["box dark",47,87,50,"Akkor rám se néztél, Ered."]
  ],
  [ // 4. oldal
    ["tl",3,14,55,"Ha nem dicsérlek annyit a király előtt, ma se lenne rangod, Ered Dandarion."],
    ["",54,37,43,"A Völgy a Lurthea-ház ősi fészke. Nem adománybirtok."],
    ["",53,53,44,"Benjamin Lurthea építette, miután feleségül vette Rebeka királynőt."],
    ["",3,69,39,"Honnan tudod?"],
    ["tr",32,91,65,"Apám minden ház történetét a fejembe verte."]
  ],
  [ // 5. oldal
    ["tl",3,17,48,"Minden szavam szent."],
    ["",62,19,35,"Ismételd meg!"],
    ["east",3,33,40,"Minden szavad szent."],
    ["",3,68,52,"Nem lázadsz a döntéseim ellen."],
    ["",3,76,42,"Végrehajtod őket, kérdés nélkül."],
    ["east",3,92,38,"Nem lázadok."],
    ["",47,90,49,"Engedelmeskedem."]
  ],
  [ // 6. oldal
    ["br",3,8,32,"Helyes."],
    ["tr",3,34,51,"Ha elárulsz, a saját kezemmel veszem a véredet."],
    ["fx white",3,54,30,"Dobb",-5],
    ["fx white",62,64,33,"Dobb",7],
    ["box dark",3,69,48,"Ismertem ezt a ritmust."],
    ["box dark",3,88,27,"A félelemét."],
    ["",32,92,37,"Értettem."]
  ],
  [ // 7. oldal
    ["tr",3,20,55,"Estére szedd össze az embereidet."],
    ["",44,37,53,"Vigyétek haza Mangust a Völgybe. Hajítsd a földbe."],
    ["",3,53,49,"Nem akarok papot, szertartást, siratást."],
    ["",3,69,39,"A katonát, aki elárult a királynak, hagyd itt."],
    ["",55,89,42,"Ő velem marad."]
  ],
  [ // 8. oldal
    ["west",48,6,46,"Mire készülsz vele?"],
    ["west",56,31,41,"Az nem a te gondod, Ered."],
    ["",3,49,46,"Tedd, amit mondtam!"],
    ["box dark",3,63,52,"Azt suttogják, a palota alatti labirintusban még a visszhang is a falakba szorul."],
    ["box dark",55,86,42,"Ha ott hagynám, sosem látnám az arcát, amikor megérti."]
  ],
  [ // 9. oldal
    ["box dark",53,4,44,"A méreg túl gyors. A fájdalomnak is vége szakad."],
    ["box dark",42,27,55,"Olyan börtönt akartam neki, amihez lánc sem kell."],
    ["box dark",3,54,49,"Éljen. Lássa minden áldott nap, ki vagyok."],
    ["box dark",51,65,46,"És hogy belőle mi maradt."],
    ["box dark",3,86,33,"Az árnyékom."]
  ],
  [ // 10. oldal
    ["tl",3,14,55,"Piszkosul nagy szerencséd van. Ha nem lennél ennyire tökéletes…"],
    ["box dark",3,27,27,"Elhallgattam."],
    ["box dark",37,42,60,"Úgy használtam, ahogy engem használtak."],
    ["east",4,53,34,"Mindig olyan szemmel nézel rám…"],
    ["",44,69,53,"Mintha nem is engem látnál."],
    ["",3,78,31,"Valóban."],
    ["",56,89,42,"Néha az első férjemet látom benned."]
  ],
  [ // 11. oldal
    ["",3,2,29,"Sebastian Sermant."],
    ["",3,24,49,"A szeme mindig mosolygott."],
    ["",53,26,44,"Mindenkiben talált valami jót. És komolyan is gondolta."],
    ["",3,39,39,"Éjjelente dalolt és történeteket írt."],
    ["",51,56,46,"Nála jobb királyt nem hordott hátán a föld."],
    ["",3,84,48,"Eleinte még próbáltam elcsábítani."],
    ["",54,87,43,"Aztán megértettem, mit titkol."]
  ],
  [ // 12. oldal
    ["",52,3,45,"Egy férfira vágyott. Olyan erős kezekre, mint a tieid."],
    ["",3,17,48,"Valakire, aki átöleli és megvédi a világtól."],
    ["",3,48,42,"Ugyanazt kereste, amit én."],
    ["",48,53,49,"Kértem, szökjünk az Oázisba. Ott azt szerethetjük, akit akarunk."],
    ["box dark",3,72,35,"Azt kívántam, bárcsak megtalálná azt az embert."],
    ["box dark",52,91,45,"De ő a családját választotta."]
  ],
  [ // 13. oldal
    ["box dark",3,3,33,"A hűsége vitte a halálba."],
    ["",3,28,42,"Napokig kerestük a csatatéren."],
    ["",48,37,49,"Annyi arcot mutattak nekem… Egyik sem volt az övé."],
    ["",49,50,48,"Mondtam nekik, hogy milliárdok közül is felismerném."],
    ["box dark",3,65,55,"Végül egy halom holttest alatt találták meg."],
    ["box dark",3,82,37,"Abból a gyönyörű arcból…"],
    ["box dark",56,91,41,"…semmi sem maradt."]
  ],
  [ // 14. oldal
    ["box dark",3,2,47,"A családból csak a fivére tudta, mire vágyott Sebastian."],
    ["box dark",43,23,54,"Amikor elmondtam neki, még a jéghideg Colt is sírt."],
    ["",3,38,34,"A lelke végre nyugalomra lel."],
    ["",3,70,44,"Az istenek kertjében rátalál arra a szerelemre…"],
    ["",45,87,52,"…amire itt sosem kapott engedélyt."]
  ],
  [ // 15. oldal
    ["tr",48,17,49,"Colt lett az örökös?"],
    ["west",57,31,40,"Saját bánatára. Sose vágyott a rangra."],
    ["",3,41,50,"De valamire ráébresztett."],
    ["",63,53,34,"Én még életemben akarom, amire vágyom."],
    ["tl",3,68,42,"És mi lenne az?"],
    ["",3,78,29,"Hatalom."],
    ["",42,91,55,"Hatalom mindenek felett."]
  ],
  [ // 16. oldal
    ["tl",3,14,43,"Úgy beszélsz, mint az apám."],
    ["tr",52,17,45,"És milyen ember az apád?"],
    ["",3,27,32,"Acélból van. Igazi harcos."],
    ["",43,40,54,"A családjáért mindent megtesz. Senkitől sem fél."],
    ["box dark",3,52,43,"Lord Dén az ellenségeit a Tűzisten oltárán égeti el."],
    ["box dark",49,65,48,"Aki nem fizet adót, annak a házát gyújtatja fel."],
    ["tl",3,89,61,"Erős embernek hangzik. Mint a néhai férjem."]
  ],
  [ // 17. oldal
    ["tl",3,14,55,"És te… nem akarsz újra férjhez menni?"],
    ["east",3,28,42,"Elég volt a férfiakból, Ered."],
    ["",47,41,50,"Legutóbb is csak elvette az eszem a szerelem."],
    ["tr",4,60,55,"Úrnőm, vége a tanóráknak. A lányai várják."],
    ["",63,64,31,"Köszönöm."],
    ["tr",32,86,65,"Ne feledd, amit beszéltünk, Ered tiszt. Estére álljatok készen az indulásra."]
  ],
  [ // 18. oldal
    ["box dark",3,18,53,"Vörös és zöld selyem. Már megint úgy égett a bőröm."],
    ["west",68,30,30,"Mikor lesz vége ennek a hőségnek?"],
    ["tl",3,44,55,"Holnap a napforduló, úrnőm. Belépünk a harmadik nyárba."],
    ["",57,57,40,"Ideje volt, Porsha."],
    ["tl",3,68,51,"Azt beszélik, a Tűz Istene se akar lemaradni a háborúról."],
    ["",41,85,56,"Babona. Az ősz vörös holdja elhozza a kék napot. Akkor lehűlnek a kedélyek."]
  ],
  [ // 19. oldal
    ["box dark",49,3,48,"Gyűlöltem az isteneket azért, amit velünk tettek."],
    ["box dark",3,39,50,"A palotájuktól mégis minden alkalommal elállt a lélegzetem."],
    ["box dark",53,55,44,"A második férjem kalózkapitány volt."],
    ["box dark",3,71,49,"Tőle tanultam meg, hogy a lopáshoz türelem kell."],
    ["box dark",8,92,88,"Én pedig az egészet akartam. Minden kövét. Minden titkát."]
  ],
  [ // 20. oldal
    ["box dark",3,3,46,"Félúton mind a négyen megtorpantunk."],
    ["box dark",41,39,56,"Rod Thodor. Tegnap még a könnyeit nyelte, amikor elvonult."],
    ["tl",3,67,31,"Mester."],
    ["tr",66,69,31,"Úrnőm."],
    ["box dark",58,83,39,"De ki ez a nő?"]
  ],
  [ // 21. oldal
    ["box dark",3,4,32,"Előbb engem mért végig."],
    ["box dark",56,32,41,"Aztán úgy pukedlizett, hogy Porshának a lélegzete is elakadt."],
    ["box dark",3,46,39,"A nyakában vadak jártak körbe egy koronát."],
    ["box dark",52,58,45,"Ugyanolyan ragadozó, mint én."],
    ["tr",37,87,60,"Hadd mutassam be a lányomat, Johanna Thodort."]
  ],
  [ // 22. oldal
    ["tl",3,14,60,"Valódi szépség! A bátyját, Ivan Thodort jól ismerem."],
    ["",3,38,39,"Becsületes és… kedves ember."],
    ["west",52,31,45,"Ismeri a kopasz bátyámat? Mégis honnan?"],
    ["box dark",37,51,55,"Tudom, mennyire megvet téged."],
    ["box dark",4,64,59,"Szerinte miattad nem került még korona a Thodorok fejére."],
    ["west",55,76,42,"A második férjemmel sokfelé jártunk."],
    ["",36,91,61,"Hová sietnek ennyire?"]
  ],
  [ // 23. oldal
    ["tl",3,19,57,"A királyi irodából jövünk. Johanna lakosztályt kapott a háború idejére."],
    ["tl",3,50,45,"Remélem, szomszédok leszünk!"],
    ["",49,55,48,"A szolgálóimnak is megtaníthatná, mit művelt ezzel a ruhával."],
    ["west",57,70,40,"A fonás az én munkám."],
    ["",3,89,46,"Anyámtól tanultam."]
  ],
  [ // 24. oldal
    ["west",59,3,38,"Hallottam édesanyjáról. Úgy sajnálom."],
    ["",3,16,56,"Gondolom, a betegsége miatt maradt otthon."],
    ["",46,31,51,"Remélem, Sagar katonái megvédik, ha a háború bekopogtat."],
    ["box dark",3,63,51,"Egyetlen pillantás. Valamit titkolnak."],
    ["tl",34,90,63,"Olga erős asszony. Megvár minket, amíg ez véget ér."]
  ],
  [ // 25. oldal
    ["tl",3,16,51,"Ez a vérvörös haj… Akár a főnixkirálynőké."],
    ["",48,35,49,"Mondja, Rod, volt valaha Heart a családjukban?"],
    ["west",61,51,36,"Nem tudok róla, hölgyem."],
    ["",3,65,56,"Remélem, nem szennyezi a vérünket az a gőgös népség."],
    ["tl",3,87,61,"A lányomat a tűz erejével áldották meg az istenek. Az festhette ilyenre a haját."]
  ],
  [ // 26. oldal
    ["west",56,3,41,"Egy tűzmágus hölgy? Ilyen ritkaság Valesterában!"],
    ["",4,19,45,"Drogoniában még élnek néhányan."],
    ["",43,32,54,"Arkanória gépeinek rabságában. Szörnyű dolog a szolgasor."],
    ["west",54,68,43,"Én szeretem a tűz színeit. Főleg ősszel."],
    ["",26,88,71,"Olyankor érzem igazán, hogy együtt lüktet a szívem a vidékkel."]
  ],
  [ // 27. oldal
    ["west",52,3,45,"A Vörös Erdőt azért kerülje. Sarlatánok tanyája."],
    ["",3,17,45,"Apám már elvitt oda egyszer."],
    ["",3,30,40,"Csodás lények lakják."],
    ["",46,54,51,"Varangyemberek, szitakötőtündérek… Még apró népekkel is találkoztunk."],
    ["tr",50,84,47,"Ők nem a hegyekben élnek?"],
    ["tl",3,90,46,"Az erdő sok titkot őriz, úrnőm."]
  ],
  [ // 28. oldal
    ["tl",2,16,58,"Sietnünk kell. Egy sagari küldött várja a lányomat."],
    ["tr",4,44,46,"Viszontlátásra, Rod."],
    ["fx white",3,59,33,"Katt!",-7],
    ["east",2,77,29,"Porsha, tudj meg mindent Johannáról."],
    ["",9,91,88,"Milyen a viszonya az apjával? És főleg… hogyan néz rá a király?"]
  ],
  [ // 29. oldal
    ["box dark",53,3,44,"Úgy hírlik, Ginerva már hónapok óta egyedül alszik."],
    ["box dark",3,23,47,"Erre játszol, Rod?"],
    ["box dark",56,33,41,"Uther retteg a vörös hajú nőktől."],
    ["box dark",3,46,43,"Én tudom, miért."],
    ["box dark",52,54,45,"Az apja kiirtotta a tűz népét."],
    ["box dark",3,65,56,"Uthernek a vörösről a vérszag jut eszébe."],
    ["box dark",52,83,45,"De talán éppen Johanna lesz az, aki ezt elfeledteti vele."]
  ],
  [ // 30. oldal
    ["box",3,3,37,"A nyolcadik emelet.<br>Királyi lakosztályok."],
    ["loud",3,31,39,"Malacka!"],
    ["",46,46,51,"Egy büdös malac vagy! Takarodj a szobámból!"],
    ["fx white",3,61,44,"Kopp kopp",-7],
    ["loud",3,78,49,"Bolond vagy, Heralda!"],
    ["box dark",47,90,50,"A szolgák az ajtónál kuncogtak."]
  ],
  [ // 31. oldal
    ["box dark",3,3,33,"A haját megtépték. A ruhája elszakadt."],
    ["box dark",56,20,41,"Úgy kapkodta a levegőt, mint…"],
    ["box dark",35,42,30,"Mangus."],
    ["box dark",53,54,44,"Hátráltam egy lépést. A saját lányom elől."],
    ["tl",3,65,52,"Mégis mit képzelsz, hová mész?"],
    ["box dark",5,89,46,"Válaszra se méltatott."]
  ],
  [ // 32. oldal
    ["west",41,2,54,"Maguk pedig min kacarásznak?"],
    ["",3,17,56,"Dolgukra, mielőtt végleg elveszem a kedvüket a nevetéstől!"],
    ["fx white",58,35,39,"Bamm!",-8],
    ["box dark",3,50,42,"Odabent minden a földön hevert."],
    ["box dark",39,88,58,"Olivia úgy ringatta azt a rongyot, mintha valami élőt veszített volna el."]
  ],
  [ // 33. oldal
    ["",3,3,40,"Heralda tette!"],
    ["east",3,25,48,"A kedvenc ruhám… Darabokra vágta!"],
    ["",3,45,43,"Csak mert ő sosem férne bele!"],
    ["",45,54,52,"Ha nem Lurtheának születik, már rég egy disznóólban rohadna!"],
    ["west loud",64,73,34,"Olivia!"]
  ],
  [ // 34. oldal
    ["tl",3,24,48,"Ne süllyedj az ő szintjére."],
    ["",50,30,47,"Ha sírsz, máris megadtad neki a győzelmet."],
    ["",3,43,35,"Legközelebb nézz a szemébe."],
    ["",47,54,50,"Mondd meg neki, hogy annyi selymet vághat szét, amennyit akar…"],
    ["tl",3,86,54,"…sosem lesz olyan ragyogó, mint te."]
  ],
  [ // 35. oldal
    ["west",51,8,46,"Te sem szereted őt, anyám?"],
    ["",3,33,35,"Szeretem…"],
    ["",57,39,40,"Csak másként."],
    ["box dark",48,62,49,"Valahányszor Heraldára nézek, az apját látom."],
    ["box dark",3,76,29,"Hazudtam."],
    ["box dark",28,91,69,"Mindennap próbára tesznek vele az istenek. Mindennap elbukom."]
  ],
  [ // 36. oldal
    ["tl",3,15,51,"Szedd össze magad. Segíts rendet tenni."],
    ["",49,30,48,"Fontos feladatom van számodra."],
    ["box dark",3,38,44,"Egy darabig csak a réz gyertyatartók csörrentek."],
    ["west",54,53,43,"A hercegről lesz szó?"],
    ["west",51,78,46,"Igen. Danzoo Lurtheáról."],
    ["",3,90,45,"Szép fiú, nem igaz?"]
  ],
  [ // 37. oldal
    ["tl",3,22,32,"Fura."],
    ["tr",59,22,34,"Fura?"],
    ["",53,38,44,"Csak bámul maga elé, mint aki nincs is ott."],
    ["",3,55,51,"Szótlan. Bátortalan."],
    ["tl",3,84,53,"Se apám ereje, se Uther szigora nincs meg benne."],
    ["",60,88,37,"Az anyjára ütött. Olyan… gyenge."]
  ],
  [ // 38. oldal
    ["west",62,4,35,"Nemrég vesztette el a bátyját."],
    ["",3,16,43,"Most meg ő a trónörökös."],
    ["",3,40,55,"Talán nincs kivel megosztania ezt a terhet."],
    ["",44,65,53,"Ott van neki a dilis nővére…"],
    ["tr",3,88,48,"Ne beszélj így! A falnak is füle van."],
    ["",55,90,42,"Különben is ikrek. Nem a nővére."]
  ],
  [ // 39. oldal
    ["",3,15,51,"Hilda azt mondta, Liona két perccel előbb született."],
    ["",27,39,70,"Ha az a törvény nem a férfiakat védené, most ő lenne az örökös."],
    ["",3,50,37,"Szóval mégis a nővére."],
    ["box dark",54,63,43,"Hilda mindig is pletykás dajka volt. Még szerencse."],
    ["west",60,77,37,"Miért gyűlölnek minket csak azért, mert nőnek születtünk?"],
    ["",3,90,42,"Ez nem igazságos!"]
  ],
  [ // 40. oldal
    ["tl",3,19,51,"Tizenöt éves vagy, és tisztábban látsz, mint bárki itt az udvarban."],
    ["",58,22,39,"Uther és a hozzá hasonlók félnek tőlünk."],
    ["",3,36,35,"Tudják, hogy túlnőhetünk rajtuk."],
    ["",53,61,44,"Ahogy Limpia nagy királynői. Ezért kötnek gúzsba a törvényeikkel."],
    ["",3,76,45,"Ha újra nő ülne a trónon…"],
    ["",45,89,52,"…egyetlen tollvonással eltörölhetné ezt az igazságtalanságot."]
  ],
  [ // 41. oldal
    ["west",55,3,42,"Vele kellene lennem, ugye? Ő lesz a király."],
    ["",3,20,58,"Ha belém szeret, talán Uther is megfeledkezik a frostaiaknak tett ígéretről."],
    ["",48,36,49,"Ha összeházasodunk…"],
    ["",3,51,48,"Akkor örököst adsz neki."],
    ["tl",3,84,50,"Mimi még gyerek. Heralda pedig… haszontalan."],
    ["",55,86,42,"Egyedül te segíthetsz rajtunk."]
  ],
  [ // 42. oldal
    ["west",69,3,29,"Megteszem, anyám."],
    ["",3,18,42,"Mindent megteszek."],
    ["box dark",3,32,28,"Elhitte."],
    ["box dark",52,55,45,"Hogy ő az egyetlen, aki megmentheti a családunkat."],
    ["box dark",51,84,46,"Már a következő lépésemet terveztem."]
  ]
];
