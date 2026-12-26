'use strict';
const $ = s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const paths={
  paw:'M7 14c2-2 2-4 5-4s3 2 5 4c4 4 2 8-2 7l-3-1-3 1c-4 1-6-3-2-7ZM10 5c.6 4-3 5-4 1s3-5 4-1Zm4 0c-.6 4 3 5 4 1s-3-5-4-1ZM5 11c1 3-2 4-3 1s2-4 3-1Zm14 0c-1 3 2 4 3 1s-2-4-3-1Z',
  reset:'M4 10A8.5 8.5 0 1 1 5 17M4 4v6h6',
  search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6',
  map:'M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3zm7-3v17m6-14v17',
  pin:'M12 22S4 14 4 9a8 8 0 0 1 16 0c0 5-8 13-8 13zM15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  plus:'M4 12h16M12 4v16',minus:'M4 12h16',
  panels:'M3 3h18v18H3zM3 11h18M11 11l-2 10',
  grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  lettering:'M3 4h18v13H9l-5 4v-4H3zM7 8h10m-10 5h7',
  zoomIn:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6M7 10h6m-3-3v6',
  zoomOut:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6M7 10h6',
  page:'M5 2h14v20H5Z',
  book:'M12 6Q7 2 2 5v15q5-3 10 0 5-3 10 0V5q-5-3-10 1v14',
  people:'M16 21v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2 M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0 M17 3.5a4 4 0 0 1 0 7.5m1 3a5 5 0 0 1 4 5v2',
  scroll:'M5 3h14a3 3 0 0 1 3 3v2h-5m2-5c-1 0-2 1-2 3v12a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3v-2h10v2a3 3 0 0 0 3 3M5 16V3M8 8h6m-6 4h5',
  muted:'M3 9h4l5-4v14l-5-4H3ZM17 10l5 5m0-5-5 5',
  volume:'M2 9h4l5-4v14l-5-4H2ZM15 8q4 4 0 8m3-11q7 7 0 14',
  full:'M3 9V4h5m8 0h5v5M3 15v5h5m8 0h5v-5',
  small:'M8 4v5H3m13-5v5h5M8 20v-5H3m13 5v-5h5',
  left:'M14.5 6l-6 6 6 6',right:'M9.5 6l6 6-6 6',close:'M5 5l14 14m0-14L5 19',
};
function icon(key){
  return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[key]}"/></svg>`;
}
all('[data-icon]').forEach(i=>i.outerHTML=icon(i.dataset.icon));
function label(el,key,title){
  el.innerHTML=icon(key);
  el.title=title;
  el.setAttribute('aria-label',title);
}
const pad=n=>String(n).padStart(2,'0');
const modal=$('#modal');
function openDetail(html){
  $('#detail').innerHTML=html;
  modal.showModal();
  modal.scrollTop=0;
}
$('#close').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal)modal.close()};
const issueLinks=all('.issues a');
const issueLink=i=>issueLinks[i].hash;
const castFilters=all('.filters button');
const issueLabel=i=>castFilters[i+1].textContent;
const laterIssues={
  ivan:[44],
  helas:[47],
  pitwolf:[43,47],
  nestshadows:[42],
  woundedleaf:[41,43,45],
  gidion:[41],
  gidionwife:[41],
  trunkvalets:[41,45],
  swornmother:[40],
  pirate:[40],
  gunther:[39],
  spearyouth:[38],
  sorasarcher:[38],
  lightcaptain:[37],
  skycourier:[37],
  courierboy:[37,42],
  trian:[37],
  sirsi:[36],
  margaret:[36],
  frostnurses:[36],
  lucius:[36],
  blazemages:[35],
  wraiths:[34,35],
  solon:[34,35],
  volguard:[33,36],
  radaous:[33,36],
  dregon:[33,36],
  rikard:[33,36],
  rhineris:[33,36],
  amethystarmy:[32],
  pier:[32],
  daron:[32],
  pirter:[32,41,45],
  ashrecruits:[31],
  zarauya:[31],
  sailor:[30,37],
  antleredeagle:[30,48],
  skytowerguards:[30,37,42,46],
  royaleaglet:[30,37],
  blueeaglet:[30,37,42,46],
  bronzeeagle:[30,37,42,46],
  eaglewarden:[30,37,42],
  flora:[30,37,42,46],
  karty:[29],
  lavosgate:[29],
  vakond:[29,34],
  jaffar:[29,34,35],
  marco:[29,34,35],
  zikka:[29,35],
  redflower:[29],
  miners:[28,35],
  sierrastaff:[28,35],
  mauronik:[28,29,34],
  varnis:[27,33],
  lumpa:[27],
  snowmother:[27,33],
  flameguard:[25],
  richard:[24,27],
  numpille:[24,25,31],
  skycoach:[24],
  clarisse:[24,27,33],
  lorena:[23,28,29,34,35],julia:[23,29,35],amanda:[23,29],escape:[23],
  patkany:[22,26],
  edmund:[22],
  goldvisor:[22],
  blondboy:[22],
  pofa:[22],
  goldenguard:[21,22,24,25,26,27,31,32,33,41],
  anhurt:[21],
  berington:[21,25,26,31,32,38],
  joko:[20],
  thomas:[2,5,7,9,10,11,12,13,14,15,18,20,21,24,26,27,29,33,43],uther:[2,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,20,21,22,24,25,27,31,32,33,36,38,39,40,44],ginerva:[2,5,9,12,13,14,15,17,18,20,21,24,26,27,33,36,43,47],danzoo:[4,5,9,12,13,15,17,18,20,21,22,24,27,33,36,39,40,43,44,47],
  liona:[5,9,12,15,17,18,20,24,27,33,36,40,43,44,47],martin:[5,9,12,15,17,20,24,27,33,36,43],ponzo:[5,7,12,20,40,43],doctor:[5,9,13,15,20,27,33],mothers:[5,9,12,13],guard:[9,12,14,15,17,41,43],silverbird:[5,6],seneca:[7,8,12,18,21,24,29,31],
  lilly:[8,12,13,15,17,18,27,40,41,44,45],mangus:[5,8,12,13,15,18,20],attendant:[8,15],heralda:[8,12,13,15,17,18,40],olivia:[8,12,13,15,17,18,27,40,43,44],frostans:[8,15,17,18,24],walter:[8,21],
  prixy:[6,10,14,19,30,32,37,42,46,48],ahel:[6,10,19,30,32,37,48],rohendar:[6,10],florentos:[6,10,19,30],
  divine:[10,32,37,42,46],silverguard:[10],rohan:[10,14,19,30,32,37,42,46,48],noel:[10,32,48],eagleriders:[10,12,14,30,31,48],meredy:[5,9,10,13,14,16,21,24,34,40],dolor:[10,14,32,48],
  ered:[11,15,18,32,40],ashlord:[26,31,32,38,41],den:[11,18,21,25,26,31,32,38],holden:[11,14,16,17,21,22,24,25,26,27,31,32,38,45],rod:[11,12,14,17,18,21,24,25,26,31,32,38,45],
  julianna:[12,14,18,21,25,31,38,40,44],mimi:[12,13,15,17,18,40],peris:[12,14,19,31,32,42,48],kukorica:[12],ludov:[12],forest:[12],lance:[12,17,20],motherpriest:[12],
  aqrobius:[13],ziasz:[13,18,23],pholine:[13],tailez:[13],parents:[13],
  silverfour:[14,21],assassin:[14],mages:[14],
  tavernguards:[15],leva:[15,21,34,43,47],
  thoros:[16,22,26,32,41,43,45],daran:[16,22,32],phoenixqueens:[16,18,23,29],champions:[16,34],
  joben:[17,39,40,45],nanny:[17],volumber:[17,24,27,33,36],paulina:[17,24,27,33],harparia:[17,20,24,41,47],iceking:[17],
  witness:[18],sebastian:[18],colt:[18],rodwife:[18,21,38],oldking:[18],elizabeth:[18]
};
for(const id of Object.keys(lilly7Profiles)) (laterIssues[id]??=[]).push(49);
for(const id of Object.keys(zakuraProfiles)) (laterIssues[id]??=[]).push(50);
const appearances=(chapter,id)=>[chapter,...(laterIssues[id]||[])];
function portraitPath(id,filter){
  if((filter===6&&['ginerva','uther','liona','danzoo','silverbird'].includes(id))||
    (filter===7&&['prixy','ahel','divine','dolor'].includes(id))||
    (filter===9&&['lilly','mimi','heralda','olivia','attendant','mangus','ered','walter'].includes(id)))return `cast/${id}-uj${filter}.webp`;
  if((filter===8&&['rod','holden','uther'].includes(id))||(filter===29&&id==='marco'))return `cast/${id}-${filter}.webp`;
  if((filter===3&&['danzoo','liona'].includes(id))||(filter===4&&['prixy','ahel'].includes(id))||(filter===5&&id==='lilly'))return `cast/${id}-${filter}.webp`;
  if(filter===2&&['thomas','spancer','lender','forest','eagle','ravens','uther','ginerva','ludov'].includes(id))return 'cast/'+id+'-2.webp';
  if(filter===1&&['julia','amanda','lorena','soldier','escape','frost'].includes(id))return 'cast/'+id+'-1.webp';
  if(filter===51&&['zakura','zork','zikka','omega'].includes(id))return 'cast/'+id+'-51.webp';
  if(filter===50){
    if(id==='lilly'||id==='pirter')return portraitPath(id,46);
    if(id==='julianna')return 'cast/julianna-22.webp';
    if(id==='helas')return portraitPath(id,48);
    if(['christen','peris','mages','zakura'].includes(id))return 'cast/'+id+'-50.webp';
  }
  if(filter===49&&id==='ahel')return 'cast/ahel-49.webp';
  if(filter===49&&id==='prixy')return 'cast/prixy-7.webp';
  if(filter===48){
    if(['danzoo','liona','helas','pitwolf'].includes(id))return 'cast/'+id+'-48.webp';
    if(id==='ginerva')return portraitPath(id,37);
  }
  if(filter===47&&['prixy','divine'].includes(id))return 'cast/'+id+'-47.webp';
  if(filter===46&&['thoros','woundedleaf','lilly','pirter'].includes(id))return 'cast/'+id+'-46.webp';
  if(filter===46&&id==='rod')return portraitPath(id,26);
  if(filter===45)return portraitPath(id,41);
  if(filter===44){
    if(id==='danzoo')return portraitPath(id,40);
    if(id==='thoros')return portraitPath(id,42);
    if(id==='olivia'||id==='liona')return portraitPath(id,19);
  }
  if(filter===43&&id==='prixy')return portraitPath(id,31);
  if(filter===42&&id==='thoros')return portraitPath(id,27);
  if(filter===42&&id==='lilly')return portraitPath(id,19);
  if(filter===41){
    if(id==='danzoo')return portraitPath(id,40);
    if(id==='julianna')return portraitPath(id,39);
    if(['lilly','olivia','liona'].includes(id))return portraitPath(id,19);
  }
  if(filter===40&&id==='danzoo')return 'cast/danzoo-40.webp';
  if(filter===38&&['prixy','sailor','ahel'].includes(id))return portraitPath(id,31);
  if(filter===37&&id==='ginerva')return 'cast/ginerva-37.webp';
  if(filter===36){
    if(id==='lorena')return 'cast/lorena-36.webp';
    if(id==='julia')return 'cast/julia-1.webp';
    if(['sierrastaff','zikka','solon','eloy','sootfamily','rustpick','blackwall','blazemages','jaffar','marco','wraiths'].includes(id))return 'cast/'+id+'-36.webp';
  }
  if(filter===35&&id==='lorena')return portraitPath(id,30);
  if((filter===34||filter===37)&&['ginerva','doctor','martin','danzoo','liona','clarisse'].includes(id))return portraitPath(id,28);
  if(id==='radaous'||id==='sirsi')return `cast/${id}.webp?v=2`;
  if((filter===32||filter===39)&&['rod','julianna'].includes(id))return portraitPath(id,26);
  if(filter===28&&id==='doctor')return 'cast/doctor-28.webp';
  if(filter===28&&['ginerva','martin','clarisse','danzoo','liona'].includes(id))return portraitPath(id,25);
  if(filter===27&&id==='thoros')return 'cast/thoros-27.webp';
  if(filter===27&&id==='rod')return 'cast/rod-22.webp';
  if(filter===33&&id==='rod')return portraitPath(id,26);
  if(filter===33&&id==='thoros')return portraitPath(id,27);
  if(id==='ashlord')return 'cast/ered-rod4.webp';
  if(filter===26&&['rod','julianna'].includes(id))return 'cast/'+id+'-22.webp';
  if(filter===25&&['ginerva','martin','clarisse'].includes(id))return 'cast/'+id+'-25.webp';
  if(filter===25&&id==='danzoo')return 'cast/danzoo-21.webp';
  if(filter===25&&id==='liona')return 'cast/liona-16.webp';
  if((filter===24||filter===29||filter===30)&&id==='lorena')return 'cast/lorena-24.webp';
  if(id==='karty')return 'cast/karthy-24.webp';
  if(filter===30&&['julia','amanda'].includes(id))return 'cast/'+id+'-1.webp';
  if(filter===30&&['lysander','dorothy','solon','blazeson','thesir','phoenixseer','rationmother','rescuer','rationelder'].includes(id))return 'cast/'+id+'-30.webp';
  if(['sierrastaff','zikka','zakura'].includes(id))return `cast/${id}.webp?v=2`;
  if(filter===23&&['thoros','pofa'].includes(id))return 'cast/'+id+'-23.webp';
  if(filter===23&&id==='daran')return 'cast/daran-17.webp';
  if(filter===23&&id==='danzoo')return 'cast/danzoo-21.webp';
  if(filter===22&&['rod','julianna'].includes(id))return 'cast/'+id+'-22.webp';
  if(filter===22&&id==='danzoo')return 'cast/danzoo-16.webp';
  if(filter===21&&id==='danzoo')return 'cast/danzoo-21.webp';
  if(filter===21&&id==='liona')return 'cast/liona-16.webp';
  if(filter===31&&id==='sailor')return 'cast/sailor-31.webp';
  if((filter===20||filter===31)&&id==='prixy')return 'cast/prixy-20.webp?v=2';
  if(['flora','eaglewarden','bronzeeagle','blueeaglet','royaleaglet','skytowerguards'].includes(id))return 'cast/'+id+'.webp?v=2';
  if(filter===19&&['lilly','julianna'].includes(id))return 'cast/'+id+'-19.webp';
  if(filter===17&&(id==='thoros'||id==='daran'))return 'cast/'+id+'-17.webp';
  if(id==='thoros'||id==='patkany')return `cast/${id}.webp?v=2`;
  if(id==='ginerva'&&filter===18)return 'cast/ginerva-18.webp';
  if((filter===16||filter===18||filter===19)&&['danzoo','liona','martin','olivia'].includes(id))return 'cast/'+id+'-16.webp';
  if(id==='ginerva'&&filter===13)return 'cast/ginerva-13.webp';
  if(id==='danzoo'&&(filter===10||filter===13||filter===14))return 'cast/danzoo-10.webp';
  if(id==='ginerva'&&(!filter||filter===6||filter===14||filter===15||filter===16||filter===19))return 'cast/ginerva-6.webp';
  if(id==='prixy'&&filter===15)return 'cast/prixy-7.webp';
  if((filter===7||filter===11)&&(id==='prixy'||id==='ahel'))return `cast/${id}-${filter}.webp`;
  return `cast/${id}.webp${id==='leva'?'?v=4':''}`;
}
const chapterProfiles={23:thoros3Profiles,24:lorenaProfiles,26:rod4Profiles,27:thoros4Profiles,28:ginerva5Profiles,29:marcoProfiles,30:lorena2Profiles,31:prixy5Profiles,32:rod5Profiles,33:thoros5Profiles,34:ginerva6Profiles,35:marco2Profiles,36:lorena3Profiles,37:ginerva7Profiles,38:prixy6Profiles,39:rod6Profiles,40:danzoo5Profiles,41:lilly5Profiles,42:thoros6Profiles,43:prixy7Profiles,44:danzoo6Profiles,45:lilly6Profiles,46:thoros7Profiles,47:prixy8Profiles,48:danzoo7Profiles,49:ahelProfiles,50:lilly7Profiles,51:zakuraProfiles};
chapterProfiles[3]={
  thomas:{role:'Danzoo és Liona néhai bátyja',bio:'A kis Danzoot a nyakába kapta, vagy maga elé ültette a fehér farkasára. Később a testvérek egyre távolabb kerültek egymástól. Az öccse már sosem tudja meg, mi változtatta meg Thomast.'},
  uther:{bio:'Ő közli a gyerekeivel Thomas halálhírét. Még sírni sem hagyja őket. Danzoo attól fél, hogy trónörökösként most rá vár mindaz, amit a bátyján látott.'},
  ginerva:{bio:'A királyné összeroppan a fia halálhírére. Azóta a templomban tölti a napjait. Az Anyákkal készül rá, hogy az ősi szertartás szerint búcsúzhasson Thomastól.'},
  meredy:{role:'A Völgyben tisztelt istennő',bio:'A fehér téglákból emelt templom az ő alakját idézi. Joko professzor szerint Meredy tizenkét égi bajnoka emelte a Völgy fölé a fellegvárat.'}
};
chapterProfiles[5]={
  uther:{bio:'Mangus dédunokaöccse. Levelében magához hívatja az idős herceget. A Birodalom Holdjának szemelte ki, így Mangus a király jobbkeze lehetne.'},
  danzoo:{bio:'A trónörökös épp annyi idős, mint a tizenöt éves Olivia. Lilly az ő házasságukat szeretné kikötni a Hold rangjáért cserébe. A fiatalok nincsenek ott az alkudozásnál.'}
};
chapterProfiles[6]={
  ginerva:{bio:'A legmagasabb bástyán megérzi, hogy megmozdulnak benne a gyerekek. Aztán Danzoo, Liona és a kis Martin jut eszébe. Amikor Uther Frostába küldi, azt kéri, legalább a legkisebbet vihesse magával.'},
  uther:{bio:'Thomas temetése után északra küldi a feleségét. Azt akarja, hogy a Volumberek járjanak közben a Jégkirálynál Limpia szövetségéért.'},
  liona:{bio:'A nyolcadik emeleten kuporog. A kezét a ruhája redőibe rejti, anyja kérdésére pedig a király képére mutat.'},
  danzoo:{bio:'Véres kötés van a jobb karján. Felemeli a bal kezét, amikor észreveszi a foltot az anyja arcán, de félúton megáll.'},
  silverbird:{name:'Az ezüstke',role:'A madár az erkély felett',bio:'Thomas születését ünnepelték, amikor Ginerva megpillantotta a fémesen csillogó tollakat. Húsz évvel később azon töpreng, vajon már akkor a fia sorsát jelezték-e.'},
  mangus:{bio:'Uther tőle hallotta, hogy Lavos megszállásakor még Seneca is elsápadt attól, amit a szövetségesei műveltek.'},
  meredy:{bio:'Ginerva az ő szent fényébe akarja elvezetni a gyerekeit. A királlyal szemben rá is megesküszik.'}
};
chapterProfiles[7]={
  prixy:{bio:'A város a forradalmat ünnepli. Prixynek mosolyognia kell, miközben azon töpreng, kit adhatna ki a Mágus Tanácsnak úgy, hogy ne egy ártatlant küldjön a halálba.'},
  ahel:{bio:'Amikor tőr villan a tömegben, a húgát rántja maga elé. Aztán arra inti Prixyt, hogy mosolyogjon.'},
  silverbird:{name:'Az ezüstkék',role:'Az ünnepi menet madarai',bio:'A súlyos ezüst nyakék Prixy vállára kerül. A nézők az eget figyelik. Nemsokára ezüstkék százai röppennek fel.'},
  uther:{bio:'Prixy az udvarias kézcsókra gondol. Attól fél, hogy a király eleve csapdát állított neki.'},
  rohendar:{bio:'A Mágus Tanács tisztje már távozott. Prixy még a fürdőben is maga előtt látja, amint a csizmája alatt szétroppan a korona.'}
};
chapterProfiles[9]={
  lilly:{bio:'A legkisebb lányát próbálja megnyugtatni a hintóban. Tej faluban a sár lehúzza a drága selyemruháját. Eszébe jut, mit jelentett a szüleinek, ha uraság érkezett a faluba.'},
  mangus:{bio:'A hintóban felidézi, hogyan harcolt a bátyja mellett Aqraba földjén. Amikor Seneca utolsó szavához ér, elcsuklik a hangja.'},
  seneca:{bio:'Mangus emlékeiben a király fehér farkason vezeti a rohamot. Aranykarddal indul a partról, a párviadalban pedig Walter saját szigonyát fordítja ellene.'},
  walter:{bio:'Mangus elbeszélése szerint a Cápaúr akkor is vissza tudott harapni, amikor Seneca már átdöfte az aranyszigonnyal.'},
  attendant:{bio:'A hintóban Mangus mellett ül. Egy pillanatra találkozik a tekintete Lillyével, de az asszony elfordul. Tej faluban két katona füttyögésére kell táncolnia.'},
  olivia:{bio:'Senecáról kérdezi az apját. Tej faluban a fogadó egyetlen ágya láttán végleg elfogy a türelme.'},
  heralda:{bio:'Az út elején a cipője ütemesen kopog. A fogadóban már Mimi kapaszkodik belé, amikor Olivia elviharzik.'}
};
chapterProfiles[8]={
  uther:{bio:'A fia haláláért az Ezüst Rendet okolja. Négy követ érkezik a főház helyett, és Uther már a Mágus Tanács döntését sem akarja megvárni.'},
  julianna:{name:'Julianna Thodor',bio:'Az apja azt mondja a királynak, hogy a hintója tegnap este gördült be az udvarra. Holdent mégis elküldi, hogy bizonyosodjon meg az érkezéséről.'},
  ponzo:{bio:'Uther az udvarmester beszámolójára hivatkozik, amikor Rod felhozza Noel száműzetését.'},
  seneca:{bio:'Aranyszigonnyal végzett a Cápaúrral. A főtéren hat ember magas márványszobor őrzi a párviadal emlékét.'}
};
const castById=new Map(cast.map(profile=>[profile[1],profile]));
function showCast(filter){
  castFilters.forEach((btn,i)=>btn.setAttribute('aria-pressed',i===filter));
  const profiles=chapterProfiles[filter] ?? {};
  $('#portraits').dataset.filter=filter;
  const visible=cast.map(([chapter,id,name,role],i)=>({
    chapter,id,i,
    role:profiles[id]?.role ?? role,
    name:(!filter&&id==='woundedleaf'?thoros6Profiles.woundedleaf.name:null)??(!filter&&id==="sailor"?prixy5Profiles.sailor.name:null)??profiles[id]?.name ?? (id==='julianna'&&filter===8?'Julianna Thodor':name)
  }))
    .filter(({chapter,id})=>!filter||appearances(chapter,id).includes(filter-1));
  if(filter){
    const lead=issueLink(filter-1).split('/')[1].replace(/\d+$/,'');
    const priority=c=>c.id===lead?2:Number(c.chapter===filter-1);
    visible.sort((a,b)=>priority(b)-priority(a));
  }
  $('#portraits').innerHTML=visible.map(({id,name,role,i})=>`
    <button class="portrait" data-index="${i}">
      <img src="${portraitPath(id,filter)}" alt="">
      <span><strong>${name}</strong><small>${role}</small></span>
    </button>`).join('');
}
showCast(0);
castFilters.forEach((btn,i)=>btn.onclick=()=>showCast(i));
$('#portraits').onclick=e=>{
  const btn=e.target.closest('button');
  if(!btn)return;
  const [,id]=cast[btn.dataset.index];
  openCastProfile(id,{
    filter:$('#portraits').dataset.filter,
    role:btn.querySelector('small').textContent,
    name:btn.querySelector('strong').textContent,
    portrait:btn.querySelector('img').getAttribute('src')
  });
};
function openCastProfile(id,{filter=0,name,role,portrait}={}){
  const [chapter,,baseName,baseRole,bio]=castById.get(id);
  const desc=chapterProfiles[filter]?.[id]?.bio ?? bio;
  openDetail(`<article class="profile">
    <img src="${portrait ?? portraitPath(id,filter)}" alt="">
    <div><small>${role ?? baseRole}</small><h2 id="modalName">${name ?? baseName}</h2><p>${desc}</p>
    <div class="profile-links">${appearances(chapter,id).map(i=>`<a class="gold" href="${issueLink(i)}">${icon('book')}${issueLabel(i)}</a>`).join('')}</div></div>
  </article>`);
}
const castMenu=all('.cast-menu a');
const familyRoute=castMenu[1].hash;
const renderFamilyTree=setupFamilyTrees({base:familyRoute,profiles:castById,portraitPath,openProfile:openCastProfile,issueLinks,issueLabel});
function route(){
  const mainLinks=all('body > header > nav > a');
  const [section,subpage,familyId]=location.hash.split('/');
  const index=Math.max(0,mainLinks.findIndex(a=>a.hash===section));
  const showFamilies=`${section}/${subpage}`===familyRoute;
  if(modal.open)modal.close();
  if(!$('#comic-reader').hidden)$('#comic-back').click();
  mainLinks.forEach((a,i)=>i===index?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  all('main>section').forEach((s,i)=>s.hidden=i!==index);
  castMenu.forEach((a,i)=>i===Number(showFamilies)?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  $('#cast-title').textContent=showFamilies?'Családfák':'Szereplők';
  $('#cast-profiles').hidden=showFamilies;
  $('#family-trees').hidden=!showFamilies;
  if(showFamilies)renderFamilyTree(familyId);
  else if(document.fullscreenElement?.id==='family-viewer')document.exitFullscreen();
  window.scrollTo(0,0);
}
window.addEventListener('hashchange',route);
route();
function screenLabels(){
  all('.full').forEach(el=>{
    el.hidden=!document.fullscreenEnabled;
    label(el,document.fullscreenElement?'small':'full',document.fullscreenElement?'Kilépés a teljes képernyőről':'Teljes képernyő');
  });
}
screenLabels();
document.addEventListener('fullscreenchange',screenLabels);
all('.full').forEach(el=>el.onclick=()=>{
  if(document.fullscreenElement)return document.exitFullscreen();
  if(!$('#atlas').hidden&&!$('.atlas-body').hidden)return $('#map-full').click();
  return document.documentElement.requestFullscreen();
});
