import fs from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { pageShell } from "./lib/page-shell.mjs";
import { languages, localizedPath, readData, editorial, assertReviewedContent, escapeHtml as e } from "./lib/editorial-content.mjs";
import { writeFileAtomically } from "./lib/write-atomically.mjs";
import { researchNotes } from "./lib/research-notes.mjs";
import { renderProjectLinks, renderProjectMedia } from "./lib/personal-home.mjs";
import { kinfolioPlanHeading, renderKinfolioSource } from "./lib/kinfolio-source.mjs";

const { projects } = await readData("projects");
assertReviewedContent(projects, editorial, await readData("content-review"));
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
    const hasNotes = researchNotes.some((note) => note.project === project.slug);
    const status = project.status === "Private development" ? privateLabel : editorial.locales[lang].statuses[project.status];
    const projectLinks = renderProjectLinks(project, lang, { className: "link" });
    const media = renderProjectMedia(project, lang, "case-study");
    const sourceStudy = project.slug === "kinfolio" ? `\n      ${renderKinfolioSource(lang)}` : "";
    const mediaHeading = project.slug === "kinfolio" ? `\n      ${kinfolioPlanHeading(lang)}` : "";
    const main = `<span class="eyebrow">${kind}</span>
      <h1>${e(project.name)}</h1>
      <div class="page-meta"><span>${e(status)}</span></div>${sourceStudy}
      <div class="cta">${projectLinks}<a class="link" href="${hasNotes ? "#technical-notes" : localizedPath(lang, "/projects/")}">${hasNotes ? editorial.locales[lang].notes : editorial.locales[lang].index}</a></div>
      <section class="page-section"><p>${e(project.summary[lang])}</p></section>${mediaHeading}
      ${media}
      ${content.sections.map((section) => `<section class="page-section"><h2>${e(section.heading)}</h2>${section.paragraphs.map((p) => `<p>${e(p)}</p>`).join("\n")}</section>`).join("\n")}
      <section class="page-section"><h2>${state}</h2><p>${e(content.status)}</p></section>`;
    const route = `/projects/${project.slug}/`;
    const file = new URL(`..${localizedPath(lang, route)}index.html`, import.meta.url);
    await fs.mkdir(new URL("./", file), { recursive: true });
    const socialMedia = project.media ? { src: project.media.src, width: project.media.width, height: project.media.height, alt: project.media.alt[lang] } : undefined;
    await writeFileAtomically(fileURLToPath(file), pageShell({ lang, route, ...project.seo[lang], main, media: socialMedia }));
  }
}
console.log("Generated reviewed project pages in four languages.");
