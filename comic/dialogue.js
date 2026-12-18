// A feliratok helye és szélessége az oldal százalékában.
const pageAlt=[
  "Julia és Lorena a lángoló főnix szárnyai alatt.",
  "Lávakő fekete tornyai összeomlanak. Egy kimerült katona érkezik a királynőhöz.",
  "A hírnök kezéből egy ezüst pecsétgyűrű hull a márványra.",
  "A robbanás megrázza a tornyot. Amanda a dajkák és Lorena mellett ül a földön.",
  "Julia felsegíti Amandát. A két nővér felidézi a palotakertben töltött gyerekkort.",
  "Julia az erkélyre vezeti Lorenát, hogy lássa az ostromot.",
  "Az arany főnix a királynő nyakából Lorena tenyerébe kerül.",
  "Egy alak lebeg a jeges hegyek fölött. A királynő búcsúcsókot ad lányának.",
  "A katona karjában menekülő Lorena visszanyúl anyja felé. A királynő fölött lángoló főnix tárja szét a szárnyait."
];
const lettering=[
  [],
  [
    ["box dark",3,2.4,44,"Lavos, a Tűz Birodalma.<br>2155, a harmadik tavasz."],
    ["box",4.5,37,43,"A levegőnek égett hús szaga volt."],
    ["box",3,73,41,"Julia királynő szeme láttára rogytak össze Lávakő fekete vastornyai."],
    ["br",53,49,22,"Felség…"]
  ],
  [
    ["bl",35,2.4,25,"Mondd ki."],
    ["tr",52,19.5,43,"A déli kapu is elesett. A férje…"],
    ["fx white",68,63,29,"Kopp!",-9],
    ["box dark",3,73,53,"Julia felismerte a férje pecsétgyűrűjét."],
    ["box dark",53,92,44,"A világ egy pillanatra elnémult."]
  ],
  [
    ["bl",38,2,30,"Hol vannak a lányaim?"],
    ["tr",47,17,50,"A kapunál még láttam őket. A herceg felé vágtak utat, de a tömeg rájuk zárult."],
    ["fx",56,52,40,"BRRUMM!",-11],
    ["box",2,88,41,"A két dajka hiába próbálta csitítani Lorenát."],
    ["br",35,69.5,27,"Ez nem történhet meg…"],
    ["tl",66,88,32,"Nem győzhetnek le minket!"]
  ],
  [
    ["east",2,3,26,"Amanda… Indulnod kell."],
    ["tr",5,40,41,"Fogd Lorenát, és menjetek a menedékbe."],
    ["tr",62,40,36,"Elvégzem a varázslatot."],
    ["box",2,64,43,"Egy pillanatra megint a palota kertjében jártak."],
    ["br",1.5,73.5,26,"Ne tedd! Inkább változz át!"],
    ["tl",22,89,51,"Ne hagyj el… Kérlek, ne hagyj el."]
  ],
  [
    ["box",2,24,44,"Julia az erkélyhez vezette a kislányt."],
    ["loud tr",54,23,29,"Anyám!"],
    ["bl",57,35,40,"Jól jegyezd meg ezt a képet, Lorena!"],
    ["",2,51,36,"Minden egyes hamuszemet és sikolyt!"],
    ["tl",55,76,41,"Égesd bele az elmédbe."],
    ["loud",66,88,30,"Örökre."]
  ],
  [
    ["tr",2,18.3,36,"Eljön a nap, amikor döntened kell, Lorena."],
    ["box",51,24.5,46,"Julia a nyakához nyúlt."],
    ["box",3,35,39,"A lánc végén függő főnix még őrizte Julia melegét."],
    ["br",2,65.6,32,"Ebből a pokolból kell erőt merítened!"],
    ["bl",69,65.6,29,"Mutasd meg nekik, mit jelent térdre hullni a főnix előtt!"],
    ["loud tr",2,85,35,"Égesd fel őket, Lorena!"],
    ["loud tl",48,88,49,"Égjen el mindenki, aki az utadba áll!"]
  ],
  [
    ["loud br",2,2,34,"Királynőm! Betörtek!"],
    ["tl",63,13.2,34,"Már a folyosón vannak!"],
    ["box dark",3,32,36,"Aztán csend lett."],
    ["box dark",46,49,51,"A hegyekről zúzmara indult a lángoló város felé."],
    ["box",2,79,36,"Julia még egyszer a sajátjába zárta Lorena kezét."],
    ["box",66,80,32,"A főnix tüze átlüktetett a gyermekbe."],
    ["loud tr",4,91,32,"Vigyétek!"]
  ],
  [
    ["box",2.5,23,44,"A katona a menedék felé rohant Lorenával."],
    ["loud tl",73,21,24,"Ne! Anyám!"],
    ["box dark",3,75,31,"Julia már a tiltott mágia igéit formálta."],
    ["fx white",56,89,42,"Kérlek…",-7]
  ]
];

