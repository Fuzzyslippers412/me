import { decorateDirectoryCard, frameReading } from "./field-reading.mjs";
import { editorial, escapeHtml } from "./editorial-content.mjs";

const directoryCopy = {
  en: { systems: "Systems engineering", other: "Further projects", companion: "Related systems note" },
  it: { systems: "Ingegneria dei sistemi", other: "Altri progetti", companion: "Nota tecnica collegata" },
  fr: { systems: "Ingénierie des systèmes", other: "Autres projets", companion: "Note technique associée" },
  pt: { systems: "Engenharia de sistemas", other: "Outros projetos", companion: "Nota técnica relacionada" }
};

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

function groupDirectory(html, { lang, config, projectData }) {
  const selected = new Set(editorial.selectedProjects);
  const systems = new Set(["home", "au-jour-le-jour"]);
  const copy = directoryCopy[lang];
  const groups = [
    { id: "flagship-projects", title: editorial.locales[lang].work, cards: [] },
    { id: "engineering-projects", title: copy.systems, cards: [] },
    { id: "further-projects", title: copy.other, cards: [] }
  ];
  const records = new Map(projectData.projects.map(project => [project.slug, project]));
  // Rebuild the full cards region. Previous group headings and thumbnail markup
  // may still surround cards when a static page is enhanced again.
  return html.replace(/<div class="cards">([\s\S]*?)<\/div>\s*(?=<\/section>)/, (_, content) => {
    for (const match of content.matchAll(/<article class="card\b[^>]*\bdata-project="([^"]+)"[^>]*>[\s\S]*?<\/article>/g)) {
      const slug = match[1];
      const group = selected.has(slug) ? groups[0] : systems.has(slug) ? groups[1] : groups[2];
      let card = match[0].replace(/<img class="directory-thumbnail"[^>]*>/g, "")
        .replace(/<a class="directory-thumbnail"[^>]*>[\s\S]*?<\/a>/g, "");
      const project = records.get(slug);
      const media = slug === "mudeca" ? project.sectionMedia.recordings : project?.media;
      if (selected.has(slug) && media) {
        card = decorateDirectoryCard(card, slug, media, lang, config);
      }
      group.cards.push(card);
    }
    const sections = groups.filter(group => group.cards.length).map(group => {
      const companion = group === groups[1]
        ? `<p class="directory-related">${escapeHtml(copy.companion)} · <a href="${config.research}galidima/">Galidima</a></p>` : "";
      const heading = `<div class="directory-heading"><h2 id="${group.id}">${escapeHtml(group.title)}</h2>${companion}</div>`;
      return [heading, ...group.cards].join("\n");
    });
    if (!sections.length) throw new Error(`No project cards to group in ${config.projects}`);
    return `<div class="cards">\n${sections.join("\n")}\n</div>\n      `;
  });
}

export function enhanceEditorialReading(html, context) {
  const { route, config } = context;
  if (route === "/404.html") return renderRecoveryPage(html);
  if (route === config.projects) html = groupDirectory(html, context);
  if (route === config.projects || route === config.updates) {
    // The site templates use the page title verbatim as an eyebrow on both indexes.
    html = html.replace(/<span class="eyebrow">([^<]+)<\/span>\s*(<h1>\1<\/h1>)/, "$2");
  }
  return frameReading(html, context);
}
