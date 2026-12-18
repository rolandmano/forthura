// A buborékok helye és szélessége az oldal százalékában.
const danzoo2Alt = [
  "Danzoo ezüsttel festett arcán könny csordul le. Mögötte Thomas márványszobra magasodik.",
  "A felhők fölött megvirrad. Danzoo a tükörbe néz, és összerándul Joben érintésétől.",
  "Joben összekapcsolja a farkasfejes csatot. Danzoo megriad a tűk láttán.",
  "Danzoo felidézi a napot, amikor szúrós ünneplőben nézte, ahogy a bátyját éltetik.",
  "Joben kezében megáll az aranyfésű. Remegő ujjakkal teszi le az asztalra.",
  "Joben elfordul. Az elkészült herceg vele együtt lép ki a márványfolyosóra.",
  "Thomas ajtaján megcsillan a kilincs. Ginerva átöleli Danzoot, Liona félrehúzódik.",
  "Liona kesztyűje alól kilátszik a kötés. Martin megfogja a bátyja kezét.",
  "Danzoo meglátja a könnyeket Martin szemében. Megszorítja a kezét, mielőtt a gárdisták odaérnek.",
  "A gyászolók sorfala között virágokkal övezett tölgyfa koporsó lebeg. Uther mögötte vár.",
  "Uther pillantására Danzoo elengedi Martin kezét, és egyedül indul el a koporsó felé.",
  "Danzoo beáll a király mögé. A faragott kapuban Uther hátraszól a fiának.",
  "Az idős Anya-papnő áldást mond. Ginerva egy aranyvirágot szorít a kezében.",
  "Trombitaszóra elindul a koporsó. A kertbe már csak a család és a papnő követi.",
  "Danzoo felidézi a jégbe zárt Thomast. A letakart szobor előtt a koporsó a földbe süllyed.",
  "Uther intésére a szél lerántja a leplet Thomas fehér márványszobráról.",
  "Martin az anyjába kapaszkodik. A király Thomas arcát nézi. A völgyben megszólalnak a harangok.",
  "Uther a sírnál Danzoo fölé magasodik, és megmondja, mi vár rá, ha kudarcot vall.",
  "A király távozik. Ginerva aranyszirmokat szór a sírra, majd átöleli a három gyerekét.",
  "Danzoo Liona után nyúl. A lány szótlanul megfogja Martin kezét.",
  "Martin visszanéz. Danzoo egyedül marad a sírnál. Thomas márványarcán mintha mosoly bujkálna."
];

const danzoo2Lettering = [
  [],
  [ // 1. oldal
    ["box",3,2,43,"Limpia, 2210 második nyara."],
    ["box",64,13,33,"Thomas temetése."],
    ["box dark",3,22,44,"Megpróbáltam mosolyogni."],
    ["box dark",53,34,44,"Az ezüstfesték rádermedt az arcomra."],
    ["tr",52,69,45,"Maradj még így egy pillanatig."],
    ["box dark",4,87,53,"Joben épp ott igazított a selymen, ahol Liona körmei felszántották a vállamat."]
  ],
  [ // 2. oldal
    ["fx white",67,14,30,"Katt!",-8],
    ["tr",3,48,40,"Sok vendég jön?"],
    ["tl",52,48,45,"Több mint ötszázan."],
    ["tl",3,68,53,"Lent gyülekeznek. Napok óta súrolják nekik a csarnokot."],
    ["box dark",52,87,45,"Az orvosnak is ilyen tűje volt. Vajon mennyit kapott apámtól, amiért elárult?"]
  ],
  [ // 3. oldal
    ["west",52,5,45,"A szakácsok tegnap óta nem láttak ágyat."],
    ["box dark",3,26,52,"Joben Arkanóriából jött. Apám ki nem állhatta azt az országot. Jobenhez mégis ragaszkodott."],
    ["box dark",48,55,49,"Amikor Thomast örökössé tették, Joben bronzszövetet adott rám. Egész nap vakaróztam."],
    ["tr",2,84,47,"Ma többen figyelnek majd téged, mint a királyt."],
    ["",52,88,45,"Az új örököst ünneplik."]
  ],
  [ // 4. oldal
    ["box dark",42,2,33,"Én csak el akartam búcsúzni tőled, Thomas."],
    ["tl",5,23,56,"Joben… te miért szöktél el otthonról?"],
    ["fx",67,57,29,"Kopp",-7],
    ["east",3,69,37,"Annak már húsz éve, hercegem."],
    ["",4,87,39,"A fene sem emlékszik már rá."]
  ],
  [ // 5. oldal
    ["east",3,5,45,"De semmi az égvilágon nem vehetne rá, hogy visszatérjek oda."],
    ["box dark",3,26,56,"Ő legalább kijutott a maga börtönéből."],
    ["tr",58,47,39,"Készen vagyunk."],
    ["box dark",3,60,55,"Úgy éreztem, rám zárult egy fekete selyemmel bélelt koporsó."],
    ["box dark",3,91,44,"Aztán elértünk az ajtódhoz."]
  ],
  [ // 6. oldal
    ["box dark",3,2,36,"Még mindig vártam…"],
    ["box dark",53,14,44,"…hogy lenyomod a kilincset."],
    ["east",3,25,38,"Danzoo! Csodásan nézel ki, gyermekem."],
    ["box dark",53,54,44,"Anya remegett. Az arcáról már eltüntették az ütés nyomát."],
    ["box dark",3,84,43,"Liona megint elbújt előlem."]
  ],
  [ // 7. oldal
    ["box dark",3,2,51,"A kesztyű alá alig fért be a géz."],
    ["box dark",51,19,46,"Apánk a saját kezével tépte le a körmeit."],
    ["box dark",3,49,45,"Négyszer kért bocsánatot. Már az elsőnél megbocsátottam."],
    ["tr",3,82,49,"Milyen elegáns vagy, Martin! Szeretnéd fogni a kezem?"],
    ["tr",66,86,29,"Igen."]
  ],
  [ // 8. oldal
    ["tr",2,17,53,"Jó. De akkor nincs sírás. Tudod, apánk…"],
    ["tr",2,65,41,"Tudod mit? Sírj csak, amennyit akarsz."],
    ["",55,65,43,"Ha Uthernek nem tetszik, velem gyűlik meg a baja."],
    ["tl",53,88,44,"Királyné, indulhatunk."]
  ],
  [ // 9. oldal
    ["box dark",3,3,41,"Több mint ötszázan."],
    ["box dark",51,43,46,"A lépcső alján már a dudákat is alig hallottam."],
    ["box dark",52,79,45,"Csak azt a világos tölgyfát láttam."],
    ["box dark",3,92,34,"Aztán apámat."]
  ],
  [ // 10. oldal
    ["box dark",3,2,34,"Egy szót sem szólt."],
    ["box dark",62,24,35,"Tudtam, hol a helyem."],
    ["box dark",56,84,41,"Nem néztem hátra."]
  ],
  [ // 11. oldal
    ["box dark",4,27,43,"Mintha elmosolyodott volna."],
    ["box dark",26,55,48,"A kapuról Ozyak, az első varázsló nézett le ránk."],
    ["tr",3,86,52,"Nem kívánok több temetést tartani."]
  ],
  [ // 12. oldal
    ["box dark",30,2,38,"Ezt az egyet anya elérte."],
    ["box dark",38,22,57,"A kapuban egy Anya-papnő várt rád, ahogy régen a hősökre."],
    ["",4,50,48,"Aqrobius mossa le róla a földi port!"],
    ["west",42,65,54,"Ziász adjon neki tiszta szívet, Pholine gyógyító fényt, Tailez pajzsot!"],
    ["",43,83,54,"Szent Meredy, mindenki anyja, nyisd meg előtte országod kapuit!"]
  ],
  [ // 13. oldal
    ["fx white",54,14,43,"DUM DUM",5],
    ["box dark",4,60,44,"A tömjéntől alig kaptam levegőt."],
    ["box dark",51,63,46,"Tíz perc volt az út a kertig."],
    ["box dark",3,84,38,"A sövényhez érve elmaradt mögöttünk a tömeg."]
  ],
  [ // 14. oldal
    ["box dark",3,3,44,"Ezt az utat már ismertem."],
    ["box dark",53,26,44,"Álmomban itt találtalak meg."],
    ["box dark",3,55,40,"Kék jégbe fagyva, a királyok között."],
    ["fx white",67,75,31,"Reccs",-6]
  ],
  [ // 15. oldal
    ["box dark",3,24,36,"Márvány volt."],
    ["box dark",50,69,47,"Pedig itt csak azoknak emeltek szobrot, akik viselték a koronát."],
    ["box dark",48,88,49,"Te soha, Thomas. Egyetlen napig sem."]
  ],
  [ // 16. oldal
    ["box dark",3,30,31,"Anya nem sírt."],
    ["box dark",55,36,42,"Martin már az ő szoknyáját fogta."],
    ["box dark",3,64,52,"Apám úgy nézett rád, mintha választ várna."],
    ["fx white",5,91,36,"Gong",-6],
    ["box dark",52,88,45,"A völgyben meggyújtották a fáklyákat. Már mindenki tudta."]
  ],
  [ // 17. oldal
    ["tr",42,19,55,"A bátyátok meghalt. A családunk jövője mostantól a te válladon nyugszik, Danzoo."],
    ["east",3,45,38,"Erősnek kell lenned. Ha elbuksz…"],
    ["tl",52,62,45,"…te sem végzed másképpen, fiam."],
    ["",31,75,47,"Csak épp tőlem nem kapsz szobrot."],
    ["",45,87,52,"Ott rothadsz majd el egy jeltelen gödörben, elfeledve."]
  ],
  [ // 18. oldal
    ["box dark",3,2,45,"A válaszomat meg sem várta."],
    ["box dark",50,45,47,"Anya aranyra festett szirmokat szórt a sírodra."],
    ["box dark",53,89,44,"Egy pillanatra mindhármunkat magához húzott."]
  ],
  [ // 19. oldal
    ["west",38,6,26,"Liona…"],
    ["east",2,28,37,"Kérlek… sose hagyj hátra."],
    ["tr",4,45,50,"Ne engedd, hogy egyedül maradjak."]
  ],
  [ // 20. oldal
    ["box dark",3,27,34,"Martin még egyszer visszanézett."],
    ["box dark",59,71,38,"Aztán ketten maradtunk, Thomas."],
    ["box dark",56,92,41,"Mintha mosolyogtál volna."]
  ]
];
