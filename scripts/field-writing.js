(() => {
  const filter = document.querySelector("[data-writing-filter]");
  const list = document.querySelector("[data-update-archive]");
  if (!filter || !list || filter.options.length < 3) return;
  const items = Array.from(list.children, row => ({
    row, project: row.querySelector(".update-project").textContent
  }));
  function applyFilter() {
    for (const { row, project } of items) row.hidden = !!filter.value && project !== filter.value;
  }
  filter.hidden = false;
  filter.addEventListener("change", applyFilter);
  window.addEventListener("pageshow", applyFilter);
  applyFilter();
})();
