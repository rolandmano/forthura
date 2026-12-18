// A buborékok helye és szélessége az oldal százalékában.
const thoros2Alt = [
  "A főnix illata. Thoros kezében vörös parfümös üveg. Mögötte lángoló főnix és egy zárt aranysisak.",
  "A Völgy fölött világít a lebegő palota. Daran házában Thoros a tükre előtt egy apró, aranyfoglalatos fiolát szorít.",
  "Arany csepp csordul egy lángvörös virág kelyhéből. A főnixkirálynő Lavos vulkánjaira néz. Az egykori lávafolyamokat jég borítja.",
  "Egy hajómérnök kis csomagot nyújt át Thorosnak a kikötőben. Benne a parfüm. A hajó a háborgó óceánon hánykolódik.",
  "Egy szőke fiú nekiszalad Thorosnak, majd elsiet a bársonyfüggöny mögé. Thoros visszafordul a tükörhöz. A fiolán arany főnix.",
  "Thoros a fehér ruhájára fújja a parfümöt. Aranyszínű permet száll fel. Kilép a fényárban úszó terembe.",
  "A csillárok alatt Thoros átvág a vendégseregen. Pecsételt levél cserél gazdát, a márványra bor ömlött.",
  "Egy bíborruhás úr aranyat vizsgál. Egy öreg mágus kezét szolga támasztja meg. Egy nefilin és egy katona felkapja a fejét. Thoros figyel.",
  "A vendégek megfordulnak Thoros után. Daran Gialsik ezüst- és aranyszínű párnákon ül. Lila köpenyén hímzett aranykehely.",
  "Thoros meghajol Daran előtt. Mosolyogva bemutatkozik. Daran elbocsátó mozdulata félúton megáll.",
  "Daran felismeri a parfümöt. Feláll, és gyanakodva néz le Thorosra. Thoros előveszi a kiürült fiolát.",
  "Daran elkéri a fiolát. Thoros a tenyerébe helyezi. A kereskedő a csillárok fénye felé emeli az üvegcsét.",
  "Daran közelebb lép. A fehér lepel lehull, a kapocs a levegőbe pattan. A vendégek összesúgnak. Daran árnyéka Thorosra vetül.",
  "Daran a hajánál fogva hátrafeszíti Thoros fejét. A sárga szemben megcsillan a fény. A kereskedő kémkedéssel vádolja.",
  "Daran megragadja Thoros csuklóját. A nagyteremből egy lila selyemmel bélelt szobába vezeti. Thoros lesüti a szemét.",
  "Egy aranytallér a kisfiú tenyerében. A gyerek a bezárt árvaház előtt áll az esőben. A jelenben Daran félbeszakítja Thorost.",
  "Thoros lehunyja a szemét. Holden Thodor kék tekintetét idézi fel. Daran hangja szakítja félbe az emléket.",
  "Felborul egy borospohár. Thoros lehunyja a szemét, ujjai fehér selymet markolnak. Szent Meredy képe a repedt üvegablakon.",
  "Egy elhagyott lant fekszik a teremben. A vendégek menekülnek. Thoros az ajtó felé kapja a fejét. A lila függöny résében aranypáncél villan.",
  "Aranykesztyűs kéz markol Daran vállába. A katona a szőnyegre hajítja a borkereskedőt, majd tőrt ránt.",
  "A katona Daran kilétét kérdezi. A borkereskedő feltartja a kezét a tőr láttán. A sisakos alak Thoroshoz fordul.",
  "Daran rémülten várja a választ. Thoros a zúzódásaira és a vérfoltra néz. Lassan megrázza a fejét. Egyetlen pengevillanás.",
  "Daran mozdulatlan keze mellett ott az üres fiola. Thoros könnyes szemmel néz fel. Az aranykatona nem veszi le a sisakját. Kimegy, és magára hagyja Thorost."
];

const thoros2Lettering = [
  [],
  [ // 1. oldal
    ["box",3,2,43,"Limpia, a Völgy.<br>2210, a második nyár."],
    ["box dark",53,17,44,"A bársonyon át is hallottam, hogy odakint már áll a bál."],
    ["box dark",3,29,33,"Az ujjaim görcsbe álltak az üvegen."],
    ["box dark",63,44,34,"Ennyi maradt."],
    ["box dark",3,58,37,"Egyetlen estére elég Tűztölcsér."],
    ["box dark",48,89,49,"Holnap már aranyért se kapnék egy cseppet sem."]
  ],
  [ // 2. oldal
    ["box dark",3,18,38,"A virág kelyhéből sajtolták az olajat."],
    ["box dark",47,31,50,"Valaha csak a főnixkirálynők viselhették ezt az illatot."],
    ["box dark",45,53,52,"Azt mondják, a legmakacsabb férfit is térdre kényszerítette."],
    ["box dark",3,66,47,"Aztán jégbe fagyott Lavos."],
    ["box dark",51,86,46,"A vulkánok tövében egyetlen szál Tűztölcsér sem maradt."]
  ],
  [ // 3. oldal
    ["box dark",3,25,36,"Egy hajómérnöktől kaptam."],
    ["box dark",46,36,51,"Ha kikötött a hajója, mindig felkeresett. Felejteni járt hozzám."],
    ["box dark",3,49,32,"Ez volt az utolsó ajándéka."],
    ["box dark",59,81,38,"Aztán elnyelte az óceán."]
  ],
  [ // 4. oldal
    ["tr",48,19,32,"Vigyázz már!"],
    ["box dark",3,32,34,"Még gyerek volt."],
    ["box dark",53,59,44,"Utánafordultam. Már el is tűnt."],
    ["box dark",3,77,32,"Megforgattam az üveget."],
    ["box dark",57,89,40,"Az arany főnix szinte égette a tenyerem."]
  ],
  [ // 5. oldal
    ["fx white",3,14,33,"Psszt!",-8],
    ["box dark",46,19,51,"A leplemre fújtam belőle."],
    ["box dark",3,29,30,"A maradékot a bőrömre."],
    ["box dark",53,47,44,"Forró volt. Fűszeres. Könyörtelen."],
    ["box dark",55,59,42,"A legjobb fegyveremet most használtam el."],
    ["box dark",47,90,50,"„Este több aranyam lesz. Akkor majd eszem.”"]
  ],
  [ // 6. oldal
    ["box dark",3,3,44,"Daran Gialsik jól megválogatta a vendégeit."],
    ["box dark",3,48,54,"A fél királyi udvar itt volt. Meg a külföldi követek, mágusok, katonák."],
    ["box dark",3,87,43,"Daran minden kehely bor mögött új piacot látott."],
    ["fx white",55,84,38,"Cupp.",-9]
  ],
  [ // 7. oldal
    ["box dark",3,2,30,"Én is ismertem a vendégeket."],
    ["box dark",48,16,49,"Egy pillantás. Ennyi kellett, hogy tudjam, ki fizet jól."],
    ["box dark",3,26,26,"Kihez kell türelem."],
    ["box dark",53,39,44,"Ki az, aki csak beszélni akar, amíg el nem sírja magát."],
    ["box dark",3,60,45,"És kitől kell félni."],
    ["box dark",54,89,43,"Aztán valami megváltozott."]
  ],
  [ // 8. oldal
    ["box dark",3,3,36,"Először a katona fordult utánam."],
    ["box dark",57,21,40,"Aztán az egész terem."],
    ["box dark",3,52,43,"A terem végében hatan lesték egyetlen ember kívánságát."],
    ["box",48,69,49,"Daran Gialsik, a borkereskedő."],
    ["box dark",53,88,44,"Ő beérte azzal, hogy nézzen. Mindig."]
  ],
  [ // 9. oldal
    ["box dark",44,15,53,"Meghajoltam. A szemem végig rajta tartottam."],
    ["east",3,32,36,"Mit szeretnél, kedvesem?"],
    ["west",62,60,36,"Méltóképpen bemutatkozni az est urának."],
    ["",3,79,31,"Megtörtént…"],
    ["box dark",55,89,42,"Már intett, hogy menjek."]
  ],
  [ // 10. oldal
    ["box dark",3,13,39,"Aztán szagot fogott."],
    ["west",48,24,49,"Honnan szerzett egy magadfajta szajha Tűztölcsért?"],
    ["tr",42,55,36,"Ajándék."],
    ["tr",3,88,60,"Az utolsó cseppeket öntöttem magamra."]
  ],
  [ // 11. oldal
    ["east",3,15,37,"Megérinthetem?"],
    ["box dark",53,31,44,"Most először hallottam kérni."],
    ["",3,46,34,"A Főnix Királyság hagyatéka…"],
    ["tl",3,82,52,"Tudod te, hogy a királynők illatát hordod a bőrödön?"],
    ["tr",59,89,38,"Tudom, nemes uram."]
  ],
  [ // 12. oldal
    ["tl",43,15,54,"Kár lenne a többi vendégre pazarolni ezt a luxust."],
    ["box dark",3,37,43,"Egy mozdulat. A leplem a földre hullott."],
    ["box dark",48,58,49,"Zúgott a terem a suttogástól."],
    ["",3,69,28,"Gyönyörű…"],
    ["",3,81,39,"Dolgoztál már nekem?"],
    ["tl",53,91,44,"Még soha, uram."]
  ],
  [ // 13. oldal
    ["tl",3,21,45,"Egymillió közül is felismernélek."],
    ["",51,23,46,"Mintha maguk a Bajnokok alkottak volna…"],
    ["",3,35,31,"Sárga szemek…"],
    ["west",49,53,49,"Ki vagy te, fiú? Uther kémje?"],
    ["",3,68,35,"Egy Lurthea-fattyú? Vagy valami isteni korcs?"],
    ["tl",58,81,39,"Nem… Én csak egy fiú vagyok Sárospatak utcáiról."]
  ],
  [ // 14. oldal
    ["box dark",3,15,45,"A csókja után keserű lidércbort éreztem a számban."],
    ["box dark",49,39,48,"A függöny mögött egyszerre csend lett."],
    ["east",2,52,40,"Túl ravasz vagy te. Eddig senkinek se sikerült idecsalnia."],
    ["",54,66,44,"Mióta vagy szajha?"],
    ["west",55,88,42,"Gyerekkorom óta."]
  ],
  [ // 15. oldal
    ["",3,2,34,"A családomat sosem ismertem."],
    ["",54,23,43,"Ötévesen elloptam egy aranytallért."],
    ["",3,49,38,"Kitettek érte az árvaházból."],
    ["tl",3,77,32,"Azóta…"],
    ["box dark",46,90,51,"Nem hagyta, hogy befejezzem."]
  ],
  [ // 16. oldal
    ["box dark",3,3,28,"Lehunytam a szemem."],
    ["box dark",50,21,47,"És megint azt a katonát láttam."],
    ["box dark",3,32,28,"Holden Thodort."],
    ["box dark",3,53,43,"Tizennégy év alatt senki sem nézett úgy rám, ahogy ő."],
    ["box dark",72,32,25,"Talán már a nevemet is elfelejtette."],
    ["box dark",49,56,48,"És én mégis hű akartam maradni hozzá."],
    ["",52,69,46,"Mintha a főnix tüzével hálnék. Megjutalmazlak érte."],
    ["",3,82,22,"A neved?"],
    ["tl",37,89,45,"Thoros Berendik."]
  ],
  [ // 17. oldal
    ["loud",3,2,43,"Nézz rám!"],
    ["box dark",56,15,41,"Menekülni akartam. Nem mozdult a lábam."],
    ["box dark",3,27,42,"Kértem, hogy hagyja abba."],
    ["box dark",68,39,29,"Csak nevetett."],
    ["box dark",56,50,41,"Megerőszakolt."],
    ["fx white",3,60,37,"Csatt!",-9],
    ["box dark",3,73,28,"Vér ízét éreztem."],
    ["box dark",53,88,44,"Szent Meredy, kérlek… legyen már vége."]
  ],
  [ // 18. oldal
    ["box dark",3,2,42,"Valami hiányzott."],
    ["box dark",53,21,44,"Elhallgatott a zene."],
    ["fx white",3,33,33,"Csörr!",-9],
    ["box dark",3,53,47,"Acél csattant. Valaki sikított."],
    ["box dark",65,66,32,"Daran nem hallotta."],
    ["box dark",3,88,35,"Én igen."]
  ],
  [ // 19. oldal
    ["loud",3,18,47,"Enyém a tűz!"],
    ["fx white",56,32,40,"Reccs!",9],
    ["fx",3,64,39,"Puff!",-9],
    ["fx white",4,89,43,"Sssing!",-8]
  ],
  [ // 20. oldal
    ["east",3,4,36,"Te vagy Daran Gialsik?"],
    ["loud",57,15,40,"Válaszolj!"],
    ["",57,27,31,"Nem!"],
    ["tr",3,44,47,"Én… én csak vendég vagyok!"],
    ["west",64,59,33,"Igazat mond?"],
    ["box dark",3,77,43,"A rostély mögül gépiesen szólt a hang."]
  ],
  [ // 21. oldal
    ["box dark",3,16,50,"Most ő kapkodott levegő után. Pont úgy, mint az előbb én."],
    ["box dark",62,32,35,"A bőrömön még ott volt az ujjai nyoma."],
    ["box dark",3,46,38,"A lepedőn a vérem."],
    ["box dark",61,57,36,"Nem szóltam."],
    ["box dark",48,71,49,"Lassan megráztam a fejem."],
    ["box dark",3,89,49,"A katona elvágta a torkát."]
  ],
  [ // 22. oldal
    ["box dark",3,2,43,"A vér szaga elnyomta a Tűztölcsért."],
    ["box dark",3,22,30,"Kérlek, vedd le a sisakod."],
    ["box dark",61,31,36,"Hadd lássam, hogy te vagy az, Holden."],
    ["box dark",3,42,37,"Ölelj át. Vigyél el innen."],
    ["box dark",47,61,50,"A sisak a helyén maradt."],
    ["box dark",51,85,46,"Rám se nézett."],
    ["box dark",39,92,58,"Ketten maradtunk. Én és a halott."]
  ]
];
