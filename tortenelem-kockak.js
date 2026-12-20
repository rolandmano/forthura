'use strict';

// Kép, elbeszélés, [bal, jobb] buborékok, hanghatás.
// Egy buborék adatai [beszélő, szöveg, képen kívülről szól-e].
const historyPanels = [
  // 1. A Bukás
  {
    layout: "high",
    frames: [
      ["bukas","Volt egyszer egy város, ahol reggelente olyan hangosan kiáltoztak a halárusok, hogy még a hegyen is hallani lehetett őket. Egy reggel aztán a tenger hangja minden más hangot elnyomott.",[],"KRRUMM!"],
      ["kockak/01-2","A kikötőt elnyelte a tenger, a hegyről láva ömlött az utcákra. Aki ismerte a hegyoldal barlangjait, kézen fogta a mellette futót.",[null,["","Erre! Tudok egy utat!"]]],
      ["kockak/01-3","Aznap egész Forthurában városok tűntek el a föld színéről. A maroknyi túlélő a föld alatt húzta meg magát. Ők meséltek először gyermekeiknek a Bukásról.",[null,["","Mikor mehetünk haza?",true]]]
    ]
  },
  // 2. Az első virág
  {
    layout: "equal",
    frames: [
      ["kockak/02-1","A gyerekek megöregedtek, és még az unokáik is csak meséből ismerték a napot. Ötezer év telt el, mire egy fiú felmerészkedett a barlang szájáig.",[["","Látsz már valamit?",true]]],
      ["virag","A fiú szeméből folyt a könny, olyan erősen sütött a nap. Letérdelt, hogy kitapogassa az ösvényt. A durva kövek között puha szirmok simultak az ujjaihoz.",[null,["","Gyertek! Itt már virág is nő!"]]],
      ["kockak/02-3","Ahol az a virág megélt, ott a búza is kikelt. A családok sorra felköltöztek a völgyekbe. Ahogy múltak az évszázadok, az ösvényekből vásárutak lettek, a házak köré falvak épültek."]
    ]
  },
  // 3. Szent Meredy
  {
    layout: "low",
    frames: [
      ["kockak/03-1","Az egyik ilyen faluban élt Meredy. Egy nyáron úgy kiszáradt a föld, hogy amikor a lány vízért ment, a kútba eresztett vödör nagyot koppant a köveken.",[null,["Meredy","Már az alján sincs víz, apám."]]],
      ["kockak/03-2","A falu prófétái esőt ígértek egy lány életéért cserébe. A legszegényebb házból vitték el Meredyt. Részeg apja a kiáltására sem ébredt fel. De a máglyán felhangzó sikolyára megmozdult valami a föld mélyén."],
      ["meredy","A hamuból Meredy istennőként lépett elő. Egyetlen intésével elpusztíthatta volna a falut. Fölemelte a kezét, és eső hullott az égből. Mire elállt, a vetés újra zöldellt.",[null,["Meredy","Soha többé ne áldozzatok embert! Szeressétek egymást!"]]]
    ]
  },
  // 4. A sötétség királya
  {
    layout: "equal",
    frames: [
      ["kockak/04-1","Meredy a lelkek világából vigyázott a falura. Ott találkozott egy elesett hadúrral, aki álmában minden éjjel visszatért a csatatérre.",[["Meredy","Ébredj! Már vége a csatának."],["A hadúr","Akkor miért hallom még a hangjukat?"]]],
      ["kockak/04-2","Meredy megszerette a férfit. Amikor a hadúr bosszút esküdött elesett társaiért, az istennő elmesélte neki, mire gondolt odafent a máglyán.",[null,["Meredy","Én is azt akartam, hogy égjenek. Mindannyian.",true]]],
      ["kockak/04-3","Meredy remélte, hogy szerelme is meg tud majd bocsátani. De a hadúr a bosszút választotta. A sötétség elnyelte, s mire újra Meredy elé állt, már ő volt Satay, a sötétség királya.",[["Satay","Tőlem hiába vársz esőt, Meredy."]]]
    ]
  },
  // 5. Ozyak, a nagy varázsló
  {
    layout: "low",
    frames: [
      ["kockak/05-1","A két szerelmesből ellenség lett. A viszályuk híre a földi királyokhoz is eljutott. Meredy nevében indultak harcba, s ha porig égett egy város, Satayt okolták érte. Aztán egy éjjel tüzes kövek záporoztak az égből.",[null,["","Nézd! Az egyik ide zuhan!"]]],
      ["kockak/05-2","A kövek belsejében színes kristályok ragyogtak. Rúnáknak nevezték el őket. Aki egyet a markába zárt, annak szót fogadott a szél, a víz, a föld vagy a tűz.",[null,["","Még a tenyeremben is ég!"]]],
      ["ozyak","Egy Ozyak nevű vándor rájött, hogyan egyesítheti a rúnák erejét. A papok szerint az istenektől lopta a tudását. Ozyak hát behúzta az ablaktáblákat, és titokban tanított tovább.",[null,["Ozyak","Nyisd ki a tenyered! A láng csak akkor alszik ki, ha te akarod."]]]
    ]
  },
  // 6. A bajnokok kora
  {
    layout: "big",
    frames: [
      ["bajnokok","Ezer év múlva Ozyak tanítványainak tanítványai már egész iskolákat tartottak fenn. Egy nap fehér tollak hullottak az udvarokra. Meredy szárnyas gyermekei, a bajnokok jöttek a mágusokért.",[null,["Egy növendék","Mester, miért éppen minket keresnek?"]]],
      ["kockak/06-2","Meredy megérezte, hogy Satay sereget gyűjt a föld alatt. A bajnokok egy szigetre vezették a mágusokat. Alighogy felsorakoztak a hegyek előtt, megnyílt a föld.",[null,["Egy bajnok","Álljatok mellénk! Aki tüzet tud gyújtani, hozzon fényt a hasadékhoz!"]]]
    ]
  },
  // 7. A lángoló lovag
  {
    layout: "small",
    frames: [
      ["kockak/07-1","A hasadékokból Satay lidércei özönlöttek elő. Mire a harc elért a mai Limpia földjére, már maga Meredy és Satay vívott egymással. Ezer évig tartott a háború.",[["Egy katona","Apám is itt harcolt. A fiamra is ez vár?",true]]],
      ["lovag","Ekkor egy lángoló lovag vágtatott közéjük észak felől. Megszerezte Meredy fegyverét, az univerzumkardot, és a saját testébe döfte. A penge mindkét istent a lovag testébe zárta. A lidércek elmenekültek.",[null,["A lángoló lovag","Meredy! Engedd el a kardot!"]]]
    ]
  },
  // 8. A Sötét Csillag
  {
    layout: "pair-top",
    frames: [
      ["kockak/08-1","Tizenkét bajnok maradt hátra. Anyjuk eltűnéséért a lovag egész népén bosszút álltak.",[null,["Egy bajnok","Adjátok vissza anyánkat!"]]],
      ["kockak/08-2","A mágusok fellázadtak. Egy csoportjuk, a Sötét Csillag visszatért a Holt Szigetre, ahol a háború kezdődött."],
      ["titan","A hasadékokban még ott lappangott Satay ereje. Az egyik mágus magába fogadta, s akkorára nőtt, hogy felért a szárnyas bajnokokhoz. Így született az első titán.",[["A titán","Most már a szemembe nézhetsz."]]]
    ]
  },
  // 9. A mennyei városok
  {
    layout: "big",
    frames: [
      ["kockak/09-1","A titánok és a bajnokok háborújában sorra elpusztultak a rúnák. Végül a bajnokok győztek. Betömték a hasadékokat, és három otthont építettek maguknak az égben. Így született Limpia, Oázis és a Vihar Birodalom."],
      ["kockak/09-2","A kapukba óriási kőőröket állítottak. Ezek voltak a lévák. A bajnokok még emlékeztek az első titánra, ezért egyetlen élő embert sem engedtek a falaik közé.",[["Egy vándor","Csak éjszakára kérek szállást.",true],["A léva","Ember nem léphet be."]]]
    ]
  },
  // 10. A sárkánykirálynő
  {
    layout: "big",
    frames: [
      ["kockak/10-1","A földön már alig pislákolt a mágia, amikor egy különös idegen ragyogó lábnyomokat hagyott a réten. Letett egy virágot a fűbe. A szirmok közül előbújt az első sárkány, kitárta a szárnyát, és árnyékba borult a völgy.",[],"GRRÁÁÁ!"],
      ["kockak/10-2","A sárkánykirálynő kiáltása felébresztette a szunnyadó varázserőt. Az emberek már rúna nélkül is lángot gyújthattak. Az erdők mélyén új népek nyitották ki a szemüket.",[["","Hallod még?"],["","Igen. De most már idebent szól."]]]
    ]
  },
  // 11. Elyra szerelme
  {
    layout: "small",
    frames: [
      ["kockak/11-1","Ahogy teltek az évek, a bajnokok is leereszkedtek néha a földre, hogy segítsenek az embereknek. Egyikük, Elyra, aratás után is szívesen maradt. Odafönt senki sem tudott ilyen jókat nevetni.",[null,["Elyra","Azt a tréfát meséld el még egyszer!",true]]],
      ["elyra","Egy este egy hajó fedélközéből hallott nevetést. Lement, hogy lássa, ki ilyen mulatságos. Rioderos Valkűr, egy emberi hadúr nyújtotta felé a kezét. Mire a hajó partot ért, egymásba szerettek.",[["Elyra","Táncolsz velem?"],["Rioderos","Csak el ne repülj, ha a lábadra lépek!"]]]
    ]
  },
  // 12. A tiltott házasság
  {
    layout: "equal",
    frames: [
      ["kockak/12-1","A Völgy fölött titokban összeházasodtak. Amikor Elyra hazavitte a férjét Limpiába, Rioderos megállt a lévák keresztezett lándzsái előtt.",[["Elyra","Ha visszafordulsz, veled megyek."],["Rioderos","Akkor inkább vezesd be a férjedet!"]]],
      ["kockak/12-2","A kőőrök utat nyitottak úrnőjüknek. Így jutott be az első ember az égi városba. Elyra öt testvére örömmel fogadta a párt, hatan ki akarták űzni a férfit.",[["Seraphius","Egy embert hoztál ide?!"],["Elyra","A férjemet."]]],
      ["kockak/12-3","A vita közben Israfel kardot rántott, hogy megvédje a húgát. Mire leengedte a pengét, fivére, Seraphius holtan feküdt előtte. Elyra és a mellette állók az éj leple alatt elmenekültek.",[null,["Israfel","Seraphius… mit tettem?",true]]]
    ]
  },
  // 13. A bajnokok bukása
  {
    layout: "small",
    frames: [
      ["kockak/13-1","Thundriel hegyi városában Elyrának és Rioderosnak négy gyermeke született. Egy éjjel a Limpiában maradt testvérek bosszút álltak Seraphiusért. Négy bajnokot álmában öltek meg. Rózsa azonban, amikor meglátta alvó húgát, sírva fakadt.",[["Rózsa","Húgom, ébredj! Vidd a gyerekeket, amíg lehet!",true]]],
      ["thundriel","Rózsa futni hagyta a családot. Odakint Israfel és Kyriel még akkor is egymást sújtotta tűzzel és villámmal, amikor már repedezett alattuk a szikla. Mindketten elestek. A hegy a menekülőkre omlott.",[],"KRAKK!"]
    ]
  },
  // 14. Elyra esküje
  {
    layout: "equal",
    frames: [
      ["kockak/14-1","Rózsa gyereksírást hallott a romok között. Rioderos a kis Uthert szorította magához. A nagyobbik lány is előbújt a kövek alól. Két testvérét hiába szólították.",[null,["Rioderos","Lena! Raelnor! Hallotok?",true]]],
      ["kockak/14-2","Elyrát egy szikla alól emelték ki. Már a gyógyító mágia sem segített rajta. Mielőtt elbúcsúzott a férjétől, még egyszer megfogta a kezét, mint akkor a hajón.",[["Elyra","Most neked kell vigyáznod rájuk."],["Rioderos","Elyra… még egy táncot. Kérlek."]]],
      ["kockak/14-3","Elyra megeskette három életben maradt testvérét, hogy többé nem bántják egymást. A Vihar trónját kisfiának, Uthernek szánta. Férjére hagyta minden erejét és Limpia népeit. Aztán lehunyta a szemét."]
    ]
  },
  // 15. A Valkűrök kora
  {
    layout: "small",
    frames: [
      ["kockak/15-1","Rózsa hazakísérte a megözvegyült Rioderost. Ugyanott, ahol egykor útját állták a lévák, most kitárták előtte a kapukat. Elyra férjét I. Ranekton néven koronázták Limpia királyává."],
      ["korona","A király helytartókat küldött a tartományokba, aztán magára zárta az ajtót. Még a gyerekei mosolya is annyira emlékeztette Elyrára, hogy rájuk sem tudott nézni. Rózsa nevelte fel őket.",[null,["A kislány","Rózsa néni, apa ma sem jön?",true]]]
    ]
  },
  // 16. A „vajkirályné”
  {
    layout: "small",
    frames: [
      ["kockak/16-1","Amikor Ranekton véget vetett az életének, a koronát a lányára hagyta. Az ifjú királyné olyan könnyen hajlott mások szavára, hogy vajkirálynénak csúfolták. Egy nap a helytartók is elébe járultak.",[["A királyné","Mi hiányzik még nekik, Rózsa?"],["Rózsa","Egy-egy korona, kedvesem.",true]]],
      ["kockak/16-2","A királyné ezúttal nemet mondott. A helytartók fellázadtak, de Rózsa új serege, az aranyhadsereg legyőzte őket. A királyné mindkét fia szívesebben vezette a sereget, mint az országot. Így a királyné nyolcvanadik születésnapján a lányát, Sinarsát koronázták meg."]
    ]
  },
  // 17. Hit és máglyák
  {
    layout: "pair-bottom",
    frames: [
      ["kockak/17-1","Sinarsa falat építtetett a Völgy köré. Fia, Federick azt hitte, a hit még a falnál is jobban megvédi a népét. Esténként lejegyezte Rózsa meséit Meredyről. Amikor király lett, már büntette, aki másban hitt.",[null,["Federick","Mostantól mindenki így imádkozzon!"]]],
      ["kockak/17-2","Felesége, Abraron szektát alapított. Máglyára küldte a hitetleneket, majd a férjét és két fiát is megölte.",[null,["Abraron","Hol van Gonadon?"]]],
      ["kockak/17-3","Amikor a következő fiáért jött, Rózsa útját állta. Meredy egykor épp a máglyáknak akart véget vetni.",[["Rózsa","Kapaszkodj a nyakamba! Kiviszlek!"]]]
    ]
  },
  // 18. A forradalom
  {
    layout: "big",
    frames: [
      ["forradalom","A megmentett fiúból király lett. Gonadon egész életében anyja szektája ellen küzdött. Mire az utolsó máglya kialudt, a birodalmak már a limpiai helytartókat sem tűrték meg.",[null,["Egy harcos","És ha a következő király megint máglyát rakat?"]]],
      ["kockak/18-2","Gonadon fia, Dioparta ellen együtt vonultak fel Dontos oroszlánarcú harcosai, Erdőség lakói, Soras szárnyas katonái és az Ezüst Rend nefilinjei. Így kezdődött a mágusok forradalma.",[null,["A felkelők","Mi választjuk meg a királyainkat!"]]]
    ]
  },
  // 19. A gyermek király békéje
  {
    layout: "equal",
    frames: [
      ["kockak/19-1","Közel fél évszázada tartott a háború, amikor Dioparta elesett Dontosban. Olyan sokan maradtak a csatatéren, hogy a túlélők a Vér és Csontok Csatájának nevezték el az ütközetet."],
      ["kockak/19-2","A király után egyetlen Valkűr maradt. Kisfia, a négyéves II. Ranekton lába le sem ért a trónról. Rózsa mellé ült, hogy elmagyarázza neki, mi az a fegyverszünet.",[["Ranekton","Akkor most apa is hazajön?"],["Rózsa","Bárcsak hazajönne, kicsim."]]],
      ["kockak/19-3","Két év múlva megszületett a béke. A birodalmak továbbra is adót fizettek Limpiának, de végre maguk választhattak királyt. Olyan nagy nap volt ez, hogy Forthurában azóta is innen számítják az éveket."]
    ]
  },
  // 20. Lavos születése
  {
    layout: "low",
    frames: [
      ["kockak/20-1","A béke hatvanhatodik évében a tengeren túl, Drogoniában még mindig azon marakodtak a nemesek, ki legyen az uruk. Lisa Heart a családjára bízott főnixlángot féltette. Hajóra vitte a népét.",[null,["Egy hajós","Királynőm, az a sziget füstöl!"]]],
      ["kockak/20-2","Lisa éppen ilyen helyet keresett. Lavos szigetén a vulkán melegen tartotta a földet, a hegy fekete vasából pedig felépíthették új otthonukat, Lávakövet.",[["Lisa","Látod azt a vörös fényt? Oda kormányozz!"]]],
      ["kockak/20-3","Esténként a palota színes ablakai messzire világítottak a tengeren. Odabent Lisa egy nap a lányára bízta a főnix lángját. Attól fogva minden Heart királynő így adta tovább az erejét.",[["Lisa","Tartsd ide a két kezed."],["A lánya","Hiszen dobog!"]]]
    ]
  },
  // 21. Az örökösödési háború
  {
    layout: "equal",
    frames: [
      ["kockak/21-1","Lávakő fényeinek híre eljutott Limpia királyához, III. Ranektonhoz is. Két testvére máris a térkép fölött vitatkozott. Zodiac a déli szigetre mutatott, Rhineris keletre.",[["Zodiac","Most támadjunk, amíg kevesen vannak!"],["Rhineris","Előbb Aqrabát kössük magunkhoz!"]]],
      ["kockak/21-2","Ranekton egyiküknek sem engedett. Zodiac erre tőrbe csalta és börtönbe vetette a királyt. Rhineris elmenekült, de terveiről már Aqraba cápakirálya is tudott.",[null,["Ranekton","A saját fivérem záratott ide?"]]],
      ["kockak/21-3","A cápák kihasználták a testvérek viszályát, és egészen a Völgyig törtek. Zodiac visszaverte őket, de maga is elesett. Egy év fogság után megfordult a kulcs Ranekton zárjában.",[null,["Az őr","Felség, a trón megint a tiéd.",true]]]
    ]
  },
  // 22. A béke kora
  {
    layout: "small",
    frames: [
      ["kockak/22-1","Négy évvel később Ranekton örökös nélkül halt meg. Hazatért a húga, Rhineris, s vele együtt a béke is. Amikor évekkel később Rhineris fiának, Torus királynak a felesége kisfiút szült, az udvarban mindenki a gyerek nevéről suttogott.",[["Egy udvarhölgy","Federicnek hívják?"],["A társa","Mint a király öccsét. Halkabban!"]]],
      ["festmeny","Az udvari orvosok tudták, hogy a kisfiú valóban Torus öccsétől született. A suttogás idővel elcsitult. II. Federic nyolcvankét esztendeig uralkodott. Ha tehette, felesége festőműhelyében üldögélt, ahol két kislányuk is az ecsettel ismerkedett."]
    ]
  },
  // 23. A páncélos királynő
  {
    layout: "big",
    frames: [
      ["johanna","A nagyobbik lány, Johanna a festőállványtól egyenesen a gyakorlótérre szaladt. Mire apja után ő került a trónra, éppoly biztos kézzel forgatta a kardot, mint az ecsetet.",[["Egy udvarhölgy","Melyik ruhádat hozzam a festéshez?",true],["Johanna","A vértemet. Így ismer a népem."]]],
      ["kockak/23-2","Addig senki sem látott királynőt páncélban a márványtrónon. Johanna népe még sokáig ilyennek láthatta őt. Amikor meghalt, fehér márványból kifaragták az alakját, és a saját vértjét szegezték rá.",[null,["Egy kőfaragó","Óvatosan a vállánál! Ott van a régi horpadás."]]]
    ]
  },
  // 24. Négy lány és egy fiú
  {
    layout: "equal",
    frames: [
      ["kockak/24-1","Johanna fia, Danzoo négy kislány apja volt. Amikor az ötödik gyermeke fiúnak született, a király átíratta a törvényt. Ettől fogva minden fiú megelőzte a nővéreit a trónöröklésben.",[["A legidősebb lány","Anyám, tegnap még én voltam az örökös…"]]],
      ["kockak/24-2","Így lett király az újszülöttből, Jahrisból. Uralkodása alatt messze keleten, Arkanóriában különös gépeket építettek. A mesterek egyre sürgetőbb hírekkel keresték fel a királyt.",[null,["Egy mester","Felség, ezt a rajzot látnod kell!",true]]],
      ["kockak/24-3","Jahris félretolta a rajzot, hogy elférjen az asztalon a pecsenye. Nyolcvanegy év alatt kiürült a kincstár. Két fia közül az egyik elesett, a másik már öregen, fél szemére vakon örökölte a trónt.",[["Jahris","Majd reggel. Most húzzátok rá!"]]]
    ]
  },
  // 25. Kegyetlen uralkodók
  {
    layout: "small",
    frames: [
      ["kockak/25-1","Az új királyt Hiderannak hívták. Jól tudta, hogy apjának az országban szerte gyermekei születtek. Sorra megölette a féltestvéreit. Mire a birodalmak urai összegyűltek az évi tanácskozásra, már a saját rokonai közé sem mert kiülni."],
      ["kelyhek","A palota falai sem védték meg. Egy rokona megmérgezte. Lánya, II. Sinarsa attól fogva mindenütt összeesküvőket keresett, és ártatlanokat kínoztatott. Közben járvány tört ki a Völgyben. Mire gyógyítókat hívatott, már ő is elkapta a kórt.",[null,["Egy szolga","A királynő is belázasodott.",true]]]
    ]
  },
  // 26. A Völgy foglyai
  {
    layout: "equal",
    frames: [
      ["kockak/26-1","A járvány elvitte a királynőt. Egyetlen fia, Hidas északra utazott, ahol a jégmágusok régóta háborúztak a varázstalan emberekkel. Jégszarv urai elvitték a királyt egy fogolytáborba.",[null,["Hidas","Honnan tudjátok, kit kell idehozni?"]]],
      ["kockak/26-2","A foglyok egyetlen vétke az volt, hogy nem tudtak varázsolni. Hidas szövetséget kötött velük. Hazatérve lezáratta a Völgy egy részét.",[null,["Hidas","Aki nem tud varázsolni, azt vigyétek oda!"]]],
      ["kockak/26-3","Százezrek haltak meg a kerítések mögött. A Mágus Tanács hiába próbálta megállítani Hidast. Rózsa a Vihar Birodalomba menekült. A foglyok híre végül a tengeren túlra is eljutott.",[null,["Egy fiú","Az öcsém még odabent van!"]]]
    ]
  },
  // 27. Lavos támadása
  {
    layout: "big",
    frames: [
      ["leona","Emlékszel még a szigetre, ahol anyáról lányára szállt a főnix tüze? Hidas idejében Leona Heart őrizte a lángot. Lavosban a varázstalan ember is szabadon élt. Amikor Leona meghallotta, mi történik a Völgyben, maga vezette tűzmágusait Limpia ellen.",[null,["Leona","A fellegvárba megyünk. Odalent a foglyok vannak!"]]],
      ["kockak/27-2","Hidas a palota előtt szállt szembe Leonával, és odaveszett a főnix tüzében. Csak Rózsa érkezésére fordult vissza a királynő. Dél királyai most látták először, hogy Limpia legyőzhető. Dontos fel is bontotta a régi egyezséget, és Lavos mellé állt.",[["Rózsa","Leona, elég! A király halott!",true]]]
    ]
  },
  // 28. Az első Hold
  {
    layout: "pair-top",
    frames: [
      ["kockak/28-1","A leégett palotában Hidas legkisebb lánya, Sierra kapta a koronát. Még gyerek volt.",[null,["Sierra","Most már hazaengedhetem őket?"]]],
      ["kockak/28-2","Horthy Lurthea, a Vihar hercege kormányzott helyette. A király jobb kezét azóta nevezik Holdnak.",[null,["Horthy","Nyissátok ki a kapukat!"]]],
      ["kockak/28-3","Horthy felszabadította a foglyokat, és betiltotta a kínzást. Amikor Sierra felnőtt, újjáépíttette a palotát. Minden újabb kősor árát a Völgyben szedték be. Mire elkészült a tető, sok családnak kenyérre sem telt."]
    ]
  },
  // 29. A Valkűrök sötét kora
  {
    layout: "pair-bottom",
    frames: [
      ["ehezes","Sierra után Fodor király vissza akarta szerezni Dontost. Valahányszor Lavos felégette a seregét, új katonákat toborzott, és újabb adót vetett ki. A pékek előtt egyre hosszabb lett a sor.",[null,["Egy fiú","Tegnap egy asszony állt itt a kisfiával."]]],
      ["kockak/29-2","Aztán járvány tört ki az éhezők között. A sor napról napra rövidült.",[null,["A pék","Ma már hiába várod őket."]]],
      ["kockak/29-3","Fodor túlélte a járványt. Fia, Rod hatvanöt évesen jutott a trónra, s négy év múlva már az öccsét hívatta.",[null,["Rod","Robert, én rád bízom őket."]]]
    ]
  },
  // 30. A fekete fagy
  {
    layout: "small",
    frames: [
      ["kockak/30-1","Robert békét ajánlott a délieknek. Ám Dontos és Lavos még emlékezett Fodor seregeire. Amíg Robert a válaszukat várta, Razendén, a Vihar Birodalom fölött megjelent egy ismeretlen jégmágus."],
      ["fagy","Itt uralkodtak Elyra kisfiának, Uthernek az utódai, a Lurtheák. A mágus fekete jeget bocsátott az országra. Csak Rózsa tudott idejében a magasba emelkedni. A Lurthea nevet azok vitték tovább, akik már korábban elköltöztek innen.",[null,["Rózsa","Van még ott valaki? Feleljetek!",true]]]
    ]
  },
  // 31. Az aranykor
  {
    layout: "big",
    frames: [
      ["akademia","Robert munkáját utódja, Oberion fejezte be. Száz évre békét kötött Dontosszal és Lavosszal. Végre jutott pénz a Völgy házaira is. A gyerekek most azt figyelték, melyik reggel nyílik ki a nagy, új varázsiskola kapuja."],
      ["kockak/31-2","Megnyílt a Kolosszus Akadémia. Közben a király fia, Mangus is betöltötte a húszat. Apja már átadhatta volna neki a trónt, de a fiú inkább mellé húzott egy széket. Holdként tanult tőle, míg maga is megöregedett.",[["Oberion","Miért nem ülsz a helyemre?"],["Mangus","Innen jobban látom, mit csinálsz."]]]
    ]
  },
  // 32. A jégharcok
  {
    layout: "equal",
    frames: [
      ["kockak/32-1","Mangus fia, II. Oberion idején azok a gépek, amelyektől Jahris mesterei úgy féltek, háborúba indultak. Arkanória legyőzte a sárkányok birodalmát. A Helas-tenger túl széles volt ahhoz, hogy Limpia közbelépjen."],
      ["jeg","Északon közben Hidas régi szövetségesei fordultak Limpia ellen, mert egykor hiába vártak segítséget. Oberion fia, Valtiel egy farkastámadásban elveszítette a lábát, de visszatért, és megnyerte a jégharcokat.",[null,["Valtiel","Csak a kengyelt tartsd. Felülök magam."]]],
      ["kockak/32-3","Otthon egy régi törvény várt rá. A fiúé a korona. De melyiké, ha ikrek születnek? Valtiel fiai párbajjal döntöttek. Egyikük sem élte túl a viadalt.",[["Valtiel","Fiúk! Le a karddal!",true]]]
    ]
  },
  // 33. Az őrült uralkodók kora
  {
    layout: "equal",
    frames: [
      ["kockak/33-1","Így maradt a korona Valtiel kétéves lányára, Samanthára. Felnőttként nőkre bízta a sereget és a tanácsot. Hogy lánya örököljön, még a saját fiait is megölte."],
      ["kockak/33-2","Egy évben éhínség sújtotta Aqraba szigetét. Samantha csak akkor adott volna gabonát, ha a cápakirály térdet hajt előtte. A király hajókat küldött a Völgybe. Katonái a gabonával együtt gyerekeket is elhurcoltak.",[["Egy kislány","Anya! Itt vagyok!"]]],
      ["kockak/33-3","Rózsa az aranyhadsereggel indult a hajók után. Hazahozta a gyerekeket, és behódolásra kényszerítette a cápakirályt. Így került Aqraba is Limpia uralma alá.",[null,["Rózsa","Fogd meg a kezem! Hazaviszlek."]]]
    ]
  },
  // 34. Az utolsó bál
  {
    layout: "pair-top",
    frames: [
      ["kockak/34-1","Samantha lánya, Rebeka egy egész szigetet örökölt. Leginkább az érdekelte, kivel táncolhat este.",[null,["Rebeka","Még egyet, kérlek!"]]],
      ["kockak/34-2","Az ország gondjait férjére, Benjamin Lurtheára bízta. Őt választotta Holdnak.",[["Benjamin","De a kincstár, kedvesem…"]]],
      ["kockak/34-3","A fekete fagy óta a Lurtheáknak nem volt saját királyságuk. Most megint csak egy szék választotta el őket a tróntól. Egy este, tánc közben leszakadt a csillár. Rebeka már nem kelt fel alóla.",[],"RECCS!"]
    ]
  },
  // 35. Az Anyák rendje
  {
    layout: "big",
    frames: [
      ["kockak/35-1","Rebeka fia, Xaradir gyerekkorában szívesen nézegette apjával a palota régi térképeit. Azokon még a déli királyságok fölött is a Valkűrök zászlaja lengett.",[null,["Xaradir","Apám, valaha ez mind hozzánk tartozott?",true]]],
      ["kockak/35-2","Királyként vissza akarta szerezni a déli országokat. Követeket küldött a mágusokhoz, a templomokat az Anyák rendjére bízta. Dél mégis szabad maradt. Az öreg király esténként már csak egy jóslatot ismételgetett a fia ágya mellett.",[null,["Xaradir","Ha meggyengül a házunk, fiam, északról a jég jön értünk. Délről a tűz."]]]
    ]
  },
  // 36. A mérgezett lakoma
  {
    layout: "big",
    frames: [
      ["kockak/36-1","A fia, III. Oberion úgy nőtt fel, hogy mindenkiben ellenséget látott. Az Anyák rendjével sorra máglyára küldte azokat, akikre gyanakodott. Amikor a saját feleségét is megégette, Rózsa egy hazugsággal próbálta megállítani.",[null,["Rózsa","Meredy látta, mit tettél. Elfordult tőled."]]],
      ["kockak/36-2","Oberion még aznap mérget kevert a palota ételébe. A király, az egész család és a szolgák is ettek belőle. A nagy csöndben Rózsa egyszer csak sírást hallott. Egyetlen pólyás kisfiú maradt életben.",[null,["Rózsa","Csak sírj, kicsim, hogy megtaláljalak!"]]]
    ]
  },
  // 37. Az univerzumkard
  {
    layout: "small",
    frames: [
      ["kockak/37-1","Rózsa magához vette a kisfiút, Anadeont. Sokat mesélt neki Meredyről és a lángoló lovagról. A fiú már király volt, amikor álmában visszatért a sötétség, s ezúttal senki sem állt az útjába.",[null,["Anadeon","Ha megtaláljuk a lovag kardját, Meredyt is visszahozhatjuk?"]]],
      ["kard","Együtt kutatták fel az univerzumkardot. A trón fölé függesztették, de Anadeon hiába várta, hogy az istennő feleljen neki. A trónterembe csak az ablak alatt gyülekezők kiáltása hallatszott fel.",[["Rózsa","A penge elvesztette az erejét.",true],["A tömeg","Elég volt a Valkűrökből!",true]]]
    ]
  },
  // 38. Három bajnok
  {
    layout: "pair-bottom",
    frames: [
      ["kockak/38-1","Anadeon adót csökkentett, de a nép haragja a halálával sem csitult. Amikor Aqraba fellázadt, kislánya, Ishara maga állt a tanács elé.",[null,["Ishara","Én felelek nekik, anyám. Aqraba szabad.",true]]],
      ["kockak/38-2","Észak és dél is támadni készült. Rózsa két testvérét hívta segítségül. A három bajnok láttán a seregek megálltak."],
      ["kockak/38-3","Ishara fia, II. Xaradir megőrizte a békét. Felesége, Lilliana Lurthea rokonai közben a trónját akarták."]
    ]
  },
  // 39. A Szabadítók
  {
    layout: "low",
    frames: [
      ["kockak/39-1","A Lurtheák a palotában szervezkedtek, a város utcáin pedig megjelentek a Szabadítók. Nemeseket öltek, az elvett pénzt és gyógyszert szétosztották a szegények között.",[null,["Egy Szabadító","Vidd el anyádnak! Ma még be kell vennie."]]],
      ["kockak/39-2","II. Xaradir utódja, Baldir már a gyerekeit is hazahozatta az Akadémiáról, annyira féltette őket. Ő maga mégis kiment a térre, hogy szóljon a népéhez.",[],"BUMM!"],
      ["erkely","Beszéd közben valaki robbanótölteteket hajított az emelvényre. Baldir ott halt meg a tömeg szeme láttára. Attól fogva a királyok csak a palota erkélyéről mertek szólni az emberekhez.",[null,["Egy asszony","Mit mond? Idelent egy szavát sem érteni!",true]]]
    ]
  },
  // 40. A lévák ébredése
  {
    layout: "high",
    frames: [
      ["leva","Baldir halálakor már polgárháború dúlt. A tizenhét éves Armin király katonái leverték a felkelést, de a Szabadítók éjjelente visszatértek. Rózsa ekkor az égi város kapujához ment, és kitárta a karját.",[null,["Rózsa","Lévák, ébredjetek!"]]],
      ["kockak/40-2","Kő csikordult kövön. Az őrök, akik valaha Elyra előtt nyitottak utat, leléptek a talapzatukról. Éjjelente már ők vigyázták a nemesek álmát. A város falain túl azonban senkit sem védett a kőlándzsájuk."],
      ["kockak/40-3","Északról egy Vasszakáll nevű hadvezér tört az Ezüst Rendre. Mire Armin katonái a segítségükre siettek, a város romokban hevert. A Mágus Tanács segítségével végül elfogták Vasszakállt."]
    ]
  },
  // 41. Az elmaradt frigy
  {
    layout: "small",
    frames: [
      ["kockak/41-1","Az északi támadás után délről különös békeajánlat érkezett a következő királyhoz, Jirshához. Ariella Heart, Lavos királynője egyszer s mindenkorra véget akart vetni a két udvar vetélkedésének.",[null,["Ariella","Végy feleségül! Ha egy asztalnál ülünk, minek küldenénk egymásra sereget?"]]],
      ["kockak/41-2","A mesterek csapdát sejtettek. A Lurtheák kihasználták a félelmüket, és elérték, hogy Jirsha az ő lányukat, Orienát vegye el. Két kisbabát temettek el, mire egy éjjel végre gyereksírás töltötte be a palotát. Megszületett Horus.",[null,["Oriena","Hallod, Jirsha? Sír!"]]]
    ]
  },
  // 42. A dinasztia utolsó éjjele
  {
    layout: "big",
    frames: [
      ["mereg","Horus is a Lurtheák közül választott feleséget. Annabella apránként mérget adagolt neki, míg a király mindenbe beleegyezett. Még abba is, hogy eltöröljék a törvényt, amely szerint a trónörökös mindig a Valkűr nevet viseli.",[["Horus","Milyen név kerül a lányomé mellé?"],["Annabella","Majd én beírom, kedvesem."]]],
      ["kockak/42-2","Mind a négy lány Lurthea lett. Egy éjjel Annabella párnát szorított férje arcára. Mire Rózsa odaért, már a legidősebb lány, Elizabeth ült a trónon. Rózsa csak úgy hagyta nála a koronát, ha ő is megtartja az Elyrának tett esküt.",[null,["Rózsa","A népedet rád bízom. Megvéded őket?"]]]
    ]
  },
  // 43. Elizabeth beszéde
  {
    layout: "high",
    frames: [
      ["kockak/43-1","Odakint az emberek hallani sem akartak az új királynőről. Maguk közül akartak vezetőt választani. Elizabeth kilépett az erkélyre, és sorolni kezdte mindazt, amit a nép a Valkűröktől elszenvedett.",[null,["A tömeg","Miért bíznánk benned?",true]]],
      ["kockak/43-2","Aztán elhallgatott. A téren még mindig ott állt egy régi királynő márványszobra. Elizabeth a páncél horpadt vállára mutatott.",[null,["Elizabeth","Johanna páncélt öltött értetek. Én is ezt teszem.",true]]],
      ["kockak/43-3","Elizabeth megfogadta, hogy bosszút áll északon, délen és Aqrabán minden támadásért. Mire meghalt, a szomszédai már felkészültek a háborúra. A seregek élére idősebb fia, Foribius állt."]
    ]
  },
  // 44. Erdőség lángokban
  {
    layout: "small",
    frames: [
      ["kockak/44-1","Foribius először délnek indult. Hónapokig ostromolta Dontost. Az oroszlánkirály épp csak térdre ereszkedett előtte, amikor megérkeztek Dontos szövetségesei, Lavos tűzmágusai. A lángok elől a két király együtt menekült.",[null,["Foribius","Kelj fel! Futni még tudsz?"]]],
      ["haboru","Lavos vörös vértesei Erdőség felé fordultak. Limpia és az Ezüst Rend katonái együtt is alig tudták feltartóztatni őket. Évek múltak el így. Minél több katonát küldött Foribius délre, annál kevesebben őrizték északon a partot."]
    ]
  },
  // 45. Jég a márványtrónon
  {
    layout: "equal",
    frames: [
      ["kockak/45-1","A tengeren túl Richard Iceberg jégkirály egyetlen flottába gyűjtötte Frosta viszálykodó törzseit. A nyílt vízen kettéosztotta a hajóhadat.",[null,["Egy matróz","Uram, a hajóink fele nyugatnak fordult!",true]]],
      ["kockak/45-2","Mialatt az egyik sereg az Ezüst Rend földjén kötött ki, Richard a másikkal elfoglalta Limpiát. A palotában csak a szolgáknak kegyelmezett."],
      ["kockak/45-3","Ahogy Richard a trónra ült, jég futott végig a márványon. Mire Foribiushoz elért a hír, már csak egy helyen volt elég katonája, hogy szembeszálljon vele. A sagari erdő szélén."]
    ]
  },
  // 46. A vérszerződés
  {
    layout: "small",
    frames: [
      ["kockak/46-1","A két sereg már szemben állt, amikor Lavos sárkánymágusai lecsaptak rájuk. Egyedül az északiak jégfala állta a tüzet. Foribius átvágtatott a csatatéren ahhoz, aki elfoglalta a trónját.",[["Foribius","Richard! Adj fedezéket a népemnek!",true],["Richard","És mit adsz érte, király?",true]]],
      ["alku","Foribiusnak nem maradt sem aranya, sem vára, amit felajánlhatott volna. A még meg sem született gyermekei nevében tett hát ígéretet.",[null,["Foribius","Elveszem a lányod. Utánam minden örökösöm Frostából házasodik!"]]]
    ]
  },
  // 47. Az eskü ára
  {
    layout: "pair-bottom",
    frames: [
      ["kockak/47-1","Richard kezet nyújtott. Együtt visszaszorították Lavost, majd az északiak hazahajóztak. Foribius levélben békét kötött Lavosszal. Már idős volt, amikor beváltotta az ígéretét, és elvette Richard lányát, Líviát."],
      ["kockak/47-2","Három fiuk született. Torus, a későbbi király, egyvalamit sosem értett.",[null,["Torus","Nagyapám elvette apám trónját. Miért ő választ nekem feleséget?"]]],
      ["kockak/47-3","Torus apja azon a mezőn a fia szavát is adta. Frosta királya a Volumberek házát jelölte ki. Így lett Julia Volumber Limpia királynéja."]
    ]
  },
  // 48. Volis Lurthea
  {
    layout: "pair-bottom",
    frames: [
      ["kockak/48-1","Torus után Volis Lurthea békét teremtett Erdőségben. Észak felől biztonságban tudta a határt. De mit tehetne, ha újra sárkányszárnyak takarnák el a napot?"],
      ["kockak/48-2","Volis felkereste Rózsát. Ismerte a történetet arról az emberről, akit a lévák beengedtek Limpiába.",[null,["Volis","Add nekem azt az erőt, amit Elyra a férjének adott!"]]],
      ["kockak/48-3","Rózsa végül engedett. Volis attól fogva saját fiait is kíméletlenül készítette a háborúra.",[null,["Volis","Talpra, Seneca! Még egyszer!",true]]]
    ]
  },
  // 49. Seneca Lurthea
  {
    layout: "big",
    frames: [
      ["kockak/49-1","Volis halála után fia, a tizenkilenc éves Seneca lett a király. Ivan, a fivére, Holdként állt mellé. Öccsük, Magnus a Völgyet kapta. Seneca a saját tróntermében még mindig összerezzent, ha valaki úgy lépett mögé, mint az apja.",[null,["Seneca","Ivan… csukd be az ajtót."]]],
      ["kockak/49-2","Harminc évig készült rá, hogy eltörölje Lavost a föld színéről. Lavos királynője, Julia Heart tárgyalást kért. Az északiak egy jégmágust küldtek Seneca udvarába. A mágus még ismerte Ozyak rúnáit.",[["Ivan","Mit feleljünk Juliának?",true],["Seneca","Hívd be a mágust."]]]
    ]
  },
  // 50. Lavos végzete
  {
    layout: "low",
    frames: [
      ["kockak/50-1","Julia a palota ablakából leste a hajókat. Dontosban már tudták, hogy támadás készül, de a régi szövetséges ezúttal egyetlen hírnököt sem küldött.",[null,["Julia","Ha megjön a válasz, azonnal ébresszetek fel!"]]],
      ["kockak/50-2","Az első villám a városba csapott. Lávakő falai már omladoztak, amikor az északi mágus letérdelt, tenyerét a földre szorította, és szabadjára engedte az utolsó rúna erejét.",[["Egy katona","Vedd el a kezed! Minket is elér!",true]]],
      ["lavos","A jég négy óra alatt elnyelte a szigetet. Milliókkal együtt odaveszett a mágus, Seneca fivére, Ivan és a király elsőszülött fia, Otto is. Seneca azt hitte, Lavosban senki sem maradt életben. Egy kapuról azonban nem tudott."]
    ]
  },
  // 51. Aqraba bukása
  {
    layout: "low",
    frames: [
      ["kockak/51-1","Harminckét évvel később Aqraba királya, Walter Forjd is elveszítette a gyermekét. Valaki megmérgezte a feleségét és a lányát. Walter Limpiát gyanúsította, és hadba hívta a cápákat.",[null,["Walter","A kislányom is evett belőle?",true]]],
      ["kockak/51-2","Seneca nem várta meg, hogy a hajók elinduljanak. Óriási fehér farkas hátán vezette az aranyhadsereget Aqraba ellen. A két király órákon át küzdött a romok között.",[["Seneca","Walter! Ki mondta neked, hogy én voltam?",true]]],
      ["szigony","Seneca aranyszigonya átjárta Walter szívét. A cápakirály utolsó erejével ellenfele oldalába mart. Vörös és kék vér folyt össze a kövön. Mire a katonák odaértek, mindkét király halott volt."]
    ]
  },
  // 52. Esküvő a hóban
  {
    layout: "big",
    frames: [
      ["kockak/52-1","Otto a lavosi jégben maradt, így Seneca kisebbik fia, a tizenkilenc éves Uther örökölte a koronát. Vele együtt rá is átszállt Foribius sagari esküje. Egy évvel később Uther a havas északi erdőben lovagolt a Volumberek háza felé."],
      ["kockak/52-2","Két lánytestvér várta ott, Paulina és Ginerva. Uther a tizennyolc éves Ginervát választotta. Még aznap megesküdtek az erdőben, aztán otthon, Limpiában is. Két évvel később megszületett első fiuk, Thomas.",[["Ginerva","Melyik lesz az igazi esküvőnk?"],["Uther","Nekem ez. Itt a hóban."]]]
    ]
  },
  // 53. Uther adóssága
  {
    layout: "pair-top",
    frames: [
      ["kockak/53-1","Aqraba háborúja után Uther Dontost is legyőzte, de elfogyott az aranya. Shinra uraitól kért kölcsönt."],
      ["kockak/53-2","Amikor az ikrek, Danzoo és Liona megszülettek, Ginerva hiába várta északi rokonait.",[null,["Ginerva","A bátyám legalább írt?",true]]],
      ["kockak/53-3","Tíz év múlva, mire a kis Martin megszületett, a királyi pár már alig beszélt egymással. A lakomákra még futotta a kölcsönből. A törlesztéshez viszont Uther adót emelt.",[["Egy asszony","Tegnap ennyiért kettőt adtál."],["A pék","Ma egyre se elég."]]]
    ]
  },
  // 54. A második nyár
  {
    layout: "pair-bottom",
    frames: [
      ["kockak/54-1","Így érkezett el Thomas huszadik születésnapja. Uther a jobb kezének szánta legidősebb fiát. Mielőtt azonban Hold lehetett volna belőle, Thomasnak be kellett fejeznie a Kolosszus Akadémiát.",[null,["Egy diáktárs","Na, leendő Hold, bontsd már ki!",true]]],
      ["kockak/54-2","A diákok negyedévente küldetésre indultak. Thomas feltörte a pecsétet.",[null,["Thomas","Vajon most hová küldenek?"]]],
      ["kockak/54-3","Az év második nyarán egy tragédia miatt újra elő kellett venni Danzoo király régi törvényét a fiúk örökségéről. Itt kezdődik Az Ezüst Tőr története."]
    ]
  },
  // 55. Frosta
  {
    layout: "big",
    frames: [
      ["frosta","Térjünk vissza még egy estére a palotába, amikor Thomas az útra készült. Az ötéves Martin sehogy sem tudott elaludni. Ginerva már elfújta volna a gyertyát, amikor kisfia kibújt a takaró alól.",[null,["Martin","Anyám, mutasd meg, milyen messzire mehet Thomas!",true]]],
      ["kockak/55-2","Ginerva kiterített egy térképet az ágyon. Martin rögtön a legfelső fehér foltra bökött. Ott volt Frosta, ahol az anyja felnőtt. Északon még a fenyők is elfogytak, csak a jég tartott tovább.",[["Ginerva","Innen hozott haza apád.",true],["Martin","De ha ott laktál, akkor ott voltál otthon!",true]]]
    ]
  },
  // 56. Valestera
  {
    layout: "high",
    frames: [
      ["hajnal","Ginerva elmosolyodott, és a tengeren át Valesteráig húzta az ujját. Megmutatta Limpiát, a felhők között lebegő várost, s alatta a Völgyet. Martin rögtön felismerte a palotát.",[null,["Martin","Ott az ablakom! És ha innen délnek indulok?",true]]],
      ["kockak/56-2","Ginerva végigvezette Martint az erdei úton. Képzeletben átmásztak Erdőség vastag gyökerein, felkapaszkodtak a legmagasabb fára, s onnan még Soras hegycsúcsait is látták."],
      ["kockak/56-3","Az erdőn túl átvágtak Dontos száraz földjén. Aztán egyszer csak sós szagot hozott a szél. Alkony Föld kikötőjében már hallották, ahogy a víz a hajók oldalát csapkodja.",[null,["Martin","És a hajókat miért nem látom?",true]]]
    ]
  },
  // 57. Razende
  {
    layout: "equal",
    frames: [
      ["kockak/57-1","Olyan sűrű köd ülte meg a kikötőt, hogy mire felszállt, már át is keltek a tengeren. Razende fenyvesei mögött fekete tornyok tűntek fel. Ginerva megmutatta Martinnak ősei egykori otthonát, a jégbe zárt Vihar Birodalmat.",[null,["Martin","És hol melegszünk meg?",true]]],
      ["kockak/57-2","Ginerva ujja továbbvándorolt a homokon. Shinra sivatagában olyan forró a levegő, hogy minden lebegni látszik. Oázis alatt azonban csakugyan átfúj a szél.",[null,["Ginerva","Itt már örülnél egy marék hónak!",true]]],
      ["kockak/57-3","Drogonia vulkánjain és Prikoz tűztemplomain túl kigyúltak Arkanória fényei. Martin közelebb hajolt. A fényes város tövében parányi házak sorakoztak. Ott laktak a rabszolgák."]
    ]
  },
  // 58. Lavos és Islandos
  {
    layout: "big",
    frames: [
      ["islandos","Az észak felé vezető úton Martin két apró szigetet talált egymás mellett. Az egyikre napot rajzoltak, a másikra holdsarlót. Az anyja elmesélte, hogy Islandosban van egy part, ahol hiába várják a reggelt.",[["Martin","Ott kössünk ki, ahol a hold van!",true],["Ginerva","Aki ott partra száll, elvész az örök éjszakában.",true]]],
      ["kockak/58-2","A kisfiú gyorsan délre húzta az ujját. A Brothos-óceánon jégbe zárt szigetet talált. A rajzon egyetlen ablak sem világított.",[null,["Martin","Ez is olyan hely, ahonnan nem jön vissza senki?",true]]]
    ]
  },
  // 59. Tengerek és óceánok
  {
    layout: "big",
    frames: [
      ["kockak/59-1","Ginerva elgondolkodott. A hajósok sok mindent meséltek neki a vizekről. Tudta, hol kell jeget kerülgetni a Monstros-tengeren, és hol hajolnak olyan mélyre a pálmák, hogy a leveleik a vitorlát súrolják."],
      ["kockak/59-2","Azt is tudta, hogyan lehet a Kalóz-tengerről egyenesen a sivatagba hajózni. A Sharasy-öböl úgy nyúlik a homokba, mint egy hosszú, kék ujj. De arról a déli szigetről egyetlen hajós sem hozott hírt.",[null,["Martin","Mi volt a neve, mielőtt befagyott?",true]]]
    ]
  },
  // 60. A fővárosok
  {
    layout: "equal",
    frames: [
      ["kockak/60-1","Ginerva a térkép szélére mutatott, ahol a rajzoló megörökítette a világ nagy városait. A kisfiú először a Soras hegyei fölé emelkedő Égtornyot találta meg.",[["Ginerva","Keress egy várost, ahol esténként színesen ragyogtak az ablakok!",true]]],
      ["kockak/60-2","Jégszarv tornyain is megcsillant a fény. De az északi várat Martin már ismerte anyja meséiből. Továbbkeresett.",[null,["Martin","Ez az Icebergek vára. Hol van a másik?",true]]],
      ["kockak/60-3","Limpia képe mellett végre észrevett egy füstölgő hegyet és alatta a színes ablakokat. Ginerva kimondta a város nevét. Hogy aznap mi történt a hegy alatt, azt még ő sem tudta.",[null,["Ginerva","Lávakő. Lavos királynői éltek ott.",true]]]
    ]
  },
  // 61. Négy óra
  {
    layout: "equal",
    frames: [
      ["kockak/61-1","Emlékszel a kapura, amelyről Seneca nem tudott? Ötvenöt évvel Martin kérdése előtt azon a kapun menekült át Lavos népe. Lisa Heart, az első királynő építtette a titkos járatot, hátha egyszer kitör a vulkán.",[null,["Egy őr","A palotáig ér a jég!"]]],
      ["kockak/61-2","A támadás negyedik órájában a nemesek, az iparosok és a mágusok már a hegy gyomrában vártak. Az őrök egyre a palota felé kémleltek. Julia Heart két kislánya még sehol sem volt.",[["Egy őr","Zárjam a kaput?",true],["A társa","Várj! Hallok valamit!",true]]],
      ["kockak/61-3","Amanda futott feléjük két unokahúgával, Kartyval és az ötéves Lorenával. Épp átértek a küszöbön. Lorena még látta, ahogy a jég utoléri a mögöttük futó dajkákat és a katonát.",[null,["Lorena","Amanda néni, a dajkám még kint van!"]]]
    ]
  },
  // 62. A menedék négy szintje
  {
    layout: "full",
    frames: [
      ["barlang","Amanda kézen fogta a kislányokat. A lábuk alatt eleinte csúszott a jég. Aztán a járat befordult a fekete sziklába, s a falra festett apró nyilak mutatták az utat. Lorena egyszer csak megállt. A tenyere alatt meleg volt a kő. Négy szinttel a jég alatt, a vulkán Tűzszívénél otthonra találtak.",[null,["Lorena","Karty, tedd ide a kezed!",true]]]
    ]
  },
  // 63. A Tűz Fészke
  {
    layout: "big",
    frames: [
      ["tuzfeszek","Mire Martin megtalálta Lávakövet a térképen, az ötéves kislányból hatvanéves királynő lett. Lorena Heart a hegy alatt uralkodott. A palota helyett most a Tűz Fészkében állt a trónja, a láva melegénél."],
      ["kockak/63-2","A legmelegebb termeket a régi nemesek foglalták el. A kővájók és a mágusok családjai fent, a jég közelében húzódtak össze. Onnan egy korsó vízért is messzire kellett menni.",[null,["Egy kővájó","Hozd a kendődet is, kicsim. Ma te jössz velem vízért.",true]]]
    ]
  },
  // 64. Élet a láva fényénél
  {
    layout: "big",
    frames: [
      ["gomba","Apa és lánya fénylő gombák között ereszkedtek le a forráshoz. A kislány már nyúlt is az egyik szép, kövér kalap után. Az apja gyengéden lefogta a kezét.",[null,["Az apa","Ezt hagyd itt! Magába szívja a hegy mérgét. Neki köszönhetjük, hogy itt levegőt kapunk."]]],
      ["kockak/64-2","A patak mellett végre találtak ehető sásnyagombát is. Mire megtelt a kosár, sorra kerültek a kútnál. A mágusok jóvoltából a víz sosem fogyott el, mégis csak jegyre adtak belőle.",[["A kislány","Apám, miért csak egy korsóval vihetünk?"],["Az apa","Ennyire szól a jegyünk."]]]
    ]
  },
  // 65. A vasfalók
  {
    layout: "small",
    frames: [
      ["kockak/65-1","Hazafelé furcsa ropogást hallottak. Az apa jól ismerte ezt a hangot. Valaha a bányászok megszelídítettek egy vasfaló állatot, a mauronikot. Olyan gyorsan vájt utat a hegybe, hogy tíz ember alig győzte kihordani utána a követ.",[null,["A kislány","Most is nekünk ás?",true]]],
      ["kockak/65-2","Az apa felnézett. A vasfalók rég megvadultak. Ez itt épp a fejük fölött rágta át a tartógerendát. Az apa felkapta a lányát, és rohant vele, míg újra meg nem látták a lámpásokat.",[["Az apa","Hagyd a kosarat! Fuss!"]],"KRRR…"]
    ]
  },
  // 66. A Felszíni Átok
  {
    layout: "big",
    frames: [
      ["kockak/66-1","Aznap este a kislány azt kérdezte, miért nem költöznek egyszerűen a hegy tetejére. A Felszíni Átok hívei szerint odafent az istenek büntetése várta őket. De Karty és Lorena még emlékeztek egy másik világra.",[null,["Karty","Reggelente egy csík napfény kúszott át a takarómon."]]],
      ["kockak/66-2","A kislány apja már a hegy alatt született. Ő is csak meséből ismerte a napot, mint azok a gyerekek, akik a réges-régi Bukás után nőttek fel. Most rajta volt a sor, hogy meséljen róla.",[null,["A kislány","És ha este kialszik a nap, honnan tudod, hogy reggel újra meggyullad?"]]]
    ]
  },
  // 67. Nemesek a mélyben
  {
    layout: "pair-bottom",
    frames: [
      ["kockak/67-1","Aznap este a kővájó házában elmaradt a vacsora. Mélyen alattuk Lysander Firegate lakomát adott. A vagyonát kimentette a fagy elől, Tűzkapu népét sorsára hagyta. Az ilyen urak ellen lázadtak fel a kővájók és a mágusok.",[null,["Egy kővájó","Mi tartjuk a fejük fölött a hegyet. Miért a mi gyerekeink fáznak?",true]]],
      ["kockak/67-2","Az urak arról vitáztak, mihez kezdjenek a lázadókkal. Solon Blaze hallgatott. Pikkelyein megcsillant a tűz."],
      ["kockak/67-3","A fiatal Dorothy Nag sem szólt bele a vitába. Fönt a kővájó belekezdett a mesébe egy városról, ahol hajnalban halárusok kiáltoztak."]
    ]
  },
  // 68. Frosta örökösei
  {
    layout: "pair-bottom",
    frames: [
      ["kockak/68-1","Messze a hegytől Martin még egy utolsó kérdést tartogatott. Egészen az északi erdőig követte anyja útját. Ginervának eszébe jutott az apja és a két kisöccse, akiktől huszonkét éve búcsúzott el.",[null,["Martin","Anyám, kik várnának rád, ha most hazamennél?",true]]],
      ["kockak/68-2","Ginerva sorra vette a testvéreit. Radaous, Paulina, Sirsi… Mire Dregonhoz és Rikardhoz ért, Martin már aludt."],
      ["kockak/68-3","Rhineris nevét már csak suttogta. A húga annyi idős volt a búcsúzáskor, mint most az ikrei. Ginerva betakarta Martint, és a térképet nyitva hagyta Frostánál.",[null,["Ginerva","Mindkét helyen otthon vagyok, kicsim.",true]]]
    ]
  }
];
