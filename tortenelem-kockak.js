'use strict';

// Kép, elbeszélés, beszéd (jobb oldali szöveg vagy [bal, jobb]), hanghatás.
const historyPanels = [
  // 1. A Bukás
  {
    layout: "high",
    frames: [
      ["bukas","Először a kövezet mozdult meg a lábuk alatt. Aki kiért a házak közül, a kikötő felé futott. Onnan már szembejöttek vele az emberek.","","KRRUMM!"],
      ["kockak/01-2","A hullám átcsapott a falakon. A hegyekből izzó láva indult a város felé. Egyetlen útjuk maradt. Lefelé.","A kezem! Fogd meg a kezem!"],
      ["kockak/01-3","A föld alól még sokáig hallották az omlást. Mire csend lett, egyetlen ház sem állt odafent.","Foglak. Most már foglak!"]
    ]
  },
  // 2. Az első virág
  {
    layout: "equal",
    frames: [
      ["kockak/02-1","Ötezer éven át nemzedékek születtek és haltak meg anélkül, hogy látták volna az eget. Aztán valaki felkapaszkodott a barlang szájáig.",["Mi van odakint?"]],
      ["virag","A fény úgy elvakította, hogy négykézláb tapogatózott tovább. Az ujjai valami puhát érintettek.","Gyertek! Itt már virág is nő!"],
      ["kockak/02-3","Kétezer év múlva a völgyekben már vásárt tartottak. Ugyanott, ahol az első vándorok letették a málhájukat, falvak álltak."]
    ]
  },
  // 3. Szent Meredy
  {
    layout: "low",
    frames: [
      ["kockak/03-1","Erdőségben kiszáradtak a kutak. A próféták esőt ígértek a falunak, ha áldozatot hoz. A legszegényebb ház lányát, Meredyt választották.","És ha holnap se esik?"],
      ["kockak/03-2","Az apja annyit ivott, hogy észre sem vette, amikor elvitték a lányát. Meredy a máglyán felsikoltott. A lába alatt megremegett a föld.","Apa! Ébren vagy? Apa…"],
      ["meredy","Az első esőcseppek a hamuba hullottak. Mire a falu népe fel mert nézni, a lány, akit elégettek, istennőként állt előttük.","Ne áldozzatok többé! Szeressétek egymást!"]
    ]
  },
  // 4. A sötétség királya
  {
    layout: "equal",
    frames: [
      ["kockak/04-1","A lelkek világában Meredy beleszeretett egy elesett hadúrba. A férfi még holtában is újra meg újra megvívta az utolsó csatáját.",["Itt vagyok. Nézz rám!","Még hallom őket."]],
      ["kockak/04-2","Meredy a máglya után sokáig maga is arról álmodott, hogy megfizetnek azok, akik bántották.","A nevemet kiáltják. Mit mondjak nekik?"],
      ["kockak/04-3","A hadúr nem tudott lemondani a bosszúról. Mire a sötétségből újra előlépett, Sataynak hívták. Meredynek azzal kellett háborúba szállnia, akit szeretett.",["Hogy vége a harcnak.","Neked talán."]]
    ]
  },
  // 5. Ozyak, a nagy varázsló
  {
    layout: "low",
    frames: [
      ["kockak/05-1","Az istenek háborúja már az embereké is volt. A hadvezérek Meredy nevében foglaltak el városokat, a pusztításért pedig Satayt okolták. Egy éjjel lángcsóvák szelték át az eget."],
      ["kockak/05-2","A becsapódó kövek felhasadtak, és a repedésekben színes fény gyúlt. Aki kiemelt egy rúnát a törmelékből, puszta kézzel parancsolhatott az elemeknek.","Mester… ég a kezem! És nem fáj!"],
      ["ozyak","Ozyak egyesítette a rúnákat, és tanítani kezdett. Amikor azzal vádolták, hogy az istenektől lopta az erejét, bezárta az ajtót. Odabent folytatódott az óra.","Lassan nyisd szét az ujjaid. Most te vezeted a lángot."]
    ]
  },
  // 6. A bajnokok kora
  {
    layout: "big",
    frames: [
      ["bajnokok","Ozyak rég halott volt már, de a tanítványai ezreket tanítottak meg tüzet gyújtani a semmiből. Egy nap fehér tollak szálltak az iskolaudvarokra. Meredy megnyitotta az égi palota kapuit.","Miért jönnek le mind az égből?"],
      ["kockak/06-2","A bajnokok aranyvértben érkeztek. Az istennő megérezte, hogy Satay támadni fog. A mágusok alig értek a hegyekhez, amikor a sziget megrepedt a lábuk alatt.","A hegyek elé! Nézzétek a földet, már reped!"]
    ]
  },
  // 7. A lángoló lovag
  {
    layout: "small",
    frames: [
      ["kockak/07-1","A hasadékokból lidércek törtek elő. Ezer év és milliónyi élet múlt el, de Limpia fölött még mindig Meredy kardja villant Satay vörösen izzó lándzsáján.",["Melyikükért halunk meg ma?"]],
      ["lovag","Északról egy lovag vágtatott közéjük. Megszerezte Meredy univerzumkardját, majd a saját testébe döfte. Mindkét istent magába zárta. Az égi seregek hiába vártak újabb parancsra.","Egyikükért sem. Add ide a kardot, Meredy!"]
    ]
  },
  // 8. A Sötét Csillag
  {
    layout: "pair-top",
    frames: [
      ["kockak/08-1","Tizenkét bajnok maradt a földön. Egy évszázadon át az embereken torolták meg Meredy elvesztését."],
      ["kockak/08-2","A mágusok sorra elestek. A Sötét Csillag tagjai a Holt Sziget hasadékaiban kerestek új erőt.",["Hallod? Dobog."]],
      ["titan","A mélyben olyan mágiára leltek, amilyet egyetlen rúna sem adhatott. Egyikük nőni kezdett. Mire felegyenesedett, egyenesen a bajnok szemébe nézett.","Az az én szívem."]
    ]
  },
  // 9. A mennyei városok
  {
    layout: "big",
    frames: [
      ["kockak/09-1","A titánokkal vívott háborúban királyságok tűntek el, a mágusok markában porrá omlottak a rúnák. A győztes bajnokok betömték a hasadékokat, majd felépítették Limpiát, Oázist és a Vihar Birodalmat."],
      ["kockak/09-2","Az égiek még emlékeztek, mire képes egy ember, ha mágiához jut. A kapuknál két kőlándzsa zárta el az utat. A lévák őrködtek.","Innen egy lépéssel se tovább, ember!"]
    ]
  },
  // 10. A sárkánykirálynő
  {
    layout: "big",
    frames: [
      ["kockak/10-1","Egy reggel ragyogó lábnyomok vezettek át a réten. Az utolsó nyomban egyetlen virág maradt. A szirmok közül szárnyra kelt az első sárkány, és a rét árnyékba borult.","","GRRÁÁÁ!"],
      ["kockak/10-2","A királynő hangjára felébredt a mágia. Emberek ezrei nyitották ki ámulva a tenyerüket. Az erdők mélyén új népek ébredtek.",["Te is hallottad?","Még most is énekel bennem."]]
    ]
  },
  // 11. Elyra szerelme
  {
    layout: "small",
    frames: [
      ["kockak/11-1","A mágia bő termést hozott. A bajnokok segítettek felépíteni a királyságokat, de templomaik kapuit zárva tartották. Egyikük, Elyra, egyre gyakrabban szökött le az emberek közé."],
      ["elyra","Egy Valestera felé tartó hajó fedélközéből nevetés szűrődött fel. Elyra lement, hogy megnézze, ki ilyen mulatságos. Rioderos Valkűrnek hívták. Mire a zene elhallgatott, egymásba szerettek.",["Táncolsz velem?","Csak ha nem lépsz a lábamra!"]]
    ]
  },
  // 12. A tiltott házasság
  {
    layout: "equal",
    frames: [
      ["kockak/12-1","A Völgy fölött titokban esküdtek egymásnak hűséget. A lévák kapujánál Rioderos megtorpant. Elyra megszorította a kezét.",["Itt még visszafordulhatok.","Akkor én is megyek veled."]],
      ["kockak/12-2","Így lépett be az első ember az Isteni Birodalomba. Öt bajnok szentnek tartotta a frigyet, hatan a férfi távozását követelték.",["Egy embert hoztál ide?!","A férjemet."]],
      ["kockak/12-3","A vita hevében Israfel kardot rántott. Fivére, Seraphius holtan rogyott össze. Elyra a férjével és öt testvérével Thundrielbe menekült.","Seraphius! Mit tettem…"]
    ]
  },
  // 13. A bajnokok bukása
  {
    layout: "small",
    frames: [
      ["kockak/13-1","Thundrielben szobrot emeltek Seraphiusnak. Járt és beszélt, akár az élő. Elyrának már négy gyermeke volt, amikor egy éjjel a testvérei rájuk törtek. Négy bajnokot álmában öltek meg.",["Elyra, ébredj! Fogd a kicsiket, siess!"]],
      ["thundriel","Rózsa sírva rázta fel a húgát, és futni hagyta a családot. Israfel villámaira Kyriel tűzzel felelt. A két fivér egymás kezétől esett el, a hegy pedig ráomlott az alattuk menekülőkre.","","KRAKK!"]
    ]
  },
  // 14. Elyra esküje
  {
    layout: "equal",
    frames: [
      ["kockak/14-1","A romok közt az apja szorította magához a kisfiút. Sinarsa néhány karcolással megúszta. Lena és Raelnor a sziklák alatt maradt.","Uther megvan! Lena? Raelnor?"],
      ["kockak/14-2","Luminiel hiába próbálta meggyógyítani Elyrát. A haldokló megeskette három testvérét, hogy soha többé nem ártanak egymásnak.","Vigyázz a népünkre! Ha Uther felnő, övé a Vihar trónja."],
      ["kockak/14-3","Elyra a férje fejére tette a kezét. Rioderos bőrén fény futott végig. Mindaz az erő, ami addig Elyráé volt, most benne élt tovább.",["Elyra… még egy táncot. Kérlek."]]
    ]
  },
  // 15. A Valkűrök kora
  {
    layout: "small",
    frames: [
      ["kockak/15-1","Limpia kapui szélesre tárultak. Amikor I. Ranekton Valkűr leült a márványtrónra, Rózsa aranykoszorút tett a fejére. A másik két bajnok hazatért."],
      ["korona","Ranekton minden mozduló árnyékban Elyrát kereste. Gyermekeitől is elfordult. Rózsa tanította meg őket harcolni és uralkodni. Amikor a király önkezével véget vetett életének, a lányára szállt a korona.","Rózsa… apa ma sem jön?"]
    ]
  },
  // 16. A „vajkirályné”
  {
    layout: "small",
    frames: [
      ["kockak/16-1","A huszonöt éves Rioderos királyné alig tudott nemet mondani. A háta mögött már „vajkirálynénak” hívták. A helytartók is próbára tették.",["Mit kérnek még tőlem?","A koronádat, felség."]],
      ["kockak/16-2","Rózsa és a mesterek felállították az aranyhadsereget. A királyné mindkét fia az élén akart lovagolni. Így amikor Rioderos betöltötte a nyolcvanat, a lánya, Sinarsa fejére került a korona."]
    ]
  },
  // 17. Hit és máglyák
  {
    layout: "pair-bottom",
    frames: [
      ["kockak/17-1","Sinarsa falat emeltetett a Völgy köré. Fia, Federick esténként Rózsa minden szavát lejegyezte. A feljegyzéseket hamarosan kötelező volt olvasni. Aki más hitet vallott, üldözötté vált."],
      ["kockak/17-2","A király felesége, Abraron szektát alapított. Máglyákat gyújtatott, majd a saját férjét és két fiát is megölte.","Add ide a fiamat!"],
      ["kockak/17-3","Amikor Gonadonért jött, Rózsa az útjába állt. Karjába kapta a fiút, és kimentette a lángok közül.",["Hunyd be a szemed, Gonadon. Én viszlek."]]
    ]
  },
  // 18. A forradalom
  {
    layout: "big",
    frames: [
      ["forradalom","Gonadon egész uralkodását arra áldozta, hogy felszámolja anyja szektáját. Mire sikerült, a mágusbirodalmak már fegyverben álltak. A háborút fia, Dioparta örökölte.","És ki ül majd a helytartó székébe?"],
      ["kockak/18-2","Dontos oroszlánarcú harcosai mellé felsorakoztak Erdőség lényei. Az égből Soras csapatai ereszkedtek közéjük. Az Ezüst Rend nefilinjeivel együtt elűzték Limpia helytartóit.","Elég volt Limpiából! Mi választjuk meg a királyainkat!"]
    ]
  },
  // 19. A gyermek király békéje
  {
    layout: "equal",
    frames: [
      ["kockak/19-1","Közel fél évszázada tartott a háború, amikor Dioparta elesett Dontosban. A porból kiemelkedő holttesthalmokról nevezték el a Vér és Csontok Csatáját."],
      ["kockak/19-2","Dioparta házasságon kívül született kisfia maradt az utolsó Valkűr. II. Ranekton négyévesen ült a trónra.",["Ha béke lesz, apa is hazajön?"]],
      ["kockak/19-3","Rózsa és a tanácsok két évig tárgyaltak. A béke aláírásával a birodalmak maguk választhattak királyt. Azóta ettől a naptól számítjuk az éveket.","Bárcsak hazajönne, kicsim."]
    ]
  },
  // 20. Lavos születése
  {
    layout: "low",
    frames: [
      ["kockak/20-1","Amikor Drogonia nemesei egymásnak estek a hatalomért, Lisa Heart a tenger felé fordult. Népével hajóra szállt. Délre tartottak, egy füstölgő sziget felé. Lavos partján a talpuk alatt is forró volt a kő.","Itt akarsz kikötni? Még a part is füstöl!"],
      ["kockak/20-2","Lisa itt kereste meg a helyet, ahol új otthont építhettek. Fekete vasból emelték Lávakő falait. Éjjel a színes üvegablakok fénye messze kivilágított a tengerre.",["Gyújtsatok fényt minden ablakban. Találjanak haza!"]],
      ["kockak/20-3","Drogonia összes sárkánymágusa közül csak a Heartok őrizték a főnix tüzét. Amikor egy királynő átadta a trónt a lányának, a láng is gazdát cserélt.",["Nyújtsd a kezed, kislányom.","Úgy dobog, mint a szíved."]]
    ]
  },
  // 21. Az örökösödési háború
  {
    layout: "equal",
    frames: [
      ["kockak/21-1","Zodiac addig akart lecsapni Lavosra, amíg a tűzmágusok kevesen voltak. Húga, Rhineris inkább Aqrabát kötötte volna a paktumhoz.",["Ma még legyőzhetjük Lavost!","És ki védi meg a partot Aqrabától?"]],
      ["kockak/21-2","III. Ranekton mindkét testvérének nemet mondott. Zodiac börtönbe záratta a királyt. Rhineris elmenekült, de terveinek híre eljutott Aqrabába.","Egyikőtök sem viszi háborúba a népemet!"],
      ["kockak/21-3","A cápák egészen a Völgyig törtek. Zodiac visszaverte őket, de elesett. Egy év után újra kinyílt Ranekton cellája.","Felség… szabad vagy. Zodiac elesett."]
    ]
  },
  // 22. A béke kora
  {
    layout: "small",
    frames: [
      ["kockak/22-1","A Völgyben négyszázharmincegy békés év következett. Az udvarban egy időre elég volt egy újszülött neve ahhoz, hogy mindenki ugyanarról suttogjon. Torus király felesége fiút szült. A kicsit Federicnek nevezték el.",["Federic?","Csitt! A király is itt van."]],
      ["festmeny","Éppen úgy, ahogy a király fivérét hívták. Az orvosok ismerték a titkot. A gyermek apja valóban Federic volt. A szóbeszéd ellenére II. Federic nyolcvankét évig uralkodott. Festő felesége mellett nőtt fel két lányuk, Johanna és Rhoneris."]
    ]
  },
  // 23. A páncélos királynő
  {
    layout: "big",
    frames: [
      ["johanna","Johanna éppolyan biztos kézzel forgatta az ecsetet, mint a kardot. Amikor eljött az ideje, hogy őt magát örökítsék meg, az udvarhölgy már nyitotta is a ruhásszekrényt.",["Melyik ruhádat hozzam?","A vértemet. Így ismer a népem."]],
      ["kockak/23-2","Előtte egyetlen királynő sem járt vértben. Johanna a trónon is magán tartotta a páncélját. Halála után fehér márványból faragták ki az alakját, és a valódi vértjét szegezték rá.","Óvatosan a vérttel. Még ott a horpadás a vállán."]
    ]
  },
  // 24. Négy lány és egy fiú
  {
    layout: "equal",
    frames: [
      ["kockak/24-1","Leila Thodor négyszer szült lányt Danzoo királynak. Amikor ötödször fiú született, a király törvénybe foglaltatta, hogy a fiú megelőzi a nővéreit.",["Anyám, most már ő az idősebb?"]],
      ["kockak/24-2","Jahris trónra lépett. Keletről Arkanória új találmányainak híre érkezett. A mesterek egyre nyugtalanabbul figyelték a várost.","Felség, nézd meg, mit építenek keleten!"],
      ["kockak/24-3","A király közben újabb lakomát rendelt. Mire a kincstár kiürült, egyik fia elesett, a másik már öreg volt, és fél szemére vak.",["Majd holnap. Ma még táncolunk!"]]
    ]
  },
  // 25. Kegyetlen uralkodók
  {
    layout: "small",
    frames: [
      ["kockak/25-1","Hideran katonái apja nyomát járták. Ahol Jahrisnak házasságon kívül gyermeke született, ott az új király parancsára megölték a féltestvérét. Az évi találkozókon üres maradt a király széke. Már csak „szellemnek” hívták."],
      ["kelyhek","Végül a saját családjában akadt, aki mérget adott neki. Lánya, II. Sinarsa a palotában ártatlanokat kínoztatott. Odalent a Völgyben járvány tört ki. Mire gyógyítókért küldött, a kór átjutott a palota kapuján. A királynő is belehalt."]
    ]
  },
  // 26. A Völgy foglyai
  {
    layout: "equal",
    frames: [
      ["kockak/26-1","Anyja halála után Hidas átkelt az északi kontinensre. Ozyak óta háborúztak ott a mágusok az emberekkel. Jégszarv urai megmutatták a királynak a táboraikat.","Miért zártátok be őket?"],
      ["kockak/26-2","A foglyok éhesen dolgoztak. Hidas szövetséget kötött az őreikkel, majd hazatért, és lezáratta a Völgy egy részét.","Aki nem tud varázsolni, azt vigyétek a Völgybe!"],
      ["kockak/26-3","Százezrek haltak meg. A Mágus Tanács először fordult Limpia ellen. Hidas őket is rászedte, Rózsa pedig a Vihar Birodalomba menekült.","Az öcsém még odabent van!"]
    ]
  },
  // 27. Lavos támadása
  {
    layout: "big",
    frames: [
      ["leona","Lavosban ugyanúgy megbecsülték azt is, aki egy szikrányi tüzet sem tudott ébreszteni. Amikor a Völgy híre eljutott Leona Hearthoz, a királynő felszállt a fellegvárhoz. A tűzmágusok követték. A vár lángra kapott, Hidas odaveszett a főnix tüzében.","Törd át a falat! Még vannak odabent!"],
      ["kockak/27-2","Hiába kémlelték az eget az őrök. Délről egyetlen szövetségesük sem jött. Leona csak Rózsa érkezésekor fordult vissza. Mire hazaért, már új szövetséges várta. Dontos kilépett a paktumból, és Lavos mellé állt.",["Leona, elég! Hidas halott!"]]
    ]
  },
  // 28. Az első Hold
  {
    layout: "pair-top",
    frames: [
      ["kockak/28-1","Amikor a tűz kialudt, Hidas legkisebb lányát ültették a trónra. Sierra még gyerek volt.","Elengedhetem őket?"],
      ["kockak/28-2","Az első parancsot a mellette álló férfi adta ki. Horthy Lurthea herceg Sierra nevében kormányzott.","Nyissátok ki a kapukat! Engedjétek haza őket!"],
      ["kockak/28-3","Őt nevezték először Holdnak. Horthy a kínzást is betiltotta. Sierra felnőtt, és újjáépíttette a palotát. Mire az utolsó kő is a helyére került, a Völgyben már kenyérre sem telt.","Szép lett a palota. Mennyi ma a kenyér?"]
    ]
  },
  // 29. A Valkűrök sötét kora
  {
    layout: "pair-bottom",
    frames: [
      ["ehezes","Fodor újabb sereget küldött Dontos ellen. Lavos tűzmágusai felégették az egyiket a másik után. Otthon a kenyérért egyre hosszabb sorok kígyóztak.","Tegnap még itt állt előttem egy asszony a kisfiával."],
      ["kockak/29-2","Az éhezőket járvány vitte el. Fodor milliókat élt túl.","Már nem jönnek."],
      ["kockak/29-3","Fia, Rod hatvanöt évesen örökölt. Négy évvel később már a halálos ágyán feküdt. Legfiatalabb öccsére, Robertre hagyta a trónt.","Robert… ülj közelebb."]
    ]
  },
  // 30. A fekete fagy
  {
    layout: "small",
    frames: [
      ["kockak/30-1","Robert idején lassan újra megteltek a piacok. A király békét ajánlott Dontosnak és Lavosnak. Délen még emlékeztek Fodor katonáira. A válasz váratott magára. Eközben Razendén egy ismeretlen jégmágus lebegett a Vihar Birodalom fölé."],
      ["fagy","Alatta lassan elsötétült a hó. Mire Rózsa a magasba emelkedett, a fekete jég végigfutott a vidéken. A Lurtheák királyságából egyetlen ember sem jutott ki vele. A vidék azóta a fekete fagy nevét viseli."]
    ]
  },
  // 31. Az aranykor
  {
    layout: "big",
    frames: [
      ["akademia","Oberion azzal kezdte uralkodását, hogy elbocsátotta a mestereket, akik a rokonságuknak köszönhették a széküket. Az utódaikra már a Völgy újjáépítése várt. A király száz évre békét kötött Dontosszal és Lavosszal."],
      ["kockak/31-2","A Kolosszus Akadémia, a világ legnagyobb varázsiskolája megnyitotta kapuit. A húszéves Mangus már átvehette volna a trónt. Holdként mégis apja mellett maradt, s mire király lett, maga is megöregedett.",["Miért nem ülsz a helyemre?","Innen jobban látom, mit csinálsz."]]
    ]
  },
  // 32. A jégharcok
  {
    layout: "equal",
    frames: [
      ["kockak/32-1","Arkanória sokáig rejtőzött. Amikor legyőzte a sárkányok birodalmát, II. Oberion támadásra készült. A Helas-tenger útját állta."],
      ["jeg","Fia, Valtiel egy északi küldetésen elvesztette a lábát. Egy farkas tépte le. Mégis visszatért, hogy megvívja a jégharcokat. Győzött.",["Felsegítselek, uram?","Csak a kengyelt tartsd."]],
      ["kockak/32-3","Az utolsó párbajt már csak nézhette. Ikerfiai egymás ellen vontak kardot. Egyikük sem élte túl.",["Fiúk! Le a karddal!"]]
    ]
  },
  // 33. Az őrült uralkodók kora
  {
    layout: "equal",
    frames: [
      ["kockak/33-1","Samantha nőkre bízta a tanácsot és a sereget. Hogy lánya örökölhessen, saját fiait is megölte. Az éhező Aqrabának csak akkor ígért segítséget, ha királya térdet hajt.","Egyetlen térdhajtás. Ennyit ér a néped kenyere?"],
      ["kockak/33-2","A válasz hajókon érkezett. A cápák kifosztották a Völgy magtárait, és a gyerekeket is magukkal hurcolták.",["Anya! Itt vagyok!"]],
      ["kockak/33-3","Rózsa az aranyhadsereggel ment utánuk. Mire a gyerekek újra a szüleik karjában voltak, Aqraba királya térden állt.","Hallom a hangod! Ne engedd el a kezem!"]
    ]
  },
  // 34. Az utolsó bál
  {
    layout: "pair-top",
    frames: [
      ["kockak/34-1","Rebeka a koronával együtt egy meghódított szigetet örökölt. Sokkal szívesebben rendezett bált, mint hadjáratot.","Még egy táncot!"],
      ["kockak/34-2","Aki a kincstár ügyében jött, azt férjéhez küldte. Benjamin Lurtheát nevezte ki Holdnak.",["Felség, a kincstár…"]],
      ["kockak/34-3","A Vihar egykori urai újra a trón közelébe kerültek. Egy este tánc közben a zene fölött éles reccsenés hallatszott. A terem csillárja lezuhant. Rebeka alatta maradt.","","RECCS!"]
    ]
  },
  // 35. Az Anyák rendje
  {
    layout: "big",
    frames: [
      ["kockak/35-1","Rebeka fia, Xaradir a régi feljegyzésekben olyan birodalomra talált, amelyben a déli királyságok is a Valkűröket szolgálták. A templomokat az Anyák rendjére bízta, a mágia prófétáit Drogoniába küldte.","Apám, valaha dél is a miénk volt?"],
      ["kockak/35-2","Dél mégsem hajtott fejet előtte. A király, aki apái birodalmát akarta visszaszerezni, végül egy jóslatot hagyott a fiára.","Ha meggyengül a házunk, fiam, északról a jég jön értünk. Délről a tűz."]
    ]
  },
  // 36. A mérgezett lakoma
  {
    layout: "big",
    frames: [
      ["kockak/36-1","III. Oberion már egy elkapott pillantásban is árulást látott. Saját feleségét is máglyára küldte. Amikor Rózsa azt hazudta neki, hogy Meredy elfordult tőle, megmérgezte a palota élelmét.","Rózsa… Meredy is elhagyott?"],
      ["kockak/36-2","A lakájok, a mesterek, a család és a király is ugyanabból az ételből ettek. Mire elcsendesedett a palota, már csak egy pólyás gyerek sírása hallatszott. Rózsa nevelte fel a kicsit.","Csak sírj, kicsim, hogy megtaláljalak!"]
    ]
  },
  // 37. Az univerzumkard
  {
    layout: "small",
    frames: [
      ["kockak/37-1","A gyermekből király lett. Éjjelente Anadeon ugyanazt álmodta. Visszatér a gonosz, ő pedig hiába keresi, ki állhatná útját. Egy reggel Rózsához fordult.","Rózsa… Mi lenne, ha megkeresnénk a lovag kardját?"],
      ["kard","Együtt találták meg az erejét vesztett univerzumkardot. Anadeon a trón fölé függesztette. Odakint már a Valkűrök távozását követelte a tömeg.",["Próbáltam, Anadeon. Néma.","Akkor legalább lássák."]]
    ]
  },
  // 38. Három bajnok
  {
    layout: "pair-bottom",
    frames: [
      ["kockak/38-1","Anadeon váratlan halála után lánya, Ishara került a trónra. Amikor Aqraba fellázadt, anyja a gyerekkirálynő helyett akart válaszolni.",["Majd én felelek nekik, anyám. Aqraba szabad."]],
      ["kockak/38-2","Észak és dél támadásra készült. Rózsa két testvérével tért vissza. Három bajnok láttán a seregek megálltak."],
      ["kockak/38-3","II. Xaradir megőrizte a békét. A saját palotájában közben a Lurtheák a trónjára pályáztak."]
    ]
  },
  // 39. A Szabadítók
  {
    layout: "low",
    frames: [
      ["kockak/39-1","Baldir hazahozatta gyerekeit az Akadémiáról. A várban tanultak tovább. Odakint a Szabadítók nemeseket öltek, pénzüket és gyógyszereiket a szegényeknek adták.","A gyógyszert vidd el anyádnak!"],
      ["kockak/39-2","Egy nap Baldir kiállt a nép elé. Még beszélt, amikor a tömegből valaki robbanótölteteket hajított az emelvényre.","","BUMM!"],
      ["erkely","A király ott halt meg azok előtt, akik összegyűltek, hogy hallják a hangját. Utódai már csak a palota erkélyéről szóltak a néphez.","Közelebb, felség! Innen nem hallunk!"]
    ]
  },
  // 40. A lévák ébredése
  {
    layout: "high",
    frames: [
      ["leva","Armin tizenhét évesen, polgárháború közepén kapta meg a koronát. Az aranyhadsereg leverte a felkelést, de a Szabadítók újra gyülekezni kezdtek. Rózsa kitárta a karját.","Lévák! Hagyjátok el a kaput!"],
      ["kockak/40-2","A kapuknál kő csikordult kövön. Az ősi lévák elindultak a városon át. A gólemek attól fogva a nemesek házait őrizték. Az Ezüst Rend városában hiába várták a segítséget.","Hát hozzánk ki jön?"],
      ["kockak/40-3","Mire Limpia serege odaért, Vasszakáll romba döntötte a várost. A hadvezért végül a Mágus Tanács segítségével fogták el."]
    ]
  },
  // 41. Az elmaradt frigy
  {
    layout: "small",
    frames: [
      ["kockak/41-1","Ariella Heart királynő olyan ajánlattal kereste meg Jirsha Valkűrt, amilyet még senki sem tett Lávakőből. Az udvarban már az esküvő gondolata is riadalmat keltett.","Végy feleségül! Együtt uralhatjuk Lávakövet és Limpiát."],
      ["kockak/41-2","A mesterek csapdát sejtettek. A Lurtheák közbeléptek, s az oltárnál már Oriena Lurthea állt Jirsha mellett. Két gyermeket temettek el, mire Horus megszületett. Ő viselte utoljára a Valkűr nevet a trónon.","Jirsha… nézz rám, kérlek."]
    ]
  },
  // 42. A dinasztia utolsó éjjele
  {
    layout: "big",
    frames: [
      ["mereg","Horus felesége, Annabella, értett a mérgekhez. Egyszerre mindig csak keveset adott a férjének. Idővel a király mindenre rábólintott. A törvényt is átíratta, így mind a négy lányuk a Lurthea nevet kapta.",["Miért nem a nevemet írták oda?","Hagyd csak, kedvesem. Idd meg."]],
      ["kockak/42-2","Egy éjjel Annabella párnát szorított férje arcára. Mire felkelt a nap, lánya ült a trónon. Rózsa csak úgy hagyta nála a koronát, ha megtartja az Elyrának tett esküt.","Előbb az esküt, gyermekem. Aztán a koronát."]
    ]
  },
  // 43. Elizabeth beszéde
  {
    layout: "high",
    frames: [
      ["kockak/43-1","A palota előtt a tömeg azt követelte, hogy a saját soraiból választhasson vezért. Elizabeth kiállt eléjük.","Emlékezzetek Johannára! Páncélban szolgálta a népét!"],
      ["kockak/43-2","Sorolni kezdte a Valkűrök bűneit, aztán egy névnél megállt. A régi uralkodóház királynőjét választotta példaképének. Az ő szobra előtt hajtott fejet."],
      ["kockak/43-3","Elizabeth bosszút esküdött észak, dél és Aqraba ellen. Idősebb fia, Foribius akkor még mellette állt. Hamarosan neki kellett beváltania az ígéretet.",["Hallottad, fiam, mit ígértem?","Minden szavadat."]]
    ]
  },
  // 44. Erdőség lángokban
  {
    layout: "small",
    frames: [
      ["kockak/44-1","Foribius hónapok óta ostromolta Dontost. Alighogy az oroszlánkirály térdet hajtott, a homokon végigsöpört Lávakő tüze. Együtt menekült a győztes sereg és a nép, amelyet az imént győzött le.","Kelj fel! Futni még tudsz?"],
      ["haboru","A vörös páncélosok Erdőség felé fordultak. Az arany és az ezüst hadsereg évekig tartóztatta fel őket. Egész varázslényfajok tűntek el a rengetegből. Ekkor kötöttek ki az északi hajók.",["Húzd fel a lovamra!"]]
    ]
  },
  // 45. Jég a márványtrónon
  {
    layout: "equal",
    frames: [
      ["kockak/45-1","Richard Iceberg egyetlen flottába gyűjtötte Frosta egymással vetélkedő törzseit. A nyílt vízen a hajók kétfelé váltak. A parton senki sem tudta, mekkora sereg közeleg.","Hová tűnt a flotta másik fele?"],
      ["kockak/45-2","Az egyik hajóhad az Ezüst Rend földjén kötött ki. A másik előtt már ott magasodtak Limpia falai. Mire Foribiushoz elért a hír, Richard elfoglalta a palotát.",["Nézz a fellegvárra. Már ott vannak."]],
      ["kockak/45-3","Egyedül a szolgáknak kegyelmezett. A márványtrónra jég fagyott. Foribius a sagari erdőbe hívta megmaradt katonáit. A fák fölött sárkányszárnyak suhantak el."]
    ]
  },
  // 46. A vérszerződés
  {
    layout: "small",
    frames: [
      ["kockak/46-1","A sagari mezőn három sereg csapott össze. A támadásra készülő cápakirály visszafordult. Egyedül az északiak jege bírta Lavos tüzét. Foribius egyenesen az ellenség királyához vágtatott.",["Richard! Meddig tart a jeged?","Tovább, mint a sereged. Mit adsz érte?"]],
      ["alku","Richard kezet nyújtott. Együtt visszaszorították Lavost. Az alkuval a még meg sem született gyermekeik sorsát is eldöntötték.","Elveszem a lányod. Utánam minden örökösöm Frostából házasodik!"]
    ]
  },
  // 47. Az eskü ára
  {
    layout: "pair-bottom",
    frames: [
      ["kockak/47-1","A békét Lavosszal levélben kötötték meg. A sagari alkuhoz viszont Foribiusnak személyesen kellett megjelennie. Már idős ember volt, amikor oltár elé vezette Lívia Iceberget. Három fiuk született."],
      ["kockak/47-2","Torus gyerekkora óta hallgatta, hogyan foglalta el nagyapja a palotát. Egyvalamit sehogy sem értett.","Elvette apám trónját. Miért ő választ nekem feleséget?"],
      ["kockak/47-3","Torus mégis állta apja szavát. Frosta királya egy emberi házból választott neki társat. Julia Volumber lett a királyné.","Mert apád azon a mezőn a te szavadat is adta."]
    ]
  },
  // 48. Volis Lurthea
  {
    layout: "pair-bottom",
    frames: [
      ["kockak/48-1","Volis leverte a kiskirályok lázadásait, és békét hozott Erdőségbe. Északot kötötte a paktum, de a cápák és a főnixek bármikor újra támadhattak."],
      ["kockak/48-2","Amikor az utolsó kiskirály is letette elé a kardját, Volis felkereste Rózsát. Ezúttal ő kért szívességet.","Add nekem azt az erőt, amit Elyra adott a szerelmének!"],
      ["kockak/48-3","Rózsa végül engedett. Margaret az udvarról nézte, hogyan készíti fel férje a fiaikat a háborúra.","Még egyszer, fiúk. Anyátokra ne nézzetek!"]
    ]
  },
  // 49. Seneca Lurthea
  {
    layout: "big",
    frames: [
      ["kockak/49-1","Volis halála után a tízéves Magnus a Völgy trónjára ült. Ivan lett a Hold. A koronát a tizenkilenc éves Seneca elé vitték. Apja többé nem emelhetett rá kezet, de a palotában minden rá emlékeztette.","Vigyétek ki a székét. Azt is."],
      ["kockak/49-2","Seneca évtizedeken át készült Lavos elpusztítására. Julia Heart tárgyalást kért. Frosta követei egy jégmágust hoztak, aki még ismerte Ozyak rúnáit.",["Mit feleljünk Juliának?","Hívjátok be az északit."]]
    ]
  },
  // 50. Lavos végzete
  {
    layout: "low",
    frames: [
      ["kockak/50-1","Dontosban tudták, mi készül. Mégsem küldtek hírnököt régi szövetségesükhöz. Julia Heart az utolsó pillanatig várt a válaszra.","Ha követ jön, rögtön vezessétek elém!"],
      ["kockak/50-2","Jég és villám csapott Lávakőre. A város már omladozott, amikor a jégmágus letérdelt, és tenyerét a földre szorítva felszabadította az utolsó rúna erejét.",["Elég! Téged is elér!"]],
      ["lavos","A fagy őt is elérte. Milliókkal együtt Seneca fivére, Ivan és elsőszülött fia, Otto is a jégben maradt. A hegy alatt ekkor még nyitva állt egy kapu."]
    ]
  },
  // 51. Aqraba bukása
  {
    layout: "low",
    frames: [
      ["kockak/51-1","Harminckét évvel később Walter Forjd feleségét és lányát megmérgezték. A cápakirály Limpiát gyanúsította. Sereget gyűjtött Seneca ellen.","A lányom is evett belőle?"],
      ["kockak/51-2","Seneca megelőzte. Óriási fehér farkason vezette az aranyhadsereget Aqraba vizeire. A két király órákig küzdött a romok között.",["Walter! Ki mondta, hogy én voltam?"]],
      ["szigony","Az aranyszigony átjárta Walter szívét. Utolsó erejével Seneca oldalába mart. Vörös és kék vér folyt össze a kövön. A királyok egymásra rogyva haltak meg."]
    ]
  },
  // 52. Esküvő a hóban
  {
    layout: "big",
    frames: [
      ["kockak/52-1","A tizenkilenc éves Uther koronázásán egy kétszáz éves ígéret is gazdát cserélt. A következő évben a király északra lovagolt. A Volumberek házában Paulina és Ginerva várta.","Melyik szertartás számít majd, Uther?"],
      ["kockak/52-2","Uther a tizennyolc éves Ginervát választotta. Először a havas rengetegben esküdtek meg, aztán az Isteni Birodalomban. Két évvel később, a második nyáron megszületett Thomas.",["Nekem ez. Itt a hóban."]]
    ]
  },
  // 53. Uther adóssága
  {
    layout: "pair-top",
    frames: [
      ["kockak/53-1","Uther legyőzte Dontost, de a kincstár kiürült. A király Shinra aranyban gazdag szövetségétől kért kölcsönt."],
      ["kockak/53-2","Az ikrek születésére Ginerva hiába várta északi családját. Tíz év múlva, Martin érkezésekor már a férjével is alig értettek szót.",["A bátyámék írtak legalább?"]],
      ["kockak/53-3","A palotában a kölcsönből tovább folytak a lakomák. Odalent megint adót emeltek. A Völgyben egyre többen tértek haza üres kézzel.",["Tegnap ennyiért kettőt adtál.","Ma egyre se elég."]]
    ]
  },
  // 54. A második nyár
  {
    layout: "pair-bottom",
    frames: [
      ["kockak/54-1","Thomas huszadik születésnapjára az udvar már tudni vélte, ki ül majd Uther jobbján. Az apja Holdnak szánta. Az Akadémián azonban még diákként szólították. A Kolosszus növendékei negyedévente küldetésre indultak.","Na, leendő Hold, bontsd már ki!"],
      ["kockak/54-2","Thomasnak előbb be kellett fejeznie a tanulmányait. Átvette a következő pecsétes tekercset.","Vajon most hová küldenek?"],
      ["kockak/54-3","A második nyár egyetlen napja mindent megváltoztatott. Újra elővették Danzoo király régi törvényét. Itt kezdődik Az Ezüst Tőr története."]
    ]
  },
  // 55. Frosta
  {
    layout: "big",
    frames: [
      ["frosta","Ha meg akarod érteni, miért lovagolt Uther olyan messzire a menyasszonyáért, indulj el a nyomában. A tenger túlpartján nagyobb föld vár, mint egész Valestera. Észak felé a fenyők lassan átadják helyüket a jégnek."],
      ["kockak/55-2","Richard Iceberg egykor közös zászló alá hívta a törzseket. A tűz körül ma is vitáznak róla.",["Nagyapám vele lovagolt.","Az enyém előle menekült."]]
    ]
  },
  // 56. Valestera
  {
    layout: "high",
    frames: [
      ["hajnal","Valesterában az árnyékáról is felismered Limpiát. Amikor a Völgyben elsötétül az út, nézz fel! A fellegek között az Isteni Birodalom tornyai ragyognak."],
      ["kockak/56-2","Keletre az Ezüst Rend földje terül el. Ha délnek visz az utad, Erdőség gyökerein kell átkapaszkodnod. Északkeletre még látod Soras hegycsúcsait."],
      ["kockak/56-3","Dontos száraz földjén túl már érzed a tenger sós szagát. Alkony Föld kikötőjét mégsem látod. Rhineris óta köd takarja."]
    ]
  },
  // 57. Razende
  {
    layout: "equal",
    frames: [
      ["kockak/57-1","Razende nyugati fenyvesein túl feltűnnek a Vihar Birodalom tornyai. Ne keress fényt az ablakaikban. A fekete fagy óta senki sem lakik bennük."],
      ["kockak/57-2","Shinrában a forró levegő úgy remeg, mintha a város a homok fölött lebegne. Közelebb érve látod, hogy Oázis alatt valóban átfúj a szél."],
      ["kockak/57-3","Drogonia vulkánjain és Prikoz tűztemplomain túl már Arkanória fényeit látni. A város tövében a rabszolgák negyedein vezet át az út."]
    ]
  },
  // 58. Lavos és Islandos
  {
    layout: "big",
    frames: [
      ["islandos","Frosta és Razende között Islandos szigetei várnak. A Nap szigete még fényben fürdik, amikor a szomszédos part már sötét. Hiába vársz reggelig. A Hold szigetén sosem virrad, s aki partra száll, elvész az örök éjben.",["Ott a part! Miért fordulsz el?","Az ott a Hold szigete. Onnan senki se jön vissza."]],
      ["kockak/58-2","Jóval délebbre, a Brothos-óceánon egy jégbe zárt szikla sodródik. Ha valaki most látná először Lavost, elhinné, hogy valaha egy egész királyság fényei ragyogtak rajta?"]
    ]
  },
  // 59. Tengerek és óceánok
  {
    layout: "big",
    frames: [
      ["kockak/59-1","A Helas-tenger Valesterát köti össze Arkanóriával. A leghosszabb átkelés mégis a Monstros vizein vár. Frosta partjainál jégtáblákat kerülgetsz, Islandosnál már pálmák hajolnak a víz fölé.","Mikor szállunk már partra?"],
      ["kockak/59-2","A Kalóz-tengeren a kormányos a Sharasy-öböl felé fordul. A parton egyre magasabbak a dűnék. Még mindig hajón vagy, pedig már mélyen bent jársz a shinrai sivatagban.","Miért sietsz? Mindjárt behajózunk a sivatagba."]
    ]
  },
  // 60. A fővárosok
  {
    layout: "equal",
    frames: [
      ["kockak/60-1","Sorasban az utolsó hegycsúcsot is magad mögött hagyod, mire felérsz Égtoronyhoz.",["Elnézést, merre van a főváros?","Feljebb. Még egy kicsit."]],
      ["kockak/60-2","Frostában már egyetlen király sem parancsol az egész országnak. Jégszarv az Icebergek otthona.","Melyik királyét keresed?"],
      ["kockak/60-3","Limpiában a Völgy lakói minden reggel láthatják a fellegvárat. Az ő házaik fölött dől el, mennyi adót kell fizetniük."]
    ]
  },
  // 61. Négy óra
  {
    layout: "equal",
    frames: [
      ["kockak/61-1","Lavos első királynője, Lisa Heart két veszélytől tartott. Kitörhet a vulkán, vagy támadhat Limpia. Ezért titkos járatot vájatott a palotától a hegy gyomráig.","A palotáig ér a jég!"],
      ["kockak/61-2","Évszázadokkal később megindult a jég. Négy órájuk maradt. A harmadik óra végén már lent voltak a nemesek, az iparosok és a mágusok.",["Zárjuk a kaput?","Várj! Még két kislány!"]],
      ["kockak/61-3","A kapuban még mindig a hercegnőket várták. Végre feltűnt Lorena, Karty és a nagynénjük, Amanda. A mögöttük futó dajkákat és a katonát utolérte a fagy.","Amanda néni! A dajkám…"]
    ]
  },
  // 62. A menedék négy szintje
  {
    layout: "full",
    frames: [
      ["barlang","Ha a palota felől indulsz utánuk, a jégen még hallod a saját lépteidet. Aztán a járat befordul a fekete kőbe. Hamarosan a tenyered alatt érzed először, hogy melegszik a fal. Négy szint választja el a fagyott gerincet a Tűzszívtől. Mire leérsz, megérted, miért küzdenek odalent minden talpalatnyi helyért."]
    ]
  },
  // 63. A Tűz Fészke
  {
    layout: "big",
    frames: [
      ["tuzfeszek","A kislány, akire a kapuban vártak, ma hatvanéves. Ötvenöt év telt el azóta, hogy Lorena Heart utoljára látta a napot. Királysága közben benépesítette a hegy gyomrát. A legelőkelőbb házaknak jutottak a legmelegebb termek."],
      ["kockak/63-2","Fönt egyetlen fülkén egész családok osztoznak. Az iparosok tartják nyitva a járatokat, a mágusok adják a vizet. Nekik jutott a legkevesebb. A mélyben lázadás tört ki.",["Mi hordjuk nekik a vizet. A gyerekem meg szomjan fekszik le!"]]
    ]
  },
  // 64. Élet a láva fényénél
  {
    layout: "big",
    frames: [
      ["gomba","A láva vörös fényében gyökerek kapaszkodnak a repedésekbe, a források partján gombák nőnek. Némelyik kiszűri a levegőből a vulkán mérgét. A méreg benne marad. A gyűjtők ezeket érintetlenül hagyják.","Azt hagyd! Az tisztítja a levegőt."],
      ["kockak/64-2","A mágusok gondoskodnak róla, hogy a forrás soha ne apadjon el. Egy vízjegyért egy korsót töltenek meg.",["Csak egy kortyot…","Mutasd a jegyed."]]
    ]
  },
  // 65. A vasfalók
  {
    layout: "small",
    frames: [
      ["kockak/65-1","A hegy alatt Lávakő építői különös segítőt találtak. A megszelídített mauronikok úgy törték a sziklát, hogy a bányászok alig győzték kihordani a törmeléket.","Hallod, hogy rág? Reggelre átérünk."],
      ["kockak/65-2","Aztán a vasfalók megvadultak. A bányászok ma is felismerik a rágás hangját. A mauronik a tartógerendát eszi.",["Fölöttünk van! Kifelé!"],"KRRR…"]
    ]
  },
  // 66. A Felszíni Átok
  {
    layout: "big",
    frames: [
      ["kockak/66-1","Lorena és Karty még emlékeznek, milyen volt, amikor reggelente más színe lett az égnek. Aki a hegy alatt született, annak a fény mindig ugyanolyan vörös volt.","Gyerekkoromban mindig a függöny résén sütött be."],
      ["kockak/66-2","A Felszíni Átok hívei szerint az istenek büntetésül zárták jégbe a tisztátalan világot. Évtizedekig senki sem próbált visszatérni. A gyerekek mégis kérdeznek.","Ha odafent kialszik a nap, honnan tudod, hogy reggel újra meggyullad?"]
    ]
  },
  // 67. Nemesek a mélyben
  {
    layout: "pair-bottom",
    frames: [
      ["kockak/67-1","A menedékben még mindig a régi házak urai ülnek az asztalfőn. Lysander Firegate Tűzkapu népét hátrahagyta, a vagyonát megmentette. Hetvenévesen még mindig vendégül láthatja az udvart.","A ládáknak jutott hely, Lysander. Az embereidnek miért nem?"],
      ["kockak/67-2","Solon Blaze hallgat. Amikor elfordul, a tűz megcsillan a pikkelyein. Sárkánymágia él benne."],
      ["kockak/67-3","A tizenhét éves Dorothy Nag idelent örökölte apja vagyonát. Az asztalnál folyó alkukból kimarad."]
    ]
  },
  // 68. Frosta örökösei
  {
    layout: "pair-bottom",
    frames: [
      ["kockak/68-1","Huszonkét éve, hogy Ginerva elhagyta az apai házat. Két öccse, Dregon és Rikard akkor még gyerek volt. Ma már mindketten idősebbek, mint ő volt az esküvőjén.","Mit írjak Ginervának a fiúkról?"],
      ["kockak/68-2","A legidősebb testvér, Radaous már ötvenöt éves. Paulina az Icebergek, Sirsi a Havasesők nevét viseli.","Hogy már borotválkoznak."],
      ["kockak/68-3","Rhineris tizenöt éves volt, amikor nővére elment. Most harminchét. Ginerva ikrei épp annyi idősek, mint ő volt akkor.",["Én meg még mindig várom, hogy hazajöjjön."]]
    ]
  }
];
