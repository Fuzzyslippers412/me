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

  // 1. Interactive Proof Press Specimen Bench (Lead vs. Primary Proof redline overlay)
  const bench = document.querySelector("[data-proof-bench]");
  if (bench) {
    const tabs = [...bench.querySelectorAll(".proof-tab[data-proof-target]")];
    const panels = tabs.map((tab) => document.getElementById(`proof-panel-${tab.dataset.proofTarget}`));

    tabs.forEach((tab, index) => {
      const panel = panels[index];
      if (!panel) return;
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-controls", panel.id);
      tab.tabIndex = index === 0 ? 0 : -1;
      panel.setAttribute("role", "tabpanel");
      panel.setAttribute("aria-labelledby", tab.id);
    });

    const selectSpecimen = (activeIndex) => {
      tabs.forEach((tab, idx) => {
        const active = idx === activeIndex;
        tab.setAttribute("aria-selected", String(active));
        tab.tabIndex = active ? 0 : -1;
        if (panels[idx]) panels[idx].hidden = !active;
      });
    };

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => selectSpecimen(index));
      tab.addEventListener("keydown", (event) => {
        let next = -1;
        if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (index + 1) % tabs.length;
        else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (index + tabs.length - 1) % tabs.length;
        else if (event.key === "Home") next = 0;
        else if (event.key === "End") next = tabs.length - 1;
        if (next < 0) return;
        event.preventDefault();
        selectSpecimen(next);
        tabs[next].focus();
      });
    });

    const levers = [...bench.querySelectorAll("[data-proof-toggle]")];
    const syncLevers = (verified) => {
      bench.dataset.proofMode = verified ? "verified" : "lead";
      levers.forEach((btn) => {
        btn.setAttribute("aria-pressed", String(verified));
        btn.textContent = verified ? (btn.dataset.labelOn || "") : (btn.dataset.labelOff || "");
      });
    };

    levers.forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = bench.dataset.proofMode !== "verified";
        syncLevers(next);
      });
    });
  }

  // 2. Unified 4-Discipline Contact Sheet Filter
  const filterBtns = [...document.querySelectorAll(".discipline-btn[data-filter-discipline]")];
  const plates = [...document.querySelectorAll("[data-discipline]")];
  const cabinetHead = document.querySelector("[data-cabinet-head]");

  if (filterBtns.length && plates.length) {
    const applyFilter = (discipline) => {
      filterBtns.forEach((btn) => {
        btn.setAttribute("aria-pressed", String(btn.dataset.filterDiscipline === discipline));
      });
      let visibleCabinet = 0;
      plates.forEach((plate) => {
        const match = discipline === "all" || plate.dataset.discipline === discipline;
        plate.hidden = !match;
        if (match && plate.classList.contains("cabinet-plate")) visibleCabinet += 1;
      });
      if (cabinetHead) cabinetHead.hidden = visibleCabinet === 0;
    };

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        applyFilter(btn.dataset.filterDiscipline || "all");
      });
    });

    const revealHashTarget = () => {
      if (!location.hash || location.hash.length < 2) return;
      const target = document.getElementById(location.hash.slice(1));
      if (target && target.hidden) applyFilter("all");
    };
    revealHashTarget();
    window.addEventListener("hashchange", revealHashTarget);
  }
})();
