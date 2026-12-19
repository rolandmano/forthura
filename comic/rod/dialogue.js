// A buborékok helye és szélessége az oldal százalékában.
const rodAlt = [
  "Két tűz között. Rod Thodor és Uther király farkasszemet néznek. A haditérképen egy fekete sakkirály két árnyékot vet.",
  "Rod a fiával lép a dolgozószobába. Uther markában összegyűrődik a levél, a jelentéseken szétfolyik a tinta.",
  "A király tanácsot kér a Háború Mesterétől. A válaszra éktelen haragra gerjed.",
  "Uther az asztalra csap. Lángoló várost lát maga előtt, majd fáradtan helyet mutat a vendégeknek.",
  "Rod és Holden leülnek. Rod felidézi Thomast, majd az északi királyságok hallgatására figyelmeztet.",
  "A király az asztalon dobol. Rod felveti, hogy valaki kicserélhette a herceg parancsát.",
  "Rod Dontosra mutat. Az oroszlánkirály a fia vesztét látja, a hegyekben sereg vonul.",
  "Uther az üres falra bök. Holden elneveti magát, de apja pillantásától beléfagy a nevetés.",
  "Noel Fosterlick és száműzetésének emléke. Ponzo az ajtó mögül figyel.",
  "Rohan király, a saskatonák és egy elképzelt ostrom. Uther a térképet fürkészi.",
  "Rod az északkeleti partvidéket mutatja. Uriel mögött hadihajók, a kikötőben új hajótestek sorakoznak.",
  "Seneca aranyszigonnyal küzd a Cápaúrral. A párviadalt szobor őrzi.",
  "Uther figyelme a Thodorokra terelődik. Rod a palástjába kapaszkodik.",
  "Rod védekezni próbál a király vádjai ellen. Holden közbevág.",
  "Holden merész ígéretet tesz. A királyból kitör a nevetés, és a két Thodor is csatlakozik hozzá.",
  "Uther Rod lányáról kérdezősködik. A palota előtt egy kék virágos hintó áll.",
  "Apa és fia meghajolnak. Egy félreeső folyosón Rod hirtelen megragadja Holden gallérját.",
  "Rod a falnál figyelmezteti a fiát, majd elengedi a gallérját.",
  "Holden elindul a testvére után. Az egyedül maradt Rod a falnak támaszkodik, és remeg a keze."
];

const rodLettering = [
  [],
  [ // 1. oldal
    ["box",3,3,44,"Limpia, 2210 második nyara."],
    ["tr",28,19,32,"Hívatott, felség."],
    ["box dark",3,46,43,"Uther fel sem nézett."],
    ["tl",4,79,55,"Az Ezüst Rend főháza nem jön el a fiam temetésére."],
    ["",58,88,39,"Négy követet küld maga helyett."]
  ],
  [ // 2. oldal
    ["box dark",3,20,48,"Külön engedélyt kértem, hogy a fiam, Holden is itt lehessen."],
    ["box dark",55,24,42,"Ideje volt tanulnia."],
    ["tr",2,51,46,"Te vagy a Háború Mestere, Rod. Mit javasolsz?"],
    ["tr",53,52,45,"Várjuk meg a Mágus Tanács döntését, királyom."],
    ["loud tl",42,90,54,"Szó sem lehet róla!"]
  ],
  [ // 3. oldal
    ["",2,3,36,"Talán már a hallásod is cserbenhagy?"],
    ["fx",65,10,31,"BAMM!",-12],
    ["tl",51,24,47,"A nefilinek az erdejükben mészárolták le a fiamat!"],
    ["loud",5,39,50,"Azt akarom, hogy égjenek!"],
    ["fx white",56,42,41,"Mind egy szálig!",-5],
    ["tr",2,79,37,"Kérem, felség… hallgasson meg."],
    ["box dark",53,90,44,"Végül a két üres székre mutatott."]
  ],
  [ // 4. oldal
    ["tl",4,22,44,"Egy hőst veszítettünk el, felség."],
    ["",3,56,42,"Thomas méltó király lett volna."],
    ["tr",50,55,48,"De ha most hadba vonulunk, két tűz közé kerülhetünk."],
    ["",3,72,48,"Észak királyságai mélyen hallgatnak."],
    ["",48,85,49,"A bosszúvágyuk nem múlt el. Csak elcsendesedett."]
  ],
  [ // 5. oldal
    ["fx white",3,26,43,"Kopp kopp",-6],
    ["tr",51,21,47,"Más is benne volt a fiam meggyilkolásában?"],
    ["",2,36,29,"Elég egy beépített kadét…"],
    ["",42,51,56,"…és egy hamis parancs, hogy Thomas az Ezüst Erdőben kössön ki."],
    ["tl",3,83,56,"Mi meg az Ezüst Rend torkának ugrunk. Az igazi gyilkos pedig nevet."],
    ["tr",65,87,32,"Kiket gyanítasz?"]
  ],
  [ // 6. oldal
    ["tl",3,18,53,"Anhurt Woltengert, Dontos oroszlánkirályát."],
    ["",49,32,49,"A lázadáskor az egyik katonánk fénymágiával ölte meg a fiát."],
    ["",3,51,46,"Ott, a szeme láttára."],
    ["",3,83,40,"Az Oroszlán még nálad is jobban gyűlöli a nefilineket."],
    ["",48,85,49,"Amíg mi az ő falaikat ostromoljuk, Anhurt hátba támadhat minket."]
  ],
  [ // 7. oldal
    ["",49,2,49,"Úgy belevertem a fejét a sziklákba, hogy évszázadokig elő sem bújik!"],
    ["tl",3,21,65,"Ha mégis, kopaszra nyírom, és ide akasztom az irháját!"],
    ["fx white",7,53,33,"Heh…",-10],
    ["box dark",53,55,44,"Elég volt egy pillantás."],
    ["tr",3,86,35,"Elnézést…"],
    ["tr",49,83,49,"Meglehet, hogy az Oroszlán most a sebeit nyalogatja. De…"]
  ],
  [ // 8. oldal
    ["tl",3,21,64,"…ott van még Noel Fosterlick, Soras királyának kisebbik fia."],
    ["loud tr",3,52,43,"Az a féreg!"],
    ["",34,60,63,"Ponzo a saját szemével látta, ahogy egy szolgálófiúval gyalázza meg a nevem!"],
    ["",3,77,39,"Hát persze, hogy száműztem!"],
    ["",49,89,48,"Noel azóta már sereget vezet, felség."]
  ],
  [ // 9. oldal
    ["",2,19,46,"Az apja, Rohan király, aligha felejtette el a sértést."],
    ["",51,19,47,"A saskatonái évszázadok óta harcolnak a nefilinekkel."],
    ["",3,33,49,"Mi van, ha ők ölették meg Thomast?"],
    ["",47,50,51,"Elég ráfogniuk az Ezüst Rendre…"],
    ["tl",3,74,47,"…és máris mi vívjuk meg helyettük a háborút."],
    ["tr",56,87,40,"Van még valaki?"]
  ],
  [ // 10. oldal
    ["",49,3,48,"Már csak Aqraba királynője."],
    ["tl",3,21,46,"Atyád megölte a Cápaurat…"],
    ["",51,34,46,"…de a lánya, Uriel Forjd, még él."],
    ["",3,67,44,"A kémeink szerint lázasan bővíti a flottáját."],
    ["",51,83,46,"Ha az Ezüst Rend ellen indulunk, lecsaphat ránk a mélyből."]
  ],
  [ // 11. oldal
    ["",3,2,38,"Walter Forjd? Az a pikkelyes korcs?"],
    ["tl",45,17,53,"Azzal vádolt minket, hogy megmérgeztük a vérvonalát!"],
    ["",2,32,55,"Apám a saját kezével döfte a szívébe az aranyszigonyt!"],
    ["",42,51,56,"Ő meg kitépett egy darabot Seneca oldalából."],
    ["",2,85,46,"Hat ember magas a szobruk a főtéren."],
    ["tr",53,84,45,"Uriel nem ünnepelt, felség. Az ellenállás nem halt meg Walterrel."]
  ],
  [ // 12. oldal
    ["tr",2,20,47,"Könyörgöm, felség, várjuk meg a Mágus Tanácsot!"],
    ["",50,24,48,"Talán meglátnak valamit, amit mi nem."],
    ["",33,50,53,"Messzire jutott a Thodor család."],
    ["",3,80,48,"Beházasodtatok a Valkűrökhöz, tiétek Sagar, ott ültök a tanácsban…"],
    ["",53,82,45,"Ha a nagyapádon múlik, ma a trónon is egy Thodor ülne."]
  ],
  [ // 13. oldal
    ["",2,2,31,"Mire céloz, felség?"],
    ["tl",43,20,54,"Mi sosem fordítanánk hátat a koronának. Soha."],
    ["east",23,37,22,"Nem?"],
    ["tr",25,50,70,"Akkor miért kensz sarat mindenki másra, csak hogy megállítsd a kardomat?"],
    ["tr",2,86,43,"Én csak… a birodalmat szolgálom. És téged, felség."],
    ["loud tr",51,84,46,"Így van, felség!"]
  ],
  [ // 14. oldal
    ["east",3,5,50,"Ha a Mágus Tanács haszontalannak bizonyul, én vezetem oda a légiókat!"],
    ["tr",32,21,65,"Saját kézzel fojtom meg azt a rózsaszín ribancot az Ezüst Rend trónján!"],
    ["fx white",52,54,46,"Ha-ha-ha!",-10],
    ["box dark",3,88,45,"Egy tizedmásodpercet vártunk."],
    ["box dark",52,91,45,"Aztán vele nevettünk."]
  ],
  [ // 15. oldal
    ["",2,3,36,"Vigyázz, Rod! Még a fiadat teszem meg a Háború Mesterének!"],
    ["tl",45,20,53,"Te meg visszavonulhatsz. Többet lehetsz a lányoddal."],
    ["tl",2,49,50,"Holden gyorsabb a villámnál! A lányom hintója pedig tegnap este gördült be."],
    ["tr",57,53,41,"Mikor ismerhetem meg a Thodor-ház virágát?"],
    ["",50,84,47,"Hamarosan, felség. Amint Julianna kipihente az utat."]
  ],
  [ // 16. oldal
    ["box",3,14,43,"A király elbocsátotta őket."],
    ["box dark",53,43,44,"Holden még mindig mosolygott."],
    ["fx white",3,51,33,"Kopp",-9],
    ["fx white",2,78,22,"Kopp",9],
    ["tl",43,86,45,"Elment az eszed?"]
  ],
  [ // 17. oldal
    ["tl",54,14,44,"Apa, csak… a király viccelődött, én pedig…"],
    ["tr",3,20,48,"Egy őrült előtt kuncogtál, Holden!"],
    ["tr",2,50,48,"Most vesztette el a fiát! Hajszálon múlt, hogy nem vétette a fejedet!"],
    ["tl",53,55,43,"De végül ő is nevetett!"],
    ["bl",34,69,34,"Uther egy sebzett vadállat."],
    ["tl",3,86,48,"Abban a teremben minden mosoly, minden nevetés próbatétel."],
    ["",53,88,45,"Egyetlen hiba a házunk vesztét jelentheti."]
  ],
  [ // 18. oldal
    ["tl",3,16,47,"Ha ez nem megy, maradj a kutyáiddal Sagarban! Megértetted?"],
    ["tr",55,20,42,"Megértettem, uram."],
    ["tl",5,47,50,"Helyes. Most menj, nézd meg, valóban megérkezett-e Julianna."],
    ["",62,53,35,"Szükségünk lesz rá."],
    ["box dark",4,87,46,"Csak akkor vettem észre, hogy remeg a kezem."]
  ]
];
