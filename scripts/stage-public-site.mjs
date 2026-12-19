import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { previewFiles } from "./preview-site.mjs";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.resolve(process.env.PUBLIC_STAGE_DIR || path.join(os.tmpdir(), "armeltenkiang-public-site"));

const PUBLIC_ROOT_FILES = [
  "index.html",
  "404.html",
  "CNAME",
  ".nojekyll",
  "robots.txt",
  "sitemap.xml",
  "feed.xml",
  "site.webmanifest",
  "style.css",
  "favicon.svg",
  "favicon.ico",
  "favicon-48.png",
  "favicon.png",
  "apple-touch-icon.png",
  "og-image.png"
];

const PUBLIC_DIRS = [
  "about",
  "en",
  "fr",
  "pt",
  "it",
  "projects",
  "research",
  "updates",
  "styles",
  "fonts",
  "media"
];

await fs.rm(outDir, { recursive: true, force: true });
await fs.mkdir(outDir, { recursive: true });

for (const rel of PUBLIC_ROOT_FILES) {
  const src = path.join(rootDir, rel);
  const dst = path.join(outDir, rel);
  await fs.copyFile(src, dst);
}

for (const dir of PUBLIC_DIRS) {
  const src = path.join(rootDir, dir);
  try {
    await fs.access(src);
    await fs.cp(src, path.join(outDir, dir), { recursive: true });
  } catch {
    // Optional locale redirect dir
  }
}

// Only browser-executed client .js files in scripts/ (never .mjs, .sh, .py, or scripts/lib/)
await fs.mkdir(path.join(outDir, "scripts"), { recursive: true });
for (const entry of await fs.readdir(path.join(rootDir, "scripts"), { withFileTypes: true })) {
  if (entry.isFile() && entry.name.endsWith(".js")) {
    await fs.copyFile(
      path.join(rootDir, "scripts", entry.name),
      path.join(outDir, "scripts", entry.name)
    );
  }
}

// Only public runtime JSON/CSV/SVG datasets in data/
await fs.mkdir(path.join(outDir, "data"), { recursive: true });
for (const rel of ["data/updates.json", "data/profile.json"]) {
  await fs.copyFile(path.join(rootDir, rel), path.join(outDir, rel));
}
try {
  await fs.access(path.join(rootDir, "data", "observatory"));
  await fs.cp(path.join(rootDir, "data", "observatory"), path.join(outDir, "data", "observatory"), { recursive: true });
} catch {}

// Verify 100% of previewFiles() exist in _site and zero forbidden files leaked
const expected = await previewFiles();
for (const [, relPath] of expected.entries()) {
  await fs.access(path.join(outDir, relPath));
}

for (const forbidden of [
  "SEARCH_CONSOLE_SETUP.md",
  "RELEASE_REVIEW.md",
  "EDITORIAL_HANDOFF.md",
  "ACTIVITY_AUTOMATION_SETUP.md",
  "SEARCH_VISIBILITY.md",
  "scripts/build-site.mjs",
  "tests",
  "authority",
  "data/sources.json"
]) {
  let leaked = false;
  try {
    await fs.access(path.join(outDir, forbidden));
    leaked = true;
  } catch {}
  if (leaked) throw new Error(`Forbidden internal path leaked into _site: ${forbidden}`);
}

console.log(`Staged clean public site artifact into _site (${expected.size} verified routes).`);
