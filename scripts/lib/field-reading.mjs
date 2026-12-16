import { araduCaseHeader } from "./aradu-zero.mjs";
import { escapeHtml as e, readData } from "./editorial-content.mjs";
import { renderExhibitArt } from "./home-exhibit-art.mjs";

const exhibits = await readData("home-exhibits");
const kinfolioTitles = {
  en: "A family decides what goes into its history.",
  fr: "Chaque famille choisit ce qui entre dans son histoire.",
  it: "Ogni famiglia decide cosa entra nella sua storia.",
  pt: "Cada família decide o que faz parte da sua história."
};

const region = (key, content) => `<!-- presentation:${key}:start -->${content}<!-- presentation:${key}:end -->`;
export function frameReading(html, { lang, route, config, project }) {
  if (!project && !(route !== config.research && route.startsWith(config.research)) && !html.includes('class="update-note-view"')) return html;
  const item = exhibits[lang][project?.slug];
  const kinfolio = project?.slug === "kinfolio";
  const aradu = project?.slug === "aradu-zero" ? araduCaseHeader(lang) : null;
  const graphic = aradu ? aradu.art : kinfolio
    ? '<img class="atlas-engraving" src="/media/atlas/journal-kinfolio.svg" width="800" height="540" alt="" />'
    : item ? renderExhibitArt(project.slug, item) : "";
  // Use the same wrappers for project, research and programming notes. Build
  // these last so the original title, byline and actions remain source data.
  const open = region("cover-open", '<div class="atlas-cover"><div class="atlas-heading">');
  const close = region("cover-close", `</div>${graphic ? `<div class="atlas-visual">${graphic}</div>` : ""}</div>`);
  if (aradu) html = html.replace("</h1>", "</h1>" + region("cover-title", aradu.title));
  if (item) {
    const intro = kinfolio ? kinfolioTitles[lang] : item.title;
    html = html.replace("</h1>", "</h1>" + region("cover-title", `<p class="atlas-intro">${e(intro)}</p>`));
  }
  const end = /<p class="page-byline">[\s\S]*?<\/p>(?:\s*<div class="(?:cta|atlas-actions)">[\s\S]*?<\/div>)?/;
  if (!end.test(html)) throw new Error(`Missing article byline for ${route}`);
  return html.replace(/<main\b[^>]*>/, block => block + open).replace(end, block => block + close);
}
