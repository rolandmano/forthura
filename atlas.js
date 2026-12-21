'use strict';
(()=>{
const charts={
  world:['Világtérkép',1536,1024,'dontos'],
  atlas:['Valestera',971,1619,'limpia'],
  north:['Észak',1774,887,'aqraba'],
  south:['Dél',1402,1122,'dontos'],
  city:['Arkanória',1000,710,'arkanoria']
};
// Koordináták a rajzok szélességének és magasságának százalékában.
const places={
  frosta:['Frosta','Az északi kontinens','A déli partokon még királyságok osztoznak. A fenyveseken túl, az Icebergek egykori földjén már törzsek élnek a jégmezők között.',{world:[6,13],atlas:[26,5],north:[8,8]},[5,0]],
  limpia:['Limpia','Valestera • Isteni Birodalom','A hegyek és a nyugati erdők fölött lebeg az Isteni Fellegvár. Itt teríti ki Rod a térképet Uther előtt, hogy időt nyerjen a háború kitöréséig.',{world:[14,24],atlas:[28,15],north:[16,48]},[7,2,5]],
  rend:['Ezüst Rend','Valestera • Ezüst Város','Limpia keleti szomszédja. A rózsaszín lombú erdők mélyén áll Ezüst Város, ahol Prixynek döntenie kell, elfogadja-e a király meghívását.',{world:[27,24],atlas:[70,18],north:[58,58]},[3,6,1]],
  soras:['Soras','Valestera • Égtorony','Az Ezüst Rendtől délre húzódó sötét hegyvonulatokon túl Rohan Fosterlick uralkodik. Saskatonái évszázadok óta harcolnak a nefilinekkel.',{world:[23,37],atlas:[65,32],north:[47,92]},[7]],
  forest:['Erdőség','Valestera • A középső vidék','Az Erdőség választja el a déli hegyeket az északi királyságoktól. Északkeleten Soras határolja. A nyugati fák között egy nagy tó öleli körül Andrua szigetét.',{world:[15,48],atlas:[36,44],south:[48,14]},[7]],
  dontos:['Dontos','Valestera • Napfészek','Anhurt Woltenger oroszlánkirály földje az Erdőségtől délre terül el. A sziklás hegyvidék keleten hosszan benyúlik a tengerbe. A déli hegygerinc mögött már az Alkony Föld kezdődik.',{world:[12,65],atlas:[45,70],south:[44,37]},[7]],
  dusk:['Alkony Föld','Valestera • Kincs Város','Dontos gerincei alatt sötét völgyeken át futnak a folyók Valestera déli partjáig. A parttól délre, a Brothos-óceánon sodródik Lavos.',{world:[14,73],atlas:[43,82],south:[38,62]},[7]],
  lavos:['Lavos','A bukott sziget • Lávakő','A főnixkirálynők vulkáni otthonát Seneca ostroma után jég zárta magába. A Brothos-óceánon sodródó szikla mélyén barlangok húzódnak.',{world:[8,88],atlas:[42,95],south:[23,92]},[0,8]],
  aqraba:['Aqraba','Islandos • Szigony Város','Valesterától északkeletre, a szigetvilág nyugati peremén uralkodik Uriel Forjd. Apja, a Cápaúr itt vívta utolsó csatáját Senecával.',{world:[43,19],atlas:[91,8],north:[81,30]},[7,8]],
  moon:['Hold-sziget','Islandos • A központi lánc','A Nap és a Hold szigete a szigetvilág közepén fekszik. A Hold szigetén soha nem ér véget az éjszaka. Aki belép, elvész a sötétben.',{world:[55,13]}],
  islands:['Islandos','A végtelen szigetvilág','Frosta és Razende között apró szigetek láncolata nyúlik el. A Robbantott-szigetekhez tartozik többek között Gyémánt, Tintacsáp és Róka is.',{world:[74,21]}],
  dead:['Holt-szigetek','Islandos • A keleti szigetek','Atlantikától északra a Csont-sziget jelzi az átjárót a Holt-szigetek felé. A feljegyzések Forthura legveszélyesebb helyeként emlegetik ezt a vidéket.',{world:[90,18]}],
  horn:['Szarvkő','Razende • Serberg','A nyugati fenyvesek között nőtt fel Lilly. Gyerekkorában a családja is a télirevalót féltette, ha nemesi kíséret érkezett a faluba.',{world:[38,66]},[8,4]],
  frost:['Fekete fagy','Razende • A Vihar Birodalom romjai','A Szarvkőtől délre húzódó földeket egy jégvarázsló pusztította el. A sötét jég alá temetett birodalom emléke még él a Lurtheák történeteiben.',{world:[46,84]},[8]],
  shinra:['Shinra','Razende • Oázis','A sivatagi szövetség fővárosa, Oázis a futóhomok fölött lebeg. Innen származik Lilly arannyal hímzett smaragdzöld selyemruhája.',{world:[55,56]},[8]],
  gulf:['Sharasy-öböl','Kalóz-tenger','A Razende és Islandos között húzódó tengerből nyílik ez a mély öböl. Mindkét partján a Shinra sivatag homokja éri el a vizet.',{world:[63,49]}],
  drogonia:['Drogonia','Razende • Drognis','A vulkanikus hegyláncokon sárkányok fészkelnek. Innen indult útnak Lisa Heart a népével, hogy új otthont találjon a főnixeknek.',{world:[76,60]},[0]],
  prikoz:['Prikoz','Razende • Pironia','A sivatag és Arkanória közötti hegyvidéken találhatók Prikoz szentélyei. Ez a tűztemplomok földje.',{world:[82,53]}],
  atlantika:['Atlantika','Razende • Virmir','Arkanóriától északra fekszik Atlantika, a kék bőrű, kopoltyús hátiszok otthona. A víz alatti fővárost, Virmirt elkerülte a környékén terjedő gombafertőzés.',{world:[85,38]}],
  arkanoria:['Arkanória','Razende • Kelet','A Helas-tenger partján magasvasút ível át a hat körzet között. A gyárak füstje megül a fekete acéltornyok között. A központi torony vörös fénye visszaverődik a kikötő olajos vizén. A déli peremen húzódnak a rabszolganegyedek.',{world:[93.25,43.2],city:[57,40]}],
  armiz:['Armiz','Razende • Sarosnia','A keleti hegység déli oldalán, Arkanória alatt élnek a Légtemplom őrzői. Partjaik előtt a Szabad-óceán hullámzik.',{world:[94,70]}]
};
const section=$('#atlas'), frame=$('#map-window'), image=$('#terrain'), pins=$('#map-pins'), select=$('#place');
const limit=(v,min,max)=>Math.min(max,Math.max(min,v));
let chart,place,ids,zoom=1,x=0,y=0,width,height,labels=true;
const file=id=>capitals[id]?'atlas/capitals/'+id+'.webp'+(['virmir','kincs'].includes(id)?'?v=2':''):'atlas/'+id+'.webp?v=7';
const tiles=$('#terrain-tiles');
const styleButton=$('#map-style'),motionButton=$('#map-motion');
const wind=$('#map-wind');
let vector=false,motion=!matchMedia('(prefers-reduced-motion: reduce)').matches;
const isVector=()=>vector&&regionalKeys.includes(chart);
function showTerrain(){
  const regional=regionalKeys.includes(chart),active=isVector();
  section.dataset.vector=active;
  styleButton.hidden=!regional;
  styleButton.setAttribute('aria-pressed',active);
  styleButton.querySelector('span').textContent=active?'Vektoros':'Festett';
  styleButton.title=active?'Váltás festett térképre':'Váltás vektoros térképre';
  motionButton.hidden=!active;
  wind.style.display=active?'block':'none';
  if(active&&wind.dataset.chart!==chart){
    wind.dataset.chart=chart;
    wind.setAttribute('viewBox','0 0 '+charts[chart][1]+' '+charts[chart][2]);
    wind.innerHTML=atlasMotion.defs+atlasMotion[chart];
  }
  updateMotion();
  tiles.replaceChildren();
  image.src=active?'atlas/'+chart+'.svg?v=4':file(chart);
  image.alt=charts[chart][0]+(active?' – vektoros térkép':regional?' – festett domborzati térkép':' – részletes várostérkép');
}
function updateMotion(){
  wind.classList.toggle('paused',!motion);
  const suffix=motion||!isVector()?'':'#still';
  for(const badge of pins.querySelectorAll('.shield')){
    const src=badge.getAttribute('src');
    const next=src.split('#')[0]+suffix;
    if(src!==next)badge.src=next;
  }
  const action=motion?'Animáció szüneteltetése':'Animáció indítása';
  motionButton.title=action+' (M)';
  motionButton.setAttribute('aria-label',action);
  motionButton.querySelector('path').setAttribute('d',motion?'M6 4h4v16H6zM14 4h4v16h-4z':'M6 3l15 9-15 9z');
}
styleButton.onclick=()=>{
  vector=!vector;
  showTerrain();
  measurePins();
  draw();
};
motionButton.onclick=()=>{
  motion=!motion;
  updateMotion();
};
// A festett világtérképen a jel az adott épület mellé kerül.
// A koordináták a rajz 1536 × 1024-es rendszerében értendők.
const paintedAnchors=new Map(Object.entries({
  'Jégszarv':[125,100],'Fagyalja-város':[154,62],'Fagyváros':[64,141],
  'Isteni Fellegvár':[248,129],'Limpia völgy':[175,229],'Télkikötő':[273,176],
  'Limpia':[232,257],'Büszke vár':[243,204],'Rózsa kikötő':[325,182],
  'Ezüst Város':[467,234],'Égtorony':[414,334],'Vörös vár':[334,660],
  'Napfészek':[98,628],'Kincs Város':[248,777],'Lávakő':[153,902],
  'Szigony Város':[633,370],'Gyöngyváros':[675,208],'Kalózváros':[1148,219],
  'Hollók temploma':[551,471],'Serberg':[580,770],'Emlékvár':[547,810],
  'Oázis':[872,550],'Sharasy-öböl':[977,556],'Virmir':[1200,380],
  'Drognis':[1190,497],'Pironia':[1295,579],'Légtemplom':[1476,599],
  'Sarosnia':[1400,701],'Főváros':[1446,492],'Törp város':[1205,643]
}).map(([name,[u,v]])=>[name,[u/15.36,v/10.24]]));
const localAnchors={
  atlas:{
    'Jégszarv':[234,92],'Fagyalja-város':[365,53],'Isteni Fellegvár':[366,183],
    'Limpia völgy':[240,280],'Télkikötő':[208,228],'Ezüst Város':[715,320],
    'Égtorony':[689,485],'Andrua falu':[320,577],'Arthuria vára':[422,666],
    'Théba királyi vár':[284,756],'Ladybug vára':[394,794],'Dér kikötő':[571,790],
    'Észak-Zaruja város':[155,685],'Dél-Zaruja város':[157,781],
    'Vörös vár':[531,924],'Napfészek':[123,1034],'Tigris vár':[509,1153],
    'Kincs Város':[310,1396],'Lávakő':[412,1575]
  },
  north:{
    'Jégszarv':[100,100],'Fagyalja-város':[337,81],'Isteni Fellegvár':[269,188],
    'Limpia völgy':[162,314],'Rhéna vára':[322,499],'Két torony':[326,653],
    'Végvár':[456,709],'Égtorony':[1051,714],'Ezüst Város':[1077,506],
    'Gyöngyváros':[1435,236],'Fényalja kikötő':[1481,331]
  },
  south:{
    'Napfészek':[178,271],'Tükörtó vára':[544,282],'Tükörtó':[526,290],
    'Hínárvár':[618,252],'Vörös vár':[900,198],'Párduc kikötő':[961,309],
    'Oroszlán kikötő':[992,646],'Kincs Város':[395,814],'Lávakő':[308,1060]
  }
};
function where(id){
  const [name,,,coords]=places[id];
  if(isVector()||!coords[chart])return coords[chart];
  if(chart==='world')return paintedAnchors.get(name)||coords.world;
  const point=localAnchors[chart]?.[name];
  return point?[100*point[0]/charts[chart][1],100*point[1]/charts[chart][2]]:coords[chart];
}
const mainIds=Object.keys(places);
const details=new Map();
const regionName=id=>places[id]?.[0]||({sea:'Tengerek és óceánok',land:'Földrészek'})[id];
for(const [index,[region,name,kind,coords]] of atlasDetails.entries()){
  const id='loc'+index;
  const subtitle=regionName(region)+(kind==='old'?' • Korábbi világtérkép':'');
  places[id]=[name,subtitle,'',coords,places[region]?.[4]];
  details.set(id,{region,kind});
}

places.volumber=['Ginerva otthona','Frosta • Volumber család','A sötét téglavár az északi fenyvesek szélén áll. Ginerva apja, a Volumber család feje a Jégkirály nevében kormányozza ezt a vidéket.',{world:[11.4,5.1],atlas:[33.6,3.2],north:[16.4,7.8]},[5]];
details.set('volumber',{region:'frosta',kind:'point'});

// A meglévő helyekhez kötjük a városlapokat, hogy a világtérkép és a címer ugyanoda vezessen.
const cityKeys=[...Object.keys(capitals),'city'];
const cityFor=new Map([['arkanoria','city']]);
const regionCities=new Map();
const localSites=new Set();
for(const [key,[title,anchor,region,u,v,intro,points]] of Object.entries(capitals)){
  const center=Object.keys(places).find(id=>places[id][0]===anchor);
  charts[key]=[title,key==='volgy'?4:3,key==='volgy'?3:2,center];
  places[center][3][key]=[u,v];
  places[center][2]=intro;
  cityFor.set(center,key);
  if(!regionCities.has(region))regionCities.set(region,[]);
  regionCities.get(region).push(key);
  points.forEach(([name,a,b],i)=>{
    const id=key+'-'+i;
    const street=key==='volgy'&&i>=8;
    places[id]=[name,title+(key==='volgy'?(street?' • Utca':' • Városrész'):''),'',{[key]:[a,b]},places[region][4]];
    details.set(id,{region:center,kind:street?'street':key==='volgy'?'district':'point'});
    localSites.add(id);
    cityFor.set(id,key);
  });
}
for(const id of details.keys())if(places[id][3].city)cityFor.set(id,'city');
const regionalKeys=['world','atlas','north','south'];
const byName=(a,b)=>places[a][0].localeCompare(places[b][0],'hu');
const detailIds=[...details.keys()].sort(byName);
const crest=id=>localSites.has(id)?undefined:cityCrests[places[id][0]];
const shield=(id,still=false)=>`<img class="shield" alt="" draggable="false" src="crests/${crest(id)}.svg?v=3${still?'#still':''}">`;
const crested=detailIds.filter(crest).sort((a,b)=>idName(a).localeCompare(idName(b),'hu'));
const gallery=$('#crest-gallery');
const allIds=[...mainIds,...detailIds];
const groupName=id=>details.has(id)?regionName(details.get(id).region):'Áttekintés';
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'');
const terms=new Map(allIds.map(id=>[id,normalize(places[id][0])]));
const level={star:1,point:2,area:3,old:4,crest:1,district:0,street:3};
const search=$('#find-place'),results=$('#place-results');
const maxZoom=24;
let visiblePins=new Set(),sizes=new Map();
function makeList(){
  const groups=new Map();
  for(const id of ids){
    const name=groupName(id);
    if(!groups.has(name))groups.set(name,[]);
    groups.get(name).push(id);
  }
  ids=[...groups.values()].flat();
  select.innerHTML=[...groups].map(([group,members])=>`<optgroup label="${group}">${members.map(id=>`<option value="${id}">${places[id][0]}</option>`).join('')}</optgroup>`).join('');
}
function findPlaces(){
  gallery.setAttribute('aria-expanded','false');
  results.classList.remove('gallery');
  const query=normalize(search.value);
  const q=({harmatsag:'harmatsav',fustfentsik:'fustfensik',senecautca:'senecautja',szarnutca:'szarnyutca',meredyutja:'meredyutca',jegszav:'jegszarv',bajnosutca:'bajnokutca'})[query]||query;
  if(!q){results.hidden=true;return}
  const rank=id=>terms.get(id)===q?0:terms.get(id).startsWith(q)?1:2;
  const found=allIds.filter(id=>terms.get(id).includes(q)).sort((a,b)=>rank(a)-rank(b)||byName(a,b));
  results.innerHTML=found.length?found.map(id=>`<button data-target="${id}">${places[id][0]}<small>${places[id][1]}</small></button>`).join(''):'<p>Nincs ilyen helynév.</p>';
  results.hidden=false;
  results.scrollTop=0;
}
gallery.onclick=()=>{
  if(!results.hidden&&results.classList.contains('gallery')){closeResults();return}
  search.value='';
  gallery.setAttribute('aria-expanded','true');
  results.classList.add('gallery');
  results.innerHTML='<strong>Városi címerek</strong>'+crested.map(id=>
    `<button data-target="${id}" title="${places[id][1]}">${shield(id)}${idName(id)}</button>`).join('');
  results.hidden=false;
  results.scrollTop=0;
};
function idName(id){return crest(id)==='cyber'?'Arkanória':places[id][0]}
function closeResults(){
  results.hidden=true;
  gallery.setAttribute('aria-expanded','false');
}
function goTo(id,fromSearch=false){
  closeResults();
  search.value='';
  if(fromSearch&&cityFor.has(id)){
    load(cityFor.get(id));
    zoom=1;
  }else if(fromSearch&&details.has(id)){
    const coords=places[id][3];
    const target=id==='volumber'&&coords[chart]?chart:['city','north','south','atlas','world'].find(k=>coords[k]);
    if(target!==chart)load(target);
    zoom=1;
  }else if(!where(id))load('world');
  if(!labels)$('#map-labels').click();
  choose(id,true);
  frame.focus({preventScroll:true});
  if(frame.getBoundingClientRect().top<0)frame.scrollIntoView({block:'center'});
}
search.oninput=search.onfocus=findPlaces;
results.onclick=e=>{
  const item=e.target.closest('button');
  if(item)goTo(item.dataset.target,true);
};
$('.map-search').onkeydown=e=>{
  const first=results.querySelector('button');
  if(e.key==='Escape'){closeResults();search.value='';search.focus();return}
  if(results.hidden||!first)return;
  if(e.key==='Enter'&&e.target===search){e.preventDefault();first.click()}
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){
    e.preventDefault();
    const next=e.key==='ArrowDown'?(e.target===search?first:e.target.nextElementSibling):(e.target===search?results.lastElementChild:e.target.previousElementSibling);
    (next?.tagName==='BUTTON'?next:search).focus();
  }
};
for(const event of ['pointerdown','focusin'])document.addEventListener(event,e=>{
  if(!e.target.closest('.map-search'))closeResults();
});
function nearby(id){
  const [u,v]=where(id),[,w,h]=charts[chart];
  const distance=key=>{
    const [a,b]=where(key);
    return Math.hypot((a-u)*w,(b-v)*h);
  };
  const region=details.get(id).region;
  const close=ids.filter(key=>key!==id&&details.get(key)?.region===region&&details.get(key).kind!=='old')
    .sort((a,b)=>distance(a)-distance(b)).slice(0,3);
  return (places[region]?`<button class="parent-place" data-target="${region}">${icon('map')}${places[region][0]}</button>`:'')+
    (close.length?`<div class="nearby"><small>A közelben</small>${close.map(key=>`<button data-target="${key}">${places[key][0]}${icon('right')}</button>`).join('')}</div>`:'');
}
const tabs=$('#charts');
const cityShelf=$('#city-shelf'),arms=$('#arms'),cityNav=$('#city-nav');
const cities=$('#city-picker');
let currentShield=crested.find(id=>crest(id)==='wreath');
const cityBadge=key=>key==='city'?crested.find(id=>crest(id)==='cyber'):charts[key][3];
const cityRegion=key=>key==='city'?'Razende':places[cityBadge(key)][1];
const cityName=key=>charts[key][0];
const jumpToAtlas=()=>section.scrollIntoView({block:'start'});
tabs.innerHTML=regionalKeys.map(id=>`<button data-chart="${id}">${charts[id][0]}</button>`).join('')+
  '<button data-chart="cities">Városok</button><button data-chart="arms">Címerek</button>';
function switchPage(key){
  closeResults();
  const isCity=cityKeys.includes(key);
  section.dataset.map=key;
  section.classList.toggle('city-mode',isCity);
  $('.atlas-body').hidden=key==='arms'||key==='cities';
  cityShelf.hidden=key!=='cities';
  arms.hidden=key!=='arms';
  cityNav.hidden=!isCity;
  if(isCity)cities.value=key;
  all('#charts button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.chart===(isCity?'cities':key)));
}
tabs.onclick=e=>{
  const key=e.target.dataset.chart;
  if(key==='arms')openArms(!arms.hidden?currentShield:cityFor.has(place)?cityBadge(cityFor.get(place)):crest(place)?place:currentShield);
  else if(key==='cities')switchPage(key);
  else if(key)load(key);
};
cities.innerHTML=cityKeys.map(key=>`<option value="${key}">${cityName(key)}</option>`).join('');
cities.onchange=()=>load(cities.value);
cityNav.onclick=e=>{
  const b=e.target.closest('button');
  if(!b)return;
  if(!b.dataset.delta)switchPage('cities');
  else load(cityKeys[(cityKeys.indexOf(chart)+Number(b.dataset.delta)+cityKeys.length)%cityKeys.length]);
};
cityShelf.innerHTML=cityKeys.map(key=>`<button class="city-cover" data-city="${key}">
  <img loading="lazy" src="${file(key)}" alt="">
  <span>${shield(cityBadge(key))}<span><small>${cityRegion(key)}</small><b>${cityName(key)}</b></span>${icon('right')}</span>
</button>`).join('');
cityShelf.onclick=e=>{
  const btn=e.target.closest('[data-city]');
  if(btn){load(btn.dataset.city);jumpToAtlas()}
};
const roll=$('#arm-roll'),stage=$('#arm-stage');
roll.innerHTML=crested.map(id=>`<button data-shield="${id}">${shield(id)}<span>${idName(id)}</span></button>`).join('');
function showShield(id){
  currentShield=id;
  const [,region,,coords]=places[id];
  const key=cityFor.get(id)||Object.keys(coords).at(-1);
  const number=crested.indexOf(id)+1;
  stage.style.setProperty('--scene','url('+file(key)+')');
  stage.innerHTML=`
    <div class="arm-caption"><small>${region}</small><h2>${idName(id)}</h2></div>
    <button class="arm-piece" aria-label="Címer nagyítása" title="Címer nagyítása">${shield(id)}${icon('zoomIn')}</button>
    <div class="arm-bottom">
      <span>${pad(number)} / ${crested.length}</span>
      <button id="arm-link">${icon('map')}${cityFor.has(id)?'Várostérkép':'Hely a térképen'} ${icon('right')}</button>
    </div>`;
  $('#arm-link').onclick=()=>{
    if(cityFor.has(id))load(key);
    else {load(key);choose(id,true)}
    jumpToAtlas();
  };
  all('#arm-roll button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.shield===id));
}
function openArms(id){
  switchPage('arms');
  showShield(id);
  jumpToAtlas();
  const active=roll.querySelector('[aria-pressed=true]');
  roll.scrollTop=active.offsetTop-20;
}
function cycleShield(dir){
  showShield(crested[(crested.indexOf(currentShield)+crested.length+dir)%crested.length]);
  const active=roll.querySelector('[aria-pressed=true]');
  if(active.offsetTop<roll.scrollTop||active.offsetTop+active.offsetHeight>roll.scrollTop+roll.clientHeight)
    roll.scrollTop=active.offsetTop-roll.clientHeight/3;
}
$('#arm-prev').onclick=()=>cycleShield(-1);
$('#arm-next').onclick=()=>cycleShield(1);
roll.onclick=e=>{
  const btn=e.target.closest('button');
  if(btn){
    showShield(btn.dataset.shield);
    if(matchMedia('(max-width:850px)').matches)jumpToAtlas();
  }
};
const armDialog=$('#arm-dialog');
armDialog.innerHTML=`
  <button class="round" aria-label="Bezárás">${icon('close')}</button>
  <button class="round" data-step="-1" aria-label="Előző címer">${icon('left')}</button>
  <button class="round" data-step="1" aria-label="Következő címer">${icon('right')}</button>
  <div aria-live="polite"></div>`;
function enlargeShield(step=0){
  if(step)cycleShield(step);
  armDialog.querySelector('div').innerHTML=shield(currentShield)+'<h2>'+idName(currentShield)+'</h2>';
  if(!armDialog.open)armDialog.showModal();
}
stage.onclick=e=>{if(e.target.closest('.arm-piece'))enlargeShield()};
armDialog.onkeydown=e=>{
  if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
  e.preventDefault();
  enlargeShield(e.key==='ArrowRight'?1:-1);
};
armDialog.onclick=e=>{
  const step=e.target.closest('[data-step]');
  if(step)enlargeShield(Number(step.dataset.step));
  else armDialog.close();
};
armDialog.onclose=()=>stage.querySelector('.arm-piece').focus({preventScroll:true});
function load(key){
  chart=key;
  switchPage(key);
  const first=charts[key][3];
  showTerrain();
  ids=allIds.filter(where);
  if(capitals[key])ids.sort((a,b)=>a===first?-1:b===first?1:0);
  makeList();
  pins.innerHTML=ids.map(id=>`<button class="map-pin" data-id="${id}" data-kind="${crest(id)?'crest':details.get(id)?.kind||'region'}" aria-label="${places[id][0]}"><span>${places[id][0]}</span>${crest(id)?shield(id,isVector()&&!motion):''}</button>`).join('');
  for(const el of pins.children)el.priority=level[el.dataset.kind]||0;
  measurePins();
  visiblePins.clear();
  x=y=0;zoom=1;
  const keep=!capitals[key]&&ids.includes(place);
  choose(keep?place:first,keep&&details.has(place));
}
function choose(id,focus=false){
  place=id;
  select.value=id;
  const [title,subtitle,description,coords,stories=[]]=places[id];
  const [u,v]=where(id);
  const local=capitals[chart],city=cityFor.get(id);
  const center=local&&charts[chart][3];
  const titleCrest=crest(id)?id:local?center:city?cityBadge(city):null;
  const backing=local?chart:city||chart;
  const preview=city?'center':chart==='world'&&id==='frosta'?'0% 0%':`${u}% ${v}%`;
  const links=stories.map(i=>`<a href="${issueLink(i)}">${icon('book')}${issueLabel(i)} ${icon('right')}</a>`).join('');
  const related=crest(id)==='sky'?['sarosnia']:regionCities.get(id)||[];
  const other=Object.keys(coords).filter(k=>k!==chart&&!capitals[k]);
  const destinations=[...new Set([city,...related,...(local&&local[2]==='limpia'?['volgy','fellegvar']:[])])].filter(k=>k&&k!==chart&&capitals[k]);
  const routes=destinations.map(k=>'<button class="local-link" data-go="'+k+'">'+icon('map')+cityName(k)+'</button>').join('');
  const armLink=titleCrest?'<button data-emblem="'+titleCrest+'">Címer '+icon('right')+'</button>':'';
  $('#place-detail').innerHTML=`
    <div class="location-art${city?' neon':''}" style="background-image:url(${file(backing)});background-position:${preview}">
      ${titleCrest?'<button class="see-arms" data-emblem="'+titleCrest+'" aria-label="Címer megnyitása">'+shield(titleCrest)+'</button>':''}
      <h2>${title}</h2>
    </div>
    <div class="place-text">
      <small>${subtitle}</small>
      ${routes?'<div class="other-charts">'+routes+'</div>':''}
      ${description?'<p>'+description+'</p>':nearby(id)}
      ${links?'<div class="place-links">'+links+'</div>':''}
      ${(other.length||armLink)?'<div class="other-charts">'+armLink+other.map(k=>'<button data-go="'+k+'">'+icon('map')+(k==='city'?'Várostérkép':charts[k][0])+'</button>').join('')+'</div>':''}
    </div>`;
  if(focus){
    const [,w,h]=charts[chart];
    const fit=Math.min(frame.clientWidth/w,frame.clientHeight/h);
    if(chart==='world'&&!isVector()&&id==='limpia'){
      // A lebegő várost és a völgyet együtt mutassuk keskeny képernyőn is.
      const scale=Math.min(3,frame.clientWidth/230,frame.clientHeight/218);
      zoom=limit(scale/fit,1,maxZoom);
      x=(w/2-194)*fit*zoom;
      y=(h/2-175)*fit*zoom;
      draw();
      return;
    }
    if(capitals[chart]&&localSites.has(id)){
      zoom=limit(Math.max(zoom,1150/(w*fit)),1,maxZoom);
    }else if(!capitals[chart]&&details.has(id)){
      const target={world:3450,atlas:1590,north:1780,south:1600,city:945}[chart];
      zoom=limit(Math.max(zoom,target/(w*fit)),1,maxZoom);
    }
    x=(.5-u/100)*w*fit*zoom;
    y=(.5-v/100)*h*fit*zoom;
  }
  draw();
}
$('#place-detail').onclick=e=>{
  const emblem=e.target.closest('[data-emblem]');
  if(emblem)return openArms(emblem.dataset.emblem);
  const jump=e.target.closest('[data-target]');
  if(jump)return goTo(jump.dataset.target);
  const btn=e.target.closest('[data-go]');
  if(btn)load(btn.dataset.go);
};
select.onchange=()=>choose(select.value,true);
$('#place-prev').onclick=()=>choose(ids[(ids.indexOf(place)+ids.length-1)%ids.length],true);
$('#place-next').onclick=()=>choose(ids[(ids.indexOf(place)+1)%ids.length],true);

function measurePins(){
  sizes.clear();
  for(const el of pins.children){
    const tag=el.firstChild;
    sizes.set(el.dataset.id,[tag.offsetWidth,tag.offsetHeight]);
  }
}
// A négy térképlap 6× felbontású csempéi egy-egy 256×256-os térképrészletet fednek le.
// Jobbra és lefelé egy képpont az átfedés a kerekítési hézagok ellen.
function drawTiles(left,top,scale,W,H,iw,ih){
  if(isVector()||!regionalKeys.includes(chart)||scale*window.devicePixelRatio<=1.8){
    if(tiles.childElementCount)tiles.replaceChildren();
    return;
  }
  tiles.style.width=image.style.width;
  tiles.style.height=image.style.height;
  tiles.style.transform=image.style.transform;
  const size=256;
  const startX=Math.max(0,Math.floor(-left/scale/size))*size;
  const startY=Math.max(0,Math.floor(-top/scale/size))*size;
  const endX=Math.min(iw,(W-left)/scale),endY=Math.min(ih,(H-top)/scale);
  const old=new Map([...tiles.children].map(tile=>[tile.dataset.key,tile]));
  for(let y=startY;y<endY;y+=size){
    for(let x=startX;x<endX;x+=size){
      const key=x/size+'-'+y/size;
      if(old.delete(key))continue;
      const tile=new Image();
      tile.alt='';
      tile.draggable=false;
      tile.decoding='async';
      tile.dataset.key=key;
      tile.style.left=x*100/iw+'%';
      tile.style.top=y*100/ih+'%';
      tile.style.width=Math.min(size+1,iw-x)*100/iw+'%';
      tile.style.height=Math.min(size+1,ih-y)*100/ih+'%';
      tile.onerror=()=>tile.hidden=true;
      tile.src='atlas/hd/'+chart+'/'+key+'.webp?v=4';
      tiles.append(tile);
    }
  }
  for(const tile of old.values())tile.remove();
}

// Az országréteg saját feliratokat használ. Nagyításkor a szokásos jelölők térnek vissza.
const countries=$('#map-countries'),borderButton=$('#map-borders'),hint=$('#map-hint');
const originalHint=hint.textContent;
let borders=false;
function drawCountries(){
  const regional=regionalKeys.includes(chart);
  const overview=regional&&borders&&zoom===1;
  borderButton.hidden=!regional;
  countries.hidden=!overview;
  const message=!regional||!borders?originalHint:overview?'Válassz országot a térképen':'Országhatárok 100%-os nézetben';
  if(hint.textContent!==message)hint.textContent=message;
  if(!overview)return false;
  const mode=isVector()?'vector':'paint';
  const [,w,h]=charts[chart];
  if(countries.dataset.source!==chart+mode){
    const data=atlasBorders.layers[chart];
    const regions=Object.entries(data.regions);
    const paths=regions.map(([id,[,,points]])=>
      `<polygon data-country="${id}" points="${points}" fill="${atlasBorders.palettes[id]}"/>`).join('');
    const names=regions.map(([id,[u,v]])=>
      `<button type="button" data-country="${id}" style="left:${u*100/w}%;top:${v*100/h}%;--realm:${atlasBorders.palettes[id]}">${places[id][0]}</button>`).join('');
    countries.innerHTML=`<svg aria-hidden="true" viewBox="0 0 ${w} ${h}">
      <defs><clipPath id="realm-land"><path d="${data[mode]}" clip-rule="evenodd"/></clipPath></defs>
      <g clip-path="url(#realm-land)">${paths}</g>
    </svg>${names}`;
    countries.dataset.source=chart+mode;
  }
  countries.style.width=image.style.width;
  countries.style.height=image.style.height;
  countries.style.transform=image.style.transform;
  countries.style.fontSize=limit(width/(chart==='atlas'?22:62),chart==='world'?8:10,18)+'px';
  const current=details.get(place)?.region||place;
  for(const item of countries.querySelectorAll('[data-country]')){
    const selected=item.dataset.country===current;
    item.classList.toggle('chosen',selected);
    if(item.tagName==='BUTTON'){
      item.hidden=!labels;
      item.setAttribute('aria-pressed',selected);
    }
  }
  return true;
}
countries.onclick=e=>{
  const id=e.target.dataset.country;
  if(id&&(!moved||!e.detail))choose(id);
};
borderButton.onclick=()=>{
  borders=!borders;
  borderButton.setAttribute('aria-pressed',borders);
  if(borders&&zoom!==1)zoomAt(1);
  else draw();
};
function draw(){
  if(!chart||section.hidden||$('.atlas-body').hidden)return;
  const W=frame.clientWidth,H=frame.clientHeight,[,iw,ih]=charts[chart];
  if(!W||!H)return;
  const scale=Math.min(W/iw,H/ih)*zoom;
  width=iw*scale;height=ih*scale;
  const dx=Math.max(0,(width-W)/2),dy=Math.max(0,(height-H)/2);
  x=limit(x,-dx,dx);y=limit(y,-dy,dy);
  const left=(W-width)/2+x,top=(H-height)/2+y;
  image.style.width=width+'px';image.style.height=height+'px';
  image.style.transform='translate('+left+'px,'+top+'px)';
  if(isVector()){
    wind.style.width=image.style.width;
    wind.style.height=image.style.height;
    wind.style.transform=image.style.transform;
  }
  drawTiles(left,top,scale,W,H,iw,ih);
  const showingCountries=drawCountries();
  $('#scale').value=Math.round(zoom*100)+'%';
  $('#map-in').disabled=zoom>=maxZoom;
  $('#map-out').disabled=zoom<=1;
  // A kisebb nevekhez a rajz képernyőn elfoglalt mérete is számít.
  const extent=width*(({world:1,atlas:2.55,north:3.3,south:2.5,city:13,volgy:3.35})[chart]||8);
  const paintedWorld=chart==='world'&&!isVector();
  const thresholds=paintedWorld?[0,1600,3700,5350,7100]:[0,1350,2280,3350,5300];
  // A feliratok hagyják szabadon a Fellegvárat, a vízeséseket és a Völgyet.
  const protectedArt=paintedWorld?[[150,83,238,176],[171,171,221,222],[146,15,201,49],[209,716,286,761],[1434,361,1464,455]].map(
    ([l,t,r,b])=>[left+l*scale,top+t*scale,left+r*scale,top+b*scale]
  ):[];
  const candidates=[],taken=[];
  const now=new Set();
  if(labels&&!showingCountries)for(const el of pins.children){
    const id=el.dataset.id,priority=el.priority;
    const minExtent=isVector()&&el.dataset.kind==='crest'?920:thresholds[priority];
    if(id!==place&&extent<minExtent)continue;
    const [u,v]=where(id),X=left+width*u/100,Y=top+height*v/100;
    if(X<0||X>W||Y<0||Y>H)continue;
    candidates.push({el,id,X,Y,r:crest(id)?18:8,rank:id===place?-1:priority});
  }
  candidates.sort((a,b)=>a.rank-b.rank);
  // Előbb a régiók nevét helyezzük el, majd a szabadon maradt területre a címereket.
  const groups=isVector()?[candidates.filter(p=>p.rank<=0),candidates.filter(p=>p.rank>0)]:[candidates];
  for(const group of groups){
    const points=[];
    for(const p of group){
      const {X,Y,r}=p;
      if(taken.some(([l,t,right,b])=>X-r<right&&X+r>l&&Y-r<b&&Y+r>t))continue;
      points.push(p);
      taken.push([X-r,Y-r,X+r,Y+r]);
    }
    for(const point of points)showPin(point);
  }
  function showPin({el,id,X,Y,rank,r}){
    const tag=el.firstChild;
    const [w,h]=sizes.get(id);
    const gap=r+4;
    const positions=[[-w/2,-h-gap],[-w/2,gap],[gap,-h/2],[-w-gap,-h/2]];
    if(id==='volumber')positions.unshift([gap,gap],[-w-gap,gap]);
    if(paintedWorld&&crest(id)==='wreath')positions.unshift([gap,-h/2]);
    if(chart==='world'&&id==='frosta')positions.unshift([limit(width*.037,14,48),-h/2]);
    let offset;
    for(const [a,b] of positions){
      const l=limit(X+a,3,W-w-3),t=limit(Y+b,3,H-h-3);
      if(protectedArt.some(([x0,y0,x1,y1])=>l<x1&&l+w>x0&&t<y1&&t+h>y0))continue;
      if(taken.some(([l0,t0,r0,b0])=>l<r0&&l+w>l0&&t<b0&&t+h>t0))continue;
      offset=[l-X,t-Y];
      taken.push([l-3,t-3,l+w+3,t+h+3]);break;
    }
    if(!offset&&id===place)offset=[limit(X-w/2,3,W-w-3)-X,Y>h+gap?-h-gap:gap];
    if(!offset&&rank>0&&zoom<maxZoom&&!crest(id))return;
    el.style.transform='translate('+X+'px,'+Y+'px)';
    el.setAttribute('aria-pressed',id===place);
    el.classList.add('visible');
    tag.style.visibility=offset?'visible':'hidden';
    if(offset)tag.style.transform='translate('+offset[0]+'px,'+offset[1]+'px)';
    now.add(el);
  }
  for(const el of visiblePins)if(!now.has(el)){
    el.classList.remove('visible');
    el.firstChild.style.visibility='hidden';
  }
  visiblePins=now;
}
function zoomAt(s,cx=0,cy=0){
  const next=limit(s,1,maxZoom);
  x=cx+(x-cx)*next/zoom;y=cy+(y-cy)*next/zoom;
  zoom=next;draw();
}
function zoomIn(){
  // A szélen kiválasztott hely maradjon a képernyőn a gombos nagyításnál is.
  if(details.has(place)&&pins.querySelector('.map-pin.visible[aria-pressed=true]')){
    const [u,v]=where(place);
    x=width*(.5-u/100);
    y=height*(.5-v/100);
    zoomAt(zoom*1.5);
  }else zoomAt(zoom*1.5);
}
$('#map-in').onclick=zoomIn;
$('#map-out').onclick=()=>zoomAt(zoom/1.5);
$('#map-home').onclick=()=>zoomAt(1);
$('#map-labels').onclick=e=>{
  labels=!labels;
  e.currentTarget.setAttribute('aria-pressed',labels);
  draw();
};
const point=e=>{
  const r=frame.getBoundingClientRect();
  return [e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2];
};
frame.addEventListener('wheel',e=>{
  if(e.ctrlKey||e.metaKey)return;
  e.preventDefault();
  zoomAt(zoom*Math.exp(-limit(e.deltaY*(e.deltaMode?20:1),-180,180)*.002),...point(e));
},{passive:false});
frame.onkeydown=e=>{
  if(e.ctrlKey||e.metaKey||e.altKey)return;
  switch(e.key){
    case 'ArrowLeft':x+=65;break;
    case 'ArrowRight':x-=65;break;
    case 'ArrowUp':y+=65;break;
    case 'ArrowDown':y-=65;break;
    case '+':case '=':zoomIn();break;
    case '-':zoomAt(zoom/1.5);break;
    case 'Home':zoomAt(1);break;
    default:return;
  }
  e.preventDefault();draw();
};
const fingers=new Map();
let moved=false,start;
function gesture(){
  const [a,b]=fingers.values();
  return b?[(a[0]+b[0])/2,(a[1]+b[1])/2,Math.hypot(a[0]-b[0],a[1]-b[1])]:[...a,0];
}
frame.onpointerdown=e=>{
  if(e.button!==0)return;
  if(!fingers.size){moved=false;start=point(e)}
  else moved=true;
  fingers.set(e.pointerId,point(e));
  e.target.setPointerCapture(e.pointerId);
};
frame.onpointermove=e=>{
  if(!fingers.has(e.pointerId))return;
  const [a,b,d]=gesture();
  fingers.set(e.pointerId,point(e));
  const [u,v,z]=gesture();
  if(Math.hypot(u-start[0],v-start[1])>4)moved=true;
  if(!moved)return;
  x+=u-a;y+=v-b;
  zoomAt(d&&z?zoom*z/d:zoom,u,v);
};
frame.onlostpointercapture=frame.onpointercancel=frame.onpointerup=e=>fingers.delete(e.pointerId);
pins.onclick=e=>{
  const pin=e.target.closest('button');
  if(pin&&(!moved||!e.detail))choose(pin.dataset.id,chart==='world'&&!isVector()&&pin.dataset.id==='limpia'&&zoom===1);
};
// A külön térképnézetben a keret az egyetlen látható elem.
let alone=false,native=false,lastTap,returnFocus,previousView;
function showOnlyMap(){
  if(alone||section.hidden)return;
  alone=true;
  previousView={zoom,x,y,width,height,place};
  returnFocus=document.activeElement;
  document.body.classList.add('map-only');
  for(const el of all('header,.atlas-head,#city-nav,#map-info,.map-tools'))el.inert=true;
  frame.focus({preventScroll:true});
  const W=frame.clientWidth,H=frame.clientHeight,[,iw,ih]=charts[chart];
  const fit=Math.min(W/iw,H/ih);
  const [u,v]=where(place);
  const cx=zoom===1?u/100:.5-x/width,cy=zoom===1?v/100:.5-y/height;
  if(!borders||zoom!==1)zoom=limit(Math.max(zoom,Math.max(W/iw,H/ih)/fit),1,maxZoom);
  x=(.5-cx)*iw*fit*zoom;y=(.5-cy)*ih*fit*zoom;
  draw();
  if(document.fullscreenEnabled&&frame.requestFullscreen){
    frame.requestFullscreen({navigationUI:'hide'}).then(()=>{
      if(!alone&&document.fullscreenElement===frame)document.exitFullscreen();
      else native=true;
    }).catch(()=>{ /* A böngészőablakot kitöltő nézet aktív marad. */ });
  }
}
function leaveMap(){
  if(!alone)return;
  alone=native=false;lastTap=null;lastExit=performance.now();
  document.body.classList.remove('map-only');
  for(const el of all('header,.atlas-head,#city-nav,#map-info,.map-tools'))el.inert=false;
  if(document.fullscreenElement===frame)document.exitFullscreen().catch(()=>{});
  if(previousView.place===place){
    ({zoom,x,y,width,height}=previousView);
  }else{
    zoom=1;x=y=0;
    draw();
    choose(place,true);
  }
  if(!section.hidden)returnFocus?.focus({preventScroll:true});
  draw();
}
$('#map-full').onclick=showOnlyMap;
document.addEventListener('fullscreenchange',()=>{
  if(native&&document.fullscreenElement!==frame)leaveMap();
});
document.addEventListener('keydown',e=>{
  if(section.hidden||e.altKey||e.ctrlKey||e.metaKey||e.target.matches('input,select'))return;
  if(armDialog.open)return;
  if(!arms.hidden&&['ArrowLeft','ArrowRight'].includes(e.key)){
    e.preventDefault();cycleShield(e.key==='ArrowRight'?1:-1);
  }
  if($('.atlas-body').hidden)return;
  const key=e.key.toLowerCase();
  if(key==='f'||(key==='escape'&&alone)){
    e.preventDefault();e.stopPropagation();
    if(!e.repeat)(alone?leaveMap():showOnlyMap());
  }
  if(key==='o'&&!e.repeat&&regionalKeys.includes(chart))borderButton.click();
  if(key==='m'&&!e.repeat&&isVector())motionButton.click();
  if(key==='l'&&!e.repeat)$('#map-labels').click();
},true);
frame.addEventListener('pointerup',e=>{
  if(!alone||moved||e.button!==0)return;
  if(lastTap&&e.timeStamp-lastTap.timeStamp<390&&Math.hypot(e.clientX-lastTap.clientX,e.clientY-lastTap.clientY)<32){
    leaveMap();
  }else lastTap=e;
});
frame.ondblclick=e=>{
  if(!alone&&e.target===frame&&performance.now()-lastExit>400)zoomAt(zoom===maxZoom?1:zoom*2,...point(e));
};
let lastExit=-Infinity;
function activate(){
  if(section.hidden){leaveMap();return}
  if(!chart){load('world');return}
  if($('.atlas-body').hidden)return;
  measurePins();
  const [,iw,ih]=charts[chart],factor=Math.min(frame.clientWidth/iw,frame.clientHeight/ih)*zoom;
  if(width&&height){x*=iw*factor/width;y*=ih*factor/height}
  draw();
}
new ResizeObserver(activate).observe(frame);
document.fonts.ready.then(activate);
window.addEventListener('hashchange',activate);
activate();
})();



