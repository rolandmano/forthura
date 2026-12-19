// A buborékok helye és szélessége az oldal százalékában.
const lilly2Alt = [
  "Vér a selymen. Lilly a válla fölött néz hátra, mögötte Mangus áll a gyertyafényben. A zöld selymen kés és három vércsepp látszik.",
  "Aranyhintó halad a hegyek és az óceán között. Mimi az anyja ruhájába bújik.",
  "Mangus átkarolja a fekete hajú udvarhölgyet. Lilly mosolyt erőltet az arcára Mimi kedvéért.",
  "Egy cipő ütemesen rázkódik. Mangus ráförmed Heraldára, Olivia gúnyolódik.",
  "Heralda Olivia kék ruhájába csíp. Olivia visszarántja a nővére ruhaujját.",
  "Az udvarhölgy előrebukik Mangus ütésétől. Lilly elfordul, egy zárt ajtóra gondol.",
  "Lilly Heraldát inti rendre. Olivia fenyegetőzik, apja büszkén dől hátra.",
  "Olivia Senecáról kérdezi Mangust. A frostaiak Lávakő előtt állnak.",
  "Mangus felidézi, ahogyan Seneca fehér farkasa hátán harcba vezette az aranyhadsereget.",
  "Seneca és a Cápaúr összecsap. Mangus a karjában tartja haldokló bátyját.",
  "A kerék köveken gördül. Olivia tétova mosolyára Mangus kiabálással felel.",
  "Mimi Lilly fülébe súg. A távolban feltűnik a fellegvár. Heralda a háborúról kérdez.",
  "Mangus a háborúkról és az első Holdról mesél. Heralda szemébe könny szökik.",
  "Mangus leinti Lillyt. Az asszony egyetlen mondattal vág vissza.",
  "Mangus az udvarhölgy mellett nevet. Lilly felemeli a hangját.",
  "Mimi befogja a fülét. Lilly maga elé képzeli a menekülést.",
  "A hintó megtorpan egy falunál. Lilly a sárba lép.",
  "Ered Dandarion a lováról válaszol. Mangus a falu felé mutat, Lilly útját állja.",
  "Ered elfordul. Lillynek eszébe jut egy régi éjszaka a kaszárnyánál.",
  "A kíséret elvonul. Lilly maga elé képzeli a Hold jelvényét és a harcoló Mangust.",
  "Lilly és lányai sárban gázolnak a meghajló falusiak között. Szarvkő emléke kíséri őket.",
  "A fogadós egyetlen ágyat mutat. Olivia tiltakozik, Lilly előtt elszürkül a világ.",
  "Olivia az arcához kap, aztán elviharzik. Mimi Heralda kezébe kapaszkodik.",
  "Lilly három lélegzetet vesz. A konyhában kést talál, majd elrejti a selyemujjban.",
  "Lilly átvág a sáron. A kocsmában két katona füttyög a sírva táncoló udvarhölgynek.",
  "Lilly megragadja az udvarhölgy haját. Villan a penge. A padlón mozdulatlan kéz.",
  "Mangus tenyerén szikrázik a mágia. A kés a deszkákra esik, Lilly kilép az alkonyatba."
];

const lilly2Lettering = [
  [],
  [ // 1. oldal
    ["box",3,2,38,"Limpia, 2210 második nyara."],
    ["box",58,15,39,"A Brothos-óceán partján."],
    ["box dark",3,29,44,"Savanyú borpárlat, olcsó kölni. A hintóban alig kaptam levegőt."],
    ["box dark",61,60,36,"Mimi a ruhámba fúrta az arcát."],
    ["box dark",65,78,32,"Velünk szemben a férjem ült."]
  ],
  [ // 2. oldal
    ["box dark",3,26,47,"Mellette az új „udvarhölgye”."],
    ["box dark",52,26,45,"Még sajgott az arcom az induláskor kapott pofontól."],
    ["tr",2,55,43,"Lehetek kék ruhában?"],
    ["tr",54,56,43,"Persze, kisbogyóm."],
    ["",52,69,45,"Amint megérkezünk, rögtön átöltözhetsz."],
    ["box dark",57,87,41,"Hogy kerülhetett ilyen tiszta lélek a Lurtheák közé?"]
  ],
  [ // 3. oldal
    ["fx white",3,6,36,"Tap tap",-8],
    ["",3,22,32,"Hagyd abba, lány!"],
    ["tl",45,43,52,"Szétvet az ideg, ahogy rázod a lábadat!"],
    ["box dark",3,85,44,"Heraldában mindig az apját láttam."],
    ["tr",52,79,46,"Engem is az őrületbe kerget, apám. De hát szegénynek sosem nőtt be a feje lágya."]
  ],
  [ // 4. oldal
    ["tr",49,21,46,"Mit mondtál, Olivia?"],
    ["fx white",5,51,39,"Reccs!",-9],
    ["loud tr",54,55,42,"Te patkány!"],
    ["box dark",3,85,42,"Oliviában meg önmagamat."],
    ["box dark",54,90,43,"Még az állát is úgy szegte fel, mint én."]
  ],
  [ // 5. oldal
    ["fx",49,20,45,"Ha-ha-ha!",-12],
    ["box dark",3,59,43,"A lány rám nézett."],
    ["box dark",53,59,44,"Én elfordultam."],
    ["box dark",48,73,49,"Éjjel meg akartam ölni."],
    ["box dark",43,87,54,"Mangus egy percre sem engedte ki a szobájából."]
  ],
  [ // 6. oldal
    ["tr",5,22,55,"Heralda! Hagyd békén a húgodat!"],
    ["tr",52,52,46,"Még egyszer a ruhámhoz érsz azokkal a disznóujjaiddal…"],
    ["",51,62,47,"…levágom őket, és megetetem a kondával!"],
    ["loud east",30,79,38,"Ez az én lányom!"],
    ["",38,91,60,"Szeretem, ha valaki nem csorbítja ki a szavait."]
  ],
  [ // 7. oldal
    ["tr",2,19,45,"A bátyám, Seneca is ilyen acélból volt."],
    ["tr",54,20,43,"Mesélsz róla, apám?"],
    ["",44,32,55,"Őt az ég is vezérnek szánta. Frosta népe rögtön mellé állt."],
    ["",3,54,51,"Együtt fagyasztották jégbe a főnixek fészkét."],
    ["tl",45,87,53,"Alig várom a szobrot, ahol a szigonyával átdöfi a cápakirály szívét!"]
  ],
  [ // 8. oldal
    ["",3,3,41,"Ahogy a csatába vonult…"],
    ["tr",33,20,64,"A halemberek már Limpia felé hajóztak. Nem volt idő összehívni a hűbéreseket."],
    ["",43,33,54,"Seneca a fehér farkasán szállt hajóra az aranyhadsereggel."],
    ["",3,54,51,"Ott álltam a pörölyömmel. Mellette csak porszem voltam."],
    ["",52,69,46,"Aqrabában homokvárként omlott össze előttünk minden."],
    ["",30,88,56,"Gyönyörű volt, az ördögbe is!"]
  ],
  [ // 9. oldal
    ["",2,1,47,"Szívós dögök voltak azok a vízi harcosok."],
    ["",50,18,48,"Végül Seneca kicsavarta Walter kezéből az aranyszigonyt…"],
    ["",2,32,49,"…és átdöfte vele a szívét."],
    ["",42,44,55,"De a cápa még kiharapott egy darabot a bátyám oldalából."],
    ["",3,54,34,"Odafutottam hozzá."],
    ["",48,73,48,"A karomban tartottam. Hamuszürke lett a szeme. Azt súgta…"],
    ["",21,89,29,"Uther."]
  ],
  [ // 10. oldal
    ["fx white",3,9,47,"Katt katt",-8],
    ["tr",2,42,45,"Már várom, hogy megismerjem a… jó királyt, aki…"],
    ["tr",54,44,43,"Az unokatestvéred."],
    ["bl",4,63,44,"Igen. Uther unokatesót."],
    ["loud tr",45,82,52,"Nem hívhatod így!"],
    ["",22,90,64,"Királynak szólítod, és a földig hajolsz előtte!"]
  ],
  [ // 11. oldal
    ["tl",54,23,41,"Mikor érünk oda?"],
    ["tr",3,28,47,"Már csak egy nap az út."],
    ["box dark",3,47,51,"A főváros előtt keresünk egy fogadót. Reggelre ott leszünk Thomas temetésén."],
    ["tr",2,87,46,"Apám… tényleg háború lesz?"],
    ["tl",52,88,46,"Lurtheák vagyunk. Mi mindig háborúban állunk."]
  ],
  [ // 12. oldal
    ["",2,3,44,"Őseink Szarvkő hadaival vívták a csatáikat."],
    ["",48,10,50,"A kígyónéppel is, míg le nem csapott rájuk a fekete fagy."],
    ["box dark",3,22,25,"Szarvkő. A hazám."],
    ["",54,23,43,"Ősünk, Horthy Lurthea kormányzott Sierra Valkűr helyett."],
    ["",3,41,50,"Sierra még gyermek volt. Így lett Horthy az első Hold."],
    ["tr",2,84,45,"Én nem szeretnék háborút."],
    ["loud tr",52,83,46,"Elég a fecsegésből!"]
  ],
  [ // 13. oldal
    ["east",30,3,36,"Hagyd beszélni, asszony!"],
    ["tr far",16,21,66,"Senki sem szereti a háborút. De amíg a mágia rángatja a világot, nem lesz nyugalom."],
    ["tr",2,54,46,"A lányaid békében születtek, Mangus. Ne kísértsd a sorsot!"],
    ["tl",52,52,46,"Apám alatt is béke volt. Közben már fenték a kardokat."],
    ["",3,70,30,"Ha egy Lurthea nem elég könyörtelen, a birodalom összeomlik."],
    ["tr",3,91,45,"És ha nem férfi."]
  ],
  [ // 14. oldal
    ["tr",2,21,46,"Háh! A farkaknak is közük van a hatalomhoz. Ti csak elszívjátok az erőnket."],
    ["tr",53,23,45,"Te mégis mindennél jobban imádod."],
    ["tl",4,49,47,"Na de feleségem! Így beszélsz a saját véred előtt?"],
    ["",54,53,44,"Mangus! Nem tudnád türtőztetni magad, amíg odaérünk?"],
    ["",2,68,42,"Én vagyok a legidősebb Lurthea! Azt teszek, amit akarok!"],
    ["loud tl",42,88,56,"De ne a gyerekek előtt!"]
  ],
  [ // 15. oldal
    ["east",3,2,43,"Láttak ők már cifrábbat is! Ne tegyünk úgy, mintha a szajha anyjuk szent volna!"],
    ["",2,20,45,"Te sosem gondolkozol, mielőtt beszélsz, Mangus?"],
    ["tl",48,21,50,"Te gondolkoztál, amikor mindhárom férjednek szétnyitottad a lábad?"],
    ["box dark",3,55,34,"Heralda megpróbált láthatatlanná válni."],
    ["box dark",63,54,34,"Mimi csukott szemmel számolt."],
    ["box dark",45,68,52,"Gondolatban már rég az erdő felé futottam velük."],
    ["box dark",5,89,55,"De a férjem nélkül senki vagyok. Meddig jutnánk?"]
  ],
  [ // 16. oldal
    ["box dark",3,17,42,"Olivia a kezét törölgette."],
    ["loud tr",57,18,38,"Állj!"],
    ["box",3,28,47,"Tizenkét lovas, a málhás szekerek… Mindenki megállt."],
    ["fx white",29,45,46,"Nyíííha!",-6],
    ["tr",4,79,41,"Miért állunk meg?"],
    ["",49,86,48,"Reggelre oda kell érnünk, Mangus!"]
  ],
  [ // 17. oldal
    ["br",42,5,39,"Mi ez a falu?"],
    ["tl",2,49,35,"Tej falu, uram."],
    ["tl",46,49,52,"Itt van a sok marha, mi? Itt verünk tanyát éjszakára!"],
    ["tr",3,80,48,"Férjem! Ha itt maradunk, lekéssük a szertartást!"],
    ["",52,86,46,"Uther a fia temetésére rendelt minket. Ez nem kirándulás!"]
  ],
  [ // 18. oldal
    ["box dark",4,28,44,"Félrelökött. Mintha csak útban lettem volna."],
    ["box dark",3,59,32,"Ered…"],
    ["box dark",54,58,43,"Rám se nézett."],
    ["box dark",3,72,30,"Régen éjszakánként a kaszárnyánál találkoztunk."],
    ["box dark",51,89,46,"Most inkább még egy őrséget vállalt, csak hogy elkerüljön."]
  ],
  [ // 19. oldal
    ["box dark",47,3,50,"Délig hortyog majd. A szertartás végére esünk be, ha egyáltalán odaérünk."],
    ["box dark",3,25,55,"Uther még a végén mást nevez ki a Birodalom Holdjának."],
    ["box dark",20,56,60,"Miért épp Mangus kell neki? Hisz talán csak hetei vannak hátra."],
    ["box dark",3,68,39,"Mi van, ha tényleg háború lesz?"],
    ["box dark",37,88,60,"Talán olyan ember kell a királynak, aki még emlékszik a vér ízére."]
  ],
  [ // 20. oldal
    ["tr",49,17,48,"Nem tartunk velük, anyám?"],
    ["box dark",3,49,44,"Millió aranytallérnyi Shinra-selymet húztam a sárban."],
    ["box dark",53,66,44,"Ismertem ezt a meghajlást. Nálunk is így hajoltak meg Szarvkőn."],
    ["box",3,91,40,"„Az uraság felzabálja a télirevalót…”"],
    ["box",60,92,37,"„…nekünk meg marad az üres kamra.”"]
  ],
  [ // 21. oldal
    ["tr",3,16,46,"Egy szobát kérek magamnak és a lányaimnak. Azonnal."],
    ["tl",50,25,48,"Csak ez maradt, úrnőm. Az egész udvarnak hely kell."],
    ["",35,40,61,"Hozok paplant a földre. A kisasszonyok meg elszoronganak az ágyon."],
    ["tr",2,86,44,"Ezekkel? Inkább megfagyok a sárban, mint hogy Heralda hájához érjek!"],
    ["box dark",53,92,44,"Egyszerre minden elszürkült."]
  ],
  [ // 22. oldal
    ["fx white",32,7,31,"Csatt!",-12],
    ["box dark",4,23,55,"Egyetlen csepp vér maradt a tenyeremen. Olivia szájáról."],
    ["tr",2,54,46,"Ezt még megbánod."],
    ["",54,54,35,"Olivia!"],
    ["box dark",3,68,44,"Az ujjaim épp csak súrolták a kék fodrokat."],
    ["box dark",52,84,45,"Mimi sírt. Heralda arcán a rémület mögött mást is láttam. Elégtételt."]
  ],
  [ // 23. oldal
    ["box dark",3,3,33,"Három lassú lélegzet. Ahogy anyám tanította."],
    ["box dark",59,24,38,"Egy. Kettő. Három."],
    ["loud tr",2,55,45,"Ti itt maradtok!"],
    ["box dark",51,37,46,"A konyhában rögtön megtaláltam, amit kerestem."],
    ["box dark",3,83,44,"A selyemujjamba csúsztattam a kést. A hideg acél megnyugtatott."]
  ],
  [ // 24. oldal
    ["box dark",3,22,44,"A kocsmáig már nem éreztem a sár súlyát."],
    ["box dark",50,26,47,"Senki sem állt az utamba."],
    ["box dark",3,55,49,"A két katona füttyögött. Mangus vigyorgott."],
    ["box dark",6,89,44,"Az udvarhölgy arcán folytak a könnyek."]
  ],
  [ // 25. oldal
    ["fx white",45,23,40,"Ááá!",-12],
    ["loud tl",5,52,51,"Mit merészelsz?!"],
    ["box dark",63,36,35,"A zöld selyem alól kivillant a kés."],
    ["box dark",58,77,39,"Átvágtam a torkát."]
  ],
  [ // 26. oldal
    ["box dark",2,13,45,"A katonák keze megállt a kardmarkolaton."],
    ["box dark",52,17,46,"Mangus egyetlen mozdulattal hamuvá égethetett volna."],
    ["box dark",4,33,33,"Nem mozdult."],
    ["fx white",57,35,38,"Kopp!",-8]
  ]
];
