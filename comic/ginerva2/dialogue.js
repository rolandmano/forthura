// A buborékok helye és szélessége az oldal százalékában.
const ginerva2Alt = [
  "Ginerva vörös fátyolban emeli meg az aranykelyhet. A bor íve alatt Uther és Danzoo áll.",
  "A királyné a fényárban úszó fogadócsarnokba lép. Kezét a hasán nyugtatja. Vörös fátyla alatt könny csillan.",
  "A királyné a halántékához nyúl a zenebonában. A kékhajú Peris meghajol, és kezet csókol neki.",
  "Peris felidézi ezüstsasát, Kukoricát. Részvétet nyilvánít, Ginerva pedig Thomas nevetésére emlékezik.",
  "Az Erdőség, Dontos és Soras vendégei között fehér köpenyes mágusok ülnek. A királyné fölé négy lila ruhás nefilin magasodik.",
  "Ponzo felsegíti Ginervát az emelvényre. Liona a kis Martint öleli. Danzoo mereven ül Uther mellett, csak a szeme jár.",
  "Ginerva a szájához kap. Danzoo figyelmeztetésére emlékszik, miközben Ponzo kiabálva terelgeti a szolgákat.",
  "Uther az út felől érdeklődik. Ginerva felidézi a lovagot, akibe beleszeretett. A király közelebb hajol.",
  "Ginerva két tenyerébe fogja Uther arcát. A király pillantása ellágyul. Rod Thodor meghajol az emelvény előtt.",
  "Rod bemutatja a lányát. Johanna égszínkék ruhában lép elő. Vörös haja mögött szárnyként lobban fel a fény.",
  "Egy krónika lapjain lángvörös hajú királynők. Uther elsápad Johanna tekintetétől. A király mögött felderengenek a tűz népének asszonyai.",
  "Johanna meghajol. Uther ujjai a kehelyre szorulnak. A lány az apjára pillant, Ginerva közbeszól.",
  "Rod és Johanna karonfogva távoznak. Uther addig néz utánuk, amíg kicsordul a bor a kehelyből, majd a mesterekhez indul.",
  "Mangus nevére Uther lecsapja a kupát. Ginerva emlékeiben a gárdisták a kert sarából rángatják fel az öreget. A borfoltban Lilly arca jelenik meg.",
  "A királyné az Ezüst Rend követeire néz. Uther a fülébe súg. Ginerva éppen belekóstolna a levesbe, amikor elhallgat a zene.",
  "Uther poharat emel. Thomas legyőzi Vazushit, az andruák fejet hajtanak. Ginervának egy tál leves jut eszébe.",
  "Thomas és Loenda kezet fognak a küzdőtéren. A herceg Varázsszőrön vágtat. A teremben feláll Ludov. Ginerva döbbenten nézi.",
  "Uther a fia felé tárja a karját. Danzoo döbbenten nézi az apját, Ginerva aggódva figyeli.",
  "Uther felemeli a kelyhét. A bor kilöttyen, a kétszárnyú kapu kivágódik. A küszöbön zömök alak tántorog.",
  "Mangus kitárt karral közeledik. Mögötte Lilly próbálja együtt tartani a három lányát.",
  "Uther visszavág. Mangus előrántja aranyozott kardját. A tömeg szétnyílik, egy vendég elájul.",
  "Mangus felkacag. Néhány ifjú kuncog, Lilly lesüti a szemét. Az öreg Danzoóra mutat.",
  "Uther az asztalra csap. Mangus a lányaira mutat, majd Lillyt alázza meg az egész udvar előtt.",
  "Ginerva Uther karjába kapaszkodik. Lance Selavir int a gárdistáknak. Mangus tenyerén villámok cikáznak. Lilly átöleli a lányait.",
  "A villám kihuny, mielőtt Mangus lesújthatna. A férfi a katonák lábához zuhan. Olivia felkiált. Ginerva lefogja Uther szikrázó kezét.",
  "Olivia az ölébe veszi apja fejét, testvérei melléjük térdelnek. Lilly meghajol, kezével elrejt egy félmosolyt, majd a lányaira borul.",
  "A vendégek megindulnak a kijárat felé. Uther felkiált. A kapu bezárul, aranyvértes katonák szegezik lándzsáikat a négy nefilinnek."
];

const ginerva2Lettering = [
  [],
  [ // 1. oldal
    ["box",3,2,47,"Limpia, az Isteni Birodalom.<br>2210, a második nyár."],
    ["box dark",3,33,40,"Ma temettük el a fiamat."],
    ["box dark",58,36,39,"Estére Uther levetette velem a feketét."],
    ["box dark",3,49,39,"A vörös bársony jól takarta a hasamat."],
    ["box dark",3,64,39,"A többit anyám tanította."],
    ["box",3,84,38,"„Mosolyogj, Ginerva.”"]
  ],
  [ // 2. oldal
    ["box dark",3,3,44,"Most az Anyák énekét hallgatnám a templomban."],
    ["box dark",41,23,56,"A főpapnő hiába kérte. Uther nem engedett vissza."],
    ["tl",3,58,46,"Üdvözlöm, királyném!"],
    ["tl",3,87,44,"Peris Kékszárny vagyok, Soras küldötte."],
    ["tr",53,87,44,"Megtisztel. Hosszú volt az útja?"]
  ],
  [ // 3. oldal
    ["tl",3,20,47,"Pár órája érkeztem."],
    ["",52,19,45,"Kevés madár gyorsabb az ezüstsasomnál!"],
    ["box dark",3,36,19,"Ezüst."],
    ["box dark",3,58,43,"Gyűlölöm az ezüstöt."],
    ["tr",54,51,43,"Fogadja részvétemet. A fiáról Sorasban is legendákat mesélnek."],
    ["box dark",3,88,39,"Te sosem hallottad nevetni."],
    ["tr",45,87,52,"Köszönöm. Ha megbocsát, vár a családom."]
  ],
  [ // 4. oldal
    ["box dark",3,15,43,"Az Erdőség harcosai."],
    ["box dark",53,15,44,"Dontos küldöttei."],
    ["box dark",3,41,43,"Soras saslovasai."],
    ["box dark",53,41,44,"A Mágus Tanács."],
    ["box dark",3,68,31,"És ők."],
    ["box dark",50,82,47,"A nefilinek. Még a fiam halotti torán is."]
  ],
  [ // 5. oldal
    ["tl",3,23,37,"Felség! A karom…"],
    ["box dark",47,22,50,"Már értettem, mire ez a pompa."],
    ["box dark",3,59,46,"Lássák, hogy van örökösünk."],
    ["box dark",3,69,45,"És ha kitör a háború, amíg én északon vagyok?"],
    ["box dark",51,70,46,"Mindhárman itt maradnak vele."],
    ["box dark",3,87,28,"Danzoo…"]
  ],
  [ // 6. oldal
    ["box dark",3,3,44,"Egyetlen tálból jóllakna egy egész család a Völgyben."],
    ["box dark",53,28,44,"Én egy falatot se tudtam lenyelni."],
    ["box",23,56,71,"„Nem bízom a házmesterben, anyám.”"],
    ["box dark",42,69,31,"Danzoo szavai."],
    ["box dark",43,87,54,"Ahová Ponzo mutatott, ott rögtön kitört a zűrzavar. Ennyire ügyetlen volna?"]
  ],
  [ // 7. oldal
    ["tl",3,18,47,"Készen állsz az utazásra?"],
    ["box dark",54,20,43,"Reggel óta most szólt hozzám először."],
    ["box dark",3,46,43,"Ezért az arcért valaha felégettem volna a világot."],
    ["box dark",53,47,44,"Most az ellenségemet látom benne."],
    ["tr",52,76,45,"A ládákat már lezárták a lányok."],
    ["tl",3,83,48,"Azt kérdeztem, készen állsz-e megtenni, amire kértelek."]
  ],
  [ // 8. oldal
    ["box dark",3,35,41,"Nem tudom, miért nyúltam hozzá."],
    ["box dark",55,38,42,"Talán csak látni akartam, hogy ott van-e még."],
    ["box dark",3,59,33,"Ott volt."],
    ["br loud",3,68,33,"Királyom!"],
    ["tl",43,86,54,"Bocsásd meg a késést! Hadd mutassam be a lányomat."]
  ],
  [ // 9. oldal
    ["tl",4,14,40,"Johanna Thodor."],
    ["box dark",3,25,32,"Elakadt a lélegzetem."],
    ["box dark",49,72,48,"Ezt a vöröset utoljára egy könyv lapjain láttam."]
  ],
  [ // 10. oldal
    ["box dark",3,2,43,"A főnixkirálynők."],
    ["box dark",48,21,49,"Kislányként kívülről fújtam a történetüket."],
    ["box dark",3,46,43,"Azt hittem, ilyen haj már csak a sírkamráikban van."],
    ["box dark",54,46,43,"Uther kezében megállt a kehely."],
    ["box dark",3,78,43,"Apja, Seneca, egy dolgot alaposan megtanított neki."],
    ["box dark",52,87,45,"Félni a tűz népétől. Még holtukban is."]
  ],
  [ // 11. oldal
    ["tl",3,15,43,"Csodaszép vagy."],
    ["tr",48,14,49,"Örvendek, királyom."],
    ["tr",3,38,44,"Ilyen pompás mulatságon még sosem jártam."],
    ["tr",52,39,45,"Hogy van édesanyád? Megkaptam a levelét."],
    ["west",37,63,60,"Beteg. De éppoly szívós harcos, mint a férje."],
    ["west",56,75,41,"Reméljük, sokáig velünk lesz még."],
    ["",3,88,45,"Köszönöm, királyném."]
  ],
  [ // 12. oldal
    ["tr",3,20,50,"Nem is zavarnánk tovább a vacsorát, királyom."],
    ["box dark",3,46,46,"Uther még mindig a lány haját nézte."],
    ["box dark",56,61,41,"Csak töltött. És töltött."],
    ["box dark",41,90,56,"Hajnalra a kémei már Rod Thodor családfáját fogják bújni."]
  ],
  [ // 13. oldal
    ["tl",3,20,44,"Mangus még nem érkezett meg?"],
    ["fx white",3,37,35,"CSATT!",-8],
    ["",50,33,47,"Tiszteletlen, javíthatatlan bolond!"],
    ["box dark",3,51,43,"Thomas születése után hetekig nálunk laktak."],
    ["box dark",48,69,49,"Végül Uther a gárdával dobatta ki a nagybátyját."],
    ["box dark",3,83,39,"Lilly azóta három lányt szült."],
    ["box dark",65,87,32,"Ennek a vénembernek?"]
  ],
  [ // 14. oldal
    ["tr",47,22,50,"Ezek mit keresnek itt? Olyanok, mint a fiam gyilkosai!"],
    ["tl",3,53,45,"Az Ezüst Rend küldöttei. Tudom, mit teszek."],
    ["box dark",53,55,44,"Épp ettől féltem."],
    ["box dark",3,66,34,"Ki merem őket szöktetni északra?"],
    ["box dark",52,84,45,"A leves már kihűlt. Felemeltem a kanalat…"],
    ["box dark",3,91,46,"…és elhallgatott a zene."]
  ],
  [ // 15. oldal
    ["tl",3,17,46,"Köszönöm, hogy eljöttetek búcsút venni a fiamtól."],
    ["",51,18,46,"Thomas Lurthea hősként élt, és hősként távozott."],
    ["",43,32,54,"Térdre kényszerítette Vazushit, a trovinicák vezérét!"],
    ["",3,56,52,"Megmentette az andruákat a pusztulástól. Ma ők is itt vannak."],
    ["box dark",3,91,44,"Én a levesükre gondoltam."],
    ["box dark",53,89,44,"Attól a mézédes gombalevestől két napig görcsölt a hasa."]
  ],
  [ // 16. oldal
    ["",3,18,47,"A Három Tusán legyőzte Loendát, Dontos büszkeségét."],
    ["",54,19,43,"Barátként váltak el."],
    ["",3,37,47,"Az Erdőségből ő hozta el Varázsszőrt!"],
    ["",3,52,32,"És itt van Ludov, aki szívből szerette a fiamat."],
    ["",52,70,45,"Ha végez az Akadémián, az Aranyhadsereg legjobbjai közt a helye!"],
    ["box dark",3,78,40,"Thomas sosem említette."],
    ["box dark",60,88,37,"Uther hazudik. Ugye?"]
  ],
  [ // 17. oldal
    ["tl",3,15,51,"Az utolsó küldetésén az istenek magukhoz szólították."],
    ["",56,14,41,"De a vérvonal nem szakad meg!"],
    ["tr",3,37,43,"Danzoo habozás nélkül lépett bátyja örökébe."],
    ["",49,42,47,"Ő is az Akadémiára megy!"],
    ["box dark",3,69,39,"Ismertem ezt a nézést."],
    ["box dark",3,77,43,"Most hallja először, mire mondott igent."],
    ["",51,84,46,"Tettei még Thomas dicsőségét is elhomályosítják majd!"]
  ],
  [ // 18. oldal
    ["tl",3,17,50,"Értetek fog küzdeni mindhalálig!"],
    ["fx white",59,31,37,"Dörr!",-9],
    ["fx",3,48,44,"BRAAAM!",-12],
    ["box dark",45,87,52,"És egyszerre vége lett a tapsnak."]
  ],
  [ // 19. oldal
    ["loud br",3,3,45,"Unokaöcsém!"],
    ["tl",41,36,56,"Hát itt bujkálsz, te fényes uralkodó!"],
    ["box dark",3,68,44,"A lidércsört az emelvényen is éreztem."],
    ["box dark",53,75,44,"Lilly maga előtt terelte a lányokat."],
    ["box dark",3,88,32,"Ezt is látniuk kell."]
  ],
  [ // 20. oldal
    ["tl",4,15,62,"Nem mi bujkáltunk, Mangus!"],
    ["tl",3,39,42,"Ki… bujkál…?"],
    ["fx white",56,36,39,"Srring!",-14],
    ["loud tl",37,78,59,"Levágom én mindannyiótokat, ti udvari férgek!"]
  ],
  [ // 21. oldal
    ["loud east",3,13,39,"Behugyoztam!"],
    ["box dark",3,54,43,"Valaki felnevetett."],
    ["box dark",54,54,43,"Lilly a padlót nézte."],
    ["tl",3,79,56,"Amíg te a bordélyokat jártad, mi eltemettük a fiamat."],
    ["",54,90,43,"De hát van még egy, nem?"]
  ],
  [ // 22. oldal
    ["box dark",3,3,44,"Amit aztán a fiam fülébe súgott, azt az egész terem hallotta."],
    ["fx white",61,22,32,"BAMM!",-10],
    ["loud tl",3,49,44,"Elég!"],
    ["tr",53,49,44,"Nekem nem jutott fiú!"],
    ["east",3,62,56,"Megmondtam annak a kurvának, hogy háljon mással, csak szüljön nekem fiút!"],
    ["",3,89,42,"A pletykáknál is mélyebbre süllyedtél."],
    ["tr",50,85,47,"Minek neked a Hold? Itt az új király!"]
  ],
  [ // 23. oldal
    ["loud tl",3,18,33,"Uther!"],
    ["box dark",53,19,44,"Egy pillantás elég volt."],
    ["box dark",40,42,57,"Lance Selavir, a gárda parancsnoka, már intett is."],
    ["box dark",4,64,43,"Ózonszag csapott meg."],
    ["box dark",56,66,41,"Mangus még mosolygott."],
    ["loud tl",22,92,72,"Ne tedd, Mangus! Könyörgöm!"]
  ],
  [ // 24. oldal
    ["box dark",3,3,33,"Ha elengedi…"],
    ["fx white",3,28,34,"Puff!",-9],
    ["box dark",63,25,34,"Egyetlen dárda sem érte el."],
    ["loud tr",3,62,41,"Apám!"],
    ["box dark",53,62,44,"Uther be akarta fejezni."],
    ["box dark",49,76,48,"A csuklójára tettem a kezem."],
    ["box dark",3,90,41,"A szikrák lassan kialudtak."]
  ],
  [ // 25. oldal
    ["box dark",3,31,43,"Olivia ölébe vette az apja fejét."],
    ["box dark",51,34,46,"Heralda és Mimi mellé rogyott."],
    ["box dark",53,53,44,"Lilly előbb nekünk hajolt meg."],
    ["box dark",30,82,24,"Láttam, Lilly."],
    ["box dark",70,82,28,"Mosolyogtál."]
  ],
  [ // 26. oldal
    ["box dark",3,3,50,"Mindenki egyszerre indult a kapu felé."],
    ["loud east",5,29,38,"Most!"],
    ["fx white",3,46,32,"CSATT!",-10],
    ["box dark",3,82,42,"Négy követ érkezett az Ezüst Rendtől."],
    ["box dark",50,91,47,"Egyikük sem jutott ki."]
  ]
];
