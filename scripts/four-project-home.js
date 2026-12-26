(() => {
  const gallery = document.querySelector('.four-gallery');
  if (!gallery) return;
  const track = gallery.querySelector('.four-track');
  const slides = [...gallery.querySelectorAll('.four-slide')];
  const dots = [...gallery.querySelectorAll('.four-dot')];
  const counter = gallery.querySelector('.four-counter');
  const tabs = [...gallery.querySelectorAll('[data-panel]')];
  const panels = tabs.map(tab => document.getElementById(tab.dataset.panel));
  const introSection = document.getElementById('intro');
  const natureChips = [...document.querySelectorAll('.nature-chip[data-select-project]')];
  if (!tabs.length || panels.some(panel => !panel)) return;

  gallery.setAttribute('role', 'tablist');
  tabs.forEach((tab, index) => {
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', panels[index].id);
    panels[index].setAttribute('role', 'tabpanel');
    panels[index].setAttribute('aria-labelledby', tab.id);
    panels[index].tabIndex = 0;
  });

  let activeSlide = 0;

  function syncPager(slideIndex) {
    activeSlide = Math.max(0, Math.min(slides.length - 1, slideIndex));
    dots.forEach((dot, i) => {
      if (i === activeSlide) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
    if (counter) counter.textContent = `${activeSlide + 1} / ${slides.length}`;
  }

  function goToSlide(slideIndex, smooth = true) {
    if (!track || !slides.length) return;
    const target = ((slideIndex % slides.length) + slides.length) % slides.length;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollTo({
      left: slides[target].offsetLeft,
      behavior: smooth && !reduced ? 'smooth' : 'instant'
    });
    syncPager(target);
  }

  function slideForTab(tab) {
    const slide = tab.closest('.four-slide');
    return slide ? slides.indexOf(slide) : 0;
  }

  function choose(index, syncSlide = false) {
    const activeSlug = panels[index]?.id || '';
    const activeNature = panels[index]?.dataset?.nature || tabs[index]?.dataset?.nature || 'archive';
    if (introSection) introSection.dataset.activeNature = activeNature;
    tabs.forEach((tab, position) => {
      const selected = position === index;
      tab.tabIndex = selected ? 0 : -1;
      tab.setAttribute('aria-selected', String(selected));
      panels[position].hidden = !selected;
    });
    natureChips.forEach(chip => {
      chip.setAttribute('aria-pressed', String(chip.dataset.selectProject === activeSlug));
    });
    if (syncSlide) goToSlide(slideForTab(tabs[index]), true);
  }

  function selectFromUrl() {
    const index = panels.findIndex(panel => location.hash === '#' + panel.id);
    if (index >= 0) choose(index, true);
    return index >= 0;
  }

  function activate(index, syncSlide = false) {
    choose(index, syncSlide);
    try {
      history.replaceState(history.state, '', '#' + panels[index].id);
    } catch {
      // Local file previews may not allow changing the history entry.
    }
  }

  if (!selectFromUrl()) choose(0, false);

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      activate(index, false);
      const actions = panels[index].querySelector('.four-links');
      if (!actions) return;
      const bottom = actions.getBoundingClientRect().bottom;
      const top = panels[index].getBoundingClientRect().top;
      if (bottom > innerHeight - 16 || top < 0) {
        scrollBy({
          top: top < 0 ? top - 20 : Math.min(top - 20, bottom - innerHeight + 40),
          behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
        });
      }
    });
    tab.addEventListener('keydown', event => {
      let next;
      switch (event.key) {
        case 'ArrowRight': next = (index + 1) % tabs.length; break;
        case 'ArrowLeft': next = (index + tabs.length - 1) % tabs.length; break;
        case 'ArrowDown': next = (index + 2) % tabs.length; break;
        case 'ArrowUp': next = (index + tabs.length - 2) % tabs.length; break;
        case 'Home': next = 0; break;
        case 'End': next = tabs.length - 1; break;
        case ' ': event.preventDefault(); tab.click(); return;
        default: return;
      }
      event.preventDefault();
      activate(next, true);
      tabs[next].focus();
    });
  });

  gallery.querySelectorAll('.four-arrow').forEach(btn => {
    btn.addEventListener('click', () => {
      goToSlide(activeSlide + Number(btn.dataset.dir || 1), true);
    });
  });

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      goToSlide(Number(dot.dataset.go || 0), true);
    });
  });

  natureChips.forEach(chip => {
    chip.addEventListener('click', () => {
      const idx = panels.findIndex(panel => panel.id === chip.dataset.selectProject);
      if (idx < 0) return;
      activate(idx, true);
    });
  });

  if (track && slides.length > 1) {
    let raf = 0;
    track.addEventListener('scroll', () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const w = track.clientWidth || 1;
        syncPager(Math.round(track.scrollLeft / w));
      });
    }, { passive: true });
  }

  window.addEventListener('hashchange', selectFromUrl);
})();
