(() => {
  const gallery = document.querySelector('.four-gallery');
  if (!gallery) return;
  const tabs = [...gallery.querySelectorAll('[data-panel]')];
  const panels = tabs.map(tab => document.getElementById(tab.dataset.panel));
  if (!tabs.length || panels.some(panel => !panel)) return;

  // Without JS these are ordinary fragment links to four visible stories.
  gallery.setAttribute('role', 'tablist');
  tabs.forEach((tab, index) => {
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', panels[index].id);
    panels[index].setAttribute('role', 'tabpanel');
    panels[index].setAttribute('aria-labelledby', tab.id);
    panels[index].tabIndex = 0;
  });

  function choose(index) {
    tabs.forEach((tab, position) => {
      const selected = position === index;
      tab.tabIndex = selected ? 0 : -1;
      tab.setAttribute('aria-selected', String(selected));
      panels[position].hidden = !selected;
    });
  }

  function selectFromUrl() {
    const index = panels.findIndex(panel => location.hash === '#' + panel.id);
    if (index >= 0) choose(index);
    return index >= 0;
  }

  function activate(index) {
    choose(index);
    try {
      history.replaceState(history.state, '', '#' + panels[index].id);
    } catch {
      // Local file previews may not allow changing the history entry.
    }
  }

  if (!selectFromUrl()) choose(0);

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      activate(index);
      // Keep the map in reach and reveal the selected story's actions on short screens.
      const actions = panels[index].querySelector('.four-links');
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
      activate(next);
      tabs[next].focus();
    });
  });
  window.addEventListener('hashchange', selectFromUrl);
})();
