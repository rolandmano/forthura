// A buborékok helye és szélessége az oldal százalékában.
const thorosAlt = [
  "Thoros az ablaküveghez hajol. Az üvegben a lebegő palota tükröződik. A párkányon két tallér és egy búzakalász.",
  "A Völgy háztetői fölött fénylik az Isteni Birodalom. Egy padlásszobában lovagi kesztyű, bor és vörös szivacs hever a mosdótálnál.",
  "A dézsában ülő Dandarion borral a kezében nevet. A karcsú, félmeztelen Thoros vörös szivaccsal mossa a vállát, majd csendre inti.",
  "Pofa tallérokat számol. Thoros emlékeiben a félszemű Edmund kenyeret nyújt felé a hóban, majd kezet ráz a bíbor kabátos, tollas kalapú Patkánnyal.",
  "Thoros a piszkos üvegen át az Isteni Birodalmat nézi. A lebegő kastély fénye visszaverődik a szemében.",
  "Dandarion Thoros felé nyújtja a kezét. A rongyból hulló cseppek csillagokká változnak. Egy pillanatra ketten sétálnak Shinra homokján.",
  "Thoros dühösen visszafordul. Ered felcsatolja a vértjét. Lehajtott fejjel lép ki az ajtón.",
  "Thoros egyedül ül az ágy szélén. Maga elé képzeli Lord Dént és a sivatagban vágtató bérgyilkosokat. Odakint megnyikordul egy deszka.",
  "Holden Thodor széles vállán sötét köpeny lobban, ahogy belép. Thoros felszegi az állát.",
  "A páncél a földre zuhan. Thoros a hadvezér válla felé nyúl, de Holden elkapja a csuklóját, és az arcába hajol.",
  "Thoros a hadvezér szemébe néz. Holden ujjai szétnyílnak, a tekintete megrebben. Thoros halványan elmosolyodik.",
  "Kialszik a gyertya. Holden szó nélkül távozik. Thoros az ágyon fekszik a holdfényben. Egy könnycsepp fut le az arcán.",
  "Reggel Thoros a csuklóját masszírozza. Felidézi Holden csókját és Edmund intelmét. Az asztalon néhány aranytallér csillan.",
  "A forró utcán idegenek érkeznek a temetésre. Thoros Daran Gialsik lakomájára gondol, majd megáll a régi pékségnél.",
  "Johanna pultján két sorban tíz kenyér sorakozik. Thoros elképed az új áron, az idős asszony a kötényét gyűrögeti.",
  "Thoros előveszi a pénzét. Miközben Johanna a kemencéről beszél, ökölbe szorítja a kezét, majd kenyér nélkül távozik.",
  "Thoros megáll a palota alatt. Tekintete megkeményedik. Bezárja az ajtót, és a sötét szobában várja az estét."
];

const thorosLettering = [
  [],
  [ // 1. oldal
    ["box",3,2,43,"Limpia, a Völgy.<br>2210, a második nyár."],
    ["box dark",3,39,45,"Magam fizetem a szobát a Sárpatak utcában."],
    ["box dark",54,55,43,"Ha kiderülne, miből, a fejemet vennék."],
    ["box dark",3,89,57,"Hetente kétszer feljön hozzám az Aranysereg egyik tisztje."]
  ],
  [ // 2. oldal
    ["box dark",3,23,49,"Lord Dandarionból ma is dől a bor szaga."],
    ["box dark",46,55,51,"A fürdetéshez azért ragaszkodik. Mindig ugyanazzal a szivaccsal."],
    ["",3,85,40,"Csendesebben, uram!"],
    ["tl",47,85,51,"Itt a falaknak fülük is van, szájuk is. Egy szó, és mindketten a vérpadon végezzük."]
  ],
  [ // 3. oldal
    ["box dark",3,3,44,"Most Pofa szerzi nekem a vendégeket."],
    ["box dark",3,20,47,"Tizennégy éve egy félszemű csavargó hozta az elsőt."],
    ["west",51,37,46,"Csak add meg nekik, amit akarnak, fiú."],
    ["",51,51,46,"Meleg ágy, teli has. Hálás leszel érte, ha jön a fagy."],
    ["box dark",3,81,48,"Edmund addig árult, amíg meg nem szedte magát. Aztán eltűnt."],
    ["box dark",53,85,44,"Talán megint a Patkánnyal üzletel Kincs Városban."]
  ],
  [ // 4. oldal
    ["box dark",3,3,37,"Gyerekként, ha az utcán összevertek…"],
    ["box dark",3,17,37,"…a fagyos kőről csak néztem fölfelé."],
    ["box dark",3,35,38,"Azt hittem, egyszer értem jönnek onnan az angyalok."],
    ["box dark",3,59,36,"Most az urak jönnek."],
    ["box dark",43,61,54,"Fizetnek, hogy az ágyamban egy órára istennek érezhessék magukat."]
  ],
  [ // 5. oldal
    ["bl",3,2,47,"Csodálatos vagy…"],
    ["tl",3,28,49,"Ha tehetném, neked adnám a csillagokat."],
    ["",56,31,41,"Lennél a társam?"],
    ["",4,64,43,"Messze innen, a Shinra sivatagban…"],
    ["",53,85,44,"Ott tisztelik az ilyen szerelmet."]
  ],
  [ // 6. oldal
    ["east",3,3,32,"Bolondnak néz, uram?"],
    ["tl",50,14,48,"Ön Ashay örököse! Lord Dén már a határ előtt lefejeztetne."],
    ["tl",3,49,44,"Én fizetném az utat…"],
    ["tr",54,49,43,"Találkozzunk legközelebb."],
    ["box dark",47,85,50,"Ilyenkor úgy festett, mint egy kisfiú, aki katonának öltözött."]
  ],
  [ // 7. oldal
    ["box dark",54,4,43,"És ha Shinrában tényleg szabadok lehetnénk?"],
    ["box dark",3,33,35,"Lord Dén elől?"],
    ["box dark",48,56,49,"A bérgyilkosai a sivatag túlsó végén is utolérnének."],
    ["fx white",1,72,32,"Nyikk…",-12]
  ],
  [ // 8. oldal
    ["box dark",3,3,39,"Mentát éreztem. Aztán bőrt és fegyverolajat."],
    ["box dark",52,33,45,"Egy pillanatra elfelejtettem levegőt venni."],
    ["tr",3,43,43,"Te lennél az a fiú?"],
    ["tl",3,82,43,"Attól függ, ki kérdezi."],
    ["tr",52,83,45,"Holden Thodor. Az Aranysereg hadvezére."]
  ],
  [ // 9. oldal
    ["fx white",3,9,29,"Puff!",-11],
    ["tr",56,30.5,42,"Ha bárkinek szólsz erről, megöllek."],
    ["",45,41,53,"Egy zsák aranyért csak elmondanád, mi?"],
    ["tr",11,90,81,"Hogy a Háború Mesterének örököse egy ilyen helyen… egy ilyen ribanccal…"]
  ],
  [ // 10. oldal
    ["tl",3,21,39,"Az arany elfogy."],
    ["",46,24,51,"De amit tőlem kapsz, ha visszatérsz…"],
    ["",6,37,37,"…az örök."],
    ["west",51,67,46,"Engem senki nem hagy el."]
  ],
  [ // 11. oldal
    ["box dark",3,2,43,"A katona dicsőséget szerez."],
    ["box dark",49,13,48,"A kereskedő vagyont."],
    ["box dark",3,32,41,"Nekem se varázserőm, se nemesi nevem."],
    ["box dark",55,50,42,"Nekem ez az ágy jutott."],
    ["box dark",3,69,55,"Meg az a pár perc, amíg elhiszem, hogy számítok valakinek."]
  ],
  [ // 12. oldal
    ["box",3,2,27,"Másnap reggel."],
    ["box dark",54,20,43,"Mindenem sajgott. Mégis a csók jutott eszembe először."],
    ["box dark",3,55,53,"Ahogy az a sebhelyes kéz hirtelen olyan óvatosan a hajamba túrt…"],
    ["box",3,87,46,"„Soha ne ess szerelembe.”"],
    ["box dark",56,69,41,"Edmund első szabálya."],
    ["box dark",56,91,41,"Holden ennyit hagyott."]
  ],
  [ // 13. oldal
    ["box dark",3,2,47,"Külföldiek özönlöttek a Völgybe Uther király fiának, Thomasnak a temetésére."],
    ["box dark",12,25,45,"Én alig álltam a lábamon."],
    ["box dark",45,35,52,"Pofa estére Daran Gialsikhoz küldött bort tölteni."],
    ["box dark",3,54,58,"A borkereskedőnél a pincér is rajta van az étlapon."],
    ["box dark",50,85,47,"Addig ennem kell valamit."]
  ],
  [ // 14. oldal
    ["tl",3,21,37,"Csak tíz darab?"],
    ["tr",47,26,50,"Drágább lett a liszt, fiam. Ennyire futotta."],
    ["tl",2,81,44,"Tizenkét aranytallér egy vekniért?! Tegnap még hat volt!"],
    ["tr",52,84,45,"Tegnap a liszt is olcsóbb volt, Thoros."]
  ],
  [ // 15. oldal
    ["",3,2,34,"Tíz tallérom van."],
    ["",58,13,39,"A többit holnap…"],
    ["tl",3,43,47,"Ha hitelbe adom, holnap nem tudok begyújtani."],
    ["",56,47,41,"Akkor mehetek én is az utcára, melléd."],
    ["tr",33,75,43,"Sajnálom, Johanna."],
    ["box dark",3,89,51,"A torkomat égette a düh. De nem rá haragudtam."]
  ],
  [ // 16. oldal
    ["box dark",3,2,36,"Hanem azokra odafent."],
    ["box dark",3,42,45,"Éjjel a csillagokat ígérik."],
    ["box dark",52,52,45,"Nappal hagynak éhen veszni."],
    ["box dark",4,66,34,"Majd este."],
    ["box dark",4,76,45,"Este több aranyam lesz."],
    ["box dark",4,89,33,"Akkor majd eszem."]
  ]
];
