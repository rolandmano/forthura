// A buborékok helye és szélessége az oldal százalékában.
const danzooAlt=[
  "Danzoo és Liona a lebegő palota előtt. Egy ezüstmadár szeli át a levegőt.",
  "A palota tetején Danzoo lefogja a haját tépő ikernővére kezét.",
  "Joko professzor óráját félbeszakítják. Az iskola előtt Lance Selavir és az aranypáncélosok várják az ikreket.",
  "Uther közli Thomas halálhírét. A királyné összerogy, Danzoo ökölbe szorítja a kezét.",
  "Danzoo Valkűr megpecsételi a trónöröklési törvényt. A korona most a fiatalabb ikerre vár.",
  "Danzoo felidézi a közös farkaslovaglást és azt, hogyan változtatta meg a bátyját az apjuk.",
  "A Völgy fölött lebeg az Isteni Birodalom. Egy Harparia repül el a palota mellett, majd megelevenedik az építők legendája.",
  "Liona a hetedik Lurthea királyt látja az öccsében. Danzoo megfogja a kezét.",
  "Danzoo álmában egy ezüstmadár Thomas jégszobrához vezeti. Vér hull az égből, fekete csáp fonódik az ujjaira.",
  "Liona a köpenybe kapaszkodik. Ginerva a templomban az Anyákkal tanácskozik. Egy ruhába varrt virág látszik.",
  "Liona lelkesen mesél a palota erkélyén. Danzoo számon kéri, amiért Ponzóval beszélt. A lány az északi rokonokat várja.",
  "Liona szemében szétterjed a sötétség. A torony felé egy léva suhan. Rezzenéstelen kőarcán jégkéken világít a szeme.",
  "Liona elsötétült szemmel az öccse vállába vájja hosszú, fekete körmeit, majd elfut. Danzoo ruháját átitatja a vér. Két őr állja el az útját.",
  "Az őrök a gyengélkedőre kísérik a vérző vállú Danzoot. Az orvos kezéből zöld fény árad.",
  "Egy ezüsttű a levegőbe emelkedik. Az utolsó öltés után vérvörösen koppan a tálcán. Danzoo egyedül marad, és a nővéréért aggódik."
];
const danzooLettering=[
  [],
  [
    ["box dark",3,2,45,"Limpia, az Isteni Birodalom.<br>2210, a második nyár."],
    ["box",52,24,45,"Thomas halála óta az ikrek alig aludtak."],
    ["box dark",3,49,31,"Liona megint a haját tépte."],
    ["tr far loud",3,88,41,"Hagyd abba, Liona!"],
    ["",46,89.5,52,"Ha apánk meglátja, megint kopaszra nyírat."]
  ],
  [
    ["box dark",1.5,2,15,"A múlt héten."],
    ["box",2,17,45,"Joko professzor épp aznap nem szundított el az óráján."],
    ["fx",74,19,23,"Kopp!",-9],
    ["box dark",2,29,33,"Lance Selavir várt rájuk az iskola kapujában."],
    ["box",55,51,43,"Apám legjobb harcosán még a kard sem ejtett sebet."],
    ["box",2,75,27,"Ha őt küldték…"],
    ["box dark",51,88,47,"Bárcsak kiszöktünk volna! Még egy órát gyerekek maradhattunk volna."]
  ],
  [
    ["box dark",3,2,33,"Otthon, a palotában."],
    ["east",4,15,37,"A bátyátok meghalt."],
    ["loud tl",54,24.5,43,"Elég a sírásból!"],
    ["box",46,58,51,"Liona és az ötéves Martin már csak némán sírtak."],
    ["box dark",3,73,32,"Én nem tudtam sírni."],
    ["box dark",54,87,43,"Tudtam, ki lép most Thomas helyébe."]
  ],
  [
    ["box dark",2,17,30,"A névrokonom tehet róla. Danzoo Valkűr."],
    ["box",44,26.2,54,"Leila Thodor négy lány után fiút szült neki."],
    ["box",4,37,35,"A király törvénybe foglalta…"],
    ["box",58,53,39,"…hogy a fiúörököst illeti a trón, akárhány nővére van."],
    ["box dark",67,68,31,"Liona két perccel idősebb nálam."],
    ["box dark",49,87,48,"Ha nincs ez a törvény, most ő lenne a trónörökös."]
  ],
  [
    ["box dark",2,2,22,"Ötéves voltam."],
    ["box",2,24,52,"Hajnalban Thomas felültetett a farkasára, és kivágtattunk az erdőbe."],
    ["box",42,35,27,"Azt hittem, ő mindent kibír. Még apánkat is."],
    ["box dark",57,54,41,"Aztán elmaradt a nevetés."],
    ["box",3,87,42,"Végül úgy hasonlított apánkra, hogy már kerültem."],
    ["box dark",51,86.5,46,"Öt év múlva én lehetek apám Holdja. Nem veszíthetem el Lionát is."]
  ],
  [
    ["box dark",3,2,45,"A torony tetején, hajnalban."],
    ["box",52,25,45,"A Völgyből csak szárnyas hátason lehetett feljutni hozzánk."],
    ["box",2,54,46,"A Harpariák egy pillanat alatt tollkönnyűvé válhattak."],
    ["box dark",59,57,38,"Én már a látványuktól is rosszul voltam."],
    ["box",59,69,39,"Joko szerint tizenkét égi bajnok emelte fel a várost."],
    ["box dark",2,92,67,"Közelebb akartak lenni az otthonukhoz. Én csak szabadulni akartam innen."]
  ],
  [
    ["tl",2,16.7,45,"Sose hittem, hogy te leszel a hetedik Lurthea király."],
    ["",2,25,48,"Azt hittem, Thomas legyőzhetetlen."],
    ["tl",53,25,45,"Bármit meg lehet ölni, aminek szíve van."],
    ["tl",3,60,44,"Te lehetsz az első tisztességes Lurthea király."],
    ["tr",52,60,45,"A köznép gyűlöl minket. A Valkűröket legalább félték."],
    ["",3,74,45,"Ők is csak mágusok voltak!"],
    ["",52,82,45,"Mégsem mert senki kezet emelni egy hercegre."],
    ["",3,88,42,"Még nem tudjuk, ki tette…"]
  ],
  [
    ["box dark",3,2,31,"Aznap éjjel rémálmom volt."],
    ["",69,20,28,"Thomasról?"],
    ["box",4,37,31,"Egy ezüstmadarat követtem a kertben."],
    ["box",65,54,32,"Thomas ott állt a királyok között. De jégből volt."],
    ["box dark",2,74,34,"Vér esett az égből. Fulladoztam, Liona."],
    ["box dark",51,86,46,"Segítségért nyúltam. Egy fekete csáp rántott le a mélybe."]
  ],
  [
    ["tl",3,20,45,"Elmondtad már anyánknak?"],
    ["tr",52,19,45,"Éjjel-nappal a templomban van. A temetést szervezi."],
    ["box",2,35,36,"Az Anyákkal meg akarja idéztetni Rózsát, az utolsó bajnokot."],
    ["box dark",2,62,54,"Az ősi szertartás szerint akar búcsút venni Thomastól."],
    ["tl",4,91,32,"Rózsa?"],
    ["box dark",59,71,39,"Megint elfelejtette. Néha mintha más lakott volna benne."],
    ["box",48,92,50,"A hitük jelét anyánk varrta a ruháinkba."]
  ],
  [
    ["east",2,3,33,"Ponzo szerint már az egész birodalom úton van!"],
    ["tl",60,16,38,"Az ezüsthintók! Soras tarka sasai!"],
    ["tl",2,55,42,"Kész parádé lesz!"],
    ["box dark",52,52,45,"Ponzo, az udvarmester. Sohasem tetszett, ahogy Lionára mosolygott."],
    ["tr",2,81,44,"Megmondtam, hogy ne beszélj Ponzóval!"],
    ["tl",52,84,46,"Csak azt kérdeztem tőle, anyánk családja is jön-e!"],
    ["tl",5,90.5,46,"Kétlem. Északról csak háborúzni jönnek."]
  ],
  [
    ["east",2,6,31,"Téged nem zavar, hogy a rokonainkat sem ismerjük?"],
    ["",71,11,27,"Anyánknak hat testvére van!"],
    ["box dark",3,32,31,"Ismertem ezt a nézést."],
    ["",69,33,29,"Eddig ez sosem zavart…"],
    ["fx white",3,53,32,"De igen!",-8],
    ["box",58,60.5,39,"Egy léva! A város őre hangtalanul siklott felénk."],
    ["box dark",73,73,25,"Tilos volt itt lennünk."],
    ["tl loud",13,91,55,"Liona, halkabban!"]
  ],
  [
    ["fx",74,19,24,"Reccs!",-11],
    ["box dark",2,20,45,"A körmei a vállamba vájtak."],
    ["box",3,52,40,"Mire levegőt kaptam, már a lépcsőn járt."],
    ["box dark",58,56,40,"A forróság a hátamon… Mint az álmomban."],
    ["fx white",3,80,31,"Klang!",-9],
    ["box",61,84,37,"Liona átcsúszott az őrök között. Én már nem."]
  ],
  [
    ["box dark",3,23,34,"Liona után kellett mennem."],
    ["box",59,18,38,"Az őrök egyenesen a gyengélkedőre vittek."],
    ["tr",2,53,35,"Maradjon veszteg, felség!"],
    ["",43,57,54,"Túl mély a vágás. A mágia csak a vérzést csillapítja."],
    ["box dark",2,89,43,"Mintha ezer hangya mart volna."],
    ["tl",62,82,36,"Kérem… Ne jelentsék… Apámnak ne…"]
  ],
  [
    ["box dark",2,12,53,"Egyetlen ujjmozdulat. A tű magától befűzte a cérnát."],
    ["box",2,24,26,"Minden öltésnél összerándultam."],
    ["",4,47,24,"Kész."],
    ["fx white",68,49,28,"Kopp!",-7],
    ["box dark",3,61,31,"A heg örökre megmarad."],
    ["box dark",53,84,44,"Ha apám megtudja, hogy Liona kezet emelt a trónörökösre…"],
    ["box dark",2,91,48,"…a nővéremnek nem lesz több kegyelem."]
  ]
];

