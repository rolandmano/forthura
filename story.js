'use strict';
const cast = [
  [0,'julia','Julia Heart','Lavos királynője','A Heart család női ágán öröklődő főnixtűz hordozója. Lávakő ostromakor a palota erkélyéről figyeli, ahogy a város, amelyet rábíztak, darabjaira hullik.'],
  [0,'amanda','Amanda','Julia nővére','Elsőszülöttként őt illette volna a trón, de anyjuk más sorsot szánt neki. Amikor Julia megkéri, hogy vigye Lorenát a menedékbe, Amanda még bízik benne, hogy húga a Főnix erejével megfordíthatja a csatát.'],
  [0,'lorena','Lorena','A legkisebb hercegnő','Ötévesen is megérzi az elhallgatott félelmet és a közelgő veszélyt. A lángoló város képét és anyja főnixét együtt kell magával vinnie.'],
  [0,'soldier','A hírnök','A palota katonája','A déli kapunál még látta a hercegnőket. Sáros vértben kapaszkodik fel a toronyba. Az ezüst pecsétgyűrű elárulja, amit képtelen kimondani.'],
  [0,'escape','A dajkák és a mesterek','A királyi kíséret','Két dajka próbálja megnyugtatni Lorenát. Két mesterrel együtt várják Julia döntését, miközben a csata zaja már a folyosókról hallatszik.'],
  [0,'frost','A jégmágus','Az alak a hegyek fölött','A krónikák szerint az ősi rúnák titkát ismeri. Lorena csak egy mozdulatlan, fekete alakot lát, mielőtt a hegyeken megindul a fagy.'],
  [1,'thomas','Thomas Lurthea','Limpia trónörököse','Épp húszéves, négy évet töltött a Kolosszus katonai akadémiáján. Az Ezüst Erdőben két kadét parancsnoka. Ha sikerrel járnak, apja Holdja lesz. Attól fél, hogy ezzel évtizedekre megpecsételi a sorsát.'],
  [1,'spancer','Spancer','Az Aranyhadsereg kadétja','Egyedül ő szólíthatja a nevén a herceget. A nyeregben bizonytalan, de amikor kardot kell rántani, Thomas mindig számíthatott rá.'],
  [1,'lender','Lender','A mágusosztag kadétja','Két egymást követő évben bukott meg a záróvizsgán. Az erdőben ő figyelmezteti először a többieket, hogy talán körbejárnak. Fekete haja mögé rejti az arcát, és hallgat, ha az akadémiára kerüléséről faggatják.'],
  [1,'forest','Varázsszőr','Thomas hátasa','Hófehér, két ívelt, elefántcsontszínű szarvval. Egykor királyok és nagy mágusok hátasa volt. A vadászatok és a háborúk után alig maradt belőlük.'],
  [1,'eagle','Az arany sas','Az uralkodók madara','Lender szerint százévente egyszer kerül halandó szeme elé. A hagyomány békét és jólétet ígér annak a kornak, amelyben feltűnik.'],
  [1,'ravens','A hollók','Az Ezüst Erdő raja','A lombok közt várakozó madarak egyszerre mozdulnak. Spancer egyetlen családról tud, amely képes parancsolni nekik.'],
  [1,'uther','Uther Lurthea','Limpia királya','Thomas apja. A fia számára a legnehezebb próba mindig az volt, hogy megfeleljen az elvárásainak. A király hangja az Ezüst Erdőig követi.'],
  [1,'ginerva','Ginerva Volumber','Limpia királynéja','Kétszer mondott igent Uthernek. Először a frostai hóban, aztán az Isteni Palota udvarán. Amikor az újszülött Thomas megszorította az ujját, úgy érezte, bárkitől meg tudja védeni a fiát.'],
  [1,'ludov','Ludov','A Rózsa-kikötők harcosa','Rövidre nyírt vörös haj, határozott vonások. Thomas a Kolosszuson szeretett bele. Egy régi törvény miatt a közös jövőjükről nem dönthetnek szabadon.'],
  [2,"danzoo","Danzoo Lurthea","Limpia új trónörököse","Tizenöt éves. A palota titkos járatait szívesebben kutatja, mint a családja múltját. Thomas halála óta egy kérdés kísérti. Vajon őt is ugyanúgy megváltoztatja majd az apja, mint a bátyját?"],
  [2,"liona","Liona Lurthea","Danzoo ikernővére","Két perccel idősebb az öccsénél. Danzoo egy pillantásából is tudja, mit érez. Olykor mégis úgy néz rá, mint egy idegenre, és később semmire sem emlékszik."],
  [2,"martin","Martin Lurthea","A legkisebb herceg","Az ötéves Martin a nővérénél keres vigaszt, amikor a király hazahívatja az ikreket. Apja egyetlen szavára megtanul hang nélkül sírni."],
  [2,"lance","Lance Selavir","Az elit gárda parancsnoka","A király egyik legmegbízhatóbb harcosa. A kard, a tűz és a méreg sem fog rajta. Amikor személyesen várja az ikreket az iskola előtt, Danzoo tudja, hogy nagy a baj."],
  [2,"joko","Joko professzor","A varázsiskola tanára","Gyakran elbóbiskol az asztalánál. Az égi bajnokokról viszont olyan lelkesen mesélt, hogy Danzoo máig emlékszik minden szavára."],
  [2,"ponzo","Ponzo","Udvarmester","Az érkező vendégekről mindenkinél hamarabb tud. Liona örömmel hallgatja a híreit, Danzoo viszont gyanakszik rá, és óva inti tőle a nővérét."],
  [2,"guard","A palotaőrség","Az aranypáncélosok","Sorfalat állnak a varázsiskola előtt és lándzsával őrzik a palota tornyát. A sebesült trónörökös kérésére sem térnek el a kötelességüktől."],
  [2,"doctor","Az ügyeletes orvos","A palota gyógyítója","Zöld fényű mágiájával csillapítja a vérzést. Ha ez kevés, apró ujjmozdulatokkal irányítja a levegőbe emelkedő ezüsttűt."],
  [2,"orderly","Az ápoló","Az orvos segédje","Ő készíti elő Danzoo vállát a kezelésre. Amíg az orvos a tűt vezeti, az ápoló gondoskodik róla, hogy a herceg mozdulatlan maradjon."],
  [2,"mothers","Az Anyák","A templom papnői","Ginerva hozzájuk fordul, amikor az ősi szertartás szerint akar búcsút venni Thomastól. Hitük jelét, az ötszirmú virágot a királyné a gyermekei ruhájába varrja."],
  [2,"rose","Rózsa","Az utolsó bajnok","Az égiek közül ő távozott utolsóként. Ginerva abban reménykedik, hogy az Anyák meg tudják idézni fia temetésére."],
  [2,"oldking","Danzoo Valkűr","Limpia tizenötödik uralkodója","A király, akiről Uther a második fiát elnevezte. Kimondta, hogy ha van fiúörökös, őt illeti a trón, akkor is, ha a nővérei előbb születtek."],
  [2,"leila","Leila Thodor","Danzoo Valkűr királynéja","Négy lány után fiút szült. Férje ekkor írta át az öröklés rendjét. Évszázadokkal később ezzel a törvénnyel dől el az ikrek sorsa."],
  [2,"twintutor","Az ikrek nevelőnője","Danzoo és Liona nevelője","Reggelente az ikrek még el tudják rejteni az ételt. Ebédnél már a nevelőnő figyeli őket. Ha nem esznek, szól a királynak."],
  [2,"elyra","Elyra","Az égi bajnokok egyike","Egy halandót választott társául. A férfi, akire isteni erejét hagyta, Limpia első emberi királya lett."],
  [2,"ranekton","I. Ranekton Valkűr","Limpia első emberi királya","Rioderos Valkűr volt a neve, amikor beleszeretett Elyrába. A bajnok ráruházta az erejét. A trónra már I. Ranekton néven lépett."],
  [2,"champions","Az égi bajnokok","A lebegő város építői","Joko professzor szerint az istenek csatája után tizenkét égi katona maradt a földön. A magasba emelték a várost, hogy közelebb lehessenek elveszett otthonukhoz."],
  [2,"leva","A lévák","A lebegő város őrei","A bajnokok mágiája tartja egyben ezeket az ősi kőgólemeket. Hangtalanul siklanak a palota tornyai között. Jégkék szemük minden mozdulatot követ, de az arcuk rezzenéstelen marad."],
  [2,"harparia","A Harpariák","Szárnyas hátasok","Vékony vörös csőrük kattogásától Danzoo hátán feláll a szőr. Repülés közben kedvük szerint változtatják a súlyukat. Ők kötik össze a Völgyet a fellegvárral."],
  [2,"wolf","Az óriásfarkas","Thomas egykori hátasa","A kis Danzoo a bátyja mellett, a hófehér farkas hátán látta ébredezni az erdőt. Ebben az emlékében Thomas még nevet."],
  [2,"silverbird","Az ezüstmadár","Danzoo álmának hírnöke","A királyszobrok között suhan el a fiú arca előtt. Danzoo a nyomába ered, és olyasvalakit talál a kertben, akinek semmi keresnivalója a halott uralkodók között."],
  [3,"prixy","Prixy Florento","Az Ezüst Rend Főháza","Huszonnyolc évesen kapta meg az ezüstkoronát. Négy év telt el azóta, és Prixy már számolja a napokat, amíg továbbadhatja. Az ablakából belátja az egész várost, amelynek a sorsáról most döntenie kell."],
  [3,"ahel","Ahel Florento","Az Ezüst Rend hadvezére","Prixy bátyja gyerekkora óta mindenben verseng a húgával. Szeret azzal kérkedni, hogy a hadvezéri posztot választotta volna a korona helyett. Prixy emlékszik rá, milyen arcot vágott a koronázásán."],
  [3,"rohendar","Madam Rohendar","A Mágus Tanács Tisztje","A szemüvege ferde, a köpenye makulátlan. A botján forgó fénygömb mellett Prixy egyetlen rezdülése sem maradhat titokban. Rohendarra bízták, hogy őrizze meg a rendet a herceg halála után."],
  [3,"envoys","A két küldött","Rohendar kísérői","Hófehér köpenyükön a Tanács madara. Egyetlen szó nélkül várják a Főházat a Százszín Templom kapujában."],
  [3,"steward","Az intéző","A Százszín Templom szolgálatában","Prixy szigorúan meghagyta, hogy senkit se engedjen be. Amikor a Tanács küldöttsége megérkezik, az intéző mégis bekopog."],
  [3,"florentos","A Florento szülők","Prixy és Ahel szülei","A választás napján az édesanyjuk mindkét gyerekének a kedvencét főzte. Az édesapjuk sírt büszkeségében. Prixynek egy évvel később már mindkettejüktől búcsút kellett vennie."],
  [3,"elders","A három vén","A Florento család döntéshozói","Miután az Óházak a Florentókat választották, a három vénre maradt a döntés, ki viselje a koronát a négy utód közül. Ahel kiszámíthatatlansága sokat nyomott a latban."],
  [3,"vasszakal","Vasszakál","Ezüst Város ostromlója","Évszázadokkal ezelőtt frostai harcosaival csaknem eltörölte az Ezüst Rendet. A támadás emlékét egy festmény őrzi Prixy dolgozószobájában."],
  [4,"lilly","Lilly Lurthea","A Büszkeségek Völgyének úrnője","Szarvkőn született egy gazdálkodó családban. Tizennyolc éve Mangus felesége, három lány anyja. Negyvenévesen már pontosan tudja, mikor kell mosolyognia, és mikor kell magára zárnia az ajtót."],
  [4,"mangus","Mangus Lurthea","A Lurthea-ház legidősebb tagja","Kilencvenöt évesen is azt állítja, hogy csak a sírjából visszatérő apja végezhetne vele. Dédunokaöccse, Uther király a Birodalom Holdjának szemelte ki. Mangusnak azonban rég elment a kedve az udvari politikától."],
  [4,"attendant","Az udvarhölgy","A fekete hajú lány","Amikor Lilly belép a szobába, a lány a herceg ágya mellett áll. Egy szót sem szól. A hercegnő mégis pontosan felismeri a félelmet a szemében."],
  [4,"heralda","Heralda Lurthea","A legidősebb lány","Tizennyolc éves. Vonásaiban az apjára ütött. Lilly a lányai jövőjéről beszél, de amikor a trónörökös kerül szóba, Heralda nevét már félre is söpri."],
  [4,"olivia","Olivia Lurthea","A középső lány","Tizenöt éves, akárcsak Danzoo herceg. Lilly a saját fiatalkori arcát és makacsságát látja benne. A szülei zárt ajtók mögött tárgyalnak a jövőjéről."],
  [5,"paulina","Paulina Volumber","Ginerva nővére","A Volumberek biztosra vették, hogy Uther őt viszi magával Limpiába. Amikor a király mégis Ginervának nyújtotta a kezét, a család a választásért Ginervát hibáztatta."],
  [5,"volumber","Ginerva apja","A Volumber család feje","Háza a Jégkirály nevében kormányoz északon. Ginerva emlékeiben az apja makacs ember, aki valaha őt szerette a legjobban a gyermekei közül."],
  [5,"iceking","A Jégkirály","Frosta uralkodója","Uther választ vár tőle Thomas temetésére küldött meghívására. Ahogy telnek a napok, egyre kevésbé biztos abban, hogy számíthat az északiakra a közelgő háborúban."],
  [5,"seneca","Seneca Lurthea","Uther apja","Ő szövetkezett az északiakkal Lavos ellen. Mangus úgy emlékszik, hogy a kőszívű király arca is elsápadt, amikor meglátta, mit tettek a szövetségesei."],
  [5,"vivien","Vivien Volumber Lurthea","Uther anyja","Északról érkezett a Lurtheák udvarába, akárcsak később Ginerva. Két fia született Senecától. A királlyal folytatott vitája közben Ginerva egy pillanatra bepillantást nyer abba, milyen lehetett Vivien élete a palotában."],
  [5,"elizabeth","Elizabeth Lurthea","Az első Lurthea a trónon","1865-ben lépett a Valkűrök helyébe. Johanna, a páncélos királynő volt a példaképe. Uther dolgozószobájában az uralkodók arcképei közül egyedül az övé hiányzik."],
  [5,"frostans","A frostaiak","A jeges fenyvesek népe","Milliók élnek Frosta erdeiben. Ötvenöt évvel Lavos ostroma után Uther még mindig attól fél, hogy egyszer Limpia ellen fordulnak."],
  [5,"healers","A gyógyító mágusok","Thomas születésének tanúi","A nemesek már az ünnepre gyülekeznek, amikor a palotában még a herceg életéért küzdenek. A mágusok minden erejére szükség van, hogy Ginerva karjába vehesse a fiát."],
  [5,"maid","A szolgálólány","A királyné szolgálatában","Reggel ő hozza a házmester üzenetét. Uther a dolgozószobájában várja a királynét. Ginerva még órákkal később is hallja a lány szavait."],
  [6,"divine","Divine","Prixy testőre","A hetedik ezüstlovas. Két méter magas, és ha mellé lép, egészen el tudja takarni Prixyt a tömeg elől. A felvonulás alatt az arcok helyett a kezeket és az ablakréseket figyeli."],
  [6,"dolor","Dolor","Az Ezüst Rend Főbírója","Családja alapította és építtette a bíróságot. Dolor szaván ítéletek múlnak, a háta mögött mégis akadnak, akik csak a bőre vörösét látják."],
  [6,"oldlord","Az Óházak vénje","A legidősebb élő főúr","A Főbíró mellett vonul a menetben. Annyi forradalmi ünnepet látott már, hogy még arra is emlékszik, amikor egy megvadult hüllőt szabadítottak a tömegre."],
  [6,"dresser","Az öltöztetőnő","A három szolgálólány egyike","Reggel ő húzza szorosra a lila selyemruhát. Estére, mire az utolsó zsinórt is kioldja, Prixy olyasmit kérdez tőle, amire a palotában kevesen mernének őszintén felelni."],
  [6,"highpriest","A főpap","A Történetek Könyvének olvasója","A Szabadság szobránál csak az ő hangját hallani. Évről évre az elődök tetteit idézi fel. Idén egy sikoly szakítja félbe."],
  [6,"priestess","A főpapnő","Az ünnepi szertartás őre","A főpappal együtt Prixy vállára helyezi az ezüst nyakéket. A menet végén még egyszer találkoznak a templom kapujában, ahol a jogart kell átadnia."],
  [6,"assassin","A merénylő","Az ismeretlen nefilin","Rongyokba öltözött, zöld bőrű öregember. Úgy tör át a katonák sorfalán, hogy alig jut idő közbelépni. Prixynek csak később jut eszébe, milyen drága lehetett a tőre."],
  [6,"violetguard","A lila vértes","A bírák testőre","Négyen kísérik a bírákat az ünnepen. Amikor a sorfal szétnyílik, egyikük még Divine-nál is hamarabb ránt kardot."],
  [6,"silverguard","Az ezüstlovasok","A Főház védelmezői","Heten indulnak útnak ezüstszőrű lovakon. A templomban elég egy fenyegető mozdulat, és máris kivont pengékkel védik a Florento testvéreket."],
  [6,"silvermounts","Az ezüstszőrű lovak","A Főház hét hátasa","A menetben hét lovas kíséri a Főházat. Amikor a hetedik ló Prixy mellé ér, Divine jelenti, hogy a papok készen állnak."],
  [6,"festivalreptile","A megvadult hüllő","Egy régi ünnep emléke","Az óházi nemes azzal próbálja csitítani Dolort, hogy máskor is történt baj. Egyszer egy megvadult hüllőt szabadítottak a tömegre."],
  [6,"grandma","Prixy nagymamája","A fésű hangja","Amikor Prixy egy régi délutánt idéz fel, először a fésű puha sercegését hallja. Aztán meglátja a nagymamáját, amint sötét haját fésüli."],
  [6,"friend","A gyerekkori barátnő","Az erdőszéli emlék","A fűben heverve addig nevettek, amíg az erdő széle is visszhangzott tőlük. Prixy egy apró, szivárványszínű buborékban látja viszont."],
  [6,"sailor","A hajósfiú","Prixy első szerelme","Idegen földről érkezett. Az ünnep estéjén a félénk csókja is visszatér Prixy emlékeiben."],
  [7,"rod","Rod Thodor","A Háború Mestere","Sagar ura ezúttal magával viszi a fiát a király elé. Azt szeretné, hogy Holden megtanulja, hogyan lehet lebeszélni egy gyászoló uralkodót a háborúról. A kihallgatás végére másból kell leckét adnia."],
  [7,"holden","Holden Thodor","A Thodor-ház örököse","Egy fejjel magasodik az apja fölé. A király külön engedélyével hallgathatja meg a haditanácsot. A legnehezebb feladata, hogy uralkodjon az arcvonásain."],
  [7,"julianna","Johanna Thodor","Rod lánya","Amikor az apja a királynál járt, Julianna néven emlegették. A lakomán Rod Johannaként mutatja be. Uther már akkor elsápad, amikor meglátja a haját."],
  [7,"anhurt","Anhurt Woltenger","Dontos oroszlánkirálya","A lázadás leverésekor a szeme láttára veszítette el az örökösét. Rod szerint Anhurt két régi ellenségén is bosszút állhatna, ha egymásnak ugrasztaná Limpiát és az Ezüst Rendet."],
  [7,"lionheir","Dontos örököse","Anhurt fia","Limpia egyik katonája végzett vele fénymágiával. Uther a győzelmét emlegeti, Rodnak viszont az jut eszébe, mit láthatott azon a napon a fiú apja."],
  [7,"noel","Noel Fosterlick","Soras hadvezére","Egykor Uther udvarában élt. A király Ponzo beszámolója után száműzte. Azóta sereget vezet ott, ahol a saskatonák és a nefilinek évszázadok óta harcolnak egymással."],
  [7,"rohan","Rohan Fosterlick","Soras királya","Agancskoronát visel, és mély heg szeli át az arcát. Rod úgy véli, hogy Noel hazaküldésével Uther az apját is vérig sértette."],
  [7,"eagleriders","A saskatonák","Soras égi lovasai","A hegyek fölött óriási sasok hátán repülnek. Ha Limpia az Ezüst Rend ellen indul, régi ellenségük úgy gyengül meg, hogy nekik szárnyra sem kell kelniük."],
  [7,"uriel","Uriel Forjd","Aqraba királynője","A Cápaúr lánya. A partvidékről érkező jelentések újabb és újabb hajókról szólnak. Azt már Rod is csak találgatja, mikor és ki ellen indulhat el a flotta."],
  [7,"walter","Walter Forjd","A néhai Cápaúr","A családját ért mérgezésért Limpiát tette felelőssé. Seneca királlyal vívott utolsó párviadalát márványba faragták. Uther a győzelmet idézi fel. Rod arra is emlékszik, milyen árat fizetett érte Seneca."],
  [7,"cadet","A beépített kadét","Rod egyik feltevése","Egyetlen hamis parancs is elég lett volna ahhoz, hogy Thomas az Ezüst Erdőben kössön ki. Rod egy lehetőséget vázol fel. Azt sem tudja biztosan, volt-e áruló az akadémián."],
  [8,"mimi","Mimi Lurthea","Lilly legkisebb lánya","Kék ruhában szeretne megérkezni a fellegvárba. Ha apja felemeli a hangját, Mimi befogja a fülét, lehunyja a szemét és magában számol."],
  [8,"ered","Ered Dandarion","A lovas kíséret kapitánya","Lord Dén fia egykor éjjelente a kaszárnyánál találkozott Lillyvel. Mostanában inkább még egy őrséget vállal, csak ne kelljen az asszony szemébe néznie."],
  [8,"innkeeper","Tej falu fogadósa","A királyi szállás gondnoka","Az udvartartás érkezésének hírére minden fekhelyet számba vesz. Négy vendége áll előtte, de már csak egyetlen ágya maradt."],
  [8,"horthy","Horthy Lurthea","A birodalom első Holdja","A Viharbirodalom hercege a még gyermek Sierra helyett kormányzott. Megtiltotta a kínzást az istenek palotájában. Mangus a lányainak is büszkén mesél az őséről."],
  [8,"sierra","Sierra Valkűr","A gyermek királynő","A legkisebb lányként került a trónra. Amíg elég idős nem lett az uralkodáshoz, rokona, Horthy Lurthea tartotta kezében a gyeplőt."],
  [8,"den","Lord Dén Dandarion","Ered apja","A Dandarion-ház kovácsainak keze munkáját a kapitány sötét páncélján is látni. Ered még a poros úton, a herceg előtt is úgy ül a nyeregben, ahogy egy nagyúr fiához illik."],
  [8,"parents","Lilly szülei","Szarvkői gazdálkodók","Ha nemesi kíséret érkezett a faluba, otthon a téli készleteket féltették. Lilly az anyjától tanulta, hogyan csillapítsa le a dühét három lassú lélegzettel."],
  [8,"escort","A fekete kesztyűsök","A tizenkét lovas","A Lurthea-ház fegyveresei a málhás szekereket és az aranyhintót kísérik. A fekete vakondprém kesztyűt még a nyári hőségben sem veszik le."],
  [8,"tavernguards","A két katona","Mangus asztaltársai","A kocsmában füttyel kísérik az udvarhölgy táncát. Mire észreveszik az ajtóban álló asszonyt, már késő."],
  [8,"serpents","Az északi kígyónép","A Lurtheák régi ellenségei","Mangus történetében az ősei a kígyónéppel is hadban álltak. A fekete fagy végül mindent elpusztított, ami kedves volt az északiaknak."],
  [8,"fisharmy","A vízi harcosok","Aqraba serege","Hajóik Limpia felé indultak. Mangus még évtizedekkel később is emlékszik rá, milyen nehezen adták fel Walter vasból és kőből emelt várát."],
  [8,"senecawolf","Seneca fehér farkasa","Az aranyhadsereg élén","Mangus szerint a király a leghatalmasabb fehér farkasán szállt hajóra. Aqraba partján az állat gazdájával együtt a roham élén tört előre."],
  [8,"villagers","Tej falu népe","A vendéglátók","Amikor az aranyhintó átgördül a kapun, a házak előtt mindenki meghajol. Lilly pontosan tudja, mit suttognak majd a csukott ajtók mögött."],
  [9,"joben","Joben","Az arkanóriai ruhatervező","Ő öltöztette Danzoot Thomas trónörökösi ünnepségére is. A herceg még emlékszik, mennyire szúrt a bronzszövet. Most egyetlen kérdésére megáll Joben kezében a fésű."],
  [9,"motherpriest","Az Anya-papnő","Thomas búcsúztatója","Pitypangot szőttek a fátylába. Ginerva elérte, hogy az idős papnő a palota kapujában az ősi áldással indítsa utolsó útjára a fiát."],
  [9,"royalguard","A gárdista","A királyné kísérője","Társaival a lépcsőnél várja a családot. Amikor indulásra szólítja a királynét, Danzoo éppen az öccsének tesz egy ígéretet."],
  [9,"ozyak","Ozyak","Az első varázsló","A palota kapujának faragásain sárkányok között látható. A gyászmenet az ő alakja alatt lép ki a nyári napfénybe."],
  [9,"mourners","A gyászolók","Limpia előkelői","Hadvezérek, tanácstagok és nemesek várják a családot a csarnokban. Több mint ötszázan kísérik el Thomast a kert bejáratáig."],
  [9,"aqrobius","Aqrobius","A vizek ura","Az Anya-papnő őt szólítja meg elsőként a búcsúáldásban. Arra kéri, hogy mossa le Thomasról a földi port, és adjon neki örök szellemi életet."],
  [9,"ziasz","Ziász","A láng istene","A víz után a tűz következik az áldásban. A papnő tisztaságot és őszinte szívet kér Ziásztól a hercegnek."],
  [9,"pholine","Pholine","A gyógyítás istennője","A papnő azért fohászkodik, hogy Pholine gyógyító fénye ragyogja be Thomast az ismeretlen ösvényen. A templomban otthonért és jólétért is hozzá fordulnak."],
  [9,"tailez","Tailez","Az őrzők ura","Az Anya-papnő arra kéri, hogy emeljen pajzsot az elesett herceg köré. Védelmében Thomas szelleme végre megpihenhet."],
  [2,"meredy","Szent Meredy","Mindenki anyja","Az Anyák rendje az ő tanításait követi. A gyászmenet indulása előtt az idős papnő hozzá intézi utolsó kérését. Nyissa meg országa kapuit Thomas előtt."],
  [10,"peris","Peris Kékszárny","Soras diplomatája és intézője","A pilótasisak alatt rövid kék haj, a védőszemüveg mögött zafírkék szem. Olyan könnyedén szökell fel az Égikert lépcsőin, hogy a két nefilin hamar szem elől téveszti."],
  [10,"kukorica","Kukorica","Peris óriássasa","Ezüsttollainak simogatásától elbóbiskol. Egyetlen szem érett kukorica láttán viszont jobb, ha senki sem nyúl a csőre közelébe."],
  [10,"selena","Selena","Shinra zafír gyöngyszeme","Rohan néhai felesége. Prixy a limpiai találkozó óta emlékszik bokáig érő fekete hajára és arra, hogyan nézett rá Uther. Rohan azt meséli el, milyen anya volt."],
  [10,"daron","Daron Fosterlick","Csőrfészek ura","Rohan legidősebb fia. Harmincévesen megnősült. Apja ezt az elsők között újságolja el Prixynek, amikor két év után újra találkoznak."],
  [10,"pier","Pier Fosterlick","Keserű Vár ura","Rohan fia és három gyermek apja. A király büszkén számol be az unokáiról, mielőtt a Limpiából hazaküldött Noelre terelődik a szó."],
  [10,"eaglets","A három sasfióka","Rohan kísérete","Kettőnek bronzszínű a tolla, a harmadiknak kék. A király minden lépésére több apró lépéssel felelnek. Még a sötét alagútba is követik."],
  [10,"animorphs","Az animorf mágusok","A tollas sorasiak","Az egyikük hollófekete, a másik kéken és zölden csillog. Sárga csőr csattan a piaci csendben, ahogy a két idegent méregetik."],
  [10,"eggman","A tojásárus","Az égtoronyi piac lakója","Tojással teli tálat egyensúlyoz a kezében. Amikor a Florento testvérek mellé érnek, megáll, és a lábuk elé köp."],
  [10,"wingedhorses","Az ezüstszárnyas lovak","A Főház négy hátasa","A felhők között húzzák az ezüsthintót. A keskeny párkányon egyetlen szárnycsapás elég hozzá, hogy mind a négyen megbokrosodjanak."],
  [10,"antleredeagle","Az agancsos aranysas","Soras szent madara","Az Égikert kupoláján királyok és királynék nyújtják felé a kezüket. Peris szerint az óriássas egyedül Soras uralkodóját fogadja el gazdájának."],
  [10,"dragoneagle","A sárkánysas","A királyi lakrész őre","Három feje van. Aki az Égikertből a király szobái felé indul, csak akkor juthat el mellette, ha tiszta sorasi mágusvér folyik az ereiben."],
  [10,"shadowhunters","Az Árnyvadászok","Prixy különleges alakulata","Ők kutatják fel az Ezüst Rend határát átlépő kémeket. Rohan beszámolója után Prixynek jó néhány kérdése volna hozzájuk."],
  [10,"sorasscout","A sorasi megfigyelő","Rohan katonája","A király parancsára az Ezüst Erdőben járt. Olyan mágia nyomára bukkant, amelyet évszázadok óta elveszettnek hittek."],
  [10,"rockprisoners","A sziklabörtön rabjai","A hegy foglyai","Az ablakokat a függőleges sziklafalba vágták. Amikor Rohan botjának fénye felgyújtja a mécseseket, a rabok a szemük elé kapják a kezüket."],

  [11,"thoros","Thoros Berendik","A Sárpatak utca lakója","Sárga szemében gyerekkora óta ugyanaz a palota tükröződik. Tizennégy éve abból él, amit a Völgy előkelő urai zárt ajtók mögött hajlandók megfizetni. A szobát már maga bérli."],
  [11,"johannapek","Johanna","A Völgy öreg pékje","Ismeri Thorost, és tudja, hogy éhes. Azt is tudja, mennyibe kerülne holnap újra begyújtani a kemencét, ha ma hitelbe adná a kenyeret."],
  [11,"edmund","Edmund","A félszemű csavargó","Meleg ágyat és teli hasat ígért az éhező Thorosnak. A pénzt ő tette zsebre. Mire elég aranya gyűlt, eltűnt, de az első szabályát Thoros máig hallja."],
  [11,"pofa","Pofa","Thoros megbízója","Ő dönti el, melyik este kinél dolgozik Thoros. A herceg temetésére érkező külföldi vendégek közül sokan hivatalosak a borkereskedő asztalához. Pofa oda osztotta be Thorost."],
  [11,"daran","Daran Gialsik","A borkereskedő","A Völgyben híre van a mulatságainak. Aki nála bort tölt a vendégeknek, annak azzal is számolnia kell, hogy a vendég magával viszi."],
  [11,"patkany","A Patkány","Kincs Város alvilágának alakja","Bíbor kabátban jár, tollas kalapja alól két vörös szem villan elő. Thoros többször látta Edmundot a szürke bundájú patkánnyal és az embereivel üzletelni. Ha a félszemű még él, náluk keresné először."],

  [12,"silverfour","A négy nefilin követ","Az Ezüst Rend küldöttei","Négy lila selyemruhás alak magasodik a vendégek fölé. A királyné legszívesebben kiküldené őket a teremből. Uther ragaszkodik hozzá, hogy maradjanak."],
  [12,"loenda","Loenda","Dontos párducarcú harcosa","Thomas az Akadémia utolsó évében a Három Tusán győzte le. Barátként váltak el. Loenda most a többi vendég között hallgatja, ahogy a király felidézi a küzdelmüket."],
  [12,"andrua","Az andruák","Az Erdőség ősi varázslényei","Alig érnek fel az asztalig. Opálkék arcuk láttán Ginervának rögtön eszébe jut, milyen büszkén mesélt a fia a megmentésükről. Aztán az is, mivel vendégelték meg."],
  [12,"vazushi","Vazushi","A trovinicák vezére","Thomas még az Akadémián tanult, amikor térdre kényszerítette a rettegett vezért. Uther ezzel a győzelemmel kezdi a fia tetteinek sorát."],
  [12,"mages","A Mágus Tanács","A holló jelét viselő mesterek","A csarnok jobb oldalán ülnek, fehér köpenyükön fekete keretbe foglalt holló. Ginerva végigpillant az arcukon. Egyikükről sem tud leolvasni semmit."],
  [12,"woodsmen","Az Erdőség harcosai","A vadbőrös küldöttség","A díszruhák között messziről kitűnnek sebhelyes arcukkal és nehéz prémjeikkel. A felszolgálók minden mozdulatát figyelik."],
  [12,"dontos","Dontos küldöttei","Az animorf vendégek","Halk morgással társalognak a lakomán. Amikor a szolgák elhaladnak mellettük a sült húsokkal, egyszerre fordítják utánuk az orrukat."],
  [12,"phoenixqueens","A főnixkirálynők","A tűz népének uralkodói","Ginerva gyerekként a krónikákban csodálta lángvörös hajukat. Uther is jól ismeri ezeket az arcokat. Az apja tanította meg rá, hogy féljen tőlük."],

  [13,"septablessing","Az anya és az újszülött","A Szepta szent vizében","Lilly a Szeptáról hallott történetekre gondol. Az asszony Meredy áldását remélve hozta világra gyermekét a szent vízben."],
  [13,"septajudgment","A megvakult asszony","A vérvörös medence története","A rendről szóló történetekben a víz ítélkezhet is. Lilly úgy hallotta, hogy volt, aki vakon és némán került ki a medencéből."],
  [13,"rainfolk","Az éhezők","Meredy legendája","Az Anya történetében rájuk haragudott Meredy. Az ő kiszáradt földjükre hullik végül az eső."],
  [13,"labyrinthcourt","A hadurak és a kémek","A király emberei a labirintusban","Ginerva szerint a labirintusban mindegyikük másért hajolt Thomas fölé. Mire ő bejutott, alig ismert rá a fiára."],
  [13,"swornmother","A felesküdött Anya","Meredy papnője","Azt kérdezi Lillytől, miért imádkozik. Amikor a lányokra tereli a szót, elmélyül a hangja. Lilly még azután is érzi ujjain a szorítását, hogy a papnő eltűnt az oszlopok között."],
  [13,"akron","Akron","A természet istene","Meredyvel szemközt áll, a márványba vésett virág egyik szirmán. Aki bőséges termésért jött a templomba, az ő lábánál gyújt gyertyát."],
  [13,"sebastian","Sebastian Serman","Szarvkő hercege","Lilly első férje. A birodalom legszebb férfijának tartották. Lilly a temetéséről a virágok illatára emlékszik a legélesebben. Annyi volt belőlük, hogy a ravatalig sem jutott el."],
  [13,"otis","Otis Serman","Szarvkő királya","Lilly éppolyan kőszívűnek ismerte, mint a Lurthea férfiakat. Sebastian ravatalánál mégis az egész udvar láthatta, ahogy a király megsiratja a fiát."],
  [13,"colt","Colt Serman","Sebastian fivére","Sebastian halála után Lilly még egyszer megpróbálta megszerezni a szarvkői koronát. Coltnál még a legszebb mosolyával sem ért célt."],
  [13,"embalmers","A balzsamozó mágusok","A holtak gondozói","A sminkmesterekkel együtt készítették fel Mangust az utolsó búcsúra. Lilly alig lép az oltárhoz, máris a levendulás kendőjéért nyúl."],

  [14,"berington","Berington Orthea","A király ezredese","A Vermer vidékét uraló család sarja. Uther már a tanácsülés előtt beszélt róla a hadvezérekkel. Rod az aranyselyem és az édes mézvirágillat mögött egy egészen apró részletre figyel fel."],
  [14,"christen","Christen Garth","Az oktatás mestere","Az ő dolga, hogy minden mágusból felelős polgár váljék. Amikor Uther parancsot ad a nefilinek elfogására, Christen maga előtt látja a Kolosszus Akadémia padsorait."],
  [14,"ladvig","Fodor Ladvig","A kincstárnok","A hosszú nyaka miatt Zsiráfnak hívják. Ha a király szándékairól van szó, mindig akad mondanivalója. Amikor Gidion a kincstár felől érdeklődik, hirtelen elfogy a szava."],
  [14,"gidion","Gidion Colt","Az építészet mestere","Egy fejjel magasodik Uther fölé. Emlékszik rá, amikor a király az asztalánál ült, és arra is, mennyi aranyba kerültek a mágiát hárító tornyok. Mindkettőt szóvá teszi."],
  [14,"helas","Helas","A Titkok Mestere","A palota őreivel ellentétben ennek a lévának ibolyaszínű a szeme. Évszázadok óta ül a tanácsban. Amikor megszólal, Rod először a talpában érzi a hangját."],
  [14,"udor","Udor és a felesége","A Véres Kapu története","Peris szerint egy nefilin szúrta meg az ősük várandós feleségét. Rod egészen máshogy ismeri a történetet. Az ő változatában maga Udor Fosterlick tartotta a fegyvert."],
  [14,"gidionwife","Gidion felesége","A félnefilin háziasszony","Uther király egyszer az ő levesét ette. Gidion most a tanács színe előtt kérdezi meg, mit tegyen, ha a parancs a feleségére is vonatkozik."],
  [14,"rodwife","Olga","Holden és Johanna édesanyja","Johanna elbúcsúzhatott tőle, mielőtt útnak indult. Holden attól fél, hogy ő már nem ér haza időben. Rod szerint a feleségénél makacsabb mágust még nem hordott hátán a föld."],

  [15,"foribius","Foribius Lurthea","A vérszerződés királya","A csata közepén lovagolt a jégkirály elé. Felajánlotta, hogy feleségül veszi az egyik lányát, és törvénybe iktatja, hogy Limpia trónörökösei ezentúl mindig Frostából házasodjanak."],
  [15,"richard","Richard Iceberg","Frosta jégkirálya","A kék bőrű, hegyes szarvú uralkodó egyszer már elfoglalta Limpia márványtrónját. Aztán kezet fogott Foribiusszal. Az alkujuk még ma is megszabja, kit vehet feleségül Danzoo."],
  [15,"witness","A völgyi katona","A kocsmai gyilkosság tanúja","Délelőtt felkeresi Uthert. Elmondja, mit látott a kocsmában, amikor Lilly késsel a kezében lépett be az ajtón. Mire megterítenek a családi vacsorához, már csak a királytól hallhatják a történetét."],
  [15,"nanny","Martin dajkája","A kis herceg gondozója","Uther szerint az ötéves Martin a dajkája mellett is jól meglesz, amíg az anyja északon jár. Ginerva a fiát ölelve próbálja meggyőzni az ellenkezőjéről."],

  [16,"goldvisor","Az aranykatona","Az ismeretlen páncélos","Amikor a nagyteremben elhallgat a zene, félrehúzza a lila függönyt. A sisakján át tompán hallatszik a hangja. Thoros hiába próbál belátni a rostély mögé."],
  [16,"shipwright","A hajómérnök","A vörös fiola gazdája","Ahányszor kikötött a hajója, visszajárt Thoroshoz felejteni. Utolsó útja előtt egy aranyba foglalt vörös üvegcsét hagyott nála. A hajót elnyelte az óceán."],
  [16,"blondboy","A szőke fiú","A függöny mögött","A tükör előtt nekiszalad Thorosnak, aztán már szalad is tovább. Mire Thoros utánafordul, a nehéz bársonyfüggöny visszahullik a helyére."],
  [16,"wineguests","Gialsik vendégei","A borkereskedő asztaltársasága","Külföldi nemesek, katonák, mágusok és követek. Daran mindegyikükről tudja, hol nyithatnak piacot a borának. Thoros azt figyeli, melyikük kezében remeg a kehely."],

  [17,"clarisse","Clarisse Cox","A királyi elit gárda hadnagya","A gárda egyetlen női kardforgatója. Lance Selavir mellett aprónak tűnik, de még egy nefilin is nehezen követné a mozdulatait. Ginervának megígéri, hogy egy pillanatra sem hagyják magára."],
  [17,"snowmother","Ginerva édesanyja","A hólánc ajándékozója","A lánya már a déli király udvaráról ábrándozik, amikor az asszony a nyakába kapcsolja az ezüstláncot. A kis üvegben azóta is hull a hó."],
  [17,"skycoach","Oliver","A királyi kocsis","A szállító lények mestere. Mielőtt a négy Harparia nekifeszül a hámnak, Oliver varázslattal a bak deszkáihoz rögzíti magát."],
  [17,"birdkeepers","A Harpariák gondozói","A királyi fogat kísérői","Az öregek egyik kezükben faragott terelőbotot tartanak, a másikban sárga almát. Amíg a madarak az almát ropogtatják, legalább a karmaikat kihúzzák az udvar kövéből."],
  [17,"numpille","A Numpillék","Az aranylovasok hátasai","Hófehér szárnyukat szorosan az oldalukhoz simítják, amíg az indulásra várnak. Homlokuk közepén fordított állású szem figyeli az eget."],

  [18,"porsha","Porsha","Lilly bizalmasa","Mire Lilly felölti a vörös és zöld selymet, Porsha már a hajtűket készíti elő. A felvonóban másféle feladatot kap. Ki kell derítenie, mit akar Rod lánya a királyi udvarban."],
  [18,"hilda","Hilda","A pletykás dajka","Még arra is emlékszik, hány perc telt el a királyi ikrek születése között. Olivia ebből a két percből messzebbre lát, mint az anyja gondolta."],
  [18,"benjamin","Benjamin Lurthea","A Völgy építtetője","Rebeka Valkűr férjeként ő intézte a királyság pénzügyeit. Ered az apjától tanulta, hogy a Büszkeségek Völgye is Benjamin idején épült."],
  [18,"rebeka","Rebeka Valkűr","Limpia királynője","1176-ban örökölte a koronát. Örömét az udvari bálokban lelte. Férjét, Benjamin Lurtheát nevezte ki Holdnak, és rábízta a kormányzás ügyeit."],
  [18,"ivan","Ivan Thodor","Rod bátyja","Rod meglepődik, amikor Lilly megemlíti a bátyját. Azt már nem árulja el neki, hogy Ivan a Thodorok fején szeretné látni a koronát, és az öccsét okolja, amiért ez még mindig csak álom."],
  [18,"pirate","A kalózkapitány","Lilly egykori férje","Lilly vele járta a világot. Tőle tanulta meg, mennyit ér a türelem, amikor az ember szemet vet valamire, ami a másé."],
  [18,"flameguard","Dén tűzmágusai","Az adó behajtói","Ha elmarad az adó, Lord Dén tűzmágusokat küld a faluba. Ered erős embernek tartja az apját. Lilly a lángoló házakra gondol."],
  [18,"forestfolk","A Vörös Erdő lakói","Johanna útitörténete","Varangyemberek, szitakötőtündérek és az apró népek. Johanna azt állítja, mindegyikükkel találkozott az erdőben. Az utóbbiakról Lilly úgy tudta, csak a hegyekben élnek."],


  [18,"sermangardener","A szarvkői kertész","Sebastian emléke","A virágzó kertben Sebastian közel hajol hozzá, hogy megcsodálja a munkáját. Lilly így emlékszik a férjére, aki mindenkiben talált valami dicsérnivalót."],
  [18,"eighthstaff","A nyolcadik emelet szolgái","A királyi lakosztályoknál","A nyitott ajtóból figyelik a nővérek dulakodását. Amikor Lilly rájuk szól, egy pillanat alatt kiürül a folyosó."],
  [18,"drogonianmages","Drogonia tűzmágusai","Arkanória gépeinek rabjai","Lilly a tűzmágiával megáldott nőkről beszél Johannának. Valesterában alig akadnak, Drogoniában a gépeket szolgálják."],
  [19,"flora","Flora Fosterlick","A Saskirály lánya","Egy kérdés kedvéért lemerészkedik a tömlöcbe. Vajon milyen lehet ott élni, ahol szinte mindig szivárvány ragyog?"],
  [19,"eaglewarden","A sasarcú felvigyázó","Égtorony felvigyázója","A rabok mágiáját elnyeli a vas. Ő vízzé válva átjut rajta. Az őrök egyetlen rossz szavát sem tűri."],
  [19,"bronzeeagle","A bronzszínű óriássas","A cella másik foglya","Még sérült szárnnyal is a fiókái elé áll. A csőrén van egy fekete folt, amit Prixy naponta csak néhány percig lát."],
  [19,"blueeaglet","A zafírkék fióka","A kíváncsibbik testvér","Ha a testvére simogatást kap, rögtön odafurakszik. Anyja hiába tereli vissza, mindig megtalálja az utat Prixyhez."],
  [19,"royaleaglet","A kis királysas","Soras szent madara","Lila pihéi közül zöld agancsok bújnak elő. Prixy csak Peris történetéből ismeri a madarat, amelynek egyedül a király lehet a gazdája."],
  [19,"skytowerguards","A tömlöcőrök","A felvigyázó kísérete","Hárman jönnek a fogolyért. Az egyikük félvállról válaszol a felvigyázónak, és egy pillanat múlva már bánja."],
  [19,"trian","Trian","Az ellátás felelőse","Amikor a felvigyázó a sas eledelét kéri számon, az egyik őr Trianra hárítja a felelősséget. Ő maga nincs ott a cellánál."],
  // danzoo4-uj50
  [20,"bladelieutenants","A pengehadnagyok","Az Ezüst Rend kardforgatói","Gunther az ő gyorsaságukkal példálózik. Mire az ellenfél meglátja a penge fényét, már késő kitérnie. Danzoo a Kolosszusban csak elképzeli a csapást."],
  [20,"thebarebels","Théba ostromlói","Lázadó mágusok","Gunther a Giliszta-erdőben végrehajtott mesterszintű küldetésről mesél. Mire társaival a vár alá ért, Lance már végzett az ostromlókkal."],
  [20,"stormclans","A régi viharmágusok","A Lurtheák és a Mundok ősei","Gunther a herceg borostyánszínű szemében ismer rá a két család közös vonására. Ősei akkor indultak útnak, amikor a Fekete Fagy elnyelte a Viharbirodalmat."],
  [20,"gunther","Gunther Mund","A viharok és a jókedv mestere","Lance egykori akadémiai évfolyamtársa. Estra mágusként a szelet és a villámot is uralja. Egyvalami még rajta is kifog. A Kolosszus pora menthetetlenül beleül a fehér zakójába."],
  [20,"goldenguard","Az Aranygárda","A Kolosszus katonái","A gyakorlótér két óra múlva az övék. Danzoo már messziről meghallja a füttyüket és a páncélok csörgését. Ennyi ideje maradt talpra állni."],
  [20,"newphysician","Az új doktor","A palota új orvosa","Elődje távozása után lépett szolgálatba. A Kolosszusból visszaérő herceg őt keresi, mert futás közben újra felszakadt a seb a vállán."],
  [21,"varmir","Varmir","Erdőség vezére","Egyedül neki sikerült közös zászló alá gyűjtenie Erdőség népeit. Berington a legjobb nyomkeresőit küldi utána."],
  [21,"volis","Volis Lurthea","Erdőség meghódítója","Egykor térdre kényszerítette a lázadó kiskirályokat. Rod jól tudja, hogy Volis győzelme óta sok minden megváltozott a rengetegben."],
  [21,"oberion3","III. Oberion Valkűr","A Tébolyult Király","Mindenkiben árulót látott. Amikor megmérgezte a palota élelmét, a saját családját sem kímélte. A folyosó megkopott freskóján még mindig a kezében szorítja a kelyhet."],
  [21,"golbels","Golbels","Johanna emlékeiben","Johanna akkor említi a nevét, amikor a ritka festékmágiáról beszél. A palotában egyedül kell kikevernie a vörös színt."],
  [21,"rubymaid","Johanna szobalánya","A rubinvörös bogarak gyűjtője","Hogy megtudja, mitől olyan szép az úrnője, a kertet járja apró rovarokért. Cserébe egy tégely illatos krémet kap."],
  [21,"foresttrackers","Berington nyomkeresői","A különleges egység mágusai","A legsűrűbb vadonban is észreveszik a legapróbb nyomot. Ezúttal Varmirt kell megtalálniuk."],
  [21,"lawnservant","A gyepet nyíró szolgáló","A palotakertben","A virágok egy érintésre újra kinyílnak. A szalmakalapos szolgáló térden állva, kézi ollóval igazítja a füvet."],
  [21,"dinnerprince","A herceg","Johanna vacsorapartnere","Johanna elbeszélésében a hajszínéről, a tűzmágiájáról és az anyjáról faggatja. A kezéből kiesik a villa."],
  [21,"rubybeetle","Rubinszínű rovar","A vörös festék alapanyaga","A szobalány gyűjti a kertben. Johanna márványmozsárban töri össze a fényes hátú apró bogarakat."],
  [21,"petalsprite","A zöld manók","A virágok gondozói","A pár apró szárnyas lény kettőt csettint, és ismét kifeszülnek a lekókadt szirmok."],
  [21,"rosegnome","A kék gnóm","A rózsák ápolója","A fehér szakállú, kék sapkás gnóm érintésére az elhervadt rózsa magához tér."],
  [21,"hedgegnawer","A sövényrágó","A bokrok formálója","A lapos, szürke jószág a fogaival igazít egyenesre minden kiálló ágat."],
  [21,"gardenfolk","A palotakert apró népe","A kertészek segítői","Johanna az ablakból figyeli őket. Egy kék gnóm a hervadó rózsákat ápolja, egy lapos, szürke kis lény pedig formára rágja a sövényt."],
  [22,"blueguest","A nefilin vendég","A Valkűr utca foglya","Thoros a mulatságon látta utoljára. Akkor még csókok borították a nyakát. Most két aranypáncélos vonszolja végig a sáron."],
  [22,"valleyfamilies","A Völgy családjai","Az Aranygárda útjában","A katonák házról házra járnak. Egy emberasszony is az utcára kerül velük. Thoros a kapualjból hallja, ahogy a félnefilin gyerekek anyának szólítják."],
  [23,"karty","Karthy Heart","Lorena nővére","Amikor leereszkedett a zárókő, lila tűzzel tartotta vissza a fagyot. Ötvenöt éve alszik. A haja már végigér a kőágyról a padlóig."],
  [23,"lavosrear","A kék vértes","A menekülők hátvédje","Lorena hátranéz a palota alatti járatban. A mögöttük futó katona páncélján jégvirágok nyílnak, aztán a fém üvegként megreped."],
  [23,"lavosgate","A kapunál álló katona","Karthy megmentője","Miközben a fagy elnyeli a lila lángokat, egy kesztyűs kéz nyúl ki a zárókő alól. Az utolsó pillanatban rántja be a hercegnőt."],
  [23,"lavosyoung","A Vájatok fiataljai","A Tűz Fészkében","A menedékben születtek. Az idősek még emlékeznek a napfényre, ők viszont csak a felszínre boruló jégről hallottak. Gyanakodva figyelik a királynőt."],
  [23,"sierrastaff","Sierra","A királynő intézője","A Láva Szívéig siet a bányászok hírével. Mire Lorena elé ér, a szemüvegét egészen ellepi a pára."],
  [23,"zikka","Zikka","Arkanória hercege","Nyolc éve vették el apjától Arkanóriát. A herceg már szinte hibátlanul beszéli Lorena nyelvét. Egyetlen kérdésre mégsem ad választ, amellyel a királynő beérné. Hogyan jutott be a lezárt menedékbe?"],
  [23,"zakura","Zakura","Zikka nővére","Zikka szerint a nővére éppen úgy beszélt a világ meghódításáról, mint Lorena. Amikor a királynő rákérdez a sorsára, a herceg félrenéz."],
  [23,"gion","Gion","Zikka nyelvtanára","Lorena Gion érdemének tartja, hogy az idegen herceg úgy ejti a szavaikat, mintha a Lávafolyam partján született volna."],
  [23,"redflower","Vörösvirág","A levél küldője","A menedék kapuján ötvenöt éve nem jut át senki. Vörösvirág üzenete mégis egyenesen a királynő szobájába érkezik."],
  [23,"embroiderer","A vak hímzőasszony","A főnix őrzője","Ő hímezte a királynő termének vörös függönyeire a főnixet. Minden öltésnél imádkozott, minden aranyszállal egy elveszített életre emlékezett."],
  [23,"miners","A Sötét Vájogok bányászai","Vasfejtők","A Lávafolyam túlsó partján dolgoznak. Amióta az Elfeledett Tárna felől áttörtek a mauronikok, a tartóvasakat és egymást is védeniük kell."],
  [23,"mauronik","Mauronikok","A vasevők","Sziklatestű lények, amelyekből a bányászok szelíd példányokat is tartanak. A tárnából érkező vadak megfertőzték a jószágot."],
  [24,"rosa","Rosa","Martin dajkája","Fél éve áll Ginerva szolgálatában. Fagyöbölben mesekönyvből olvas a kis hercegnek, hogy a hangja elnyomja az utcáról beszűrődő lánccsörgést."],
  [24,"portclerk","A hópataki pultos","Két vaskulcs őre","Az aranyvérten felismeri a limpiai farkast. A királyné prémjeire elég egy pillantást vetnie, hogy eldöntse, mennyit kérjen a szobákért."],
  [24,"lumpa","A lumpák","Frosta igásállatai","A hosszú, deres szőrű állatok könnyedén húzzák a megrakott vaskocsikat. Még akkor is törik az utat, amikor a katonák már alig tudnak nyeregbe szállni."],
  [24,"varnis","A varniszok","Juron urai","A jégen csak a szarvuk árulja el őket. A hóviharban érzik magukat igazán otthon. Holden egyetlen éjszaka alatt megtanulja, milyen messzire ér a hatalmuk."],
  [24,"stabledealer","A lumpák gazdája","A hópataki istállónál","Semmi pénzért nem válna meg az állataitól. Clarisse katonái mégis fogattal térnek vissza."],
  [24,"frostmage","A hópataki mágus","A kikötőben","A házak eresze alól figyeli a délieket. Amikor a királyné találkozik a pillantásával, engedélyt ad Clarisse-nek, hogy szorosabbra zárja az őrséget."],
  [24,"darcy","Darcy","Clarisse lovasa","A viharban a lova kitör a sorból. A társai hiába kiabálnak utána, a szél elfújja a hangjukat."],
  [24,"joran","Joran","Az átfagyott katona","Egyszer csak megáll a hóban. A tábor egyik lezárt sátrában egy orvos régi igével próbál tüzet szítani a vérében."],
  [24,"icescout","A sebesült felderítő","Oliver nyomában","A hóban követi az eltűnt kocsis lábnyomait. A lóról le kell mondania, amikor jegesmedve támad rá."],
  [24,"redguard","A vörös hajú katona","A tábortűznél","A vacogástól alig tud beszélni. Amikor Ginerva leül mellé a hóba, a születendő ikrekre figyelmezteti."],
  [24,"traveldocs","Az úti orvosok","A királyné gyógyítói","Ginerva külön őrséget rendel a sátruk elé. A nyílt jégen nekik is a tűznél kell felmelegíteniük a kezüket, hogy elláthassák a katonákat."],
  [24,"bayprisoners","Fagyöböl foglyai","A láncra vert menet","Vasláncban vonulnak a varniszok előtt. Ginerva az ablakon át látja őket, Martin este még hallja a lépteiket."],
  [25,"ashcutters","A favágók","Ashay munkásai","A gárda láttán abbahagyják a munkát. Berington éppen olyan hangosan beszél, hogy minden szavát hallják."],
  [25,"ashmages","A két udvari mágus","Ashay raktárainál","A zsúfolt udvarban a katonák feje fölött mozgatják a ládákat. Az erőfeszítéstől kidagadnak az erek a homlokukon."],
  [25,"ashfire","A tűzforgató","Ashay gárdája","A bástyán szolgál. Pirter a király embereinek is a tudtára adja, hogy a védők közt akad, aki tűzzel öl."],
  [25,"ashbow","A vár íjászai","A kapu fölött","Az érkező lovasokat figyelik. Berington szerint egyedül kevesen lennének az Ezüst Rend ellen."],
  [25,"ashchild","A kislány","Ashay utcáján","Zarauya rákiált. Rémülten az anyja szoknyájába fúrja az arcát."],
  [25,"ashmother","A kislány anyja","Ashay utcáján","A lánya a gárda elől fakó szoknyája redői közé bújik. Az asszony a fejére teszi a kezét."],
  [25,"zarauya","Zarauya","Berington bizalmasa","Vörös folt a homlokán, sebhely a zöld szemén. Zarauya azt várja, hogy Ashay népe térden állva köszönje meg az érkezésüket. Berington egyetlen mozdulattal el tudja hallgattatni."],
  [25,"pirter","Pirter","Ashay kapujában","A vár urának nevében fogadja a király embereit. Száz aranypáncélos előtt is megválogatja, mit hajlandó megígérni."],
  [25,"ashlord","Lord Dandarion","Lord Dén kisebbik fia","Ered öccse az apja mellett maradt Ashayban. Thorost a Sárospatak utcából ismeri. Együtt álmodoztak egyszer Shinráról."],
  [25,"cupbearer","A pohárnok","A Dandarion-ház szolgálatában","Amikor az ifjabbik lord borért kiált, már nyúl is a kancsóért. A kezében megremeg az edény."],
  [25,"scytheman","A kaszás öreg","Az út szélén","A kőkereszt mellett áll, és némán markolja rozsdás kaszáját. Rod a tekintetéből érti meg, kitől félnek a faluban."],
  [25,"milkmaid","Ashay asszonyai és gyerekei","Az aranyvértesek útjában","Egy asszony tejeskannákkal botlik meg a sárban. Kicsivel odébb egy kislány az anyja szoknyájába temeti az arcát, amikor Zarauya rákiált."],
  [26,"ron","Ron","Harmadéves kadét","Két éve nyúzza a kiképzőtiszteket, és vérig sérti, ha elsőévesnek nézik. A sátorkötéllel éppúgy meggyűlik a baja, mint a hercegekről szóló hősi énekekkel."],
  [26,"beggar","A féllábú koldus","A kaszárnya mellett","Az esőben egy idegen az ölébe ejti a bőrdzsekijét. Mire felnéz, már nincs kinek megköszönnie."],
  [26,"horseman","A lovas katona","Egy nap ára","Egy aranytömb cserél gazdát a sáros utcán. A katona hátasával Thoros még aznap utoléri a gyalogságot."],
  [26,"ashpatrol","Az erdei járőr","Berington két gárdistája","Ashay falai alatt fognak el egy magányos közlegényt. A várúr fiától sem fogadnak el parancsot."],
  [26,"marchofficer","A szemléző tiszt","A menetoszlop mellett","Végignéz a sorokon. Mire Thoroshoz ér, a lopott aranykoszorús mellvért már éppúgy zötyög a léptek ütemére, mint a többi."],
  [26,"ashrecruits","A sorkatonák","Ashay falain kívül","Varázstalan gyalogosok, akik közül néhányan még az első kiképzési évüket sem fejezték be. A csata előestéjén messzire hallatszik az énekük."],
  [26,"frogwitch","A békaboszorkány","Thoros rögtönzött meséjéből","A lápvidéken tartja a szertartásait. Legalábbis így meséli Thoros, amikor Ron a tűz mellett észreveszi a szemében izzó fényt."],
  [27,"rhineris","Rhineris Volumber","Ginerva húga","Tizenöt éves volt, amikor a nővére délre ment. A nevetése még a régi. Azt is pontosan tudja, melyik ajtó mögött várja Ginervát a levendula illata."],
  [27,"rikard","Rikard Volumber","A kémeire hallgató öcs","Harminckét évesen is úgy veti hátra szőke haját, mint egykor a vívóleckéken. Már Hópataknál tudta, hány aranyvértes kíséri a nővérét."],
  [27,"dregon","Dregon Volumber","Fagyalja új királya","A legkisebb testvérre maradt a kapuk bezárása, amikor Radaous elment. A trónon ülve sem felejti, ki maradt vele a hóban."],
  [27,"radaous","Radaous Volumber","Krios önjelölt királya","Kétszáz katonával távozott Fagyaljáról. Az apja koronáját viselte, amikor kilovagolt a kapun."],
  [27,"sirsi","Sirsi Volumber","A könyvek közé bújó testvér","Kislányként arról kérdezte Ginervát, milyen a nyár Limpiában. Most Radaous oldalán él Kriosban, és gyermeket vár tőle."],
  [27,"burnguard","Az égett arcú katona","Dregon trónja mellett","A bal arcán régi égés nyoma húzódik. Amikor Fagyalján két uralkodó áll egymással szemben, ő mondja ki, melyiküknek engedelmeskedik."],
  [27,"margaret","Margaret Volumber","Ginerva nagyanyja","A családi történetek szerint háromszor verte vissza a portyázókat. Mellvértes portréja ma is kissé ferdén függ a falon."],
  [27,"volguard","A Volumber-ház katonái","Fagyalja védői","Bőrpáncélban sorakoznak fel a trón előtt. A királyné kíséretében érkezett aranyvértesek minden mozdulatukat figyelik."],
  [28,"lavosmages","Lavos sorkatonái","Az acélba töltött varázserő","A sereg mágusai nehéz acélfegyverekbe vezetik az erejüket. Marco edzés közben azt mérlegeli, meddig bírná a küzdelmet, ha a saját töltései elfogynának."],
  [28,"runewolves","Az árnyékfarkasok","Jaffar életre kelt rúnái","A mágus ujjaival a levegőbe rajzolja őket. Ahol a lilán izzó farkasok a kőpáncélhoz érnek, a bazalt belülről porlad hamuvá."],
  [28,"marco","Marco","Az ezüstmaszkos fegyveridéző","Egyetlen markolathoz sem kell az övére néznie. Elég kinyújtania a kezét, és a kék szilánkok pengévé állnak össze. Azt gyakorolja, hogyan maradjon életben, ha egyszer elfogy az ereje."],
  [28,"jaffar","Jaffar","Az árnymágus","Mentaillat és lila fény kíséri. Ugyanazokból a rúnákból formál játékos szitakötőt és éhes árnyékfarkast. Tudja, mibe került Marcónak az ezüstmaszk."],
  [28,"vakond","Vakond","A száműzött térmágus","A pupilla nélküli fehér szemek előtt a kőfal sem akadály. Az orrgyilkos egykor megtagadta Lorena parancsát. Most egyedül ő ismeri az utat a tárnák mélyére."],
  [28,"kaldar","Kaldar","Az eltűnt bányász","A reggeli műszak végén hiába várták a társai. Odahaza három gyereke lesi, mikor jön meg."],
  [28,"oldminer","A hajlott hátú bányász","Kaldar munkatársa","Egy darab sásnyagombát szorongat a tárna szájánál. Tudja, hogy valakinek hírt kell vinnie Kaldar gyerekeihez."],
  [28,"bittenminer","A sebesült vájár","A harmadik szint túlélője","A vállán átázott kötés. Hallotta a tartóoszlopok recsegését, és a saját bőrén tapasztalta meg, hogy a mauronikoknak már kevés a vasérc."],
  [28,"phoenixwatch","A Főnix Terem őrei","Lorena ajtajánál","A két őrnek elég egy pillantás az ezüstmaszkra. Szó nélkül utat engednek a fegyveridézőnek."],
  [28,"greatmauronik","Az óriás mauronik","A horda legnagyobb vadásza","A mellkasa akár egy vasajtó. A szűk tárnák után a kupolás üregben már van elég helye, hogy egy ugrással elérje a fegyveridézőt."],
  [28,"wraiths","Jaffar lidércei","Az árnymágia teremtményei","Négy arctalan, halványlila lángalak. Jaffar egyetlen kézmozdulatára egyszerre csapnak le a zsákmányukra."],
  [29,"lysander","Lysander Firegate","Tűzkapu egykori ura","Hetvenévesen még emlékszik a felszíni rettegésre. A Vasháromszögben a családja biztonságban van, az asztala roskadozik. Lorena érkezésekor sem áll fel mellőle."],
  [29,"solon","Solon Blaze","A sárkánymágia örököse","A sebhelyes helytartó alkarján pikkelyek csillannak, ha dühös. A fia most tanulja uralni az első lángokat. Solon tudni akarja, milyen világba vinné őket a királynő."],
  [29,"dorothy","Dorothy Nag","A legfiatalabb helytartó","Tizenhét éves. Néhány napja temette el az apját. A felszínt csak anyja meséiből ismeri, mégis ő az első, aki választ ad Lorena kérésére."],
  [29,"thesir","A Thesir","A phoranti sámán","Zikka emlékeit kutatva ködbe ütközött. A herceg múltja és jövője egyaránt rejtve maradt előtte."],
  [29,"phoenixseer","A látó főnixkirálynő","Az elveszett tekercs szerzője","Álmaiban mindent elnyelő sötétséget látott. Jóslata szerint a veszedelemmel csak egy olyan főnixkirálynő szállhat szembe, aki előbb egyesíti Forthurát."],
  [29,"blazewife","Solon felesége","A Blaze család","A kisfiuk most tanulja a sárkánymágiát. Amikor a királynő a felszínre hívja őket, Solon kettőjük életét félti."],
  [29,"blazeson","Solon fia","Az első lángok","Most ismerkedik a sárkánymágiával. Amikor a királynő a felszínről beszél, Solon a feleségére és rá gondol."],
  [29,"rationmother","Anya és gyermeke","A felső vájatok lakói","Az anya az üres kis tenyeret simogatva ígéri, hogy másnap több lesz a fejadag. Lorena az ő történetüket meséli el a helytartóknak."],
  [29,"rescuer","A féllábú bányász","A társai megmentője","A társait próbálta kimenteni egy mauronik karmai közül. Az egyik lábát elveszítette."],
  [29,"rationelder","Az öreg a gombával","Négy éhes száj","Egyetlen satnya sásnyagomba jutott mára. Az öreg remegő kézzel próbál négy egyforma részt levágni belőle."],
  [30,"cellrats","A tömlöc patkányai","Égtorony mélyén","Az étel illatára egészen az ezüsttálcáig merészkednek. Flora egyetlen kézmozdulattal elzavarja őket."],
  [30,"portplayers","A kikötői kártyások","Leonidas asztaltársai","A Fény kikötő füstös kocsmáiban éjszakánként körbeülik az asztalt. Leonidas a kártya minden trükkjét ismeri."],
  [30,"orderjudges","A Főbírák","Az Ezüst Rend bírái","Prixy úgy véli, hogy a bátyja hiába számítana a Tanács bocsánatára, miután mindenki előtt megalázta a vörös deviánst."],
  [30,"harbourgulls","A kikötő sirályai","A Fény kikötő madarai","A vitorlák fölött köröznek, amíg Leonidas a hajó oldalát súrolja."],
  [30,"courierboy","A zöld hajú fiú","Flora kiszemeltje","Az apjával érkezik híreket hozni. Flora már azt is megfigyelte, hogy amikor rámosolyog, a fogai olyan fehérek, mint a csiszolt kagyló."],
  [30,"skycourier","A hírvivő","A zöld hajú fiú apja","A fiával jár az Égtoronyba. Mindennap híreket hoznak, és a király kislánya mindennap várja őket."],
  [30,"lightcaptain","A hajóskapitány","A Fény kikötő tanúja","Azon az éjszakán ő fogadta Prixyt a mólón. A lány Leonidast kereste. A kapitánynak kellett elmondania, miért nem jött elé."],
  [31,"spearyouth","A lándzsás fiú","Ashay egyik újonca","Rod tizenhat évesnek nézi. A tisztáson kicsúszik a kezéből a lándzsa. A fiú csak áll, és nézi, ahogy a víz ellepi a nyelet."],
  [31,"mudmages","A sármágusok","Az Aranygárda nehézvértesei","Hárman hajolnak ki egyszerre a nyeregből. Ahol az imént még elakadt a gyalogosok csizmája, ott most hullámként tornyosul a sár."],
  [31,"terramages","A terramágusok","A gyökerek mesterei","Rúnázott botjaikkal a Kereszt-rengeteg legöregebb fáit is harcba hívják. A sármágusokkal együtt tartják a lovasok körét."],
  [31,"amethystarmy","Az Ezüst Rend nefilinjei","A lila áradat","Ezüstpengékkel lépnek ki az erdőből. Páncéljuk súlya alatt alig hajlik meg a fű. Amikor bekerítik az Aranygárdát, egyetlen csatakiáltás sem hallatszik."],
  [31,"sorasarcher","A sorasi számszeríjász","Az égi lövész","A Vogul hátáról szemeli ki a célpontját. A villámlás egy pillanatra megvilágítja a vessző hegyét. Rod ekkor látja meg, kire céloz."],
  [31,"bronzevogul","A bronz Vogul","A tisztás fölött","Egyetlen szárnycsapással elfújja a zöld ködöt. A füstben egyetlen embert keres, a két rövid karddal küzdő Zarauyát."],
  [32,"woundedleaf","A sebesült gárdista","Ashay levélpáncélosa","A horpadt vérten még kivehető a zöld levél. Egyik kezével az oldalát szorítja, a másikkal a kardját. Pirter nyomában bukkan elő az oszlopok közül."],
  [32,"soraselite","A sisakos számszeríjász","Soras elitkatonája","Hat társával érkezik a trónterembe. Sisakja alól alig hallani a hangját, amikor megkérdezi a hadvezértől, mi legyen a falusiakkal."],
  [32,"sorasreport","A sorasi katona","Hír a Völgyből","Amikor Ahel a nagyobbik Dandarion fiú holléte felől érdeklődik, ő felel. Thoros a deszkák mögül nem ismeri fel a hangját."],
  [32,"ashcaptives","Ashay foglyai","A falu lakói","A csata elültével a sorasi katonák összeterelik a falusiakat. Noel az apjára bízza a döntést a sorsukról."],
  [33,"lucius","Lucius Lurthea","Ginerva újszülött fia","Nagyapja nevét kapja. Apró ujjai az anyja kezét keresik, éhes sírása az egyetlen hang, amely napokig elér Ginervához."],
  [33,"layla","Layla","Dregon felesége","Egy öleléssel el tudta feledtetni Dregonnal a gyászát. Amikor megindult a szülés, a férje messze járt, a hófenyéri csatában."],
  [33,"frostnurses","Fagyalja dajkái","A bölcső őrei","Amíg a királyné lábadozik, ők gondoskodnak Luciusról. Rhinerisszel együtt Martinra is vigyáznak."],
  [33,"frostcavalry","Ridegvég serege","Radaous szövetségesei","A fagyott acélba öltözött nehézlovasok és a jégmágusok Fagyalja ellen vonulnak a fekete sereggel."],
  [33,"whiteribbon","Lucius ikertestvére","A névtelen gyermek","A kis fehér pólya Ginerva párnáján pihen. Rhineris kíséri el a gyermeket a Volumber-ősök kriptájába."],
  [34,"scrulls","A scrullok","A Labirintus ragadozói","Előbb a karmaik karcolását hallani a bazalton. Aztán kinyílik az első pár vörös szem. A szűk járatokban két lábon futnak, a mennyezetről kitárt szárnnyal vetik rá magukat a betolakodókra."],
  [34,"startitan","A Titán","A Sötét Csillag harcosa","A bőre alól szikla türemkedik elő. Az oszlop vésetén a társai fölé magasodik. A Titánok a Holt Szigetek mágiájából merítettek erőt, hogy szembeszálljanak az égiekkel."],
  [34,"blazemages","A sárkánymágusok","Solon Blaze három gyilkosa","Vörös sárkánymaszkban lépnek elő a füstből. A páncéljukra kovácsolt pikkelyekről Marco azonnal felismeri, melyik házat szolgálják."],
  [34,"satayshades","Satay lidércei","Az ősi háború árnyai","Arctalan alakok törnek fel a mélyből az ősi domborművön. Meredy tizenkét bajnoka ellenük emelte aranyfegyverét."],
  [35,"embergirl","A kislány a tömegben","A főnixtűz útjában","Amikor a könyv hamuvá hullik, az elsők között éri el a kitörő tűz. A kezéhez kap. Lorena a sikolyára is emlékszik."],
  [35,"eloy","Eloy","A fekete páncélosok parancsnoka","A pajzsát a királynő elé tartja. Hetven embere maradt a válaszfalnál, és most azt a parancsot kapja, hogy nyisson utat a tömegnek."],
  [35,"sootfamily","A vájatlakó anya és fiai","A sorfal előtt","Két kisfiát szorítja magához a fáklyák között. Amikor a csákányok megállnak a levegőben, ő meri először számonkérni a királynőn az üres éléskamrákat."],
  [35,"rustpick","A csákányos bányász","A Vasháromszög kapujánál","Magasra emeli rozsdás csákányát. Tudja, hogy odalent selyemben járnak a nagyurak, miközben a vájatokban alig maradt valami, amiből ruhát lehetne varrni."],
  [35,"blackwall","A fekete páncélosok","A hetven hűséges katona","Pajzsukon a főnixet viselik. A csákányoknak még a lándzsák nyelével állják útját. A sárkánymaszkok láttán már a bárdjukért nyúlnak."],
  [36,"willem","Willem","Fagyalja kulcsára","Gyerekkorukban almát csent a kamrából a Volumber testvéreknek. Most újra el kell mondania az esküt, amelyet egyszer már letett az apjuknak."],
  [36,"peter","Peter","A főszakácsnő fia","Már a haja is őszül. Willem után ő hajt térdet az új király előtt, a régi eskü szavait mormolva."],
  [36,"dansen","Dansen","Az istállómester","Harminc éve gondozza a Volumberek lovait. Az eskü minden szavát pontosan tudja. Ginerva oldalról az arcát is látja."],
  [36,"throneelder","Az öregember","A trón árnyékában","Fakó rongyokban áll Radaous mellett. Ginerva nem látta, mikor érkezett. Mintha még a fáklyafény is elhajlana körülötte."],
  [36,"darkhost","A sötét sereg","Radaous katonái","Fekete vértjükön megtörik a fáklyák fénye. Egyetlen hang nélkül várják a parancsot, és a király két ujjának intésére megindulnak."],
  [37,"freckledguard","A szeplős őr","Trian helyettese","Remegett a keze, amikor a tálat áttolta a rács alatt. Távozáskor a válla fölött visszanézett a folyosó végébe."],
  [37,"nestshadows","A sorasi árnyharcosok","A felvigyázó animorfjai","Flora észrevette, hogy a tollasok levonultak az alsó szintekre. A falak mentén mozdulatlanul várnak a sötétben."],
  [37,"silverseekers","Divine katonái","Az Ezüst Rend eltűnt harcosai","Nem hitték el, hogy a Főházasszony halott. Az otthon hagyott társaik sem tudják, meddig jutottak a keresésében."],
  [38,"rodhealer","Rod gyógyítója","A palota gyógyítója","Kétszer kéri Rodot, hogy emelje fel a karját. Amikor meghallja a szék reccsenését, visszasiet az ajtóhoz."],
  [38,"sorasvogul","A számszeríjász Vogulja","Soras óriássasa","Egyetlen szárnya kitakarja Rod elől az eget. Amikor zöld fény villan a szárnyai közt, a lovas elejti a számszeríját."],
  [38,"sagarhouse","Sagar háza népe","Rod elképzelésében","Rod maga elé képzeli, hogyan adják majd kézről kézre a levelet, ha új úrnőjük hírt küld haza."],
  [38,"councilpage","A palotai szolgáló","Uther küldötte","Megáll a küszöbön. Megvárja, amíg Rod kiegyenesedik, és csak akkor adja át a király üzenetét."],
  [38,"councilguards","A tanácsterem őrei","Az Aranygárda két katonája","Egyikük a kilincsért nyúl. Rodnak épp annyi ideje marad, hogy levegye a kezét a kötésről."],
  // verem-68a
  [39, "mourner40", "Az ősz gyászoló", "A temetés egyik vendége", "Danzoo emlékeiben a gyászolók még megszorítják a kezét és kimondják Thomas nevét. Az ősz férfi is ott áll a ravatal mellett."],
  [39, "doorstaff40", "A palota ajtónállói", "Limpia palotájának szolgálói", "Danzoo észreveszi, hogy amikor ajtót nyitnak neki, már csak a saját nevén szólítják."],
  [39, "pitwolf", "A fehér farkas", "Seneca egykori hátasa", "Aqrabába Senecát vitte, később Utherrel indult csatába. Ha elfordítja a fejét, a nyakán szétnyílik a szőr egy régi heg fölött."],
  [39, "lampkeeper", "A lámpás idomár", "A verem első idomárja", "Mielőtt félrehúzza a kaput, még szól a királynak, hogy a farkas az ételhez sem nyúlt. A kezén látszik, mennyire fél. A hangján alig."],
  [39, "ropekeeper", "A köteles idomár", "A verem második idomárja", "A kapunál csak a társára néz. Amikor a lámpás fénye megindul a ketrec belseje felé, utánamegy a kötéllel."],
  [40,"linenmaid","A szolgálólány","A hercegi lakosztály szolgálója","Néha ő veszi át a hercegnek szánt leveleket. Miközben Lilly kérését hallgatja, az ujjai begyűrik a frissen vasalt vásznat."],
  [40,"curtainpage","Az udvari inas","A király ajtaja előtt","Tudja, kit várakoztattak előző este. A függöny mögött Lillynek is elárulja a nevét."],
  [40,"classmates","Heralda iskolatársai","Két lány a Völgyből","Egyikük átkarolja Heraldát, a másik már tolja is elé a füzetét. Hazafelé kettesben indulnak el."],
  [40,"trunkvalets","A lakájok","A palota szolgálatában","Már a ládák szíjait húzzák meg, amikor egyikük könyvet talál az ágy mellett. Heralda érte nyúl."],
  [40,"valleydriver","A kocsis","Útban a Völgy felé","Foltos ponyvájú kocsival áll a hátsó lépcsőhöz. A kapuőrnek a király pecsétjét mutatja, az induláshoz Lilly szavát várja."],
  [40,"harbormaster","A kikötőmester","Flint vendéglátója","Ő maga ajánlotta fel, hogy a hajó maradjon a kikötőben. Még bort is küldött a kapitánynak."],
  [40,"valleyenvoys","A Völgy küldöttei","Lilly elképzelt követsége","Lilly már látja is őket a trón előtt. Egyikük pecsétes ígéretet nyújt át, a többiek a király válaszára várnak."],
  [40,"valleycourier","A futár","Levelek a palotából","Hajnalban Erednek visz levelet. Mire Lilly leér a templom lépcsőjén, már a következő üzenet is útjára indulhatna."],
  [41,"nuvillagate","Nuvilla kapuőre","Az alsó kapu őre","Éjjel is felismeri Pirtert. Amikor meghallja, mi történt Ashayban, lejjebb engedi a lámpást, hogy a sebesült lássa a küszöböt."],
  [41,"valleygate","A völgyi kapuőr","A Büszkeségek Völgyének őre","A szekerek már a kapu előtt sorakoznak. Egy pillantás Rayos vértjére, és az őr int a társainak, hogy engedjék át a lovakat."],
  [41,"harpariahandler","A felszállóhely katonája","A Harpariák kísérője","Rayos kérésére közelebb vezet egy madarat. Addig tartja a kengyelt, amíg Thoros biztosan ül a nyeregben."],
  [41,"courtgardener","A kertész","Az első udvar gondozója","A sekély víz a palota kertje felé fut. A kertész félrehúzza a locsolóedényét a három poros utazó elől."],
  [41,"valleyexile","A félnefilin asszony","Thoros emléke a Völgyből","A kendő alól kicsúszik a haja. Visszafordul a fél pár cipőért. Reggelre a cipőben megáll az esővíz."],
  [41,"secretguest","A távozó nemes","A Sárpatak utca vendége","Éjjel a nevén szólítja Thorost. Másnap átnéz fölötte, és két alma árát kérdezi."],
  [41,"waterpage","A csarnok szolgálója","A palota szolgálatában","Gidion felesége int neki. Mire a vendégek újra útnak indulnak, Rayos már ivott egy pohár vizet."],
  [41,"sunnychildren","Az udvaron játszó gyerekek","Thoros álma a békéről","A lisztes orrú gyerek megosztja a kenyeret a kisebbel. Az öregkor is Thoros elképzelése."],
  [41,"ashcart","A szekéren alvó gyerek","Várakozó a Völgy kapujánál","Thoros a nyeregből pillantja meg. A gyerek egy üres liszteszsákon alszik a kapu előtt várakozó szekéren."],
  [41,"ashcarter","Az ashayi kocsis","A feltorlódott szekereknél","A két pokrócot szállító kocsis újra elmagyarázza az őröknek, melyik házban lakott, mielőtt útnak indult."],
  [41,"applemerchant","Az almaárus","A piaci árus","Thoros emlékében az ő standjánál kérdezi meg az éjjeli vendég, mennyibe kerül két alma."],
  [41,"breadhouse","A ház lakói","Thoros elképzelt jövője","Az udvarról felkiáltanak az ablakba, hogy tegyék le hűlni a kenyeret. A gyerekeket vacsorára várják vissza."],
  [41,"laundrywoman","A lepedőt leszedő asszony","Egy gyerekkori emlék","Gyerekként Thoros még a madarak után néz. Az asszony káromkodva lehúzza a szakadt lepedőt a kötélről."],
  [41,"rootmouse","A tisztás kis állata","Éjszakai látogató","Rayos egy falatot dob a parázson túlra. A sötétből egy apró állat fut érte. Alig rezdül utána a fű."],
  [41,"nuvillamounts","A nuvillai lovak","Két úti hátas","A sötét lovon Pirter ül. A másik ló Rayost és mögötte Thorost viszi le a köves lejtőn."],
  [42,"teaboy","A teát hozó fiú","Reggeli Égtoronyban","A rács elé teszi a tálcát, aztán hátrébb húzódik. Megvárja, amíg Prixy magától nyúl a csészéért."],
  [43,"serila","Serila","A Boszorkányerdő lakója","Futóbab kúszik a kunyhója ereszéig. Amikor az ajtó kinyílik, Serila még egy csészét tesz az asztalra. A herceget már a nevén szólítja."],
  [43,"palacevoice","A hang az ajtó mögül","Éjszakai levéldiktálás","A király hajnalig vár választ. Mielőtt a levél útnak indul, a diktáló még egyszer hallani akarja az utolsó mondatot."],
  [44,"nightwatch","Éjjeli őr","A Fellegvár főterének őre","A lámpását az arcokhoz emeli. Lillynek feltűnik, hogy az őr egyszer sem néz le a kövekre, ahol Olivia a herceget látta."],
  [45,"salonhost","A mádám","Egy előkelő ház úrnője","Az úr már elővette a pénzes erszényét. A mádám még mindig arra vár, hogy a vendége szólaljon meg előbb. Thoros jól ismeri ezt a csöndet."],
  [45,"salonvisitor","A válogatós vendég","Thoros emléke a szalonból","Vastag erszénnyel érkezik a szalonba. Mire véget ér az este, még ő érzi úgy, hogy hálával tartozik a ház asszonyának."],
  [45,"kitchenmaids","A konyhalányok","A palota konyhájában","Lilly szerint ennyi is elég a híreszteléshez. Az egyik lány leteszi az ezüsttálakat, és odahajol a társához a mosogató fölött."],
  [45,"valleytrader","A kereskedő","A völgyi piacon","Amit este még csak a palotában suttogtak, azt reggel már a szekere mellől adja tovább. Egy vevője egészen közel hajol hozzá."],
  [45,"marketnews","A piaci hallgató","A hír útja a Völgyben","Meghallgatja, mit mesél a kereskedő a sárga szemű katonáról. A következő ember, akinek továbbadhatja, egy hűbéres jelvényét viseli."],
  [45,"liegecourier","A hűbéres futára","A Völgyből hazafelé","Lilly történetében vele kel útra a szóbeszéd. Mire a királyok egymást kérdezgetik, a palotában látott fiúból akár királyfi is lehet."],
  [46,"frontcadet","A sorasi kadét","Gyógyító a keleti frontról","A csizmáján még ott a limpiai agyag. Mire Prixy megkérdezi, hol tanult ilyen gyorsan kötést cserélni, a fiú már a vászon végét igazítja az ujjai közé."],
  [46,"avianmedic","Az animorf orvos","A fióka gyógyítója","A hajából fakó tollak merednek elő. Mielőtt a kék fiókához érne, az anyjától kér egy tenyérnyi helyet."],
  [46,"keyguard","A kulcsos őr","Őrségben Prixy cellájánál","A lámpása mellett tartja a kulcsait. Amikor meghallja, mi baja a fiókának, egy pillanatra elgondolkodik. Aztán föláll, és ő maga is benéz a rácson."],
  [46,"towerprisoners","A többi fogoly","Égtorony rabjai","A szomszédos cellákban még mindig a szalmán alszanak. Egyikük fölül a kövön csikorduló acél hangjára."],
  [48,"sofler","Sofler","A főház tanácsosa","Soflerre maradt, hogy jelentse az ötezer lila köpenyes elmaradását. Mielőtt Ahel elé lépett, a hadvezérekkel is beszélt. Mind ugyanazt tanácsolták neki."],
  [48,"boldazar","Boldazar","A Mágus Tanács hadtestének harmadik parancsnoka","A kísérői fekete hollót viselnek, az övét arannyal hímezték. Két lovassal jött Rhéna alá. Amikor leszáll a nyeregből, még csak hátra sem néz, követik-e."],
  [49,"ravenwardens","A hollós őrök","A Mágus Tanács katonái","Ketten kísérik Soras követét a tanácsterembe. Mikor a király int, mindketten otthagyják a foglyot, és elindulnak a padsorok felé."],
  [49,"zork","Lord Zork","Arkanória letaszított ura","Zikka és Zakura apja. Madam Rohendar szerint az egykori diktátor most egy sötét cellában tölti a napjait."],
  [49,"omega","Lord Omega","Arkanória új vezetője","Lilly arra kíváncsi, hogyan fogadná egy távoli birodalom Ezüst Város pusztulását. Rohendar úgy ismeri Omegát, mint a béke és a józan ész hívét."],
  [50,"zakguards","A testőrök","Zakura kísérői","A kocsiig kísérik úrnőjüket. A rozsdás ajtónál mindketten odakint maradnak."],
  [50,"zakdoor","A kapuőr","A klub ajtónállója","Pengét élez a sikátorban. Csak akkor néz fel, amikor hiába várja a jelszót."],
  [50,"redmasks","A vörös maszkosok","A Rend emberei","Hátulról lesegítik Zakuráról a bundát, majd az intésére kétfelől indulnak el a tánctéren."],
  [50,"zakdancer","A táncos","Zakura kiszemeltje","A fehér hajú férfi a tánctér közepén csak Zakurát látja. A körülöttük záruló gyűrűt már későn veszi észre."],
  [50,"zakpriest","Az imádkozó asszony","A Rend híve","A föld alatti szentélyben hátratolja a csuklyáját. Könnyei végigfolynak a tetovált arcán."],
  [50,"lordtitan","Lord Titán","Zakura nagyapja","Udvarában dolgozott a gépi hadisteneket tervező ikerpár. Zork szerint már ekkor elkezdődött a család küldetése."],
  [50,"razhemer","Dr. Razhemer","A gépi hadistenek tervezője","Dr. Phisofer ikertestvére. Lord Titánnak építettek sereget. Zork beszéde után mindketten eltűntek."],
  [50,"phisofer","Dr. Phisofer","A gépi hadistenek tervezője","Dr. Razhemer ikertestvére. Távozásukkor a terv kulcsát is magukkal vitték."],
  [50,"tibald","Tibald","Arkanória trónörököse","Zork bátyja és Lord Omega apja. Koronázása napján merénylet áldozata lett."],
  [50,"zakmother","Zakura anyja","A hercegnő emléke","Zakura úgy hiszi, anyja ma is élne, ha akkoriban olyan rend uralkodik, amilyet most ő akar teremteni."],
  [50,"zaksister","Zakura húga","Az elveszített testvér","A nővére az édesanyjukkal együtt idézi fel. A veszteségükről még magában is alig tud beszélni."],
  [50,"arkwoman","Az asszony a megállóban","Arkanória lakója","Az esőben megigazítja a kisfiú csuklyáját. Zakura az autó ablakán át látja őket."],
  [50,"arkboy","A kisfiú a megállóban","Arkanória lakója","Az esőben is két kézzel szorítja a kis fémmadarat. Felnéz a fölé hajoló asszonyra."],
  [50,"arksmiths","A hídépítők","Arkanória mesterei","Éjjel is dolgoznak a sérült hídon. Kalapácsaik fénye visszaverődik a vizes kövekről."],
  [51,"underboy","A kisfiú az oszlop mögött","Az első őr","Azt mondja a húgának, hogy már kettőt is evett. A saját fél gyümölcsét felkínálja Thorosnak, az egészet pedig elteszi holnapra. Mielőtt elalszik, egyetlen ígéretet kér."],
  [51,"undergirl","A vörös hajú kislány","A kisfiú húga","Amikor végre gyümölcsöt kap, az első kérdése az, hogy a bátyjának jutott-e. Emlékszik rá, mit ígért neki tegnap és tegnapelőtt."],
  [51,"bakeryboy","A szeplős kisfiú","Tél a pékség mögött","Thoros már a nevére sem emlékszik. Arra viszont igen, hogyan szuszogott mellette, és hogy egy darab kenyeret félretett reggelre."],
  [51,"valleystreet","A Völgy utcagyerekei","Thoros emléke","A vödröt cipelő gyereknek mindkét kezére szüksége van, hogy elbírja a vizet. A sikátorban egy bekötött szemű lány és egy mankós fiú húzódik meg. Amikor meglátja a kimerült herceget, Thorosnak ők is eszébe jutnak."],
  [51,"guardianvision","A Fellegvár angyala","Thoros gyermekkori álma","Amikor a hideg kövön feküdt, a kis Thoros azt képzelte, hogy az angyalok leszállnak érte, és hazaviszik. A szárnyas alakot így látta álmában."],
  [51,"hearthbeggar","A koldus a tűznél","Egyetlen éjszakára","Megengedte a kis Thorosnak, hogy megmelegedjen a tüzénél. Reggelre a kisfiú ismét egyedül maradt."],
  [52,"silverred","A vörös hajú elitkatona","Az Ezüst Rend nefilinje","A másik kettő már az erdőt figyeli, ő még mindig Ahelt. Néhány emberével szívesen ott maradna mellette."],
  [52,"silverblue","A kék hajú elitkatona","A sebesültek szószólója","A gyógyítók sátrát nézi. Ha felváltva cipelik a sebesülteket, velük együtt is tartani tudják az iramot."],
  [52,"silvergreen","A zöld hajú elitkatona","A kitörés élén","Az ő emberei törnek át elsőként a déli magaslaton. Abban bízik, hogy a fák között a mágusok is nehezebben boldogulnak velük."],
  [52,"ravenalumnus","A kitüntetett nefilin","A Mágus Tanács fiatal mágusa","Ahel adta át a kitüntetését az akadémián. Mire észbe kap, már mindketten tisztelegnek, pedig most a sorfal ellentétes oldalán állnak."],
  [52,"ravenmother","A kitüntetett mágus édesanyja","Az akadémiai ünnepség vendége","Az első sorból figyelte a fiát. Ahel még most is emlékszik, milyen nehéz volt túlharsognia a sírását."],
  [52,"ravenaid","A fiatal mágus társa","A magaslat őrsége","Vállon ragadja a fiatal nefilint. Kettejük ereje kell hozzá, hogy leemeljék a gerendát sérült társuk lábáról."],
  [52,"ravenwounded","A gerenda alá szorult katona","A magaslat sebesültje","Egy felborult szekér mögött reked. Két társa a vállán viszi le a magaslatról."],
  [52,"ravenscout","A hírnök","A déli magaslat hírei","Három elitcsapatot azonosítottak. A hírre Boldazar arra inti az embereit, hogy senki se próbáljon hősködni."],
  [52,"ravenson","A fiatal nefilin fiú","Boldazar egyik mágusa","Egy órát töltött ugyanazon a széken, amelyen most Ahel ül. Az édesanyja már az ágyából sem tud egyedül felkelni."],
  [52,"ravenfather","A nefilin családapa","Boldazar másik mágusa","A felesége és a kislánya Ezüst Városban él. A társával együtt engedélyt kért a hazatérésre."],
  [53,"regebaker","A regéi pék","Az első cipók","Pirkadatkor kiborítja a deszkára a friss kenyeret. A bódé mellett egy csuklyás nő lassítja meg a lépteit."],
  [53,"regefruit","A gyümölcsárus","A piac szélén","Még alig jár valaki a téren, amikor színek szerint halomba rendezi a gyümölcsöt."],
  [53,"regebread","Az anya a péknél","Az utolsó ezüstök","Kétszer számolja meg az aprópénzt, mielőtt választ. Két gyereke az asztal szélénél várja."],
  [53,"regechildren","A péknél váró gyerekek","Testvérek a piacon","Az asztal épp a szemük magasságában van. Édesanyjuk a kisebbik cipóra mutat."],
  [53,"regegate","A kapuőr","A szekerek irányítója","A kapu szűkületében próbál helyet csinálni a szekereknek. A főbírónak azt javasolja, hogy vegyék le az oldalfalakat."],
  [53,"regesergeant","A kikiáltó katona","A kapuív alatt","Két kezével tölcsért formál, hogy a kocsik mögött is hallják. A gyerekeket kéri előre."],
  [53,"regeelder","Az öregember","Az útra figyel","A tömeg már befelé indul. Ő még mindig az Ezüst Város felé vezető utat nézi."],
  [53,"regemother","Az asszony a szekérnél","A ponyva mellett","A szekér fölé emeli a gyerekét. Prixy a ponyvától már nem látja, ki veszi át."],
  [53,"vigilmother","A gyászoló anya","A közkatona édesanyja","Mire kinyitják a templom kapuját, a hadvezér már ott térdel előtte."],
  [53,"windowjudge","A főbíró az ablaknál","A tanácskozás résztvevője","Az ezüstfonatos főbíró vág a vén szavába. Amikor a fehér szakállas főbíró kérdésére senki sem felel, hátradől. A sereget holnap is Ahelre bízná, a várost egyetlen éjszakára sem."],
  [53,"tablejudge","A főbíró az asztal végén","A tanácskozás résztvevője","A fehér szakállas főbíró az asztal túlsó végéről kérdezi, ki tudná ezt utánacsinálni. Egyetlen nevet kér. Ha kap egyet, ő maga mutatja be az új hadvezért a hídon várakozóknak."],
  [53,"bridgecircle","Az ívhíd mágusai","Ezüst Város védői","Amikor az első sor térdre rogy, a mögöttük állók a válluknak támasztják a kezüket."],
  [53,"rainbowboy","A kisfiú a kapunál","A szivárvány tanúja","Egy katona a vállára emeli, hogy ő is lássa az eget. Később egy bögrével tér vissza hozzá."],
  [53,"rainbowguard","A kisfiút védő katona","A kapu alatt","A kisfiút magához szorítja, amikor Dolor elkiáltja magát. A romok között attól fél, hogy túl nagy súllyal nehezedett rá."],
  [53,"beamsoldier","A gerendát tartó katona","A mentésnél","Végig szóval tartja Prixyt, míg a lány a gerenda alatt kúszik. Később az ablakpárkánynál látják egymást viszont."],
  [53,"beamsecond","A bajtárs","A gerenda másik végén","Divine velük együtt emeli a gerendát. Később egy asszonyt próbálnak átsegíteni az ablakon."],
  [53,"beamwoman","Az asszony a ponyva alatt","A bódék romjainál","Amikor Prixy közel hajol hozzá, a válla fölött átnyúl a másik két ember felé."],
  [53,"wellman","Az integető férfi","A kútnál","Az elsők között veszi észre a lovasokat. Integet, hogy a magasból is lássák, merre vannak a sebesültek."],
  [53,"regevogul","A regéi Vogulok","Soras óriássasai","A villám először a torkukban lobban föl. Olyan mélyen repülnek, hogy a szárnyvégük a cserepeket súrolja."],
  [53,"cartarcher","A számszeríjász","A gyümölcsösbódé fölött","A lövés után még egyszer visszanéz a bódéra. Két ujjal húzza ki a következő vesszőt a nyereg mellett lógó tegezből."],
  [53,"regebay","A gazdátlan pej","Az elszabadult hátas","A kantárszára egy törött kerék küllői közé akad. Divine a zablánál fogva nyugtatja meg."],
  [53,"windowhelper","Az asszony az ablaknál","A piactér szélén","A két katona át akarja segíteni a párkányon. Pillanatokkal később már ő hajol le hozzájuk, hogy eloltsa a tüzet."],
  [53,"regescort","Dolor kísérete","A Regéből kivezető úton","A főbíró a sikátor felé inti a lila köpenyeseket. A kanyarból Prixy még három lovast lát mögötte."],
  [53,"regedriver","A kocsis","Az utolsó kanyar","Az üres szekérrel visszafelé indul. Fölemelkedik a bakról, amikor az út mentén egymás után fordulnak ki a fák a földből."],
  [53,"regesheets","Az asszony az emeleten","A leszakadt homlokzat","Összecsomózza a lepedőket, és a szoba széléről leereszti őket az utcára."],
  [53,"regesearcher","A mezítlábas férfi","A törött üvegen","Megáll minden földön fekvő nefilin mellett. Félresimítja a hajat az arcukból. Aztán keres tovább."],
  [53,"regeshout","A segítségért kiáltó","A ledőlt asztalok alatt","A piacra vezető utcán is hallani, ahogy a törmelék alól segítségért kiált."],
  [53,"regebolt","A kormos arcú katona","A gerenda mellett","A villám után még sikerül talpra állnia. Csak három lépést tud megtenni, mielőtt eltalálja a vessző."],
  [53,"regesaver","A sebesültet cipelő férfi","A pékség falánál","A hátán viszi a sebesültet. A villámot még kikerülik. A sarok fölött két lovas fordul feléjük."],
  [53,"regewounded","A sebesült a pékségnél","Menekülés a fal mellett","A hátába csapódik az első vessző. A férfi, aki fölvette a hátára, még ekkor is továbbviszi."],
  [53,"regefruitwounded","A sebesült asszony","A gyümölcsös standnál","Prixy a jajgatására figyel fel. Az asszony a megégett bal vállát szorítja, miközben valaki tiszta kendőt hoz neki."],
  [53,"regebreadwounded","Az ősz férfi","A kenyerek mellett","A villám megégeti a jobb alkarját. Egy fiatalabb férfi segít neki felülni a pékség előtt."],
  [53,"regefallen","Az elesett őr","Rege piacterén","A villám a pékség előtt éri. Mire Prixy észreveszi, egy asszony már lepedőt terít rá."]
];
const prixy9Profiles={
  "peris": {
    "name": "Peris Kékszárny",
    "role": "Soras diplomatája",
    "bio": "Prixy emlékeiben Peris lélekszakadva érkezik az Égikertbe. Azt állítja, hogy elfogták Thomas gyilkosát. Prixy azonnal látni akarja a foglyot."
  },
  "prixy": {
    "name": "Prixy Florento",
    "role": "A hazafelé vezető út",
    "bio": "A csuklyája alól a friss cipókat nézi. Gyerekkorában mire fölért a templom lépcsőjén, a kenyér két csücskét már le is tépte."
  },
  "divine": {
    "name": "Divine",
    "role": "A hetedik ezüstlovas",
    "bio": "Megfogja Prixy köpenyének ujját. Tudja, hogy elég egyetlen pillantás a főbírótól, és az egész város értesül a hazatérésükről."
  },
  "dolor": {
    "name": "Dolor",
    "role": "Az Ezüst Rend főbírája",
    "bio": "A kapunál még azt számolja, hány sebesültet tudnak kihozni a bíróságról. Aztán meglát valakit, akinek a virrasztásán ő maga is ott volt."
  },
  "ahel": {
    "name": "Ahel Florento",
    "role": "A főbíró emlékeiben",
    "bio": "Egy pohár vízzel ül a bíróság lépcsőjén. A nadrágja kiszakadt a térdén. Dolor csak akkor látja meg a tenyerét, amikor Ahel föláll."
  },
  "assassin": {
    "name": "A merénylő",
    "role": "A fesztivál emlékében",
    "bio": "A tömegből rontott Prixyre a tőrrel. Most a pék asztalánál jut eszébe a lánynak."
  },
  "violetguard": {
    "name": "A lila vértes",
    "role": "A fesztivál emlékében",
    "bio": "Előbb ért a támadóhoz, mint Divine. Prixynek egy pillanatra a márványra hulló penge is eszébe jut."
  },
  "rohendar": {
    "name": "Madam Rohendar",
    "role": "A Százszín Templom emlékében",
    "bio": "Dolor beszél, de Prixy a Tiszt szavait hallja. A mondatot még a fesztivál előtt mondta neki."
  },
  "lightcaptain": {
    "name": "A hajóskapitány",
    "role": "A Fény kikötő tanúja",
    "bio": "Az esőben vette le kalapját, amikor Prixy Leonidast kereste. A mérgezés hírére Prixynek a kapitány hangja jut eszébe."
  },
  "rohan": {
    "name": "Rohan Fosterlick",
    "role": "Soras királya",
    "bio": "A tömlöcben a megállapodásukról kérdezte Ahelt. A palástjából előkerülő tőrön Prixy megismerte a lepkéket."
  },
  "eaglewarden": {
    "name": "A sasarcú felvigyázó",
    "role": "Égtorony emlékében",
    "bio": "Ahel figyelmeztetését ő olvasta föl a fogolynak. A pecsétről Prixy annyit tud, amennyit tőle hallott."
  },
  "nestshadows": {
    "name": "A sorasi árnyharcosok",
    "role": "A folyosó két végén",
    "bio": "Divine már csak három lépésre járt Prixytől, amikor előbújtak a sötétből."
  },
  "wingedhorses": {
    "name": "Az ezüstszárnyas lovak",
    "role": "A második hágó",
    "bio": "A keresők a hintónál jóval lejjebb, két szikla között találtak rá az egyik lóra."
  },
  "highpriest": {
    "name": "A főpap",
    "role": "A szentély rendje",
    "bio": "Két kézzel kapaszkodik a pad támlájába. Amióta az eszét tudja, az első két sorban az Óházak ültek."
  },
  "silverguard": {
    "name": "Az ezüstlovasok",
    "role": "A templomban",
    "bio": "Két ezüstpáncélos várja, hogy a főpap elengedje a padot. A hely az édesanyáknak kell."
  },
  "oldlord": {
    "name": "Az Óházak vénje",
    "role": "Egy nap haladék",
    "bio": "Először becsukja az ablakot. Amikor újra az asztalhoz fordul, már a Florentók utódjáról beszél."
  },
  "orderjudges": {
    "name": "A főbírák",
    "role": "A bíróság tanácsa",
    "bio": "A kinevezés reggelén még abban sem biztosak, hogy a Főházasszony halott. Az ablak alatt a hadvezér nevét kiáltják."
  },
  "florentos": {
    "name": "A Florento szülők",
    "role": "A hazatérés emlékében",
    "bio": "Prixynek az apjával és a bátyjával megtett utak jutnak eszébe. A gyerekek versenyeztek, ki pillantja meg előbb a tornyokat."
  },
  "eagleriders": {
    "name": "Soras saslovasai",
    "role": "A háztetők fölött",
    "bio": "Párosával ereszkednek a piachoz vezető utcák fölé. A vállukhoz emelt számszeríj már fel van húzva."
  }
};
const ahel2Profiles={
  "ahel": {
    "name": "Ahel Florento",
    "role": "Az Ezüst Rend főháza",
    "bio": "Mindenkit név szerint végig akar venni a békeegyezményben. Ha Boldazar elég türelmes, talán pirkadatig is eltarthat az alku."
  },
  "boldazar": {
    "name": "Boldazar",
    "role": "A hadtest harmadik parancsnoka",
    "bio": "A magaslaton két kupát és egy kancsó erdőségi bort készített az asztalra. A tisztjei óva intették attól, hogy személyesen találkozzon Florentóval."
  },
  "sofler": {
    "name": "Sofler",
    "role": "A főház tanácsosa",
    "bio": "Pirkadatra még nem készülnek el a város mágusai. Amikor meghallja, miről akar tárgyalni a főház, őt is elhagyja a bátorsága."
  },
  "lorena": {
    "name": "Lorena Heart",
    "role": "A Főnixkirálynő",
    "bio": "Ahelnek elég lehunynia a szemét, hogy újra érezze az arcán Lorena haját. A királynő akkor is Vörösvirágnak szólította."
  },
  "prixy": {
    "name": "Prixy Florento",
    "role": "Ahel húga",
    "bio": "Ahel a régi diadémmal emlékszik rá. Még mindig le akarja győzni, de most először a városért is tenni akar valamit."
  }
};
const thoros8Profiles={
  "thoros": {
    "name": "Thoros Berendik",
    "role": "Az őrségváltás",
    "bio": "A fiú azt kérdezi tőle, mit kell tennie egy gyümölcsért. Thorosnak csak ekkor jut eszébe, hogy egy havas estén maga is pontosan ezt kérdezte Edmundtól."
  },
  "woundedleaf": {
    "name": "Rayos",
    "role": "Ashay gárdistája",
    "bio": "Először a fehér farkast figyeli, aztán a kőbe faragott gyerekeket. Amikor a kisfiú tiltakozik, hogy nem aludt el az őrhelyén, Rayos katonásan igazat ad neki."
  },
  "danzoo": {
    "name": "Danzoo Lurthea",
    "role": "Limpia trónörököse",
    "bio": "Megörül a gondolatnak, hogy esetleg más is örökölheti a trónt. A kezén átfutó erő Thomasra emlékezteti. A sötét lépcső mélységét egy gyümölccsel próbálja megmérni."
  },
  "liona": {
    "name": "Liona Lurthea",
    "role": "A fésű emléke",
    "bio": "Tizenkét éves koráig ő is azt hitte, hogy képtelen varázsolni. Thorosnak elmeséli, mi minden lebegett a szobájában azon a reggelen, amikor először ébredt fel benne a mágia."
  },
  "goldvisor": {
    "name": "A sebhelyes aranykatona",
    "role": "A zárt rostély mögött",
    "bio": "Azon az éjszakán megkímélte Thoros életét. A palotában leveszi a sisakját, és szó nélkül néz a távolodó férfi után. Néhány perccel később már fegyveresekkel közeledik."
  },
  "pitwolf": {
    "name": "A fehér óriásfarkas",
    "role": "A kék nyomok",
    "bio": "Először Danzoo elé áll, aztán megszimatolja Thorost, és végignyalja az arcát. Mancsainak nyoma a vaksötétben is elvezeti a társaságot a labirintusig."
  },
  "holden": {
    "name": "Holden Thodor",
    "role": "Egyetlen éjszaka",
    "bio": "A palota folyosóján Thorosnak eszébe jut a Sárpatak utcai ajtó. Sokáig abban reménykedett, hogy később is Holden volt az, aki megkímélte az életét."
  },
  "edmund": {
    "name": "Edmund",
    "role": "A kenyér ára",
    "bio": "A hóesésben friss kenyeret nyújtott a kis Thorosnak. Most egy másik gyerek kérdése idézi fel a szavait."
  },
  "secretguest": {
    "name": "A távozó nemes",
    "role": "A piaci találkozás",
    "bio": "A léptek hangjára a ruháját igazgatta. Másnap az almák mellett úgy ment el Thoros előtt, mintha soha nem találkoztak volna."
  },
  "goldenguard": {
    "name": "Az aranyvértesek",
    "role": "A felvonónál",
    "bio": "A katona hívására sietnek a folyosó végéhez. Az ajtó az orruk előtt csukódik be."
  },
  "kitchenmaids": {
    "name": "A konyhalányok",
    "role": "A szolgálók szárnyában",
    "bio": "A kőlépcső alatt gőzölgő kenyér és rézedények között sietnek a dolgukra. Thoros már egy felé forduló arcban is veszélyt lát."
  }
};
const zakuraProfiles={
  "zakura": {
    "name": "Lady Zakura",
    "role": "A Rend vezetője",
    "bio": "Nyolc éve készül arra, hogy kiszabadítsa az apját, és visszavegye Arkanória trónját. Criptótól már ennél is többet kér."
  },
  "zikka": {
    "role": "Zakura öccse",
    "bio": "Zakura úgy emlékszik, az öccsét sosem nyomasztotta, hogy egy nap a birodalomnak kell szentelnie az életét. Azt nem tudja megbocsátani neki, hogy magára hagyta."
  },
  "zork": {
    "role": "Zork, a Hódító",
    "bio": "Tibald halála után ő ült a trónra. A bátyja elleni merényletben sosem bizonyították a bűnösségét. Lánya ma is vele képzeli el Arkanória jövőjét."
  },
  "omega": {
    "role": "Tibald fia",
    "bio": "Zakura emlékeiben ő fordította a népet Zork családja ellen. A klubhoz vezető folyosó falán megmentőként ábrázolják."
  }
};
const lilly7Profiles={
 lilly:{role:"A Büszkeségek Völgyének helytartója",bio:"Már az ülés előtt végigméri a mestereket. Úgy hiszi, ismeri mindegyikük gyenge pontját. Az ajtó felől megszólaló lánccsörgésre mégis ő kezdi tördelni az ujjait."},
 christen:{role:"Az oktatás mestere",bio:"Hosszú hetek óta orvos jár hozzá. Gidiont még sikerül visszatartania. Amikor meghallja, hány életről dönt ma a Tanács, már ő sem tud csendben maradni."},
 gidion:{role:"Az építészet mestere",bio:"A hajó készen áll, de mielőtt elhagyná a fővárost, még feleletet vár egykori tanítványától. Aztán a felső padsorokra néz."},
 gidionwife:{role:"Gidion félnefilin felesége",bio:"Lilly úgy tudja, hogy egyedül vele tettek kivételt. Férjével a homoktengeren át készülnek elhagyni a vidéket."},
 uther:{role:"Valestera királya",bio:"Az emelvényről egyetlen biccentéssel ad szót a fogolynak. A gyermekeit még mindig keresik, de az ülésen egy másik család eltűnt örököseiről esik szó."},
 julianna:{name:"Johanna Thodor",role:"Rod lánya",bio:"A királyi emelvény közeléből figyeli Lillyt. Amikor bevezetik Perist, már pontosan tudja, merre kell néznie."},
 pirter:{role:"A Háború új mestere",bio:"Ashayban Lord Dént tartotta féken. A trón mellől ő számol be Zork gyermekeinek eltűnéséről és a puccs híréről."},
 boldazar:{role:"A Mágus Tanács hadtestének harmadik parancsnoka",bio:"Miközben Uther a feltételeket ismerteti, az aranyhollós parancsnok már Ahel felé vágtat. Nyergéhez erősítve viszi a király által aláírt békeegyezményt."},
 ladvig:{role:"A kincstárnok",bio:"Az ülés előtt egy kézitükör köti le. Perisnek még az első mondatát sem engedné végigmondani."},
 peris:{role:"Soras politikai foglya",bio:"Rohan fia önként érkezett. Azt már két fegyveres őr biztosítja, hogy egyelőre ne is térhessen haza."},
 rohendar:{role:"A Mágus Tanács tisztviselője",bio:"Egyetlen biccentésére fegyveresek nyitják ki az ajtót. Amikor Christen visszakérdez, egy pillanatra a botján forgó fényre süti a szemét."},
 mages:{role:"A Mágus Tanács küldöttsége",bio:"Fehér palástjukon fekete holló. A szemközti padsorban foglalnak helyet. A legfiatalabb is éppen olyan komoly, mint a legöregebb."},
 helas:{role:"A Titkok Mestere",bio:"Gidion hiába várja a hangját. Aztán a magasból ibolyaszín köd ereszkedik végig a lépcsőkön."},
 pirate:{role:"Lilly egykori férje",bio:"Egy pillanatra ismét érzi Lilly, milyen volt, amikor még fogta a kezét a hajón."},
 zikka:{role:"Zork fia",bio:"Pirter értesülései szerint a herceg eltűnt. A tanácsteremben senki sem mondja meg, hol keressék."},
 zakura:{role:"Zork lánya",bio:"Pirter a hercegnő nevéhez köti a Rend nevű szektát. A testvérek készülő puccsáról a Háború mestere is csak híreket hallott."}
};
const ahelProfiles={
  dolor:{role:"Az Ezüst Rend főbírója",bio:"Öt apró lila zászlót tűzött a térképre. Ahel még arra is emlékszik, hogyan igazította meg Dolor az utolsót, mielőtt a szavát adta."},
  eagleriders:{role:"Soras saslovasai",bio:"Amikor Vermer védői a hídra szorították az ezüstvérteseket, a saslovasok a fal fölött kerültek a hátukba. Egyiküknek sikerült bejutnia a kapuházba."},
  antleredeagle:{name:"A királysas",role:"Agancsos óriás aranysas",bio:"Peris Kékszárny szerint ő Soras legszentebb lénye. Egyetlen gazdája és ura van, maga Rohan király. Amikor a viharban kitárja a szárnyát, aranyfény csillan az esőcseppeken."},
  ahel:{role:"Az Ezüst Rend főháza",bio:"Gyerekként a húga mellett várta, kinek a fejére kerül a korona. Vermer falainál már pontosan tudta, melyik koronát akarja helyette."},
  rohan:{role:"Soras királya",bio:"Flora nevénél megállt az olvasásban. Mire Ahel megtalálta a levelet, a király már mindkét fiával úton volt."},
  peris:{role:"Rohan fia",bio:"A király hangjára elsőként ér a sasokhoz. A védőszemüvegét is a nyakában hagyja."},
  noel:{role:"Soras hadvezére",bio:"Vermer ostrománál még Ahellel együtt vezette a sereget. Húga halálhírére az apjával és Perisszel azonnal elhagyja a tábort."},
  prixy:{role:"Ahel húga",bio:"Ahel az ő kezét sejti a levél mögött. Bizonyítéka nincs rá, de egyetlen másik nefilinről sem tudja elképzelni, hogy így túljárjon az eszén."}
};
const prixy8Profiles={
  "prixy": {
    "role": "A rács innenső oldalán",
    "bio": "A kezében már meg tudja tartani a bögrét. Ha egészen közel emeli az ujjait a vashoz, a köztük gyúló fény még mindig kialszik."
  },
  "divine": {
    "role": "A hetedik ezüstlovas",
    "bio": "Amikor az embereivel Prixyért jött, a hegy felől jutott be Égtoronyba. Azóta is emlékszik rá, hol fordultak le a főlépcsőről."
  },
  "bronzeeagle": {
    "role": "A fióka anyja",
    "bio": "A karmai halkan megkoccannak az ágy lábánál. Megvárja, míg Prixy ránéz, aztán visszafordul a szalma felé."
  },
  "blueeaglet": {
    "role": "A bronzsas kicsinye",
    "bio": "Az itató pereméről már le tud ugrani anélkül, hogy hanyatt esne. Egyik este arra sincs ereje, hogy fölemelje a fejét."
  },
  "skytowerguards": {
    "role": "A folyosó őrjárata",
    "bio": "Három lámpás fénye imbolyog a kövön. Mire a kanyarhoz érnek, a túloldalról már lila fény vetül a falra."
  },
  "rohan": {
    "role": "Soras Saskirálya",
    "bio": "Prixy maga elé képzeli a királyt a lánya haláláról szóló jelentéssel. A pergamen mögött még képzeletben sem látja az arcát."
  },
  "flora": {
    "role": "A Saskirály lánya",
    "bio": "A helyet, ahol a lámpása összetört, Prixy azóta is fölismeri. Az egyik kövön sötétebb folt maradt."
  }
};
const thoros7Profiles={
  "thoros": {
    "role": "A sárga szemű katona",
    "bio": "Reggel még azt hitte, bármikor lesétálhat a Völgybe. Estére már arra is van terve, hogyan juthatna el észrevétlenül egy hajóig. Csak azt nem tudja, kivel indulna útnak."
  },
  "woundedleaf": {
    "name": "Rayos",
    "role": "Ashay sebesült gárdistája",
    "bio": "A szabónak még megmutatja, hol húzódik a kötése. A vacsorán már a sebéről is megfeledkezik, amikor Lilly Thoros családjáról kezd kérdezősködni."
  },
  "joben": {
    "role": "Lilly ruhatervezője",
    "bio": "A kék selyemövnek egy tenyérnyivel följebb keres helyet, hogy Rayos le tudjon ülni. A zöld ruhát egy pillanattal tovább tartja fölemelve, amíg Thoros elengedi a régi ingét."
  },
  "pirter": {
    "role": "A Háború új Mestere",
    "bio": "Uthernek két ashayi katonáról számolt be. A király mindkettőjüknek helyet talált a Kolosszusban. Pirter még megvárja, hogy elcsöndesedjen a folyosó, mielőtt Lillyről beszél."
  },
  "lilly": {
    "role": "A vacsora háziasszonya",
    "bio": "A mesterek tányérjait már leszedték, mire megérkezik a két katona. Lilly mindkettőjüket hellyel kínálja, de csak egyikük szemét figyeli a serlege fölött."
  },
  "rod": {
    "role": "A Háború leváltott Mestere",
    "bio": "Ashayban egy esős estén ő mondta meg Thorosnak, merre indult Holden. Amikor Thoros meghallja, hogy Rodot elvitték, önkéntelenül a torkához nyúl."
  },
  "holden": {
    "role": "Thoros emléke a Völgyből",
    "bio": "Egy gyertya égett mellettük, amikor a kék szemű férfi Thorosra nézett. A hosszú úton Thorosnak bőven jutott ideje elképzelni, mi következhetne ezután."
  },
  "trunkvalets": {
    "role": "Lilly ajtajában",
    "bio": "Mire a két vendég befordul a folyosón, az egyikük már a kilincsen tartja a kezét. A vacsora végén ugyanilyen pontosan tudják, mikor kell ajtót nyitni."
  }
};
const lilly6Profiles={
  "lilly": {
    "role": "Olivia anyja",
    "bio": "Még a kislányát látja maga előtt, amikor Olivia a karjába bújik. Aztán észreveszi, hová néz a lánya, miközben a toronyról mesél."
  },
  "olivia": {
    "role": "Lilly középső lánya",
    "bio": "Két kő találkozásánál áll meg. A párkányról nézve egészen biztos volt benne, hogy itt fogják megtalálni Danzoót."
  },
  "danzoo": {
    "role": "Az eltűnt herceg",
    "bio": "Olivia szerint a herceg elé állt, amikor Liona rájuk támadt. Lilly egyetlen dolgot szeretne biztosan tudni. Mit látott a lánya a zuhanás után?"
  },
  "liona": {
    "role": "Danzoo ikernővére",
    "bio": "Olivia történetében Liona a párkánynál áll. Lilly épp csak elképzeli a jelenetet, és már tudni véli, hogyan ítélne a lány fölött Uther."
  },
  "uther": {
    "role": "Forthura királya",
    "bio": "A hálószobáját máskor ketten őrzik. Ma éjjel a két falilámpa között egyetlen lándzsát sem látni."
  },
  "julianna": {
    "name": "Julianna Thodor",
    "role": "Rod lánya",
    "bio": "A gyertyafényben egy vörös tincs hullik a király csuklójára. Lilly közelebb hajol, hogy a hajtövét is lássa."
  },
  "ivan": {
    "role": "Rod bátyja",
    "bio": "A poharában alig maradt bor, mire eljutott a történetben a Valkűrök bukásáig. Lillynek arra is volt ideje, hogy Rod felől kérdezze."
  }
};
const danzoo7Profiles={
  danzoo: {
    role: "Liona ikeröccse",
    bio: "A ketrec kulcsa ott lapul a jobb zsebében. Mióta elfordította a zárban, azon töri a fejét, hová vihetné a nővérét, ha megvirrad."
  },
  liona: {
    role: "Limpia hercegnője",
    bio: "Fekete körme beleakadt Serila kendőjébe. Egyesével húzza ki a gyapjúszálakat, közben sorra veszi mindazokat, akikhez az öccsével bekopoghatnának."
  },
  pitwolf: {
    name: "A fehér óriásfarkas",
    role: "A verem őre",
    bio: "A kapuhoz fekszik, ahogy Danzoo kérte. A fülét a folyosó felé fordítja, a szemét a fiún tartja."
  },
  helas: {
    role: "A Titkok Mestere",
    bio: "A köpenye szegélye még a füstöt sem súrolja. Úgy szólítja meg Danzoot, ahogy eddig csak az apját hallotta szólítani a fiú."
  },
  ginerva: {
    role: "Az ikrek édesanyja",
    bio: "Frostában van Martinnal. Danzoo mégis tisztán hallja a hangját. Újra ott állnak a kék folyosón, Uther képmása előtt. A fiú akkor még azt hitte, kimaradhat a játékból."
  },
  leva: {
    role: "A Fellegvár őrei",
    bio: "A sötétben csak a jégkék szemük villan a tornyok alatt. Amint kivilágosodik, a lebegő kövek között alig akad hely, ahol egy óriásfarkas elbújhat előlük."
  },
  harparia: {
    role: "Az égi járőrök hátasai",
    bio: "A szikla alól Danzoo a szárnyukat figyeli. Már odébb kúszott a napfény a füvön, de a járőrök még mindig a hegy fölött köröznek."
  }
};
const danzoo6Profiles={
  "danzoo": {
    "role": "Liona ikeröccse",
    "bio": "Egész nap a nővére lépteit várta. Most az udvaron járó lámpásokat számolja. Aztán észrevesz valamit a tükörben."
  },
  "liona": {
    "role": "Az eltűnt hercegnő",
    "bio": "Egyszer kendőt varrt az öccsének. Amikor átadta, az egyik sarkát az ujjával takarta el. Danzoo azóta is a zsebében hordja."
  },
  "olivia": {
    "role": "Lilly középső lánya",
    "bio": "Jobennél a tükör előtt gyakorolta, hogyan tartsa a vállát, hogy a farkas jól látszódjék. Most kettesben van Danzoóval, de a fiú egyre csak a tetőt fürkészi."
  },
  "pitwolf": {
    "name": "A fehér óriásfarkas",
    "role": "A farkas a veremből",
    "bio": "A főtér kövén várakozik. Amikor fölemeli a fejét, a nyakán szétnyílik a szőr a régi heg fölött."
  },
  "woundedleaf": {
    "name": "Rayos",
    "role": "A sebesült gárdista",
    "bio": "A palotában végre leülhet, de a bekötözött oldalát még mindig kíméli. Ashayból eljutottak a Fellegvárba. A királyra egyelőre hiába várnak."
  },
  "thoros": {
    "role": "A kadét az ajtó mögött",
    "bio": "Amikor arrébb teszi a gyertyát, egy pillanatra sárgán villan a szeme. Mire az ajtó felé fordul, már üres a folyosó."
  },
  "ponzo": {
    "name": "Ponzó",
    "role": "Az udvarmester",
    "bio": "Danzoo újra maga előtt látja, milyen közel hajolt az udvarmester Lionához. Akkor azt hitte, megint csak híreket hozott."
  },
  "leva": {
    "role": "A tornyok őrei",
    "bio": "Messziről csak a jégkék szemük árulja el őket. Danzoo figyeli, mikor fordulnak a tető felé."
  },
  "thomas": {
    "role": "Danzoo bátyja",
    "bio": "Danzoo a hajába kapaszkodott, amikor Thomas a nyakába kapta. Még hallja, ahogy együtt nevetnek az udvaron."
  },
  "ginerva": {
    "role": "Az ikrek édesanyja",
    "bio": "Meredy ötszirmú jelét varrja a bélésbe. A kis Danzoo olyan közelről figyeli a tűt, hogy az anyja az orrával tolja félre a haját."
  },
  "martin": {
    "role": "Danzoo kisöccse",
    "bio": "Futva is alig bírja tartani a lépést a bátyjával. Danzoo emlékében még egy ujjnyi a távolság a kezük között."
  },
  "guard": {
    "role": "A keresőcsapat",
    "bio": "Lámpásaikat Danzoo az ablakából követi. Az egyik fény megáll a boltív alatt, aztán továbbindul."
  }
};
const prixy7Profiles={
  "prixy": {
    "role": "Égtorony foglya",
    "bio": "A köveket még számolja, de a napokat már nem tudja követni. Egyetlen kihallgatást szeretne a Saskirálytól. Attól fél, hogy a felvigyázó már az első mondatát is hallaná."
  },
  "peris": {
    "role": "Flora bátyja",
    "bio": "Egy lámpást hoz magával, és leül a rács elé. Tudni akarja, miért járt le a húga a tömlöcbe."
  },
  "flora": {
    "role": "A Saskirály lánya",
    "bio": "Egy szelet kenyérért egy történet járt. Flora döntötte el, miről meséljen Prixy. Néha a kikötőket választotta, néha a szerelmet."
  },
  "divine": {
    "role": "A hetedik ezüstlovas",
    "bio": "Hajnalban még élt. Mielőtt a lánc megfeszült, hátrafordult, és egyetlen ép szemével Prixyre nézett."
  },
  "rohan": {
    "role": "Soras Saskirálya",
    "bio": "Már olvasta a jelentést. Most arra kíváncsi, pontosan hol állt az őrség minden egyes tagja a lánya halálakor."
  },
  "eaglewarden": {
    "role": "Égtorony felvigyázója",
    "bio": "Az átok révén mindent lát és hall, amit Prixy. A fogoly most már azt is tudja, mióta figyelte így Flora látogatásait."
  },
  "bronzeeagle": {
    "role": "Prixy cellatársa",
    "bio": "Az óriássas hátrébb húzza a fejét, amikor Prixy segítséget kér tőle. Néhány nappal később helyet szorít neki a saját táljánál."
  },
  "blueeaglet": {
    "role": "A zafírkék fióka",
    "bio": "Egy távolodó láng láttán Prixy kimondja Flora nevét. A folyosóról nem érkezik válasz. A fióka odabújik a bokájához."
  },
  "skytowerguards": {
    "role": "Az alsó szintek őrsége",
    "bio": "Prixy csak a csizmájukat látja a kanyarban. A beszélgetésükből tudja meg, hogy a király ismét bekérette az aznapi névsort."
  },
  "nestshadows": {
    "role": "A felvigyázó animorfjai",
    "bio": "A kövek árnyékába húzódva várták Divine-t. Amikor Flora visszaszaladt a cellához, az ezüstlovas már a földön volt."
  },
  "courierboy": {
    "role": "A fiú a lépcsőn",
    "bio": "Azt mondta Florának, hogy szép a haja. A hercegnő még könnyes szemmel is mosolygott, amikor erről mesélt Prixynek."
  }
};
const thoros6Profiles={
  rod:{role:"Az átadott levél",bio:"Thoros egyetlen mozdulatra emlékszik. Amikor Rodnak megmutatta a fekete lapot, épp így nyúlt a gallérjához."},
  "thoros": {
    "role": "Ashay egyik túlélője",
    "bio": "Télkikötőből hajóval indulna Holdenhez. Pontosan tudja, hol kell elválnia az útitársaitól. Aztán Rayos leszáll a lóról."
  },
  "woundedleaf": {
    "role": "Ashay sebesült gárdistája",
    "bio": "A régi pincében még félrenéz, amikor elárulja a nevét. A felszállóhelyen ő kéri meg a katonát, hogy egy hátason mehessenek Thorosszal.",
    "name": "Rayos"
  },
  "pirter": {
    "role": "Lord Dén intézője",
    "bio": "Nuvillában egyetlen éjszakára kér helyet a sebesültnek. A Fellegvárban már magát a királyt keresi, hogy elmondja, mi történt Ashayban."
  },
  "ashlord": {
    "role": "Lord Dén kisebbik fia",
    "bio": "Hajnalban még mindig az ablak mellett ült, pedig már régen elmehetett volna. Thoros most először mondja el valakinek, mennyire várta ezeket a látogatásokat."
  },
  "harparia": {
    "role": "A Fellegvár szárnyas hátasai",
    "bio": "Gyerekként Thoros a Völgyből figyelte, ahogy eltűnnek a felhőkben. Most az egyikük előtte ereszkedik le a kövezetre."
  },
  "gidion": {
    "role": "Az Építészet Mestere",
    "bio": "Annak idején Pirterrel együtt dolgozott Ashay falain. Most átsegíti régi barátját a palotaőrségen, de a tekintete újra meg újra visszatér Thorosra."
  },
  "gidionwife": {
    "role": "A Mester félnefilin felesége",
    "bio": "Rögtön észreveszi Rayos kötését. Amikor félresimítja a haját, Thorosnak egy odalent látott éjszaka jut eszébe."
  },
  "lilly": {
    "role": "A Büszkeségek Völgyének úrnője",
    "bio": "Név szerint köszönti Pirtert. A sebesültnek már tiszta kötést is készíttetett. A harmadik utas előtt megáll egy pillanatra."
  },
  "guard": {
    "role": "A palota bejáratánál",
    "bio": "A király most senkit sem fogad. Pirter szavaira az őr meg sem mozdul, Gidion hangjára viszont félreáll."
  },
  "goldenguard": {
    "role": "A völgyi éjszaka katonái",
    "bio": "Thoros egy ajtórésből látta, ahogy az aranyvértesek megtöltik az utcát. Az egyik házban még világított egy lámpa."
  },
  "trunkvalets": {
    "role": "Lilly kísérői",
    "bio": "Ketten érkeznek a csarnokba Lillyvel. Ők vezetik a lépcsőhöz az Ashayból érkezett vendégeket."
  }
};
const lilly5Profiles={
  "lilly": {
    "role": "A Büszkeségek Völgyének úrnője",
    "bio": "Hajnalban a menekülteknek keres fedelet. Estére már azt mérlegeli, mit adhatna Uthernek Olivia eljegyzéséért."
  },
  "heralda": {
    "role": "Lilly legidősebb lánya",
    "bio": "Két összehajtott iskolai lapot őriz a könyvében. Amikor a hazautazásról kérdezi az anyját, mindannyiukra gondol."
  },
  "olivia": {
    "role": "Lilly középső lánya",
    "bio": "Meghajol a tükör előtt. Azt ellenőrzi, ilyenkor is látszik-e a vállán Uther aranyfarkasa."
  },
  "mimi": {
    "role": "Lilly legkisebb lánya",
    "bio": "Futva ér le a kocsihoz. Csak akkor engedi el Heralda kabátujját, amikor meglátja az anyját a lépcsőn."
  },
  "swornmother": {
    "role": "Meredy papnője",
    "bio": "Esős reggeleken is számít Lillyre. Már előre kikészíti neki a három gyertyát.",
    "name": "Az Anya"
  },
  "julianna": {
    "role": "Rod lánya",
    "bio": "Két szekér gabonát ajánl fel az Ashayból érkezőknek. A várnagya már csak azt várja, hol adhatja át a rakományt.",
    "name": "Julianna Thodor"
  },
  "joben": {
    "role": "Az arkanóriai ruhatervező",
    "bio": "Lilly jelölte ki a farkas helyét. Most Olivia mondja meg neki, merre nézzen a hímzett fej."
  },
  "uther": {
    "role": "Limpia királya",
    "bio": "Mire Lilly megérkezik, mindenki kért már tőle valamit. Most végre hallani fogja azt is, miről beszéltek odakint."
  },
  "pirate": {
    "role": "A kalózkapitány, Lilly egykori férje",
    "bio": "Egy egész délutánon át hallgatta a kikötőmestert. Lilly évekkel később is fel tudja idézni, mit mondott utána a hajókorlátnál.",
    "name": "Flint"
  },
  "ered": {
    "role": "A Büszkeségek Völgyének helytartója",
    "bio": "Lilly arra kéri, hogy nyittassa ki a régi magtárat. A levél alján az aláírás után még egy sor vár rá."
  },
  "danzoo": {
    "role": "Limpia trónörököse",
    "bio": "Lilly már a lánya mellett látja az ünnepi teremben. A következő pillanatban a herceg már lóháton ül."
  },
  "liona": {
    "role": "Danzoo ikernővére",
    "bio": "Amikor Lilly följebb emeli a gyertyát, a hercegnő egyenesen a szemébe néz."
  },
  "ponzo": {
    "role": "A palota házmestere",
    "bio": "A szolgálólány tudni szeretné, Ponzó előtt is szólhat-e Lillynek. Éjszaka előbb a házmester kulcsai tűnnek fel a gyertyafényben.",
    "name": "Ponzó"
  },
  "meredy": {
    "role": "Az Anyák rendjének szentje",
    "bio": "Szobra lábánál egymásra rakódik a reggeli gyertyák viasza.",
    "name": "Szent Meredy"
  }
};
const danzoo5Profiles={
  liona:{role:"Danzoo ikernővére",bio:"Gyerekkorukban a tető peremén azzal hencegett, hogy csukott szemmel is végigmegy. Danzoo a hasadék fölött idézi fel az emléket."},
  thomas:{role:"Danzoo néhai bátyja",bio:"A saját ünnepségén észrevette, hogy az öccse féloldalasan ül. A vacsorán megmutatta neki, honnan tépte ki a szúrós cérnát a saját ingéből."},
  lampkeeper:{role:"A verem első idomárja",bio:"Az étel érintetlen. Az ősz idomár figyelmezteti a királyt, majd amikor a farkas a fiút a falhoz szorítja, a lámpással magára vonja az állat figyelmét."},
  ropekeeper:{role:"A verem második idomárja",bio:"A társa után indul. A kötél hurkai egymásba csúsznak a karján. A kapu helyett Danzoo felé veti magát."},
  pitwolf:{role:"Seneca és Uther egykori hátasa",bio:"Uther szerint ez a farkas vitte Senecát Aqrabába. A hatalmas fehér állat nyakán régi heg húzódik. A király már a tekintetéből tudja, merre tereli majd a fiát."},
  "danzoo": {
    "role": "Limpia trónörököse",
    "bio": "A tükör előtt már fel tudja emelni a karját. Azt még nem tudja, miért jön érte személyesen az apja."
  },
  "uther": {
    "role": "Limpia királya",
    "bio": "A fia egy lépéssel mögötte halad a lépcsőn. Uther jól ismeri az utat. Valaha ő is annak a farkasnak a hátán ült, amelyik most a rácsok mögött vár."
  },
  "joben": {
    "role": "A herceg szabója",
    "bio": "Amikor a kapocs alatt kitapintja a kötést, egy ujjnyit enged a ruhán. Megvárja, amíg Danzoo egészen teleszívja a tüdejét."
  },
  "gunther": {
    "role": "A viharok és a jókedv mestere",
    "bio": "A hasadék túloldalán áll, fehér zakóban. Azt akarja, hogy a kölyök rá nézzen. A szakadékot már látta."
  }
};

// thoros2-uj32
const thoros2Profiles = {
  thoros:{role:'A Tűztölcsér utolsó cseppjei',bio:'A hajómérnök ajándékát a legkülönlegesebb estékre tartogatta. Daran házában előbb a fehér leplére fúj belőle, majd elhasználja a maradékot. Azóta sem evett, hogy eljött a péktől.'},
  daran:{role:'Az est házigazdája',bio:'Ezüst- és aranyszínű párnákon fogadja vendégeit. A külföldi nemesek révén a borának keres új piacot. Az illatot még azelőtt felismeri, hogy látná a vörös üvegcsét.'},
  holden:{role:'A katona Thoros emlékeiben',bio:'Thoros a Sárpatak utcai szobában töltött éjszakából egy pillantást idéz fel. Azt sem tudja, emlékszik-e még a hadvezér a nevére.'},
  phoenixqueens:{role:'A Tűztölcsér illata',bio:'Valaha csak a főnixkirálynők használhatták a virág kelyhéből sajtolt olajat. A növény Lavos jegébe veszett.'},
  meredy:{role:'Akihez Thoros imádkozik',bio:'Amikor már beszélni sem tud, Thoros magában Szent Meredyhez könyörög, hogy legyen vége a fájdalmának.'}
};
const thoros3Profiles = {
  daran:{role:'A láda gazdája',bio:'A nyakában függő aranyhengerben egy apró kulcs lapul. A szavai még akkor is visszhangzanak Thoros fejében, amikor már messze jár a háztól.'},
  blondboy:{role:'A fiú a tükörnél',bio:'A mulatság előtt még ráförmedt Thorosra. Most a szürke szeméről ismeri fel. A kék tunikáján zúzmara ül.'},
  goldvisor:{role:'A zárt sisak mögött',bio:'Thoros nem látta az arcát. A kapualjban újra arra gondol, hogy talán Holden volt a katona.'},
  danzoo:{role:'A herceg a hirdetményen',bio:'A Völgyben már kint van a koronás képmása. Thoros a tükörcserépben is ugyanazt a sárga szempárt látja.'},
  edmund:{role:'Emlék a sikátorokból',bio:'A félszemű csavargó jut Thoros eszébe, amikor Piri nevét olvassa. Csak találgatja, hogy Edmund Alkonyföldre ment-e.'},
  thoros: {
    role:'Három utcára otthonról',
    bio:'Két üveg Aranycsepp árából már házat vehetne magának a földek között. Mielőtt azonban elhagyhatná a Völgyet, haza kell jutnia az Aranygárda sorai között.'
  },
  pofa: {
    role:'Thoros gazdája',
    bio:'Tizennégy éve ő szabja meg Thoros árát. Amikor a viharban betoppan hozzá, még a kalapjáról csöpög a víz, de már számolja, mennyit vesztett az éjjel.'
  },
  patkany: {
    name:'Piri, a Patkány',
    role:'Kincsváros maffiavezére',
    bio:'A tollas kalapú patkány neve ott áll a Gialsik ládájában talált fekete lapon. Thorosnak egy régi ismerőse jut róla eszébe, a félszemű Edmund.'
  }
};

const lorenaProfiles={
  escape:{role:'A királyi dajkák és a mesterek',bio:'A palota alatti járatban a dajkák elbotlanak. A menedékben a mesterek védőrúnákat kezdenek rajzolni, amikor a Főnix lángja fellobban.'},
  lorena:{name:'Lorena Heart',role:'A Főnixkirálynő',bio:'Ötéves volt, amikor bezárult mögötte a menedék kapuja. Hatvanévesen is a harmincéves arcát látja a vízben. Mindennap meglátogatja alvó nővérét, mielőtt a népe elé áll.'}
};

const rod4Profiles={
  flameguard:{role:'A vár védői',bio:'Pirter a tűzmágusokat is beleszámítja a védelembe. Minden éles pengének hasznát veszi, de a korona parancsát így sem fogadja szívesen.'},
  holden:{role:'Rod fia',bio:'Az apja az úton egyre ritkábban gondol rá. Berington kiszámíthatatlansága minden figyelmét leköti.'},
  uther:{role:'Limpia királya',bio:'Az ő parancsára érkezik a két hadvezér. Dén szerint a király a két legfényesebb bábuját küldte hozzá.'},
  milkmaid:{name:'A kannás asszony',role:'A falu utcáján',bio:'Zarauya felé köp. A lába megcsúszik, de a kannákat nem ereszti el. Leszegett fejjel siet tovább.'},
  julianna:{name:'Johanna Thodor',role:'Rod lánya',bio:'Az apja Ashayban is maga előtt látja, ahogy az ajtóra mutat. A búcsú a palotában történt.'},
  goldenguard:{role:'A száz elit gárdista',bio:'Fehér numpilléken érkeznek a faluba. Rod a bástyákra rendeli őket.'},
  numpille:{role:'A gárda szárnyas hátasai',bio:'Selymesen az oldalukra simul a szárnyuk. Amikor a menet megáll, fordított homlokszemük tovább figyeli a fákat.'},
  rod:{role:'A Háború Mestere',bio:'Apja úgy mesélt Ashayról, mintha balladát mondana. Rod most két napot kap, hogy megszervezze a falu és a vár védelmét.'},
  berington:{role:'A birodalom hadvezére',bio:'Fehér köpenyéről még a sarat is azonnal lepöcköli. Azt viszont gondosan megválogatja, melyik sértését hallják meg a falubeliek.'},
  den:{role:'Ashay ura',bio:'Ötezer éve áll a vára. Dén biztos a falak erejében, és a saját embereinek maga akar parancsolni.'},
  ashlord:{name:'Lord Dandarion',role:'Lord Dén fia',bio:'Az apja mellett ül, bólogat, közben a terem sötét sarkait figyeli. Amikor végre szót emel a hadvezér mellett, a szék lába végigcsikordul a kövön.'}
};

const thoros4Profiles={
  holden:{role:'A férfi, akit Thoros keres',bio:'A Sárospatak utcai találkozás emléke kíséri Thorost. Azt reméli, hogy Holden az apjával érkezett Ashay alá.'},
  goldenguard:{role:'Az elit gárda',bio:'Thoros a bástyán szolgálók között keresi Holdent. Az erdei járőr Berington Ortheától kapja a parancsait.'},
  thoros:{role:'Thomas néven a seregben',bio:'A két adramingolyóval új életet kezdhetne Shinrában. Thoros mégis a sorkatonák közé áll. Holden arcát keresi az aranysisakok alatt.'},
  rod:{role:'A Háború Mestere',bio:'Éjjel egy ismeretlen katona állít be hozzá. A fiú alkut ajánl, és kimondja Holden nevét.'},
  ashlord:{name:'Lord Dandarion',role:'Lord Dén fia',bio:'Egyetlen pillantás elég neki, hogy a kölcsönvett egyenruhában is felismerje a Sárospatak utca sárga szemű lakóját.'},
  patkany:{name:'Piri, a Patkány',role:'A fekete pergamen pecsétje',bio:'Piri pecsétjét viseli az irat, amelyért Thoros kész a Háború Mestere elé állni.'}
};

const ginerva5Profiles={
  dregon:{role:'Fagyalja új királya',bio:'A fekete vaskoronát viseli. A nővérét és a kíséretét befogadja a várba, a fogadalomról később akar tárgyalni.'},
  rikard:{bio:'Kémei huszonegy aranyvértesről jelentettek Hópataknál. Ő mondja el Ginervának, hogy Radaous Krios királyának nevezte ki magát.'},
  rhineris:{bio:'Az udvaron a régi nevetésével fogadja a nővérét. A trón lépcsőjénél állva is ő az, aki mellette marad. Amikor Ginerva térde megroggyan, elkapja.'},
  snowmother:{bio:'A falon függő képen huszonöt éves, és a szél a hajába kap. Ginerva az utolsó közös reggelükről egy kék szalagra emlékszik.'},
  volumber:{bio:'Két hónappal Ginerva hazatérése előtt halt meg. A búcsúztatására egy nappal a lánya érkezése előtt került sor.'},
  lilly:{bio:'Ginerva felidézi a vacsorát, amelyen Lilly azt javasolta, hogy Danzoo vegye feleségül Oliviát.'},
  ginerva:{role:'A hazatérő királyné',bio:'Huszonkét tél után Frosta fogadalmáért tér haza. A trónon a legkisebb öccsét találja, a régi szobájában pedig az anyja kék szalagját.'},
  martin:{role:'Limpia kis hercege',bio:'Ötévesen először látja édesanyja szülőföldjét. A trónteremben anyja kezébe kapaszkodik, később Holden páncéljának szíjába.'},
  doctor:{role:'A régi palotaorvos',bio:'Danzoo árulónak nevezte, amiért jelentette Liona támadását. Most az ő tenyerében lobban fel a gyógyító mágia zöld fénye.'},
  holden:{role:'A herceg oltalmazója',bio:'A sebhelyes katona szavaira a kardjához nyúl. Amikor a királyné a nevét kiáltja, azonnal Martin mellett terem.'},
  clarisse:{role:'A királyné hadnagya',bio:'Szemmel tartja a Volumberek katonáit. Amikor Ginerva térde megroggyan, Clarisse kiált orvosért.'}
};

const marcoProfiles={
  marco:{role:'A Főnix Királynő fegyveridézője',bio:'Az ezüstmaszk az arcához forrt. Akaratával két pengét is táncoltat a levegőben, mégis újra és újra fegyvertelenül gyakorol. Tudni akarja, mire számíthat, ha kimerülnek a töltései.'},
  jaffar:{role:'Az árnymágus',bio:'Már Lorena előtt áll, amikor Sierra még csak a többieket keresi. A rúnáiból hol szitakötőket, hol farkasokat formál. Marco szerint túlságosan is élvezi, hogy ismeri az álarc titkát.'},
  vakond:{role:'A száműzött térmágus',bio:'Évekkel ezelőtt nyíltan megtagadta Lorena parancsát. Most a királynőnek szüksége van rá. A szűk vájatokban olyan járatokat is érez a kövön át, amelyekbe senki más nem merészkedett.'},
  miners:{role:'A Sötét Vájogok munkásai',bio:'A műszak végén a tárna szájánál várják azokat, akik még nem tértek vissza. Jaffar megjegyzésére felmordulnak, aztán némán néznek a három mágus után.'},
  lorena:{role:'A Főnix Királynő',bio:'A hegy gyomrából rossz hírek érkeznek. Lorena még a száműzött Vakondot is visszahívja, hogy megmentse a menedéket.'},
  sierrastaff:{role:'Lorena intézője',bio:'A párától alig lát a szemüvegén át, amikor beront Marco edzőtermébe. Egy hajszálon múlik, hogy át tudja adni az üzenetet.'},
  mauronik:{role:'A Sötét Vájogok vasevői',bio:'A vad példányok átfúrták magukat a szintek között. A háziasított állatok is megfertőződtek, és most már a mágia is vonzza őket.'}
};

const lorena2Profiles={
  karty:{role:'Lorena nővére',bio:'A jég elől menekülve a hátán viszi az ötéves Lorenát. A zárókő alatt előbb a húgát juttatja át, csak azután kerül ő maga is biztonságba.'},
  julia:{role:'Lavos királynője',bio:'A menedékben már a vagyonukat számolják a nemesek, amikor Lorena édesanyja még a várost védi a jégmágusoktól.'},
  amanda:{role:'Lorena nagynénje',bio:'Lysander a házasság meghiúsulását rója fel a Heart családnak. Lorena szerint a Lurtheák gúnnyal feleltek Amanda közeledésére.'},
  marco:{role:'A királynő különleges egysége',bio:'Lorena úgy tudja, hogy az ezüstmaszkos mágus és társai még a Sötét Vájogokban harcolnak. Utána a Végtelen Labirintusba küldené őket.'},
  jaffar:{role:'Az árnymágus',bio:'Marco és Vakond oldalán küzd a mauronikok ellen. A királynő a rejtett könyvtár felkutatását is hármukra bízná.'},
  vakond:{role:'A térmágus',bio:'A mauronikok miatt került vissza a királynő egységébe. Lorena már a következő útját tervezi.'},
  lorena:{role:'A Főnix Királynő',bio:'Ötvenöt évig ő határozta meg, mennyi étel jut az embereknek. Most vasat és katonákat kér azoktól, akiknek sosem ürült ki a tányérjuk.'},
  redflower:{role:'Lorena férje',bio:'A felszínről érkezett üzenete háborúról és az örökös haláláról szól. Solon kételkedik benne, hogy a szövetség Lavos érdekeit szolgálja.'},
  zikka:{role:'Arkanória hercege',bio:'Dorothy abban bízik, hogy a felszínről érkezett herceg ismerhet egy járatot a jég alatt. Zikka azonban nem emlékszik rá, hogyan került a hegybe.'}
};

const prixy5Profiles={
  "prixy": {
    "role": "Égtorony foglya",
    "bio": "A fénycsíkokból próbálja kiszámolni, hány hete raboskodik. Éjszakánként a két fióka a karjába bújik, ő pedig Flora lépteit lesi."
  },
  "sailor": {
    "name": "Leonidas Darington",
    "role": "A Fény kikötő hajósfiúja",
    "bio": "Reggelente hajót súrolt, éjjel a kocsmákban kártyázott. Aztán egy délután eldobta a kefét, és odalépett a lányhoz, aki napok óta egyetlen hajót sem talált elég szépnek."
  },
  "flora": {
    "role": "A Saskirály lánya",
    "bio": "Ma a szerelemről akar hallani. Azt is elárulja Prixynek, miért várja úgy a hírvivőt és a fiát. Hazafelé már azon töpreng, visszajöhet-e holnap."
  },
  "eaglewarden": {
    "role": "A vérmágia ismerője",
    "bio": "A vasrácson vízként jut át. Soras törvényeire hivatkozik, amikor Prixy számon kéri rajta a tiltott mágiát."
  },
  "bronzeeagle": {
    "role": "A két fióka anyja",
    "bio": "Bal szárnya még mindig lóg, de a lábán már biztosan áll. Először lép oda magától ahhoz, aki éjszakánként melegen tartja a kicsinyeit."
  },
  "blueeaglet": {
    "role": "A zafírkék növendék",
    "bio": "Pihéi helyén egyre több a fényes toll. Prixynek már erőt kell kifejtenie, ha odébb akarja tenni a szárnyát."
  },
  "royaleaglet": {
    "role": "Az agancsos fióka",
    "bio": "A halványlila pihék között két apró zöld agancs ágaskodik. Egyre ritkábban hallani a hangját, de ha simogatják az anyját, ő is odafurakodik."
  },
  "skytowerguards": {
    "role": "A felvigyázó kísérete",
    "bio": "A fekete vértes őr a rács túlsó oldalán marad. A nő intésére benyújt egy kis fémfogót."
  },
  "florentos": {
    "name": "Prixy édesapja",
    "role": "Prixy apja a Fény kikötőben",
    "bio": "Lánya sikeres vizsgái után születésnapi ajándékot keres a Fény kikötőben. Napok óta mutogatja neki a szebbnél szebb hajókat."
  },
  "rohan": {
    "role": "Soras királya",
    "bio": "Flora szerint az apja több száz Vogul egységet küldött a csatatérre. Prixy úgy gondolja, Ahel már csak az ő támogatására számíthat."
  },
  "ahel": {
    "role": "Prixy bátyja",
    "bio": "Húga a cellában elképzeli, hogyan rendezkedhetett be a templombéli lakosztályában. A kép undorral tölti el, aztán váratlanul megsajnálja a bátyját."
  },
  "antleredeagle": {
    "role": "A király aranysasa",
    "bio": "A felvigyázó úgy meséli, hogy a párviadalukban ő zúzta össze a bronzsas szárnyát."
  },
  "eagleriders": {
    "role": "A Vogul egységek",
    "bio": "A király parancsára úton vannak a csatatér felé. Flora attól fél, hogy ha veszítenek, az egész torony odavész."
  }
};

const rod5Profiles={
  ashrecruits:{role:'A gyalogosok',bio:'Szürke gyapjúköpenyben, rozsdás sisakban vonulnak a Kereszt-rengeteg szélére. Tízből nyolcan még szinte gyerekek.'},
  eagleriders:{role:'Peris Kékszárny egységei',bio:'A Vogulok szárnycsapása egyszerre hajlítja meg a tölgyeket. A lovasok számszeríjjal céloznak a magasból.'},
  julianna:{name:'Johanna Thodor',role:'Rod lánya',bio:'Amikor Rod lehunyja a szemét a tisztáson, a lányát látja maga előtt. Johanna éppen nevet.'},
  holden:{role:'Rod fia',bio:'Az apja az utolsó pillanatban rá és Johannára gondol. Holdent mosolyogva látja maga előtt.'},
  seneca:{role:'Limpia egykori királya',bio:'Rod az ő oldalán ért partot a cápakirály szigetén. A vészharang hangjára eszébe jutnak a hajóágyúk.'},
  goldenguard:{role:'A száz lovas mágus',bio:'A Numpillék homlokszeme mutatja meg nekik, merre szállnak a sasok. A villámot a kardjuk lapjával térítik vissza.'},
  zarauya:{role:'Berington bizalmasa',bio:'Ostorral tereli előre a gyalogosokat. Akkor is egyben tartaná a pajzsfalat, amikor Rod már a Kereszt-rengeteg fái közé küldené az embereket.'},
  numpille:{role:'Az Aranygárda szárnyas hátasai',bio:'A homlokukon egyszerre gyúl ki a fordított szem. Az aranyszínű búra csak a lovasokig ér.'},
  rod:{role:'A Háború Mestere',bio:'A térképen a fák közé húzta a figurákat. A tisztáson már csak percei maradnak, hogy fedezékbe juttassa az embereket.'},
  berington:{role:'A birodalom hadvezére',bio:'A csata előtt az aranyköpenyét igazgatja. Rod csak akkor érti meg, mennyit ér a hadvezér szemében egy gyalogos, amikor rákérdez a tervére.'},
  ashlord:{name:'Lord Dandarion',role:'Lord Dén fia',bio:'A várudvaron az apja mögött áll. Egyre erősebben szorítja a boroskancsót, ahogy a villámok közelebb érnek a falakhoz.'},
  den:{role:'Ashay ura',bio:'Ötezer éve állnak a falak. Dén nem akar az a várúr lenni, aki utolsóként kilovagol a kapun.'}
};

const thoros5Profiles={
  peris:{role:'A győztesek közvetítője',bio:'Ahel és Noel közé lép. Berington ígéretében bízik, de tudni akarja, mikor számíthat a nefilinek erősítésére.'},
  rod:{role:'A Háború Mestere',bio:'Thoros már halottnak hiszi, amikor Peris elárulja, hogy Beringtonnal együtt elmenekült.'},
  holden:{role:'A férfi, akit Thoros keres',bio:'Thoros Frosta jégfalai közé képzeli. Az ostrom alatt először haragszik rá a távollétéért, aztán hálát ad érte.'},
  eagleriders:{role:'Soras saskatonái',bio:'Hátasaik villámait a becsapódás előtt éles süvítés jelzi. A hang a raktárban is tisztán hallatszik.'},
  amethystarmy:{role:'A nefilinek elitje',bio:'Ahel és Peris mögött vonulnak be Ashay tróntermébe. A hét számszeríjász csak utánuk érkezik.'},
  berington:{role:'Vermer ígérete',bio:'Peris szerint azt ígérte, Vermer a fegyverletételnél azonnal behódol. Noel nem érti, miért kellene hinniük neki.'},
  divine:{role:'A keresett szökevény',bio:'Ahel elismeri, hogy katonái a sűrűben sem Divine, sem a hozzá hűségesek nyomára nem akadtak.'},
  prixy:{role:'A gyász híre',bio:'Ahel a Főházasszony halálával magyarázza a késlekedést. Azt állítja, hogy egy limpiai merénylő mérgezte meg.'},
  thoros:{role:'A trónterem rejtett tanúja',bio:'A vászontáskában ott az arany és az adramin. Thoros mindenét magához szorítja, mégis csak egy északon maradt emberre tud gondolni.'},
  ashlord:{role:'A kisebbik Dandarion fiú',bio:'Mielőtt a kapu felé indult, a raktárba lökte Thorost. Ezzel az egy mozdulattal megmentette az életét.'},
  ered:{role:'A Büszkeségek Völgyének helytartója',bio:'Lord Dén idősebb fia távol van a szülői vártól. A győztesek az öccse elfogása után őt is keresik.'},
  den:{role:'Ashay legyőzött ura',bio:'A katonák a saját faragott trónja elé fektetik. A fia láncainak csörgésén át is hallani a légzését.'},
  noel:{role:'Soras hadvezére',bio:'Limpia kitagadta és megszégyenítette. Dandarion láncát markolva jelenti ki, hogy a saját bosszújáért jött.'},
  pirter:{role:'Lord Dén intézője',bio:'Noel távozása után lép elő a trón mögül. Tudja, melyik erődhöz indul az ellenség, és ismer egy utat a hegygerincen át.'},
  ahel:{role:'Az Ezüst Rend Főháza',bio:'Makulátlan páncélban lép be a poros terembe. Azt számolgatja, hány katonát tartott vissza Uther.'}
};

const ginerva6Profiles={
  thomas:{role:'Ginerva elsőszülöttje',bio:'Az édesanyja őrzi az első lépéseit, az első szikra hangját és a felnőtt fia ölelésének emlékét.'},
  paulina:{role:'Ginerva nővére',bio:'Amikor Rhineris elmondja, mi lett a levelekkel az Icebergek uralma alatt, Ginerva rögtön Paulinára gyanakszik.'},
  snowmother:{bio:'Dregon a győztes csatákból hazatérve az ablakban látta. Mindig a délre vitt lányát várta.'},
  "ginerva": {
    "role": "A Fagyalján maradt királyné",
    "bio": "A gyerekkori szobájában ígéretet tesz újszülött fiának. Mire talpra állhatna, már a családja sorsáról kell döntenie."
  },
  "doctor": {
    "name": "Rivai",
    "role": "A királyi család orvosa",
    "bio": "A bűvölt vizet éppoly biztos kézzel irányítja, mint a gyógyító fényt. Amikor Ginerva a lányáról beszél, Rivai keze megmerevedik, és kialszik a fény."
  },
  "rhineris": {
    "role": "A Jégfolyó hírvivője",
    "bio": "Martinnak hószarvasos takarót varr, a nővérének menekülőutat keres. Délre még indulnak hajók."
  },
  "dregon": {
    "role": "Fagyalja királya",
    "bio": "Korona nélkül lép a nővére szobájába. Régóta tartozik neki egy bocsánatkéréssel és Layla történetével."
  },
  "radaous": {
    "role": "A fekete sereg ura",
    "bio": "Azt hiszi, Ginerva Limpia támogatását hozta Fagyaljára. Húszezer emberével a Jégfolyónál táborozik."
  },
  "martin": {
    "role": "Lucius bátyja",
    "bio": "Egyszer megy be az anyjához. Órákig nézi az öccsét, miközben Ginerva kezét szorítja."
  },
  "volumber": {
    "name": "Lucius Volumber",
    "role": "A kis Lucius nagyapja",
    "bio": "Ginerva és Rhineris édesapja. Az ő keresztnevét viszi tovább a Fagyalján született kis herceg."
  },
  "clarisse": {
    "role": "Az Aranygárda hadnagya",
    "bio": "Ginerva szerint Clarisse Cox felér száz gárdistával. A királyné számít rá Fagyalja védelmében."
  }
};

const marco2Profiles={
  leva:{role:"A lebegő városok őrzői",bio:"Vakond szerint a Bajnokok azért teremtették a Lévákat, hogy az ég lakóinak többé az emberekre se kelljen nézniük."},
  mauronik:{role:"A Sötét Vájogok ragadozója",bio:"Vakond már összeforrasztotta Marco sebeit, de a karmok jeges érintését a fegyveridéző még mindig érzi."},
  "marco": {
    "role": "A fegyveridéző",
    "bio": "Vékony heg emlékezteti rá, hogy a kezében nemrég minden csont szilánkokra tört. Kék pengéit a saját testéből táplálja. Az övén egyetlen acéltőrt hord."
  },
  "jaffar": {
    "role": "A vésetek olvasója",
    "bio": "Szitakötővé bontja a rúnáit, hogy fényt vigyen a Labirintusba. Az egyik bazaltoszlopon ráismer az égi bajnokok történetére."
  },
  "vakond": {
    "role": "A csapat szeme",
    "bio": "Járás közben az ujjával a tér rezdüléseit tapogatja le. Már akkor tudja, mi vadászik rájuk, amikor a többiek még csak a lépteket hallják."
  },
  "lorena": {
    "role": "Lavos királynője",
    "bio": "Tőle hallottak a Főnix Könyvtárról. Az ezüst álarc hideg pereme egy régi sebet idéz fel Marcóban, amely örökre a királynő akaratához köti."
  },
  "solon": {
    "role": "A Blaze-ház ura",
    "bio": "A könyvtár mélyén egyetlen pillantás a pikkelyes vértekre elég ahhoz, hogy Marco megértse, milyen messzire ér Solon keze."
  },
  "champions": {
    "role": "Meredy tizenkét katonája",
    "bio": "Az isteni palota hírnökei ezer éven át háborúztak. A győzelmüket megörökítő véseten Marco egyetlen mosolyt sem talál."
  },
  "wraiths": {
    "role": "Az árnyékkezek",
    "bio": "Jaffar intésére ezúttal a kövek közül nyúlnak elő. Megragadják a scrullok lábát, és magukkal rántják őket a mélybe."
  }
};

const lorena3Profiles={
  julia:{role:'Lorena édesanyja',bio:'Lorena az édesanyjától kapta az amulettet és a Főnix erejét. Úgy hiszi, azon az éjszakán a Heart család régi keserűségét is örökölte.'},
  "lorena": {
    "role": "A Főnixkirálynő",
    "bio": "Ötvenöt év telt el, mióta a jég elzárta Lavost a felszíntől. Lorena még emlékszik a napfényre. Ezt az egyet ígéri meg azoknak a gyerekeknek, akik sosem látták."
  },
  "sierrastaff": {
    "role": "A királynő intézője",
    "bio": "A Nagy Csarnokból egyenesen Lorena lakosztályába rohan. A keze annyira reszket, hogy alig tudja megtörölni a bepárásodott szemüvegét."
  },
  "zikka": {
    "role": "Arkanória hercege",
    "bio": "Egy vörös selymet visz a királynő után. A csarnokban a pillantása Eloy övére téved. A parancsnok tőre éppen kézre esik."
  },
  "solon": {
    "role": "A sárkány szószólója",
    "bio": "A Titkos alagútból érkezik. A magasba emelt könyvvel és egyetlen ígérettel magára vonja az éhező tömeg figyelmét. Azt ígéri, hogy megnyitja a Vasháromszög kapuit és visszaadja az elvett javakat."
  },
  "blazemages": {
    "role": "A vörös maszkos gárda",
    "bio": "A Blaze-ház fegyveresei görbe pengével és lángoló alabárddal vonulnak a Nagy Csarnokba. A mélyben újabb társaik várnak a bazaltoszlopok mögött."
  },
  "marco": {
    "role": "Az Ítélet Pengéjének idézője",
    "bio": "Egyetlen kék tőr jelzi, hogy a fegyveridéző túlélte a könyvtár pusztulását. A palotában minden töltésére szüksége lesz."
  },
  "jaffar": {
    "role": "Az árnybilincs mestere",
    "bio": "Lila rúnáival a forró köveken is utat talál Lorena felé. A szurokká sűrűsödő árnyakért a saját erejével fizet."
  },
  "wraiths": {
    "role": "Az árnymágus kezei",
    "bio": "Először a királynőt húzzák félre. Amikor Solon megpróbálja leégetni őket a lábáról, még szorosabban fonódnak a pikkelyei köré."
  }
};

const ginerva7Profiles={
  "ginerva": {
    "role": "Limpia királynéja",
    "bio": "Fagyalja ostromakor minden lélegzetvételt megszámol, amíg Lucius a karjában alszik. A trónterembe már üres kézzel kell belépnie."
  },
  "lucius": {
    "role": "A legkisebb fiú",
    "bio": "A vár beleremeg az ostromba, Lucius mégis békésen alszik. A kőpor lassan belepi a pólyáját."
  },
  "martin": {
    "role": "Ginerva ötéves fia",
    "bio": "A katonáiról festék tapad az ujjaira. Amikor a dajka hangja megbicsaklik, Martin az anyját keresi a tekintetével."
  },
  "rhineris": {
    "role": "A királyné húga",
    "bio": "Utazótáskával, kibontott hajjal érkezik nővéréhez. Egyetlen szó nélkül veszi át tőle az alvó kisfiút."
  },
  "frostnurses": {
    "role": "Fagyalja dajkái",
    "bio": "A szobában maradt dajka a hószarvasról dúdol Martinnak. Minden robajnál elakad, aztán újrakezdi a dalt."
  },
  "volguard": {
    "role": "A testvérek kísérete",
    "bio": "Ketten érkeznek Rhinerisszel. Egyikük a karjánál fogva segíti fel, amikor a küszöbön megroggyan a térde."
  },
  "margaret": {
    "role": "Az ősök csarnokában",
    "bio": "Egy kard hegye felhasította a nagyanyjukról festett képet. Ginerva most is érzi magán Margaret tekintetét."
  },
  "volumber": {
    "role": "A néhai király",
    "bio": "Negyven éven át ült Fagyalja trónján. A karfán ma is látszik, hol nyugtatta a hüvelykujját.",
    "name": "Lucius Volumber"
  },
  "dregon": {
    "role": "Fagyalja védelmezője",
    "bio": "Három napja még a nővére kezét szorította meg, mielőtt harcba indult. A csata végét Radaous hozza hírül."
  },
  "radaous": {
    "role": "A sötét sereg ura",
    "bio": "Ötvenöt évesen, apja aranyabroncsában tér vissza Fagyaljára. A trónról az esküt tevők arcát is figyeli."
  },
  "rikard": {
    "role": "Radaous foglya",
    "bio": "Harminckét évesen láncon tér vissza a trónterembe. Mielőtt hűséget esküdne a bátyjának, Ginervára néz."
  },
  "sirsi": {
    "role": "A távol lévő testvér",
    "bio": "Radaous a trón árnyékában álló öregembert bízza meg vele, hogy küldessen Sirsiért."
  },
  "uther": {
    "role": "Limpia királya",
    "bio": "Radaous jól emlékszik az aranypáncélos királyra, akivel Ginerva tizennyolc évesen délre indult."
  },
  "danzoo": {
    "role": "Limpia hercege",
    "bio": "Ginerva úgy látja maga előtt, ahogy utoljára látta a palota márványfolyosóin, Liona mellett."
  },
  "liona": {
    "role": "Limpia hercegnője",
    "bio": "Az ikrek messze vannak Frostától. Édesanyjuk őket is félti attól, ami most Uther udvarában történik."
  }
};

const rod6Profiles={
  councilpage:{"role":"Uther küldötte","bio":"Amikor észreveszi, milyen nehezen megy Rodnak a járás, a mennyezet díszeit kezdi nézegetni."},
  councilguards:{"role":"A tanácsterem őrei","bio":"Ketten állnak az ajtóban. A kesztyű csikordulása figyelmezteti Rodot, hogy ideje kihúznia magát."},
  ashcutters:{"role":"A figyelő favágó","bio":"A kapu előtt még a fejszéjét is letette, hogy hallja, mit mondanak a király emberei."},
  foresttrackers:{"role":"A Varmirt kereső mágusok","bio":"Rod emlékszik, hogyan bizonygatta Berington, hogy egész Erdőséget átforgatják a vezérért."},
  peris:{"role":"Soras követe","bio":"Rod felidézi a napot, amikor Peris a király előtt beszélt. Ma üres a helye."},
  goldenguard:{"role":"A visszatérő lovasok","bio":"Rod még akkor is számon tartotta a megmaradt lovasokat, amikor az ágak eltakarták előle az aranyvérteket."},
  numpille:{"role":"Szárnyas hátas","bio":"Az egyik Numpille megbotlik. Úgy csap ki a szárnyával, mintha még elkaphatná kizuhanó lovasát."},
  ashrecruits:{"role":"Az ezer sorkatona","bio":"A Kereszt-rengeteg előtt nyílt terepre vezényelték őket. Rod nem tudja, közülük hányan értek vissza."},
  eagleriders:{"role":"Soras lovasai","bio":"A régi szövetséges katonái még a jelvényeiket sem vették le. Rod a kék köpeny csatját is fel tudja idézni."},
  rodhealer:{"role":"A palota gyógyítója","bio":"Kétszer kéri Rodot, hogy emelje fel a karját. Amikor meghallja a szék reccsenését, visszasiet az ajtóhoz."},
  sorasvogul:{"role":"Soras óriássasa","bio":"Egyetlen szárnya kitakarja Rod elől az eget. Amikor zöld fény villan a szárnyai közt, a lovas elejti a számszeríját."},
  sagarhouse:{"role":"Rod elképzelésében","bio":"Rod maga elé képzeli, hogyan adják majd kézről kézre a levelet, ha új úrnőjük hírt küld haza."},
  rod:{role:'A Háború Mestere',bio:'Az egyik levélben a fiától vár hírt. A másikban tanúskodna a hadvezér ellen. Egyiket sem sikerül befejeznie.'},
  julianna:{name:'Julianna Thodor',role:'Rod lánya',bio:'Három napja nem látogatta meg a sebesült apját. Amikor végre egy teremben állnak, szó nélkül elsétál mellette.'},
  uther:{role:'Limpia királya',bio:'Beringtont már meghallgatta. Most Rodra kerül a sor. A trónjáról néz le rá, kezében Ashay apró tornyával.'},
  berington:{role:'Az Erdőség felé tartó sereg vezére',bio:'Rod emlékszik rá, milyen nyugodtan igazított a köpenyén. Arra is, ki ugrott a sorasi számszeríj elé.'},
  holden:{role:'Rod fia',bio:'Az apja egyetlen sort kér tőle Frostából. Három napja várja, hogy megtudja, épségben odaértek-e.'},
  rodwife:{role:'Julianna és Holden édesanyja',bio:'Uther pontosan emlékszik, mit mondott neki Rod a feleségéről. Most már Juliannát is meghallgatta.'},
  den:{role:'Ashay ura',bio:'Amikor Rod utoljára látta a kapuban, a nyugati ösvény még járható volt.'},
  ashlord:{role:'Lord Dén kisebbik fia',bio:'Az apja mögött állt a kapuban. Rod még arra is emlékszik, hogyan szorította a kancsót.'},
  spearyouth:{role:'Az ashayi gyalogosok egyike',bio:'Amikor Rod vallomást próbál írni, újra látja a fiú sáros ujjait lecsúszni a lándzsa nyeléről.'},
  sorasarcher:{role:'A Vogul lovasa',bio:'A vessző hegye már Rod torkára mutatott, amikor zöld fény villant közöttük.'}
};

const prixy6Profiles={
  florentos:{role:"A kiválasztás emléke",bio:"Prixy a meggyleves illatát az édesanyjához köti. Apja könnyeiről már nem tudja biztosan, mit jelentettek."},
  uther:{role:"Limpia királya",bio:"A kézcsók emléke azok közé az udvari pillanatok közé tartozik, amelyekben Prixynek uralkodnia kellett az arcán."},
  rohendar:{role:"A Mágus Tanács Tisztje",bio:"A felvigyázó tekintete előtt Prixynek eszébe jut, milyen érzés volt Rohendar hideg szemébe nézni."},
  "prixy": {
    "role": "Égtorony foglya",
    "bio": "A hetedik kőről lehulló vízcseppekből tudja, mikor jön az őrjárat. Már arra is megtanította magát, hogyan titkolja el, ha valaminek örül."
  },
  "flora": {
    "role": "Prixy barátja",
    "bio": "Két este kimaradt. Most hálóruhában, kapkodva felvett köpenyben szalad le a tömlöcbe. Először érkezik kenyér és víz nélkül."
  },
  "eaglewarden": {
    "role": "A sasarcú felvigyázó",
    "bio": "Pontosan fel tud idézni egy mondatot abból a meséből, amelyet Prixy négyszemközt mondott el Florának."
  },
  "divine": {
    "role": "A hetedik ezüstlovas",
    "bio": "A Főház testőre nem hitt a temetésnek. Hónapok óta keresi az úrnőjét, és most már csak néhány lépés választja el tőle."
  },
  "blueeaglet": {
    "role": "A zafírkék növendék",
    "bio": "Régen elfért egy tenyérben. Ma már elzsibbad tőle Prixy lába, ha túl sokáig szundít az ölében."
  },
  "bronzeeagle": {
    "role": "A cella másik foglya",
    "bio": "Egyre biztosabban áll a lábán. A szalmában újabban fényes, ép evezőtollakat találni."
  },
  "ahel": {
    "role": "Az Ezüst Rend Főháza",
    "bio": "A Főház pecsétjével ellátott levélben figyelmezteti Sorast az eltűnt katonákra. Külön kiemeli, hogy hűséges emberekről van szó."
  },
  "trian": {
    "role": "A régi őr",
    "bio": "Prixy már a csoszogásáról felismerné. Ma délben valaki más hozza le helyette a tálat."
  },
  "skytowerguards": {
    "role": "A tömlöc őrsége",
    "bio": "Az őrjárat háromszáz cseppet késik. Éjszaka már arra sem jut ember, hogy kicseréljék a fáklyákat."
  },
  "courierboy": {
    "role": "Flora kiszemeltje",
    "bio": "Ma a lépcsőn rámosolygott Florára, és megdicsérte a haját. A hercegnő alig várja, hogy elmesélje valakinek."
  },
  "skycourier": {
    "role": "A frontról érkező hírvivő",
    "bio": "A fiával járja az Égtorony lépcsőit. Flora az érkezésük napján furcsa mozgolódásra figyel fel a palotában."
  },
  "lightcaptain": {
    "role": "A rossz hír hozója",
    "bio": "Aznap éjjel a mólón csak suttogva merte elmondani, mi történt Leonidasszal. Prixy most szándékosan idézi fel a hangját."
  },
  "sailor": {
    "role": "A Fény kikötő hajósfiúja",
    "bio": "Két év jutott nekik Prixyvel. Egy emléket a nő mindenkinél jobban féltett, aztán egy este mégis elmesélte Florának.",
    "name": "Leonidas Darington"
  },
  "royaleaglet": {
    "role": "Az agancsos fióka",
    "bio": "Prixy jól emlékszik a halványlila pihékre. Arra is, melyik mondat hangzott el, amikor utoljára látta a kismadarat."
  },
  "rohan": {
    "role": "Flora apja",
    "bio": "Rohan király katonái egész este parancsokra várnak az Égtoronyban. A lánya megpróbálja kideríteni, kiért indulnak el."
  }
};

const rod3Profiles={
  "rod": {
    "role": "A Háború Mestere",
    "bio": "A kivégzések árát kéri számon Utheren. Két napja marad, mielőtt Ashayba kell indulnia. A legnehezebb mondatot végül a lánya mondja ki helyette."
  },
  "julianna": {
    "name": "Johanna Thodor",
    "role": "Rod lánya",
    "bio": "Egy szobalány segítségével szerez vörös festéket a hajához. Az apjának megígéri a trónt, magának szabad életet akar Erdőségben."
  },
  "uther": {
    "role": "Limpia királya",
    "bio": "A fia haláláért az Ezüst Rendet okolja. Beringtonnak és Rodnak együtt kell megszerveznie Ashay védelmét."
  },
  "berington": {
    "role": "A hadsereg feje",
    "bio": "Ő záratta le a határokat, nyomkeresői Varmirt keresik. A kihallgatás után egy üres folyosón mágiával szegezi Rodot a falhoz."
  },
  "holden": {
    "role": "Rod fia",
    "bio": "A királyné kíséretében indult északra. Rod a trón előtt állva azon töpreng, vajon elérték-e már Frostát."
  },
  "rodwife": {
    "name": "Olga",
    "role": "Johanna és Holden anyja",
    "bio": "A szobalány az ő levendulás kenőcséből kap. Johanna nem hiszi el az apjának, hogy az anyja beteg. A láda képe a lányt kísérti."
  },
  "den": {
    "role": "Ashay ura",
    "bio": "Uther makacs embernek ismeri. Rodot és Beringtont küldi hozzá száz aranypáncélossal és ezer sorkatonával."
  },
  "seneca": {
    "role": "Uther apja",
    "bio": "Rod az ő oldalán vonult Aqraba ellen. Úgy emlékszik, Seneca azt is megbecsülte, ha a szemébe mondta, hogy téved."
  },
  "goldenguard": {
    "role": "A határ őrei",
    "bio": "Uther szerint nem tarthatják fel egyedül az Ezüst Rend sorkatonáit. Száz aranypáncélost küld Ashayba."
  },
  "silverfour": {
    "role": "A négy nefilin követ",
    "bio": "A Völgy főterén végezték ki őket. Rod a Mágus Tanács törvényeire hivatkozva tiltakozik."
  },
  "meredy": {
    "role": "A Lángoló Lovag",
    "bio": "Egykori fegyvere a trón fölött lebeg. Rod a követeinek tanítását állítja szembe Uther könyörtelenségével."
  },
  "thomas": {
    "role": "A halott trónörökös",
    "bio": "A tiszt az ő halálával igazolja a megtorlást. Rodot arra emlékezteti a herceg sorsa, hogy a mágia sem tesz sebezhetetlenné."
  },
  "leva": {
    "role": "A palota füle",
    "bio": "Rod attól tart, hogy a Lévának a palota minden falában füle van. Ezért inti csendre Johannát."
  },
  "ginerva": {
    "role": "Az északra küldött királyné",
    "bio": "Uther még reméli, hogy felesége hazatérése segíthet a szövetség megkötésében."
  },
  "amethystarmy": {
    "role": "Az Ezüst Rend sorkatonái",
    "bio": "Uther gyorsabbnak és erősebbnek tartja őket a határ őreinél. A támadásra még csak számítanak."
  }
};

const rod2Profiles={
 rod:{bio:'A Háború Mestere ugyanarról a tőrről hall először, mint a fia. Amikor a király kinevezi a sereg új vezérét, Rod az ezredes körmét figyeli.'},
 holden:{role:'Rod fia, az aranyhadsereg katonája',bio:'Egy éve tanul az apja mellett. A tanácsteremben még a kardmarkolat súlya is hiányzik a tenyeréből. Aztán Rod azt kéri tőle, hogy induljon északra.'},
 uther:{bio:'A négy követ vallomását sem várja meg. Mire a Háború Mestere tudomást szerez a döntéséről, a hadvezérek már tudják, kinek kell jelenteniük.'},
 ginerva:{bio:'Rod az ünnepségen látta mellette Perist. Uther arra készül, hogy a királynét Frostába küldje a szövetség megerősítésére.'},
 peris:{bio:'Apja, Rohan Fosterlick nevében egy tőrt mutat be a koronának. A sorasi mesterek vizsgálatára hivatkozik. Rod a kémek felől kérdezi.'},
 silverfour:{bio:'Uther közlése szerint a vallatók kezén vannak, és egyikük sem beszélt. Rod az ezredes kezét látva aggódni kezd értük.'},
 thomas:{bio:'Peris azt állítja, hogy az örökös vérét mutatták ki a pengén. Rod nem hisz neki.'},
 prixy:{bio:'Ladvig Thomas halálával vádolja. Peris később felidézi a Főházasszony ellen a forradalmi fesztiválon elkövetett merényletet.'},
 julianna:{name:'Johanna Thodor',bio:'Holdennel ellentétben elbúcsúzhatott az édesanyjuktól. Rod számít a lányára, de a fiának sem árulja el, milyen feladattal bízta meg.'},
 dolor:{bio:'Peris a főbíró leveleire hivatkozik. Rod szeretné hallani, mit mondana a főbíró, ha őt is idehívnák.'},
 rohan:{bio:'Peris az apja nevében hozza el a tőrt. Azt ígéri, hazatérve beszámol neki a király követeléseiről.'},
 eagleriders:{bio:'Peris szerint Soras sashadteste készen áll, hogy a korona parancsára harcba szálljon.'},
 champions:{bio:'Helas szerint csak maguk a Bajnokok voltak képesek végezni egymással.'},
 goldenguard:{bio:'Uther a határ lezárását rendeli el. A gárdát az Ezüst Rend és a birodalom közötti sávba vezényli.'},
 mages:{bio:'Uther nem hajlandó tovább várni a Mágus Tanács vizsgálatára.'},
 meredy:{bio:'Christen az együttélésről szóló tanítását idézi fel a tanács előtt.'}
};

const lilly4Profiles={
  lilly:{role:'A Büszkeségek Völgyének úrnője',bio:'Eredtől feltétlen engedelmességet követel. Amikor Olivia két perc különbségből levezeti, kinek járna a trón, Lilly már tudja, hogyan nyerheti meg a lányát a tervének.'},
  ered:{role:'A lovas kíséret kapitánya',bio:'Apja minden nemesi ház történetét a fejébe verte. A Völgy történetével még meglepi Lillyt, de az asszony következő kérdésére csak egyetlen választ adhat.'},
  julianna:{name:'Johanna Thodor',role:'Rod lánya',bio:'Édesanyjától tanulta a fonást. A virágos bársonyt viselő tűzmágus a Vörös Erdőről mesél. Lilly azt szeretné tudni, hogyan néz rá a király.'},
  rod:{bio:'A királyi irodából jön Johannával, aki a háború idejére lakosztályt kapott. Amikor Lilly Olgát említi, Rod átkarolja a lánya derekát.'},
  heralda:{bio:'Szakadt ruhában jön ki Olivia szobájából. Anyja utánaszól, de Heralda válasz nélkül megy tovább. Az olló odabent maradt.'},
  olivia:{role:'Lilly tizenöt éves lánya',bio:'A dajkától hallotta, hogy Liona két perccel korábban született. Ha a törvény más volna, Danzoo helyett az ikertestvére örökölne. Olivia azt is megérti, mit vár tőle az anyja.'},
  sebastian:{bio:'Lilly első férje esténként dalolt és történeteket írt. Az Oázis helyett a családját választotta. Napokba telt, mire a csatatéren megtalálták.'},
  colt:{bio:'Egyedül ő ismerte Sebastian titkát a családban. A halálhírre elsírta magát. A rangot, amelyet fivérétől örökölt, sosem kívánta.'},
  witness:{bio:'A völgyi katona vallott a királynak. Lilly úgy rendelkezik, hogy amikor a többiek hazaviszik Mangust, a katona maradjon a palotában. A labirintus csak az egyik elvetett ötlete.'},
  mangus:{bio:'Estére indul haza a kísérete a holttestével. Lilly szertartás nélküli temetést parancsol. Később Heralda tekintetében látja viszont a férjét.'},
  den:{bio:'Fia szerint acélból van. Lilly másként hallotta. Felidézi a Tűzisten oltárát és az adóval elmaradt falusiak égő házait.'},
  rodwife:{bio:'Lilly a betegségéről kérdezi a Thodorokat. Apa és lánya összenéznek. Lilly nem tudja meg, mit hallgatnak el.'},
  uther:{bio:'Lilly úgy tudja, a király a vörös haj láttán az apja által elpusztított népekre gondol. Attól tart, Johanna mégis a bizalmába férkőzhet.'},
  ginerva:{bio:'Azt suttogják a palotában, hogy a királyné hónapok óta egyedül virraszt. Lillynek erről Johanna új lakosztálya jut az eszébe.'},
  danzoo:{bio:'Olivia szótlan, bátortalan fiúnak látja. Lilly szerint a gyászoló hercegnek valakire lenne szüksége, akivel megoszthatja a trónöröklés terhét.'},
  liona:{bio:'Hilda szerint két perccel előbb született, mint Danzoo. Olivia igazságtalannak tartja, hogy ettől még a fiú örökli a koronát.'}
};


const prixy4Profiles={
 prixy:{role:"Az Ezüst Rend fogva tartott Főháza",bio:"Még a csizmáját is fegyvernek nézi, amíg rá nem jön, mit őriz a cellatársa. Estére egy gyerek ígéretén múlik, ihat-e végre egy korty vizet."},
 ahel:{role:"Prixy bátyja",bio:"Gyerekként a végtelen szigetek kalózairól kapott könyvet. Prixy álmában újra ott ül a születésnapi asztalnál."},
 florentos:{bio:"Ahel születésnapján ők adják át a kalózkönyvet. Prixy ma sem érti, hogyan kerülhették el a figyelmüket fiuk kegyetlenségének jelei."},
 grandma:{bio:"A vas mögött Prixy hiába próbál emlékbuborékot idézni. Nagyanyja arcát csak egy pillanatig látja, amikor lehunyja a szemét."},
 sailor:{bio:"Rövid szerelmük emlékébe kapaszkodna Prixy, de a kikötő fényeivel együtt a fiú arca is hamar elmosódik."},
 peris:{bio:"Az Égikertben ő mondta el Prixynek, hogy az agancsos óriás aranysasnak csak a király lehet a gazdája."},
 rohan:{bio:"Soras uralkodója Ahellel és Perisszel együtt hagyta magára Prixyt. A kislány, aki fáklyával a rácshoz lopózik, a saját apjáról mesél."},
 meredy:{bio:"A koromsötétben imbolygó távoli fényt Prixy egy pillanatra Szent Meredy hívásának véli."},
 antleredeagle:{bio:"A kupolán látott madár jut Prixy eszébe a zöld agancsokról. Csak találgatja, mi közük lehet a fogoly anyához."},
 skytowerguards:{bio:"A szokásos járőr helyett három vértes érkezik a felvigyázóval. A rácson kívül maradnak. Egyikük Trianhoz küldené a nőt."}
};
