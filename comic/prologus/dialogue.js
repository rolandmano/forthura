const pageAlt = [
  "Julia és az ötéves Lorena egymáshoz hajol. Köztük a Főnix arany amulettje ragyog.",
  "Lávakő izzó vastornyai sorra összeroskadnak. Julia elsápadó ujjai az erkély kövébe kapaszkodnak.",
  "A csigalépcső tetején egy sáros, véres vértű férfi torpan meg. Sisakját a mellkasához szorítja.",
  "A hírnök hangja elakad. Az ezüst pecsétgyűrű a márványra hull.",
  "Julia szemében könny gyűlik. A kardok és a mágia villanásai után kék és arany vértesek törnek előre az elesettek között.",
  "Julia a lányairól kérdezi a hírnököt. A katona felidézi, ahogy a kapunál összezárul a tömeg.",
  "A robbanás lökéshulláma eléri a palotát. Julia a karjával védi az arcát, majd megkeményedik a tekintete.",
  "A két dajka a síró Lorenát csitítja. A földön előttük Amanda zokog a kiborult bor mellett.",
  "Julia talpra segíti a nővérét, kisimítja kócos haját és a szemébe néz.",
  "A nővérek emlékei a palotakerttől az első bálokig, a veszekedésektől a békülésekig. Amanda elfordul a koronától.",
  "Julia megszorítja Amanda vállát. Amanda a dajkákra, a katonára és a két mesterre néz segítségért.",
  "A hírnök a torony kapujára figyelmeztet. Julia döntése hallatán Amanda belekapaszkodik a karjába.",
  "Amanda könyörög, de ujjai lecsúsznak a királynő karjáról. Julia a dajkákhoz lép.",
  "Julia megfogja a kislány kezét és visszavezeti az erkély peremére. Alattuk lángok és mágikus robbanások.",
  "Lorena elfordulna. Julia két tenyerébe fogja a gyermek arcát és a város felé fordítja.",
  "Julia egészen közel hajol. A kislány szeme elé tárul a csatatér.",
  "A királynő a városra, majd a gyermekére néz. Az utolsó szót ölelés követi.",
  "Julia leveszi az aranyláncot. A rubinos főnix Lorena tenyerébe csúszik.",
  "Julia tekintete egyre vadabb. Lorena döbbenten szorítja magához az amulettet.",
  "A hírnök kardot ránt. Lorena egy mozdulatlan sötét alakot pillant meg a hegygerinc fölött.",
  "A hegyek felett lebegő alak alatt zúzmara fut végig a lejtőkön Lávakő felé.",
  "Julia lehunyja a szemét. Az összezárt kezek között arany fény lüktet át Lorenába.",
  "A királynő arcon csókolja a kislányt, majd hirtelen ellöki magától és kiált.",
  "A katona a vállára kapja Lorenát. A kíséret a menedék felé indul, a gyermek körmei a vértet kaparják.",
  "Lorena anyja felé nyúl. A távolodó erkélyen Julia egyedül áll, kezét az ég felé emeli."
];

const lettering = [
  [],
  [ // 1
    ["box dark",3,2,52,"I. felvonás · Egy hős halála<br>Forradalom után 2155. esztendő,<br>a harmadik tavasz.<br>Lavos, a Tűz Birodalma."],
    ["box",39,19,36,"A levegőnek égett hús szaga volt."],
    ["box dark",3,49,44,"Évezredeken át hirdették Lávakő fekete vastornyai a Tűz Birodalmának dicsőségét."],
    ["box",3,64,43,"Julia ujjai elfehéredtek a hideg kövön. Ami öröknek tűnt, most fémes sikollyal omlott a mélybe."]
  ],
  [ // 2
    ["box dark",3,3,38,"A végtelen csigalépcsőn elfogyott a lélegzete. A küszöbön megtorpant."],
    ["east",48,41,20,"Felség…"],
    ["box dark",3,60,44,"Lavosban a rossz hír hozóit a Sötét Herceg küldötteinek csúfolták."],
    ["box",3,79,37,"Ebből a férfiból áradt a halál bűze. Máskor Julia a nyelvét vétette volna."]
  ],
  [ // 3
    ["west",64,10,24,"Mondd ki."],
    ["east",3,44,33,"A déli kapu is elesett. A férje…"],
    ["fx white",75,92,21,"Kopp!",-9],
    ["box dark",1.7,90,24,"A férje pecsétgyűrűje."]
  ],
  [ // 4
    ["box dark",3,1.3,58,"Mindig olyan büszkén viselte a házuk címerével díszített ezüstgyűrűt."],
    ["box",3,42,42,"Egy pillanatra elnémult a világ."],
    ["box dark",3,55,36,"A csata zaja tompa morajjá halkult. De odalent az ellenség egyre közelebb ért."],
    ["box dark",54,87,43,"A fekete sárban már több vörös vért hevert, mint arany vagy kék együttvéve."]
  ],
  [ // 5
    ["west",64,9,32,"Hol vannak a lányaim?"],
    ["long east",3,36,43,"A kapuk átszakadásakor még láttam a hercegnőket."],
    ["long",4,49,39,"A herceg felé vágtak utat, de a tömeg rájuk zárult."]
  ],
  [ // 6
    ["fx",4,4,43,"BRRUMM!",-8],
    ["box dark",31,84,36,"Nem maradt ideje gyászolni a férjét. Arra sem, hogy a lányaiért rettegjen."],
    ["box",71,90,27,"Csak az örökség maradt."]
  ],
  [ // 7
    ["box dark",58,4,39,"A kőfalak közt vékony gyereksírás visszhangzott."],
    ["box",35,26,38,"A két dajka keze is remegett, ahogy Lorenát csitították."],
    ["box dark",3,52,31,"Amandát a bor és a rettegés részegítette meg."],
    ["west",57,72,37,"Ez nem történhet meg."],
    ["long",55,83,42,"Mi vagyunk a legerősebbek. Nem győzhetnek le minket!"]
  ],
  [ // 8
    ["box dark",2,1.2,29,"Julia felsegítette a nővérét."],
    ["box",33,89,35,"Egyetlen pillantás elég volt a búcsúhoz."]
  ],
  [ // 9
    ["box",2,2,23,"A palota kertje."],
    ["box",2,49,25,"Az első bálok."],
    ["box dark",71,49,27,"A végtelen viták."],
    ["box",2,59,20,"A békülések."],
    ["box",71,62,27,"Szeretet és megvetés."],
    ["box dark",2,72,56,"Amandát, az elsőszülöttet illette volna a trón. Anyjuk más sorsot szánt neki."],
    ["box dark",50,84,48,"Sosem tudta beteljesíteni. Ha akkor másként alakul minden, talán most sem állnának a világuk romjain."]
  ],
  [ // 10
    ["br",2,2,29,"Indulnod kell."],
    ["long",2,32,41,"Fogd Lorenát, és menjetek a menedékbe."],
    ["east",3,46,29,"Nem hagylak itt. Nem!"],
    ["box dark",62,88,36,"Amanda segítségért nézett rájuk. Mind némán figyelték."]
  ],
  [ // 11
    ["west",53,4,43,"Hiszen te vagy a királynő! Te vagy a legfontosabb."],
    ["long east",3,27,47,"Királynőm, a csapatok hamarosan átvágják magukat a torony kapuján."],
    ["west",55,51,37,"Muszáj megtenned!"],
    ["box dark",59,58,37,"Megbicsaklott a hangja."],
    ["",57,65,40,"Elvégzem a varázslatot."]
  ],
  [ // 12
    ["long east",3,10,42,"Ne tedd. Inkább változz át. Megtehetnéd… és égesd porrá mindet."],
    ["",4,29,34,"Ne hagyj el…"],
    ["",63,47,35,"Kérlek, ne hagyj el."],
    ["box dark",53,63,41,"Julia már nem hallgatott rá."]
  ],
  [ // 13
    ["box dark",67,2,31,"A szorítása szinte fájt."],
    ["box",2,27,26,"Lassan visszavezette Lorenát az erkély pereméhez."],
    ["box dark",74,78,24,"A forró szél felvitte hozzájuk a sikolyokat és a robbanások zaját."]
  ],
  [ // 14
    ["box",2,2,24,"A mágia fénye csillagokra hullott a szemében."],
    ["loud east",4,27,28,"Anyám!"],
    ["box dark",3,61,26,"Egész testében remegett. Elfordult volna, de Julia nem engedte."],
    ["box dark",53,83,44,"Lorena megérezte, amit mások elrejtettek. A fájdalmat. A kimondatlan félelmet. A közelgő veszély hidegét."]
  ],
  [ // 15
    ["long br",2,1.4,33,"Jól jegyezd meg ezt a képet, Lorena!"],
    ["long",61,3.4,37,"Minden egyes hamuszemet és sikolyt!"],
    ["long",3,43,43,"Érzed, ahogy ezrek lelke szakad ki a húsból?"],
    ["",61,58,36,"Hallod a halál hörgését?"],
    ["long east",3,77,43,"Látod a háború istenét, ahogy vértől részegen tombol odalent?"]
  ],
  [ // 16
    ["east",3,26,38,"Ezt a képet égesd bele az elmédbe."],
    ["",14,40,21,"Örökre."]
  ],
  [ // 17
    ["box dark",2,37,29,"Egész életében viselte ezt az aranyláncot."],
    ["box",3,79,38,"A főnix még őrizte Julia testének melegét, amikor Lorena kezébe csúszott."]
  ],
  [ // 18
    ["long west",52,2,45,"Eljön a nap, amikor döntened kell, és akkor ebből a pokolból kell erőt merítened."],
    ["",54,21,43,"Semmi ne tántorítson el!"],
    ["long",3,36,43,"Ez a világ sosem tűri meg a tűz hatalmát…"],
    ["long",3,49,46,"hát mutasd meg nekik, mit jelent térdre hullni a főnix előtt!"],
    ["loud east",2,71,29,"Égesd fel őket, Lorena!"],
    ["loud west",66,77,32,"Égjen el mindenki, aki az utadba áll!"]
  ],
  [ // 19
    ["loud east",3,2,44,"Királynőm! Betörtek, már a folyosón vannak!"],
    ["box dark",56,44,41,"Lorena kábultan hallgatta anyja megszállott szavait."],
    ["box dark",3,69,34,"Aztán fojtogató csend lett."]
  ],
  [ // 20
    ["box dark",3,3,34,"Az alak mozdulatlanul lebegett."],
    ["box",3,40,37,"Megfagyott a levegő."],
    ["box dark",55,86,42,"A hegyoldalakon zúzmara kúszott lefelé. Mintha maga a jégkorszak indult volna vadászatra."]
  ],
  [ // 21
    ["box dark",3,3,40,"Julia lehunyta a szemét. Még vívódott."],
    ["box",3,17,44,"A vérében ott lüktetett a Főnix tüze. Nemzedékek áldása és átka."],
    ["box dark",3,87,42,"Utoljára zárta kezébe a lánya kezét. A lüktetés most már Lorenáé volt."]
  ],
  [ // 22
    ["box",2,2,27,"Forró csókot nyomott az arcára."],
    ["box dark",3,58,35,"Aztán kíméletlenül ellökte magától."],
    ["box dark",58,74,38,"Julia hangját elfojtották a könnyek."],
    ["loud west",61,86,32,"Vigyétek!"]
  ],
  [ // 23
    ["box dark",3,3,26,"Durva kezek ragadták meg."],
    ["box",3,31,49,"A katona páncélos óriásként vitte a menedék sötétje felé."],
    ["box dark",63,80,34,"Lorena körme a vértet kaparta."]
  ],
  [ // 24
    ["loud east",3,4,32,"Ne! Anyám!"],
    ["box dark",64,40,34,"Könnyein át még látta, ahogy anyja a tiltott mágia igéit formálja."],
    ["box dark",58,74,39,"A várfalak dübörgése elnyelte a hangját."],
    ["fx white",39,84.6,60,"Kérlek… kééérlek!",-3]
  ]
];
