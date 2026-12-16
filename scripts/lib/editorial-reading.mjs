import { frameReading } from "./field-reading.mjs";

// The shared 404 is served for missing URLs in every directory by GitHub Pages.
// Each recovery route works even when scripts and browser language detection are unavailable.
const recovery = {
  en: { language: "English", heading: "Page not found", home: "Home", projects: "Browse projects", contact: "Contact", prefix: "/en/" },
  fr: { language: "Français", heading: "Page introuvable", home: "Accueil", projects: "Voir les projets", contact: "Contact", prefix: "/fr/" },
  pt: { language: "Português", heading: "Página não encontrada", home: "Início", projects: "Ver projetos", contact: "Contacto", prefix: "/pt/" },
  it: { language: "Italiano", heading: "Pagina non trovata", home: "Home", projects: "Esplora i progetti", contact: "Contatti", prefix: "/" }
};

function renderRecoveryPage(html) {
  const languages = Object.entries(recovery);
  const nav = languages.map(([lang, copy]) =>
    `<a href="#recovery-${lang}" lang="${lang}">${copy.language}</a>`).join("");
  const panels = languages.map(([lang, copy]) =>
    `<section class="recovery-panel" id="recovery-${lang}" lang="${lang}" aria-labelledby="recovery-title-${lang}">
        <h2 id="recovery-title-${lang}">${copy.heading}</h2>
        <div class="recovery-links"><a href="${copy.prefix}">${copy.home}</a><a href="${copy.prefix}projects/">${copy.projects}</a><a href="mailto:atenkiang2019@gmail.com">${copy.contact}</a></div>
      </section>`).join("\n      ");
  const main = `<main id="main-content" class="page edition-error">
      <h1>404</h1>
      <nav class="recovery-languages" aria-label="Languages">${nav}</nav>
      ${panels}
    </main>`;
  return html.replace(/<main\b[^>]*>[\s\S]*?<\/main>/, main);
}

export function enhanceEditorialReading(html, context) {
  const { route, config } = context;
  if (route === "/404.html") return renderRecoveryPage(html);
  if (route === config.updates) {
    // The site templates use the page title verbatim as an eyebrow on the updates index.
    html = html.replace(/<span class="eyebrow">([^<]+)<\/span>\s*(<h1>\1<\/h1>)/, "$2");
  }
  return frameReading(html, context);
}
