import { araduCaseHeader, araduFilms, araduCast, araduGame } from "./lib/aradu-zero.mjs";
import fs from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { pageShell } from "./lib/page-shell.mjs";
import { languages, localizedPath, readData, editorial, assertReviewedContent, escapeHtml as e } from "./lib/editorial-content.mjs";
import { writeFileAtomically } from "./lib/write-atomically.mjs";
import { researchNotes, researchNotePath } from "./lib/research-notes.mjs";
import { renderProjectLinks, renderProjectMedia } from "./lib/personal-home.mjs";
import { kinfolioPlanHeading, renderKinfolioSource } from "./lib/kinfolio-source.mjs";

const { projects } = await readData("projects");
assertReviewedContent(projects, editorial, await readData("content-review"));
const exhibits = await readData("home-exhibits");
const labels = {
  it: ["Progetto", "Stato attuale", "Sito del progetto", "Profilo", "Sviluppo privato"],
  en: ["Project", "Current state", "Project website", "Profile", "Private development"],
  fr: ["Projet", "État actuel", "Site du projet", "Profil", "Développement privé"],
  pt: ["Projeto", "Estado atual", "Site do projeto", "Perfil", "Desenvolvimento privado"]
};
for (const project of projects.filter((p) => p.pageContent)) {
  for (const lang of languages) {
    const [kind, state, , , privateLabel] = labels[lang];
    const content = project.pageContent[lang];
    const aradu = project.slug === "aradu-zero" ? araduCaseHeader(lang) : null;
    const hasNotes = researchNotes.some((note) => note.project === project.slug);
    const status = project.slug === "kinfolio" && project.status === "Live" ? exhibits[lang].pilot : project.status === "Private development" ? privateLabel : editorial.locales[lang].statuses[project.status];
    const sectionIds = new Set(content.sections.map(section => section.id).filter(Boolean));
    const resources = project.links || [];
    const projectLinks = renderProjectLinks(project, lang, {
      className: "link", resources: resources.filter(link => !sectionIds.has(link.id))
    });
    const sections = content.sections.map(section => {
      const paragraphs = section.paragraphs.map(p => `<p>${e(p)}</p>`).join("\n");
      const resource = section.id && resources.find(link => link.id === section.id);
      const action = resource ? `<p>${renderProjectLinks(project, lang, { className: "link", includeSite: false, resources: [resource] })}</p>` : "";
      const illustration = project.sectionMedia?.[section.id];
      const figure = illustration ? renderProjectMedia(project, lang, "section", illustration) : "";
      const note = researchNotes.find(n => n.project === project.slug && n.slug === section.id);
      const noteLink = note ? `<p><a class="link" href="${researchNotePath(note.slug, lang)}">${e(note.locales[lang].title)} <span aria-hidden="true">→</span></a></p>` : "";
      const series = aradu && section.id === "series";
      return `<section class="page-section"${note ? ` id="${e(note.slug)}"` : ""}><h2>${e(section.heading)}</h2>${paragraphs}${figure}${action}${noteLink}${series ? araduFilms(lang) : ""}</section>${series ? araduCast(lang) : ""}`;
    });
    const media = renderProjectMedia(project, lang, "case-study");
    const sourceStudy = project.slug === "kinfolio" ? `\n      ${renderKinfolioSource(lang)}` : "";
    const mediaHeading = project.slug === "kinfolio" ? `\n      ${kinfolioPlanHeading(lang)}` : "";
    const actions = aradu ? `${aradu.links}${projectLinks}` : `${projectLinks}<a class="link" href="${hasNotes ? "#technical-notes" : localizedPath(lang, "/projects/")}">${hasNotes ? editorial.locales[lang].notes : editorial.locales[lang].index}</a>`;
    const introduction = `<section class="page-section"><p>${e(project.summary[lang])}</p>${aradu ? araduGame(lang) : ""}</section>`;
    const main = `<span class="eyebrow">${kind}</span>
      <h1>${e(project.name)}</h1>
      <div class="page-meta"><span>${e(aradu?.status ?? status)}</span></div>
      <div class="${sourceStudy || aradu ? "atlas-actions" : "cta"}">${actions}</div>${sourceStudy}
      ${mediaHeading ? `<div class="study-intro">${mediaHeading}${introduction}</div>` : introduction}
      ${media}
      ${sections.join("\n")}
      <section class="page-section"><h2>${state}</h2><p>${e(content.status)}</p></section>`;
    const route = `/projects/${project.slug}/`;
    const file = new URL(`..${localizedPath(lang, route)}index.html`, import.meta.url);
    await fs.mkdir(new URL("./", file), { recursive: true });
    const socialMedia = project.media ? { src: project.media.src, width: project.media.width, height: project.media.height, alt: project.media.alt[lang] } : undefined;
    await writeFileAtomically(fileURLToPath(file), pageShell({ lang, route, ...project.seo[lang], main, media: socialMedia }));
  }
}
console.log("Generated reviewed project pages in four languages.");
