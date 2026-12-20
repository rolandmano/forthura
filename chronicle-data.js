'use strict';

// A történelmi idővonal önálló forrása. Az egyes bejegyzések sorrendje a kéziratot követi.
const chronicleEras = [
  {
    id: 'bukas', title: 'Az új világ hajnala',
    alt: 'Vulkánkitörés és szökőár söpri el a régi világ városát.',
    events: [
      ['Mintegy 15 000 éve', 'A bukás', 'Megmozdultak a földlemezek. Vulkánok törtek ki, tornádók szaggatták a szárazföldet, a partokra szökőár zúdult. A régi civilizációból egyetlen épület sem maradt. Az a maroknyi ember, aki túlélte a pusztulást, a föld mélyén keresett menedéket.'],
      ['FE 10 000 körül · A forradalom előtt', 'Az első virág', 'Ötezer évet vészeltek át az emberek barlangokban, mire a felszínen újra virág nyílt. A túlélők kis csoportokban indultak el a zöldülő erdőkön és a lecsendesedett sivatagokon át. A természet isteneit tisztelték. A mágiáról még semmit sem tudtak.'],
      ['FE 8000 körül', 'Az első falvak', 'Kétezer év vándorlás után az emberek földet műveltek, kereskedtek, vezetőket választottak és törvényeket hoztak. A falvakat fosztogatók és óriási szörnyek dúlták fel. Egyes vezérek a szomszédaik ellen küldték saját népüket.'],
      ['Erdőség', 'A máglya', 'Aszály és éhínség sújtotta Erdőség egyik legszegényebb faluját. A próféták hívei elraboltak egy szőke lányt, Meredyt, és máglyán áldozták fel. Sikolyára a föld mélyéből és az égből egyszerre tört elő az ősi erő. A hívek azt hitték, Akron, a természet istene fogadta el az áldozatot.'],
      ['A mágia lelket talál', 'Szent Meredy visszatérése', 'A lelkek világában Meredy meglátta, milyen szörnyeteggé tenné a bosszú. Istennőként tért vissza gyilkosai közé. Arra kérte őket, hogy többé senkit se áldozzanak fel, szeressék egymást és éljenek békében. Esőt fakasztott, és a kiszáradt vetés újra kihajtott. Így született Szent Meredy vallása.'],
      ['FE 7833', 'A sötétség királya', 'Meredy beleszeretett egy hadúr szellemébe. A férfi engedett a bosszúvágyának, és elnyelte a sötétség. Satayként fordult szembe Meredyvel. Ekkor kezdődött a fény és a sötétség isteneinek háborúja.']
    ]
  },
  {
    id: 'bajnokok', title: 'Rúnák és bajnokok',
    alt: 'Meredy fehér szárnyú bajnoka aranykarddal ereszkedik alá az égi kapuból.',
    events: [
      ['FE 7000 körül', 'Égből hullott rúnák', 'A falvak helyén már kővárosok álltak. A nemesek Meredy nevében indítottak hadjáratokat, a bajokért Satayt okolták. Ekkor meteorok csapódtak a földbe. Belsejükben sokszínű rúnakövek izzottak. Aki rájuk talált, egyszerre képes lett parancsolni az elemeknek.'],
      ['A mágia prófétái', 'Ozyak, az első varázsló', 'Ozyak egyesítette a rúnákat, zarándokútra indult, és megalapította a mágia prófétáinak rendjét. Az emberek úgy hitték, a mágusok az istenektől lopták az erejüket. Az üldöztetés elől rejtőzve Ozyak ezreket tanított meg a tiltott mágiára.'],
      ['Ozyak öröksége', 'Az elveszett könyvek', 'A látó a múltat, a jelent és a jövőt is megírta. Halála után tanítványai továbbadták a tudását, könyveinek azonban nyoma veszett. Vannak mágusok, akik ma is egy egész életet szánnak a felkutatásukra.'],
      ['FE 6000 körül', 'Megnyílik az égi palota', 'A mágiának már iskolái, mesterei és törvényei voltak, bár a próféták még küzdöttek a királyokkal. Meredy megérezte Satay készülődését. Fehér szárnyú, aranyvértes bajnokai leszálltak az égből, és a mai Satay-hegyek lábánál csatasorba állították a mágusokat.'],
      ['A bajnokok kora', 'Fény és sötétség háborúja', 'A sziget földje meghasadt, a repedésekből lidércek törtek elő. Az istenek maguk is testet öltöttek. Meredy a tisztaság univerzumkardját forgatta Satay vörösen izzó lándzsája ellen. A háború az egész világmindenségre kiterjedt, és emberek millióit pusztította el.'],
      ['Limpia földjén', 'A lángoló lovag', 'A fagyos északról egy lovag érkezett, aki minden földi elemnek parancsolni tudott. Lángoló karddal érte el a küzdő isteneket. Megszerezte Meredy kardját, és önmagába döfte. Mindkét istenséget magába zárta. A bajnokok és a lidércek hazasiettek, hogy elsőként foglalják el az üresen maradt trónokat.'],
      ['FE 5800 körül', 'A tizenkettek uralma', 'Tizenkét bajnok maradt a földön. A mai Limpia területén emeltek birodalmat, és száz éven át büntették az emberiséget Meredy elvesztéséért. A régi királyságok megelégelték az uralmukat, és mágusokkal szövetkezve fellázadtak.'],
      ['FE 5790 körül', 'A Sötét Csillag és az első titán', 'A felkelés tizedik évére a lázadó birodalmak többsége elpusztult. A Sötét Csillag tagjai a Holt Sziget repedéseinél olyan mágiára leltek, amelyet a rúnák nem adhattak meg. Egyikük óriássá nőtt. Az első titán már felért erejével a bajnokokhoz.'],
      ['FE 5000 körül', 'A titánok veresége', 'A titánok és a bajnokok háborújában hegyek mozdultak el, királyságok tűntek el, sorra pusztultak a rúnák. A bajnokok egy társukat veszítették el, mire az utolsó titánt is legyőzték. Betömték a Holt Szigetek repedéseit, és velük együtt eltűnt a titánmágia.'],
      ['A győzelem után', 'A mennyei városok', 'A bajnokok évszázadokon át építették Limpiát, a Vihar Birodalmat és Oázist. Az emberek előtt zárva tartották a kapukat. Városaik őrzésére gólemszerű katonákat alkottak, a lévákat, akiket saját mágiájuk tartott életben.']
    ]
  },
  {
    id: 'elyra', title: 'Sárkányok és Elyra',
    alt: 'Elyra és Rioderos fölött villámok hasítják ketté Thundriel egét.',
    events: [
      ['FE 4000 körül', 'A sárkánykirálynő', 'Egy ismeretlen lény lépett a világba, és virágot helyezett egy mezőre. A virágból kikelt az első sárkány. Ahogy szárnyra kapott, eltakarta a napot. Üvöltésére felébredt az emberekben szunnyadó varázserő. Sokan Meredy hírnökét látták a sárkánykirálynőben.'],
      ['A mágia újjászületése', 'A varázslények népei', 'A királynőnek utódai születtek. Megjelentek a hosszú fülű nefilinek, az Ezüst Rend későbbi vezetői, a természethez kötődő halhatatlan kék andruák és Atlantika kopoltyús hátiszai. Az emberek kisebbségbe kerültek, de a mágia őket is hatalmasabbá tette.'],
      ['FE 600 körül', 'A királyságok születése', 'A gyógyítók betegségeket fékeztek meg, a földeken gyorsabban ért be a termés. A bajnokok megfogadták, hogy Meredy példáját követve az élőket szolgálják. Segítségükkel emelkedtek fel a ma ismert királyságok.'],
      ['FE 300 körül', 'Mulatság a fedélközben', 'Elyra, a világosszőke bajnok sok időt töltött az emberek között. Egy Valesterába tartó hajó fedélközében, egy mulatságon ismerte meg a vidám hadurat, Rioderos Valkűrt. Egymásba szerettek. A hír megosztotta Elyra testvéreit.'],
      ['FE 265', 'A titkos esküvő', 'A Büszkeségek Völgye fölött titokban összeházasodtak. Elyra átvezette férjét a lebegő birodalom kapuján. Seraphina, Lucienne, Amara, Israfel és Celestielle melléjük állt. Kyriel, Elaron, Seraphius, Luminiel, Aurelioth és Rosaelina, akit Rózsának hívtak, a halandó távozását követelte.'],
      ['A bajnokok bukása', 'Az első testvérgyilkosság', 'A viszályban Israfel az elsők kardjával átdöfte Seraphiust. Elyra férjével és támogatóival Thundrielbe, a Vihar Birodalom hegybe vájt márványvárosába menekült. Hónapokig gyászoltak. Olyan szobrot emeltek testvérüknek, amely úgy mozgott és beszélt, mint ő.'],
      ['Thundriel', 'A bosszú éjszakája', 'Elyra négy gyermeket szült. A legkisebb, Uther még csecsemő volt, amikor Kyrielék éjjel a palotára törtek. Seraphinát, Lucienne-t, Amarát és Celestielle-t álmukban megölték. Rózsa képtelen volt végezni Elyrával. Felébresztette, és menekülni küldte a családját.'],
      ['A Vihar Birodalom', 'Tűz és villám', 'Israfel villámokkal felelt Kyriel tüzére, és kardjával megölte Elaront. Luminiel és Aurelioth hiába kérte fivéreit, hogy álljanak le. A hegyek beomlottak, a kardok eltörtek. Mire Rózsa odaért, Kyriel és Israfel egymás kezétől esett el.'],
      ['A hegyomlás', 'Elyra utolsó kívánsága', 'Raelnor és Lena a sziklák alatt halt meg. Sinarsa és a kis Uther túlélte az omlást. Luminiel nem tudta megmenteni Elyrát. A haldokló bajnok bocsánatot kért, és megeskette testvéreit, hogy soha többé nem ártanak egymásnak. Erejét férjére bízta, és neki szánta Limpia trónját. Azt kérte, hogy Uther felnőve Razendét kormányozza, testvérei pedig mindkét királyság békéjét őrizzék.']
    ]
  },
  {
    id: 'forradalom', title: 'A Valkűrök és a forradalom',
    alt: 'Dontos oroszlánarcú harcosai rohamra indulnak a pusztaságban.',
    events: [
      ['FE 240 körül', 'Az első Valkűr a márványtrónon', 'Limpia megnyitotta kapuit. Elyra férje I. Ranekton Valkűrként foglalta el a márványtrónt. Rózsa aranykoszorút helyezett a fejére. Luminiel és Aurelioth visszatért az égbe. A király helytartókat állított az uradalmak élére, maga pedig a palotába zárkózva gyászolta Elyrát. Rózsa tanította harcolni a gyerekeket, és feleskette őket Meredy szolgálatára.'],
      ['FE 235', 'A „vajkirályné”', 'Ranekton önkezével vetett véget életének, koronáját lányára hagyta. A huszonöt éves Rioderos Valkűrt kenyérre lehetett kenni. Míg a királyné békíteni próbálta alattvalóit, a helytartók már önálló koronát követeltek.'],
      ['Valestera és Razende', 'Az aranyhadsereg és a Mágikus Rend', 'Rózsa és az első mestertanács hűséges katonákból és mágusokból megszervezte az aranyhadsereget. Leverték a lázadásokat, kivégezték a pártütő helytartókat, és helyőrségeket hagytak hátra. Razendén, a sárkányok birodalmában megalakult a Mágikus Rend. Limpia elfogadta követeitől Ozyak törvényeit.'],
      ['Razende', 'Uther és a Vihar trónja', 'Uther elfoglalta a Vihar trónját, de hódítását megállította a Vörös-tenger sziklás homokvidéke. Egyik karját és szemét elvesztette, látomások gyötörték. Egy éjjel a saját kardjába dőlt. Utolsó szava „Elyra” volt. Egy szarvkői lánytól született gyermekei közül a Lurthea nevet viselő örökölte a trónt.'],
      ['FE 180–132', 'Sinarsa felépíti a Völgyet', 'Rioderos és Benjamin Braveford két fia az aranyhadsereget vezette. A királyné nyolcvanévesen lányának, Sinarsának engedte át a koronát. Sinarsa pénzzel és építőanyaggal nyerte meg a birodalmakat. Befejezte anyja művét, a Völgy falakat, csatornákat, lakónegyedeket, gyárakat és kereskedelmi szabályokat kapott. Egyetlen fia a Braveford-ágból született. A királynőt váratlanul, álmában érte a halál.'],
      ['FE 132–75', 'Federick és a tisztítók', 'Federick kötelező olvasmánnyá tette Rózsa lejegyzett szavait. Vallásháborúk törtek ki. Felesége, Abraron Tűzfáklya papnő szektát alapított, amely máglyára küldte a tisztátalannak ítélt embereket. Abraron a királyt és két fiukat is megölte. Gonadont Rózsa mentette meg.'],
      ['FE 75–50', 'Gonadon háborúja', 'Gonadon egész uralkodását az anyja alapította szekta felszámolásának szentelte. Mire győzött, a mágusbirodalmak már készen álltak a felkelésre.'],
      ['FE 50–2', 'Dioparta és az egyesült mágussereg', 'Gonadon harmadik fia ellen összefogtak Dontos oroszlánarcú harcosai, Erdőség lényei, a Soras hegység légi csapatai és az Ezüst Rend nefilinjei. Elűzték Limpia híveit, és közös hadsereget állítottak fel, hogy maguk dönthessenek uralkodóikról. A harcok milliók életét követelték.'],
      ['FE 2', 'A Vér és Csontok Csatája', 'Dontos kietlen földjén, a háború legnagyobb csatájában elesett Dioparta. A porban hegyekben álltak a holtak. A négyéves II. Ranekton, a király házasságon kívül született fia maradt az utolsó élő Valkűr örökös.'],
      ['A forradalom vége', 'A paktum és az új időszámítás', 'A Mágus Tanács Limpia mellé állt. Rózsával és a király mestereivel a gyermek nevében tárgyaltak. Két évnyi fegyverszünet, sztrájk és egyezkedés után a birodalmak jogot kaptak saját uralkodójuk megválasztására. Adóval tartoztak, seregük nem lehetett nagyobb Limpiáénál, és csak Meredy hitét hirdethették. A közös király mellett évente tanácskoztak. A szerződéstől számítják a forradalom utáni éveket.']
    ]
  },
  {
    id: 'lavos', title: 'Lavos születése',
    alt: 'Lángoló főnix emelkedik Lávakő fekete tornyai fölé.',
    events: [
      ['FU 66 · A forradalom után', 'Lisa Heart népe útra kel', 'Drogonia sárkánymágusai közt hatalmi harc dúlt. A főnix tüze egyedül a Heart családban öröklődött, női ágon. Lisa Heart évek óta kutatta a déli vulkanikus szigetet. Hogy az örökséget megóvja, egész népét Lavosra vezette.'],
      ['FU 66 után', 'Lávakő és a titkos menedék', 'Lisa, majd Siva, Vanda és Doris uralkodása alatt fekete vasból emelkedtek Lávakő színes ablakú palotái. Lisa a Főnix-hegység alatt menedéket építtetett az elemek és egy esetleges ostrom ellen. Titkos járat kötötte össze a palotával. Limpia gyanakodva figyelte a más nyelvet beszélő, más istent szolgáló tűzmágusokat.'],
      ['III. Ranekton uralma', 'Az örökösödési háború', 'III. Ranekton testvérei közül négyen kalandozni indultak. Zodiac azonnal megtámadta volna Lavost, Rhineris pedig Aqrabára is kiterjesztette volna a paktumot és Meredy hitét. Ranekton mindkettőt elutasította. Zodiac híveket toborzott az udvarban, Rhineris a Vihar Birodalomba menekült.'],
      ['Ranekton uralmának 33. éve', 'Az egyéves király', 'Zodiac tárgyalásra csalta és híveivel együtt börtönbe vetette fivérét. Aqraba cápa harcosai értesültek a szigetüket fenyegető tervekről, és a fővárosra törtek. A cápák vérfürdőt rendeztek a Völgyben, mire a védők visszaverték őket. Zodiac egyetlen év után elesett.'],
      ['Aqraba békéje', 'A király visszatér', 'III. Ranekton kiszabadult és békét kötött. Aqraba csak kereskedőket engedett be Valesterából. Ranekton mindenki meglepetésére követelte a testvérét megölő herceg fejét. Négy évvel később belehalt a börtönben szerzett bőrbetegségébe. Örököst nem hagyott.'],
      ['Rhineris uralma', 'Köd az Alkony Föld felett', 'Rhineris hazatért és átvette a trónt. Uralkodása alatt sűrű köd telepedett Alkony Föld kikötőjére. Egy sötét tengeri lény ragadta magához a hatalmat, és a vidék többé nem engedelmeskedett Limpiának.']
    ]
  },
  {
    id: 'beke', title: 'A béke kora',
    alt: 'Johanna királynő páncélban, fehér lovon a virágzó város felett.',
    events: [
      ['FU 103–534', 'Négyszázharmincegy év béke', 'A Valkűrök uralma alatt több mint négy évszázadon át béke honolt a mágusok világában. A korona sorsát ezalatt egy családi titok és egy új örökösödési törvény is alakította.'],
      ['FU 158–230', 'Torus titka', 'Rhineris fia, Torus testvéreivel, Federickel és Loannával kormányozta Valesterát. A király a férfiakat szerette, de feleségül vett egy Braveford lányt. Csak a család és a palota orvosai tudták, hogy a trónörökös vér szerinti apja Federic volt.'],
      ['FU 230–312', 'II. Federic és az udvari szóbeszéd', 'Az örökös valódi apja nevét kapta. A szolgák suttogása eljutott a köznéphez, mégis hosszú uralkodás jutott neki. Felesége, a Fákhegyi család festője értékes képeket hagyott hátra. Két lányuk született, Johanna és Rhoneris.'],
      ['FU 312–401', 'Johanna, a páncélos királynő', 'Johanna a művészetekben és a harcban is kitűnt. Elsőként viselt páncélt királynőként a róla készült képeken is. Egy Thodor férfit választott férjül, és három fiuk született. Johanna halála után vértjét fehér márványszobrához szegezték.'],
      ['FU 401–453', 'Danzoo örökösödési törvénye', 'Johanna legidősebb fia idején Lávakő elnyerte végleges formáját. Danzoo és Leila Thodor négy lánya után fiú született. A király az újszülöttet jelölte örökösének, majd törvénybe foglalta, hogy a fiú a nővéreit is megelőzi a trónutódlásban.'],
      ['FU 453–534', 'Jahris és Arkanória találmányai', 'Arkanória első nagy technológiai vívmányai megrémítették a mestereket. Jahris közben ünnepségekre pazarolta a kincstár pénzét, és számos házasságon kívüli gyermeke született. Két fia közül az egyik küldetésen halt meg. A másik idős, félszemű emberként örökölte a trónt.']
    ]
  },
  {
    id: 'kegyetlen', title: 'A kegyetlen uralkodók',
    alt: 'Hidas király a márványtrónon, fáklyák fényében.',
    events: [
      ['FU 534–572', 'Hideran, a szellemkirály', 'Hideran katonáival megölette apja házasságon kívül született gyermekeit. Megemelte az adókat és elmaradt az évi tanácskozásokról. A birodalmak szellemnek nevezték. Végül unokabátyja mérgezte meg, amikor megtudta, hogy a királynak viszonya volt a feleségével.'],
      ['FU 572–604', 'II. Sinarsa és a járvány', 'Hideran egyetlen lánya kínzókamrákat rendezett be a palotában. Árulást gyanított mindenütt. Háborút indított Erdőség ellen, felgyújtatta a nyugati erdőket. Lavos ekkor kezdett fellépést tervezni a korona ellen. Sinarsa csak akkor hívta a gyógyítókat, amikor a Völgyben már százezrek haltak meg, és a járvány elérte a palotát. Őt sem tudták megmenteni.'],
      ['FU 604–656', 'Hidas és a Jégszarv szövetsége', 'Hidas elsőként utazott Limpia királyai közül az északi kontinensre. Ozyak óta háborúztak ott az emberek és a mágusok. A király szövetségre lépett a Jégszarvval, amely táborokba zárta, éheztette és dolgoztatta a varázstalanokat.'],
      ['A Büszkeségek Völgye', 'A varázstalanok üldözése', 'Hidas a Völgy egy részét gettóvá alakította, és oda hurcoltatta a varázstalanokat. A Mágus Tanács először fordult Limpia ellen, de a király csellel maga mellé állította. Rózsa a Vihar Birodalomba menekült. Az üldözés százezrek életét követelte.'],
      ['FU 656', 'Leona Heart támadása', 'A varázstalanok üldözésének hírére Lavos először támadta meg Limpiát. Leona Heart tűzmágusai az égi várra csaptak le. A főnixkirálynő elégette Hidast, és csak Rózsa visszatérése késztette visszavonulásra. A déli seregek távol maradtak. Dontos felmondta a paktumot, önálló királyság lett és szövetséget kötött Lavosszal.'],
      ['Sierra gyermekkora', 'Az első hold', 'A gyermek Sierra helyett Horthy Lurthea, a Vihar Birodalom örökös hercege kormányzott. Ekkor nevezték először holdnak az uralkodó jobbkezét. Horthy véget vetett az üldözésnek és betiltotta a kínzást. Sierra felnőve újjáépíttette a palotát. A költségeket a nép fizette, és megkezdődött az éhezés.']
    ]
  },
  {
    id: 'fagy', title: 'A fekete fagytól az aranykorig',
    alt: 'Rózsa a fekete jégbe záródó Vihar Birodalom fölött menekül.',
    events: [
      ['FU 702–805', 'Fodor, a százéves király', 'A palota újjáépítése és a Dontos elleni háborúk tönkretették a gazdaságot. Lavos felperzselte Limpia seregeit. Erdőség és az Ezüst Rend már csak szövetségesként követte a koronát. Az éhezést járványok követték, milliók haltak meg. Fodornak mind a négy feleségétől születtek gyermekei. A legidősebb már hatvanöt éves volt, mire megörökölte a trónt.'],
      ['FU 805–809', 'Rod utolsó döntése', 'Rod mindössze négy évvel élte túl apját. Halálos ágyán az idős Hamza helyett legfiatalabb testvérét, a harmincéves Robertet jelölte utódjául.'],
      ['FU 809–874', 'Robert és a fekete fagy', 'Egy ismeretlen jégvarázsló egyetlen csapással elpusztította a Lurtheák Vihar Birodalmát. A fekete fagy mindent elnyelt. Egyedül Rózsa tudott időben elrepülni. Robert közeledését Dontos és Lavos elutasította, de a gazdaság lassan talpra állt.'],
      ['FU 874–965', 'Oberion aranykora', 'Oberion menesztette a hozzá nem értő mestereket, helyreállította a gazdaságot és fejlesztette a Völgyet. Visszanyerte a birodalmak bizalmát, száz évre békét kötött Dontosszal és Lavosszal. Ekkor épült fel a világ legnagyobb varázsiskolája, a Kolosszus Akadémia. Három gyermeke a politikát, három a hadsereget szolgálta.'],
      ['FU 965–989', 'Mangus, a türelmes örökös', 'Az új törvény szerint a király már húszéves gyermekének átadhatta a koronát. Mangus inkább holdként tanult tovább apja mellett. Csak Oberion halálakor, idősen vette át a békés birodalmat.'],
      ['FU 989–1044', 'II. Oberion és a rejtett város', 'Mangus három gyermeke közül egyetlen fia, II. Oberion örökölte a trónt. Keleten Arkanória legyőzte a sárkányok birodalmát és a szél templomait. Az addig rejtőző város technológiája megrémítette a királyt. Hadjáratot fontolgatott, de útját állta a Helas-tenger.'],
      ['FU 1044–1102', 'Valtiel jégháborúja', 'Valtiel egy északi küldetésen farkastámadásban vesztette el a lábát. Királyként ugyanott kellett háborúznia. Az északiak számon kérték, hogy Hidas szövetsége idején a főnixkirálynő támadásakor Limpia magukra hagyta őket. A jégharcokat a Valkűrök nyerték.'],
      ['Valtiel utolsó évei', 'Az ikrek párviadala', 'Először születtek ikerfiak a trón örököseiként. Párviadal döntött közöttük. Egyikük elesett, a másik ott helyben végzett magával. Valtiel felesége még világra hozott egy lányt, majd meghalt. A király hátralévő éveit gyászban töltötte.']
    ]
  },
  {
    id: 'orulet', title: 'Az őrült uralkodók',
    alt: 'Anadeon a trón fölé függesztett univerzumkardot nézi.',
    events: [
      ['FU 1102–1176', 'Samantha udvara', 'Samantha kétévesen maradt apa nélkül. Nagybátyja, Giodon kormányzott holdként, amíg a királynő be nem töltötte a húszat. Samantha nőkre cserélte a mestereket és a hadvezéreket. Fiait megölette, hogy ismét nő örökölje a koronát. Férje elmenekült.'],
      ['Samantha uralma', 'Aqraba térdet hajt', 'Éhínség sújtotta Aqrabát. A tanácsadók kereskedelmet javasoltak, Samantha behódolást követelt. A cápák lerohanták a Völgyet, elvitték az élelmet és rabszolgának a gyerekeket. Rózsa és az aranyhadsereg kiszabadította a foglyokat, a cápakirály pedig meghajolt Limpia előtt.'],
      ['FU 1176–1214', 'Rebeka utolsó bálja', 'Samantha legidősebb lánya a bálokat és a teadélutánokat szerette. Férjét, Benjamin Lurtheát nevezte ki holdnak, rábízta a politikát és a kincstárat. Egy bálon leszakadt a hatalmas csillár, és maga alá temette a királynőt.'],
      ['FU 1214–1284', 'Xaradir és a Szentséges Anyák', 'Arkanória először küldött követeket Limpia királyához. Xaradir a déli területek visszaszerzéséről álmodott. A templomok irányítását átvette a Szentséges Anyák rendje, a mágia prófétáit a király Drogoniába küldte a Mágus Tanácshoz. Az egyesítés elmaradt. Fiára azt a félelmet hagyta, hogy északról jég, délről tűz jön értük.'],
      ['FU 1284–1365', 'III. Oberion mérgezett lakomája', 'A gyanakvó király az Anyákkal ártatlanokat égettetett meg a Völgyben. Saját feleségét is máglyára küldte, csontjaiból szentelőfürdőt készíttetett. Rózsa azt mondta neki, hogy Meredy elfordult tőle. Oberion megmérgezte a palota ételét. A király, családja és udvara odaveszett. Az egyetlen életben maradt csecsemőt Rózsa nevelte fel.'],
      ['FU 1365–1407', 'Anadeon álma és az univerzumkard', 'Anadeon álmában látta a gonosz visszatérését. Rózsával Meredy lelkét próbálták visszahívni. Megtalálták az elveszett univerzumkardot, de már nem volt ereje. A trón fölé függesztették. A Völgyben lázadás tört ki. Az új mesterek tanácsára Anadeon csökkentette az adókat, ám a nép már a Valkűrök távozását követelte.']
    ]
  },
  {
    id: 'valkurok', title: 'Az utolsó Valkűrök',
    alt: 'Rózsa életre kelti a város kapuját őrző hatalmas lévákat.',
    events: [
      ['FU 1407–1501', 'Ishara és a három bajnok', 'Anadeont ismeretlen betegség vitte el. Lánya gyermekként is elutasította, hogy anyja legyen a holdja. Aqraba forradalommal visszanyerte függetlenségét. Észak és dél is készülődött, de Ishara Erdőséggel vonult fel, Rózsa pedig visszahozta két testvérét az égből. A három bajnok láttán elmaradt a háború.'],
      ['FU 1501–1585', 'II. Xaradir és a Lurtheák terve', 'Arkanóriában megjelent a hódító Titán, Lavos hatalma tetőpontjára ért. II. Xaradir megőrizte a békét, és feleségül vette Lilliana Lurtheát. A Vihar trónját elvesztő család Benjamin házassága óta újra jólétben élt Limpiában. Most arra készültek, hogy saját nevükön uralkodjanak.'],
      ['FU 1585–1654', 'Baldir reformjai', 'Négy testvér közül a legidősebb, Baldir rendet tett a hadseregben és az oktatásban. Gyermekeit a Kolosszus helyett a palota legjobb mesterei tanították. Felesége Tiana Lurthea lett, holdja pedig Tiana apja, Madrus, Lilliana fivére.'],
      ['Baldir uralma', 'A Szabadítók merénylete', 'A belharcok idején a Szabadítók nemeseket gyilkoltak, pénzüket, gyógyszereiket és rúnáikat a szegényeknek adták. A köznép melléjük állt. Adraminnal kereskedtek az alvilágban, hogy fegyvereket vegyenek. Egy lázadó robbanótölteteket dobott a beszédet mondó Baldir színpadára. Halála után az uralkodók már csak magasból szóltak a néphez.'],
      ['FU 1654–1721', 'Armin és az ébredő lévák', 'A tizenhét éves Armin polgárháborút örökölt. Rózsa és az aranyhadsereg leverte a felkelést, de a Szabadítók tovább szervezkedtek. Rózsa újra életre keltette a lévákat. A gólemek az előkelő családokat őrizték, és minden bűnt jelentettek a katonáknak.'],
      ['Armin uralma', 'Vasszakáll támadása', 'Vasszakáll északról az Ezüst Rendre tört. Mire Limpia segítséget küldött, a fagy majdnem az egész várost elpusztította. A Mágus Tanács segítségével elfogták és bebörtönözték a hadvezért. A jóvátételt az északiaknak kellett megfizetniük.'],
      ['FU 1721–1791', 'Jirsha elmaradt szövetsége', 'Ariella Heart házassággal egyesítette volna Lavost és Limpiát. A mesterek cselt gyanítottak, a Lurtheák meghiúsították a frigyet. Jirsha végül Oriena Lurtheát vette el. Első két gyermekük halva született, harmadik fiukra szállt a korona.'],
      ['FU 1791–1865', 'Horus, az utolsó Valkűr', 'Annabella Maria Lurthea boszorkánymester lassan mérgezte férjét, Horust. A király holdjává tette, majd átíratta a törvényt, amely minden örökösnek a Valkűr nevet rendelte. Mind a négy lányuk a Lurthea nevet kapta. Annabella egy éjjel párnával megfojtotta Horust, és reggelre lányát ültette a trónra.'],
      ['FU 1865', 'Rózsa feltétele', 'Rózsa haraggal érkezett az égi világból, de belátta, hogy a Valkűrök ideje lejárt. Egy feltétellel hagyta a koronát a Lurtheáknál. Meg kellett tartaniuk az esküt, amelyet egykor Elyra tett a család kötelességévé.']
    ]
  },
  {
    id: 'lurthea', title: 'A Lurtheák háborúi',
    alt: 'Richard Iceberg és Foribius a csatamezőn köt szövetséget.',
    events: [
      ['FU 1865–1913', 'Elizabeth hadat ígér', 'A nép maga akarta megválasztani a vezérét. Elizabeth Lurthea nyilvánosan számba vette a Valkűrök bűneit, de példaképének nevezte Johannát, a páncélos királynőt. Megesküdött, hogy leszámol északkal és déllel, Aqrabát pedig megbünteti a támadásokért. Két fia születése után férjét, Armin Fáklyalángot is megölette, nehogy egyszer a család ellen forduljon.'],
      ['FU 1913–1987', 'Foribius visszafoglalja Dontost', 'Elizabeth halála után idősebb fia, Foribius délre vezette az aranyhadsereget. Hónapokig ostromolta Dontost, mire az oroszlánkirály fejet hajtott. Lavos válaszul felperzselte a homokvidéket. A tűzben milliók vesztek oda.'],
      ['Erdőség', 'A vörös vértesek', 'Lavos vörös páncélos gyalogosait Erdőségben állította meg az egyesült arany- és ezüstsereg. Évekig harcoltak győztes nélkül. Egész fajok pusztultak ki, a tájon évszázadokig megmaradtak a háború nyomai.'],
      ['Frosta támadása', 'Jég a márványtrónon', 'Richard Iceberg egyesítette az északi törzseket és királyságokat. Hajóhada egyszerre szállt partra Limpiánál és az Ezüst Rend északi részén. A kimerült védelem összeomlott. A jégkirály befagyasztotta a márványtrónt, és a szolgák kivételével megölette a palota lakóit.'],
      ['A sagari erdő', 'Három sereg csatája', 'Foribius és a bajnokok az Ezüst Rend felől érkeztek a megmaradt csapatokhoz. Már szemben álltak a jégsereggel, amikor az ég megtelt Lavos sárkánymágusaival. A támadásra készülő cápakirály visszafordult. Egyedül az északi fagy tudta lehűteni a sárkányok tüzét.'],
      ['A frostai paktum', 'Kézfogás a csatamezőn', 'Foribius Richard elé lovagolt. Megígérte, hogy elveszi a jégkirály egyik lányát, és törvénybe foglalja, hogy Limpia örökösei mindig északról házasodjanak. Richard kezet nyújtott. Együtt visszaszorították Lavost, majd a jégsereg hazatért.'],
      ['Az újjáépítés évtizedei', 'A levélben kötött béke', 'Foribius levélben egyezett meg Lavosszal. A törékeny béke romokban hagyta Valesterát. A köznép és a Mágus Tanács a Lurtheákat okolta, a Tanács az újjáépítésben sem segített. Az idős Foribius végül feleségül vette Lívia Iceberget. Mindkét birodalom ünnepelt. Három fiuk született, egyikük sem örökölte a jégkirály külső jegyeit.'],
      ['FU 1987–2045', 'Torus és a kiskirályok', 'Torus Lurthea gyűlölte apja egyezségét, mégis megtartotta. A jégkirály az emberi Volumber-házat választotta, Torus pedig Julia Volumbert vette feleségül. Az éhező birodalomban fegyveres kiskirályok törtek a hatalmára. Újabb lavosi hadjáratra nem maradt pénz, és Aqraba is a megfelelő alkalmat várta.'],
      ['FU 2045–2125', 'Volis és Rózsa ajándéka', 'Volis leverte a kiskirályokat, és békét teremtett Erdőségben. Lavossal egyelőre kerülte a háborút. Rózsától ugyanazt a hatalmat kérte, amellyel Elyra az első Valkűrt ruházta fel. A bajnok végül engedett. Volis és Margaret Volumber Lurthea három fiát, Ivant, Senecát és Mangust az apjuk kegyetlen szigorral készítette fel a háborúra.'],
      ['FU 2100', 'Lord Zork felemelkedése', 'Arkanóriában Titán fiának, Lord Zorknak adta át a hatalmat. Volis korában született a Kagyló-kikötőben Piri, a későbbi maffiavezér. Az Ezüst Rend Főházát Urahel Tiatrion vezette, őt később Dinklon, majd Prixy Florento követte.'],
      ['FU 2115', 'A Völgy leendő ura', 'Megszületett Volis és Margaret fia, Mangus Lurthea. Tíz évvel később már rá várt a Büszkeségek Völgyének trónja.']
    ]
  },
  {
    id: 'seneca', title: 'Seneca hadjáratai',
    alt: 'A jégmágus vihara eléri Lávakő tornyait.',
    events: [
      ['FU 2125–2187', 'Volis három fia', 'Apjuk halálakor a tizenkilenc éves Seneca lett Limpia királya. Ivan holdként segítette, a tízéves Mangus a Büszkeségek Völgyét kapta. Volis évekig bántalmazta Senecát. A fiú hatalmas varázserőt örökölt, és bosszúvágyát a külvilág ellen fordította.'],
      ['FU 2142', 'Alisandra Heart uralmának vége', 'Lavosban véget ért Lorena nagyanyjának, Alisandra Heartnak az uralkodása. A Limpiával folytatott tárgyalások terhe már Julia Heart királynő vállára nehezedett.'],
      ['Lavos ellen', 'A végső rúna titka', 'Seneca évtizedeken át készült a tűz népének eltörlésére. Szövetséget kötött az északi jégbirodalommal. Egy rejtélyes jégmágus Ozyak nyomdokain járva elsajátította az ősi rúnák fagyvarázslatát. Julia Heart tárgyalást kezdeményezett, de Seneca minden ajánlatát elutasította.'],
      ['FU 2155 · A harmadik tavasz', 'Lávakő négy órája', 'Dontos elárulta Lavost. A figyelmeztetés elmaradt, az északiak jéggel és villámmal csaptak le. Az ostrom első három órájában nemesek, iparosok és mágusok húzódtak Lisa Heart menedékébe. Lorena és nővére, Karty a nagynénjükkel, Amandával jutottak le a palota titkos járatán. Dajkáikat és az őket kísérő katonát utolérte a fagy.'],
      ['FU 2155 · A negyedik óra', 'Örök fagy Lavos felett', 'A jégmágus földre szorította a kezét, és elszabadította az utolsó rúnát. A sziget egyetlen jégpáncéllá dermedt. A varázslat a jégmágust is megölte. Milliók fagytak meg, köztük a visszavonuló sereg katonái, Seneca testvére, Ivan és a király elsőszülött fia, Otto Lurthea. Lavos azóta a Brothos-óceánon sodródik.'],
      ['FU 2155 után', 'A Főnix-hegység alatt', 'A túlélők a Tűzszív melegénél építettek új otthont. Elvarázsolt források adtak vizet, a világító gombák egy része a mérgező gázokat nyelte el. A vasfaló mauronikokat járatvájásra háziasították, de az állatok később megvadultak. A felszínt átkozottnak hitték, évtizedekig nem kerestek kiutat.'],
      ['FU 2168 · A második nyár', 'Seneca kisebbik fia', 'Megszületett Seneca és Vivien Volumber Lurthea második fia, Uther. Bátyja, Otto ekkor már tizenhárom éve Lavos jegében nyugodott.'],
      ['Aqraba', 'Walter Forjd bosszúja', 'Miután megmérgezték feleségét és lányát, az egykor jószívű cápakirály Limpiát gyanúsította. Walter a szigeteken minden korábbinál nagyobb sereget gyűjtött. Seneca a többi birodalom segítsége nélkül indult ellene.'],
      ['FU 2187', 'Aqraba bukása és a két király halála', 'Seneca óriási fehér farkason vezette az aranyhadsereget és a bajnokokat Aqraba saját vizeire. A város romjai között Walter vízi harcosai még kitartottak. Órákig tartó párviadal után Seneca aranyból kovácsolt rúnás szigonnyal döfte át Walter szívét. A cápakirály utolsó erejével halálra sebezte ellenfelét. Vörös és kék vérük összefolyt a köveken. Aqrabát Walter második házasságából született kislánya örökölte, helyette anyja kormányzott.']
    ]
  },
  {
    id: 'jelenkor', title: 'A jelenkor konfliktusa',
    alt: 'Thomas Lurthea az Ezüst Rend rózsaszín lombjai alatt, a hollók árnyékában.',
    events: [
      ['FU 2187', 'Uther koronája', 'A nyolcvanegy éves Seneca halálával egyetlen fia maradt életben. A tizenkilenc éves Uther Lurthea ült Limpia trónjára.'],
      ['FU 2188', 'Két esküvő', 'Uther az udvar nagyuraival a Volumberekhez lovagolt. A húszéves Paulina és húga, a tizennyolc éves Ginerva közül Ginervát választotta. Először a havas rengetegben esküdtek meg, majd az Isteni Birodalomban is.'],
      ['FU 2190 · A második nyár', 'Thomas születése', 'Megszületett Uther és Ginerva első gyermeke, Thomas Lurthea, Limpia trónörököse.'],
      ['FU 2190 körül', 'A shinrai kölcsön', 'Délen újabb háború tört ki Dontosszal. Uther győzött, de az aqrabai hadjárat után a déli harcok kiürítették a kincstárat. A király hatalmas kölcsönt vett fel Shinrától, Razende aranyban gazdag sivatagi birodalmától.'],
      ['FU 2195', 'Danzoo és Liona', 'Thomas ötéves volt, amikor megszülettek az ikrek, Danzoo és Liona. Az északi család már nem jött el az ünnepségre. A Frostához fűződő kötelék meglazult.'],
      ['FU 2205', 'Martin születése és a Völgy éhezése', 'Mire Martin megszületett, Uther és Ginerva kapcsolata megromlott. A kölcsönből a király a palota és az előkelők kényelmét fizette. A kereskedőktől és a köznéptől egyre több adót szedett. Az árak emelkedtek, a Völgyben terjedt az éhínség és az elégedetlenség.'],
      ['FU 2210 · Ötvenöt évvel az ostrom után', 'Lavos a jég alatt', 'Lorena Heart hatvanévesen vezette a barlangok népét. A nemesek a mélyben is megtartották rangjukat. Köztük élt Lysander Firegate, Tűzkapu egykori ura, aki az ostromkor elmenekült népe elől. A fiatal Dorothy Nag már a föld alatt örökölte apja vagyonát. A kiváltságosok és a járatok munkásai közti feszültség lázadáshoz vezetett.'],
      ['FU 2210', 'A trónörökös utolsó küldetése', 'Uther a húszéves Thomast akarta holdjává kinevezni. A hercegnek előbb be kellett fejeznie tanulmányait a Kolosszus Akadémián, ahol negyedévente küldetésre indult. Utolsó útjára két kadét kísérte el az Ezüst Rend erdejébe.'],
      ['FU 2210 · A második nyár', 'Thomas halála', 'A rózsaszín lombok alatt hollók csaptak le a hercegre és társaira. Amikor az illúzió szertefoszlott, Thomas még mindig a sárban feküdt. Anyja gyógyító kezére gondolt, majd a lányra, akit az akadémián hagyott. Utolsó szava „Ludov” volt. Thomas Lurthea meghalt.']
    ]
  }
];
