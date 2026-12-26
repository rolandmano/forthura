// Az oldal és a feliratok mérete százalékban értendő.
const prixyAlt = [
  "Prixy az ezüstkoronájához ér, arcán könnycsepp fut végig. Az ablakban Ezüst Város tornyai és a rettegett tűzvész tükröződik.",
  "Ezüst Város csatornái fölött a Százszín Templom tornyai ragyognak. Prixy a királyi behívót szorongatja.",
  "Prixy az asztalánál olvassa a parancsot. Ahel a hatalmas kardjára támaszkodva figyeli a húgát.",
  "Prixy lecsapja a levelet. Ahel a cseresznyevirágos székbe huppan, felteszi a lábát az asztalra, és nekitámasztja a kardját a bútornak.",
  "Prixy számonkéri a bátyját. Ahel tovább dobol a kard markolatán. Húga a mennyezetre emeli a tekintetét.",
  "Prixy tekintetét virágzó indák vezetik a bűbájjal kitágított dolgozószoba lila homályába. Ahel a székben heverve felel.",
  "Prixy visszavág. Iskolakapu, két versengő árnyék, vizsgatekercsek és születésnapi erszények idézik fel a testvérek gyerekkorát.",
  "Prixy az ablakhoz lép, homlokát az üvegnek támasztja. A színes lombok alatt nefilinek járják a macskaköves utcákat.",
  "Prixy letöröl egy könnycseppet. A követekről beszél, és Ahel tekintetéből eltűnik a gúny.",
  "Prixy az ablakból visszaindul az asztalhoz. Csizmája kopog a fehértölgy padlón. Visszarogy a székébe, és a tenyerébe temeti az arcát.",
  "Ahel leteszi a lábát, elengedi a kard markolatát, és az asztal fölé hajol. Prixy felnéz rá.",
  "Ahel Limpia adói ellen fakad ki. Egy aranytallér gazdát cserél. Prixy az ősei örökségét félti.",
  "A Cápakirály és az oroszlánok elleni háborúkat játékfigurák idézik fel. Ahel tekintetét magára vonja egy festmény.",
  "A festményen Vasszakál és a frostai harcosok egy nefilin anyát szakítanak el a gyermekétől. A háttérben Ezüst Város ég.",
  "Prixy összekulcsolja a kezét. Ahel a félelméről beszél, Prixy pedig választ vár a bátyjától.",
  "Ahel már minden birodalom szabadságát maga előtt látja. A mondat közepén megtorpan.",
  "Prixy gyanakodva néz Ahelre, aki elárulja, hogy Sorasszal tárgyalt. Prixy már levegőt vesz, amikor kopognak.",
  "Az intéző a Tanács küldöttségét jelenti be. Prixy feláll, int neki, majd kifelé menet Ahel fülébe sziszeg.",
  "Prixy felkapja a szoknyáját, és lesiet a templom falát követő lépcsősoron. Azon tűnődik, hogy talán letartóztatják.",
  "Középen Madam Rohendar várja Prixyt. A két néma küldött mögötte áll. Mindhármuk fehér köpenyén fekete szegélyű madár látszik.",
  "Rohendar körbejárja a termet, ujjával végigsimít a fehértölgy bútoron. A botján forgó gömb fénye hunyorgásra készteti Prixyt.",
  "Rohendar a múlandó pompáról beszél. Prixy a látogatás okát kérdezi. A Tiszt közönyösen nevetgél.",
  "Rohendar a felragyogó virágokat és a lebegő káprázatokat nézi. Prixy izzadsága a selyemruhájára cseppen. A füle mögé simítja a haját.",
  "Az Óházak és a nefilin nemesek a Florentókkal ünnepelnek. Az asztalra meggyleves és kéklevélbe göngyölt hús kerül. Édesapjuk örömében sír.",
  "A Florento család három vénje összeül, hogy a négy utód közül kiválassza a Főházat. Az ezüstkorona bársonypárnán vár.",
  "A huszonnyolc éves Prixy fejére emelik az ezüstkoronát. Ahel arcán féltékenység és düh ül.",
  "Prixy a szülei sírjánál térdel. Az Óházak és a Főbírák ellenszenvével egyedül néz szembe. Ahelt hadvezérré nevezi ki.",
  "Éjszaka Prixy egyedül marad az irathalmokkal. A gyertyaláng tükröződik fáradt szemében.",
  "Prixy beszámol az eddigi intézkedéseikről. Rohendar széttárja a karját, és háborút jósol.",
  "Rohendar egészen közel hajol Prixyhez. Prixy a Tiszt szavai nyomán elképzeli a lángoló várost és a csatamezőn eleső mágusokat.",
  "Az elképzelt tűzvész még ott tükröződik Prixy szemében. Rohendar Limpia tartozásairól beszél.",
  "Prixy egyre nehezebben válaszol. A Tiszt Uther haragjára figyelmezteti, majd a bűnös felől érdeklődik.",
  "Rohendar pontosan leírja, milyen bűnöst vár. Prixy hangja elcsuklik. A Tiszt elmosolyodik, és lepöccint egy porszemet a köpenyéről.",
  "A Tiszt közli, hogy egyenesen a királyhoz indulnak. Három napot ad Prixynek a név megküldésére és a kiadatás elrendelésére.",
  "Rohendar a két küldöttel kiviharzik a templomból. Varázsbotját a kőhöz csapja, és a kétszárnyú kapu egyszerre vágódik be mögöttük.",
  "Könnyek futnak végig Prixy arcán. Megérinti a koronáját, megvetően felnéz a karzaton álló Ahelre, majd visszafordul a lezárt kapuhoz."
];

const prixyLettering = [
  [ // 0. oldal

  ],
  [ // 1. oldal
    ["box",3,3,48,"A Forradalom után 2210-ben, a második nyáron."],
    ["box dark",53,51,44,"Ezüst Város, az Ezüst Rend birodalma."],
    ["box",3,71,42,"Órák óta szorongattam azt az átkozott levelet."],
    ["box dark",3,85,43,"A pecsétet jól ismertem. Utheré volt, Limpia és a Koronabirodalom királyáé."]
  ],
  [ // 2. oldal
    ["box",48,3,39,"Kötelező megjelennem Thomas herceg temetésén."],
    ["box dark",60,25,37,"Utána pedig az ünnepi vacsorán."],
    ["box dark",3,43,40,"A bátyám, Ahel, az Ezüst Rend hadvezére, le sem vette rólam a szemét."],
    ["tr far",32,73,36,"Ha elmész, megölnek."],
    ["box",31,88,43,"Még csak meg sem próbálta titkolni, mennyire élvezte a szorult helyzetemet."]
  ],
  [ // 3. oldal
    ["west long",51,3,46,"Ha viszont nem teszek eleget a parancsnak, azzal hadat üzenünk!"],
    ["loud",59,26,38,"Ez egy csapda!"],
    ["fx",3,53,29,"Csörr!",-7],
    ["east",4,73,45,"Te pedig nyakig benne vagy, húgom."],
    ["box",3,87,46,"A párnán a családunk címerét hímezték ki halványvörössel. Cseresznyevirágot."]
  ],
  [ // 4. oldal
    ["west long",46,4,36,"Téged, úgy látom, ez egy pillanatig sem aggaszt!"],
    ["west long",58,36.8,40,"Csak ülsz ott azzal az elégedett képeddel, és örülsz, hogy rám szakad az uralkodás minden nyűgje."],
    ["west long",60,52.8,37,"Nem én tehetek róla, hogy nem téged jelöltek ki Főháznak!"],
    ["fx",2,85,25,"Kopp…",-7],
    ["box dark",51,86,46,"Nem válaszolt. Csak dobolt tovább. Felnéztem. Hátha attól megnyugszom."]
  ],
  [ // 5. oldal
    ["box",3,3,46,"A Százszín Templom legfelső emeletén volt a dolgozószobám. A mennyezetét bűbáj rejtette a végtelenbe."],
    ["box dark",54,14,43,"Odafönt már csak a lila füst illata meg a homály fogadott."],
    ["box",3,44,40,"A faragott és festett kövek között virágok nyíltak. A sötétben is világítottak."],
    ["box dark",54,51,43,"Ez volt a Főházak otthona. Nekem aznap csak egy díszes kalitka volt."],
    ["east",4,68,33,"Nem panaszkodom."],
    ["tr long",4,82,39,"Ha én lennék a Főház, nem lehetnék a hadvezér."],
    ["tl long",56,84,41,"Valljuk be, ki más lenne alkalmasabb erre a feladatra?"]
  ],
  [ // 6. oldal
    ["west",52,3,25,"Bárki."],
    ["tl long",51,19,46,"Még a saját árnyékodban is elbotlasz, te fajankó."],
    ["box",3,40,43,"Ki ér előbb az iskola kapujához? Ki kap jobb fokozatot a vizsgán?"],
    ["box dark",52,50,45,"Melyikünket szeretik jobban?"],
    ["box",3,70,42,"Kinek adnak több pénzt a nagyszüleink a születésnapjára?"],
    ["box dark",54,87,43,"Mindig versengtünk. És mindig én nyertem."]
  ],
  [ // 7. oldal
    ["box",37,3,42,"Odaléptem a dolgozószobám ablakához, és az üvegnek döntöttem a homlokomat."],
    ["box dark",3,35,41,"Odalent úgy ragyogott Ezüst Város, mint egy drágakövekkel kirakott ékszerdoboz."],
    ["box",3,70,42,"Még az elvarázsolt égbolt alatt járó nefilinek is apró pontoknak látszottak."],
    ["box dark",3,86,46,"Összeszorult a szívem. Nemsokára mindezt fekete füst és vörös lángok boríthatják."]
  ],
  [ // 8. oldal
    ["east",3,4,34,"Nem akarom látni, ahogy felégetik."],
    ["east long",3,26,39,"Elküldök négy követet, az megteszi."],
    ["west long",54,49,43,"Ha velük történik valami, az pedig hadüzenet, és akkor készülhetünk Uther bosszújára."],
    ["box",57,69,39,"Ahel hangja elmélyült."],
    ["tl long",53,82,44,"Ez a baj veled, mert te a fejedben már most vesztettél."]
  ],
  [ // 9. oldal
    ["west",51,3,46,"Hogyan is győzhetnénk?"],
    ["tl",51,18,46,"Egyáltalán miért harcolnánk?"],
    ["fx",3,41,28,"Kopp!",-7],
    ["br",52,39,34,"Ki ölte meg az örököst?"],
    ["tr",52,54,45,"Ki rángatott bele minket ebbe a káoszba?"],
    ["box dark",58,66,39,"Már alig bírtam visszatartani a zokogást."],
    ["tl",50,83,47,"Valaki ránk kényszeríti ezt a háborút."]
  ],
  [ // 10. oldal
    ["br long",33,2,33,"Na, látod, ebben tévedsz! A nép és a birodalom már régóta vívja ezt a harcot."],
    ["tl long",14,22,44,"De miért kellene, hogy ez az én küzdelmem legyen?"],
    ["box dark",3,36,39,"A kopogás abbamaradt."],
    ["west loud",61,64,37,"A mi küzdelmünk!"],
    ["box",3,79,43,"Az arca, mintha angyalok mintázták volna. A bőre alig derengett kéken. Szinte emberinek tűnt."],
    ["box dark",49,90,48,"Utáltam a tökéletességét. Meg az összes lányt, aki odavolt érte."]
  ],
  [ // 11. oldal
    ["west long",70,2,28,"Eljött az idő, húgom, hogy Valestera birodalmai lerázzák Limpia átkát."],
    ["tr long",3,28,68,"Elegem van a pofátlan adókból, amikkel az ő luxuséletüket és véget nem érő hadjárataikat fizetjük!"],
    ["long",3,42,45,"Uther király nem fél folyamatosan emelni az adókat."],
    ["long",3,53,45,"Bizonyára Oázis nyomására, hiszen tudjuk, a sivatagi isteni birodalom egy pillanatig sem teketóriázik, ha be kell hajtani a tartozást."],
    ["west long",56,76,41,"Lehet, hogy igazad van, de inkább fizetek, mintsem végignézzem, ahogy hamuvá válik minden, amiért az őseink küzdöttek."]
  ],
  [ // 12. oldal
    ["long",3,3,42,"Mindig mi fizetjük meg az árát a gőgösségüknek."],
    ["long",51,19,46,"A király apjának háborúja a Cápakirállyal, vagy Uther hadjárata az oroszlánok ellen…"],
    ["",3,39,32,"…ezek vitték csődbe a Koronabirodalmat."],
    ["east long",3,61,45,"Ezüst Rend nem lehet egy pénzeszsák, amit kénye-kedve szerint használ a „király”."],
    ["box dark",3,84,33,"Ahel tekintete a falon függő vászonra tapadt."]
  ],
  [ // 13. oldal
    ["east long",23,2,37,"Több száz éve történt. De mi nem felejtünk."],
    ["box dark",3,21,45,"A festék olyan sűrű és vörös volt, hogy szinte éreztem az alvadt vér szagát."],
    ["box",3,34,41,"Vasszakál és frostai harcosai. És az anya, akit elrángattak a gyereke mellől."],
    ["long",3,44,41,"Armin Valkűr és Limpia tehetetlenül nézték, ahogy ránk rontanak, és majdnem eltörlik a birodalmunkat a föld színéről."],
    ["long",3,83,60,"Akkor a hamvakból kellett újjáépítenünk mindent, és ezt egyedül a Mágia Tanácsának köszönhettük, nem a Koronának."]
  ],
  [ // 14. oldal
    ["west long",48,2,49,"Úgy beszélsz, mintha nekünk kellett volna szembenézni vele. Ez egy régi história, már elfeledtük."],
    ["tl long",49,24,48,"Ha a múlt hibái miatt kezdenénk gyilkolni egymást, nem maradna élő mágus a világon."],
    ["east long",3,45,43,"Tudom, hogy félsz, de már nem olyan erősek, mint hiszed."],
    ["east long",3,65,40,"Úgy beszélsz, mintha rettegnék. Igen, félek."],
    ["tr long",3,80,46,"A háború gondolata rémisztő, és féltem a népemet és a birodalmat…"],
    ["tl long",54,84,43,"…de engem inkább az aggaszt, hogy te miért nem? Még csak meg sem remegtél a hírtől."]
  ],
  [ // 15. oldal
    ["east long",3,3,47,"A bajnokuk már rég visszatért az égi világba, isteni erejük elhalványult."],
    ["tr long",3,28,63,"Saját népük is megveti őket, a többi birodalommal kötött szövetségeik pedig kártyavárként omlanak össze."],
    ["br",3,41,39,"Győzhetünk, ha összefogunk."],
    ["tl long",53,59,44,"Egyszer és mindenkorra minden birodalom szabad és független lehetne."],
    ["east",4,76,30,"Én már…"],
    ["box dark",55,91,42,"Hirtelen elharapta a mondatot."]
  ],
  [ // 16. oldal
    ["west",62,3,33,"Mit tettél?"],
    ["box dark",59,11,38,"Megfagyott köztünk a levegő."],
    ["east",24,28,39,"Tárgyaltam Soras királyságával."],
    ["box",3,91,43,"Már vettem is a levegőt, hogy rázúdítsam minden haragomat."],
    ["fx",64,87,31,"Kopp!",-7]
  ],
  [ // 17. oldal
    ["west long",52,2,44,"Főház asszony! A Mágus Tanács küldöttsége keresi Önt."],
    ["tl long",53,22,44,"Tudom, hogy azt kérte, senkit se engedjek be, de…"],
    ["east",3,48,38,"Nem gond. Jól döntöttél."],
    ["box dark",54,51,42,"Még mindig falfehér voltam."],
    ["tr far",16,84,38,"Még nem végeztük!"]
  ],
  [ // 18. oldal
    ["box dark",3,3,43,"Úgy vert a szívem, hogy szinte fájt."],
    ["box",3,23,43,"A templom mind a tizenkét szintjét a falak mentén kúszó lépcsősorok kötötték össze."],
    ["box dark",3,45,42,"A Tanács őrizte a mágia világát. Csak akkor avatkoztak be, ha veszély fenyegette a mágusok társadalmát."],
    ["box",3,64,39,"Ők csak akkor jönnek, ha nagy a baj. Mit akarnak?"],
    ["box dark",55,79,42,"Letartóztatás következik? Akkor legalább kikerülök a lelkem börtönéből."]
  ],
  [ // 19. oldal
    ["box",3,2,41,"Lent három alak állt a napfényben. Középen Madam Rohendar, a Mágus Tanács Tisztje."],
    ["box dark",48,2,40,"Két küldött kísérte. Olyan mereven álltak, mint a szobrok."],
    ["box dark",3,53,60,"A hófehér köpenyeken a Tanács madara. A jelenlétem csak a formaságok miatt kellett."],
    ["west",54,71,42,"Üdvözlöm, Főház asszony!"],
    ["box",55,84,42,"Úgy szólt hozzám, mint az akadémián egy professzor."]
  ],
  [ // 20. oldal
    ["box dark",43,3,39,"Birtokba vette a termet. Rám se nézett, amíg körbe nem járt."],
    ["box",3,30,43,"Én meg csak a ritkás, ősz haját néztem."],
    ["box",58,43,39,"Mintha azt ellenőrizte volna, letörölték-e a port."],
    ["",5,54,48,"Mindig lenyűgöz ez az ország."],
    ["box dark",3,83,44,"A botján forgó gömb éles fénye az arcom minden rezdülését elárulta."],
    ["box",53,87,44,"Görbe szemüvege mögött nyoma sem volt együttérzésnek."]
  ],
  [ // 21. oldal
    ["west",56,3,41,"Színes… Szagos… Káprázatos."],
    ["tl long",54,14,43,"Ábrándokkal vásárolja meg az ideérkezőket. Olyan… mulandóan díszes."],
    ["east",3,36,44,"Minek köszönhetem a Tanács látogatását?"],
    ["box dark",3,51,45,"Próbáltam megőrizni a méltóságomat. Mellette a koronám olcsó bizsunak tűnt."],
    ["west long",42,68,34,"Kedvesem, ne tegyünk úgy, mintha a rangja valódi hatalmat adna a tények felett."],
    ["tl long",33,86,47,"Ön csak egy nyolcéves porszem Ezüst Rend történetében."]
  ],
  [ // 22. oldal
    ["west long",46,1.3,31,"Mi viszont a mágia világának múltjáért, jelenéért és jövőjéért vagyunk felelősek."],
    ["tl long",51,20,46,"A rend megtartásáért, az illúziójáért."],
    ["tl long",24,31,53,"Thomas Lurthea halála pedig… zavarja a rendet."],
    ["box dark",3,47,37,"Kivert a víz. A cseppek nyomot hagytak a selyemruhámon."],
    ["box",3,69,34,"A fülem mögé simítottam a hajamat. Ő közben a templom virágaiban és lebegő káprázataiban gyönyörködött."],
    ["box dark",3,85,40,"Nyolc év. Eszembe jutott a nap, amikor megválasztották a családomat."]
  ],
  [ // 23. oldal
    ["box",3,3,43,"Az Óházak és a nemesek nefilinjei velünk ünnepeltek."],
    ["box dark",54,26,43,"Ezüst Rendben nem volt ennél magasztosabb rang."],
    ["box dark",3,64,43,"Anyám a kedvencemet főzte. Meggylevest."],
    ["box",55,64,42,"Apám sírt a büszkeségtől."],
    ["box dark",37,74.5,31,"A bátyám kedvéért anyám kéklevélbe göngyölt húst is készített."]
  ],
  [ // 24. oldal
    ["box",3,23,45,"Nyolcévente egy előkelő család kapta meg a lehetőséget, hogy a Főbírákkal együtt vezesse a népet."],
    ["box dark",52,23,45,"Az Óházak egykor uralkodtak. Közvetlen hatalmuk már nem volt, de a kiválasztottak sorsáról még mindig ők döntöttek."],
    ["box",3,36,64,"A családunk három vénjére várt, hogy válasszon a négy utód közül."],
    ["box dark",3,48,41,"A szüleink túl voltak a hatvanon. Ők már túl idősnek számítottak."],
    ["box",3,70,37,"Ahelt túl gyengének és kiszámíthatatlannak tartották."],
    ["box dark",3,82,39,"Én szorgalmas és okos tanuló voltam. A bátyámnál bölcsebbnek és megfontoltabbnak ítéltek."]
  ],
  [ // 25. oldal
    ["box",52,1.5,44,"Huszonnyolc esztendős voltam, amikor rám esett a választás."],
    ["box dark",3,34,44,"Sosem felejtem el Ahel arcát, amikor a fejemre emelték az ezüstkoronát."],
    ["box",54,55,43,"Mintha csalánlevelekkel rakták volna tele az arcát. Majd szétvetette a düh és a féltékenység."],
    ["box dark",3,78,39,"Talán akkor szórt rám valami átkot. A koronázás napja után romba dőlt az életem."]
  ],
  [ // 26. oldal
    ["box",3,3,43,"Egy évvel később a szüleink megbetegedtek és meghaltak."],
    ["box dark",52,27,45,"Hamarosan a nagyszüleink is követték őket. Magamra maradtam."],
    ["box",3,56,43,"Az Óházak nehezteltek, amiért nő került a székbe."],
    ["box dark",54,56,43,"A Főbírák eleve gyűlölték a Főházakat."],
    ["box dark",3,86,46,"Ahelt hadvezérnek neveztem ki. Kárpótolni akartam, és féltem a bosszújától."],
    ["box",54,86,43,"Sosem számítottam rá, hogy igazán támogatni fog. Nem is tette."]
  ],
  [ // 27. oldal
    ["box",3,4,41,"Hamar rájöttem, hogy ez a rang átok."],
    ["box dark",54,14,43,"Rég nem hittem sem az istenekben, sem a birodalomban."],
    ["box dark",3,50,40,"Négy éve uralkodtam. Még négy gyötrelmes év állt előttem."],
    ["box",3,71,39,"Mindennap csak azt vártam, mikor adhatom át ezt a terhet a következő nyomorultnak."]
  ],
  [ // 28. oldal
    ["east long",3,3,48,"Már kifejeztük mélységes sajnálatunkat és együttérzésünket."],
    ["tr long",3,17,48,"Felajánlottuk korlátlan segítségünket Limpia uralkodócsaládjának, de választ eddig nem kaptunk."],
    ["east long",41,36,39,"Imáinkba foglaljuk az elhunyt herceget, a Rend őrei pedig éjjel-nappal keresik a gyilkost."],
    ["tr far",42,51,39,"Amint kézre kerül, kiadjuk őt Limpiának."],
    ["east long",3,65,35,"Értem, de meg kell értenie, ha nincs minél előbb bűnös, akkor…"],
    ["tl long",40,84,48,"A király hamarosan mutogatni kezd, az pedig elkerülhetetlenül totális háborúhoz vezet."]
  ],
  [ // 29. oldal
    ["east",3,6,26,"Háború?"],
    ["box dark",3,15,42,"Már a szótól is elcsuklott a hangom."],
    ["tr",3,43,25,"Valóban."],
    ["tl long",31,46,66,"Képzelje el, ahogy mágusok milliói vesznek oda a csatatéren."],
    ["long",3,77,43,"Ahogy lángba borul a birodalom, és a káoszon zsarnokok kapaszkodnak fel."],
    ["box dark",48,87,49,"Hosszú csend következett. Rohendar tekintetétől alig kaptam levegőt."]
  ],
  [ // 30. oldal
    ["",64,12,34,"Látja maga előtt?"],
    ["east",3,23,21,"Igen."],
    ["east",3,39,39,"De nem tetszik, amit látok."],
    ["west long",62,59,35,"Valóban, elég kellemetlen lenne. Értse meg, a célunk megakadályozni, hogy vér áztassa ezt a kontinenst."],
    ["tl long",3,81,46,"Természetesen nem csupán azért, mert Limpia temérdek aranytallérral tartozik Oázisnak és a Mágus Tanácsnak is."],
    ["tl long",52,84,45,"Kár lenne, ha mágusok milliói halnának meg egy ilyen apró… félreértés miatt."]
  ],
  [ // 31. oldal
    ["east long",3,3,47,"Én… mindent megteszek, hogy mihamarabb meglegyen a gyilkos."],
    ["box dark",3,21,42,"Éreztem, ahogy elfogy az erőm."],
    ["long",50,37,25,"Napok? Mert annyi ideje már nincs. Uther nem szelíd király."],
    ["tl long",3,53,51,"Ő a tettek embere, akinek haragja hamar tébolyba fordul, ahogy azt a történelem már bizonyította."],
    ["east long",3,70,30,"Ezért kérdezem, és remélem, ezúttal megérti…"],
    ["loud",21,89,59,"Készen áll-e a bűnös?"]
  ],
  [ // 32. oldal
    ["west long",59,2,38,"Egy személy, aki lehetőleg hatalmas mágus és rettenthetetlen harcos."],
    ["tr long",3,18,35,"Valaki, akinek az ereje vitathatatlan, így nem csorbítja a királyi fenség tekintélyét."],
    ["long",3,35,46,"Ha kiderül, hogy egy egyszerű rabló végzett a trónörökössel, az nem vetne túl jó fényt a családra."],
    ["east long",3,53,44,"Jól értem, hogy maga arra gondol…?"],
    ["box dark",3,90,42,"Elcsuklott a hangom. A Tiszt csak elmosolyodott."],
    ["box",54,90,43,"Lepöccintett egy porszemet a makulátlan köpenyéről."]
  ],
  [ // 33. oldal
    ["west long",44,2,30,"Én nem gondolok semmire, Főház asszony. Én csak közlöm a tényeket."],
    ["long",38,23,47,"Bennünket a stabilitás érdekel."],
    ["west long",43,36,33,"Innen egyenesen a király elé járulunk. Három nap múlva a temetésen és az ünnepségen mi is jelen leszünk."],
    ["long",40,54,41,"Ennyi ideje van, hogy megküldje a tettes nevét és elrendelje a kiadatását."],
    ["tr long",3,85,47,"Ha nem teszi, Florento asszony, jobb, ha felkészül a legrosszabbra…"],
    ["long",53,85,44,"…és végső búcsút vesz ettől a hamis pompával teli várostól."]
  ],
  [ // 34. oldal
    ["box",3,3,38,"Sarkon fordult, és két szoborszerű kísérőjével kiviharzott a templomból."],
    ["box dark",56,28,41,"Fölemelte a varázsbotját…"],
    ["box",3,44,37,"…és dühödten a kőpadlóhoz csapta."],
    ["fx",31,76,41,"Csatt!",-7]
  ],
  [ // 35. oldal
    ["box",3,3,38,"Végigsimítottam az ezüstkoronán. Régen ékszernek hittem."],
    ["box dark",3,18,37,"Most hidegen, súlyosan vágott a bőrömbe."],
    ["box dark",54,51,43,"Ahel mozdulatlanul állt a karzat homályában."],
    ["box",3,64,39,"Megvetéssel néztem rá, aztán visszafordultam a kapu felé."],
    ["box dark",58,73,39,"Már csak három napom maradt."],
    ["box dark",3,84,38,"Rajtam múlt, meg tudom-e akadályozni a háborút, mielőtt lángba borul a világunk."]
  ]
];
