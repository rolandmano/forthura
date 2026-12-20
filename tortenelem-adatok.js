'use strict';

// Madarász Roland történelmi kézirata alapján. Egy bejegyzés egy képregényoldal.
const historyVolumes = [
  {
    "name": "Az első évezredek",
    "pages": [
      {
        "title": "A Bukás",
        "date": "15 000 évvel ezelőtt",
        "art": "bukas",
        "caption": "Az utolsó nap a régi világban",
        "text": [
          "A régi világ városaiból egyetlen ház sem maradt ránk. Aki túlélte a földrengéseket, arra a tenger zúdult rá. A partoktól távol forgószelek szaggatták a vidéket, a hegyekből láva ömlött a völgyekbe.",
          "Egész földrészek mozdultak el. A víz, a föld és a tűz elnyelte egy hajdan virágzó civilizáció minden találmányát.",
          "Az emberek maroknyi csoportja a mélybe húzódott. Ötezer év telt el, mire odafent kinyílt az első virág."
        ],
        "notes": [
          [
            "Forthura időszámítása",
            "A krónikások a mágusok forradalmát lezáró békeszerződéstől számítják az éveket. Az FE a forradalom előtti, az FU a forradalom utáni éveket jelöli. Az első korszakok évszámait csak hozzávetőleg ismerjük."
          ]
        ]
      },
      {
        "title": "Az első virág",
        "date": "FE 10 000 körül",
        "art": "virag",
        "caption": "A felszín újra kizöldül",
        "text": [
          "A barlangokból előbújó emberek előtt erdők és dzsungelek zöldelltek. Újra járható út vezetett a sivatagokon át, s a szigetek készen álltak az érkezők fogadására. A vándorló csoportok a természet isteneit tisztelték. A mágiáról még semmit sem tudtak.",
          "Kétezer év alatt falvakat építettek. Megtanultak kereskedni, törvényeket hoztak, vezetőket választottak. A falvakat óriási szörnyek és fosztogatók járták. Olykor maga az elöljáró küldte szomszédai ellen a falu népét."
        ]
      },
      {
        "title": "Szent Meredy",
        "date": "FE 8000 körül",
        "art": "meredy",
        "caption": "Meredy esőt hoz Erdőségre",
        "text": [
          "Erdőség egyik legszegényebb falujában élt egy szőke, kék szemű lány. Anyja a szüléskor meghalt, apja az italba menekült. Amikor a próféták elhurcolták Meredyt, az apja észre sem vette.",
          "Esőt reméltek az áldozattól. A máglyán felsikoltó lány hangjára erő tört fel a földből, s az égből fény sugárzott alá. A hívek azt hitték, Akron, a természet istene örül az áldozatnak.",
          "A hamuból egy istennő született."
        ],
        "notes": [
          [
            "Meredy első tanítása",
            "A lelkek világában Meredy meglátta, milyen lénnyé tenné a bosszú. Visszatért azokhoz, akik a máglyára küldték, és felemelte a kezét. Eső hullott, a vetés újra kihajtott. Így született Szent Meredy vallása.",
            "„Én nem szeretnék áldozatot csak azt, hogy szeressétek egymást, és békében éljetek. Teremtsetek, és sokasodjatok.”"
          ]
        ]
      },
      {
        "title": "A sötétség királya",
        "date": "FE 7833",
        "art": "kockak/04-3",
        "caption": "Satay, a sötétség királya",
        "text": [
          "A lelkek világából figyelte Meredy, miként népesül be a föld. Ott szeretett bele egy halott hadúr szellemébe. A férfit ugyanaz a bosszúvágy emésztette, amelyet az istennő is megismert a máglya után.",
          "A hadúr engedett a kísértésnek. A sötétség elnyelte, s kezdetét vette Meredy és Satay háborúja.",
          "Mire a falvak helyén kővárosok emelkedtek, a hadvezérek már Meredy nevében indultak hódítani. A háborúk minden borzalmáért Satayt okolták."
        ]
      },
      {
        "title": "Ozyak, a nagy varázsló",
        "date": "FE 7000 körül",
        "art": "ozyak",
        "caption": "Az első mágus és az égből hullott rúnák",
        "text": [
          "Egy napon meteorok hullottak a földre. A belsejükben színes kövek izzottak. Aki rúnát talált, hamarosan a saját kezével irányíthatta az elemeket.",
          "Ozyak egyesítette a rúnákat, zarándokútra indult, és megalapította a mágia prófétáinak rendjét. Az emberek úgy hitték, a mágusok az istenektől lopták az erejüket. Amikor üldözni kezdték a rendet, Ozyak titokban tanított tovább. Tanítványai a halála után is ezreknek adták át a tudást."
        ],
        "notes": [
          [
            "Az elveszett könyvek",
            "Ozyak látó volt. Könyveiben egyaránt megörökítette a múltat, a jelent és a jövőt. A köteteknek nyoma veszett. Vannak mágusok, akik ma is egy egész életet szánnak a felkutatásukra."
          ]
        ]
      },
      {
        "title": "A bajnokok kora",
        "date": "FE 6000 körül",
        "art": "bajnokok",
        "caption": "Meredy katonái elhagyják az égi palotát",
        "text": [
          "Már iskolákban tanították, miként lehet tüzet ébreszteni a semmiből. Ozyak prófétái még mindig a királyokkal viaskodtak, amikor kitárultak az égi palota kapui.",
          "Fehér tollak kavarogtak a városok felett. A bajnokok aranypáncélban, aranyból kovácsolt fegyverekkel érkeztek. Meredy előre megérezte, mire készül Satay.",
          "Az égi vezérek a mai Satay-hegyek elé rendelték a mágusokat. Alig álltak csatasorba, amikor a sziget megrepedt. A hasadékokból előtörtek a sötétség szolgái."
        ]
      },
      {
        "title": "A lángoló lovag",
        "date": "Az istenek háborúja",
        "art": "lovag",
        "caption": "Az északi lovag megérkezik Limpiába",
        "text": [
          "Meredy a tisztaság univerzumkardját forgatta. Satay kezében vörösen izzott a lándzsa. A két isten ezeréves küzdelme emberek millióinak életét követelte.",
          "A mai Limpia földjén csaptak össze, amikor észak felől egy lovag vágtatott közéjük. Lángolt a kardja, és minden földi elem engedelmeskedett neki.",
          "A lovag megszerezte Meredy kardját, s a saját testébe döfte. Mindkét istenséget magába zárta. Az égi katonák és a lidércek hazasiettek. Két trón maradt gazdátlanul."
        ]
      },
      {
        "title": "A Sötét Csillag",
        "date": "FE 5800–5000 körül",
        "art": "titan",
        "caption": "Az első titán a bajnokok ellen",
        "text": [
          "Tizenkét bajnok maradt a földön. Egy évszázadon át büntették az emberiséget Meredy elvesztéséért. A királyságok mágusokkal szövetkeztek ellenük, de tíz év múltán a lázadók többsége már odaveszett.",
          "FE 5790 táján a Sötét Csillag tagjai a Holt Sziget repedéseinél olyan mágiára leltek, amelyet egyetlen rúna sem adhatott. Egyikük óriásira nőtt. Erejével már a bajnokoknak is ellenállhatott.",
          "A titánok háborúja hegyeket mozdított el. Királyságok tűntek el, a rúnák szétporladtak, és a mágia fénye csaknem kialudt."
        ]
      },
      {
        "title": "A mennyei városok",
        "date": "FE 5000 után",
        "art": "kockak/09-1",
        "caption": "Limpia, az Isteni Birodalom",
        "text": [
          "A győztes bajnokok egy társukat veszítették el. A titánok mind elestek. A Holt Szigetek repedéseit betömték, és a sötét mágiának nyoma veszett.",
          "A következő évszázadokban a bajnokok építkeztek. Ekkor született Limpia, a Vihar Birodalom és Oázis. Az emberek a kapukon kívül rekedtek. Az égiek még emlékeztek a mágusokra, akik titánná váltak ellenük.",
          "A városok őrzésére gólemeket teremtettek. A lévákat alkotóik varázsereje tartotta össze."
        ]
      },
      {
        "title": "A sárkánykirálynő",
        "date": "FE 4000 körül",
        "art": "kockak/10-1",
        "caption": "Az első varázslény születése",
        "text": [
          "Ragyogó lábnyomok vezettek egy zöld mezőre. Egy ismeretlen lény érkezett a világmindenségből, s egyetlen virágot helyezett a fűbe. Abból a virágból született az első sárkány.",
          "Amikor a sárkánykirálynő szárnyra kapott, eltakarta a napot. Üvöltése mindenütt felébresztette a szunnyadó varázserőt. Emberek sokasága ébredt rá, hogy képes varázsolni.",
          "A királynőt Meredy hírhozójának tartották. Utódai benépesítették az eget, és új népek jelentek meg a földön."
        ],
        "notes": [
          [
            "A mágia új népei",
            "A hosszú fülű, színes bőrű nefilinek vezetik ma az Ezüst Rendet. A halhatatlan, kék bőrű, gyermekalakú andruák mindenkinél szorosabban kötődnek a természethez. Atlantika vizeiben magas, kék, kopoltyús hátiszok élnek. Az emberek kisebbségbe kerültek."
          ]
        ],
        "portraits": {
          "0": {
            "andrua": "Andruák",
            "blueguest": "Nefilin"
          }
        }
      }
    ]
  },
  {
    "name": "A bajnokok öröksége",
    "pages": [
      {
        "title": "Elyra szerelme",
        "date": "FE 600–300 körül",
        "art": "elyra",
        "caption": "Mulatság a Valestera felé tartó hajón",
        "text": [
          "A mágia bő termést hozott, a gyógyítók egyre több betegségre találtak ellenszert. A bajnokok segítettek felépíteni a mai királyságokat, de saját templomaik kapuit zárva tartották.",
          "A világosszőke Elyra többre becsülte az emberek találmányait, ételeit és tréfáit a mennyei városok csendjénél. Egy Valestera felé tartó hajó fedélközében, mulatság közben ismerte meg a mindig vidám hadurat, Rioderos Valkűrt.",
          "Egymásba szerettek. Elyra testvérei közül többen a szerelemben sem hittek."
        ]
      },
      {
        "title": "A tiltott házasság",
        "date": "FE 265",
        "art": "kockak/12-3",
        "caption": "Elyra és Rioderos menekülése",
        "text": [
          "A Völgy egyik magaslatán titokban tartották meg az esküvőt. Utána Elyra kézen fogta férjét, és átvezette az Isteni Birodalom kapuján. Rioderos volt az első ember, aki beléphetett. Még mágus sem volt.",
          "Öt bajnok szentnek tartotta a frigyet, hatan a férfi távozását követelték. A vita hevében Israfel kardja átjárta fivére, Seraphius testét.",
          "Elyra férjével és öt testvérével Thundrielbe menekült. A hegybe vájt márványvárosban szobrot emeltek halott fivérüknek. Mozgott és beszélt, akár az élő."
        ],
        "notes": [
          [
            "A család két tábora",
            "Seraphina, Lucienne, Amara, Israfel és Celestielle Elyra mellé álltak. Kyriel, Elaron, Seraphius, Luminiel, Aurelioth és Rosaelina, akit Rózsának is hívtak, ellenezték a házasságot."
          ]
        ]
      },
      {
        "title": "A bajnokok bukása",
        "date": "Thundriel éjszakája",
        "art": "thundriel",
        "caption": "Israfel villámai és Kyriel tüze",
        "text": [
          "Elyra négy gyermeke közül Uther még csecsemő volt, amikor a limpiai testvérek az éj leple alatt visszatértek. Seraphinát, Lucienne-t, Amarát és Celestielle-t álmukban ölték meg.",
          "Rózsa Elyra ágya mellé lépett. Sírt. Felébresztette húgát, és útjára engedte a családot.",
          "Israfel villámokkal vágott vissza, Kyriel tűzzel felelt. Elaron elesett. Luminiel és Aurelioth hiába könyörögtek a fivéreknek. Mire Rózsa odaért, a hegyek beomlottak, Kyriel és Israfel pedig egymás kezétől esett el."
        ]
      },
      {
        "title": "Elyra esküje",
        "date": "A két trón öröksége",
        "art": "kockak/14-1",
        "caption": "Rosaelina, akit Rózsának neveztek",
        "text": [
          "A hegyomlás maga alá temette Raelnort és Lenát. Sinarsa néhány karcolással megmenekült, a kis Uther apja karjában sírt. Luminiel minden ereje kevés volt, hogy Elyrát megmentse.",
          "Elyra megeskette három testvérét, hogy többé nem ártanak egymásnak. Férje fejére tette a kezét. A férfi ragyogni kezdett.",
          "A bajnok minden hatalmát szerelmére hagyta. Azt kérte, fogja össze Limpia népeit, s ha Uther felnő, adja át neki Razende földjén a Vihar trónját. A testvérekre a béke őrzését bízta."
        ]
      },
      {
        "title": "A Valkűrök kora",
        "date": "FE 240 körül",
        "art": "korona",
        "caption": "Az aranykoszorú és a fehér márványtrón",
        "text": [
          "Elyra férje, Rioderos Valkűr I. Ranekton néven foglalt helyet Limpia márványtrónján. Rózsa aranykoszorút helyezett a fejére. Luminiel és Aurelioth hazatért az égbe.",
          "A király helytartókat küldött a kontinens uradalmaiba. Ranekton a palota minden árnyékában Elyrát látta. Saját gyermekeitől is elfordult.",
          "Rózsa tanította meg őket harcolni és uralkodni. Megeskette őket, hogy mindig Meredy fényében vezetik majd a népet. Ranekton végül önkezével vetett véget életének. A koronát lányára hagyta."
        ]
      },
      {
        "title": "A „vajkirályné”",
        "date": "FE 235–180",
        "art": "kockak/16-2",
        "caption": "Az aranyhadsereg katonái",
        "text": [
          "Ranekton lánya huszonöt évesen örökölte a trónt. A királynét Rioderos Valkűr néven emlegették. Olyan jószívű volt, hogy szinte minden kérésre igent mondott. A helytartók ekkor már saját koronára vágytak. Rózsa és az első mestertanács felállította az aranyhadsereget. A lázadókat leverték, a helytartók helyére hű embereket ültettek.",
          "Razendén megalakult a Mágikus Rend, hogy érvényt szerezzen Ozyak törvényeinek. Limpia fogadta a követeit.",
          "Rioderos és Benjamin Braveford két fia a hadvezéri pályát választotta. A királyné nyolcvanadik születésnapján lányát, Sinarsát koronázták meg."
        ],
        "notes": [
          [
            "Uther és a Lurthea név",
            "Elyra fia elfoglalta a Vihar trónját. Hódításai a „vörös tengernek” nevezett kő- és homoksivatagig értek. Elvesztette fél karját és egyik szemét. Egy szarvkői lánytól gyermekei születtek, de sosem házasodtak össze.",
            "Egy éjjel a király szellemeket kergetett a folyosókon, és saját kardjába dőlt. Utolsó szava Elyra neve volt. Egyik gyermeke már Lurthea néven vette át a trónt."
          ]
        ]
      },
      {
        "title": "Hit és máglyák",
        "date": "FE 180–50",
        "art": "kockak/17-1",
        "caption": "Federick lejegyzi Rózsa szavait",
        "text": [
          "Sinarsa negyvennyolc évig támogatta a mágusbirodalmakat. A Völgy falakat és csatornákat kapott, rendet szabtak az építkezésnek és a kereskedelemnek.",
          "FE 132-ben fia, Federick követte. Esténként lejegyezte Rózsa minden szavát, majd kötelező olvasmánnyá tette a feljegyzéseket. Vallásháborúk törtek ki.",
          "Felesége, Abraron Tűzfáklya szektát alapított. Máglyára küldték a tisztátalannak vélt embereket. A papnő férjét és két fiát is megölte. Gonadont Rózsa mentette ki. FE 75-től Gonadon egész uralkodását anyja szektájának felszámolására áldozta."
        ]
      },
      {
        "title": "A forradalom",
        "date": "FE 50–2",
        "art": "forradalom",
        "caption": "Dontos, Erdőség, Soras és az Ezüst Rend szövetsége",
        "text": [
          "Mire Gonadon harmadik fia, Dioparta megkapta a koronát, a mágusbirodalmak felkészültek a háborúra. Saját uralkodót akartak választani.",
          "Dontos oroszlánarcú népe Erdőség lényeivel, Soras légi csapataival és az Ezüst Rend nefilinjeivel egyesült. Elűzték Limpia helytartóit, és közös mágushadsereget állítottak fel.",
          "Milliók haltak meg. Két évvel a béke előtt Dioparta is elesett Dontos kietlen földjén. A porból kiemelkedő holttesthalmokról kapta nevét a Vér és Csontok Csatája."
        ]
      },
      {
        "title": "A gyermek király békéje",
        "date": "Az időszámítás fordulója",
        "art": "kockak/19-2",
        "caption": "A négyéves király a trónon",
        "text": [
          "Dioparta házasságon kívül született fia volt az utolsó élő Valkűr. Négyévesen került trónra. II. Ranekton helyett Rózsa, a királyi mesterek és a Limpia mellé álló Mágus Tanács fogalmazták meg a béke feltételeit.",
          "Két évbe telt, mire a fegyverszünetek, sztrájkok és tárgyalások után minden birodalom elfogadta a szerződést.",
          "Ettől a megállapodástól számítjuk a forradalom utáni éveket."
        ],
        "notes": [
          [
            "A paktum feltételei",
            "Minden birodalom maga szabhatta meg, hogyan választ uralkodót. A központi király Limpia ura maradt. Nála nagyobb sereget senki sem tarthatott. A birodalmak adót fizettek, és csak Meredy hitét hirdethették. Az uralkodók évente egyszer közösen tárgyalták meg ügyeiket."
          ]
        ]
      }
    ]
  },
  {
    "name": "A Valkűrök évszázadai",
    "pages": [
      {
        "title": "Lavos születése",
        "date": "FU 66",
        "art": "kockak/20-3",
        "caption": "A Heart-ház főnixkirálynői",
        "text": [
          "Drogonia sárkánymágusai közt egyetlen család őrizte a főnix tüzét. A Heartoknál ez az erő anyáról lányra szállt. Amikor a nemesi házak egymásnak estek a hatalomért, Lisa Heart népével együtt átkelt a tenger déli szigetére.",
          "Lavos sziklái alatt izzott a föld. Lisa, Siva, Vanda és Doris uralma idején fekete vasból emeltek várost a hegyekben. Színes üvegablakai messzire ragyogtak.",
          "Limpia határán gazdag, idegen nyelvű és más istent tisztelő királyság született. Lávakőnek saját tűzmágusai voltak."
        ]
      },
      {
        "title": "Az örökösödési háború",
        "date": "III. Ranekton idején",
        "art": "kockak/21-3",
        "caption": "Aqraba katonái a Völgy felé indulnak",
        "text": [
          "Zodiac azonnal megtámadta volna Lavost. Húga, Rhineris inkább Aqrabát akarta a paktumhoz kötni. Testvérük, III. Ranekton mindkét tervet elutasította. Uralkodásának harmincharmadik évében Zodiac börtönbe záratta a királyt. Rhineris addigra a Vihar Birodalomba menekült.",
          "Aqraba cápaurait elérte a hír, hogy az egyik testvér a szigetre pályázik. A Völgyig nyomultak. Visszaverték őket, de Zodiac elesett. Mindössze egy évig viselte a koronát."
        ],
        "notes": [
          [
            "A király visszatérése",
            "Ranekton kiszabadult, és békét kötött. Aqrabába csak valesterai kereskedők léphettek. A király mégis követelte az öccsét megölő herceg fejét.",
            "Négy évvel később elvitte a börtönben szerzett bőrbetegség. Örökös híján Rhineris tért vissza. Uralkodása alatt veszett el Alkony Föld hűsége. Sűrű köd lepte el a kikötőt, és egy sötét tengeri lény vette át a hatalmat."
          ]
        ]
      },
      {
        "title": "A béke kora",
        "date": "FU 103–534",
        "art": "festmeny",
        "caption": "A Fákhegyi házból származó festő királyné",
        "text": [
          "Négyszázharmincegy békés év jutott a mágusvilágnak. Rhineris fia, Torus FU 158-tól testvéreivel, Federickel és Loannával kormányzott. Torus a férfiakat szerette. Egy Braveford lányt vett feleségül, akinek Federictől született fia.",
          "Az udvari orvosok és a család titka hamar kiszivárgott. A gyermeket édesapjáról nevezték el.",
          "II. Federic a szóbeszéd ellenére FU 230-tól 312-ig uralkodott. Felesége, a Fákhegyi család festője két lánynak adott életet. Johannának és Rhonerisnek hívták őket."
        ]
      },
      {
        "title": "A páncélos királynő",
        "date": "FU 312–401",
        "art": "johanna",
        "caption": "Johanna Valkűr",
        "text": [
          "Johanna éppoly tehetséges volt a művészetekben, mint a harcban. Ő volt az első uralkodónő, aki páncélban járt, és így is örökíttette meg magát. Halála után valódi vértjét fehér márványszobrához szegezték.",
          "A királynő szívesebben időzött nők társaságában. A Thodor család egyik fiához ment feleségül, és három fiúgyermeke született.",
          "Legidősebb fia, Danzoo örökölte a trónt. Az ő döntése határozta meg, melyik gyermek fejére kerülhet ezután a korona."
        ]
      },
      {
        "title": "Négy lány és egy fiú",
        "date": "FU 401–534",
        "art": "kockak/24-2",
        "caption": "A keleti feltalálók műhelye",
        "text": [
          "Leila Thodor négyszer szült lányt Danzoo Valkűrnek. Az ötödik gyermek fiú lett. A király őt nevezte meg örökösének, s törvénybe foglaltatta, hogy a fiú akkor is megelőzi nővéreit, ha utolsónak születik.",
          "FU 453-ban Jahris vette át a királyságot. Nyolcvanegy évig tartott a béke. Keleten Arkanória új találmányait már rettegték a mesterek. A királyt inkább az udvari mulatságok érdekelték.",
          "Mire elfogyott a pénz, egyik fia elesett. A másik öregen, fél szemére vakon örökölte a trónt."
        ]
      },
      {
        "title": "Kegyetlen uralkodók",
        "date": "FU 534–604",
        "art": "kelyhek",
        "caption": "A palota sötét évei",
        "text": [
          "Hideran katonái felkutatták és megölték Jahris házasságon kívül született gyermekeit. A király adót emelt, az éves találkozókról elmaradt. A birodalmak csak „szellemnek” nevezték. Egy családi viszály végén méreggel végeztek vele.",
          "FU 572-ben egyetlen lánya, II. Sinarsa lépett a trónra. Ártatlanokat kínoztatott a palotában, és felgyújtatta Erdőség nyugati erdeit. A Völgyben százezreket vitt el a járvány. Mire a királynő gyógyítókat hívatott, a betegség a palotában járt. Őt sem tudták megmenteni."
        ]
      },
      {
        "title": "A Völgy foglyai",
        "date": "FU 604–656",
        "art": "kockak/26-1",
        "caption": "Szövetség Jégszarv uraival",
        "text": [
          "Hidas, Sinarsa egyetlen fia, elsőként utazott az északi kontinensre tárgyalni. Ott Ozyak óta harcoltak egymással mágusok és emberek. Hidas Jégszarv uraival kötött szövetséget. Táboraikban embereket dolgoztattak és éheztettek.",
          "Hazatérve lezáratta a Völgy egy részét. Ide hurcoltatta mindazokat, akiknek nem volt varázserejük. Az üldözés százezrek életébe került.",
          "A Mágus Tanács történetében először Limpia ellen fordult. Hidas végül csellel megnyerte őket. Rózsa a Vihar Birodalomba menekült."
        ]
      },
      {
        "title": "Lavos támadása",
        "date": "FU 656",
        "art": "leona",
        "caption": "Leona Heart a lángoló fellegvár fölött",
        "text": [
          "Lavosban a varázstalan embereket is megbecsülték. Leona Heart úgy döntött, megmutatja a birodalmaknak, hogy szembe lehet szállni Limpiával.",
          "A tűzmágusok felszálltak az Isteni Birodalomba. A vár lángra kapott. A főnixkirálynő tüzében Hidas is odaveszett. Leona csak akkor vonult vissza, amikor Rózsa megérkezett.",
          "A déli szövetségesek közül senki sem sietett Limpia segítségére. Dontos kilépett a paktumból, önálló királyság lett, és szövetségre lépett Lavosszal."
        ]
      },
      {
        "title": "Az első Hold",
        "date": "Sierra Valkűr uralkodása",
        "art": "kockak/28-1",
        "caption": "Sierra, a gyermek királynő",
        "text": [
          "Hidas legkisebb lánya még gyermek volt. Helyette Horthy Lurthea, a Vihar Birodalom örökös hercege kormányzott. Az udvarban ekkor kapott nevet a királyi helyettes tisztsége. Ő lett a Hold.",
          "Horthy megszüntette az emberek üldözését, és betiltotta a kínzást a palotában. Amikor Sierra felnőtt, folytatta a pusztítás helyrehozatalát.",
          "A palota újjáépítését a köznép fizette meg. Mire a falak újra álltak, a Völgyben éheztek."
        ]
      },
      {
        "title": "A Valkűrök sötét kora",
        "date": "FU 702–809",
        "art": "ehezes",
        "caption": "Éhínség a Völgyben",
        "text": [
          "A „százéves király”, Fodor alatt összeomlott a gazdaság. A palota mellett a Dontos elleni háború is felemésztette a kincstárat. Lavos sorra felégette a seregeket. Erdőség és az Ezüst Rend már csak szövetségesként követte Limpiát.",
          "Az éhezést járványok követték. Milliók haltak meg, de a király túlélte a csapásokat. Mind a négy feleségétől született gyermeke.",
          "Legidősebb fia, Rod FU 805-ben, hatvanöt évesen örökölt, és csak négy évig uralkodott. Halálos ágyán az idős Hamza helyett a legfiatalabb testvért, Robertet választotta utódjául."
        ]
      },
      {
        "title": "A fekete fagy",
        "date": "FU 809–874",
        "art": "fagy",
        "caption": "A Vihar Birodalom pusztulása",
        "text": [
          "Robert alatt már éledezett a gazdaság. A király békét keresett Dontosszal és Lavosszal, de a déli udvarok még túlságosan jól emlékeztek a háborúra.",
          "Razendén ekkor egy ismeretlen jégvarázsló olyan erőt szabadított a Vihar Birodalomra, amilyet még senki sem látott. A sötét jég az egész vidéket borított be. A Lurtheák királysága egyetlen csapásra megsemmisült.",
          "A pusztulás helyéről egyedül Rózsa szállt el időben. A vidéket azóta is fekete fagyként emlegetik."
        ]
      },
      {
        "title": "Az aranykor",
        "date": "FU 874–989",
        "art": "akademia",
        "caption": "A Kolosszus Akadémia",
        "text": [
          "Oberion elbocsátotta a mestereket, akik csak összeköttetéseiknek köszönhették rangjukat. Újjáépítette a Völgy gazdaságát, száz év békét szerzett Dontossal és Lavosszal, s felépült a világ legnagyobb varázsiskolája, a Kolosszus Akadémia.",
          "Hat gyermekéből hárman a hadseregben, hárman a politikában kaptak szerepet.",
          "Az új törvény szerint Mangus húszévesen átvehette volna a koronát. Inkább apja mellett tanult Holdként. Mire FU 965-ben maga is király lett, már idős ember volt."
        ]
      },
      {
        "title": "A jégharcok",
        "date": "FU 989–1102",
        "art": "jeg",
        "caption": "Valtiel és az északi farkas",
        "text": [
          "II. Oberion idején Arkanória legyőzte a sárkányok birodalmát és a szél templomait. A rejtőző város megmutatta technológiáját a világnak. A király támadást fontolgatott, de útját állta a Helas-tenger.",
          "FU 1044-ben fia, Valtiel követte. Egy északi küldetésen farkas harapta le a lábát. Most ismét északkal kellett szembenéznie. A jég urai számonkérték, miért hagyta őket magukra Limpia, amikor a főnix tüze elérte földjüket.",
          "Valtiel megnyerte a jégharcokat. Az öröklésért vívott küzdelemben mindkét fiát elveszítette."
        ],
        "notes": [
          [
            "Az ikrek párviadala",
            "Először született két fiú egyszerre az uralkodóházban. Párviadalra bízták az öröklés kérdését. Az egyik fiú elesett, a másik a helyszínen végzett magával. Valtiel felesége még világra hozott egy kislányt, majd meghalt."
          ]
        ]
      }
    ]
  },
  {
    "name": "Az utolsó Valkűrök",
    "pages": [
      {
        "title": "Az őrült uralkodók kora",
        "date": "FU 1102–1176",
        "art": "kockak/33-3",
        "caption": "Az aranyhadsereg hazahozza a foglyokat",
        "text": [
          "Samantha kétévesen maradt apa nélkül. Húszéves koráig nagybátyja, Giodon kormányzott. A királynő nőkre cserélte a mestereket és a hadvezéreket. Saját fiait megölte, hogy lánya követhesse. Férje elmenekült.",
          "Aqrabában éhínség tört ki. Samantha csak akkor ígért segítséget, ha a cápakirály térdet hajt. A cápák lerohanták a Völgyet, elvitték az élelmet és rabszolgának a gyerekeket.",
          "Rózsa és az aranyhadsereg kiszabadította a foglyokat. A sziget királya térdre kényszerült."
        ]
      },
      {
        "title": "Az utolsó bál",
        "date": "FU 1176–1214",
        "art": "kockak/34-1",
        "caption": "Rebeka Valkűr",
        "text": [
          "Samantha legidősebb lánya a trónnal együtt egy meghódított szigetet is örökölt. Rebekát a hadjáratoknál jobban érdekelték a délutáni teák. Az udvarban újra egymást érték a bálok.",
          "A királynő a pénzügyeket és a politikai döntéseket férjére, Benjamin Lurtheára bízta. Amikor kinevezte Holdnak, a Vihar Birodalom egykori uralkodóháza ismét közel került a koronához.",
          "Rebeka uralmának egy bálon szakadt vége. A terem hatalmas csillárja leszakadt, és halálra sújtotta a királynőt."
        ]
      },
      {
        "title": "Az Anyák rendje",
        "date": "FU 1214–1284",
        "art": "kockak/35-1",
        "caption": "Meredy felesküdött papnője",
        "text": [
          "Rebeka legidősebb fia, Xaradir fogadta először Arkanória követeit. Figyelmét mégis a múlt kötötte le. A régi feljegyzésekből olyan birodalmat ismert meg, amelyben a déli tartományok is a Valkűröket szolgálták. Ezt akarta visszaszerezni.",
          "A mágia prófétáit a drogoniai Mágus Tanácshoz küldte. A templomokat a Szentséges Anya rendje vonta uralma alá.",
          "Dél önálló maradt. Xaradir fiára egy jóslatot hagyott. Ha a házuk meggyengül, északról a jég, délről a tűz jön el értük."
        ]
      },
      {
        "title": "A mérgezett lakoma",
        "date": "FU 1284–1365",
        "art": "kockak/36-1",
        "caption": "III. Oberion, a tébolyult király",
        "text": [
          "Oberion egyetlen pillantásban is árulást látott. Az Anyák rendjével nyilvános „tisztításokat” rendezett. A Völgy utcáin máglyák égtek. Egy veszekedés után a feleségét is elhurcoltatta.",
          "Rózsa azt hazudta neki, hogy Meredy elfordult tőle. A király megmérgezte a palota élelmét. A lakájok, a mesterek, az udvar és a család ugyanabból az ételből ettek. Oberion maga is meghalt.",
          "Egyetlen pólyás gyermek maradt életben. Rózsa nevelte fel."
        ]
      },
      {
        "title": "Az univerzumkard",
        "date": "FU 1365–1407",
        "art": "kard",
        "caption": "A használhatatlan ereklye a trón fölött",
        "text": [
          "Anadeon álmaiban visszatért a gonosz, s a világban senki sem maradt, aki útját állhatta volna. A fiatal király Rózsával együtt kutatta, miként hozhatnák vissza Meredy lelkét.",
          "Megtalálták a kardot, amellyel a lángoló lovag egykor magába zárta az isteneket. A penge elvesztette az erejét. A trón fölé helyezték, hátha egyszer még segítségükre lesz.",
          "A városban belharcok kezdődtek. Az új mesterek tanácsára Anadeon csökkentette az adókat, ám a lázadók már a Valkűrök távozását követelték."
        ]
      },
      {
        "title": "Három bajnok",
        "date": "FU 1407–1585",
        "art": "kockak/38-2",
        "caption": "A három bajnok visszatérése",
        "text": [
          "Ishara gyermekként koronát örökölt, mégsem engedte, hogy anyja Holdként kormányozzon. Amikor Aqraba fellázadt, elengedte a szigetet. Észak és dél támadásra készült.",
          "A királynő Erdőség népével vonult fel. Rózsa ezúttal két testvérét is visszahozta az égből. Három bajnok láttán elmaradt a háború.",
          "FU 1501-től II. Xaradir fenntartotta a békét. Arkanóriában megjelent Titán, a hódító. Lavos hatalma tetőzött. A limpiai palotában pedig a királyné, Lilliana Lurthea családja már a dinasztiaváltást tervezte."
        ]
      },
      {
        "title": "A Szabadítók",
        "date": "FU 1585–1654",
        "art": "erkely",
        "caption": "Baldir halála után az uralkodók erkélyről szóltak a néphez",
        "text": [
          "Négy testvér közül a legidősebb, Baldir rendbe szedte a hadsereget, gyerekeit pedig kivette a Kolosszusból. A legjobb mesterek a várban tanították őket. Felesége Tiana Lurthea volt, Holdja az asszony apja, Madrus.",
          "A Szabadítók eközben nemeseket gyilkoltak. Pénzüket, gyógyszereiket és rúnáikat a szegények közt osztották szét. Fegyvereiket az alvilággal folytatott adraminkereskedelemből fizették.",
          "Baldir egy beszéd közben halt meg. Egy lázadó robbanótölteteket dobott az emelvényre. Utódai többé nem merészkedtek ilyen közel a tömeghez."
        ]
      },
      {
        "title": "A lévák ébredése",
        "date": "FU 1654–1721",
        "art": "leva",
        "caption": "Rózsa új életet lehel a város őreibe",
        "text": [
          "Armin tizenhét évesen egy polgárháború közepén kapta meg a koronát. Rózsa és az aranyhadsereg leverte a felkelést, de a Szabadítók tovább szervezkedtek.",
          "A bajnok kitárta karját. A város ősi gólemei megmozdultak. Ettől fogva a lévák őrizték a nemesi házakat, és minden bűnt jelentettek a katonáknak.",
          "Északról Vasszakáll hadai törtek az Ezüst Rendre. Mire Limpia odaért, a város romokban hevert. A Mágus Tanács segített elfogni a hadvezért. A károkat északnak kellett megfizetnie."
        ]
      },
      {
        "title": "Az elmaradt frigy",
        "date": "FU 1721–1791",
        "art": "kockak/41-2",
        "caption": "Jirsha és Oriena esküvője",
        "text": [
          "Ariella Heart királynő házasságot ajánlott Jirsha Valkűrnek. Ha a király elfogadja, Lávakő és Limpia először kerül közös uralom alá.",
          "A mesterek csapdát sejtettek. A Lurtheák meghiúsították a házasságot, s Jirsha végül az ő családjukból választott feleséget.",
          "Oriena Lurthea első két gyermeke halva született. Harmadik gyermeke, Horus örökölte a koronát. Ő volt az utolsó király, aki a Valkűr nevet viselte."
        ]
      },
      {
        "title": "A dinasztia utolsó éjjele",
        "date": "FU 1791–1865",
        "art": "mereg",
        "caption": "Annabella Maria Lurthea",
        "text": [
          "Horus felesége boszorkánymester volt. Annabella lassan adagolta a mérget a királynak. Idővel Horus minden kívánságát teljesítette. Kinevezte Holdnak, majd átíratta a törvényt, amely addig minden utódnak a Valkűr nevet biztosította.",
          "Mind a négy lányuk a Lurthea nevet kapta. Egy éjjel Annabella párnát szorított férje arcára. Mire felkelt a nap, lánya már a trónon ült.",
          "Rózsa haraggal érkezett az égből. Végül egyetlen feltétellel hagyta náluk a koronát. Az új háznak is meg kellett tartania az Elyrának tett esküt."
        ]
      }
    ]
  },
  {
    "name": "A Lurtheák háborúi",
    "pages": [
      {
        "title": "Elizabeth beszéde",
        "date": "FU 1865–1913",
        "art": "kockak/43-1",
        "caption": "Elizabeth Lurthea",
        "text": [
          "Az emberek saját soraikból akartak vezért választani. Elizabeth kiállt eléjük, és sorra vette a Valkűrök bűneit. Egyiküket mégis példaképének nevezte. Johannát, aki páncélban szolgálta népét.",
          "A királynő megígérte, hogy leszámol északkal és déllel, Aqrabát pedig minden támadásért megfizetteti. A következő nemzedékek e fogadalom árát fizették meg.",
          "A gyanakvás a saját házát is elérte. Két fia születése után megölette férjét, a békés Fáklyaláng családból származó Armint. Attól félt, egyszer a Lurtheák ellen fordul."
        ]
      },
      {
        "title": "Erdőség lángokban",
        "date": "FU 1913–1987",
        "art": "haboru",
        "caption": "Lavos gyalogsága az egyesült seregek előtt",
        "text": [
          "Foribius, Elizabeth idősebb fia, hónapokig ostromolta Dontost. Amikor az oroszlánkirály térdet hajtott, Lávakő tüze végigsöpört a homokon. A lángok Dontos népét sem kímélték. Milliók haltak meg.",
          "A vörös páncélosok Erdőség felé fordultak. Ott az arany és az ezüst hadsereg együtt állta útjukat. A harc évekig húzódott. Mire elcsendesedett a rengeteg, egész varázslényfajok tűntek el belőle.",
          "Limpia minden tartalékát felemésztette a déli hadjárat. Ekkor kötöttek ki az északi hajók."
        ]
      },
      {
        "title": "Jég a márványtrónon",
        "date": "Foribius háborúja",
        "art": "kockak/45-2",
        "caption": "Richard Iceberg, Frosta jégkirálya",
        "text": [
          "Richard Iceberg egyesítette Frosta törzseit és királyságait. A flotta egyik fele Limpia partjainál, a másik az Ezüst Rend északi vidékén szállt partra.",
          "A kék bőrű, hegyes szarvú király elfoglalta és befagyasztotta a márványtrónt. A szolgák kivételével a palota minden lakóját megölette.",
          "Foribius a bajnokokkal északon harcolt, amikor megkapta a hírt. A megmaradt erők a sagari erdőben gyűltek össze. Már szemben álltak a jég katonáival, amikor az égen megjelentek Lavos sárkánymágusai."
        ]
      },
      {
        "title": "A vérszerződés",
        "date": "A sagari csata",
        "art": "alku",
        "caption": "Foribius Lurthea és Richard Iceberg kézfogása",
        "text": [
          "Három hadsereg küzdött ugyanazon a mezőn. A támadásra készülő cápakirály visszafordult. A sárkányok tüzét egyedül Frosta mágiája tudta lehűteni.",
          "Foribius a csata közepén Richard elé lovagolt. Felajánlotta, hogy elveszi a jégkirály egyik lányát, s törvénybe foglalja, hogy Limpia trónörököseinek ezentúl mindig Frostából kell házasodniuk.",
          "Richard kezet nyújtott. Az egyesült seregek visszaszorították Lavost. A két király aznap a jövendő trónörökösök házasságáról is döntött."
        ]
      },
      {
        "title": "Az eskü ára",
        "date": "FU 1987–2045",
        "art": "kockak/47-1",
        "caption": "Foribius, Torus apja",
        "text": [
          "Foribius levélben békét kötött Lavosszal. A Mágus Tanács nem segített az újjáépítésben. A romokért egész Valestera a Lurtheákat okolta.",
          "A király már idős volt, amikor feleségül vette Lívia Iceberget. Három fiuk született, mindhárman emberi vonásokkal.",
          "Torus sosem értette, miért kapott házasságot büntetés helyett apja trónjának bitorlója. Mégis megtartotta az esküt. Az északi király egy emberi házat választott számára. Julia Volumber lett a felesége."
        ],
        "notes": [
          [
            "A kiskirályok ideje",
            "Torus alatt éhezés és pénztelenség sújtotta a birodalmat. A helyi hatalmasságok fegyverrel követelték a trónt, így a király többé nem készülhetett fel Lavos ellen. Aqraba halemberei kivárták, amíg Limpia tovább gyengül."
          ]
        ]
      },
      {
        "title": "Volis Lurthea",
        "date": "FU 2045–2125",
        "art": "kockak/48-2",
        "caption": "Volis Rózsa segítségét kéri",
        "text": [
          "Volis leverte a kiskirályok lázadásait, és békét hozott Erdőségbe. Északot kötötte a paktum, de a király újabb háborúra számított a cápákkal és a főnixekkel.",
          "Különös kéréssel fordult Rózsához. Ugyanazt az erőt kérte tőle, amelyet Elyra adott egykor a szerelmének. A bajnok vonakodott, végül mégis teljesítette a kérését.",
          "Margaret Volumber Lurthea három fiút szült neki. Volis Ivant, Senecát és Magnust kíméletlenül készítette fel a közelgő háborúkra."
        ],
        "notes": [
          [
            "Volis kortársai",
            "Arkanóriában FU 2100-ban Titán átadta a hatalmat fiának, Lord Zorknak. Lavosban Lorena nagyanyja, Alisandra Heart uralkodott FU 2142-ig. A Kagyló-kikötőben ekkoriban született Piri, a későbbi maffiavezér.",
            "Az Ezüst Rend főházát Urahel Tiatrion vezette. Utána Dinklon, majd Prixy Florento következett."
          ]
        ]
      },
      {
        "title": "Seneca Lurthea",
        "date": "FU 2125–2187",
        "art": "kockak/49-1",
        "caption": "A tizenkilenc évesen megkoronázott király",
        "text": [
          "Volis halála után megoszlott a hatalom a fivérek között. A tízéves Magnus a Büszkeségek Völgyének trónjára ült. Ivan Holdként állt a tizenkilenc éves Seneca mellett.",
          "Senecát apja gyermekkorától bántalmazta. A király a palotában elszenvedett erőszak emlékét és félelmetes mágikus erőt vitt magával a trónra.",
          "Évtizedeken át készült Lavos teljes megsemmisítésére. Julia Heart királynő minden tárgyalási kísérletét elutasította. Frosta szövetséget ajánlott, s vele egy jégmágust, aki még ismerte Ozyak korának rúnáit."
        ]
      },
      {
        "title": "Lavos végzete",
        "date": "FU 2155",
        "art": "lavos",
        "caption": "Az örök fagy eléri Lávakövet",
        "text": [
          "Dontos nem figyelmeztette egykori szövetségesét. Jég és villám sújtott Lávakőre. Amikor a város összeomlott, a jégmágus a földre tapasztotta a tenyerét, és felszabadította az utolsó rúna erejét.",
          "A fagy őt magát is megölte. A szigeten milliók rekedtek a jégben, köztük a támadó sereg visszavonulni képtelen katonái, Seneca fivére, Ivan és elsőszülött fia, Otto.",
          "A Főnix-hegység alatt mégis maradt élet. Lorena és Karty Heart hercegnők elérték az első királynők menedékét."
        ]
      },
      {
        "title": "Aqraba bukása",
        "date": "FU 2187",
        "art": "szigony",
        "caption": "Seneca és Walter Forjd utolsó párviadala",
        "text": [
          "Miután megmérgezték feleségét és lányát, Walter Forjd Limpiát gyanúsította. A hajdan jószívű cápakirály hatalmas sereget toborzott. Seneca óriási fehér farkason, az aranyhadsereg és a bajnokok élén támadt Aqraba saját vizein.",
          "Órákig küzdöttek a romok között. Seneca az istenek aranyából kovácsolt rúnás szigonnyal döfte át Walter szívét. A cápakirály utolsó erejével Seneca oldalába mart.",
          "Vörös és kék vér folyt össze a kövön. A két király egymásra rogyva halt meg."
        ],
        "notes": [
          [
            "A két trón örökösei",
            "Aqrabában Walter második házasságából született, még csecsemő lánya helyett az édesanyja kormányzott. A nyolcvanegy évesen meghalt Seneca és Vivien Volumber Lurthea két fia közül már csak a fiatalabb élt. Utherre szállt Limpia koronája."
          ]
        ],
        "portraits": {
          "0": {
            "seneca": "Seneca",
            "walter": "Walter",
            "uriel": "Uriel",
            "uther": "Uther"
          }
        }
      },
      {
        "title": "Esküvő a hóban",
        "date": "FU 2187–2190",
        "art": "kockak/52-1",
        "caption": "Ginerva Volumber tizennyolc évesen",
        "text": [
          "Uther Lurthea FU 2168 második nyarán született. Tizenkilenc évesen koronázták meg. Egy évvel később udvara nagyuraival a Volumberekhez lovagolt, hogy eleget tegyen Foribius esküjének.",
          "Paulina és Ginerva közül a tizennyolc éves Ginervát választotta. Először a havas rengetegben, majd az Isteni Birodalomban is megtartották az esküvőt.",
          "FU 2190 második nyarán megszületett Thomas. Apja huszonkét, anyja húszéves volt."
        ]
      },
      {
        "title": "Uther adóssága",
        "date": "FU 2190–2205",
        "art": "kockak/53-1",
        "caption": "Uther Lurthea, Limpia királya",
        "text": [
          "Uther legyőzte Dontost, de a déli harcok és Aqraba háborúja után kiürült a kincstár. A király Shinra aranyban gazdag sivatagi szövetségétől vett fel kölcsönt.",
          "FU 2195-ben megszülettek az ikrek, Danzoo és Liona. Az északi család már nem jött el az ünnepségre. Tíz évvel később, Martin születésekor a házaspár kapcsolata is megromlott.",
          "A kölcsön az udvar jólétét fedezte. A Völgy lakóitól és a kereskedőktől egyre több adót követeltek. Az árak emelkedtek. Az utcákra visszatért az éhség."
        ]
      },
      {
        "title": "A második nyár",
        "date": "FU 2210",
        "art": "kockak/54-1",
        "caption": "Thomas Lurthea, a trónörökös",
        "text": [
          "Thomas betöltötte a huszadik évét. Uther Holdnak szánta, ahogy egykor Oberion maga mellé vette a fiát. Előbb azonban Thomasnak be kellett fejeznie tanulmányait a Kolosszus Akadémián. Negyedévente küldetésre indult.",
          "Az udvar már a király jobb kezét látta benne. A második nyáron bekövetkezett tragédia egyetlen nap alatt új értelmet adott Danzoo Valkűr évszázados örökösödési törvényének.",
          "Itt kezdődik Az Ezüst Tőr története."
        ],
        "notes": [
          [
            "Az udvar névsora",
            "Uther király 42, Ginerva királyné 40 éves. Thomas 20, az ikrek, Danzoo és Liona 15, Martin 5 éves.",
            "A király nagybátyja, Mangus Lurthea 95 éves. Lányai közül Heralda 18, Olivia 15, Mimi 10 éves."
          ],
          [
            "A világ urai",
            "Aqraba élén az 56 éves Uriel Forjd áll, aki egyévesen örökölte a trónt. Az Ezüst Rend főházasszonya Prixy, 32 éves. Soras ura Rohan Fosterlick, 54 éves. A Büszkeségek Völgyét a 40 éves Lilly vezeti.",
            "Dontos királya Anhurt Woltenger, 64 éves. Erdőség élén a 41 éves Varmir, Alkony Föld élén az 55 éves Fiona áll. Lavos barlangvilágát a 60 éves Lorena Heart vezeti."
          ]
        ],
        "portraits": {
          "0": {
            "uther": "Uther",
            "ginerva": "Ginerva",
            "thomas": "Thomas",
            "danzoo": "Danzoo",
            "liona": "Liona",
            "martin": "Martin",
            "mangus": "Mangus",
            "heralda": "Heralda",
            "olivia": "Olivia",
            "mimi": "Mimi"
          },
          "1": {
            "uriel": "Uriel",
            "prixy": "Prixy",
            "rohan": "Rohan",
            "lilly": "Lilly",
            "anhurt": "Anhurt",
            "varmir": "Varmir"
          }
        }
      }
    ]
  },
  {
    "name": "Forthura földjei és vizei",
    "pages": [
      {
        "title": "Frosta",
        "date": "Az északi zord vidék",
        "art": "frosta",
        "caption": "Fenyvesek és jégmezők az északi parton",
        "text": [
          "Frosta nagyobb Valesteránál, de kisebb Razendénél. A fenyvesek között vezető utak északon élettelen jégmezőkbe vesznek.",
          "Richard Iceberg egykor közös zászló alá hívta a kontinens seregeit. Mára északon ismét törzsek osztoznak a dinasztia örökségén. A déli, lakhatóbb földeken több királyság alakult ki.",
          "A déli népek történeteiben az Icebergek hol dicsőséges királyokként, hol kegyetlen elnyomókként térnek vissza."
        ]
      },
      {
        "title": "Valestera",
        "date": "A hatalom tengelye",
        "art": "hajnal",
        "caption": "Limpia fellegvára a Völgy fölött",
        "text": [
          "Valestera északi felén a fellegek között lebeg Limpia fellegvára. Tőle keletre kezdődik az Ezüst Rend földje.",
          "Aki a Völgyből délnek indul, annak át kell kelnie Erdőség vad rengetegén. Az erdők északkeleti határánál emelkednek Soras hegyei.",
          "A fákon túl Dontos száraz vidéke következik. A kontinens legdélebbi csücskén fekszik Alkony Föld, amelynek kikötőjét Rhineris uralkodása alatt elborította a köd."
        ]
      },
      {
        "title": "Razende",
        "date": "Az ellentétek kontinense",
        "art": "kockak/57-2",
        "caption": "Oázis, a futóhomok fölött lebegő főváros",
        "text": [
          "Forthura legnagyobb szárazföldjének nyugati fenyveseit Szarvkő uralja. Déli peremén még ott állnak a fekete fagyba zárt Vihar Birodalom romjai.",
          "Kelet felé a shinrai sivatagon át lehet eljutni Drogonia vulkánjaihoz, a sárkányok fészkeihez és Prikoz tűztemplomaihoz.",
          "Arkanória fejlett városa mellett rabszolganegyedek húzódnak. Északra Atlantika gombafertőzött vidékein mutánsok élnek. Délen Armiz lakói őrzik a Légtemplomot."
        ],
        "notes": [
          [
            "Shinra tizenhárom tagja",
            "A Kígyó Birodalom, Piranka, Orokha, Zoru, Girma, Kanka, Irka, Unukhay, Sisas, Fráya, Ryado, Harápia és a menedéket nyújtó Anthalou alkotják a sivatagi szövetséget."
          ]
        ]
      },
      {
        "title": "Lavos és Islandos",
        "date": "A szigetvilágok",
        "art": "islandos",
        "caption": "A Nap és a Hold szigete",
        "text": [
          "Valesterától délre sodródik a Brothos-óceánon Lavos, a főnixkirálynők egykori szigetkontinense. Aki ma hajóról pillantja meg, csupán jégbe zárt sziklát lát.",
          "Razende és Frosta között húzódik Islandos szigetlánca. Nyugaton Aqraba esik legközelebb Valesterához. Középen a Nap és a Hold szigete fekszik. A Hold szigetén örök az éjszaka. Aki belép, elvész a sötétben.",
          "Keleten, Atlantika fölött a Csont Sziget nyit kaput a Holt Szigetekre."
        ],
        "notes": [
          [
            "A Robbantott Szigetek",
            "Razende közelében apró szigetcsoportok sorakoznak. Közéjük tartozik Gyémánt, Tintacsáp, Narancs, Sellő, Róka, Kagyló, Fiki és Fű. A lánc egészen Frosta északi földjeiig nyúlik."
          ]
        ]
      },
      {
        "title": "Tengerek és óceánok",
        "date": "Forthura vízi útjai",
        "art": "kockak/59-1",
        "caption": "Hajók a jégmezők határán",
        "text": [
          "A Helas-tenger Valestera nyugati partját köti össze Arkanória keleti partjával. A legnagyobb víztömeg a Monstros-tenger. Nyugaton Frosta jeges partjait mossa, keleten Islandos fagyos és trópusi szigetei közé fut.",
          "A Brothos-óceán Valestera, a Szabad-óceán Razende déli partjait határolja.",
          "Razende és Islandos között terül el a Kalóz-tenger. Innen nyílik a Sharasy-öböl, amely mélyen benyúlik a shinrai sivatagba."
        ],
        "feature": "map"
      },
      {
        "title": "A fővárosok",
        "date": "Forthura városatlasza",
        "art": "kockak/60-1",
        "caption": "Égtorony, Soras fővárosa",
        "text": [
          "A fellegvárak és kikötők között különleges helyet foglal el Jégszarv. Az Iceberg család otthona, bár Frostának ma nincs közös fővárosa. Erdőségnek sincs hivatalos székhelye. A Koronaságot Limpia tartja megszállva."
        ],
        "notes": [
          [
            "A Völgy utcái",
            "Füstfensík, Aranyperem, Morzsa, Nyelőkert, Kavárok, Orrlejtő, Harmatság és Sziklatér tartozik a Völgyhöz.",
            "A feljegyzések Vasvíz, Fénykő, Láb, Törp, Valkűr, Bajnos, Tündér, Kis, Sárospatak, Kert, Meredy, Lurthea, Koszorú és Szárny utcáját, valamint Seneca útját említik."
          ]
        ],
        "feature": "cities"
      }
    ]
  },
  {
    "name": "Lavos mélyén",
    "pages": [
      {
        "title": "Négy óra",
        "date": "FU 2155",
        "art": "kockak/61-3",
        "caption": "Menekülés a Főnix-hegység alá",
        "text": [
          "Lisa Heart már az első telepesekkel menedéket építtetett a Főnix-hegység alatt. A vulkánkitörésektől éppúgy tartott, mint Limpia ostromától. A palota aljából titkos járat vezetett a barlangokig.",
          "A támadás első három órájában a nemesek, a legnagyobb iparosok és a mágusok már odalent vártak. Aztán Lorena jelent meg a bejáratban nővérével, Kartyval és nagynénjével, Amandával. A dajkákat és a katonát utolérte a fagy.",
          "Négy óra alatt vége lett a felszíni világnak."
        ]
      },
      {
        "title": "A menedék négy szintje",
        "date": "A Főnix-hegység metszete",
        "art": "barlang",
        "caption": "Út a jégpáncéltól a Tűzszívig",
        "text": [
          "A menedék a fagyott gerinc alatt, fekete vulkáni kőzetben rejtőzik. Aki a palotától indul, előbb jégben, majd sötét sziklában halad, míg végre megérzi a mélyből áradó meleget."
        ],
        "notes": [
          [
            "A Fagyos Páncél",
            "Jégcsapok és megfagyott vízesések keresztezik a keskeny, kanyargós jégalagutakat. A járat meredeken lejt, a jégen könnyű megcsúszni."
          ],
          [
            "A Sötétség Labirintusa",
            "A sziklás átmenet után a csapdaútvesztő következik. Festett koponyák jelzik a veszélyes zsákutcákat, apró nyilak a helyes utat. Középen a Néma Őrök csarnokát kőbe faragott ősök vigyázzák."
          ],
          [
            "A Főnix Birodalma",
            "A Tűz Fészkének hátsó falából faragták ki a Főnix Trónt. Körülötte hőforrások gőzölögnek. A falak vájataiban lámpások, függőágyak és vésetek jelzik a lakófülkéket. A trón mögül rejtett lépcső indul lefelé."
          ],
          [
            "A Láva Szíve",
            "Kőhidak és pallók vezetnek a lávafolyam fölé emelt, üveges fekete kőből épült királynői terembe. Közepén izzik a Tűzszív. A túlparton a Sötét Vájogokból fémet és drágakövet bányásznak. Az omlásveszélyes Elfeledett Tárna lezárt bejáratát áthúzott kereszt jelöli."
          ]
        ],
        "feature": "cave"
      },
      {
        "title": "A Tűz Fészke",
        "date": "FU 2210",
        "art": "tuzfeszek",
        "caption": "A Főnix Trón és a lakóvájatok",
        "text": [
          "Lavos befagyása óta ötvenöt év telt el. A hatvanéves Lorena Heart vezeti a barlangvilágot. A régi házak megőrizték rangjukat, de ma már a lakófülke mélységéből is megmondható, ki milyen előkelő. A lávához legközelebb a legnagyobb urak élnek.",
          "A felső vájatokban egész családok osztoznak a szűk helyen. Az élelem és a tiszta víz jegyre jár.",
          "A mindennapi túlélést biztosító iparosok és mágusok közül sokan megkérdőjelezik a régi rendet. A mélyben lázadás tört ki."
        ]
      },
      {
        "title": "Élet a láva fényénél",
        "date": "A barlangvilág erőforrásai",
        "art": "gomba",
        "caption": "Gombaszüret egy föld alatti forrásnál",
        "text": [
          "A falakban áramló láva vörös derengést ad. Melegében fénylő növények és gombák nőnek. Némelyik gomba magába szívja a vulkán mérgező gázait. Csak azokat szabad megenni, amelyekben nincs ilyen mágia.",
          "A lakók gyökereket és sásnyagombát gyűjtenek. A sásnyagomba a gurkók ellen is fegyver. Varázslat gondoskodik róla, hogy a források sose apadjanak el. A hulladékot a vulkánba dobják."
        ],
        "notes": [
          [
            "Mi táplálja a Tűzszívet?",
            "A királynő termében izzó kőzet hőt és fényt ad a járatoknak. A természet alkotta, vagy a Heartok mágiája tartja életben? Mi történne, ha halványulni kezdene?"
          ]
        ]
      },
      {
        "title": "A vasfalók",
        "date": "A Sötét Vájogok",
        "art": "kockak/65-2",
        "caption": "Mauronik a bányajáratban",
        "text": [
          "Lavos építői a fekete vas mesterei voltak. A mélyben különös segítőt találtak. A mauronikokat háziasították, hogy új járatokat vájjanak a sziklába.",
          "Aztán a mauronikok megvadultak. Vassal táplálkoznak, így ugyanazok a lények, amelyek új otthont vájtak az embereknek, most a járatok tartószerkezeteit gyengítik.",
          "A bányászoknak a túlparton egyszerre kell ügyelniük az omladozó tárnákra és a vasfalókra."
        ]
      },
      {
        "title": "A Felszíni Átok",
        "date": "Ötvenöt év napfény nélkül",
        "art": "kockak/66-1",
        "caption": "Karty Heart, Lorena nővére",
        "text": [
          "A Felszíni Átok hívei szerint a fenti világ tisztátalan. A jég az istenek büntetése. A barlanglakók évtizedekig meg sem kísérelték a visszatérést.",
          "Lorena nemzedéke még emlékszik a napra. Vajon milyen lehet annak, aki a láva vörös fényében született? Pótolhatja-e a Tűzszív a napfényt? Mitől félne jobban egy ilyen fiatal, a mélységtől vagy a kijutástól?"
        ],
        "notes": [
          [
            "Vezet út a tengerhez?",
            "Lavos ma is a Brothos-óceánon sodródik. Elérik-e a járatok a tengert? Ha létezik kijárat a jég alatt, lehetne-e ott halászni vagy észrevétlenül hajóra szállni?"
          ]
        ]
      },
      {
        "title": "Nemesek a mélyben",
        "date": "Lavos régi házai",
        "art": "kockak/67-2",
        "caption": "Solon Blaze, Parázsföld örököse",
        "text": [
          "Lysander Firegate, Tűzkapu egykori ura a támadáskor magára hagyta népét. Hetvenévesen még mindig gazdag és befolyásos. Ma inkább a lakomák érdeklik.",
          "Az ötvenhét éves Solon Blaze Parázsföld örököse. Pikkelyei sárkánymágiáról árulkodnak. Kimért modora mögött haragot hordoz.",
          "A tizenhét éves Dorothy Nag már a mélységben örökölte apja vagyonát. A visszahúzódó főnemesi lány távol tartja magát a hatalmi játszmáktól."
        ],
        "feature": "nobles"
      }
    ]
  },
  {
    "name": "A Volumber család",
    "pages": [
      {
        "title": "Frosta örökösei",
        "date": "FU 2188–2210",
        "art": "kockak/68-1",
        "caption": "Ginerva apja, a Volumber család feje",
        "text": [
          "Amikor Ginerva elhagyta az északi erdőt, a testvérek útjai szétváltak. Huszonkét évvel később Radaous a család idősebb nemzedékét képviseli. Paulina már az Iceberg nevet viseli, Sirsi a Havaseső nevet.",
          "Ginerva, Paulina, Sirsi és Rhineris közel egykorúak. A legfiatalabbak, Dregon és Rikard még gyerekek voltak, amikor nővérük Limpia királynéja lett."
        ],
        "feature": "family"
      }
    ]
  }
];
