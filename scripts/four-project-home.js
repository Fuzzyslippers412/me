(() => {
  const gallery = document.querySelector('.four-gallery');
  if (!gallery) return;
  const tabs = [...gallery.querySelectorAll('[data-panel]')];
  const panels = tabs.map(tab => document.getElementById(tab.dataset.panel));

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

  if (!selectFromUrl()) choose(0);

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      choose(index);
      history.replaceState(null, '', '#' + panels[index].id);
    });
    tab.addEventListener('keydown', event => {
      let next;
      switch (event.key) {
        case 'ArrowRight': next = (index + 1) % tabs.length; break;
        case 'ArrowLeft': next = (index + tabs.length - 1) % tabs.length; break;
        case 'ArrowDown': next = (index + (matchMedia('(max-width:650px)').matches ? 2 : 1)) % tabs.length; break;
        case 'ArrowUp': next = (index + tabs.length - (matchMedia('(max-width:650px)').matches ? 2 : 1)) % tabs.length; break;
        case 'Home': next = 0; break;
        case 'End': next = tabs.length - 1; break;
        case ' ': event.preventDefault(); tab.click(); return;
        default: return;
      }
      event.preventDefault();
      choose(next);
      history.replaceState(null, '', '#' + panels[next].id);
      tabs[next].focus();
    });
  });
  window.addEventListener('hashchange', selectFromUrl);
})();
