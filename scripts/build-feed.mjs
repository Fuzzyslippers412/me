import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import { writeFileAtomically } from "./lib/write-atomically.mjs";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const siteUrl = "https://armeltenkiang.com";
const updateNotes = JSON.parse(await fs.readFile(path.join(rootDir, "data/update-notes.json"), "utf8"));
const expertise = JSON.parse(await fs.readFile(path.join(rootDir, "data/expertise.json"), "utf8"));
const researchNotesData = JSON.parse(await fs.readFile(path.join(rootDir, "data/research-notes.json"), "utf8"));

let observatoryEntry = null;
let dispatchEntries = [];
try {
  const obsManifest = JSON.parse(await fs.readFile(path.join(rootDir, "data/observatory/observatory-manifest.json"), "utf8"));
  const exportedIso = obsManifest.exportedAt
    ? `${String(obsManifest.exportedAt).slice(0, 10)}T00:00:00Z`
    : "2026-12-18T00:00:00Z";
  const topicCount = (obsManifest.topics || []).length;
  const obsCount = (obsManifest.topics || []).reduce((s, t) => s + (t.observationCount || 0), 0);
  observatoryEntry = {
    id: `${siteUrl}/en/research/observatory/`,
    url: `${siteUrl}/en/research/observatory/`,
    title: "The Research Observatory (2022–Present)",
    summary: `Personal research lab and longitudinal empirical engine tracking ${topicCount} dossiers and ${obsCount} primary-source observations archived with SHA-256 provenance across video games, inference economics, hyperscaler CapEx, creative labor, and cybercrime.`,
    published: "2026-12-18T00:00:00Z",
    updated: exportedIso
  };
  try {
    const dispatchesPayload = JSON.parse(await fs.readFile(path.join(rootDir, "data/observatory/dispatches.json"), "utf8"));
    dispatchEntries = (dispatchesPayload.dispatches || []).map((d) => ({
      id: `${siteUrl}/en/research/observatory/#dispatch-${d.slug}`,
      url: `${siteUrl}/en/research/observatory/#dispatch-${d.slug}`,
      title: `Research Observatory: ${d.title}`,
      summary: d.body,
      published: `${String(d.publishedDate || "2026-12-26").slice(0, 10)}T00:00:00Z`,
      updated: `${String(d.updatedAt || d.publishedDate || "2026-12-26").slice(0, 10)}T00:00:00Z`
    }));
  } catch {
    // Optional dispatches payload
  }
} catch {
  // Optional observatory entry
}

const escapeXml = (value) => String(value ?? "")
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&apos;");

const toIsoUtc = (d) => (/T\d{2}:\d{2}/.test(String(d || "")) ? String(d) : `${String(d).slice(0, 10)}T00:00:00Z`);

const entries = [
  ...(observatoryEntry ? [observatoryEntry] : []),
  ...dispatchEntries,
  ...((researchNotesData.notes || []).map((note) => ({
    id: `${siteUrl}/en/research/${note.slug}/`,
    url: `${siteUrl}/en/research/${note.slug}/`,
    title: note.locales?.en?.title || note.slug,
    summary: note.locales?.en?.summary || "",
    published: toIsoUtc(note.published),
    updated: toIsoUtc(note.modified || note.published)
  }))),
  {
    id: `${siteUrl}/en/research/${expertise.slug}/`,
    url: `${siteUrl}/en/research/${expertise.slug}/`,
    title: "Galidima: Private Intelligence Systems",
    summary: expertise.locales.en.article.description,
    published: toIsoUtc(expertise.published),
    updated: toIsoUtc(expertise.modified || expertise.published)
  },
  ...(updateNotes.items || []).filter((note) => !note.historical).map((note) => ({
    id: `${siteUrl}/updates/${note.slug}/`,
    url: `${siteUrl}/updates/${note.slug}/`,
    title: note.title,
    summary: note.summary,
    published: note.date,
    updated: note.modified || note.date
  }))
].sort((a, b) => new Date(b.updated) - new Date(a.updated));

if (!entries.length) throw new Error("Cannot build an empty technical-notes feed");

const feed = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<feed xmlns="http://www.w3.org/2005/Atom">',
  '  <id>https://armeltenkiang.com/</id>',
  '  <title>Armel Tenkiang — Technical Notes</title>',
  `  <updated>${escapeXml(entries[0].updated)}</updated>`,
  '  <author>',
  '    <name>Armel Tenkiang</name>',
  '    <uri>https://armeltenkiang.com/en/about/</uri>',
  '  </author>',
  '  <link rel="self" type="application/atom+xml" href="https://armeltenkiang.com/feed.xml" />',
  '  <link rel="alternate" type="text/html" href="https://armeltenkiang.com/updates/" />',
  ...entries.flatMap((entry) => [
    '  <entry>',
    `    <id>${escapeXml(entry.id)}</id>`,
    `    <title>${escapeXml(entry.title)}</title>`,
    `    <link rel="alternate" type="text/html" href="${escapeXml(entry.url)}" />`,
    `    <published>${escapeXml(entry.published)}</published>`,
    `    <updated>${escapeXml(entry.updated)}</updated>`,
    `    <summary type="text">${escapeXml(entry.summary)}</summary>`,
    '  </entry>'
  ]),
  '</feed>',
  ''
].join("\n");

await writeFileAtomically(path.join(rootDir, "feed.xml"), feed, "utf8");
console.log(`Wrote ${entries.length} entries to feed.xml.`);
