import { editorial, escapeHtml as e } from "./editorial-content.mjs";
import { exhibitInfo } from "./personal-home.mjs";
import { renderExhibitArt } from "./home-exhibit-art.mjs";
import { illustratedCopy } from "./illustrated-copy.mjs";

const groups = [
  "flagship-projects",
  "creative-projects",
  "engineering-projects",
  "evidence-projects",
  "infra-projects",
  "community-projects"
];

const publicRepos = {
  "au-jour-le-jour": "https://github.com/Fuzzyslippers412/AuJourLeJour",
  chattypatty: "https://github.com/Fuzzyslippers412/ChattyPatty",
  mycasapro: "https://github.com/Fuzzyslippers412/Mycasapro"
};

function featured(project, lang, config) {
  const { slug, name } = project;
  const { copy, status, url, action } = exhibitInfo(project, lang, config);
  const text = illustratedCopy[lang];
  const example = slug === "kinfolio" ? text.compare : copy.action;
  return `<article class="index-feature" data-project="${e(slug)}">
          <div class="directory-thumbnail">${renderExhibitArt(slug, copy)}</div>
          <div class="index-copy">
            <div class="index-name"><h3><a href="${url}">${e(name)}</a></h3><span class="index-status">${e(status)}</span></div>
            <p>${e(text.summaries[slug])}</p>
          </div>
          <div class="index-actions">
            <a class="card-link try-source" href="${e(action)}">${e(example)}</a>
            <a class="card-link card-note" href="${url}" aria-label="${e(text.study)} · ${e(name)}">${e(text.study)} <span aria-hidden="true">↗</span></a>
          </div>
        </article>`;
}

// Galidima is a research article and keeps its canonical research route.
function row(project, lang, config) {
  const { slug, name } = project;
  const note = slug === "galidima";
  const url = (note ? config.research : config.projects) + slug + "/";
  const summary = illustratedCopy[lang].summaries[slug] ?? project.summary[lang];
  const repo = publicRepos[slug];
  const repoLink = repo
    ? `\n          <a class="card-link" href="${e(repo)}" target="_blank" rel="noopener">GitHub <span aria-hidden="true">↗</span></a>`
    : "";
  return `<article class="index-row"${note ? "" : ` data-project="${e(slug)}"`}>
          <h3><a href="${url}">${e(name)}</a></h3>
          <p>${e(summary)}</p>${repoLink}
        </article>`;
}

export function directoryGroups(projectData) {
  const records = new Map(projectData.projects.map(p => [p.slug, p]));
  const pick = (slugs) => slugs.map(slug => slug === "galidima" ? { slug: "galidima", name: "Galidima" } : records.get(slug)).filter(Boolean);

  const flagship = pick(editorial.selectedProjects);
  const creative = pick(["aradu-zero"]);
  const engineering = pick(["home", "galidima", "au-jour-le-jour"]);
  const evidence = pick(["respometer", "soundcheck-ai"]);
  const infra = pick(["chattypatty", "ghostprotocol"]);
  const community = pick(["mycasapro", "liga-do-povo"]);

  const listed = new Set([flagship, creative, engineering, evidence, infra, community].flat().map(p => p.slug));
  const order = new Set([...editorial.projectOrder, ...records.keys()]);
  const extra = [...order].filter(slug => records.has(slug) && !listed.has(slug)).map(slug => records.get(slug));
  if (extra.length) community.push(...extra);

  return [flagship, creative, engineering, evidence, infra, community];
}

export function renderIllustratedIndex(html, { lang, config, projectData }) {
  const text = illustratedCopy[lang];
  const sections = directoryGroups(projectData).map((projects, i) =>
    projects.map(project => (i === 0 ? featured : row)(project, lang, config)));
  const links = groups.map((id, i) => `<a href="#${id}" id="show-${id}">${e(text.groups[i])}</a>`);
  const panels = groups.map((id, i) => `<section class="index-group" id="${id}" aria-labelledby="title-${id}">
        <h2 id="title-${id}">${e(text.groups[i])}</h2>
        ${sections[i].join("\n        ")}
      </section>`);
  // Keep the localized breadcrumb and title from the static page template.
  const region = /<h1>([^<]+)<\/h1>[\s\S]*?<\/main>/;
  if (!region.test(html)) throw new Error(`Missing project index title in ${config.projects}`);
  return html.replace(region, (_, title) => `<h1>${title}</h1>
      <div class="index-jumps" role="group" aria-label="${title}">${links.join("")}</div>
      ${panels.join("\n      ")}
    </main>`);
}

export function illustratedFooter(lang, config) {
  return `    <footer class="site-footer">
      <a href="${config.home}">Armel Tenkiang</a>
      <a href="${config.research}#atlas-matrix">${e(illustratedCopy[lang].research)} <span aria-hidden="true">↗</span></a>
    </footer>`;
}
