// A buborékok helye és szélessége az oldal százalékában.
const ginervaAlt = [
  "Ginerva királyné a felhők fölött, kék ruháján átsuhan a ragyogó ezüstmadár.",
  "A szél Ginerva fehér haját tépi a bástyán. A királyné megérzi születendő gyermeke mozdulatát.",
  "Thomas kilovagol a kapun. Ginerva maga előtt látja a fiatal Uthert és az újszülött herceget.",
  "Uther a magasba emeli fiát az erkélyen. Egy ezüstös toll mellé tőr árnyéka vetül.",
  "Az esküvő, az apró kéz és a három gyerek emléke visszahozza Ginervát a bástya pereméről.",
  "A királyné zokogás után összeszedi magát, és belép Uther dolgozószobájába.",
  "Uther felnéz az írásból. Végigméri a mezítlábas királynét, aztán elakad a szava.",
  "A király parancsa nyomán egy vitorlás képe rajzolódik ki a jeges hegyek előtt.",
  "Ginerva felidézi a napot, amelyen a király Paulina helyett őt választotta.",
  "A Jégkirály serege és Lavos ostromának emléke után Ginerva a kis Martinra gondol.",
  "Ginerva az asztalra csap. Thomas alakja villan fel. Uther felpattan.",
  "Az ütés után Uther a tenyerét nézi. A királyné felemeli a fejét és esküt tesz.",
  "Ginerva bevágja maga mögött az ajtót. A királyi folyosón megpillantja Lionát.",
  "Liona a kezét rejtegeti, majd a király festményére mutat. Anyja magához öleli.",
  "Danzoo kilép a sötétből. Anyja arcát nézi, Ginerva pedig a fia vállán a kötést.",
  "Liona elszalad. Danzoo megpróbálja megérteni, miért árulta el az orvos.",
  "Ginerva a királyszobrok előtt magyarázza el a fiának a hatalom szabályait.",
  "Ginerva megsimítja Danzoo arcát, a fiú szorosan átöleli az anyját.",
  "Ponzo neve megrémíti a herceget. Végül magára hagyja édesanyját a kék folyosón."
];

const ginervaLettering = [
  [],
  [ // 1. oldal
    ["box",3,2,43,"Limpia, 2210 második nyara."],
    ["box dark",3,23,48,"A legmagasabb bástyán álltam. Azt akartam, hogy végre ne fájjon."],
    ["box dark",3,39,39,"Aztán a tenyerem alatt megmozdult valaki."],
    ["box dark",56,52.4,41,"Ti is érzitek, hogy félek?"],
    ["box dark",3,64,28,"Thomas…"],
    ["box dark",48,88,49,"Miért nem álltam az apád útjába, amikor még lehetett?"]
  ],
  [ // 2. oldal
    ["box dark",3,2,30,"Miért engedtem el a kezed?"],
    ["box dark",50,18.3,47,"A halálhíred óta mindig ugyanazt a napot látom."],
    ["box dark",2,45.5,48,"Az Anyák óvtak tőle, hogy előre fiút várjunk. Apád már ünnepséget rendezett."],
    ["tr",55,45,43,"Az Anyák telebeszélik a fejedet!"],
    ["box dark",3,81.5,46,"Egy napig vajúdtam. A mágusok az életedért küzdöttek."],
    ["box dark",51,88,46,"Azt hittem, bárkitől meg tudlak védeni."]
  ],
  [ // 3. oldal
    ["box dark",3,28,44,"Alig bírtam állni, de ki kellett mennünk az erkélyre."],
    ["box dark",60,34,37,"Ezrek éljeneztek téged."],
    ["box dark",2,63,48,"Aztán megláttam az ezüstkét."],
    ["box dark",57,64,41,"A tollai élesek voltak, mint a borotva."],
    ["box dark",3,76,27,"Rossz jel."],
    ["box dark",52,89,45,"Húsz év múlva egy ezüsttőr végzett veled."]
  ],
  [ // 4. oldal
    ["box dark",2,18,47,"Érte hagytam ott a családomat."],
    ["box dark",53,21,45,"Aztán megszülettél."],
    ["box dark",3,57,38,"És Danzoo, Liona…"],
    ["box dark",69,60,28,"…meg a kis Martin."],
    ["box dark",3,71,41,"A bástyán újra éreztem a követ a talpam alatt."],
    ["box dark",62,87,35,"Őket nem hagyhatom itt."]
  ],
  [ // 5. oldal
    ["box dark",3,3,44,"Csak akkor tört ki belőlem a zokogás, amikor már biztonságban voltam."],
    ["box dark",3,21,49,"Bármit megteszek, hogy kimentsem őket innen."],
    ["tl",2,46,43,"Felség, a házmester üzeni, hogy a király hívatja."],
    ["box dark",53,47,44,"Reggel óta tudtam. Mégis percekig álltam az ajtó előtt."],
    ["box",3,76,45,"Egyedül Elizabeth Lurthea arcképe hiányzott."],
    ["box dark",47,89,50,"Uther gyűlölte. Nő volt, és a Valkűröknek tett eskükre emlékeztette."]
  ],
  [ // 6. oldal
    ["tl",3,19,32,"Hívattál."],
    ["fx white",39,20,33,"Srrr…",-6],
    ["",3,35,41,"Hogy nézel ki?"],
    ["",3,43,41,"Öltözz végre királynéhoz méltóan!"],
    ["",51,54,47,"És viselkedj úgy, mint egy anya!"],
    ["",2,83,44,"A zokogás nem hozza vissza…"],
    ["box",3,92,46,"A nevét sem tudta kimondani."],
    ["tr",53,87,44,"Gondoskodni fogok róla. Ennyi?"]
  ],
  [ // 7. oldal
    ["east",3,13,45,"Szólj az udvarhölgyeidnek! Csomagoljanak meleg ruhákat."],
    ["tr",2,51,47,"Még messze a tél. Minek nekem prém?"],
    ["tl",55,55,43,"A temetés után északra hajózol."],
    ["",2,71,42,"A családod nem jön el a temetésre. A Jégkirály hallgat."],
    ["",52,71,45,"Húsz katonám, két orvos, dajkák és udvarhölgyek kísérnek."],
    ["",29,86,69,"Csak akkor térhetsz vissza, ha biztosan tudjuk, hogy Frosta a mi oldalunkon áll."]
  ],
  [ // 8. oldal
    ["tl",3,16,45,"El akarsz takarítani az utadból."],
    ["tr",57,20,39,"Szó sincs róla."],
    ["",2,49,42,"A családom az esküvőnk óta felém se néz."],
    ["",61,53,37,"Azt várták, hogy Paulinát választod."],
    ["",2,87,46,"Engem hibáztatnak, amiért mellettem döntöttél."],
    ["",53,86,44,"Rám nem hallgatnak, Uther. Neked kellene menned."]
  ],
  [ // 9. oldal
    ["",2,3,39,"Milliók élnek a jeges fenyvesekben, Ginerva."],
    ["",50,15,48,"Ha ellenünk fordulnak a háborúban, eltörölhetik Limpiát."],
    ["",2,50,43,"Amit Lavosban tettek, még apámat, Seneca Lurtheát is elborzasztotta."],
    ["",50,53,47,"A Volumberek a Jégkirály nevében kormányoznak. Beszélj apáddal!"],
    ["",2,74,35,"Talán még emlékszik rá, hogy engem szeretett a legjobban."],
    ["",65,82,33,"Martin még kicsi. Hadd jöjjön velem!"]
  ],
  [ // 10. oldal
    ["east",35,2,37,"Szó sem lehet róla."],
    ["tr",46,18,51,"A gyermekeink itthon maradnak. Itt biztonságban vannak."],
    ["fx",2,33,23,"BAM!",-10],
    ["",3,46,52,"Én is ezt mondtam, amikor elküldted Thomast a Kolosszusra!"],
    ["",60,49,38,"Kinevettél. Hogy puhányt nevelek a fiadból."],
    ["tl loud",5,83,60,"Nézd meg, mibe került ez nekünk!"]
  ],
  [ // 11. oldal
    ["fx white",41,9,38,"Csatt!",-13],
    ["",2,28,41,"Ha anyám így beszélt volna Senecával…"],
    ["tr",53,43,45,"…három hónapig éhezett volna."],
    ["east",2,57,32,"Üss meg, ahányszor csak jólesik!"],
    ["",56,73,42,"Szent Meredyre és az Anyákra esküszöm…"],
    ["loud",4,84,76,"…nem hagyom, hogy elszakíts a gyermekeimtől!"]
  ],
  [ // 12. oldal
    ["east",2,2,42,"Igazi frostai hölgy! Ha útközben szülsz, vigyázz a gyermekeimre!"],
    ["tl",58,14,40,"De ha lányok lesznek… hagyd őket északon."],
    ["tl",3,46,33,"Úgy lesz!"],
    ["fx white",20,58,32,"Bumm!",-8],
    ["box dark",57,54,41,"A felvonó felröpített a nyolcadikra, a királyi lakosztályokhoz."],
    ["box dark",40,70,55,"Bárhol jobb helyük lesz, mint az apjuknál."],
    ["tl",16,90,33,"Liona?"]
  ],
  [ // 13. oldal
    ["east",2,3,32,"Mi történt, kincsem?"],
    ["tl",9,23,43,"Mutasd a kezed!"],
    ["box dark",2,35,42,"Vér az ujjain. A körmeit…"],
    ["box dark",3,56,40,"…letépték."],
    ["",49,35,29,"Ki tette ezt veled?"],
    ["box",61,55,36,"Liona a freskóra mutatott."],
    ["box dark",3,68,31,"El kell vinnem őket innen."],
    ["tl",62,88,36,"Az istenek meg fogják büntetni őt."]
  ],
  [ // 14. oldal
    ["east",2,3,34,"Az isteneink elhagytak minket."],
    ["tl",55,13,43,"Kértem az orvost, hogy ne szóljon apánknak."],
    ["tr",2,44,45,"Az arcod… Ő tette, igaz?"],
    ["tl",51,45,46,"Nem számít, Danzoo. Most nem ez a fontos."],
    ["",5,85,60,"Mi történt veletek? Apátok talán vadállatok elé vetett titeket?"]
  ],
  [ // 15. oldal
    ["east",2,3,33,"Liona volt az."],
    ["tl",54,16,44,"Megint előjött belőle… Megkarmolt."],
    ["tl",3,44,59,"Megmondtam, hogy le kell faragni azokból az átkozottul éles körmökből!"],
    ["box dark",3,87,43,"Bárcsak elharaptam volna a nyelvem."],
    ["east",52,60,27,"Te jól vagy?"],
    ["tl",52,84,46,"Az orvos ellátott. Megígérte, hogy hallgat. Mégis szólt apának. Miért?"]
  ],
  [ // 16. oldal
    ["br",2,2,38,"Látod apád önelégült mosolyát?"],
    ["",45,23,53,"Nézd csak a Lurtheák és a Valkűrök szobrait!"],
    ["",2,37,42,"Istenként pózoltak. Pedig éppoly sebezhetők voltak, mint mi."],
    ["",45,52,53,"Mindenki a hatalmukra pályázott. Ez a könyörtelen játék ma is tart."],
    ["",2,84,40,"Az orvos tudta, hogy apád megjutalmazza, ha elárul téged."],
    ["tl",47,89,51,"És a tisztesség? Én nem akarok játszani!"]
  ],
  [ // 17. oldal
    ["east",2,3,33,"Mi vagyunk a legveszélyesebbek."],
    ["",59,4,39,"Mert mi megváltoztatnánk a szabályokat."],
    ["tl",4,19,91,"A játékot nem kerülheted el, Danzoo. De dönthetsz úgy, hogy te leszel a játékmester."],
    ["tl",2,49,42,"Én csak azt akarom, hogy boldogok legyünk."],
    ["tr",49,49,49,"Amíg hű maradsz önmagadhoz, én boldog vagyok."],
    ["",2,64,32,"Nem hagyom, hogy engem is megtörjön."],
    ["tr",4,86,52,"Nem leszek olyan, mint Thomas. Nem engedem, anyám!"],
    ["tl",63,88,34,"Szeretlek."]
  ],
  [ // 18. oldal
    ["tr",2,11,45,"Menj aludni! Szólok Ponzónak, hogy azonnal vigyék Lionát az orvoshoz."],
    ["tl",51,15,47,"Lássa a doktor, mit tett az árulásával!"],
    ["fx white",1,31,20,"Ne!",-12],
    ["tl",4,44,45,"Nem bízom a házmesterben, anyám!"],
    ["",54,42,44,"Ponzónak csak ki kell küldenie a megfelelő embereket."],
    ["east",42,54,22,"De…"],
    ["east",41,62,26,"Mindegy. Hagyjuk."],
    ["east",31,74,33,"Jó éjt, fiam!"]
  ]
];
