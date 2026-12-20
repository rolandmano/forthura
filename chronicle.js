'use strict';

(() => {
  const page = $('#history');
  const menu = $('.era-links');
  const chooser = $('.era-chooser select');
  const timeline = $('#timeline');
  let sections, buttons, current = -1;

  function render() {
    menu.innerHTML = chronicleEras.map(({id, title}) => `
      <button type="button" aria-controls="era-${id}">
        <img src="chronicle/thumbs/${id}.webp" alt="">
        <span>${title}</span>${icon('right')}
      </button>`).join('');
    chooser.replaceChildren(...chronicleEras.map(({title}, i) => new Option(`${pad(i+1)}. ${title}`, i)));
    timeline.innerHTML = chronicleEras.map(({id, title, alt, events}, i) => `
      <section id="era-${id}" class="chronicle-era" aria-labelledby="heading-${id}" tabindex="-1">
        <div class="era-art">
          <img src="chronicle/${id}.webp" alt="${alt}" loading="${i ? 'lazy' : 'eager'}">
          <div class="era-caption">
            <span class="eyebrow">${pad(i+1)}. korszak</span>
            <h2 id="heading-${id}">${title}</h2>
          </div>
        </div>
        <div class="era-events">
          ${events.map(([date, name, description]) => `
            <article>
              <small>${date}</small>
              <h3>${name}</h3>
              <p>${description}</p>
            </article>`).join('')}
        </div>
      </section>`).join('') + '<button type="button" class="chronicle-top">↑ Vissza az elejére</button>';
    sections = all('.chronicle-era');
    buttons = all('.era-links button');
    buttons.forEach((button, i) => button.onclick = () => jump(i));
    chooser.onchange = () => jump(chooser.selectedIndex);
    $('.jump-present').onclick = () => jump(sections.length - 1);
    $('.chronicle-top').onclick = () => {
      $('.jump-present').focus({preventScroll:true});
      window.scrollTo(0,0);
    };
  }

  function jump(index) {
    const target = sections[index];
    target.focus({preventScroll:true});
    target.scrollIntoView({block:'start'});
    syncEra();
  }

  function syncEra() {
    if (page.hidden || !sections) return;
    const index = Math.max(0, sections.findLastIndex(section =>
      section.getBoundingClientRect().top <= Math.max(84, innerHeight * .26)));
    if (index === current) return;
    buttons[current]?.removeAttribute('aria-current');
    current = index;
    chooser.selectedIndex = current;
    const active = buttons[index];
    active.setAttribute('aria-current', 'location');
    // Keep the selected era in view inside short desktop sidebars.
    if (menu.clientHeight) {
      const offset = active.offsetTop - menu.scrollTop;
      if (offset < 0) menu.scrollTop = active.offsetTop;
      else if (offset + active.offsetHeight > menu.clientHeight)
        menu.scrollTop = active.offsetTop + active.offsetHeight - menu.clientHeight;
    }
  }

  function openChronicle() {
    if (page.hidden) return;
    if (!sections) render();
    syncEra();
  }
  window.addEventListener('hashchange', openChronicle);
  window.addEventListener('scroll', syncEra, {passive:true});
  window.addEventListener('resize', syncEra);
  openChronicle();
})();
