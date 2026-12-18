// A buborékok helye és szélessége az oldal százalékában.
const prixy2Alt = [
  "Prixy és Ahel az ünnepi tűzijáték előtt. Az ezüstpenge Ahel mosolyát tükrözi.",
  "Három öltöztető igazítja Prixy ruháját. Ahel a gallérját rángatja a forróságban.",
  "Ahel tréfálkozik, Prixynek Rohendar követelése és Uther kézcsókja jár a fejében.",
  "A testvérek, a Főbíró és az Óházak vénje a Százszín Templom kapujában várakoznak.",
  "Ahel boldogan integet. Prixy emlékeiben a bátyja máskor is mosolygott már.",
  "Divine az úrnője mellé lovagol. Prixy a függönyös hintóra gondol.",
  "A papok felteszik az ezüst nyakéket. Ezüstkék százai röppennek a magasba.",
  "Zászlók és kórus kísérik a menetet. Prixy felidézi a forradalmat, keze ökölbe szorul.",
  "A Főház a Szabadság szobránál térdel. Egy sikolyra Prixy felkapja a fejét.",
  "Egy zöld bőrű férfi tőrrel ront Prixyre. Ahel magához rántja a húgát, egy őr kardot ránt.",
  "Ezüst villan a levegőben. Vér csorog a márványra. Ahel Prixy füléhez hajol.",
  "Divine eltakarja Prixyt a tömeg elől. A szertartás folytatódik, de az öreg arca kísérti a nőt.",
  "Prixy felemeli a jogart. Aranypor hull az ünneplő városra.",
  "A kapuk mögött Dolor kérdőre vonja Ahelt.",
  "A vén békíteni próbál. A bírák Prixyt figyelik.",
  "Prixy magabiztos hangon kezd beszélni, aztán elhallgat. Dolor vár.",
  "Ahel egyetlen szót súg Dolornak. Vörös mágia lobban a Főbíró ökle körül.",
  "A két gárda fegyvert fog egymásra. Prixy közbelép.",
  "Dolor távozik. Ahel gúnyosan meghajol, majd magára hagyja húgát.",
  "Az öltöztetőnő meglazítja a fűzőt. Prixy megérinti a nő remegő kezét.",
  "A fürdő csendjében Prixy előtt lángba borul Ezüst Város, és darabokra törik a korona.",
  "Ahel mosolya és az ezüsttőr képe nem hagyja nyugodni Prixyt. Emlékeket idéz elő a vízből.",
  "A buborékokban megjelenik egy gyerekkori barátnő és egy hajósfiú. Amikor a képek eltűnnek, Prixy elsírja magát."
];

const prixy2Lettering = [
  [],
  [ // 1. oldal
    ["box",3,2,36,"Ezüst Város, 2210 második nyara."],
    ["box dark",3,27,45,"Odakint ünnepi dobpergés. Nekem úgy szólt, mintha a kivégzésemre hívnának."],
    ["tr",2,56,46,"Ki találta ki, hogy a nyár közepén ünnepeljük a forradalmat?"],
    ["fx white",56,57,38,"Nyikk!",-9],
    ["east",2,74,34,"Ne nyavalyogj, Ahel!"],
    ["",6,88,87,"Alig aludtam. Éhes vagyok, pisilnem kell, a festék marja a szemem, és levegőt se kapok!"]
  ],
  [ // 2. oldal
    ["tl",52,20,45,"Te jó ég! Hogy bírsz ennyi nyűggel létezni?"],
    ["box dark",2,22,47,"Ahel a hátam mögött egyezett meg Sorasszal. Arról persze hallgatott."],
    ["box",2,58.2,47,"A temetésig ki kell adnom valakit Thomas gyilkosaként."],
    ["box dark",54,38,44,"Rohendar bűnbakot akar. Én nem küldhetek ártatlant a hóhér elé."],
    ["box dark",55,58.5,42,"Akkor miért sorolom magamban a neveket?"],
    ["box",2,69,34,"Uther meghívója csapda."],
    ["box dark",52,87,46,"Ha elmegyek, meghalok. Ha maradok, a városom éghet porig."]
  ],
  [ // 3. oldal
    ["box",3,24,44,"A Százszín Templom kapujában mi álltunk az élen."],
    ["box dark",51,30,46,"Ha lefújom az ünnepet, estére mindenki a háborúról suttog."],
    ["box",2,59,46,"Mögöttünk Dolor, a Főbíró."],
    ["box",54,61,44,"Mellette az Óházak vénje."],
    ["box",3,74,40,"Hét ezüstlovas a Főház védelmére."],
    ["box",54,74,43,"Négy lila vértes a bírák mellé."]
  ],
  [ // 4. oldal
    ["tr",2,26,52,"Hogy mosolyogjak, ha már csak pár napunk van hátra?"],
    ["tl",56,27,42,"Mosolyogj úgy, mintha újra látnád anyánkat."],
    ["box dark",2,56,45,"Egy pillanatra tényleg láttam."],
    ["box dark",53,54,45,"Aztán hallottam, ahogy Ahel markában roppan egy ezüstke csontja."],
    ["box dark",3,87,44,"Amikor megtudtuk, hogy a szüleink meghaltak…"],
    ["box dark",58,91,39,"…Ahel csak nevetett."]
  ],
  [ // 5. oldal
    ["tr",3,25,48,"Főházasszony, a papok készen állnak!"],
    ["tl",54,34,43,"Köszönöm, Divine."],
    ["box dark",2,59,45,"Limpiai merénylőktől tartott."],
    ["box dark",54,47,44,"Zárt hintót javasolt."],
    ["box dark",3,87,46,"De a népemnek látnia kellett az arcomat."],
    ["box dark",55,91,42,"A Főház nem fél."]
  ],
  [ // 6. oldal
    ["box",3,29,39,"A főpap és a főpapnő remegő kézzel emelték rám az ezüst nyakéket."],
    ["box dark",60,34,37,"A kőben ezer szín játszott."],
    ["box",3,48,33,"Egy pillanatra csend lett."],
    ["fx white",3,76,45,"Huss!",-9],
    ["box",3,89,52,"Aztán ezüstkék százai röppentek fel. Felharsantak a dudák."]
  ],
  [ // 7. oldal
    ["box",3,3,33,"A forradalom ünnepe."],
    ["box dark",51,41,46,"Azért találtuk ki, hogy legalább egy napig ne féljünk a háborútól."],
    ["box",3,54,38,"Valaha egész Valestera Limpia királyát szolgálta."],
    ["box",50,63,48,"A békeszerződéssel szabadok lettünk. Megválasztották az első Főházat."],
    ["box dark",3,76,41,"Mosolyogtam. Integettem."],
    ["box dark",59,87,38,"A kesztyűmben ökölbe szorult a kezem."]
  ],
  [ // 8. oldal
    ["box",2,2,43,"Fél óra múlva elértük a Szabadság szobrát."],
    ["box dark",58,20,40,"Legfelül már az én nevem állt."],
    ["box",2,52,47,"Térdre ereszkedtünk a márvány előtt."],
    ["box",55,53,43,"A főpap a Történetek Könyvéből olvasott."],
    ["fx",2,73,43,"Áááá!",-11]
  ],
  [ // 9. oldal
    ["box",2,20,43,"Egy rongyos öregember tört át a sorfalon."],
    ["box dark",62,23,35,"A kezében ezüsttőr."],
    ["box dark",2,57,42,"Ahel magához rántott."],
    ["box",55,56,41,"Divine már húzta a kardját."],
    ["box",3,71,27,"De az egyik lila vértes gyorsabb volt."],
    ["fx white",61,88,34,"Suhh!",-8]
  ],
  [ // 10. oldal
    ["fx white",2,3,33,"Sss!",-10],
    ["box",3,20,44,"Egyetlen suhintás. Az öreg holtan esett össze."],
    ["box dark",56,19,41,"Ahel ujjai a karomba vájtak."],
    ["box dark",53,39,45,"A légzése egyenletes maradt."],
    ["box dark",2,49,32,"Pajzsként tartott maga előtt."],
    ["tl",52,76,45,"Ne nézz oda!"],
    ["loud",9,89,60,"Mosolyogj, Prixy."]
  ],
  [ // 11. oldal
    ["loud",2,18,34,"Áruló!"],
    ["loud",47,22,51,"Limpiai mocsok!"],
    ["box dark",2,56,44,"Ugyanaz a mosoly, mint akkor a madarakkal."],
    ["tl",51,53,47,"A szertartásnak… folytatódnia kell."],
    ["box dark",42,67,55,"Újra felcsendült az ének. A nyakék most béklyóként húzott lefelé."],
    ["box dark",3,88,64,"Nem limpiai volt. A saját népem fia."]
  ],
  [ // 12. oldal
    ["box",3,19,44,"A templom kapujában már csak egyetlen dolgom maradt."],
    ["box dark",63,30,34,"Felemelni a jogart."],
    ["fx white",56,54,37,"Dörr!",-9],
    ["box",3,67,42,"Aranypor hullott Ezüst Városra."],
    ["box dark",39,78,57,"Odakint kezdődhetett a mulatság."]
  ],
  [ // 13. oldal
    ["fx white",4,18,36,"Döng!",-7],
    ["tl",2,46,46,"Csodás munka volt!"],
    ["fx",62,32,31,"Kopp!",-7],
    ["tl",2,75,48,"Az ünnep történetében először kíséreltek meg merényletet!"],
    ["",52,85,46,"És maga csodásnak nevezi ezt a véres katasztrófát?!"]
  ],
  [ // 14. oldal
    ["tl",2,18,49,"Főbíró, kérem! Volt már itt ájulás, sárdobálás…"],
    ["",2,45,46,"Egyszer még egy vad hüllőt is a tömegre engedtek!"],
    ["tr",52,45.5,46,"A saját népünkből még senki sem rontott ránk tőrrel!"],
    ["box dark",3,82,43,"Reggelre minden szavunk bejárja a várost."],
    ["box dark",55,87,42,"Egyetlen rossz szó, és kitör a pánik."]
  ],
  [ // 15. oldal
    ["east",2,3,33,"Az ünnep zavartalanul folytatódott."],
    ["",59,18,39,"Kivizsgáljuk az ügyet. De egy csavargó miatt minket nem érhet vád."],
    ["tl",3,33,59,"Hiszen ő nem is volt nefilin. Csak egy patkány, akár egy…"],
    ["box dark",2,48,42,"Majdnem kimondtam."],
    ["box dark",51,58,47,"Azt hívják így, akinek a bőre nem követi az évszakok színeit."],
    ["box dark",3,89,44,"Dolor családja építette a bíróságot."],
    ["box dark",52,89,45,"A vörös bőréért még őt is megszólják."]
  ],
  [ // 16. oldal
    ["tl",59,22,38,"Deviáns."],
    ["fx",56,47,37,"Reccs!",-9],
    ["box dark",3,84,38,"Dolor még le sem sújtott…"],
    ["box dark",52,89,45,"…a katonáim már a torkának szegezték a kardjukat."]
  ],
  [ // 17. oldal
    ["box",27,2,47,"A bírák gárdája erre a mieink ellen fordította a lándzsáit."],
    ["fx white",1,46,36,"Csing!",-8],
    ["loud tl",48,46,41,"Elég!"],
    ["tl",3,81,46,"Ahel, azonnal kérj bocsánatot!"],
    ["",50,88,47,"Felejtsük el ezt a méltatlan sértést!"]
  ],
  [ // 18. oldal
    ["east",2,4,32,"Elfelejteni?"],
    ["tl",3,19,46,"Ezt a percet mindketten meg fogják emlegetni."],
    ["tr",53,23,45,"A sértéseknek ára van. És én be fogom hajtani."],
    ["box",2,39,39,"A bírák követték Dolort."],
    ["box",53,51,45,"A nemesek az oldalajtón surrantak ki."],
    ["box dark",2,85,36,"A bátyám egy szót sem szólt."],
    ["box dark",47,89,50,"Meghajolt, mintha tapsra várna."]
  ],
  [ // 19. oldal
    ["box",3,2,40,"Később, a lakosztályomban."],
    ["tr",5,22,44,"Gyengének tűnök?"],
    ["tr",51,55,47,"Dehogy, Főházasszony!"],
    ["",2,66,39,"Ahogy elnémította azt az embert…"],
    ["br",57,66,41,"Én ilyenkor megdermedek."],
    ["tr",2,87,30,"Köszönöm."],
    ["box dark",55,90,43,"Még mindig remegett a keze."]
  ],
  [ // 20. oldal
    ["box",3,13,51,"Forró fürdőt kértem. Olyan forrót, amilyet csak bír a bőröm."],
    ["box dark",3,39,35,"Satay nem alszik."],
    ["box dark",54,49,43,"Lehunytam a szemem, és láttam, ahogy a templom összedől."],
    ["box dark",3,82,42,"Dolor még a tűznél is fényesebben izzott."],
    ["fx white",57,78,36,"Reccs!",-9]
  ],
  [ // 21. oldal
    ["box dark",2,18.4,43,"Uther szemében még égett a város."],
    ["box dark",53,18.4,45,"Aztán már csak Ahel mosolyát láttam. És azt a villanást."],
    ["",2,48,57,"Honnan volt egy csavargónak pénze ezüsttőrre?"],
    ["",62,51,35,"Biztosan lopta…"],
    ["box dark",3,59.5,48,"Inkább mást akartam látni."],
    ["box dark",3,92,42,"Nagyanyám fésűjét. Apa arany mandzsettagombjait."],
    ["box dark",51,92,46,"Anya meggylevesét. Szinte éreztem az illatát."]
  ],
  [ // 22. oldal
    ["box dark",3,24,44,"A barátnőmmel úgy nevettünk, hogy visszhangzott az erdő."],
    ["box dark",53,26,44,"Aztán a hajósfiú… Az első csókom."],
    ["fx white",7,39,23,"Pukk",-6],
    ["fx white",69,39,23,"Pukk",7]
  ]
];
