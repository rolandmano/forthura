'use strict';

(() => {
  const section = $('#bestiary');
  const page = $('#be-page');
  const query = $('#be-query');
  const gallery = $('.be-gallery');
  const categories = $('.be-categories');
  const illustration = id => `bestarium/${id}.webp?v=2`;
  const groups = {
    all: ['Összes', icon('grid')],
    beast: ['Lények', mark('M3 21 16 8M6 18c-1-8 3-14 16-16l-2 7-5 2h4l-3 4-5 1 3 1q-3 2-8 1Z')],
    monster: ['Szörnyek', mark('M6 9Q2 8 2 2q2 3 7 3m9 4q4-1 4-7-2 3-7 3M5 10c0-8 14-8 14 0v5l-3 2-1 4H9l-1-4-3-2zM8 11l2 2H8zm8 0-2 2h2zm-4 5v1')],
    mage: ['Varázsfajok', mark('M10 3c1 6 2 8 8 9-6 1-7 3-8 10-1-7-2-9-8-10 6-1 7-3 8-9Zm9-2v6m-3-3h6m-3 12v5m-2.5-2.5h5')]
  };
  function mark(d) {
    return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
  }
  const fold = value => value.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
  const records = bestarium.map(entry => ({
    ...entry,
    search:fold([entry.name, groups[entry.group][0], entry.kind, entry.home, entry.gift, entry.text, entry.note].join(' '))
  }));
  let group = 'all';
  let matches, pages, current;

  function renderGallery() {
    const terms = fold(query.value.trim()).split(/\s+/);
    matches = records.filter(entry => (group === 'all' || group === entry.group) &&
      terms.every(term => entry.search.includes(term)));
    for (const button of categories.children) {
      button.setAttribute('aria-pressed', button.dataset.group === group);
    }
    $('#be-count').textContent = matches.length + ' bejegyzés';
    $('.be-empty').hidden = matches.length !== 0;
    gallery.innerHTML = matches.map(({id, name, kind, group}, index) => `
      <button class="be-card" data-group="${group}" data-entry="${index}" aria-haspopup="dialog">
        <span class="be-ribbon" title="${groups[group][0]}">${groups[group][1]}</span>
        <span class="be-picture"><img src="${illustration(id)}" alt="" loading="${index < 4 ? 'eager' : 'lazy'}"></span>
        <span class="be-rule" aria-hidden="true"></span>
        <strong>${name}</strong><span class="be-kind">${kind}</span>
      </button>`).join('');
  }

  function showEntry(index) {
    current = (index + pages.length) % pages.length;
    const {id, group, name, kind, home, gift, mind, danger, text, note} = pages[current];
    const facts = [['Élőhely', home], ['Különlegesség', gift], ['Értelem', mind]];
    if (danger) facts.push(['Veszélyesség', `<span class="be-danger"><span aria-hidden="true">${'◆'.repeat(danger)}${'◇'.repeat(5-danger)}</span> ${danger} / 5</span>`]);
    $('.be-leaf').innerHTML = `
      <div class="be-plate"><img src="${illustration(id)}" alt="${name}"></div>
      <div class="be-notes" data-group="${group}">
        <div class="be-type">${groups[group][1]}${groups[group][0]}</div>
        <h2 id="be-name">${name}</h2><p class="be-kind">${kind}</p>
        <dl>${facts.filter(([,v]) => v).map(([label, value]) => `<dt>${label}</dt><dd>${value}</dd>`).join('')}</dl>
        <p>${text}</p><p>${note}</p>
      </div>`;
    $('.be-turn').hidden = pages.length === 1;
    $('.be-turn span').textContent = (current + 1) + ' / ' + pages.length;
    if (!page.open) page.showModal();
    page.scrollTop = 0;
  }
  $('.be-origin').onclick = () => {
    pages = records.filter(entry => entry.id === 'sarkany');
    showEntry(0);
  };
  gallery.onclick = event => {
    const button = event.target.closest('button');
    if (!button) return;
    pages = matches;
    showEntry(Number(button.dataset.entry));
  };
  $('.be-close').onclick = () => page.close();
  page.onclick = event => {
    if (event.target === page) page.close();
  };
  $('.be-turn button:first-child').onclick = () => showEntry(current - 1);
  $('.be-turn button:last-child').onclick = () => showEntry(current + 1);
  page.onkeydown = event => {
    event.stopPropagation();
    if (event.altKey || event.ctrlKey || event.metaKey || pages.length < 2) return;
    if (event.key === 'ArrowLeft') showEntry(current - 1);
    if (event.key === 'ArrowRight') showEntry(current + 1);
  };

  categories.innerHTML = Object.entries(groups).map(([key,[name,svg]]) =>
    `<button data-group="${key}">${svg}${name}</button>`).join('');
  categories.onclick = event => {
    const button = event.target.closest('button');
    if (!button) return;
    group = button.dataset.group;
    renderGallery();
  };
  query.oninput = renderGallery;
  $('.be-empty button').onclick = () => {
    group = 'all';
    query.value = '';
    renderGallery();
    query.focus();
  };

  function onRoute() {
    if (page.open) page.close();
    if (section.hidden || matches) return;
    $('.be-sky').innerHTML = '<div class="be-orbit"></div><div class="be-eye"></div>' +
      Array.from({length:18}, (_, i) =>
        `<i style="left:${42 + i*23%56}%;top:${14 + i*31%84}%;animation-delay:-${i*.47}s"></i>`).join('');
    renderGallery();
  }
  window.addEventListener('hashchange', onRoute);
  onRoute();
})();
