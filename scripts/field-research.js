(() => {
  const atlas = document.querySelector("[data-atlas]");
  if (!atlas) return;

  // Keep native fragment links to the full sections until all five stories are available.
  const themes = Array.from(atlas.querySelectorAll("[data-atlas-select]"), link => {
    const id = link.dataset.atlasSelect;
    return { id, link, row: link.closest("tr"), story: document.getElementById("focus-" + id) };
  });
  if (!themes.length || themes.some(theme => !theme.story || !theme.row)) return;

  atlas.querySelector("#atlas-matrix").setAttribute("aria-describedby", "atlas-hint");

  function select(theme, reveal) {
    for (const item of themes) {
      item.control.setAttribute("aria-pressed", String(item === theme));
      item.row.classList.toggle("atlas-selected", item === theme);
      item.story.hidden = item !== theme;
    }
    if (reveal) {
      const bounds = theme.story.getBoundingClientRect();
      if (bounds.top < 0 || bounds.bottom > innerHeight) {
        theme.story.scrollIntoView({
          behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
          block: "nearest"
        });
      }
    }
  }

  for (const theme of themes) {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.atlasSelect = theme.id;
    button.setAttribute("aria-controls", theme.story.id);
    button.textContent = theme.link.textContent;
    // Keep the keyboard focus in view while the live region announces the new question.
    button.addEventListener("click", event => select(theme, event.detail > 0));
    theme.link.replaceWith(button);
    theme.control = button;
  }
  function followFragment() {
    const id = location.hash.slice(1);
    const theme = themes.find(item => item.id === id || item.story.id === id);
    if (theme) select(theme, false);
  }
  select(themes[0], false);
  followFragment();
  window.addEventListener("hashchange", followFragment);
})();
