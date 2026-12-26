// Az oldal és a feliratok mérete százalékban értendő.
const prixy2Alt = [
  "Prixy az ünnepi menetben mosolyt erőltet az arcára. A tömeg fölött ezüstkék szállnak, az előtérben penge villan.",
  "A feldíszített Ezüst Város fölött, az ablak mögött három öltöztető igazítja Prixy ünneplőjét. A szoknya csipkéje a cipőjét súrolja.",
  "Ahel az ingnyakát rángatja. Aranyindák kúsznak a mandzsettáján, hátán a Főház címerével vonul el a meghajló hölgyek előtt.",
  "A kék kezű öltöztető megszorítja a fűzőt. Prixy a tükörben nézi a kifestett, rémült arcát, majd a bátyjára szól.",
  "Ahel gúnyolódik. Prixy gyilkos pillantása után felvillan az ősz tanácsi tiszt távozása és a bátyja korábbi vallomása.",
  "A szervezéssel töltött éjszaka után Prixy a szóbeszédtől tart. Képzeletében egy hóhér árnya vetül az üres tőkére.",
  "Prixy ujjai megállnak a lila selymen. Lehetséges áldozatok arcai bukkannak elő képzeletében. A kesztyűs tenyerére néz.",
  "A meghívó emléke Uther király kézcsókját idézi fel. A jelenben Prixy mosolyt kényszerít magára, mögötte penge alakú árnyék.",
  "Az óriási kapunál Prixy és Ahel mögé lép a toronymagas vörös főbíró. Másodikként az Óházak vénje csatlakozik hozzájuk.",
  "A kíséret a kapunál vár. Odakint az előkelők és a katonai sorfalak mögött a nép várja az indulást, a távolban a Szabadság szobra.",
  "Prixy a bátyjába karol. A kilépő testvérpár kényszeredett mosolya mögött Prixy suttogva kérdez. Ahel előreszegezett tekintettel felel.",
  "Anyjuk mosolya villan fel. Prixy visszafojtja a könnyeit, Ahel boldogan integet. A gyermekkori Ahel tenyeréből ezüst tollak hullanak.",
  "A gyászruhás testvérek szüleik halálhírével szembesülnek. Ahel nevetésén a pofon sem változtat.",
  "Divine ezüstszőrű lovon húzódik Prixy mellé. Jelentés közben is a tömeg kezeit és az ablakokat figyeli, mindenkit lehetséges veszélyként mér fel. Az úrnő felnéz rá.",
  "A zárt hintó elvetett terve után Prixy döntése és a két főpap jelenik meg. Az idős nefilinek szivárványszínben csillogó nyakéket emelnek a vállára.",
  "Az ezer színben ragyogó drágakőről az égre emelkednek a tekintetek. A kalitkából ezüstkék szabadulnak ki. Tűzijáték virágzik a nappali égbolton.",
  "Az elődök képmásait művészek viszik. A gyermekkórussal lila vértesek énekelnek. A sorkatonák halványrózsaszín lobogóin három ezüstkard fonódik össze. Artisták és táncosok varázsolnak fénycsíkokat a levegőbe.",
  "Történelmi visszatekintés Valestera múltjára. A király árnyékában térdeplő főurakat felkelők követik, majd szerződésre kerül a pecsét.",
  "Prixy mosolyogva integet, de megfeszül a keze a kesztyűben. A szűk fűző és a halántékán lecsorgó verejték elárulja, hogy alig kap levegőt.",
  "A hatalmas fehér márványkockánál a testvérek a kíséretükkel együtt letérdelnek. A főpap felütött könyvből kántál.",
  "Sikoly szakítja félbe az imát. Prixy odakapja a fejét. A nap ezüst tőrön villan meg egy rongyos, zöld bőrű öreg kezében, aki áttöri a sorfalat.",
  "Ahel erősen megszorítja Prixy felkarját, maga elé rántja. Divine kardot ránt, de az egyik lila vértes már meg is előzte.",
  "A lila páncélos pengéje egyetlen fényívben suhan. Az öreg szemében ezüstös villanás tükröződik. A tőr az emlékmű lábához hull.",
  "Ahel ujjai még Prixy felkarjába mélyednek. Vér színezi a szobor fehér márványát. Ahel a húga füléhez hajol.",
  "Divine testével takarja a felálló Prixyt. A lila vértesek sorfala eltakarja a holttestet. Először sírás, majd vádaskodás hallatszik.",
  "Ahel szája sarkában egy régi mosoly jelenik meg. Prixy felnéz, dönt, majd újra megfogja a bátyja karját. A főpap folytatja a szertartást.",
  "A testvérek mellett mutatványosok kacagnak. A konfetti aranyában vörös fény csillan. A megrémült Prixy előtt az öreg arca sejlik fel.",
  "A templomkapuhoz visszatérő Prixy átveszi az ezüst jogart a főpapnőtől. A fénygömbből kilövellő sugár az égbe fúródik, majd aranypor hullik a városra.",
  "Az ünneplők a bódék közt tolonganak, tallérokért cserélnek gazdát az ékszerek. Prixy felidézi, hogyan követték Ahelt az éjszakában.",
  "Az előkelők mögött becsukódik a kapu. Ahel leporolja az ujját. A főbíró egyetlen lépéssel elé terem, árnyéka elborítja Ahelt.",
  "Dolor felemeli a hangját. A hűvös templom boltozata alatt visszhangzanak az első merényletről mondott szavai, miközben Ahel hallgatja.",
  "Az Óházak vénje suhogó talárjában közelebb lép. Felemelt, remegő kézzel próbálja csillapítani Dolort. Korábbi ünnepségeket idéz fel az ájulástól a sárdobáláson és a varázspuffon át az elszabadult hüllőig.",
  "Dolor hirtelen a vénhez fordul. Néma szempárok szegeződnek a testvérpárra. Prixy körbepillant a félhomályban.",
  "Prixy felemelt állal beszél, de kesztyűs keze a ruhájába markol. Ajkán elakad a szó. A főbíró némán figyel.",
  "A bőrszíne miatt kirekesztett nefilin alakját a bíróság épülete követi. A főbíró háta mögött az előkelők összesúgnak.",
  "Dolor állkapcsa megfeszül. Ahel a füléhez hajol. Az egyetlen szóra Dolor ökle magasba lendül, karját vörös mágia futja be.",
  "Az ezüstkatonák félkörben Dolor torkának szegezik pengéiket. A bírák lila testőrei egyszerre koppantanak a kövön, majd előreszegezik lándzsáikat. A két csapat megmerevedik.",
  "Prixy rákiált a katonákra. A pengék megremegnek, de maradnak. Prixy a bátyjához fordul, és bocsánatkérést követel.",
  "Dolor leengedi az öklét. Elhalványul a vörös mágia. A főbíró hidegen közli, hogy behajtja a sértés árát. Ahel szélesen vigyorog.",
  "A bírák és a lila gárda eltávoznak Dolorral. Becsapódik a kapu. Az esti emlékképből visszatérve Ahel meghajol, majd egyedül hagyja húgát.",
  "A lakosztályban a szolgálók kioldják a fűzőt. A kérdésre megáll a kék bőrű öltöztető keze. A füle mögé simítja a haját.",
  "Az öltöztető zavartan, mégis őszintén felel. Prixy felé fordul, gyengéden megérinti még mindig remegő kezét, és megköszöni a szavait.",
  "Az utolsó ruhadarab is a padlóra hull. Prixy az ajtóban váró szolgálónak forró fürdőt rendel.",
  "A fürdőben a szolgáló a függöny mögé húzódik. A forró víz fölött pára száll, Prixy lehunyja a szemét.",
  "Látomásában Prixy az égő Ezüst Várost és az összeomló templomot látja. Dolor izzó alakját Rohendar követi, csizmája alatt szétpattan a korona.",
  "Uther szemében lángok égnek. A rémképben Ahel félmosolya és a tőr éle villan össze. Prixy szeme felpattan. A víz a peremet csapkodja. Prixy fehéredő ujjakkal markolja a medence szélét. Visszhangzó kérdésére maga próbálja elsuttogni a választ.",
  "Prixy intésére szivárványszínű buborékok emelkednek a magasba. Megjelenik a nagymamája a fésűvel, édesapja a mandzsettagombbal, édesanyja meggylevessel.",
  "A gyerekkori barátnőjével a fűben nevető Prixy emlékét a kikötőben elcsattanó első csók követi.",
  "A buborékok egymás után szétdurrannak. Prixy tenyerébe temeti könnyes arcát. Távolról magányos alakja látszik a növényekkel övezett fürdőben."
];

const prixy2Lettering = [
  [ // 0. oldal

  ],
  [ // 1. oldal
    ["box",3,2,50,"Forradalom után 2210. esztendő, a második nyár."],
    ["box",56,21,41,"Ezüst Város, az Ezüst Rend birodalma."],
    ["box dark",3,62,38,"A falakon át csak tompa zsongás hallatszott a fesztiválból."],
    ["box",60,69,37,"Három lány kellett hozzá, hogy rám adják ezt a ruhát."],
    ["box",3,84,44,"A csipke minden lépésemnél táncot járt. Én meg levegőt is alig kaptam."]
  ],
  [ // 2. oldal
    ["east long",2,4,36,"Mégis kinek az ötlete volt a forradalom ünnepét a nyár közepére tűzni?"],
    ["box",3,27,28,"Bátyám bőrét marta az izzadság."],
    ["box",3,84,42,"Annyi aranyat hímeztek a lila kabátjára, hogy minden lépésnél megzörrent."],
    ["box dark",52,88,45,"A hölgyek a címer láttán még mélyebben hajoltak meg."]
  ],
  [ // 3. oldal
    ["",3,3,30,"Ne nyavalyogj!"],
    ["box",3,16,37,"Még a bordáim is megreccsentek."],
    ["box",3,30,40,"Egy rémült idegen nézett vissza rám a festék alól. Egy éjjel tíz évet öregedtem."],
    ["box dark",50,53,47,"Minden dobpergésre összerándult a gyomrom. Mintha a saját kivégzésemre hívtak volna."],
    ["west long",56,67,41,"Fűzőt préselnek rám, a sminkem marja a szemem, éhes vagyok, és feszít a húgyhólyagom."],
    ["tl",61,91,36,"Ráadásul alig aludtam."]
  ],
  [ // 4. oldal
    ["east",3,3,25,"Te jó ég!"],
    ["east long",3,16,39,"Hogy bírsz ennyi nyűggel egyszerre létezni?"],
    ["box",56,33,41,"Egy pillantással feleltem. Aztán már kerültem a tekintetét."],
    ["box",3,87,44,"A Mágus Tanács tisztjének távozása óta nem volt alkalmunk beszélni."],
    ["box dark",53,85,44,"Ahel a hátam mögött kötött paktumot. Már a Soras királyság nevére is görcsbe rándult a gyomrom."]
  ],
  [ // 5. oldal
    ["box",3,3,44,"A háború fenyegetett, de nekem nyomban neki kellett látnom az ünnep szervezésének."],
    ["box",3,41,43,"Ha elnapolom, a suttogásnak semmi sem szab gátat."],
    ["box dark",68,54,30,"A rend látszatára szükség volt."],
    ["box",3,66,34,"Egy nap alatt hogy találhattam volna bűnbakot? Nem is akartam."],
    ["box dark",54,66,43,"Beleborzongtam. Csak hogy a gyanakvó tömeg elhallgasson, küldjek a hóhér elé egy vadidegent?"]
  ],
  [ // 6. oldal
    ["box",3,3,43,"Megállt az ujjam a selymen. Észre sem vettem, mit művelek."],
    ["box dark",3,33,39,"Már arcokat kerestem hozzá. Egyiket a másik után."],
    ["box",60,64,37,"Kivert a víz, hogy ilyen hidegvérrel tervezgetek."],
    ["box dark",3,75,33,"Hogy mossam tisztára a kezem, és mentsem meg hazámat a pusztulástól?"]
  ],
  [ // 7. oldal
    ["box",3,3,43,"Uther király meghívója. Biztos voltam benne, hogy halálos csapda."],
    ["box",3,51,43,"Amikor találkoztunk, a tekintetétől elfogyott körülöttem a levegő."],
    ["box",53,53,44,"Még éreztem a jéghideg ujjait, ahogy kezet csókolt. És az a megjátszott mosoly…"],
    ["box dark",3,66,33,"Úgy tettem, mintha minden rendben lenne. Már éreztem a fejem fölött a hideg acélt. Bármikor lesújthatott."]
  ],
  [ // 8. oldal
    ["box",3,2,31,"A templom ötembernyi magas kapuja előtt mi ketten álltunk a menet élére a Főház képviseletében."],
    ["box",3,45,45,"A főbíró vörös bőrű, deviánsnak bélyegzett nefilin volt. A legmagasabb katona is eltörpült mellette."],
    ["box dark",3,84,40,"Ahol elhaladt, elcsendesedtek az emberek. Még a lábukat is visszahúzták."],
    ["box",55,88,42,"Mellette a múltat az Óházak vénje képviselte, a legidősebb élő főúr."]
  ],
  [ // 9. oldal
    ["box",3,2,47,"Mögöttük hét ezüstkatona ült mozdulatlanul ezüstszőrű lován."],
    ["box",62,35,35,"Velük négy testőr várakozott mélylila vértben."],
    ["box",68,49,29,"A többi Óház küldöttei, az előkelő családok és a bírák odakint várták, hogy a kijelölt helyeken csatlakozzanak."],
    ["box",3,70,42,"A katonák már az utcák két szélére szorították a tömeget."],
    ["box dark",55,85,42,"Félórás út várt ránk a városon át a nagy térig, a Szabadság szobráig."]
  ],
  [ // 10. oldal
    ["box",3,4,42,"Határozottan Ahelbe karoltam. Elindultunk a vakító fény felé."],
    ["tr long",3,53,43,"Hogyan játsszuk el, mintha minden rendben lenne, miközben alig néhány nap választ el minket a haláltól?"],
    ["box",57,60,40,"A mosoly alatt alig mozgott a szám."],
    ["east long",3,75,42,"Mosolyogj úgy, mintha újra látnád anyánkat."]
  ],
  [ // 11. oldal
    ["box dark",55,4,42,"Kegyetlenül fájt az emlék. Gyorsan visszanyeltem a könnyeimet."],
    ["box",3,23,31,"Ahel sugárzott. Úgy integetett, mint aki igazán élvezi a dicsőséget."],
    ["box dark",57,58,40,"És ez megrémített."],
    ["box",55,75,42,"Még hallottam a csontok száraz roppanását. Gyerekkorában rezzenéstelen arccal végzett az ezüstkékkel."]
  ],
  [ // 12. oldal
    ["box",3,20,43,"Csendes fiú volt. Néha már-már együgyűnek tűnt."],
    ["box dark",52,24,45,"Amikor megjött a szüleink halálhíre…"],
    ["box",3,38,43,"…sírás helyett valami torz, gyerekes vihogás tört ki belőle."],
    ["box dark",3,88,41,"Hiába pofoztam. Mintha falat ütöttem volna."]
  ],
  [ // 13. oldal
    ["box",3,33,43,"A hetedik lovas, a leghűségesebb testőröm, mellém húzódott."],
    ["tl",20,24,44,"Főházasszony, a papok készen állnak!"],
    ["box",48,47,32,"Két méter színtiszta izom."],
    ["box dark",48,60,49,"Minden kézre és ablakrésre figyelt. A tömeg magától hátrált."],
    ["east",14,79,31,"Köszönöm, Divine."]
  ],
  [ // 14. oldal
    ["box",3,3,46,"Divine a limpiai merénylőktől tartott. Azt javasolta, zárt hintóban, behúzott függöny mögött utazzam."],
    ["box dark",3,29,34,"Szó sem lehetett róla. A népnek látnia kellett, hogy a Főház nem fél."],
    ["box",3,84,40,"A menet megállt a főpap és a főpapnő előtt."],
    ["box",54,86,43,"A két szentként tisztelt öreg remegő kézzel a vállamra emelte a súlyos ezüst nyakéket."]
  ],
  [ // 15. oldal
    ["box",3,3,33,"A kő ezer színben játszott."],
    ["box",3,34,44,"A tömeg egyszerre vett levegőt. Várták a csodát."],
    ["box",3,48,43,"Ezüstkék százait engedték szabadon."],
    ["box dark",52,90,45,"Felharsantak a dudák. A tűzijáték alatt továbbindultunk."]
  ],
  [ // 16. oldal
    ["box",3,2,43,"A művészek elődeink képmásait hordozták körbe. A gyerekekkel együtt énekeltek a lila páncélosok."],
    ["box",3,49,44,"Lándzsáik az égnek meredtek."],
    ["box",3,58,43,"Mögöttünk a sorkatonák vitték a három ezüstkard zászlóit."],
    ["box",3,82,43,"A táncosok és artisták fénycsíkokat varázsoltak a levegőbe."],
    ["box dark",53,87,44,"A háborús félelem elűzésére találták ki ezt az ünnepet. Épp most volt rá a legnagyobb szükség."]
  ],
  [ // 17. oldal
    ["box",3,3,46,"Aznap ünnepeltük az Ezüst Rendben a Forradalmat, amely örökre megváltoztatta Valestera varázsvilágát."],
    ["box",53,33,44,"Azelőtt egyetlen uradalomnak sem volt önálló vezetése. Mindenki Limpia mindenkori királyának engedelmeskedett."],
    ["box dark",3,66,44,"A szabadságot a véres forradalom és az azt követő szerződés hozta el."],
    ["box",64,85,33,"Ekkor emelkedett fel az Ezüst Rend első Főháza is."]
  ],
  [ // 18. oldal
    ["box",3,34,41,"Végig görcsben volt a gyomrom. Bármelyik pillanatban megölhettek."],
    ["box dark",3,50,42,"Mosolyogva intettem, de a kezem mindig ökölbe szorult."],
    ["box",52,64,45,"Minden nyelés fájt. A fűző percről percre szűkebbnek tűnt."],
    ["box dark",54,84,43,"Hiába próbáltam mélyet lélegezni, a fülemben csak a vérem dobolását hallottam."]
  ],
  [ // 19. oldal
    ["box",3,2,42,"Elértük a Szabadság szobrát. A fehér márványba minden eddigi Főház nevét bevésték."],
    ["box dark",55,31,42,"Legfelül, a legújabb sorban az én nevem állt."],
    ["box",3,57,41,"Térdre ereszkedtünk a hideg kő előtt. Fojtogató csend lett."],
    ["box",3,77,44,"Egyedül a főpap kántált. A Történetek Könyvéből olvasta fel őseink dicső tetteit."]
  ],
  [ // 20. oldal
    ["fx",49,4,41,"ÁÁÁÁ!",-7],
    ["box",3,44,22,"Mind odanéztünk. A pap is elakadt."],
    ["box",55,58,42,"Egy rongyos, piszkos zöld bőrű öregember tört át a katonák között."],
    ["box dark",3,86,42,"Hihetetlen gyorsan rontott rám. Ezüst tőr villant a kezében."]
  ],
  [ // 21. oldal
    ["box",62,2,35,"Mintha megállt volna az idő. Majdnem megsüketültem a sikoltozástól."],
    ["box dark",69,34,28,"Ahel vadul magához rántott."],
    ["box",54,53,43,"Divine egyetlen mozdulattal rántotta ki széles ezüstkardját."],
    ["box",3,92,42,"Az egyik lila páncélos még nála is gyorsabb volt."]
  ],
  [ // 22. oldal
    ["box",39,2,48,"Egyetlen suhintás. A vékony penge úgy szelte át a nyakát, mintha levegőbe vágott volna."],
    ["box dark",54,33,43,"Sem csattanás, sem ellenállás. Csak egy halk, nedves sisszenés."],
    ["box dark",3,45.5,44,"Az öreg szemében utoljára a halál fémes fényköre villant."],
    ["box",53,66,44,"A feje a porba gurult. A teste tompa puffanással rogyott össze a márványtömb tövében."]
  ],
  [ // 23. oldal
    ["box",56,3,41,"A csend jobban fájt a sikolynál. Ahel még mindig szorította a felkaromat."],
    ["box dark",56,22.5,41,"Pajzsként tartott maga előtt. A mellkasa egyenletesen emelkedett és süllyedt. Egy cseppet sem félt."],
    ["box",3,42,45,"Friss, sötétvörös vér folyt végig a szobor talpán."],
    ["tl",65,71,29,"Ne nézz oda!"],
    ["box",3,77,34,"Ez parancs volt. Aggodalomnak nyoma sem volt a hangjában."],
    ["tl",58,80,33,"Mosolyogj, Prixy."]
  ],
  [ // 24. oldal
    ["box",3,28,43,"Remegve próbáltam felállni. Divine eltakart a tömeg elől."],
    ["box",3,51,39,"A lila páncélosok élő falat vontak a holttest köré."],
    ["box dark",56,53,41,"Egy-két fojtott zokszó. Aztán a morajlásból átok lett."],
    ["bl",43,71,21,"Áruló!"],
    ["tl",3,92,33,"Limpiai mocsok!"],
    ["box",49,92,48,"Az öreg már nem hallotta."]
  ],
  [ // 25. oldal
    ["box",61,11,36,"A vér láttán megrándult a szája sarka. A madarai halálát is ilyen nyugodtan figyelte."],
    ["box",3,27,30,"Összenéztünk."],
    ["box",3,49,36,"A torkomban éreztem az epét."],
    ["tl",49,45,45,"A szertartásnak… folytatódnia kell."],
    ["box",62,59,35,"Ahelbe kapaszkodtam, hogy össze ne essek."],
    ["box",59,82,38,"A főpap remegő kézzel, egyre hangosabban énekelt. Mintha elűzhetné az emléket."],
    ["box dark",3,90,43,"Továbbindultunk. A nyakék béklyóként húzott lefelé."]
  ],
  [ // 26. oldal
    ["box",3,16,26,"Minden lépésnél küzdöttem, hogy el ne fussak a vér és a halál elől."],
    ["box",44,31,39,"Az ujjongástól és a mutatványosok kacagásától felfordult a gyomrom."],
    ["box",3,42,29,"Minden aranyszemcsén és konfettin a márványra folyt vért láttam."],
    ["box dark",3,78,40,"Nem limpiai merénylő volt."],
    ["box dark",3,89,40,"A saját népem fia."]
  ],
  [ // 27. oldal
    ["box",3,1.5,41,"Az utolsó szertartás következett."],
    ["box",60,19,37,"A főpapnő remegve nyújtotta át a jogart."],
    ["box",62,31,35,"Felemeltem. A fénygömbből sugár hasított a felhőkön és a bűvölt szivárványokon át."],
    ["fx",57,59,35,"DÖRRR!",-7],
    ["box dark",3,87,47,"A magasban szétrobbant a fény. Aranyló por ragyogta be az egész várost."]
  ],
  [ // 28. oldal
    ["box",3,2,42,"Kezdődött a mulatság. A helyiek és a felvonulók együtt ünnepeltek."],
    ["box",54,31,43,"Megnyitottak az árusok. Ételt, ékszereket, haszontalan csecsebecséket kínáltak."],
    ["box dark",3,47,45,"Évszázadok óta tilos volt bordélyt tartani a Rendben. Az egész világ lássa, milyen tiszták és erkölcsösek vagyunk!"],
    ["box",3,69,32,"Én azért tudtam, hová jár a fivérem."],
    ["box dark",37,69,60,"Pár aranytallérért bárki követte Ahelt, és jelentette a Főháznak, ha titkos orgián járt."]
  ],
  [ // 29. oldal
    ["box",3,1.5,66,"Bevonultunk az előkelőkkel a templom hűvösébe. A kapu kizárta a külvilág zaját."],
    ["tr",3,51,36,"Csodás munka volt!"],
    ["fx",75,46,22,"DONG!",-7],
    ["box",3,81,39,"A főbíró mellkasa vadul hullámzott. Árnyéka egészen elnyelte Ahelt."],
    ["box dark",56,88,41,"A bátyámnak hátra kellett hajtania a fejét, hogy a szemébe nézhessen."]
  ],
  [ // 30. oldal
    ["west",54,4,43,"Meglepő pimaszság, amit megenged magának!"],
    ["west long",56,26,41,"A forradalmi ünnepségek történetében ez volt az első eset, hogy merényletet kíséreltek meg,"],
    ["tl",50,62,44,"maga pedig csodásnak nevezi?"],
    ["",3,79,42,"Ez katasztrófa volt. Egy véres, gyalázatos katasztrófa."]
  ],
  [ // 31. oldal
    ["br",3,2,33,"Kérem, Főbíró!"],
    ["tr long",3,20,47,"Fékezze az indulatait. Láttunk már korábban is… zavaró incidenseket."],
    ["long",2,33.5,46,"Volt, hogy az aktuális Főház elájult a hőségtől,"],
    ["long",53,43,44,"vagy éppen sárral dobálták meg a kíséretet."],
    ["long",3,63,43,"Robbantottak már varázspuffot a lábaink alatt, sőt, egyszer egy megvadult hüllőt is a tömegre szabadítottak."],
    ["",31,89,44,"Ez az ünnep sosem volt veszélytelen."]
  ],
  [ // 32. oldal
    ["east long",22,2,35,"De sosem esett meg, hogy a saját népünkből valaki tőrrel rontson ránk."],
    ["east long",22,17,35,"Ez nem csínytevés volt, hanem kivégzési kísérlet."],
    ["box",3,46,43,"Dolor a sarokba szorította a bátyámat. Összerándult a gyomrom."],
    ["box",53,46,44,"Szemrehányó tekintetek. Reggelre a város mindent megtud."],
    ["box dark",3,80,40,"Minden szót és rezdülést. Elég egyetlen hiba, és a háborús félelem, amit ma el akartunk fojtani, káoszt szít."]
  ],
  [ // 33. oldal
    ["east long",3,2,47,"A fesztivál és a megemlékezés zavartalanul folytatódott."],
    ["east long",3,15,50,"Egyetértek, az eset alapos kivizsgálást igényel, de nem érhet minket bírálat azért, mert egy koszos csavargó elvesztette az eszét."],
    ["",3,55,43,"Hiszen… ő nem is volt nefilin."],
    ["tr",54,55,43,"Csak egy patkány, akár egy…"],
    ["box dark",3,68,34,"Deviáns. Már a nyelvemen volt. Ha kimondom, végleg elveszítem Dolort."],
    ["box",67,80,30,"A törékeny békét az én hatalmam és a főbíró igazságszolgáltatása tartotta fenn."]
  ],
  [ // 34. oldal
    ["box",3,2,45,"Gyűlöltem ezt. Miért ítéljünk meg bárkit is a bőre színe alapján?"],
    ["box dark",53,21,44,"Nálunk akinek a színe nem illett az évszakok rendjébe, azt deviánsnak bélyegezték és kitaszították."],
    ["box",3,40,46,"Dolor családja a leggazdagabbak közé tartozott. Ők alapították a bíróságot, az épületét is ők emelték."],
    ["box",3,68,42,"Termete, rangja, vagyona tekintélyt szerzett neki."],
    ["box dark",56,85,41,"De zárt ajtók mögött őt sem kímélték a megjegyzésektől."]
  ],
  [ // 35. oldal
    ["box",3,18,44,"Dolor állkapcsa megfeszült."],
    ["box",53,18,44,"Ahel kivárt. Már nem bírtuk a csendet."],
    ["west",74,40,23,"Deviáns."],
    ["fx",61,55,32,"RECCS!",-7],
    ["box dark",3,84,46,"A főbíró bőre alól izzó vörös erő tört elő. Egyetlen ütéssel összezúzhatta volna azt az elégedett arcot."]
  ],
  [ // 36. oldal
    ["fx",33,9.5,32,"CSÖRREN!",-7],
    ["box",57,20.5,40,"A Főház esküdt őrei gyorsabbak voltak."],
    ["box dark",54,39,43,"Félkörbe zárták Dolort. A kardjukat a torkának szegezték. Nem ismertek irgalmat."],
    ["fx",36,58,25,"KOPP!",-7],
    ["box",3,73,43,"A bírák lila gárdája az ezüstkatonák sorának réseit vette célba."],
    ["box dark",3,91,94,"Mágia és puskapor szaga vibrált a levegőben. Egy hiba, és vér folyik a szentélyben."]
  ],
  [ // 37. oldal
    ["loud east",5,9,26,"Elég!"],
    ["box dark",3,28,45,"Az egész nap benne volt ebben az egy szóban. Parancs volt."],
    ["box",53,42,44,"A pengék alig észrevehetően megremegtek. Senki sem tágított."],
    ["br",3,55,34,"Ahel, azonnal kérj bocsánatot!"],
    ["tl long",5,86,48,"Felejtsük el ezt a méltatlan sértést, most rögtön!"]
  ],
  [ // 38. oldal
    ["box",54,3,43,"A vörös izzás sercegve húzódott a bőre alá. Lassan lecsillapodott a légzése."],
    ["east",3,25,32,"Elfelejteni?"],
    ["west long",60,33,37,"Abban biztos lehet, Főházasszony, hogy ezt a percet mindketten meg fogják emlegetni."],
    ["east long",3,49,40,"A sértéseknek ára van… és én be fogom hajtani."],
    ["box",3,74,43,"A düh helyét hideg számítás vette át. Ahel úgy vigyorgott rám, mintha tapsra várna egy tréfa után."],
    ["box dark",3,88,45,"Sem bűntudat, sem félelem. Megborzongtam attól az elégedettségtől."]
  ],
  [ // 39. oldal
    ["box",3,2,44,"Dolor a sápadt bírákkal és a lila gárdával távozott."],
    ["box",54,16,43,"Az Óházak tagjai és a nemesek az oldalajtókon surrantak ki. Senki sem akarta látni a leszámolást."],
    ["fx",40,32,28,"BUMM!",-7],
    ["box dark",2,47,26,"Este, amíg bontották a ruhámat, újra láttam…"],
    ["box",33,47,25,"…a pimasz félmosolyt. Ahel nem kért bocsánatot."],
    ["box",3,67,52,"Megszólalni sem hagyott. Mint egy színész, meghajolt, és némán kisétált a fénybe."],
    ["box dark",42,92,55,"Rám maradt a vér emléke meg a fojtogató csend."]
  ],
  [ // 40. oldal
    ["box",3,25,43,"Végre csend volt. A lányok óvatosan fejtettek ki a nehéz selyemből."],
    ["box",53,28,44,"A falon futó növények opálosan lüktettek, mintha lélegzett volna a szoba."],
    ["east",3,45,26,"Gyengének tűnök?"],
    ["box dark",3,57,32,"Olyan vékonyan szólt a hangom ebben az óriási teremben."],
    ["box",3,92,43,"A keze megállt a zsinóron."],
    ["box",53,89,44,"Akkor nézett fel, amikor a vállam kiszabadult a merev kelméből."]
  ],
  [ // 41. oldal
    ["east",3,2,35,"Dehogy, Főházasszony!"],
    ["east long",3,12,46,"Mármint… attól, mert nem tornyosul mások fölé, és nem csillogó páncélban osztja a parancsokat… az erő nem csak ebből fakad."],
    ["west long",50,35,47,"Ahogy megállt előttük… ahogy elnémította azt a hatalmas embert…"],
    ["west long",50,49,47,"Én nem lennék képes rá. Ha egy férfi így néz rám, nekem megdermed a testem."],
    ["box",3,79,35,"Beleborzongott az emlékbe. Még éreztem ujjai remegését."],
    ["tl",3,92,26,"Köszönöm."]
  ],
  [ // 42. oldal
    ["box",3,3,43,"Az utolsó ruhadarabbal mintha a Főházasság súlyát is levetettem volna."],
    ["box dark",55,25,42,"Védtelenül, meztelenül álltam a derengésben. Csak a bőröm hűvöséből tudtam, hogy élek."],
    ["east",3,50,40,"Készítsétek a fürdőmet!"],
    ["box",3,59,40,"A hangomban még ott csengett az uralkodó éle."],
    ["east",3,86,44,"Forrót… minél forróbbat!"]
  ],
  [ // 43. oldal
    ["box",3,2,42,"Lassan ereszkedtem a vízbe. Intettem. A lányok meghajoltak, és kihátráltak a függöny mögé."],
    ["box",55,31,42,"A csempék közt pára táncolt. Amint egyedül maradtam, marni kezdte a bőrömet a forróság."],
    ["box",3,49,32,"Leolvadt rólam az ünnepi púder, az utca pora, a félelem ragacsos verítéke."],
    ["box dark",3,73,43,"Lehunyhattam a szemem, de a sötétben sem volt nyugtom."],
    ["box dark",3,90,35,"Satay nem alszik."]
  ],
  [ // 44. oldal
    ["box dark",3,3,43,"Újra láttam Ezüst Várost lángokban. A romok közül gyerekek elhaló, rekedt sikolyát hallottam."],
    ["box",53,24,44,"A büszkeségünk, az óriási templom lassan magába roskadt. Mindent maga alá temetett, ami szent volt."],
    ["box dark",3,79,44,"A füstből Dolor lépett elő. Lávaként izzott a bőre."],
    ["box",54,61,43,"Aztán a Mágus Tanács tisztjének üveges tekintete. Csizmája alatt kettétört a Főházi korona. A kövek szilánkokra robbantak."]
  ],
  [ // 45. oldal
    ["box dark",3,3,34,"Uther király bosszúra szomjazott. A szemében a város tüzét láttam, benne vonagló nefilinek árnyait."],
    ["box",3,36,43,"Végül csak Ahel önelégült félmosolya maradt. És a gyilkos ezüst tőr élén megvillanó napfény."],
    ["west long",59,67,38,"Honnan volt egy mocskos csavargónak pénze ezüst tőrre?"],
    ["tr",3,91,34,"Biztosan lopta…"]
  ],
  [ // 46. oldal
    ["box dark",3,2,41,"Már magam sem hittem el."],
    ["box",3,10,38,"Intettem. A vízből és az ezüstkelyhek mécseseiből színes buborékok szálltak fel. Emlékeket hívtam elő bennük."],
    ["box",3,43,37,"A nagymamám. Hallottam, ahogy a fésű puhán serceg a sötét hajában."],
    ["box",3,91,45,"Apám komolyan igazgatta arany mandzsettagombjait."],
    ["box",53,91,44,"Anyám meggylevese. Szinte éreztem az illatát a párában."]
  ],
  [ // 47. oldal
    ["box",3,28,33,"A gyerekkori barátnőmmel a fűben hemperegtünk. A nevetésünktől visszhangzott az erdő széle."],
    ["box",3,46,34,"És az első szerelmem. Az a sötét bőrű, idegen hajósfiú. Milyen bátortalanul csókolt meg…"],
    ["box dark",3,88,43,"Akkor eltört bennem valami."]
  ],
  [ // 48. oldal
    ["box",3,2,42,"Rázkódni kezdtem. A buborékok sorra szétpukkantak."],
    ["box dark",64,41,33,"Keserves zokogás tört fel belőlem."],
    ["box",3,58,45,"A mellkasomhoz húztam a térdem, és a saját karomba kapaszkodtam."],
    ["box dark",52,87,45,"Mintha csak így tarthattam volna magam egyben."]
  ]
];
