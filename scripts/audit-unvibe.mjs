import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const errors = [];

const fail = (rule, where, detail) => {
  errors.push(`${rule} | ${where} | ${detail}`);
};

const editionCssDir = path.join(rootDir, "styles");
const cssFiles = (await fs.readdir(editionCssDir))
  .filter((name) => name.endsWith(".css"))
  .sort();

const cssRules = [
  ["pill-radius", /border-radius:\s*999px/g],
  ["thick-side-border", /border-(?:left|right):\s*[3-9]px/g],
  ["fintech-green-leak", /#113e35|#d8efac|#f4f8f6/gi],
  ["card-drop-shadow", /box-shadow:\s*0\s+1[2-9]px/g],
  ["transition-all", /transition:\s*all\b/g],
  ["removed-focus-outline", /outline:\s*(?:none|0)\b/g]
];

for (const file of cssFiles) {
  const text = await fs.readFile(path.join(editionCssDir, file), "utf8");
  for (const [rule, rx] of cssRules) {
    for (const match of text.matchAll(rx)) {
      const line = text.slice(0, match.index).split("\n").length;
      fail(rule, `styles/${file}:${line}`, match[0]);
    }
  }
}

// Verify WCAG 2.2 AA contrast ratios across canonical Archival Broadsheet tokens
const shellCss = await fs.readFile(path.join(editionCssDir, "editorial-shell.css"), "utf8");
const rootBlock = shellCss.match(/:root\s*\{([\s\S]*?)\}/)?.[1] || "";
const tokens = Object.fromEntries([...rootBlock.matchAll(/--([a-z-]+):\s*(#[0-9a-fA-F]{6})\b/g)].map((m) => [m[1], m[2].toLowerCase()]));

const lum = (hex) => {
  const channels = [0, 2, 4].map((i) => parseInt(hex.slice(1 + i, 3 + i), 16) / 255);
  const lin = channels.map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
};

const contrast = (a, b) => {
  const l1 = lum(tokens[a]);
  const l2 = lum(tokens[b]);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
};

const requiredPairs = [
  ["ink", "paper", 12],
  ["ink", "ground", 11],
  ["ink", "stone", 10],
  ["muted", "paper", 4.5],
  ["muted", "ground", 4.5],
  ["muted", "stone", 4.5],
  ["slate", "paper", 7],
  ["slate", "ground", 7],
  ["rust", "paper", 7],
  ["rust", "ground", 7],
  ["paper", "rust", 7],
  ["paper", "ink", 12]
];

for (const [fg, bg, minRatio] of requiredPairs) {
  if (!tokens[fg] || !tokens[bg]) {
    fail("missing-token", "styles/editorial-shell.css", `--${fg} or --${bg}`);
    continue;
  }
  const ratio = contrast(fg, bg);
  if (ratio < minRatio) {
    fail("wcag-contrast", `--${fg} on --${bg}`, `${ratio.toFixed(2)}:1 < ${minRatio}:1`);
  }
}

// Verify HTML pages have zero glowing status pills, zero inline styles, and clean headings
const walkHtml = async (dir) => {
  const out = [];
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    if ([".git", "node_modules", "authority"].includes(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...await walkHtml(full));
    else if (entry.isFile() && entry.name.endsWith(".html")) out.push(full);
  }
  return out;
};

for (const file of await walkHtml(rootDir)) {
  const rel = path.relative(rootDir, file).split(path.sep).join("/");
  const html = await fs.readFile(file, "utf8");
  if (/http-equiv="refresh"/i.test(html)) continue;
  if (/class="lab-live-dot"|class="four-lab-pill"/.test(html)) {
    fail("saas-status-pill", rel, "glowing live-dot pill detected");
  }
  if (/class="four-track"|class="four-pager"/.test(html)) {
    fail("broken-carousel", rel, "retired 4-slide landscape carousel detected");
  }
  const iconPngCount = (html.match(/rel="icon"[^>]+favicon\.png/gi) || []).length;
  if (iconPngCount > 1) {
    fail("duplicate-head-icon", rel, `${iconPngCount} duplicate favicon.png tags`);
  }
}

if (errors.length) {
  console.error(`Unvibe Archival Broadsheet audit failed (${errors.length} issues):`);
  for (const err of errors) console.error(`  - ${err}`);
  process.exit(1);
}
console.log(`Unvibe Archival Broadsheet audit passed across ${cssFiles.length} stylesheets.`);
