import { araduCaseHeader } from "./aradu-zero.mjs";
import { escapeHtml as e, readData } from "./editorial-content.mjs";
import { renderExhibitArt } from "./home-exhibit-art.mjs";

const exhibits = await readData("home-exhibits");
const titles = {
  en: ["A family decides what goes into its history.", "Featured", "Engineering", "More work", "Case study", "Compare the names"],
  fr: ["Chaque famille choisit ce qui entre dans son histoire.", "Sélection", "Ingénierie", "Autres projets", "Étude de cas", "Comparer les noms"],
  it: ["Ogni famiglia decide cosa entra nella sua storia.", "In evidenza", "Ingegneria", "Altri progetti", "Caso di studio", "Confronta i nomi"],
  pt: ["Cada família decide o que faz parte da sua história.", "Em destaque", "Engenharia", "Outros projetos", "Estudo de caso", "Comparar os nomes"]
};

export function projectDrawing(lang, slug) {
  return renderExhibitArt(slug, exhibits[lang][slug]);
}

export function decorateDirectoryCard(card, slug, media, lang, config) {
  const route = config.projects + slug + "/";
  if (slug === "kinfolio") {
    card = card.replace(/(<div class="tag[^"]*">)[^<]*/, "$1" + e(exhibits[lang].pilot));
  }
  const example = slug === "kinfolio" ? route + "#source" : media.localizedUrls?.[lang] ?? media.href;
  const action = slug === "kinfolio" ? titles[lang][5] : exhibits[lang][slug].action;
  const actions = `<div class="card-actions"><a class="card-link try-source" href="${e(example)}">${e(action)}</a><a class="card-link card-note" href="${route}">${titles[lang][4]} <span aria-hidden="true">→</span></a></div>`;
  return card.replace(/<div class="card-actions">[\s\S]*?<\/div>/, actions)
    .replace("</article>", `<a class="directory-thumbnail" href="${route}" aria-label="${e(titles[lang][4])} · ${e(slug === "theo-farm" ? "THEO" : slug === "mudeca" ? "MUDECA" : slug === "door-notes" ? "Door Notes" : "Kinfolio")}">${projectDrawing(lang, slug)}</a></article>`);
}

const region = (key, content) => `<!-- presentation:${key}:start -->${content}<!-- presentation:${key}:end -->`;
export function frameReading(html, { lang, route, config, project }) {
  if (route === config.projects) {
    const nav = ["flagship-projects", "engineering-projects", "further-projects"].map((id, index) =>
      `<a href="#${id}">${titles[lang][index + 1]}</a>`).join("");
    return html.replace("</h1>", "</h1>" + region("index-jumps", `<nav class="index-jumps" aria-label="${e(config.projectsLabel)}">${nav}</nav>`));
  }
  if (!project && !(route !== config.research && route.startsWith(config.research)) && !html.includes('class="update-note-view"')) return html;
  const item = exhibits[lang][project?.slug];
  const kinfolio = project?.slug === "kinfolio";
  const aradu = project?.slug === "aradu-zero" ? araduCaseHeader(lang) : null;
  const graphic = aradu ? aradu.art : kinfolio
    ? '<img class="atlas-engraving" src="/media/atlas/journal-kinfolio.svg" width="800" height="540" alt="" />'
    : item ? projectDrawing(lang, project.slug) : "";
  // Use the same wrappers for project, research and programming notes. Build
  // these last so the original title, byline and actions remain source data.
  const open = region("cover-open", '<div class="atlas-cover"><div class="atlas-heading">');
  const close = region("cover-close", `</div>${graphic ? `<div class="atlas-visual">${graphic}</div>` : ""}</div>`);
  if (aradu) html = html.replace("</h1>", "</h1>" + region("cover-title", aradu.title));
  if (item) {
    const intro = kinfolio ? titles[lang][0] : item.title;
    html = html.replace("</h1>", "</h1>" + region("cover-title", `<p class="atlas-intro">${e(intro)}</p>`));
  }
  const end = /<p class="page-byline">[\s\S]*?<\/p>(?:\s*<div class="(?:cta|atlas-actions)">[\s\S]*?<\/div>)?/;
  if (!end.test(html)) throw new Error(`Missing article byline for ${route}`);
  return html.replace(/<main\b[^>]*>/, block => block + open).replace(end, block => block + close);
}
