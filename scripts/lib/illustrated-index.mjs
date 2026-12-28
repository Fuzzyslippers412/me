import { editorial, escapeHtml as e, publicProjectSite } from "./editorial-content.mjs";
import { exhibitInfo, homeCopy } from "./personal-home.mjs";
import { renderExhibitArt } from "./home-exhibit-art.mjs";
import { studyArt } from "./study-art.mjs";
import { illustratedCopy } from "./illustrated-copy.mjs";
import { dualRegisterCopy, renderReadingLensBar } from "./dual-register-copy.mjs";

const groups = [
  "ir-knowledge",
  "distributed-ml",
  "security-crypto",
  "graphics-hci"
];

const publicRepos = {
  kinfolio: "https://github.com/Fuzzyslippers412/kinfolio-skill",
  "door-notes": "https://github.com/Fuzzyslippers412/pipeline-map-open",
  "au-jour-le-jour": "https://github.com/Fuzzyslippers412/AuJourLeJour",
  chattypatty: "https://github.com/Fuzzyslippers412/ChattyPatty",
  mycasapro: "https://github.com/Fuzzyslippers412/Mycasapro"
};

function featured(project, lang, config) {
  const { slug, name } = project;
  const { copy, status, url, action } = exhibitInfo(project, lang, config);
  const text = illustratedCopy[lang];
  const example = slug === "kinfolio" ? text.compare : copy.action;
  const repo = publicRepos[slug];
  const repoLink = repo
    ? `\n            <a class="card-link" href="${e(repo)}" target="_blank" rel="noopener">GitHub <span aria-hidden="true">↗</span></a>`
    : "";
  const dCopy = dualRegisterCopy[lang] || dualRegisterCopy.en;
  const pDual = dCopy.projects[slug] || { humanRole: "", plain: "", tech: "" };
  return `<article class="index-feature" data-project="${e(slug)}">
          <div class="directory-thumbnail">${renderExhibitArt(slug, copy)}</div>
          <div class="index-copy">
            <div class="index-name"><h3><a href="${url}">${e(name)}</a></h3>${pDual.humanRole ? `<span class="index-human-role">${e(pDual.humanRole)}</span>` : ""}<span class="index-status">${e(status)}</span></div>
            <p>${e(text.summaries[slug])}</p>
            ${pDual.tech ? `<p class="index-tech-spec" data-register="technical"><strong>${e(dCopy.underTheHood)}:</strong> ${e(pDual.tech)}</p>` : ""}
          </div>
          <div class="index-actions">
            <a class="card-link try-source" href="${e(action)}">${e(example)}</a>
            <a class="card-link card-note" href="${url}" aria-label="${e(text.study)} · ${e(name)}">${e(text.study)} <span aria-hidden="true">↗</span></a>${repoLink}
          </div>
        </article>`;
}

// Every project across all categories gets the same illustrated card treatment.
function illustratedCard(project, lang, config) {
  const { slug, name } = project;
  const note = slug === "galidima";
  const url = (note ? config.research : config.projects) + slug + "/";
  const text = illustratedCopy[lang];
  const homeText = homeCopy(lang);
  const dCopy = dualRegisterCopy[lang] || dualRegisterCopy.en;
  const pDual = dCopy.projects[slug] || { humanRole: "", plain: "", tech: "" };
  const needsPlainBridge = ["mycasapro", "chattypatty", "home"].includes(slug);
  const status = note ? homeText.galidimaLabel : (homeText.statuses[project.status] || project.status);
  const summary = text.summaries[slug] ?? project.summary[lang];
  const site = note ? null : publicProjectSite(project);
  const repo = publicRepos[slug];
  let art;
  try {
    art = studyArt(slug, lang);
  } catch {
    art = `<svg class="study-print" viewBox="0 0 320 206" aria-hidden="true" focusable="false"><rect width="320" height="206" fill="#182734"/><text x="160" y="114" text-anchor="middle" font-size="36" fill="#d8efac" font-family="Georgia,serif">${e(name.slice(0, 2).toUpperCase())}</text></svg>`;
  }

  const primaryLink = site
    ? `<a class="card-link try-source" href="${e(site)}" target="_blank" rel="noopener">${e(homeText.site)} <span aria-hidden="true">↗</span></a>`
    : `<a class="card-link try-source" href="${url}">${e(note ? homeText.reading : text.study)} <span aria-hidden="true">↗</span></a>`;
  const secondaryLink = site
    ? `\n            <a class="card-link card-note" href="${url}" aria-label="${e(text.study)} · ${e(name)}">${e(text.study)} <span aria-hidden="true">↗</span></a>`
    : "";
  const repoLink = repo
    ? `\n            <a class="card-link" href="${e(repo)}" target="_blank" rel="noopener">GitHub <span aria-hidden="true">↗</span></a>`
    : "";

  const summaryHtml = needsPlainBridge && pDual.plain
    ? `<p class="index-plain-lead" data-register="plain-only">${e(pDual.plain)}</p>\n            <div class="index-summary-tech" data-register="technical"><p>${e(summary)}</p></div>`
    : `<p>${e(summary)}</p>`;

  return `<article class="index-feature"${note ? "" : ` data-project="${e(slug)}"`}>
          <div class="directory-thumbnail">${art}</div>
          <div class="index-copy">
            <div class="index-name"><h3><a href="${url}">${e(name)}</a></h3>${pDual.humanRole ? `<span class="index-human-role">${e(pDual.humanRole)}</span>` : ""}<span class="index-status">${e(status)}</span></div>
            ${summaryHtml}
            ${pDual.tech ? `<p class="index-tech-spec" data-register="technical"><strong>${e(dCopy.underTheHood)}:</strong> ${e(pDual.tech)}</p>` : ""}
          </div>
          <div class="index-actions">
            ${primaryLink}${secondaryLink}${repoLink}
          </div>
        </article>`;
}

export function directoryGroups(projectData) {
  const records = new Map(projectData.projects.map(p => [p.slug, p]));
  const pick = (slugs) => slugs.map(slug => slug === "galidima" ? { slug: "galidima", name: "Galidima" } : records.get(slug)).filter(Boolean);

  const irKnowledge = pick(["kinfolio", "door-notes", "theo-farm", "respometer", "soundcheck-ai"]);
  const distributedMl = pick(["chattypatty", "galidima", "home", "au-jour-le-jour"]);
  const securityCrypto = pick(["ghostprotocol", "mycasapro"]);
  const graphicsHci = pick(["aradu-zero", "mudeca", "liga-do-povo"]);

  const listed = new Set([irKnowledge, distributedMl, securityCrypto, graphicsHci].flat().map(p => p.slug));
  const order = new Set([...editorial.projectOrder, ...records.keys()]);
  const extra = [...order].filter(slug => records.has(slug) && !listed.has(slug)).map(slug => records.get(slug));
  if (extra.length) graphicsHci.push(...extra);

  return [irKnowledge, distributedMl, securityCrypto, graphicsHci];
}

export function renderIllustratedIndex(html, { lang, config, projectData }) {
  const text = illustratedCopy[lang];
  const dCopy = dualRegisterCopy[lang] || dualRegisterCopy.en;
  const flagshipSet = new Set(editorial.selectedProjects);
  const sections = directoryGroups(projectData).map(projects =>
    projects.map(project => (flagshipSet.has(project.slug) ? featured : illustratedCard)(project, lang, config)));
  const links = groups.map((id, i) => `<a class="index-jump-tab" data-plain-label="${e(dCopy.disciplinesPlain[id])}" data-tech-label="${e(text.groups[i])}" href="#${id}" id="show-${id}">${e(text.groups[i])}</a>`);
  const panels = groups.map((id, i) => `<section class="index-group" id="${id}" aria-labelledby="title-${id}">
        <h2 id="title-${id}">${e(text.groups[i])}</h2>
        <p class="index-group-plain" data-register="plain-only"><strong>${e(dCopy.inPlainTerms)}:</strong> ${e(dCopy.disciplinesPlain[id])}</p>
        ${sections[i].join("\n        ")}
      </section>`);
  // Keep the localized breadcrumb and title from the static page template.
  const region = /<h1>([^<]+)<\/h1>[\s\S]*?<\/main>/;
  if (!region.test(html)) throw new Error(`Missing project index title in ${config.projects}`);
  return html.replace(region, (_, title) => `<h1>${title}</h1>
      ${renderReadingLensBar(lang, e)}
      <div class="index-toolbar">
        <div class="index-jumps" role="group" aria-label="${title}">${links.join("")}</div>
        <a class="index-atlas-link" href="${config.research}#atlas-matrix">${e(text.research)} <span aria-hidden="true">→</span></a>
      </div>
      ${panels.join("\n      ")}
    </main>`);
}

export function illustratedFooter(lang, config) {
  const obsText = { en: "AI Observatory", it: "Osservatorio IA", fr: "Observatoire IA", pt: "Observatório IA" }[lang] || "AI Observatory";
  return `    <footer class="site-footer">
      <a href="${config.home}">Armel Tenkiang</a>
      <div class="footer-links">
        <a href="${config.research}observatory/">${e(obsText)} <span aria-hidden="true">↗</span></a>
        <a href="${config.research}#atlas-matrix">${e(illustratedCopy[lang].research)} <span aria-hidden="true">↗</span></a>
      </div>
    </footer>`;
}
