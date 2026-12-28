// Progressive enhancement for the Editorial Observatory:
// 1) One-topic-at-a-time tablist with deep-linkable #topic-slug URLs and language-switcher sync
// 2) Per-topic multi-series SVG chart switcher
(() => {
  // 0. Persistent Reader's Lens (Both eyes / Plain language / Technical depth)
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
    const applyLens = (mode, persist = false) => {
      const clean = valid.has(mode) ? mode : "both";
      document.documentElement.dataset.readingLens = clean;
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

  const tablist = document.querySelector(".obs-tabs");
  if (tablist) {
    const tabs = [...tablist.querySelectorAll('a[href^="#"]')];
    const panels = tabs.map((tab) => document.getElementById(tab.hash.slice(1)));
    if (tabs.length && panels.every(Boolean)) {
      tablist.setAttribute("role", "tablist");

      function selectTopic(active) {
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

      function restoreFromHash() {
        const hash = location.hash;
        let target = tabs.find((tab) => tab.hash === hash);
        if (!target && hash.length > 1) {
          const el = document.getElementById(hash.slice(1));
          const topicSlug = el?.dataset?.topicSlug || el?.closest(".obs-dossier")?.id;
          if (topicSlug) target = tabs.find((tab) => tab.hash === `#${topicSlug}`);
        }
        selectTopic(target || tabs[0]);
      }

      function activateTopic(tab, replace = false) {
        if (tab.getAttribute("aria-selected") !== "true") {
          if (replace) history.replaceState(history.state, "", tab.hash);
          else history.pushState(null, "", tab.hash);
          selectTopic(tab);
        }
        tab.focus({ preventScroll: true });
      }

      tabs.forEach((tab, index) => {
        tab.setAttribute("role", "tab");
        tab.setAttribute("aria-controls", panels[index].id);
        panels[index].setAttribute("role", "tabpanel");
        panels[index].setAttribute("aria-labelledby", tab.id);

        tab.addEventListener("click", (event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button) return;
          event.preventDefault();
          activateTopic(tab);
        });

        tab.addEventListener("keydown", (event) => {
          const keys = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: tabs.length - 1, " ": index };
          if (!Object.hasOwn(keys, event.key) || event.ctrlKey || event.metaKey || event.altKey) return;
          event.preventDefault();
          activateTopic(tabs[(keys[event.key] + tabs.length) % tabs.length], event.key !== " ");
        });
      });

      window.addEventListener("hashchange", restoreFromHash);
      window.addEventListener("pageshow", restoreFromHash);
      restoreFromHash();
    }
  }

  // Multi-series SVG chart switcher inside each topic dossier
  for (const card of document.querySelectorAll(".obs-chart-card")) {
    const buttons = [...card.querySelectorAll(".obs-series-btn[data-series-target]")];
    const panels = buttons.map((btn) => document.getElementById(btn.dataset.seriesTarget));
    if (buttons.length < 2 || panels.some((p) => !p)) continue;

    function selectSeries(activeIdx) {
      buttons.forEach((btn, i) => {
        const active = i === activeIdx;
        btn.setAttribute("aria-pressed", String(active));
        panels[i].hidden = !active;
      });
    }

    buttons.forEach((btn, idx) => {
      btn.addEventListener("click", () => selectSeries(idx));
    });
    selectSeries(0);
  }
})();
