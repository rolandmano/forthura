'use strict';

{
  const chapters = menedekNovel;
  const get = id => document.getElementById(id);
  const contents = get('contents');
  const contentsToggle = get('contents-toggle');
  const chapterList = get('chapter-list');
  const heading = get('fejezetcim');
  const prose = get('chapter-text');
  const progress = get('chapter-progress');
  const settings = get('settings');
  const form = get('reading-settings');
  const narrow = matchMedia('(max-width: 760px)');
  const preferenceKey = 'forthura.regeny.menedek.settings';
  const bookmarkKey = 'forthura.regeny.menedek.bookmark';
  const defaults = { theme: 'dark', size: 20, font: 'serif', spacing: '1.75', contents: true };
  const minSize = 16;
  const maxSize = 32;

  function readStorage(key) {
    try { return JSON.parse(localStorage.getItem(key)); } catch { return null; }
  }

  function writeStorage(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
  }

  const saved = readStorage(preferenceKey) ?? {};
  const prefs = {
    theme: ['light', 'sepia', 'dark'].includes(saved.theme) ? saved.theme : defaults.theme,
    size: Number.isInteger(saved.size) && saved.size >= minSize && saved.size <= maxSize ? saved.size : defaults.size,
    font: ['serif', 'sans'].includes(saved.font) ? saved.font : defaults.font,
    spacing: ['1.55', '1.75', '2'].includes(saved.spacing) ? saved.spacing : defaults.spacing,
    contents: typeof saved.contents === 'boolean' ? saved.contents : defaults.contents
  };
  let activeChapter = null;
  let scrollFrame = 0;
  let bookmarkTimer = 0;
  let links = [];

  function chapterAtHash() {
    return chapters.find(chapter => '#' + chapter.id === location.hash);
  }

  function readingProgress() {
    const distance = document.documentElement.scrollHeight - window.innerHeight;
    return distance > 0 ? Math.max(0, Math.min(1, window.scrollY / distance)) : 0;
  }

  function restoreProgress(ratio) {
    const distance = document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo(0, Math.max(0, distance) * ratio);
    progress.value = readingProgress();
  }

  function saveBookmark() {
    clearTimeout(bookmarkTimer);
    if (activeChapter) {
      writeStorage(bookmarkKey, { id: activeChapter.id, progress: readingProgress() });
    }
  }

  function applyPreferences(keepPosition = false) {
    const position = keepPosition ? readingProgress() : 0;
    const root = document.documentElement;
    root.dataset.theme = prefs.theme;
    root.dataset.font = prefs.font;
    root.style.setProperty('--reading-size', prefs.size / 16 + 'rem');
    root.style.setProperty('--reading-height', prefs.spacing);
    form.elements.theme.value = prefs.theme;
    form.elements.font.value = prefs.font;
    form.elements.spacing.value = prefs.spacing;
    get('reading-size').value = prefs.size + ' px';
    get('size-down').disabled = prefs.size <= minSize;
    get('size-up').disabled = prefs.size >= maxSize;
    if (keepPosition) restoreProgress(position);
  }

  function updatePreferences(changes) {
    Object.assign(prefs, changes);
    applyPreferences(true);
    writeStorage(preferenceKey, prefs);
  }

  function fillContents() {
    let part = '';
    let list;
    return chapters.map((chapter, index) => {
      if (chapter.part !== part) {
        part = chapter.part;
        const group = document.createElement('section');
        group.className = 'chapter-group';
        const title = document.createElement('h2');
        title.textContent = part;
        list = document.createElement('ul');
        group.append(title, list);
        chapterList.append(group);
      }
      const item = document.createElement('li');
      const link = document.createElement('a');
      const number = document.createElement('span');
      const title = document.createElement('span');
      link.href = '#' + chapter.id;
      link.setAttribute('aria-label', chapter.label + ' – ' + chapter.title);
      number.textContent = index ? index + '.' : '';
      number.setAttribute('aria-hidden', 'true');
      title.textContent = index ? chapter.title : chapter.label;
      link.append(number, title);
      item.append(link);
      list.append(item);
      return link;
    });
  }

  function showCurrentLink(moveFocus = false) {
    if (!activeChapter || contents.hidden) return;
    const link = links[chapters.indexOf(activeChapter)];
    const listBox = chapterList.getBoundingClientRect();
    const linkBox = link.getBoundingClientRect();
    if (linkBox.top < listBox.top || linkBox.bottom > listBox.bottom) {
      chapterList.scrollTop += linkBox.top - listBox.top - listBox.height / 3;
    }
    if (moveFocus) link.focus({ preventScroll: true });
  }

  function showContents(open, moveFocus = false) {
    contents.hidden = !open;
    contentsToggle.setAttribute('aria-expanded', String(open));
    if (open) showCurrentLink(moveFocus);
  }

  function updateTurn(id, chapter) {
    const link = get(id);
    link.hidden = !chapter;
    if (chapter) {
      link.href = '#' + chapter.id;
      link.querySelector('strong').textContent = chapter.label + ' · ' + chapter.title;
    } else {
      link.removeAttribute('href');
    }
  }

  function showChapter(chapter, ratio = 0, moveFocus = false) {
    activeChapter = chapter;
    const index = chapters.indexOf(chapter);
    get('part-name').textContent = chapter.part;
    heading.textContent = index ? chapter.title : chapter.label;
    const subtitle = get('chapter-subtitle');
    subtitle.hidden = false;
    subtitle.textContent = index ? chapter.label : chapter.title;
    // The local importer escapes the manuscript and generates the paragraph markup.
    prose.innerHTML = chapter.paragraphs.join('');
    links.forEach((link, i) => {
      if (i === index) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    updateTurn('previous-chapter', chapters[index - 1]);
    updateTurn('next-chapter', chapters[index + 1]);
    document.title = heading.textContent + ' – Az Utolsó Menedék: Tisztítás';
    if (narrow.matches) showContents(false);
    else showCurrentLink();
    if (moveFocus) heading.focus({ preventScroll: true });
    restoreProgress(ratio);
    saveBookmark();
  }

  links = fillContents();
  const bookmark = readStorage(bookmarkKey);
  const explicitChapter = chapterAtHash();
  const savedChapter = chapters.find(chapter => chapter.id === bookmark?.id);
  const initialChapter = explicitChapter ?? (!location.hash ? savedChapter : null) ?? chapters[0];
  const reload = performance.getEntriesByType('navigation')[0]?.type === 'reload';
  const shouldResume = (!location.hash || reload) && initialChapter === savedChapter;
  const savedProgress = Number.isFinite(bookmark?.progress) ? Math.max(0, Math.min(1, bookmark.progress)) : 0;
  history.scrollRestoration = 'manual';
  applyPreferences();
  showContents(!narrow.matches && prefs.contents);
  showChapter(initialChapter, shouldResume ? savedProgress : 0);

  window.addEventListener('hashchange', () => showChapter(chapterAtHash() ?? chapters[0], 0, true));
  window.addEventListener('scroll', () => {
    if (!scrollFrame) {
      scrollFrame = requestAnimationFrame(() => {
        scrollFrame = 0;
        progress.value = readingProgress();
        clearTimeout(bookmarkTimer);
        bookmarkTimer = setTimeout(saveBookmark, 180);
      });
    }
  }, { passive: true });
  window.addEventListener('pagehide', saveBookmark);
  window.addEventListener('resize', () => { progress.value = readingProgress(); });

  contentsToggle.addEventListener('click', () => {
    const open = contents.hidden;
    showContents(open, narrow.matches && open);
    if (!narrow.matches) {
      prefs.contents = open;
      writeStorage(preferenceKey, prefs);
    }
  });
  narrow.addEventListener('change', () => showContents(!narrow.matches && prefs.contents));
  chapterList.addEventListener('click', event => {
    if (event.target.closest('a')?.hash === location.hash) {
      event.preventDefault();
      showChapter(activeChapter, 0, true);
    }
  });
  document.querySelector('.skip').addEventListener('click', event => {
    event.preventDefault();
    heading.focus();
  });

  form.addEventListener('change', event => updatePreferences({ [event.target.name]: event.target.value }));
  get('size-down').addEventListener('click', () => updatePreferences({ size: Math.max(minSize, prefs.size - 2) }));
  get('size-up').addEventListener('click', () => updatePreferences({ size: Math.min(maxSize, prefs.size + 2) }));
  get('reset-settings').addEventListener('click', () => {
    updatePreferences({ theme: defaults.theme, size: defaults.size, font: defaults.font, spacing: defaults.spacing });
  });

  document.addEventListener('click', event => {
    if (!settings.contains(event.target)) settings.open = false;
    if (narrow.matches && !contents.contains(event.target) && !contentsToggle.contains(event.target)) {
      showContents(false);
    }
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (settings.open) {
      settings.open = false;
      settings.querySelector('summary').focus();
    } else if (narrow.matches && !contents.hidden) {
      showContents(false);
      contentsToggle.focus();
    }
  });

  // Keep the text readable by assistive technology while blocking ordinary copying.
  for (const type of ['selectstart', 'contextmenu', 'dragstart']) {
    prose.addEventListener(type, event => event.preventDefault());
  }
  for (const type of ['copy', 'cut']) {
    document.addEventListener(type, event => {
      const selection = document.getSelection();
      if (prose.contains(event.target)) event.preventDefault();
      for (let i = 0; i < selection.rangeCount; i++) {
        if (selection.getRangeAt(i).intersectsNode(prose)) {
          event.preventDefault();
          break;
        }
      }
    });
  }
}
