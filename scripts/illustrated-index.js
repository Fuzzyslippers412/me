// With scripting off the same three links jump to fully expanded sections.
(() => {
  const lensBars = [...document.querySelectorAll("[data-reading-lens-bar]")];
  if (lensBars.length) {
    const valid = new Set(["both", "plain", "technical"]);
    const readSaved = () => {
      try {
        const v = localStorage.getItem("armel-reading-lens");
        return valid.has(v) ? v : "both";
      } catch {
        return "both";
      }
    };
    const syncJumpLabels = (clean) => {
      for (const tab of document.querySelectorAll(".index-jump-tab[data-plain-label][data-tech-label]")) {
        const plain = tab.dataset.plainLabel || "";
        const tech = tab.dataset.techLabel || "";
        tab.textContent = "";
        if (clean === "plain") {
          tab.textContent = plain;
        } else if (clean === "technical") {
          tab.textContent = tech;
        } else {
          const strong = document.createElement("strong");
          strong.className = "jump-tab-plain";
          strong.textContent = plain;
          const em = document.createElement("em");
          em.className = "jump-tab-tech";
          em.textContent = tech;
          tab.append(strong, em);
        }
      }
    };
    const applyLens = (mode, persist = false) => {
      const clean = valid.has(mode) ? mode : "both";
      document.documentElement.dataset.readingLens = clean;
      syncJumpLabels(clean);
      for (const bar of lensBars) {
        for (const btn of bar.querySelectorAll("[data-set-lens]")) {
          btn.setAttribute("aria-pressed", String(btn.dataset.setLens === clean));
        }
        const status = bar.querySelector("[data-lens-status]");
        if (status) {
          const key = clean === "plain" ? "notePlain" : clean === "technical" ? "noteTechnical" : "noteBoth";
          status.textContent = status.dataset[key] || status.textContent;
        }
      }
      if (persist) {
        try {
          localStorage.setItem("armel-reading-lens", clean);
        } catch {
          // Ignore blocked storage
        }
      }
    };
    for (const bar of lensBars) {
      for (const btn of bar.querySelectorAll("[data-set-lens]")) {
        btn.addEventListener("click", () => applyLens(btn.dataset.setLens || "both", true));
      }
    }
    applyLens(readSaved(), false);
  }

  const list = document.querySelector(".index-jumps");
  if (!list) return;
  const tabs = [...list.querySelectorAll('a[href^="#"]')];
  const panels = tabs.map(tab => document.getElementById(tab.hash.slice(1)));
  if (!tabs.length || panels.some(panel => !panel)) return;

  list.setAttribute("role", "tablist");
  function select(active) {
    tabs.forEach((tab, i) => {
      const current = tab === active;
      tab.setAttribute("aria-selected", String(current));
      tab.tabIndex = current ? 0 : -1;
      panels[i].hidden = !current;
    });
    for (const link of document.querySelectorAll(".lang-switch a")) {
      link.hash = active === tabs[0] ? "" : active.hash;
    }
  }
  function restore() {
    select(tabs.find(tab => tab.hash === location.hash) || tabs[0]);
  }
  function activate(tab, arrow = false) {
    if (tab.getAttribute("aria-selected") !== "true") {
      if (arrow) history.replaceState(history.state, "", tab.hash);
      else history.pushState(null, "", tab.hash);
      select(tab);
    }
    tab.focus({ preventScroll: true });
  }
  tabs.forEach((tab, index) => {
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-controls", panels[index].id);
    panels[index].setAttribute("role", "tabpanel");
    panels[index].setAttribute("aria-labelledby", tab.id);
    tab.addEventListener("click", event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button) return;
      event.preventDefault();
      activate(tab);
    });
    tab.addEventListener("keydown", event => {
      const keys = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: tabs.length - 1, " ": index };
      if (!Object.hasOwn(keys, event.key) || event.ctrlKey || event.metaKey || event.altKey) return;
      event.preventDefault();
      activate(tabs[(keys[event.key] + tabs.length) % tabs.length], event.key !== " ");
    });
  });
  window.addEventListener("hashchange", restore);
  window.addEventListener("pageshow", restore);
  restore();
})();
