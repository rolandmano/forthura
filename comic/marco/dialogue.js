const marcoAlt = [
  "Marco ezüstmaszkban, két kék fénypenge között. Mögötte óriási mauronik emelkedik a sziklák fölé.",
  "Marco a repedt tükör előtt gyakorol. A levegőben két kristálykard ölt alakot.",
  "Sierra beront a terembe. Marco az utolsó pillanatban elkapja a felé száguldó kardot.",
  "Kék szikrákra hull a kard. Sierra törölgeti a szemüvegét, Marco a kesztyűjét húzza le.",
  "Marco meghallja a száműzött orrgyilkos nevét. Felidézi a távozását.",
  "Marco bányászokat kerülget. Kék fény gyúl a tenyerében, a két őr félreáll.",
  "Jaffar Lorena előtt vár. Marco meghajol, a királynő smaragdgyűrűt forgat.",
  "Jaffar közel hajol az ezüstmaszkhoz. A fémben lila szempár tükröződik.",
  "Lorena rendreutasítja a két mágust. Tekintete a szarufákra siklik.",
  "Vakond a gerendákról hangtalanul ér földet. Szeme pupilla nélkül világít.",
  "A királynő és az orrgyilkos egymás szemébe néz.",
  "Vakond elmosolyodik, majd a Sötét Vájogok felé indul.",
  "Bányászok pihennek a bejáratnál. Egy öreg Kaldarról és három gyerekéről beszél.",
  "Egy sebesült vájár a vállát fogja. A maszk láttán elhallgat, Jaffar félrehúzza köpenyét.",
  "Kék szilánkok és lila rúnák világítják meg az elrágott tartókat. Vakond fény nélkül halad.",
  "A bazalt felsérti Marco köpenyét. A falból járatok nyílnak felfelé. Lila szitakötők röppennek elő.",
  "Jaffar a fénylényt nézi. Marco elképzeli a jégbe fagyott menedéket.",
  "Vakond letapogatja a sziklát, majd átvezeti társait a hasadékon.",
  "Opálosan derengő gombák között vörös szempárok gyulladnak ki. Megindul a falka.",
  "Kék kardok lebegnek Marco fölött. A lándzsa pengévé változik, és szikrát hány a bazalton.",
  "Jaffar rúnái árnyékfarkasokká alakulnak. A mágus homlokán kidagadnak az erek.",
  "Vakond két vörös tőrrel a lények közé ugrik. Mozdulatai egyre szaggatottabbak.",
  "A mauronikok elözönlik a termet. Egy karom végigszánt Marco felkarján, Vakond kiált.",
  "Egy óriási bestia oldalba kapja Marcót. A következő csapás kioltja a tenyerében gyűlő fényt.",
  "Négy lidérc lefogja az óriást. A szétrobbanó kőszörny fekete vére beborítja Marco köpenyét.",
  "Jaffar két tenyerét a földre szorítja. A lidércek örvénye elnyeli a hordát.",
  "Vakond Marco mellé térdel. Szivárványszínű fény fonja be a sebet.",
  "Marco ép tenyerén újra fény gyullad. Jaffar leporolja magát, majd zavartan elfordul.",
  "Jaffar a kalapját keresi. Vakond a mennyezet felé fordul.",
  "Jaffar visszateszi a kalapját. Vakond a hasadékba kapaszkodik. A három alak eltűnik a magasban."
];

const marcoLettering = [
  [ // Borító

  ],
  [ // 1
    ["box dark",3,24,39,"Lávakő, 2210. A harmadik nyár."],
    ["box dark",46,25,51,"Aki látta az arcomat, a sírba vitte a titkomat."],
    ["box dark",3,54,57,"Először mindig mágia nélkül gyakorlok. Tudnom kell, mire elég a testem."],
    ["box dark",3,77,35,"Aztán a levegőbe markolok."],
    ["box dark",46,89,51,"Két penge. Hüvely egyikhez sem kell."]
  ],
  [ // 2
    ["fx white",3,4,35,"CSIKORR!"],
    ["box dark",3,21,50,"A pengém hamarabb fordult az ajtó felé, mint én."],
    ["fx white",3,54,25,"SSS!"],
    ["box dark",3,84,39,"Egy ujjnyira állt meg a torkától."],
    ["tl",45,90,52,"Tényleg meg kellene tanulnod kopogni."]
  ],
  [ // 3
    ["",3,20,48,"Mi ilyen sürgős, Sierra?"],
    ["tr",3,51,41,"Ne haragudj… Majdnem elvesztettem a fejem."],
    ["",47,54,50,"A királynő a Főnix Terembe hívat titeket. Küldetésre mentek."],
    ["tl",3,86,65,"Minket? Ha megint Jaffarral kell mennem, inkább küldjön a mauronikok közé!"]
  ],
  [ // 4
    ["tr",3,20,56,"Az egész csapatot hívatta. Szóval… Vakond is jön."],
    ["",3,54,37,"Vakond? Ez lehetetlen."],
    ["",48,55,49,"Ezt úgy mondod, mintha nem tudnám."],
    ["box dark",3,82,48,"Láttam, amikor Lorena száműzte. Megtagadott egy parancsot."],
    ["box dark",48,91,49,"Hogy mit kért tőle a királynő, azt sosem mondta el."]
  ],
  [ // 5
    ["box dark",3,21,53,"A kanyarban majdnem elsodortam néhány bányászt."],
    ["box dark",53,36,44,"Már a folyosón megcsapott az émelyítő szag."],
    ["box dark",46,54,51,"Menta és árnymágia. Jaffar."],
    ["box dark",3,88,51,"Az őrök félreálltak. Megigazítottam a köpenyem."]
  ],
  [ // 6
    ["box dark",3,21,55,"Még csak meg sem fordult. A mosolyából tudtam, hogy meghallott."],
    ["tr",3,51,46,"Királynőm! Amint hívtál, indultam."],
    ["",51,54,46,"Gyors vagy. Jaffar mégis előbb megérezte a hívásomat."],
    ["",3,88,59,"Biztos nem volt jobb dolga. Én edzettem."]
  ],
  [ // 7
    ["tl",38,23,59,"Edzésnek nevezed azt a csapkodást? A halál elől nem tudsz elfutni."],
    ["tr",3,49,51,"Te sem vagy halhatatlan. Aki az élettel játszik, megfizeti az árát."],
    ["tr",56,54,41,"És te? Mibe került az átok, ami a bőrödhöz forrasztotta a fémet?"],
    ["box dark",21,69,58,"Egyedül ő nézhetett volna az arcomba ép ésszel."]
  ],
  [ // 8
    ["tr",3,21,51,"Elég legyen! Mindkettőtökre szükségem van."],
    ["",30,54,40,"Igen, királynőm."],
    ["",3,85,53,"Félreteszitek a viszályt, vagy magam láncollak össze titeket egy cellában."],
    ["box dark",60,92,37,"Akkor vettem észre, hová néz."]
  ],
  [ // 9
    ["box dark",3,23,41,"A levegő megmozdult fölöttem."],
    ["box dark",3,55,46,"A talpát már nem hallottam a kövön."],
    ["",3,84,37,"Vakond. Megtisztelő, hogy méltóztattál lemászni közénk."],
    ["",42,89,55,"Királynőm. Miért rángattál elő a sötétből?"]
  ],
  [ // 10
    ["tr",44,21,53,"Szükségem van rád. Ezúttal nem fogadok el kifogást."],
    ["tr",3,53,41,"Az utolsó kérésed…"],
    ["tr",3,81,48,"Ez egy új parancs. A túlélésünkről van szó."],
    ["",54,90,43,"Rendben. Mit kívánsz tőlem?"]
  ],
  [ // 11
    ["",3,20,42,"Nélküled ez a csapat elvész a sötétben."],
    ["tl",48,23,49,"Mióta érdekelnek az én fajtám titkai, Lorena?"],
    ["tr",3,52,44,"Elfajzott mauronikok jelentek meg a Sötét Vájogokban."],
    ["",50,54,47,"Egyedül te jártad be azt a poklot. Te vezeted Marcót és Jaffart."],
    ["box dark",3,87,55,"A mauronikok közé. Jaffarral. Ezt jól megkaptam."]
  ],
  [ // 12
    ["box dark",3,22,53,"A Tűzszív dobogását fémcsikorgás váltotta fel."],
    ["tr",3,53,42,"Már a harmadik szinten is áttörtek."],
    ["",47,55,50,"Kaldar nem jött föl a reggeli műszakból."],
    ["",3,89,70,"Hárman várják otthon. Ki mondja meg a gyerekeinek, hogy elevenen falták fel az apjukat?"]
  ],
  [ // 13
    ["tr",3,21,55,"A dúcok úgy recsegnek, mint a száraz gally. Már nem elég nekik a vasérc."],
    ["",3,51,46,"Megérezték a vérszagot. A királynő meg csak most méltóztat…"],
    ["box dark",52,57,45,"Rám nézett. A mondat végét már nem hallottam."],
    ["tr",3,86,66,"Ha kevesebbet siránkoznátok, és többet forgatnátok a csákányt, talán kevesebb dög jönne föl."]
  ],
  [ // 14
    ["",3,22,42,"Mit ér a tiszta acél, ha nem látod, hová szúrj?"],
    ["box dark",49,23,48,"A fényemben előtűnt, ami a vastartókból megmaradt."],
    ["box dark",42,54,55,"Jaffar rúnái is felizzottak. Vakond nem gyújtott fényt."],
    ["tr",3,86,65,"Szorosan mögöttem! Már érzik a mágiátokat. A vas után ez lesz a kedvenc csemegéjük."]
  ],
  [ // 15
    ["fx white",3,22,34,"RECCS!"],
    ["tl",3,53,45,"Nézzétek a járatokat! Mind felfelé törnek."],
    ["",50,54,47,"A vadak eddig a Labirintusban maradtak. Mostanra a mieinket is megfertőzték."],
    ["tr",3,86,63,"Kit vádolsz, Marco? Engem? A királynőt? Vagy a hegyet, amiért nem tartja be a szabályaidat?"]
  ],
  [ // 16
    ["",3,21,35,"Nem vádoltam senkit."],
    ["tr",41,20,56,"Talán a mágiánk vonzza őket. Vagy odafent megmozdult valami, és csak menekülnek."],
    ["",3,53,61,"Ha áttörik a gerincet, bejut a fagy. Másodpercek alatt jégszobor lesz mindenkiből."],
    ["",3,84,34,"Milyen tragikus kép."],
    ["tl",38,88,59,"Neked ez játszótér. Nekem az utolsó hely, ahol még élhetek."]
  ],
  [ // 17
    ["tr",3,20,43,"Érzem a lüktetésüket."],
    ["",49,20,48,"Ha itt végeztünk, felmegyünk a középső rétegbe is."],
    ["",28,57,65,"Ha ástak egy utat a fagynak, a Tűzszív sem ment meg."],
    ["box dark",53,92,44,"Oldalazva fértünk át."]
  ],
  [ // 18
    ["box dark",3,3,43,"Idáig már csak a gombák fénye ért el."],
    ["fx white",3,39,33,"KRRR…"],
    ["box dark",3,51,51,"Először tizenkét pár szemet számoltam."],
    ["box dark",3,88,52,"Aztán megindult az egész fal."]
  ],
  [ // 19
    ["tr",3,21,42,"Tartsátok a vonalat!"],
    ["box dark",3,53,64,"A sorkatonák mágusai acélba töltik az erejüket. Nekem a testem tartja meg."],
    ["box dark",3,86,34,"Lándzsa. Kard. Újabb penge."],
    ["box dark",39,87,58,"Minden váltás szorított a mellkasomon. Ha elfáradok, a pengék a csontjaimat törik szét."]
  ],
  [ // 20
    ["box dark",3,21,47,"Jaffar úgy mozgatta az ujjait, mintha vezényelne."],
    ["box dark",3,54,59,"Ahol a farkasai a kőhöz értek, a bazalt lila lánggal hamuvá porladt."],
    ["box dark",3,86,36,"Megfeszült az állkapcsa."],
    ["box dark",46,92,51,"Minden rúnával fogyott az ereje."]
  ],
  [ // 21
    ["box dark",3,21,50,"Vakond egy pillanattal előbb még a vállam mellett állt."],
    ["box dark",3,54,50,"Aztán egyszerre három helyen villant a tőre."],
    ["box dark",3,85,45,"Minden ugrással átszakította a teret."],
    ["box dark",51,90,46,"Most először hallottam levegőért kapkodni."]
  ],
  [ // 22
    ["box dark",3,21,50,"A pengéim csak az első sorig jutottak. A többiek átgázoltak rajtuk."],
    ["tl",55,23,42,"Jaffar! Tartsd őket távol!"],
    ["box dark",3,53,59,"A felkaromon forróság futott végig. Vér szivárgott az ezüstlemezek alá."],
    ["tr",3,87,57,"Mozogjunk! Itt fognak eltemetni minket!"]
  ],
  [ // 23
    ["box dark",3,22,51,"A mellkasa akkora volt, mint egy vasajtó."],
    ["box dark",3,54,46,"Pontosan tudtam, merre kellene kitérnem."],
    ["box dark",52,55,45,"A lábam már nem engedelmeskedett."],
    ["box dark",3,69,37,"Még egy pengét…"],
    ["fx white",66,88,31,"CSATT!"]
  ],
  [ // 24
    ["box dark",3,21,49,"Négy lidérc. Mindegyik másik végtagot fogott."],
    ["box dark",3,53,52,"Jaffar egyetlen rántással darabokra tépte az óriást."],
    ["tr",43,84,54,"Azt hiszem… tartozol nekem egy köszönettel."],
    ["box dark",3,91,38,"A pajzsa még kitartott. Az ujjai már remegtek."]
  ],
  [ // 25
    ["box dark",3,22,46,"A tenyeremben minden szikra úgy égett, mint a parázs."],
    ["tl",53,23,44,"Most figyelj, idéző!"],
    ["box dark",3,54,48,"Az utolsó töltéseit a padlóba küldte."],
    ["fx white",3,71,30,"RECCS!"],
    ["box dark",46,89,51,"Aztán már csak a zihálását hallottam."]
  ],
  [ // 26
    ["tl",3,22,51,"Nem tudtam, hogy… gyógyítani is tudsz."],
    ["box dark",3,52,62,"Előbb jéghideg volt. Aztán mintha ezer tűvel varrtak volna össze belülről."],
    ["",3,81,38,"Lavos régi gyógyítómestereitől származom."],
    ["",44,90,53,"Ez mélyebben van a véremben, mint a térmágia."]
  ],
  [ // 27
    ["tl",3,21,52,"Még heg sincs. És a töltéseim is visszatérnek!"],
    ["tr",3,51,54,"A nagy harcos és a száműzött angyal. Máris könnybe lábad a szemem."],
    ["",59,56,38,"Vagy csak a mauronikok bűze."],
    ["tl",3,87,57,"Köszönöm, Jaffar. Hogy segítettél."]
  ],
  [ // 28
    ["box dark",3,20,47,"Erre nem volt kész válasza. Inkább a kalapját kereste."],
    ["tr",3,54,48,"Menjünk! Fel kell jutnunk a Sötétség Labirintusába."],
    ["tr",56,54,41,"Biztos, hogy tiszta a terep?"],
    ["",3,87,42,"A bánya tiszta. Itt már nincs lüktetés."],
    ["",49,90,48,"De ilyen mélyről a fenti rétegeket még én sem látom."]
  ],
  [ // 29
    ["tr",3,18,55,"Tehát vakon sétálunk bele a darálóba? Milyen üdítő kilátások."],
    ["",3,51,37,"Nem sétálunk."],
    ["tl",54,54,43,"Mászunk."],
    ["box dark",3,88,57,"Mire még egyszer lenéztem, a gombák fénye egyetlen ponttá zsugorodott."]
  ]
];
