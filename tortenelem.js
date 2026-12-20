'use strict';

// A lapozást, nagyítást és az egy- és kétoldalas nézetet a közös képregényolvasó kezeli.
const historyComic = (() => {
  const numerals = ['I','II','III','IV','V','VI','VII','VIII'];
  const pages = historyVolumes.flatMap((volume, group) =>
    volume.pages.map(page => ({...page, group})));
  const cities = [
    ['Frosta','Jégszarv','jegszarv'], ['Limpia','Isteni Birodalom','fellegvar'],
    ['Limpia','A Völgy','volgy'], ['Ezüst Rend','Ezüst Város','ezust'],
    ['Soras','Égtorony','egtorony'], ['Dontos','Napfészek','napfeszek'],
    ['Alkony Föld','Kincs Város','kincs'], ['Lavos','Lávakő','lavako'],
    ['Szarvkő','Serberg','serberg'], ['Shinra','Oázis','oazis'],
    ['Drogonia','Drognis','drognis'], ['Prikoz','Pironia','pironia'],
    ['Armiz','Sarosnia','sarosnia'], ['Arkanória','Főváros','arkanoria'],
    ['Atlantika','Virmir','virmir'], ['Aqraba','Szigony Város','szigony']
  ];
  const siblings = [
    ['Radaous Volumber',33,'radaous'],['Paulina Iceberg',18,'paulina'],
    ['Sirsi Havaseső',17,'sirsi'],['Rhineris Volumber',15,'rhineris'],
    ['Dregon Volumber',11,'dregon'],['Rikard Volumber',10,'rikard']
  ];
  const src = key => (/^(atlas|cast)\//.test(key) ? key : 'tortenelem/'+key)+'.webp'+(key==='cimer'?'?v=2':'');
  const volumeName = i => numerals[i]+'. '+historyVolumes[i].name;

  const get = selector => modal.querySelector(selector);
  const title = 'Forthura világa – A mágia ismeretlen históriája';
  const storage = 'forthura.historia.v1';
  let marks = [], resume = 0;
  try {
    const saved = JSON.parse(localStorage.getItem(storage));
    if(Number.isInteger(saved?.index)&&pages[saved.index]) resume=saved.index+1;
    if(Array.isArray(saved?.marks)) marks=saved.marks.filter(i=>pages[i]);
  } catch {}
  function save() {
    try { localStorage.setItem(storage,JSON.stringify({index:resume-1,marks})); } catch {}
  }
  function start() {
    const requested=Number(location.hash.split('/')[1]);
    return Number.isInteger(requested)&&requested>=0&&requested<=pages.length?requested:resume;
  }
  function picture(key,alt='') {
    return `<img draggable="false" alt="${alt}" src="${src(key)}">`;
  }
  function bubble([speaker,words,offscreen],tail) {
    const name=speaker?`<span class="hc-speaker">${speaker}</span> `:'';
    return `<span class="letter hc-speech ${tail}${offscreen?' hc-offscreen':''}">${name}${words}</span>`;
  }
  function panel([image,line,[left,right]=[],effect],page,levels) {
    return `<span class="hc-panel">
      <span class="letter box hc-caption">${line}</span>
      <span class="hc-art">
        ${picture(image,image===page.art?page.caption:'')}
        ${left?bubble(left,'tr'):''}
        ${right?bubble(right,'tl'):''}
        ${effect?`<span class="letter fx">${effect}</span>`:''}
        ${levels}
      </span>
    </span>`;
  }
  function paper(n) {
    if(!n)return `<span class="paper hc-cover" data-sheet="0">
      ${picture('cimer','Madarász Roland – '+title+'. Arany főnix, Meredy kardja és a Sötét Csillag egy bíbor lobogón.')}</span>`;
    const page=pages[n-1];
    const {layout,frames}=historyPanels[n-1];
    const levels=page.feature==='cave'?page.notes.map(([name],i)=>
      `<button class="hc-level" data-level="${i}" style="top:${[12,30,51,74][i]}%">${i+1}. ${name}</button>`).join(''):'';
    return `<span class="paper hc-page" data-sheet="${n}" aria-label="${n}. oldal – ${page.title}">
      <span class="hc-frames" data-layout="${layout}">
        ${frames.map(frame=>panel(frame,page,levels)).join('')}
      </span>
      <button class="hc-foot" data-history-info title="${page.title} – Feljegyzések és képek" aria-label="${page.title} – Feljegyzések és könyvjelző" aria-haspopup="dialog">
        <span>${page.date}</span><b>${pad(n)}</b>${icon('scroll')}
      </button>
    </span>`;
  }
  function update(n,shown) {
    if(n){resume=n;save()}
    history.replaceState(history.state,'','#tortenelem/'+n);
    const after=shown.at(-1)+1;
    const next=historyPanels[after-1];
    if(next) (new Image()).src=src(next.frames[0][0]);
  }
  function portraits(people) {
    if(!people)return '';
    return '<div class="hb-faces">'+Object.entries(people).map(([key,name])=>
      `<button data-portrait="${key}"><img src="${src('cast/'+key)}" alt="">${name}</button>`
    ).join('')+'</div>';
  }
  function feature(p) {
    if(p.feature==='nobles')return portraits({lysander:'Lysander',solon:'Solon',dorothy:'Dorothy'});
    if(p.feature==='cities') return `<label class="hb-cities">Város kiválasztása
      <select>${cities.map(([realm,town,key],i)=>`<option value="${i}" ${key==='egtorony'?'selected':''}>${realm} – ${town}</option>`).join('')}</select>
      </label><p class="hb-district" hidden>Rend, Proxon, Fau, Híd, Rex és Műszaki Körzet</p>`;
    if(p.feature==='family') return `<table><thead><tr><th>Ginerva testvérei</th><th>2188</th><th>2210</th></tr></thead>
      <tbody>${siblings.map(([name,age,key])=>`<tr><th><button data-portrait="${key}">${name}</button></th><td>${age}</td><td>${age+22}</td></tr>`).join('')}</tbody></table>`;
    if(p.feature==='map') return '<a class="hb-note" href="#terkep">'+icon('map')+'Interaktív térkép</a>';
    return '';
  }

  function notes(n,level) {
    const p=pages[n-1];
    const marked=marks.includes(n-1);
    const more=(p.notes||[]).map(([name,...lines],i)=>`<details ${level===i?'open':''}>
      <summary>${name}</summary>${lines.map(t=>`<p>${t}</p>`).join('')}${portraits(p.portraits?.[i])}</details>`).join('');
    openDetail(`<div class="hc-notes">
      <small>${volumeName(p.group)} · ${n}. oldal · ${p.date}</small>
      <h2 id="modalName">${p.title}</h2>
      <button class="hc-mark" aria-pressed="${marked}">${icon('book')}<span>${marked?'Könyvjelző törlése':'Könyvjelző hozzáadása'}</span></button>
      <figure><img src="${src(p.art)}" alt="${p.caption}"><figcaption>${p.caption}</figcaption></figure>
      ${p.text.map(t=>`<p>${t}</p>`).join('')}
      ${feature(p)}${more}
    </div>`);
    const btn=get('.hc-mark');
    btn.onclick=()=>{
      const active=marks.includes(n-1);
      marks=active?marks.filter(i=>i!==n-1):[...marks,n-1];
      btn.setAttribute('aria-pressed',!active);
      get('.hc-mark span').textContent=active?'Könyvjelző hozzáadása':'Könyvjelző törlése';
      save();
    };
    if(p.feature==='cities') get('select').onchange=e=>{
      const [realm,town,key]=cities[e.target.value],img=get('figure img');
      img.src=src(key==='arkanoria'?'atlas/arkanoria':'atlas/capitals/'+key);
      img.alt=get('figcaption').textContent=realm+' – '+town;
      get('.hb-district').hidden=key!=='arkanoria';
    };
    get('.hc-notes').onclick=e=>{
      const portrait=e.target.closest('[data-portrait]');
      if(!portrait)return;
      const old=get('.hc-selected');
      old?.remove();
      if(old?.dataset.key===portrait.dataset.portrait)return;
      const image=new Image();
      image.className='hc-selected';
      image.dataset.key=portrait.dataset.portrait;
      image.src=src('cast/'+image.dataset.key);
      image.alt=portrait.textContent;
      portrait.closest('table,.hb-faces').after(image);
      image.scrollIntoView({block:'nearest'});
    };
    get('details[open]')?.scrollIntoView({block:'center'});
  }
  function action(target,n) {
    const btn=target.closest('button');
    if(!btn)return false;
    notes(n,Number(btn.dataset.level));
    return true;
  }
  function directory(openPage) {
    const fold=t=>t.toLocaleLowerCase('hu').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
    openDetail(`<div class="page-menu hc-menu"><h2 id="modalName">Oldalak</h2>
      <div class="hc-search"><input type="search" aria-label="Keresés a képregényben" placeholder="Keresés…">
      <button aria-pressed="false">${icon('book')} Könyvjelzők</button></div>
      <div class="hc-results"></div></div>`);
    const input=get('input'),filter=get('.hc-search button'),results=get('.hc-results');
    const search=pages.map((p,i)=>fold([volumeName(p.group),p.title,p.date,p.caption,...p.text,
      ...historyPanels[i].frames.flatMap(([,line,voices=[],effect])=>
        [line,effect,...voices.filter(Boolean).flatMap(([name,words])=>[name,words])]),...(p.notes||[]).flat(),
      ...(p.feature==='cities'?cities:p.feature==='family'?siblings:[]).flat()].join(' ')));
    function refresh(){
      const term=fold(input.value.trim()),only=filter.getAttribute('aria-pressed')==='true';
      let html='',group=-1;
      function tile(n,key,name){
        return `<button data-sheet-link="${n}" title="${name}"><img loading="lazy" src="${src(key)}" alt="">
          <span>${n||'Borító'}${marks.includes(n-1)?' ★':''}</span><b>${name}</b></button>`;
      }
      const showCover=!term&&!only;
      pages.forEach((p,i)=>{
        if((only&&!marks.includes(i))||!search[i].includes(term))return;
        if(group!==p.group){
          group=p.group;
          if(html)html+='</div>';
          html+=`<h3>${volumeName(group)}</h3><div class="comic-thumbs">`;
          if(!i&&showCover)html+=tile(0,'cimer','Borító');
        }
        html+=tile(i+1,p.art,p.title);
      });
      results.innerHTML=html?html+'</div>':only&&!marks.length?'A lap alján lévő tekercsre kattintva adhatsz hozzá könyvjelzőt.':'Nincs találat.';
    }
    input.oninput=refresh;
    filter.onclick=()=>{filter.setAttribute('aria-pressed',filter.getAttribute('aria-pressed')!=='true');refresh()};
    results.onclick=e=>{
      const b=e.target.closest('[data-sheet-link]');
      if(b){modal.close();openPage(+b.dataset.sheetLink)}
    };
    refresh();
  }
  return {id:'tortenelem',title,length:pages.length,start,paper,update,action,directory};
})();
