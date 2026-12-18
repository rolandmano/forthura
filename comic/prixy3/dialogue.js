// A buborékok helye és szélessége az oldal százalékában.
const prixy3Alt = [
  "Prixy ezüsttőrrel a kezében, mögötte Ahel és a hegycsúcsra épült palota. Két hatalmas szárny öleli körül őket.",
  "Az ezüsthintó felhők között repül. Ahel a párnákon heverve hallgatja Prixy szemrehányását.",
  "Prixy a szoknyáját markolja. Ahel vonásaiban a szüleiket látja viszont.",
  "Divine figyelmeztetése visszhangzik Prixy fejében. Ahel az ujját a torka előtt húzza el.",
  "Prixy a párás ablak felé fordul. A köd mögül előbukkan Égtorony kék tetős palotája.",
  "Az ezüstszárnyas lovak földet érnek a párkányon. Prixy óvatosan lép le, Ahel kiugrik mellőle.",
  "Peris meghajol, majd bemutatkozik a vendégeknek. Óriási ezüstfehér sas magasodik mögötte.",
  "Ahel a sas tollait simogatja. Peris elárulja, miről kapta a nevét Kukorica.",
  "Peris félretolja a sast. A szárnycsapás szele majdnem fellöki a testvéreket. A lovak nyugtalanul topognak.",
  "A kapu mögött nyüzsgő piac fogadja őket. Katonák figyelnek a lőrésekből. Peris elindul a két nefilinnel.",
  "Egy tojásárus a testvérek elé köp. Két tollas mágus méregeti őket. Ahel mosolyogva integet.",
  "Peris megmutatja az Égikertbe vezető lépcsőt. A ritka levegőn hamar kifulladnak a testvérek.",
  "A túloldali szirt párkányain óriássasok százai figyelik mozdulatlanul a palotát.",
  "A testvérek zihálva másznak tovább. Peris egy kopott faajtónál várja őket.",
  "Az Égikert kupoláján agancsos aranysas szárnyal. A királyi lakrész sötét folyosóján háromfejű sárkánysas őrködik.",
  "A felhőkig érő oszlopok közé egy régi dal szűrődik. Prixy a Véres Kapunál vívott csatára gondol.",
  "Agancskoronás óriás lép elő. Rohan király csizmája mögött két bronzszínű és egy kék sasfióka tipeg.",
  "Ahel meghajol. Rohan fiairól mesél. Noel lehajtott fejjel hagyja el Limpia udvarát.",
  "Prixy a fegyvert kéri. Rohan Perist küldi érte. A két testvér döbbenten néz össze.",
  "Prixy felidézi a fekete hajú Selenát és Uther irigy pillantását. Rohan az özvegységéről beszél.",
  "Prixy szembeszáll a királlyal. Rohan szerint a tőr kevés lesz Uther megállításához.",
  "Rohan alkut emleget. Egy csuklyás megfigyelő a varjakat lesi az Ezüst Erdőben.",
  "Prixy számonkéri a bátyját. Ahel a kardmarkolatát babrálja, Rohan a szakállát simogatja.",
  "Peris üres kézzel szalad vissza az Égikertbe. Prixy látni akarja a foglyot.",
  "A király egy függőhídhoz vezeti a vendégeket. A túloldali sziklafalat apró, rácsos ablakok borítják.",
  "A deszka megbillen Prixy csizmája alatt. A kötélbe kapaszkodva átküzdi magát a hídon.",
  "A király kitárja a tömlöc kapuját. Botjának fényére a rabok eltakarják a szemüket.",
  "Prixy az üres cellába pillant. Egy rúgás belöki a sötétbe. A földről néz vissza.",
  "Ahel rácsapja a cellaajtót a húgára. Prixy a rácsoknál kiált, Peris rémülten kérdezi az apját.",
  "Rohan előhúz egy ezüsttőrt. A lepkés címer láttán Prixy felidézi, hogyan adta át apjuk a pengét Ahelnek.",
  "Ahel a rácshoz emeli a tőrt. Elmeséli, hogyan fogja bejelenteni az ezüsthintó balesetét.",
  "Ahel szeme tükröződik a pengében. A rácsok előtt széttárja a karját.",
  "Prixy a rácsokat markolva kiált. Ahel még egyszer visszanéz, majd léptei elhalnak a folyosón. Prixy egyedül zokog a szalmán."
];

const prixy3Lettering = [
  [],
  [ // 1. oldal
    ["box",3,2,42,"Soras, 2210 második nyara."],
    ["box",62,15,35,"Útban Égtorony felé."],
    ["tr",3,49,46,"Még mindig nem hiszem el, hogy ebbe belementem."],
    ["tr",53,53,44,"Ne légy ilyen drámai, húgom!"],
    ["tl",43,86,54,"Csak egy találkozó. Soras királya és én közös nyelvet beszélünk."]
  ],
  [ // 2. oldal
    ["box dark",3,2,42,"Amikor megtudtam, hogy a hátam mögött tárgyal, felpofoztam."],
    ["box dark",54,12,43,"Ha a Főbíró elé viszem, már karón volna a feje."],
    ["box dark",4,41,57,"Aztán elég volt oldalról ránéznem."],
    ["box dark",54,73,43,"Apánk orra. Anyánk mosolya."],
    ["box dark",3,88,45,"Már csak ő maradt nekem."]
  ],
  [ // 3. oldal
    ["box dark",3,3,33,"Divine hiába próbált lebeszélni."],
    ["box dark",63,17,34,"Az Óházak nem is tudtak az útról."],
    ["tr",2,49,47,"Egy napunk maradt. Rohendar egy nevet vár. Nem ölök ártatlant a békéért."],
    ["tr",53,51,45,"Ezért megyünk Sorasba. Tudják, ki ölte meg Thomast."],
    ["east",3,76,45,"Náluk a tőr. Csak személyesen adják át. Ha Limpia kémei megneszelik…"]
  ],
  [ // 4. oldal
    ["east",2,3,39,"Uthernek kevés a négy követ. Engem akar."],
    ["tl",41,29,56,"A sorasiak éppúgy gyűlölnek minket, nefilineket. Miért segítenének?"],
    ["east",3,47,38,"Semmi sincs ingyen."],
    ["box dark",3,86,42,"Aztán szétnyíltak a felhők."]
  ],
  [ // 5. oldal
    ["fx white",3,14,32,"Dörr!",-7],
    ["box dark",3,29,39,"Ha a szüleink most látnának…"],
    ["tl",53,48,45,"Nefilinek a sasok fészkében."],
    ["tr",30,85,47,"Ti négyen maradjatok itt!"]
  ],
  [ // 6. oldal
    ["tl",3,20,55,"Üdvözlöm, Főházasszony! Hadvezér uram!"],
    ["tl",2,52,46,"Rohan Fosterlick király már vár minket."],
    ["tr",52,51,46,"Peris Kékszárny vagyok. Diplomata és intéző."],
    ["box dark",3,89,39,"Egyetlen tolla akkora volt, mint a karom."]
  ],
  [ // 7. oldal
    ["tr",7,32,49,"Akár az otthoni ezüstke. Csak egy kicsit nagyobb."],
    ["tr",2,61,46,"Kukorica ettől mindjárt elalszik."],
    ["tr",58,63,38,"Kukorica?"],
    ["tl",2,88,54,"Egy katona mellette rágcsált egy csövet."],
    ["",60,88,38,"Kukorica letépte a kezét."]
  ],
  [ // 8. oldal
    ["tr",18,20,45,"Menj az útból, te dög!"],
    ["fx white",53,46,43,"HUSS!",-12],
    ["tr",51,78,46,"Halálra rémítik a lovainkat!"],
    ["tl",3,85,46,"Itt a sas az úr. Pányvázzák ki őket, mielőtt vacsora lesz belőlük."]
  ],
  [ // 9. oldal
    ["box dark",3,2,43,"A palotában kenyér sült."],
    ["box dark",54,23,43,"A kofák kiabáltak, a lábunk előtt kacsák szaladtak szét."],
    ["box dark",4,46,44,"Fentről katonák figyeltek."],
    ["box dark",3,81,46,"Aztán megláttak minket."],
    ["box dark",52,90,45,"Elhallgatott a piac."]
  ],
  [ // 10. oldal
    ["fx white",65,24,31,"Pfuj!",-6],
    ["box dark",3,26,47,"Azt vártam, mikor repül felénk az első kő."],
    ["box dark",3,54,43,"Animorf mágusok. Hallottam, ahogy a csőrük csattog."],
    ["tr",52,53,46,"Ritkán jön vendég. Nefilin meg pláne."],
    ["box dark",3,83,43,"A bátyámra néztem egy kis biztatásért."],
    ["box dark",54,89,43,"Ő meg integetett."]
  ],
  [ // 11. oldal
    ["tl",3,24,44,"Remélem, jó erőben vagytok."],
    ["",49,24,48,"A királyunk nem szereti a földszinti bűzt."],
    ["box dark",47,48,50,"Három perc múlva már égett a tüdőm."],
    ["tr",48,83,47,"Állj… Egy pillanatra…"]
  ],
  [ // 12. oldal
    ["box dark",3,3,45,"Először azt hittem, a kő csillog."],
    ["box dark",51,47,46,"Százával ültek a párkányokon. Mind a palotát nézte."],
    ["box dark",3,66,34,"Mire várnak?"],
    ["tl",59,89,38,"Indulhatunk."]
  ],
  [ // 13. oldal
    ["tr",3,32,55,"Ha itt pusztulok el, Ahel Florento, örökké kísérteni foglak."],
    ["tr",2,59,46,"De hányan látták már azt, amit mi, húgom?"],
    ["tl",43,87,46,"Jöttök már?"]
  ],
  [ // 14. oldal
    ["",61,15,37,"Az agancsos aranysas szent. Csak a király lehet a gazdája."],
    ["tr",4,56,48,"Várjatok itt! Eszetekbe se jusson követni!"],
    ["tl",54,57,43,"A király lakrészét sárkánysas őrzi."],
    ["",25,87,60,"Csak azt engedi át, akiben tiszta sorasi mágusvér folyik."]
  ],
  [ // 15. oldal
    ["east",4,10,34,"Itt vagyunk az istenek között."],
    ["box",48,33,49,"„Így lett tehát, a magasban is láss…”"],
    ["box",3,50,45,"„Szárnyaljunk át a véres kapunál.”"],
    ["box dark",3,84,46,"A Véres Kapu balladája. A mi vereségünkről szólt."],
    ["box dark",52,87,45,"Limpia akkor állt a sasok mellé. Ellenünk."]
  ],
  [ // 16. oldal
    ["east",3,3,34,"A szárnyasok himnusza!"],
    ["box dark",47,52,50,"Rohan Fosterlick kétszer akkora volt, mint egy ember."],
    ["fx white",60,69,38,"Csip csip",-4],
    ["tr",2,87,37,"Két nefilin az Égikertben!"]
  ],
  [ // 17. oldal
    ["tl",3,25,40,"Köszönjük, hogy fogadtál, felség."],
    ["tl",47,24,51,"Két éve a Királyok Tanácsán beszéltünk utoljára, Rohan."],
    ["tr",3,57,46,"Azóta Daron megnősült. Övé Csőrfészek."],
    ["tl",51,57,47,"Pier Keserű Vár ura. Három unokát adott nekem."],
    ["",3,75,43,"Noelt viszont Uther megfosztotta a mesteri rangjától."],
    ["",42,88,55,"Megszégyenítve küldte haza a vágyai miatt. Nálunk ezért dicsérnék."]
  ],
  [ // 18. oldal
    ["tr",2,24,45,"Egy hírt kihagytál. Uther fiát az én erdőmben ölték meg."],
    ["tl",50,25,48,"A bátyám szerint nálad van a tőr, ami tisztázhat."],
    ["tr",4,58,51,"Valóban. Fiam, hozd elénk a bizonyítékot!"],
    ["tr",7,90,35,"A fiad?!"],
    ["tr",53,85,45,"Peris házasságon kívül született. Selena mégis sajátjaként szerette."]
  ],
  [ // 19. oldal
    ["box dark",3,22,44,"Ahel még sosem látott nála szebb nőt."],
    ["box",52,24,46,"„Shinra zafír gyöngyszeme volt.”"],
    ["box dark",3,50,43,"Uther akkor este le sem vette róla a szemét."],
    ["tr",53,52,44,"Sajnálom a veszteségedet."],
    ["west",51,65,46,"Most az őseivel van. Ott a homok és a nap istenét imádják."],
    ["tl",42,87,55,"Talán neked is oda kellene menekülnöd."]
  ],
  [ // 20. oldal
    ["west",49,6,47,"Sosem hagynám ott a népemet."],
    ["tr",3,56,46,"Ma temetik Uther fiát!"],
    ["tl",51,56,47,"Azt hiszed, beéri egy darab fémmel?"],
    ["east",3,74,40,"A Mágus Tanács majd meggyőzi."],
    ["tr",45,89,52,"Ha háború lesz, mágusok milliói halnak meg."]
  ],
  [ // 21. oldal
    ["east",3,3,41,"A Tanács már alkut kötött Utherrel."],
    ["",3,46,45,"Úgy hallom, cserébe a kontinensen építhetik fel a második könyvtárukat."],
    ["tr",54,57,43,"Hogy került hozzátok a tőr?"],
    ["",3,70,44,"Varjakkal támadtak a hercegre és a kíséretére."],
    ["",49,84,49,"Az egyik katonám megérezte egy rég elveszett mágia nyomát. Én küldtem oda."]
  ],
  [ // 22. oldal
    ["tr",3,23,46,"Kémeket küldtél az én erdőmbe?!"],
    ["tr",52,28,45,"Ahel, te tudtál erről?"],
    ["box dark",3,54,38,"Hallgatott."],
    ["box dark",54,53,43,"Hol voltak ilyenkor az Árnyvadászaim?"],
    ["tr",2,82,46,"Mintha te sosem küldtél volna hozzám kémet."],
    ["tl",51,84,47,"Egyetlen dolog köt össze minket. A közös ellenségünk, Uther Lurthea."]
  ],
  [ // 23. oldal
    ["east",2,3,33,"Apám! A tőrt nem hoztam…"],
    ["west",68,10,30,"Megvan a gyilkos!"],
    ["tr",3,47,51,"Micsoda meglepetés! És hol rejtegetitek?"],
    ["tl",62,47,36,"A tömlöcben, felség."],
    ["loud tr",5,84,53,"Azonnal vigyetek hozzá!"]
  ],
  [ // 24. oldal
    ["box dark",3,20,42,"Még a fiókák is velünk jöttek."],
    ["box dark",4,36,39,"Aztán elfogyott az út."],
    ["box dark",55,50,42,"A túloldalon ezernyi ablak. Mindegyiken rács."],
    ["tl",4,85,44,"Ne nézz le, húgom!"]
  ],
  [ // 25. oldal
    ["fx white",3,11,35,"Nyikk!",-8],
    ["box dark",53,17,44,"Persze hogy lenéztem."],
    ["box dark",3,52,33,"Ha most leesem…"],
    ["box dark",57,81,40,"…sosem tudom meg, ki tette tönkre az életemet."]
  ],
  [ // 26. oldal
    ["tr",3,21,39,"Ez maga a sötétség."],
    ["tl",47,17,51,"Aki bűnt követ el, nem érdemli meg Meredy fényét."],
    ["box dark",3,53,43,"Egyetlen intésére fellobbant az összes lámpás."],
    ["tr",64,82,33,"Hol van már?"],
    ["tr",28,89,42,"Már csak pár lépés."]
  ],
  [ // 27. oldal
    ["west",51,9,46,"Ez meg micsoda? Hol a gyilkos?"],
    ["fx white",7,52,35,"Puff!",-9],
    ["box dark",4,68,31,"A szám megtelt vérízzel."],
    ["box dark",55,90,42,"Először csak a szemét láttam."]
  ],
  [ // 28. oldal
    ["fx white",5,15,37,"Csatt!",-9],
    ["tr",59,18,37,"Végre!"],
    ["tr",3,39,45,"Áll az alkunk, hadvezér?"],
    ["tl",51,39,47,"Igen. A Főház a tiétek."],
    ["loud tr",2,67,48,"Elárulod a saját véredet?!"],
    ["",54,68,43,"Ha kijutok, mindkettőtöket lefejeztetlek!"],
    ["tl",32,92,65,"Apám, hol a tőr? Indulnom kell."]
  ],
  [ // 29. oldal
    ["box dark",3,3,36,"Rohannál volt a tőr."],
    ["box dark",54,23,43,"A palástja alatt."],
    ["box dark",4,55,53,"Kard és lepkék. A mi címerünk."],
    ["box dark",3,78,45,"Apa a halálos ágyán adta ezt a tőrt Ahelnek."],
    ["",50,85,47,"Ti nem találtatok semmit. Ti háborút akartok."]
  ],
  [ // 30. oldal
    ["tr",3,31,45,"Prixy Florento ma éjjel életét vesztette…"],
    ["",50,35,48,"…amikor az ezüsthintót baleset érte."],
    ["",3,58,43,"Vele halt négy ezüstpáncélos katona."],
    ["west",51,74,45,"Fényes temetésed lesz."],
    ["",36,87,61,"Még el is kell játszanom, hogy megszakad érted a szívem."]
  ],
  [ // 31. oldal
    ["",2,17,49,"Utheré lesz a tőr. A kémem a halott hercegbe szúrta."],
    ["tr",48,37,49,"A vére minket vádol majd. Jön a háború."],
    ["",3,51,39,"Kit neveznek ki akkor az Óházak?"],
    ["",52,68,45,"Az egyetlen élő Florentót. Engem."],
    ["loud",14,86,73,"Hívj mostantól Főházúrnak!"]
  ],
  [ // 32. oldal
    ["loud",3,3,26,"Ahel!"],
    ["west",68,35,30,"Ég veled, húgom."]
  ]
];
