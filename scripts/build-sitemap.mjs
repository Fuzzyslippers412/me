import { notePath, noteModified } from "./lib/update-locales.mjs";
import { researchNotes, researchNotePath } from "./lib/research-notes.mjs";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import { writeFileAtomically } from "./lib/write-atomically.mjs";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const siteUrl = "https://armeltenkiang.com";
const languages = ["it", "en", "fr", "pt"];
const localizedPath = (lang, route) => lang === "it" ? route : `/${lang}${route}`;

const projectData = JSON.parse(await fs.readFile(path.join(rootDir, "data/projects.json"), "utf8"));
const expertiseData = JSON.parse(await fs.readFile(path.join(rootDir, "data/expertise.json"), "utf8"));
const siteData = JSON.parse(await fs.readFile(path.join(rootDir, "data/site.json"), "utf8"));
const projects = (projectData.projects || []).map((project) => project.slug);
const projectModifiedByRoute = new Map();
for (const project of projectData.projects || []) {
  for (const lang of languages) {
    projectModifiedByRoute.set(localizedPath(lang, `/projects/${project.slug}/`), project.modified || "");
  }
}

const groups = [
  Object.fromEntries(languages.map((lang) => [lang, localizedPath(lang, "/")])),
  Object.fromEntries(languages.map((lang) => [lang, localizedPath(lang, "/about/")])),
  Object.fromEntries(languages.map((lang) => [lang, localizedPath(lang, "/projects/")])),
  Object.fromEntries(languages.map((lang) => [lang, localizedPath(lang, "/research/")])),
  Object.fromEntries(languages.map((lang) => [lang, localizedPath(lang, "/research/observatory/")])),
  Object.fromEntries(languages.map((lang) => [lang, localizedPath(lang, `/research/${expertiseData.slug}/`)])),
  {
    it: "/it/updates/",
    en: "/updates/",
    fr: "/fr/updates/",
    pt: "/pt/updates/"
  },
  ...projects.map((slug) => Object.fromEntries(
    languages.map((lang) => [lang, localizedPath(lang, `/projects/${slug}/`)])
  ))
];

const routeToFile = (route) => route === "/"
  ? "index.html"
  : `${route.replace(/^\//, "")}index.html`;

const latestPublishedActivityDate = async () => {
  try {
    const updates = JSON.parse(await fs.readFile(path.join(rootDir, "data/updates.json"), "utf8"));
    return updates.latest_item_at?.slice(0, 10) || "";
  } catch {
    return "";
  }
};

const escapeXml = (value) => value
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&apos;");

// Sitemap freshness follows visible source activity, not the hourly time at
// which GitHub Actions happened to regenerate statistics.
const activityDate = await latestPublishedActivityDate();
const updateNotes = JSON.parse(await fs.readFile(path.join(rootDir, "data/update-notes.json"), "utf8"));
const latest = (...dates) => dates.flat().filter(Boolean).map((date) => String(date).slice(0, 10)).sort().at(-1);
const projectIndexDate = latest(siteData.projects_modified, projectData.projects.map((project) => project.modified));
const noteIndexDate = (lang) => latest(activityDate, updateNotes.items.map((note) => noteModified(note, lang)));
const expertiseDate = expertiseData.modified || expertiseData.published;
const entries = [];

for (const group of groups) {
  for (const lang of languages) {
    const route = group[lang];
    const file = routeToFile(route);
    try {
      await fs.access(path.join(rootDir, file));
    } catch {
      throw new Error(`Cannot add missing page to sitemap: ${file}`);
    }

    const isUpdateArchive = ["/it/updates/", "/updates/", "/fr/updates/", "/pt/updates/"].includes(route);
    const projectModified = projectModifiedByRoute.get(route);
    const lastmod = projectModified || (["/", "/en/", "/fr/", "/pt/"].includes(route)
      ? [activityDate, siteData.content_modified].filter(Boolean).sort().at(-1)
      : ["/about/", "/en/about/", "/fr/about/", "/pt/about/"].includes(route)
        ? siteData.profile_modified
        : isUpdateArchive
          ? noteIndexDate(lang)
          : route.endsWith("/projects/")
            ? projectIndexDate
            : route.includes(`/research/${expertiseData.slug}/`)
              ? expertiseDate
              : siteData.research_modified || siteData.content_modified);
    const alternates = languages.map((alternateLang) =>
      `    <xhtml:link rel="alternate" hreflang="${alternateLang}" href="${siteUrl}${group[alternateLang]}" />`
    );
    const defaultRoute = isUpdateArchive ? group.en : group.it;
    alternates.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${siteUrl}${defaultRoute}" />`);

    entries.push([
      "  <url>",
      `    <loc>${escapeXml(`${siteUrl}${route}`)}</loc>`,
      lastmod ? `    <lastmod>${lastmod}</lastmod>` : "",
      ...alternates,
      "  </url>"
    ].filter(Boolean).join("\n"));
  }
}

for (const note of updateNotes.items || []) {
  for (const lang of languages) {
    const route = notePath(note.slug, lang);
    await fs.access(path.join(rootDir, routeToFile(route)));
    const alternates = [...languages, "x-default"].map((code) =>
      `    <xhtml:link rel="alternate" hreflang="${code}" href="${siteUrl}${notePath(note.slug, code === "x-default" ? "en" : code)}" />`
    );
    entries.push([
      "  <url>",
      `    <loc>${siteUrl}${route}</loc>`,
      `    <lastmod>${noteModified(note, lang).slice(0, 10)}</lastmod>`,
      ...alternates,
      "  </url>"
    ].join("\n"));
  }
}

for (const note of researchNotes) {
  for (const lang of languages) {
    await fs.access(path.join(rootDir, routeToFile(researchNotePath(note.slug, lang))));
    entries.push([
      "  <url>",
      `    <loc>${siteUrl}${researchNotePath(note.slug, lang)}</loc>`,
      `    <lastmod>${note.modified}</lastmod>`,
      ...[...languages, "x-default"].map((code) => `    <xhtml:link rel="alternate" hreflang="${code}" href="${siteUrl}${researchNotePath(note.slug, code === "x-default" ? "it" : code)}" />`),
      "  </url>"
    ].join("\n"));
  }
}

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
  "",
  entries.join("\n\n"),
  "",
  "</urlset>",
  ""
].join("\n");

await writeFileAtomically(path.join(rootDir, "sitemap.xml"), sitemap, "utf8");
console.log(`Wrote ${entries.length} URLs to sitemap.xml.`);
