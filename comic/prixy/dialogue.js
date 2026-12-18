// A buborékok helye és szélessége az oldal százalékában.
const prixyAlt = [
  "Prixy Florento a királyi behívót szorítja. Mögötte Ahel áll, a víztükrön Ezüst Város fényei és lángjai csillognak.",
  "Ezüst Város fölé magasodik a Százszín Templom. Prixy a király levelét olvassa. Ahel a kardjára támaszkodik.",
  "Prixy az asztalra csapja a levelet. Ahel a kardja markolatán dobol, a csizmáját az íróasztalra teszi.",
  "Prixy az ablakhoz lép. A színes lombokon túl ezüsttornyok sora látszik. A nő arcán könnycsepp fut végig.",
  "Ahel arcáról eltűnik a mosoly. Prixy a tenyerébe temeti az arcát, a bátyja előrehajol az asztal fölött.",
  "Aranytallérok és katonák. A dolgozószoba festményén Vasszakál harcosai felégetik a várost.",
  "Prixy összekulcsolja a kezét. Ahel egy pillanatra elhallgat, a húga gyanakodva néz rá.",
  "Az intéző kopogtat. Prixy a válla fölött még visszaszól Ahelnek, majd lesiet a templom lépcsőin.",
  "A kapuban Madam Rohendar és két fehér köpenyes küldött vár. A Tiszt fénygömbje elvakítja Prixyt.",
  "Prixy felidézi a választás napját. Szülei ünnepi vacsorával várják a testvéreket, a három vén a koronáról dönt.",
  "Prixy fejére kerül a korona. Ahel féltékenyen nézi. A szülők sírjánál, majd az íróasztalánál is egyedül van a nő.",
  "Rohendar közel hajol Prixyhez. A Főház maga előtt látja a lángoló Ezüst Várost.",
  "A látomás tüzei még ott égnek Prixy szemében. A Tiszt a szemüvege fölött fürkészi.",
  "Prixy a szája elé kapja a kezét. Rohendar halvány mosollyal pöccint le egy porszemet a köpenyéről.",
  "A Tanács távozik, a kapu becsapódik. Prixy a koronájához ér. A karzat árnyékában Ahel figyel."
];

const prixyLettering = [
  [],
  [ // 1. oldal
    ["box",3,2,43,"2210, a második nyár. Ezüst Város."],
    ["box dark",53,17,44,"A Százszín Templomban órák óta ugyanazt a levelet olvastam."],
    ["box",2,29,43,"Uther király parancsa. Meg kell jelennem Thomas herceg temetésén…"],
    ["box dark",54,49.5,43,"…és az utána következő ünnepi vacsorán."],
    ["box dark",3,60,44,"A bátyám, Ahel, láthatóan élvezte a helyzetet."],
    ["tr",49,76,48,"Ha elmész, megölnek, Prixy."]
  ],
  [ // 2. oldal
    ["bl",62,3,36,"Ha nem megyek, azzal hadat üzenünk!"],
    ["loud",4,22,35,"Ez csapda!"],
    ["fx",3,48,36,"Kopp",-8],
    ["tr",52,53.4,46,"Örülsz, hogy rám maradt az uralkodás?"],
    ["east",5,65,48,"Ha engem választanak, most nem lehetnék hadvezér."],
    ["tr",33,88,62,"És ugyan ki volna nálam alkalmasabb rá, húgom?"]
  ],
  [ // 3. oldal
    ["tl",3,20,46,"Bárki. A saját árnyékodban is elbotlasz, te fajankó."],
    ["box dark",3,34,40,"Gyerekkorunkban mindenben versenyeztünk. Mindig én nyertem."],
    ["box",4,57,38,"Most az ablakból néztem, mit veszíthetek."],
    ["",3,72,37,"Nem akarom látni, ahogy felégetik."],
    ["",3,87.5,40,"Négy követet küldök. Ha bajuk esik, az hadüzenet."]
  ],
  [ // 4. oldal
    ["tr",29,18,53,"Te fejben már elvesztetted ezt a háborút, húgom."],
    ["tl",3,52,44,"Ki ölte meg Thomast? Ki akar minket háborúba rántani?"],
    ["tr",53,53,43,"Miért éppen az én harcom ez?"],
    ["tl loud",3,79,40,"A mi harcunk!"],
    ["tl",24,88,72,"A népünk régóta vívja. Minden egyes alkalommal, amikor adót fizet."]
  ],
  [ // 5. oldal
    ["",2,2,41,"Mi fizettük Uther hadjáratait! Most meg Oázisnak tartozik."],
    ["",54,16,44,"És mit tett értünk Limpia, amikor Vasszakál ránk támadt?"],
    ["box dark",3,30,40,"Ahel tekintete az ostromot ábrázoló festményre tévedt."],
    ["",52,54,46,"Végignézték, ahogy elég a városunk. A Mágus Tanács segített újjáépíteni."],
    ["tl",3,88,49,"Ha mindent megtorolnánk, egy mágus se maradna életben."],
    ["tr",56,90,42,"Limpia már nem olyan erős, mint hiszed."]
  ],
  [ // 6. oldal
    ["tr",2,20,45,"Félek. Féltem a népemet. De te miért nem félsz, Ahel?"],
    ["tr",51,24,46,"A bajnokuk elment. A szövetségeik széthullanak."],
    ["tl",3,50,44,"Ha összefogunk, szabadok lehetünk! Én már…"],
    ["box dark",57,55,40,"Hirtelen elhallgatott."],
    ["tr",4,84,39,"Mit tettél?"],
    ["tl",52,89,44,"Tárgyaltam Soras királyságával."]
  ],
  [ // 7. oldal
    ["fx",58,7,37,"Kopp!",-9],
    ["tl",2,36,37,"Főház asszony! A Mágus Tanács küldöttsége keresi!"],
    ["tl",47,37,48,"Jól tetted, hogy szóltál."],
    ["box dark",3,50,48,"Ahelnek csak annyit súgtam oda, hogy még nem végeztünk."],
    ["box",60,69,37,"Tizenkét szint a kapuig. Végig ugyanaz járt a fejemben."],
    ["box dark",3,89,51,"A Tanács csak akkor jön, ha nagy a baj. Le akarnak tartóztatni?"]
  ],
  [ // 8. oldal
    ["box dark",3,2,35,"Madam Rohendar. A Mágus Tanács Tisztje."],
    ["tl",45,27,51,"Üdvözlöm, Főház asszony!"],
    ["box",3,36,49,"Két küldött kísérte. Mindhármuk köpenyén ott volt a Tanács madara."],
    ["",58,48,39,"Színes, illatos, káprázatos…"],
    ["",46,59,50,"Milyen mulandó ez a sok dísz!"],
    ["tl",2,87.5,47,"Thomas halála megzavarta a rendet."],
    ["tr",52,90.5,46,"Mit vár tőlem a Tanács?"]
  ],
  [ // 9. oldal
    ["box dark",3,23.5,43,"„Önnek csak nyolc évre szól a hatalma. Mi a rendért felelünk.”"],
    ["box",48,23.5,49,"Eszembe jutott a nap, amikor az Óházak a mi családunkat választották."],
    ["box dark",3,54,44,"Anyám a kedvencemet főzte. Meggylevest."],
    ["box dark",53,54,45,"Ahelnek kéklevélbe göngyölt hús jutott. Apám sírt örömében."],
    ["box",3,80,52,"Nyolc évre szólt a megbízatás. A család három vénje döntött a koronáról."]
  ],
  [ // 10. oldal
    ["box",3,3,33,"Huszonnyolc éves voltam, amikor rám esett a választás."],
    ["box dark",56,23,41,"Ahel arcát sosem felejtem el."],
    ["box",3,54,40,"Hadvezérnek neveztem ki. Féltem, hogy máskülönben bosszút áll."],
    ["box dark",53,55,44,"Egy év múlva a szüleink meghaltak. Hamarosan a nagyszüleink is."],
    ["box dark",3,69,34,"Négy év telt el."],
    ["box dark",62,89,35,"És még négyet kell kibírnom."]
  ],
  [ // 11. oldal
    ["tr",49,16,48,"Az őreink éjjel-nappal keresik a gyilkost. Ha elfogjuk, kiadjuk Limpiának."],
    ["tl",3,23,44,"Ha nem lesz hamarosan bűnös, Uther maga jelöl ki egyet."],
    ["box",3,61,44,"„És kitör a háború. Mágusok milliói halnak meg. A romokon zsarnokok osztoznak.”"],
    ["",4,79,40,"Látja maga előtt?"],
    ["",50,88,47,"Igen. De nem tetszik, amit látok."]
  ],
  [ // 12. oldal
    ["",3,4,43,"Limpia rengeteg arannyal tartozik Oázisnak. És a Tanácsnak is."],
    ["",4,22,44,"Kár volna ennyi életért egy kis… félreértés miatt."],
    ["box dark",59,22,39,"Rohendar hangja meg sem remegett."],
    ["tl",2,53,45,"Mikorra lesz meg a gyilkos?"],
    ["tl",53,55,44,"Ha kapunk még pár napot…"],
    ["",3,70,30,"Annyi ideje már nincs."],
    ["loud",23,90,54,"Készen áll a bűnös?"]
  ],
  [ // 13. oldal
    ["",55,4,42,"Hatalmas mágus legyen. Rettenthetetlen harcos."],
    ["",42,20,55,"Mit szólnának, ha egy útonálló végzett volna a herceggel?"],
    ["",3,43,45,"Azt akarja, hogy adjak ki valakit… akkor is, ha ártatlan?"],
    ["",3,69,36,"Én csak a tényeket közlöm."],
    ["",4,84,52,"A temetésig három napja van. Addigra kérem a nevet és a kiadatási parancsot."]
  ],
  [ // 14. oldal
    ["",3,2,41,"Ha nem teszi meg, Florento asszony…"],
    ["",56,19,41,"…búcsúzzon el a városától."],
    ["fx",45,33,45,"CSATT!",-8],
    ["box dark",3,62,43,"Éreztem, ahogy a hideg ezüst a bőrömbe vág."],
    ["box",55,61,41,"Ahel végig ott állt a karzaton."],
    ["box dark",3,77,34,"Három napom maradt."],
    ["box dark",54,90,43,"Rajtam múlt, hogy lángba borul-e a világunk."]
  ]
];
