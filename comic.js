'use strict';
(()=>{
const reader=$('#comic-reader'), view=$('#paper-view'), papers=$('#papers');
const prev=$('#comic-prev'), next=$('#comic-next'), zoom=$('#zoom'), spread=$('#spread');
const letteringToggle=$('#comic-lettering');
const wide=matchMedia('(min-width: 930px) and (min-aspect-ratio: 5/4)');
const issues=[
  {id:'prologus', title:'A főnix öröksége', dir:'comic/prologus', revision:'?v=3', fullCover:true, text:lettering, alt:pageAlt,
    lead:'A déli kapu is elesett. A hírnök nem tudja végigmondani, mi történt. Amikor a márványon megkoppan egy ezüstgyűrű, Julia királynő már tudja, mit kell tennie.'},
  {id:'thomas', title:'A hollók árnyéka', dir:'comic/thomas', revision:'?v=5', fullCover:true, text:thomasLettering, alt:thomasAlt,
    lead:'Ha Thomas hazatér az utolsó küldetéséről, apja jobbkeze lesz. Fél napja lovagolnak, amikor Lender halkan megjegyzi, hogy mintha körbe-körbe mennének.'},
  {id:'danzoo', title:'A korona ára', dir:'comic/danzoo', revision:'?v=7', fullCover:true, text:danzooLettering, alt:danzooAlt,
    previousPages:[0,1,2,5,6,7,10,17,21,23,28,30,33,35,38],
    lead:'Thomas halála után a tizenöt éves Danzoo lesz a trónörökös. A fiú attól fél, hogy mire apja királyt farag belőle, az ikernővére már rá sem ismer.'},
  {id:'prixy', title:'Három nap a lángokig', dir:'comic/prixy', revision:'?v=3', fullCover:true, text:prixyLettering, alt:prixyAlt,
    previousPages:[0,1,3,6,8,11,14,16,19,21,25,28,30,32,33],
    lead:'Prixy Florentót Thomas temetésére rendelik. Ha elmegy, az életét kockáztatja. Ha otthon marad, Ezüst Városét. Aztán a Mágus Tanács egyetlen nevet kér tőle.'},
  {id:'lilly', title:'Alku a Holdért', dir:'comic/lilly', revision:'?v=3', fullCover:true, text:lillyLettering, alt:lillyAlt,
    previousPages:[0,1,3,5,7,8,11,13,14,16,17],
    lead:'Uther király a kilencvenöt éves Mangusnak ajánlja fel a Birodalom Holdja címet. A herceg jót nevet. Felesége, Lilly már azt is tudja, mit kérjenek érte cserébe.'},
  {id:'ginerva', title:'Eskü a felhők felett', dir:'comic/ginerva', revision:'?v=4', fullCover:true, text:ginervaLettering, alt:ginervaAlt,
    previousPages:[0,1,3,6,8,10,13,15,18,20,23,26,30,31,34,36,38,42,44],
    lead:'Limpia legmagasabb bástyáján Ginerva megfogadja, hogy többé nem engedi el a gyerekei kezét. A király már eldöntötte, ki marad a palotában Thomas temetése után.'},
  {id:'prixy2', title:'A mosoly éle', dir:'comic/prixy2', revision:'?v=4', fullCover:true, text:prixy2Lettering, alt:prixy2Alt,
    previousPages:[0,1,4,8,10,13,14,16,19,20,22,24,27,29,31,33,35,36,38,40,43,45,47],
    lead:'Ezüst Város a szabadságát ünnepli. Prixy a bátyja karjába kapaszkodva mosolyog, amíg a tömegben meg nem villan egy ezüsttőr. Ahel akkor is mosolyog.'},
  {id:'rod', title:'Két tűz között', dir:'comic/rod', revision:'?v=6', fullCover:true, text:rodLettering, alt:rodAlt,
    previousPages:[0,1,3,4,7,9,11,13,15,16,18,19,21,23,24,26,28,30,32],
    lead:'Uther lángba borítaná Ezüst Várost. Rod Thodor három nevet mutat a térképen, hogy időt nyerjen. Mire visszaér az asztalhoz, a király már az ő családjáról kérdezősködik.'},
  {id:'lilly2', title:'Vér a selymen', dir:'comic/lilly2', revision:'?v=selyem56', fullCover:true, expandedPages:[0,1,2,3,4,5,6,7,8,9,10,11,13,15,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,33,34,36,38,39,40,42,43,44,46,48,50,52,53,56], text:lilly2Lettering, alt:lilly2Alt,
    previousPages:[0,1,2,4,5,6,7,8,11,13,16,17,19,21,23,25,27,29,31,32,34,36,38,39,40,41,43],
    lead:'Mimi csak azt szeretné tudni, felveheti-e a kék ruháját. Lilly megígéri, hogy amint odaérnek, átöltözhet. Csakhogy Mangus egy nappal a temetés előtt megállíttatja a hintót.'},
  {id:'danzoo2', title:'A márvány mosolya', dir:'comic/danzoo2', revision:'?v=hq20261226', fullCover:true, text:danzoo2Lettering, alt:danzoo2Alt,
    expandedPages:[0,1,3,4,5,6,7,8,9,10,11,12,14,15,16,17,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34],
    previousPages:[0,1,2,4,7,8,10,11,13,14,15,17,18,20,22,23,24,26,28,29,31],
    lead:'Thomas temetésén az udvar az új trónörököst figyeli. Danzoo megígéri Martinnak, hogy foghatja a kezét. Aztán a lépcső alján találkozik a tekintete az apjáéval.'},
  {id:'prixy3', title:'Égi kalitka', dir:'comic/prixy3', revision:'?v=prixy3-hq-fix1', fullCover:true, text:prixy3Lettering, alt:prixy3Alt,
    expandedPages:[0,1,2,3,5,7,8,9,10,11,13,14,16,17,18,19,20,21,22,23,24,26,28,29,30,32,33,35,36,37,38,39,40,41,42,44,46,47,48],
    previousPages:[0,1,2,3,4,6,7,8,9,10,11,12,13,14,15,17,18,19,21,22,24,25,26,27,28,29,30,31,33,35,36,37,38],
    lead:'Ahel szerint Soras királya megszerezte a tőrt, amellyel megölték Thomast. Prixynek egyetlen napja maradt, hogy tisztázza a népét. A bizonyítékért a sasok fészkébe kell repülnie.'},
  {id:'thoros', title:'Két tallér híján', dir:'comic/thoros', revision:'?v=5', fullCover:true, text:thorosLettering, alt:thorosAlt,
    lead:'Ered Dandarion a csillagokat ígéri Thorosnak, ha vele szökik a sivatagba. A második vendég a hallgatását követeli. Reggel Thoros megszámolja, mire futja a két úr után.'},
  {id:'ginerva2', title:'A gyász színe', dir:'comic/ginerva2', revision:'?v=ginerva2-55v1', expandedPages:[0,1,3,4,5,7,8,9,10,12,13,15,16,17,19,20,22,23,24,26,27,28,30,31,33,35,36,38,39,40,41,43,44,46,47,49,51,53,54], fullCover:true, text:ginerva2Lettering, alt:ginerva2Alt,
    previousPages:[0,1,2,3,5,7,9,10,11,12,13,14,16,17,19,21,23,25,27,28,29,30,31,33,35,36,38],
    lead:'Uther vörös bársonyt parancsol a gyászoló királynéra. A lakomán Ginerva egyetlen pillanatra viszontlátja a férfit, akibe beleszeretett. Aztán Rod Thodor bemutatja a lányát.'},
  {id:'lilly3', title:'Viasz és levendula', dir:'comic/lilly3', revision:'?v=lilly3-uj1', fullCover:true, previousPages:[0,1,2,3,5,7,9,11,13,15,17,18,21,24,26,28,31,32,35,38,41], text:lilly3Lettering, alt:lilly3Alt,
    lead:'Mangus szemét két sárga pitypang takarja. Lilly a kendőjébe temeti az arcát, és mélyen beszívja a levendula illatát. Alig végez a búcsúval, amikor megszólal mögötte a királyné.'},
  {id:'rod2', title:'A kardnak nincs hűsége', dir:'comic/rod2', revision:'?v=rod2-terem1', fullCover:true, previousPages:[0,1,2,4,5,7,9,10,12,13,14,15,16,17,18,19,20,22,24,25,26,27,29,31,32,33,34,35,37,38,39,41,42,43,45,46,48], text:rod2Lettering, alt:rod2Alt,
    lead:'Peris Kékszárny egy ezüsttőrt pörget az ujjai között. Azt állítja, hogy Thomas vére volt rajta. Rod a fiára néz. Az imént még csitítania kellett. Most a kezét szorítja a kőpadhoz, hogy senki se lássa, mennyire remeg.'},
  {id:'danzoo3', title:'Kilenc teríték', dir:'comic/danzoo3', fullCover:true, revision:'?v=torony62-kar36', previousPages:[0,1,2,5,6,8,9,10,11,13,14,15,17,19,21,22,24,25,26,28,30,32,34,36,38,40,41,42,43,45,47,49,51,53,55,57,60,61], text:danzoo3Lettering, alt:danzoo3Alt,
    lead:'Kilencen ülnek az asztalnál a palota legmagasabb tornyában. Danzoo még a levesénél tart, amikor az apja bejelenti, ki örökli a Völgyet. Aztán Lilly előáll a férje másik kívánságával.'},
  {id:'thoros2', title:'A főnix illata', dir:'comic/thoros2', revision:'?v=thoros2-kez30', fullCover:true, previousPages:[0,1,2,3,4,5,6,8,9,11,13,14,15,17,19,21,22,24,26,27,29,30,31], text:thoros2Lettering, alt:thoros2Alt,
    lead:'Thorosnak egyetlen estére elég Tűztölcsére maradt. Amikor meghajol az est ura előtt, Daran Gialsik már int is, hogy menjen. Aztán megérzi az illatot.'},
  {id:'ginerva3', title:'Az első hóig', dir:'comic/ginerva3', revision:'?v=ginerva3-hq1', fullCover:true, text:ginerva3Lettering, alt:ginerva3Alt,
    lead:'A hintó készen áll, de Ginerva még a kaput figyeli. Mit mondjon az ikreknek, ha most látja őket utoljára? A nyakában ott az üvegcse, amit huszonkét éve az édesanyja adott neki búcsúzóul.'},
  {id:'lilly4', title:'Egyetlen tollvonás', dir:'comic/lilly4', revision:'?v=lilly4-uj1', fullCover:true, previousPages:[0,1,2,3,4,6,7,8,9,10,11,12,13,15,17,18,19,21,23,25,27,28,29,30,32,33,34,35,36,38,40,41,42,43,45,46,47,48,49,51,53,54,56], text:lilly4Lettering, alt:lilly4Alt,
    lead:'Ered hűséget esküszik a Völgy új úrnőjének. A palota lépcsőjén Lilly szembetalálkozik Johanna Thodorral. Odafent pedig Olivia várja, ölében egy darabokra vágott ruhával.'},
  {id:'prixy4', title:'Minden egyes hajszálért', dir:'comic/prixy4-v2', revision:'?v=prixy4-haj45', fullCover:true, previousPages:[0,1,2,3,5,6,10,11,13,16,19,21,22,24,25,27,30,32,34,36,38,41,44], text:prixy4Lettering, alt:prixy4Alt,
    lead:'Prixy egész éjjel a másik sarokból hallatszó morgást figyeli. Ha az óriássas közelebb jön, hozzávágja a csizmáját. Hajnalban aztán egészen más hangra ébred.'},
  {id:'danzoo4', title:'Két körrel tartozol', dir:'comic/danzoo4', revision:'?v=danzoo4-uj50', fullCover:true, previousPages:[0,1,2,3,5,6,8,10,11,14,17,19,22,24,26,29,31,33,36,36,38,40,42,44,46,48], text:danzoo4Lettering, alt:danzoo4Alt,
    lead:'Danzoo végre beléphet a Kolosszusba. Azt várja, hogy megtanul parancsolni az égnek. Gunther Mund egyetlen villámot mutat neki, aztán futni küldi.'},
  {id:'rod3', title:'A korona festéke', dir:'comic/rod3', revision:'?v=rod3-uj71', fullCover:true, previousPages:[0,1,3,4,6,8,10,11,15,18,19,22,24,27,28,31,35,36,39,42,45,49,52,55,57,61,64,67], text:rod3Lettering, alt:rod3Alt,
    lead:'A kard hegye egyenesen Uther feje búbjára mutatott. Vajon sosem érezte a tarkóján a hidegét? Két napot kaptam a királytól, hogy felkészüljek az útra. Azt még nem tudtam, hogyan mondjam el Johannának.'},
  {id:'thoros3', title:'Csak három utca', dir:'comic/thoros3', revision:'?v=thoros3-uj35', fullCover:true, previousPages:[0,1,2,4,6,7,10,12,14,16,17,19,20,21,22,24,27,29,32], text:thoros3Lettering, alt:thoros3Alt,
    lead:'Gialsik házától három utcányira van az otthonom. Máskor csukott szemmel is hazatalálnék. Ma éjjel az Aranygárda minden ajtón bekopog.'},
  {id:'lorena', title:'Hamu a bársonyon', dir:'comic/lorena', revision:'?v=7', fullCover:true, text:lorenaLettering, alt:lorenaAlt,
    lead:'Ötvenöt éve mindennap elmondom a nővéremnek, mi történt odakint. Ma két repedést találtam a Tűzszíven. Bárcsak most az egyszer válaszolna.'},
  {id:'ginerva4', title:'A vas nem melegít', dir:'comic/ginerva4', revision:'?v=ginerva4-hq1-p36-p63', fullCover:true, previousPages:[0,1,3,5,6,8,10,11,13,15,16,18,20,21,24,25,27,29,31,34,37,38,41,43,46,47,48,50,51,53,55,57,59,62], text:ginerva4Lettering, alt:ginerva4Alt,
    lead:'Huszonkét éve, a koronázásom napján megfogadtam, hogy többé Frosta felé sem nézek. Most a fiamat szorítom magamhoz, és a hóban szüleim várát keresem.'},
  {id:'rod4', title:'Kéretlen vendégek', dir:'comic/rod4', revision:'?v=ash26-1', fullCover:true, previousPages:[0,1,3,5,7,8,10,12,13,15,16,18,19,21,24,25,27,29,30,32,34,35], text:rod4Lettering, alt:rod4Alt,
    lead:'Száz gárdistát hoztunk Ashay védelmére. Az út szélén egy öregember rozsdás kaszát szorongatott. A falon íjászok vártak. Mind felénk néztek.'},
  {id:'thoros4', title:'Egyetlen névért', dir:'comic/thoros4', revision:'?v=thoros4-uj47', fullCover:true, previousPages:[0,1,3,4,5,7,8,9,10,11,12,15,17,18,19,21,23,24,26,28,30,32,34,36,38,40,43,45], text:thoros4Lettering, alt:thoros4Alt,
    lead:'A táskámban elfér egy hajó ára. Reggelre úton lehetnék Shinrába. Ehelyett lopott mellvértben masírozok ezer katona között, hátha valamelyik sisak alatt meglátom Holdent.'},
  {id:'ginerva5', title:'Huszonkét tél', dir:'comic/ginerva5', revision:'?v=ginerva5-fagyalja-v3', fullCover:true, previousPages:[0,1,4,6,8,11,13,17,19,21,22,23,25,28,31,33,35,37,38,40,43,45,47,49,50,52,55,59,61,62,64,65,68,70], text:ginerva5Lettering, alt:ginerva5Alt,
    lead:'A húgom nevetését ezer közül is felismertem volna. Aztán megkérdeztem tőle, hol van apa. Rhineris elfordult, és a trónterem felé indult.'},
  {id:'marco', title:'A hegy éhsége', dir:'comic/marco', revision:'?v=ehseg60ugras2', fullCover:true, expandedPages:[0,1,3,5,7,9,10,11,12,14,15,16,18,19,20,22,23,24,25,27,28,29,31,33,35,36,38,40,41,43,44,45,46,47,49,51,53,54,55,57,58,59], text:marcoLettering, alt:marcoAlt,
    previousPages:[0,1,3,4,5,7,9,11,12,13,14,15,17,18,19,21,23,24,25,26,27,28,29,31,33,35,37,38,40,41],
    lead:'Azt mondtam Sierrának, hogy inkább megyek a mauronikok közé, mint még egyszer Jaffarral. Most indulok a mauronikok közé. Jaffarral.'},
  {id:'lorena2', title:'Lakoma a parázson', dir:'comic/lorena2', revision:'?v=2', fullCover:true, text:lorena2Lettering, alt:lorena2Alt,
    lead:'Odafent egyetlen gombát osztanak négyfelé. A Vasháromszögben már az ajtó előtt érzem a sült hús és a fűszeres bor illatát. Ma ezektől az emberektől kell sereget kérnem.'},
  {id:'prixy5', title:'Egy toll súlya', dir:'comic/prixy5', revision:'?v=prixy5-toll49', fullCover:true, previousPages:[0,1,2,3,4,6,7,9,11,13,14,15,17,18,20,22,24,26,28,29,32,33,35,38,41,43,47], text:prixy5Lettering, alt:prixy5Alt,
    lead:'Flora ma is hozott kenyeret. Már majdnem elértem a héját, amikor visszarántotta a tálcát. Azt mondja, ma a szerelemről meséljek.'},
  {id:'rod5', title:'A pajzson kívül', dir:'comic/rod5', revision:'?v=rod5-uj1', fullCover:true, previousPages:[0,1,2,3,4,5,6,7,8,10,11,12,14,15,16,17,18,19,20,21,22,23,25,26,27,28,29,30,32,33,34,35,36,38,39,41,43,45], text:rod5Lettering, alt:rod5Alt,
    lead:'Ezer emberből egyet figyeltem. Elejtette a lándzsáját. Vártam, hogy lehajoljon érte. Amikor kigyúlt fölöttünk az aranykupola, először azt néztem meg, meddig ér.'},
  {id:'thoros5', title:'A csend túloldalán', dir:'comic/thoros5', revision:'?v=thoros5-uj48', fullCover:true, previousPages:[0,1,2,4,6,7,8,9,10,12,14,15,17,19,21,22,23,26,28,29,31,32,34,36,38,39,42,43,45,48], text:thoros5Lettering, alt:thoros5Alt,
    lead:'Amíg odakint csatáztak, a saját fogam kocogását is hallottam. Amikor aztán elcsendesedett a vár, odakúsztam az ajtóhoz. Bárcsak ne néztem volna ki azon a résen.'},
  {id:'ginerva6', title:'A hóba írt eskü', dir:'comic/ginerva6', revision:'?v=ginerva6-hq1', fullCover:true, previousPages:[0,1,2,5,6,7,9,10,12,14,16,17,20,21,22,24,25,27,28,29,31,33,34,36,39,42,44,48,50,54], text:ginerva6Lettering, alt:ginerva6Alt,
    lead:'A fiam az ujjam köré kulcsolta a kezét. Megígértem neki, hogy mindentől megóvom. Akkor még nem tudtam, hányan táboroznak a Jégfolyónál.'},
  {id:'marco2', title:'Két penge a hamuban', dir:'comic/marco2', revision:'?v=hamuban46v1', fullCover:true, previousPages:[0,1,3,4,6,7,9,10,12,14,15,17,19,20,21,23,24,26,27,29,30,31,33,34,36,37,38,40,42,44], text:marco2Lettering, alt:marco2Alt,
    lead:'Vakond félrebillentette a fejét. Hárman álltunk mozdulatlanul az oszlopok között. Valami mégis lépett egyet.'},
  {id:'lorena3', title:'A hegy szívverése', dir:'comic/lorena3', revision:'?v=5', fullCover:true, text:lorena3Lettering, alt:lorena3Alt,
    lead:'Hetven pajzs maradt köztünk. A túloldalon egy asszony a két fiát szorítja. Ha most a pajzsok mögé bújok, többé senki sem hisz nekem.'},
  {id:'ginerva7', title:'A fagy csókja', dir:'comic/ginerva7', revision:'?v=ginerva7-ikrek3', fullCover:true, previousPages:[0,1,2,5,7,9,11,13,15,17,18,20,22,24,26,29,32,33,36,38,40,42,45,49,51,53,57,59,61,63,65,67,69,71,73,76], text:ginerva7Lettering, alt:ginerva7Alt,
    lead:'Nálunk a csatába induló férfiaknak kezet csókolnak az asszonyok. Azt mondják, a csók hazahozza őket. Három napja Dregonnak is kezet csókoltam.'},
  {id:'prixy6', title:'A hetedik kő', dir:'comic/prixy6', revision:'?v=hetedik67v1', fullCover:true, previousPages:[0,1,2,4,6,8,10,11,13,14,16,17,19,22,23,25,26,28,30,32,33,35,37,39,41,43,45,47,49,52,53,55,58,60,62,64], text:prixy6Lettering, alt:prixy6Alt,
    lead:'Ezerkétszáz csepp egy őrjárat. Ma reggel ezerötszázig számoltam. Aztán meghallottam a csizmákat. A mieink sosem sietnek így.'},
  {id:'rod6', title:'A király kegyelme', dir:'comic/rod6', revision:'?v=kegyelem64-hollo', fullCover:true, previousPages:[0,1,6,9,11,14,17,19,21,24,27,30,34,36,39,40,43,44,47,49,51,55,58,60,63], text:rod6Lettering, alt:rod6Alt,
    lead:'Rod az első este széket húzott az ágya mellé, hogy Juliannának legyen hová ülnie. Három napja üresen állt. Aznap reggel végre kopogtak.'},
  {id:'danzoo5', title:'A verem', dir:'comic/danzoo5', revision:'?v=verem-68a-szem43', previousPages:[0,1,3,7,9,11,14,18,20,23,25,27,29,33,35,36,38,40,41,43,46,47,49,51,52,53,55,57,60,62,63,64,65,67,68], fullCover:true, text:danzoo5Lettering, alt:danzoo5Alt,
    lead:'A harmadik lépésnél már a sarkam mögött se maradt kő. Gunther azt mondta, nézzek rá. A zakója vállán, az aranyhímzés mellett volt egy porszem.'},
  {id:'lilly5', title:'Három gyertya', dir:'comic/lilly5', revision:'?v=lilly5-11-kez', fullCover:true, text:lilly5Lettering, alt:lilly5Alt,
    lead:'Az Anya már kérés nélkül is kikészíti nekem a három gyertyát. Ma reggel azt kérdezte, miért nem hozom magammal a lányaimat. Délután Heralda is kérdezett valamit. Mikor mehetünk haza?'},
  {id:'thoros6', title:'Ugyanaz az ég', dir:'comic/thoros6', revision:'?v=eg68b-kapu32-pad57-lilly65', previousPages:[0,1,4,8,9,13,15,17,19,23,26,28,29,30,32,35,36,40,42,44,45,46,47,49,50,52,54,56,58,60,61,62,64,66,67], fullCover:true, text:thoros6Lettering, alt:thoros6Alt,
    lead:'Gyerekkoromban mindig kivártam, amíg az utolsó Harparia is eltűnik a felhőben. Most az egyik három lépésre állt tőlem. Azt néztem, hányszor perdül még a kulacs, mielőtt elfogy alóla a kő.'},
  {id:'prixy7', title:'A saját szememmel', dir:'comic/prixy7', revision:'?v=2', fullCover:true, text:prixy7Lettering, alt:prixy7Alt,
    lead:'A lámpás fénye ezúttal megállt a rács előtt. Peris leült mellé a kőre. Azt hittem, azt fogja kérdezni, hogyan halt meg a húga. Azt kérdezte, miért járt le hozzám.'},
  {id:'danzoo6', title:'Csak te', dir:'comic/danzoo6', inserts:[{at:8, files:['glimpse','recognize']},{at:12, files:['search']}], revision:'?v=5', fullCover:true, text:danzoo6Lettering, alt:danzoo6Alt,
    lead:'Azt hittem, előbb hallom meg Liona lépteit, mint az őrök. Most már csak egy hely van, ahol még nem kerestem. Oda gyerekkorunk óta tilos fölmennünk.'},
  {id:'lilly6', title:'A zárt ajtó', dir:'comic/lilly6', revision:'?v=4', fullCover:true, text:lilly6Lettering, alt:lilly6Alt,
    lead:'Olivia utoljára akkor szorított így, amikor még félt a vihartól. Ma éjjel egyetlen felhőt sem láttam az ablakom előtt. A lányom mégis úgy reszketett, hogy alig értettem, mit mond.'},
  {id:'thoros7', title:'Téged vártalak', dir:'comic/thoros7', revision:'?v=4', fullCover:true, text:thoros7Lettering, alt:thoros7Alt,
    lead:'Joben csak egy pillanatra nézett a szemembe. Aztán szó nélkül megmérte a vállamat. Mire elkészült a ruhám, Lilly úrnő már kétszer megkérdezte, ki az a sárga szemű katona.'},
  {id:'prixy8', title:'A rács túlsó oldalán', dir:'comic/prixy8', inserts:[{at:22, files:['promise']},{at:29, files:['recognition']}], revision:'?v=5', fullCover:true, text:prixy8Lettering, alt:prixy8Alt,
    lead:'Először a levest hozták. Aztán egy ágyat, tiszta ruhát, még a sasnak is külön tálat. Napok óta azon töröm a fejem, ki akarja ennyire, hogy erőre kapjak.'},
  {id:'danzoo7', title:'Messzebb innen', dir:'comic/danzoo7', revision:'?v=2', fullCover:true, text:danzoo7Lettering, alt:danzoo7Alt,
    lead:'Legutóbb apa zárt be ide a farkassal. Most én fordítottam el a kulcsot. Mire a fenti résen besüt a nap, ki kell találnom, hová mehetnénk Lionával.'},
  {id:'ahel', title:'A hollók zászlaja', dir:'comic/ahel', revision:'?v=3', fullCover:true, text:ahelLettering, alt:ahelAlt,
    lead:'Amikor megláttam a porfelhőt, riadót fújattam. Három lovasért. Aztán kibomlott a zászlójuk, és már azt kívántam, bárcsak egy egész sereg jött volna helyettük.'},
  {id:'lilly7', title:'A vég kezdete', dir:'comic/lilly7', revision:'?v=2', fullCover:true, text:lilly7Lettering, alt:lilly7Alt,
    lead:'Azt hittem, ezen az ülésen egyedül én tudok olyasmit, amit a király szívesen elhallgatna. Aztán megcsörrent a lánc, és Johanna egyenesen rám nézett.'},
  {id:'zakura', title:'A rend ára', dir:'comic/zakura', inserts:[{at:4,files:['rebuild','opening']}], revision:'?v=6', fullCover:true, text:zakuraLettering, alt:zakuraAlt,
    lead:'Nyolc éve dobáltak meg minket kövekkel. Ma este elég volt levennem a maszkomat, és mindenki félreállt az utamból.'},
  {id:'thoros8', title:'Őrségváltás', dir:'comic/thoros8', revision:'?v=4', fullCover:true, text:thoros8Lettering, alt:thoros8Alt,
    lead:'Egész gyermekkoromban az angyalokat vártam. Most pedig odalent valaki engem várt.'},
  {id:'ahel2', title:'Pirkadatig', dir:'comic/ahel2', revision:'?v=6', fullCover:true, text:ahel2Lettering, alt:ahel2Alt,
    lead:'Remélem, szeretsz beszélgetni, Boldazar.'},
  {id:'prixy9', title:'Rege kapuja', dir:'comic/prixy9', revision:'?v=26', expandedPages:Array.from({length:186},(_,n)=>n>=118?n+1:n), fullCover:true, text:prixy9Lettering, alt:prixy9Alt,
    lead:'Akkor állj mellém, amikor meglát.'}
];
let cursor=0, saved=0, big=false, pair=wide.matches, returnFocus;
let issue,storageKey,lastPage,nums;
const pageName=n=>n?n+'. oldal':'Borító';
const coverPath=book=>`${book.dir}/cover.webp${book.revision||''}`;
function insertedPageFile(n){
  // A beszúrásokat időrendben tároljuk, a fájlnevet visszafelé számoljuk ki.
  for(let i=(issue.inserts?.length??0)-1;i>=0;i--){
    const {at,files}=issue.inserts[i];
    if(n<at)continue;
    if(n-at<files.length)return files[n-at];
    n-=files.length;
  }
  return n;
}
function imagePath(n){
  if(n===0&&issue.fullCover)return coverPath(issue);
  const file=insertedPageFile(n);
  return `${issue.dir}/${file}.webp${issue.revision||''}`;
}
all('.issues a').forEach((a,i)=>{
  const book=issues[i];
  a.setAttribute('aria-label',`${issueLabel(i)} – ${book.title}, ${book.text.length-1} oldal`);
  a.innerHTML=`<span class="book">
      <span class="book-cover"><img src="${coverPath(book)}" alt="${book.title}" draggable="false"></span>
      <span class="spine"></span><span class="pages"></span><span class="foot"></span>
    </span>
    <span class="book-label"><b>${pad(i+1)}</b><strong>${issueLabel(i)}</strong>${icon('right')}</span>`;
  a.addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse'||reduced.matches)return;
    const rect=a.getBoundingClientRect();
    const x=(e.clientX-rect.left)/rect.width,y=(e.clientY-rect.top)/rect.height;
    a.style.setProperty('--tilt',((x-.5)*16)+'deg');
    a.style.setProperty('--pitch',((.5-y)*10)+'deg');
    a.style.setProperty('--shine',x*115+'%');
  });
});
const shelf=$('.shelf'), track=$('#issues');
const books=all('.issues a');
const steps=issues.map((book,i)=>{
  const step=document.createElement('button');
  step.type='button';
  step.title=pad(i+1)+' · '+book.title;
  step.setAttribute('aria-label',step.title);
  step.addEventListener('click',()=>centerBook(i));
  $('.shelf-steps').append(step);
  return step;
});
const wrap=n=>(n+books.length)%books.length;
let centered=books.length-1;
function centerBook(n){
  centered=wrap(n);
  books.forEach((book,i)=>{
    // A legrövidebb úton kerüljön a kiválasztott füzet mellé.
    let offset=wrap(i-centered);
    if(offset>books.length/2)offset-=books.length;
    const old=Number(book.dataset.offset);
    book.classList.toggle('wrap',Math.abs(old-offset)>books.length/2);
    book.dataset.offset=offset;
    book.hidden=Math.abs(offset)>2;
    book.tabIndex=offset===0?0:-1;
    steps[i].setAttribute('aria-pressed',String(offset===0));
  });
  $('.shelf-status').textContent=steps[centered].title;
  if(track.contains(document.activeElement))books[centered].focus({preventScroll:true});
}
centerBook(centered);
$('#shelf-prev').onclick=()=>centerBook(centered-1);
$('#shelf-next').onclick=()=>centerBook(centered+1);
let gesture,dragged=false;
track.addEventListener('dragstart',e=>e.preventDefault());
track.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0)return;
  dragged=false;
  gesture={id:e.pointerId,x:e.clientX,y:e.clientY};
});
track.addEventListener('pointermove',e=>{
  if(gesture?.id!==e.pointerId)return;
  const dx=e.clientX-gesture.x;
  if(Math.abs(dx)>12&&Math.abs(dx)>Math.abs(e.clientY-gesture.y)){
    dragged=true;
    track.setPointerCapture(e.pointerId);
  }
});
track.addEventListener('pointerup',e=>{
  if(gesture?.id!==e.pointerId)return;
  const dx=e.clientX-gesture.x;
  if(Math.abs(dx)>36&&Math.abs(dx)>Math.abs(e.clientY-gesture.y)){
    dragged=true;
    centerBook(centered+(dx<0?1:-1));
  }
  gesture=null;
});
track.addEventListener('pointercancel',()=>{gesture=null});
track.addEventListener('click',e=>{if(dragged&&e.detail)e.preventDefault()});
const escapeComicAttribute=value=>value.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
function paper(n){
  if(issue===historyComic)return historyComic.paper(n);
  const coverTitle=issue.fullCover?'':`<span class="masthead"><span>Madarász Roland</span><strong>Forthura</strong><span>Az Ezüst Tőr</span></span><span class="cover-title"><img src="${issue.dir}/title.webp${issue.revision||''}" alt="${issue.title}"></span>`;
  const isOther=otherChapters.includes(issue);
  const words=issue.text[n].map(([type,x,y,w,text,angle=0])=>
    `<span class="letter ${type}" style="left:${x}%;${isOther&&y<0?'bottom':'top'}:${isOther?Math.abs(y):y}%;width:${w}%${angle?';transform:rotate('+angle+'deg)':''}">${text}</span>`).join('');
  const memory=issue.memoryInsets?.[n];
  const inset=memory?`<span aria-hidden="true" class="memory-inset" style="background-image:url(${memory.src});background-size:${memory.crop};background-position:${memory.position}"></span>`:'';
  const pageTag=isOther&&issue.pageTitles&&n?` data-book="menedek" aria-label="${pageName(n)} · ${escapeComicAttribute(issue.pageTitles[n])}"`:'';
  return `<span class="paper" data-sheet="${n}"${pageTag}><img draggable="false" alt="${pageName(n)} – ${issue.alt[n]}" src="${imagePath(n)}">${n?inset+words:coverTitle}</span>`;
}
const thumb=n=>`<button data-sheet-link="${n}" title="${pageName(n)}" aria-label="${pageName(n)}"><img src="${issue.dir}/thumb-${insertedPageFile(n)}.webp${issue.revision||'?v=2'}" alt=""><span>${n||'Borító'}</span></button>`;
const otherBase='#mas-tortenetek/az-utolso-menedek';
const otherChapters=[
  menedekComic,menedek2Comic,menedek3Comic,menedek4Comic,menedek5Comic,
  menedek6Comic,menedek7Comic,menedek8Comic,menedek9Comic,menedek10Comic,
  menedek11Comic,menedek12Comic,menedek13Comic,menedek14Comic,menedek15Comic,menedek16Comic,
  menedek17Comic,
  menedek18Comic,
  menedek19Comic,
  menedek20Comic,
  menedek21Comic,
  menedek22Comic,
  menedek23Comic,
  menedek24Comic,
  menedek25Comic,
  menedek26Comic,
  menedek27Comic,
  menedek28Comic,
  menedek29Comic
];
const otherHash=book=>otherBase+'/'+(otherChapters.indexOf(book)+1);
const otherKey=book=>'forthura.comic.'+book.id;
let resumeOther=null,returnChapter=null;
const chapterShelf=$('#chapter-shelf');
chapterShelf.innerHTML=otherChapters.map((book,i)=>{
  const part=book.part||'I. rész';
  return `<div class="chapter-card">
  <a class="other-book" href="${otherHash(book)}" aria-label="${part} · ${i+1}. fejezet – ${book.title} olvasása">
    <span class="book">
      <span class="book-cover"><img loading="lazy" src="${coverPath(book)}" alt=""></span>
      <span class="spine"></span><span class="pages"></span><span class="foot"></span>
    </span>
    <span class="story-caption"><b>${part}</b><strong>${i+1}. fejezet</strong>${icon('right')}</span>
  </a>
  <button type="button" class="chapter-resume" hidden></button>
</div>`;
}).join('');
const chapterCards=Array.from(chapterShelf.children);
const chapterPrev=$('#chapter-prev'),chapterNext=$('#chapter-next');
const chapterDots=otherChapters.map((book,i)=>{
  const button=document.createElement('button');
  button.type='button';
  button.title=`${i+1}. fejezet · ${book.title}`;
  button.setAttribute('aria-label',button.title);
  button.onclick=()=>selectChapter(i);
  $('.chapter-dots').append(button);
  return button;
});
let centeredChapter=-1;
const chapterIndex=index=>Math.max(0,Math.min(chapterCards.length-1,index));
function selectChapter(index,behavior=reduced.matches?'instant':'smooth'){
  const card=chapterCards[chapterIndex(index)];
  chapterShelf.scrollTo({left:card.offsetLeft-chapterCards[0].offsetLeft,behavior});
}
function updateChapterControls(){
  const step=chapterCards[1].offsetLeft-chapterCards[0].offsetLeft;
  if(!step)return;
  const index=chapterIndex(Math.round(chapterShelf.scrollLeft/step));
  if(index===centeredChapter)return;
  chapterCards.forEach((card,i)=>card.dataset.position=i===index?'center':i<index?'before':'after');
  centeredChapter=index;
  chapterPrev.disabled=index===0;
  chapterNext.disabled=index===chapterCards.length-1;
  chapterDots.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
}
chapterPrev.onclick=()=>selectChapter(centeredChapter-1);
chapterNext.onclick=()=>selectChapter(centeredChapter+1);
chapterShelf.addEventListener('scroll',updateChapterControls,{passive:true});
new ResizeObserver(updateChapterControls).observe(chapterShelf);
chapterShelf.addEventListener('keydown',event=>{
  if(event.altKey||event.ctrlKey||event.metaKey)return;
  const focused=chapterCards.indexOf(event.target.closest('.chapter-card'));
  const current=focused<0?centeredChapter:focused;
  const index={ArrowLeft:current-1,ArrowRight:current+1,Home:0,End:chapterCards.length-1}[event.key];
  if(typeof index!=='number')return;
  event.preventDefault();
  chapterCards[chapterIndex(index)].querySelector('a').focus({preventScroll:true});
  selectChapter(index);
});
chapterCards.forEach((card,i)=>{
  const book=otherChapters[i];
  card.querySelector('button').onclick=()=>{
    resumeOther=book;
    location.hash=otherHash(book);
  };
});
function otherStories(){
  if($('#other-stories').hidden)return;
  const chapter=otherChapters.find(book=>location.hash===otherHash(book));
  const chapters=location.hash===otherBase||!!chapter;
  $('.story-library').hidden=chapters;
  $('.story-chapters').hidden=!chapters;
  if(!chapters)return;
  if(!chapter&&returnChapter){
    const index=otherChapters.indexOf(returnChapter);
    selectChapter(index,'instant');
    chapterCards[index].querySelector('a').focus({preventScroll:true});
    returnChapter=null;
  }
  updateChapterControls();
  otherChapters.forEach((book,i)=>{
    const button=chapterCards[i].querySelector('button');
    let marker=0;
    try{marker=Number(localStorage.getItem(otherKey(book)))}catch{}
    button.hidden=!(Number.isInteger(marker)&&marker>1&&marker<book.text.length-1);
    button.textContent='Folytatás · '+marker+'. oldal';
    button.setAttribute('aria-label',book.title+' · '+button.textContent);
    if(book===chapter){
      storageKey=otherKey(book);
      lastPage=book.text.length-1;
      saved=button.hidden?0:marker;
    }
  });
  return chapter;
}
function loadIssue(){
  const index=all('.issues a').findIndex(a=>a.hash===location.hash);
  const historyMode=!$('#historia').hidden;
  const otherMode=otherStories();
  $('#reader-comments').hidden=historyMode||!!otherMode;
  $('#comic-back').setAttribute('aria-label',historyMode?'Vissza a főmenübe':'Vissza a képregényekhez');
  $('.shelf').hidden=index>=0;
  $('.hero').hidden=index<0;
  if(index<0){
    if(issue&&location.hash==='#kepregeny')$('.issues a[aria-current]')?.focus({preventScroll:true});
    issue=null;
    $('#comics').dataset.issue='shelf';
    if(otherMode){
      issue=otherMode;
      reader.dataset.issue=issue.id;
      reader.setAttribute('aria-label','Az Utolsó Menedék: Tisztítás – képregényolvasó');
      $('#comic-back').setAttribute('aria-label','Vissza a fejezetekhez');
      $('.comic-bar h2').textContent=issue.title;
      letteringToggle.hidden=false;
      if(reader.classList.contains('lettering-hidden'))letteringToggle.click();
      nums=issue.text.map((_,n)=>n);
      setSteps();
      open(resumeOther===issue && saved ? saved : issue===menedekComic ? 1 : 0);
      resumeOther=null;
    }else if(historyMode){
      issue=historyComic;
      lastPage=issue.length;
      storageKey='forthura.comic.tortenelem';
      reader.dataset.issue=issue.id;
      reader.setAttribute('aria-label',issue.title+' – képregényolvasó');
      $('.comic-bar h2').textContent='Forthura világa';
      letteringToggle.hidden=false;
      if(reader.classList.contains('lettering-hidden'))letteringToggle.click();
      nums=Array.from({length:lastPage+1},(_,n)=>n);
      setSteps();
      open(issue.start());
    }
    return;
  }
  centerBook(index);
  issue=issues[index];
  lastPage=issue.text.length-1;
  nums=issue.text.map((_,n)=>n);
  storageKey='forthura.comic.'+issue.id+(['prixy4','rod5'].includes(issue.id)?'.v2':'');
  saved=0;
  try{
    // A régi oldal első jelenetéhez tartozó lapra visszük a könyvjelzőt.
    // Csak az újrarajzolt Thoros I.-ben elmentett könyvjelzőket váltjuk vissza.
    if(issue.id==='thoros' && localStorage.getItem(storageKey+'.kezdetek') && !localStorage.getItem(storageKey+'.eredeti16')){
      const pages=[0,1,2,3,3,4,5,5,6,7,8,8,9,10,11,11,12,12,13,14,15,15,16,16];
      const savedPage=pages[Number(localStorage.getItem(storageKey))];
      if(savedPage)localStorage.setItem(storageKey,savedPage);
      localStorage.setItem(storageKey+'.eredeti16','1');
    }
    if(issue.id==='danzoo3' && !localStorage.getItem(storageKey+'.olivia')){
      const old=Number(localStorage.getItem(storageKey));
      if(old>=19 && old<=36)localStorage.setItem(storageKey,old+1);
      localStorage.setItem(storageKey+'.olivia','1');
    }
    const pageMap=issue.previousPages;
    if(pageMap && lastPage>=pageMap.at(-1) && !localStorage.getItem(storageKey+'.kezdetek')){
      const old=Number(localStorage.getItem(storageKey));
      if(old>0 && pageMap[old])localStorage.setItem(storageKey,pageMap[old]);
      localStorage.setItem(storageKey+'.kezdetek','1');
    }
    if(issue.expandedPages && lastPage>=issue.expandedPages.at(-1) && !localStorage.getItem(storageKey+'.bovites2')){
      const old=Number(localStorage.getItem(storageKey));
      if(old>0 && issue.expandedPages[old])localStorage.setItem(storageKey,issue.expandedPages[old]);
      localStorage.setItem(storageKey+'.bovites2','1');
    }
    if(issue.id==='prixy9' && lastPage>=194 && !localStorage.getItem(storageKey+'.magenta')){
      const old=Number(localStorage.getItem(storageKey));
      if(old>=161 && old<=186) localStorage.setItem(storageKey,old<=167?161:old+8);
      localStorage.setItem(storageKey+'.magenta','1');
    }
    if(issue.id==='prixy9' && lastPage>=200 && !localStorage.getItem(storageKey+'.rege200')){
      const old=Number(localStorage.getItem(storageKey));
      if(old>=191 && old<=194) localStorage.setItem(storageKey,old+6);
      localStorage.setItem(storageKey+'.rege200','1');
    }
    if(issue.id==='prologus'&&!localStorage.getItem(storageKey+'.orokseg')){
      const old=Number(localStorage.getItem(storageKey));
      const pages=[0,1,3,5,8,13,15,19,23];
      if(old>0&&pages[old])localStorage.setItem(storageKey,pages[old]);
      localStorage.setItem(storageKey+'.orokseg','1');
    }
    if(issue.id==='lorena3'&&!localStorage.getItem(storageKey+'.tuzsziv')){
      const old=Number(localStorage.getItem(storageKey));
      const pages=[0,1,3,6,7,9,11,13,15,17,19,21,23,25,28,30,33,35,37,39,41,43,44,47,49,52,55,59,61,64,68,71,76,80,82,84];
      if(old>0&&pages[old])localStorage.setItem(storageKey,pages[old]);
      localStorage.setItem(storageKey+'.tuzsziv','1');
    }
    if(issue.id==='lorena2'&&!localStorage.getItem(storageKey+'.lakoma')){
      const old=Number(localStorage.getItem(storageKey));
      const pages=[0,1,2,4,5,6,8,9,11,13,14,15,17,18,20,23,26,28,29,32,33,35,38,39,41,43,44,48,51];
      if(old>0&&pages[old])localStorage.setItem(storageKey,pages[old]);
      localStorage.setItem(storageKey+'.lakoma','1');
    }
    if(issue.id==='lorena'&&!localStorage.getItem(storageKey+'.karthy')){
      const old=Number(localStorage.getItem(storageKey));
      const pages=[0,1,3,5,7,9,11,13,14,16,17,19,21,23,24,26,28,30,32,34,36,37,40];
      if(old>0&&pages[old])localStorage.setItem(storageKey,pages[old]);
      localStorage.setItem(storageKey+'.karthy','1');
    }
    if(issue.id==='ahel'&&!localStorage.getItem(storageKey+'.vermer')){
      const old=Number(localStorage.getItem(storageKey));
      if(old>=2&&old<=25)localStorage.setItem(storageKey,old+(old>=9?6:5));
      localStorage.setItem(storageKey+'.vermer','1');
    }
    if(index===1&&!localStorage.getItem(storageKey+'.bridge')){
      const old=Number(localStorage.getItem(storageKey));
      if(old>=5)localStorage.setItem(storageKey,old+1);
      localStorage.setItem(storageKey+'.bridge','1');
    }
    for(const {at,files} of issue.inserts??[]){
      const marker=storageKey+'.'+files[0];
      if(!localStorage.getItem(marker)){
        const old=Number(localStorage.getItem(storageKey));
        if(old>=at)localStorage.setItem(storageKey,old+files.length);
        localStorage.setItem(marker,'1');
      }
    }
    if(issue.id==='thomas'&&!localStorage.getItem(storageKey+'.hollok')){
      const old=Number(localStorage.getItem(storageKey));
      const pages=[0,1,7,11,17,21,23,28,30,35,39,43,45,47];
      if(old>0&&pages[old])localStorage.setItem(storageKey,pages[old]);
      localStorage.setItem(storageKey+'.hollok','1');
    }
    saved=Number(localStorage.getItem(storageKey));
  }catch{}
  for(const el of [$('#comics'),reader])el.dataset.issue=issue.id;
  letteringToggle.hidden=!['thoros6','danzoo5','rod6','prixy6','prixy5','prixy4','lilly3','danzoo3','lilly4','thoros5','rod2','rod4','danzoo4','rod3','thoros4','rod5','rod','thoros','thoros2','thoros3','marco','marco2','prologus','thomas','danzoo','prixy','lilly','ginerva','prixy2','lilly2','danzoo2','prixy3','ginerva2','ginerva3','ginerva4','ginerva5','ginerva6','ginerva7','lorena','prixy7','danzoo6','lilly6','thoros7','prixy8','danzoo7','ahel','lilly7','zakura','thoros8','ahel2','prixy9'].includes(issue.id);
  if(reader.classList.contains('lettering-hidden'))letteringToggle.click();
  all('.issues a').forEach((a,i)=>i===index?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  $('#issue-number').textContent=pad(index+1)+'. szám';
  $('#issue-label').textContent=issueLabel(index);
  $('#issue-length').textContent=lastPage+' oldal';
  $('.comic-bar h2').textContent=issue.title;
  $('#title-art').src=issue.dir+'/title.webp'+(issue.revision||'');
  $('#title-art').alt=issue.title;
  $('#key-art').src=issue.dir+'/hero.webp'+(issue.revision||'');
  $('.issue-info p').textContent=issue.lead;
  reader.setAttribute('aria-label',issue.title+' – képregényolvasó');
  if(!reduced.matches&&!$('#comics').hidden){
    $('#key-art').animate([{opacity:.5,transform:'scale(1.035)'},{opacity:1,transform:'scale(1)'}],{duration:480,easing:'ease-out'});
  }
  setSteps();
  resume();
  if(document.activeElement.closest('.issues'))$('.to-shelf').focus({preventScroll:true});
}
function setSteps(){
  $('#page-steps').innerHTML=nums.map(n=>`<button title="${pageName(n)}" aria-label="${pageName(n)}" data-step="${n}"></button>`).join('');
}
function resume(){
  $('#resume').hidden=!(saved>1&&saved<=lastPage);
  $('#resume').textContent='Folytatás · '+saved+'. oldal';
  $('#read').className=$('#resume').hidden?'gold':'outline';
}
window.addEventListener('hashchange',loadIssue);
loadIssue();
function two(){return pair&&wide.matches&&!big}
function startAt(n){return two()&&n&&n%2===0?n-1:n}
function render(n,animate=false){
  if(n<0||n>lastPage)return;
  const old=startAt(cursor);
  cursor=n;
  const a=startAt(n),b=two()&&a?Math.min(lastPage,a+1):a;
  const indices=b===a?[a]:[a,b];
  if(a&&issue!==historyComic){
    saved=otherChapters.includes(issue)&&b===lastPage?lastPage:cursor;
    try{localStorage.setItem(storageKey,saved)}catch{}
  }
  reader.classList.toggle('zoomed',big);
  papers.classList.toggle('duo',indices.length===2);
  papers.innerHTML=indices.map(paper).join('');
  if(issue===historyComic)issue.update(cursor,indices);
  view.scrollTo(0,0);
  if(animate&&a!==old&&!reduced.matches){
    const offset=a>old?-8:8;
    for(const page of papers.children){
      page.animate([
        {transform:`translateX(${offset}%)`,filter:'brightness(.52)'},
        {transform:'translateX(0)',filter:'brightness(1)'}
      ],{duration:380,easing:'cubic-bezier(.15,.75,.3,1)'});
    }
  }
  $('#folio').textContent=a?indices.join('–')+' / '+lastPage:'Borító';
  all('#page-steps [data-step]').forEach(btn=>btn.setAttribute('aria-current',indices.includes(+btn.dataset.step)?'page':'false'));
  prev.disabled=a===0;
  const following=b===lastPage && otherChapters.includes(issue) && otherChapters[otherChapters.indexOf(issue)+1];
  next.disabled=b===lastPage&&!following;
  next.title=next.ariaLabel=following?'Következő fejezet · '+following.title:'Következő oldal';
  spread.hidden=!wide.matches;
  label(spread,two()?'page':'book',two()?'Egyoldalas nézet':'Kétoldalas nézet');
  label(zoom,big?'zoomOut':'zoomIn',big?'Teljes oldal':'Nagyítás');
  if(issue===historyComic)return;
  if(b<lastPage){
    const img=new Image();
    img.src=imagePath(b+1);
  }else if(lastPage>0&&!otherChapters.includes(issue)){
    const finalImage=papers.lastElementChild.querySelector('img');
    const completedIssue=issue.id;
    const notify=()=>{
      if(finalImage.isConnected&&!reader.hidden&&issue?.id===completedIssue){
        document.dispatchEvent(new CustomEvent('forthura:issue-completed',{detail:completedIssue}));
      }
    };
    if(finalImage.complete&&finalImage.naturalWidth)notify();
    else finalImage.addEventListener('load',notify,{once:true});
  }
}
function open(n){
  if(reader.hidden){
    returnFocus=document.activeElement;
    reader.hidden=false;
    $('header').hidden=$('main').hidden=true;
    document.body.classList.add('cinema');
    big=false;
  }
  render(n);
  view.focus({preventScroll:true});
}
$('#comic-back').onclick=()=>{
  reader.hidden=true;
  $('header').hidden=$('main').hidden=false;
  document.body.classList.remove('cinema');
  papers.replaceChildren();
  if(otherChapters.includes(issue)){
    const current=otherHash(issue);
    if(location.hash===current||location.hash===otherBase)returnChapter=issue;
    if(location.hash===current)location.hash=otherBase;
    return;
  }
  if(issue===historyComic){
    if(location.hash==='#tortenelem/'+cursor)location.hash='#kepregeny';
    return;
  }
  resume();
  returnFocus?.focus({preventScroll:true});
};
$('#read').onclick=()=>open(1);
$('#issue').onclick=()=>open(0);
$('#resume').onclick=()=>open(saved);
$('#browse').onclick=$('#comic-grid').onclick=()=>{
  if(issue===historyComic)return issue.directory(open);
  openDetail(`<div class="page-menu"><h2 id="modalName">Oldalak</h2><div class="comic-thumbs">${nums.map(thumb).join('')}</div></div>`);
  all('.comic-thumbs button').forEach(btn=>btn.onclick=()=>{modal.close();open(+btn.dataset.sheetLink)});
};
$('#page-steps').onclick=e=>{
  const btn=e.target.closest('button');
  if(btn)render(+btn.dataset.step,true);
};
prev.onclick=()=>render(Math.max(0,startAt(cursor)-(two()?2:1)),true);
next.onclick=()=>{
  const target=cursor===0?1:startAt(cursor)+(two()?2:1);
  if(target>lastPage&&otherChapters.includes(issue)){
    const following=otherChapters[otherChapters.indexOf(issue)+1];
    if(following)location.hash=otherHash(following);
  }else render(target,true);
};
spread.onclick=()=>{pair=!two();big=false;render(cursor)};
zoom.onclick=()=>{big=!big;render(cursor)};
letteringToggle.onclick=()=>{
  const hidden=reader.classList.toggle('lettering-hidden');
  letteringToggle.setAttribute('aria-pressed',String(!hidden));
  letteringToggle.title=hidden?'Szövegkockák megjelenítése':'Szövegkockák elrejtése';
};
wide.addEventListener('change',()=>{if(!reader.hidden)render(cursor)});
let touch;
view.addEventListener('touchstart',e=>{
  touch=!big&&e.touches.length===1&&!e.target.closest('button,select')?e.touches[0]:null;
},{passive:true});
view.addEventListener('touchend',e=>{
  if(!touch)return;
  const dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY;
  touch=null;
  if(Math.abs(dx)>Math.max(45,Math.abs(dy)*1.3))(dx>0?next:prev).click();
},{passive:true});
view.addEventListener('touchcancel',()=>{touch=null},{passive:true});
papers.onclick=e=>{
  const sheet=e.target.closest('.paper');
  if(issue===historyComic&&sheet&&issue.action(e.target,+sheet.dataset.sheet))return;
  if(!sheet||big)return;
  const rect=sheet.getBoundingClientRect();
  const x=(e.clientX-rect.left)/rect.width,y=(e.clientY-rect.top)/rect.height;
  big=true;render(+sheet.dataset.sheet);
  const target=papers.firstElementChild;
  view.scrollTo(x*target.clientWidth-view.clientWidth/2,y*target.clientHeight-view.clientHeight/2);
};
document.addEventListener('keydown',e=>{
  if(modal.open||e.altKey||e.ctrlKey||e.metaKey)return;
  if(reader.hidden){
    if(!shelf.hidden&&!$('#comics').hidden&&!e.ctrlKey&&!e.metaKey&&!e.altKey){
      const target={ArrowLeft:centered-1,ArrowRight:centered+1,Home:0,End:books.length-1}[e.key];
      if(typeof target==='number'){
        e.preventDefault();
        centerBook(target);
      }
    }
    if(e.key==='Escape'&&issue)location.hash='#kepregeny';
    return;
  }
  const action={Escape:big?zoom:$('#comic-back'),ArrowLeft:prev,ArrowRight:next,Home:$('#page-steps [data-step="0"]'),End:$(`#page-steps [data-step="${lastPage}"]`)}[e.key];
  if(action){e.preventDefault();action.click()}
});
})();
