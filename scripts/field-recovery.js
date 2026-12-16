(() => {
  const root = document.documentElement;
  const menu = document.querySelector(".mobile-menu");
  // Keep the shared missing-page navigation in the language of the requested URL
  // or the language the visitor chose on the recovery page.
  const recovery = document.querySelector(".edition-error");
  if (recovery) {
    const route = location.pathname.split("/")[1];
    const fallback = ["en", "it", "pt", "fr"].includes(route) ? route :
      ["about", "research", "projects"].includes(route) ? "it" : "en";
    function showRecovery() {
      const language = location.hash.match(/^#recovery-(en|fr|it|pt)$/)?.[1] || fallback;
      const template = recovery.querySelector(`template[data-recovery-nav="${language}"]`);
      if (!template) return;
      root.lang = language;
      document.title = recovery.querySelector("#recovery-title-" + language).textContent + " — Armel Tenkiang";
      document.querySelector(".skip-link").textContent = template.dataset.skip;
      const nav = template.content.querySelector(".nav");
      for (const target of document.querySelectorAll(".site-header nav")) {
        target.setAttribute("aria-label", nav.getAttribute("aria-label"));
        target.replaceChildren(...nav.cloneNode(true).childNodes);
      }
      const home = nav.querySelector("a");
      const logo = document.querySelector(".logo");
      logo.href = home.href;
      logo.setAttribute("aria-label", "Armel Tenkiang — " + home.textContent);
      menu.querySelector("summary").firstChild.data = language === "it" ? "Menù" : "Menu";
      document.querySelector(".site-footer").replaceWith(template.content.querySelector("footer").cloneNode(true));
      recovery.querySelector(".recovery-languages").setAttribute("aria-label", template.dataset.language);
      for (const link of recovery.querySelectorAll(".recovery-languages a")) {
        if (link.lang === language) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      }
      for (const panel of recovery.querySelectorAll(".recovery-panel")) panel.hidden = panel.lang !== language;
    }
    showRecovery();
    window.addEventListener("hashchange", showRecovery);
  }
})();
