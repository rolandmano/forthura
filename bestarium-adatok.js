'use strict';

// A veszélyesség és az értelem csak a kódexben besorolt fajoknál szerepel.
const bestarium = [
  {
    id:'numpille', name:'Numpille', group:'beast', kind:'Az Aranygárda hátasa',
    home:'Limpia égboltja', gift:'Energiapajzs és lézersugár', mind:'Fejlett állati', danger:4,
    text:'A hófehér szárnyas paripa homlokán egyetlen, függőlegesen álló küklopszszem ragyog. Ebből a szemből vakító fénycsóva törhet elő.',
    note:'Amikor a Numpille összezárja a szárnyait, áttetsző, fénylő pajzsot von a lovasa köré. Csak az Aranygárda tagjai ülhetnek a hátára.'
  },
  {
    id:'nefilin', name:'Nefilin', group:'mage', kind:'Az Ezüst Rend építője',
    home:'Ezüst Rend', gift:'Veleszületett mágia', mind:'Magas', danger:4,
    text:'A nefilinek ereiben vér helyett tiszta mágia kering. Hosszú, hegyes fülük messziről elárulja őket, varázserejük viszont egyénenként más és más.',
    note:'Bőrük színéből kiolvasható, melyik évszakban születtek. E nagy tudású nép emelte az Ezüst Rend épületeit, és ők is uralják a Rendet.'
  },
  {
    id:'gurko', name:'Gurkó', group:'monster', kind:'A halhatatlan vadállat',
    home:'Középső Vadon', gift:'Végtelen regeneráció', mind:'Ragadozó ösztönök', danger:5,
    text:'Aki látta darabokra szakadni a gurkót, könnyen hiheti, hogy vége a vadászatnak. A letépett végtagok azonban újra kinőnek. Idővel a vadállat visszatér.',
    note:'Egyetlen ismert gyenge pontja van. Csak a sásnyagomba gyökerének kivonatába mártott acélpenge végezhet vele végleg.'
  },
  {
    id:'andrua', name:'Andrua', group:'mage', kind:'Az erdő ősi lakója',
    home:'Erdőség', gift:'Állatok irányítása és alakváltás', mind:'Magas', danger:3,
    text:'Az andrua arca évszázadok múltán is gyermeki marad. Opálosan derengő kék bőréről és hatalmas kék szeméről ismerhető fel. Erdőség halhatatlan lakói közé tartozik.',
    note:'A szemében rejlik a hatalma. Olyan szoros kapcsolat fűzi az erdő állataihoz, hogy parancsolni tud nekik. A legkiválóbb andruák még az alakjukat is képesek felölteni.'
  },
  {
    id:'mauronik', name:'Mauronik', group:'monster', kind:'A kőzúzó',
    home:'Lavos barlangrendszere', gift:'Kőbőr és nyers erő', mind:'Ösztönös', danger:5,
    text:'A mauronik vasat eszik. Miközben a fém után kutat, egész bányajáratokat rombol le. Óriási karma a vértet is átszakítja, saját mellkasát viszont szinte áthatolhatatlan kőréteg fedi.',
    note:'Pofáján sárga hab gyűlik, vére sűrű és fekete. Mágia nélkül még a legtapasztaltabb vadász is alig árthat neki.'
  },
  {
    id:'varazsszor', name:'Varázsszőr', group:'beast', kind:'Az uralkodók hátasa',
    gift:'Két ívelt szarv',
    text:'A kihaltnak hitt hátas hófehér bundáján ezüstfény fut végig. Szeme halványkéken izzik, fejét két ívelt, elefántcsontszínű szarv koronázza.',
    note:'Egykor uralkodók és nagy mágusok lovagoltak rajtuk. A vadászatok és a háborúk miatt alig maradt belőlük. Thomas az Erdőségből hozta el a hátasát.'
  },
  {
    id:'varnisz', name:'Varnisz', group:'mage', kind:'Észak jégmágusa',
    home:'Frosta', gift:'Jégmágia',
    text:'Frosta jégbirodalmában élnek ezek a világoskék bőrű mágusok. Homlokukból két vaskos, démoni szarv nő.',
    note:'Az északi jégnek kevés olyan mestere akad, mint a varniszok. Heves természetűek, és ha harcra kerül a sor, könyörtelenül bánnak a jégmágiával.'
  },
  {
    id:'hatisz', name:'Hátisz', group:'mage', kind:'A víz gyermeke',
    home:'Atlantika', gift:'Víz alatti légzés',
    text:'A magas, sötétkék bőrű hátiszok nyakán és mellkasán fejlett kopoltyúk nyílnak. Ezekkel a víz alatt is szabadon lélegeznek.',
    note:'Atlantika mélyén törzsekbe tömörülnek. Közösségeik egész élete a víz alatti élővilághoz igazodik.'
  },
  {
    id:'vogul', name:'Vogul', group:'mage', kind:'Animorf mágus',
    home:'Soras Királysága', gift:'Villámmágia és sasforma',
    text:'Fénylő tollazat, kampós csőr és kétoldalt ülő sasszem jellemzi Soras madárarcú mágusait. Az animorfokban az emberi értelem állati ösztönökkel párosul.',
    note:'A villámok mesterei hatalmas sasok hátán járják az eget. Ha úgy kívánják, maguk is sassá változnak.'
  },
  {
    id:'dontos', name:'Dontos harcosa', group:'mage', kind:'Animorf harcos',
    home:'Dontos', gift:'Fegyveres és pusztakezes harc',
    text:'Dontos harcosainak arcán az oroszlán vagy a párduc vonásai látszanak. Emberi termetükhöz hatalmas erő és a nagymacskák ragadozóösztöne társul.',
    note:'Fegyverrel a kézben éppoly szívósan küzdenek, mint puszta kézzel. A kardját vesztett harcos közelében sem tanácsos leengedni a pajzsot.'
  },
  {
    id:'shinra', name:'Shinra mágusa', group:'mage', kind:'Animorf mágus',
    home:'Shinra sivataga', gift:'Hőtűrés',
    text:'A shinrai hüllőemberek testét pikkelyek fedik. Változó testhőmérsékletük és a forrósághoz alkalmazkodott szervezetük segíti őket a sivatagban.',
    note:'E titokzatos mágusokban a hüllők ösztönei emberi értelemmel társulnak. A perzselő déli tájak legveszélyesebb túlélői közé tartoznak.'
  },
  {
    id:'harparia', name:'Harpária', group:'beast', kind:'Az ég teherhordója',
    home:'Limpia völgyei és égboltja', gift:'Súlyváltoztatás', mind:'Állati', danger:3,
    text:'Hosszú, vékony piros csőr és rezzenéstelen gombszem emelkedik ki a harpária fehér tollai közül. Hatalmas teste egyetlen pillanat alatt papírkönnyűvé válhat.',
    note:'A levegőben lebegve alig van súlya, lecsapáskor viszont a mázsás erőt is eléri. Az Isteni Birodalomban utasokat és óriási terheket szállít.'
  },
  {
    id:'leva', name:'Léva', group:'beast', kind:'Limpia kőőre',
    home:'Limpia', gift:'Lebegés és ősi mágia',
    text:'A léva testét egymástól külön mozgó kőtömbök alkotják. Szemében jeges kék fény ég. Óriási súlya ellenére hangtalanul siklik a levegőben.',
    note:'Az ősidők bajnokai a rend védelmére teremtették. Néma, érzelmektől mentes katona, akit a halandók számára már feledésbe merült mágia tart össze.'
  },
  {
    id:'cheser', name:'Cheser', group:'beast', kind:'Az Árnyvilág vigyázója',
    home:'Árnyvilág', gift:'Az árnytörvények végrehajtása',
    text:'A magas, sovány árnylény sziluettje sötét sakkbábut idéz. Hátrafelé csúcsosodó sisakja alatt nincs arc. Páncélja alól hosszú, szürke lábak nyúlnak ki.',
    note:'Akárcsak a lévákat, a chesereket is az ősi bajnokok teremtették. Az árnytörvények megszegőit vastag fekete láncokon vonszolják el.'
  },
  {
    id:'lumpa', name:'Lumpa', group:'beast', kind:'A fáradhatatlan igásállat',
    gift:'Rendkívüli vonóerő',
    text:'A lumpa hatalmas, zömök testét sűrű szürke szőr borítja. Az utak gyakori látványa ez a nehéz hámot viselő igásállat.',
    note:'Ahol más állat már megállna a szekérrel, a lumpa még a páncélozott járművet is továbbhúzza. Nehéz terepen mutatkozik meg igazán az ereje.'
  },
  {
    id:'scrull', name:'Scrull', group:'monster', kind:'A sötétség vadásza',
    home:'Lavos barlangjai', gift:'Falkavadászat a sötétben',
    text:'A scrull két lábon járó óriásdenevér. Szőrtelen, szürke bőre alatt torz emberi alak sejlik fel, hátáról cafatokban lóg a szárnyhártya.',
    note:'A rothadó hús és a vér semmivel össze nem téveszthető bűze előbb érkezik, mint a támadás. Aki egyetlen scrullt lát, számítson rá, hogy az árnyak közt ott a falka többi tagja is.'
  },
  {
    id:'trovanica', name:'Trovanica', group:'monster', kind:'Az alakváltó torzszülött',
    gift:'Szélsőséges méretváltozás',
    text:'Félméteres, rosszindulatú gnóm és négy és fél méter magas, agyaras troll is lehet trovanica. Az óriási alakot zöldeskék bőr és hatalmas termet jellemzi.',
    note:'A két alak között akkora a különbség, hogy könnyű két külön fajnak nézni őket. Az apró termet éppúgy megtévesztheti az utazót, mint a gnóm bosszantó viselkedése.'
  },
  {
    id:'draen', name:'Draen', group:'monster', kind:'A vérszívó emberi alakja',
    home:'Városi sikátorok', gift:'Megtévesztő illúzió és vérszívás', mind:'Magas, ravasz', danger:4,
    text:'A draen túlságosan is tökéletes embernek látszik. Szépségével egy kocsma forgatagában is könnyen magára vonja kiszemelt áldozata figyelmét.',
    note:'A vadászat egy kihalt sikátorban ér véget. Itt fedi fel a vérszívó a másik, vámpírszerű alakját, a vargát.'
  },
  {
    id:'varga', name:'Varga', group:'monster', kind:'A vérszívó vámpíralakja',
    home:'Városi sikátorok', gift:'Vérszívás',
    text:'A draen vonzó emberi külseje mögött a varga rejtőzik. Amikor a vérszívó átváltozik, előtűnnek a vámpír éles fogai és karmai.',
    note:'A varga emberi húsra éhezik. A kocsmából elcsalt áldozat vérét az elhagyott sikátorban szívja ki, majd széttépi a testét.'
  },
  {
    id:'sarkany', name:'Sárkánykirálynő', group:'beast', kind:'Az első sárkány',
    gift:'A mágia ébresztése',
    text:'Tízezer évvel a Bukás után az emberek még elszigetelt törzsekben éltek. Egy napon egy lény érkezett a világmindenségből, és virágot tett a zöld mezőre. A szirmok közül az első sárkány emelkedett a magasba.',
    note:'A királynő üvöltése bejárta a világot. Az emberek egy részében felébredt a szunnyadó varázserő. Ugyanaz a mágia, amelyből új népek és városok születtek, a mélység szörnyetegeit is életre hívta.'
  }
,
  {"id":"rubybeetle","name":"Rubinszínű rovar","kind":"A vörös festék alapanyaga","text":"A szobalány gyűjti a kertben. Johanna márványmozsárban töri össze a fényes hátú apró bogarakat.","group":"beast","home":"Limpia · a palota kertje","gift":"Rubinvörös festék","note":"A szirmokkal színezett levendulás kenőcsbe nem kerül a rovarokból. Az ujjbegynyi bogarak a hajfestékhez kellenek."},
  {"id":"petalsprite","name":"A zöld manók","kind":"A virágok gondozói","text":"A pár apró szárnyas lény kettőt csettint, és ismét kifeszülnek a lekókadt szirmok.","group":"mage","home":"Limpia · a palota kertje","gift":"Két csettintés","note":"Egy-egy virág fölött lebegnek, alig nagyobbak a rózsafejeknél."},
  {"id":"rosegnome","name":"A kék gnóm","kind":"A rózsák ápolója","text":"A fehér szakállú, kék sapkás gnóm érintésére az elhervadt rózsa magához tér.","group":"mage","home":"Limpia · a palota kertje","gift":"Gyógyító érintés","note":"A virágtövek között is elfér. Johanna a lakosztálya ablakából figyeli a kertet."},
  {"id":"hedgegnawer","name":"A sövényrágó","kind":"A bokrok formálója","text":"A lapos, szürke jószág a fogaival igazít egyenesre minden kiálló ágat.","group":"beast","home":"Limpia · a palota kertje","gift":"Mértani formára rágott sövény","note":"A térdelő szolgáló mellett ülő állat alacsonyabb a nyírott bokroknál. A pázsitot a szolgáló vágja."},
  {"id":"regevogul","name":"Vogul sasformában","kind":"A regéi támadás","group":"mage","home":"Soras Királysága","gift":"Kékesfehér villám","text":"A piac fölött olyan alacsonyan repül, hogy a szárnyával lesodorja a cserepeket. A torkában már a csapás előtt fölizzik a fény.","note":"A nyeregben ülő sorasi számszeríjat tart. Amikor a sas villáma a kútba csap, a fölborult vödrökből kifolyt vízen még messzire futnak a szikrák."},
  {"id":"regebay","name":"A gazdátlan pej","kind":"Nyergelt hátas","group":"beast","home":"Rege piacterén találták","gift":"Két lovast is elbír","text":"Nagy termetű, barna ló fekete sörénnyel. A bódék közé hátrál, és a kantárszára egy törött szekérkerék küllői közé akad.","note":"Divine a zablánál fogva nyugtatja meg. A hátas két lovassal is átugorja az utca kövezetére zuhant cégért."}
];
