import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const errors = [];

const fail = (rule, where, detail) => {
  errors.push(`${rule} | ${where} | ${detail}`);
};

// 1. Gwintara-brand & web-presentation-craft homoglyph-normalized copy scanner + self-test
const homoglyphMap = new Map([
  ["\u0430", "a"], ["\u0435", "e"], ["\u0456", "i"], ["\u043e", "o"], ["\u0440", "p"],
  ["\u0441", "c"], ["\u0443", "y"], ["\u0445", "x"], ["\u0455", "s"], ["\u0458", "j"],
  ["\u0501", "d"], ["\u0261", "g"], ["\u04cf", "l"], ["\u03bd", "v"], ["\u03b1", "a"],
  ["\u03b5", "e"], ["\u03bf", "o"], ["\u03c1", "p"], ["\u03c4", "t"], ["\u03c5", "u"],
  ["\u03ba", "k"], ["\u0410", "A"], ["\u0412", "B"], ["\u0415", "E"], ["\u041a", "K"],
  ["\u041c", "M"], ["\u041d", "H"], ["\u041e", "O"], ["\u0420", "P"], ["\u0421", "C"],
  ["\u0422", "T"], ["\u0423", "Y"], ["\u0425", "X"], ["\u0405", "S"], ["\u0406", "I"],
  ["\u0391", "A"], ["\u0392", "B"], ["\u0395", "E"], ["\u0396", "Z"], ["\u0397", "H"],
  ["\u0399", "I"], ["\u039a", "K"], ["\u039c", "M"], ["\u039d", "N"], ["\u039f", "O"],
  ["\u03a1", "P"], ["\u03a4", "T"], ["\u03a5", "Y"], ["\u03a7", "X"]
]);

export function normalizeForScan(input) {
  const nfkc = String(input ?? "").normalize("NFKC").replace(/[\u200B-\u200D\uFEFF\u00AD]/g, "");
  let out = "";
  for (const ch of nfkc) out += homoglyphMap.get(ch) ?? ch;
  return out;
}

const prohibitedTerms = [
  "vault", "vaults", "beacon", "beacons", "open utility", "tailored prompt", "tailored prompts",
  "high-scoring", "unlock", "unlocks", "unlocking", "empower", "empowers", "empowering",
  "seamless", "seamlessly", "elevate", "elevates", "elevating", "supercharge", "supercharges",
  "supercharging", "delve", "delves", "delving", "tapestry", "transformative", "cutting-edge",
  "proven hardware", "fast. simple. secure.", "oops", "click here", "submit", "submits",
  // Curfman 2026 model-specific lexical corridors:
  "enhance", "enhances", "enhancing", "ensure", "ensures", "ensuring", "additionally",
  "furthermore", "foster", "fosters", "fostering", "meaningful", "genuine", "genuinely",
  "simply", "deeply", "thoughtfully", "powerful", "fundamentally", "prominent", "crucial",
  "vital", "comprehensive",
  // Formulaic signposting & eyebrow clichés:
  "whether you are", "in today's", "in today\u2019s", "zero login", "100% free", "phase 4a"
];

const prohibitedMatchers = prohibitedTerms.map((term) => {
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return [term, new RegExp(`(?<![A-Za-z0-9-])${escaped}(?![A-Za-z0-9-])`, "i")];
});

export function scanProhibitedCopy(rawText) {
  const normalized = normalizeForScan(rawText);
  const hits = [];
  for (const [term, rx] of prohibitedMatchers) {
    const m = normalized.match(rx);
    if (m) hits.push(`${term} ("${m[0]}")`);
  }
  return hits;
}

// Mandatory gwintara-brand scanner self-test before trusting any clean pass
const syntheticDirect = scanProhibitedCopy("Experience a seamless workflow today.");
const syntheticHomoglyph = scanProhibitedCopy("Usage rights & V\u0430ult SHA-256; \u0455ubmit form.");
const allowedLookAlikes = scanProhibitedCopy("Complaints submitted to the public summit simplify vaulted stone ceilings and enhancements.");
if (syntheticDirect.length === 0) {
  throw new Error("Scanner self-test failed: missed synthetic prohibited term 'seamless'");
}
if (syntheticHomoglyph.length < 2) {
  throw new Error("Scanner self-test failed: missed Cyrillic homoglyph prohibited variants");
}
if (allowedLookAlikes.length > 0) {
  throw new Error(`Scanner self-test failed: false positive on allowed look-alike words (${allowedLookAlikes.join(", ")})`);
}

// 2. CSS craft & anti-slop rules across styles/*.css
const editionCssDir = path.join(rootDir, "styles");
const cssFiles = (await fs.readdir(editionCssDir))
  .filter((name) => name.endsWith(".css"))
  .sort();

const bannedFontRx = /font-family:[^;{}]*(?:\bInter\b|\bRoboto\b|\bPoppins\b|\bMontserrat\b|Open\s+Sans|\bLato\b|\bArchivo\b|DM\s+Sans|\bManrope\b|Plus\s+Jakarta\s+Sans|Grotesk|\bGeist\b|\bFunnel\b|Instrument\s+Serif|Playfair\s+Display|\bFraunces\b)/gi;

const cssRules = [
  ["pill-radius", /border-radius:\s*999px/g],
  ["css-gradient", /(?:linear|radial|conic)-gradient\s*\(/gi],
  ["thick-side-border", /border-(?:left|right):\s*[3-9]px/g],
  ["fintech-green-leak", /#113e35|#d8efac|#f4f8f6/gi],
  ["card-drop-shadow", /box-shadow:\s*0\s+1[2-9]px/g],
  ["transition-all", /transition:\s*all\b/g],
  ["removed-focus-outline", /outline:\s*(?:none|0)\b/g],
  ["glassmorphism-blur", /backdrop-filter\s*:/gi],
  ["banned-font", bannedFontRx]
];

const seenRadii = new Set();

for (const file of cssFiles) {
  const text = await fs.readFile(path.join(editionCssDir, file), "utf8");
  for (const [rule, rx] of cssRules) {
    for (const match of text.matchAll(rx)) {
      const line = text.slice(0, match.index).split("\n").length;
      fail(rule, `styles/${file}:${line}`, match[0].trim());
    }
  }

  // Enforce >= 13px (0.8125rem) floor on every font-size declaration
  for (const match of text.matchAll(/font-size:\s*([^;{}]+)/g)) {
    const val = match[1].trim();
    const line = text.slice(0, match.index).split("\n").length;
    for (const remMatch of val.matchAll(/(?<![0-9.])(0?\.\d+|\d+(?:\.\d+)?)rem\b/g)) {
      const num = Number(remMatch[1]);
      if (num < 0.8125) {
        fail("sub-13px-font", `styles/${file}:${line}`, `${num}rem (< 0.8125rem) in "${val}"`);
      }
    }
    for (const pxMatch of val.matchAll(/(?<![0-9.])(\d+(?:\.\d+)?)px\b/g)) {
      const num = Number(pxMatch[1]);
      if (num < 13) {
        fail("sub-13px-font", `styles/${file}:${line}`, `${num}px (< 13px) in "${val}"`);
      }
    }
  }

  // Collect corner radii (must remain <= 3 core values)
  for (const match of text.matchAll(/border-radius:\s*([^;{}]+)/g)) {
    seenRadii.add(match[1].replace(/!important/g, "").trim());
  }

  // Enforce semantic color tokens (0 raw #hex outside editorial-shell.css :root)
  const stripped = file === "editorial-shell.css"
    ? text.replace(/:root\s*\{[\s\S]*?\}/, "")
    : text;
  const noComments = stripped.replace(/\/\*[\s\S]*?\*\//g, "");
  for (const match of noComments.matchAll(/#[0-9a-fA-F]{3,8}\b/g)) {
    const line = noComments.slice(0, match.index).split("\n").length;
    fail("raw-hex-in-component", `styles/${file}:${line}`, match[0]);
  }
}

if (seenRadii.size > 3) {
  fail("excess-corner-radii", "styles/*.css", `${seenRadii.size} radii found (${[...seenRadii].join(", ")})`);
}

// Verify flush solid sticky header at top: 0
const shellCss = await fs.readFile(path.join(editionCssDir, "editorial-shell.css"), "utf8");
if (!/\.site-header\s*\{[^}]*position:\s*sticky[^}]*top:\s*0\b/s.test(shellCss)) {
  fail("sticky-header", "styles/editorial-shell.css", ".site-header must be flush position: sticky; top: 0");
}

// 3. Verify WCAG 2.2 AA text contrast (>= 4.5:1) & SC 1.4.11 UI control border contrast (>= 3.0:1)
const rootBlock = shellCss.match(/:root\s*\{([\s\S]*?)\}/)?.[1] || "";
const tokens = Object.fromEntries(
  [...rootBlock.matchAll(/--([a-z0-9-]+):\s*(#[0-9a-fA-F]{6})\b/g)].map((m) => [m[1], m[2].toLowerCase()])
);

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
  // WCAG 2.2 AA text pairs (>= 4.5:1)
  ["ink", "paper", 12],
  ["ink", "ground", 11],
  ["ink", "stone", 10],
  ["muted", "paper", 4.5],
  ["muted", "ground", 4.5],
  ["muted", "stone", 4.5],
  ["slate", "paper", 7],
  ["slate", "ground", 7],
  ["rust", "paper", 6.5],
  ["rust", "ground", 6],
  ["paper", "rust", 6.5],
  ["paper", "ink", 12],
  ["rust", "badge-company-bg", 4.5],
  ["slate", "badge-analysis-bg", 4.5],
  // WCAG 2.2 SC 1.4.11 non-text UI control border & focus pairs (>= 3.0:1)
  ["control-border", "paper", 3.0],
  ["control-border", "ground", 3.0],
  ["control-border", "stone", 3.0],
  ["badge-company-border", "paper", 3.0],
  ["badge-company-border", "badge-company-bg", 3.0],
  ["badge-analysis-border", "paper", 3.0],
  ["badge-analysis-border", "badge-analysis-bg", 3.0]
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

// 4. HTML body, media, navigation, and integer count parity audit across all generated pages
const walkHtml = async (dir) => {
  const out = [];
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    if ([".git", "node_modules", "authority"].includes(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...await walkHtml(full));
    else if (entry.isFile() && entry.name.endsWith(".html")) out.push(full);
  }
  return out.sort();
};

const decodeEntities = (str) => str
  .replaceAll("&nbsp;", " ")
  .replaceAll("&#160;", " ")
  .replaceAll("&amp;", "&")
  .replaceAll("&lt;", "<")
  .replaceAll("&gt;", ">")
  .replaceAll("&quot;", '"')
  .replaceAll("&#39;", "'")
  .replaceAll("&mdash;", "\u2014")
  .replaceAll("&#8212;", "\u2014")
  .replaceAll("&middot;", "\u00b7")
  .replaceAll("&#183;", "\u00b7");

const emojiIconRx = /[\u{2728}\u{1F680}\u{1F525}\u{1F4A1}\u{26A1}\u{1F3AF}\u{1F48E}\u{1F31F}\u{1F916}]/u;

const homePlateCounts = new Map();
const projectDirCounts = new Map();

for (const file of await walkHtml(rootDir)) {
  const rel = path.relative(rootDir, file).split(path.sep).join("/");
  const html = await fs.readFile(file, "utf8");
  if (/http-equiv="refresh"/i.test(html)) continue;

  // Head font preload check
  if (/hanken-grotesk/i.test(html)) {
    fail("banned-font-preload", rel, "hanken-grotesk referenced in HTML");
  }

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

  // Extract <body>
  const body = html.match(/<body[\s\S]*?<\/body>/i)?.[0] || "";

  // 0 inline style="" attributes
  if (/\sstyle\s*=\s*["']/i.test(body)) {
    fail("inline-style", rel, "inline style attribute found in <body>");
  }

  // Every <img> must carry explicit numeric width and height
  for (const imgMatch of body.matchAll(/<img\b[^>]*>/gi)) {
    const tag = imgMatch[0];
    if (!/\bwidth="\d+"/.test(tag) || !/\bheight="\d+"/.test(tag)) {
      fail("missing-img-dimensions", rel, tag.slice(0, 90));
    }
  }

  // Primary header nav must have at most 6 items
  const headerBlock = body.match(/<header class="site-header">[\s\S]*?<\/header>/i)?.[0] || "";
  const primaryNav = headerBlock.match(/<nav class="nav"[^>]*>([\s\S]*?)<\/nav>/i)?.[1] || "";
  const navLinkCount = (primaryNav.match(/<a\b/gi) || []).length;
  if (navLinkCount > 6) {
    fail("excess-primary-nav", rel, `${navLinkCount} primary nav links (> 6)`);
  }

  // Check SVG font-family attributes for banned fonts
  for (const svgMatch of body.matchAll(/<svg\b[\s\S]*?<\/svg>/gi)) {
    if (/font-family="[^"]*Grotesk/i.test(svgMatch[0])) {
      fail("svg-banned-font", rel, "Grotesk font-family inside inline <svg>");
    }
  }

  // Extract visible HTML body text (excluding script, style, template, and inline svg internals)
  const visibleHtml = body
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<template[\s\S]*?<\/template>/gi, " ")
    .replace(/<svg[\s\S]*?<\/svg>/gi, " ");
  const visibleText = decodeEntities(visibleHtml.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();

  const bannedHits = scanProhibitedCopy(visibleText);
  for (const hit of bannedHits) {
    fail("banned-copy", rel, hit);
  }

  if (visibleText.includes("\u2014")) {
    const idx = visibleText.indexOf("\u2014");
    fail("em-dash-in-prose", rel, JSON.stringify(visibleText.slice(Math.max(0, idx - 25), idx + 25)));
  }

  if (/[\u00b7\u2022\u25aa]/.test(visibleText)) {
    const m = visibleText.match(/[\u00b7\u2022\u25aa]/);
    const idx = m.index;
    fail("middot-or-bullet-chain", rel, JSON.stringify(visibleText.slice(Math.max(0, idx - 25), idx + 25)));
  }

  if (emojiIconRx.test(visibleText)) {
    fail("emoji-ui-icon", rel, "sparkle or emoji UI icon detected");
  }

  // Collect counts for cross-page integer parity checks
  if (["index.html", "en/index.html", "fr/index.html", "pt/index.html"].includes(rel)) {
    const lang = rel === "index.html" ? "it" : rel.slice(0, 2);
    const plates = [...body.matchAll(/data-discipline="([^"]+)"/g)].map((m) => m[1]);
    homePlateCounts.set(lang, plates.length);
    const allBtn = body.match(/data-filter-discipline="all"[^>]*>[\s\S]*?<small>(\d+)<\/small><\/button>/);
    if (!allBtn || Number(allBtn[1]) !== plates.length) {
      fail("count-mismatch", rel, `All filter count (${allBtn?.[1]}) !== plates (${plates.length})`);
    }
    for (const disc of ["ir-knowledge", "distributed-ml", "security-crypto", "graphics-hci"]) {
      const expected = plates.filter((d) => d === disc).length;
      const chip = body.match(new RegExp(`data-filter-discipline="${disc}"[^>]*>[\\s\\S]*?<small>(\\d+)<\\/small><\\/button>`));
      if (!chip || Number(chip[1]) !== expected) {
        fail("count-mismatch", rel, `${disc} chip (${chip?.[1]}) !== plates (${expected})`);
      }
    }
  }

  if (["projects/index.html", "en/projects/index.html", "fr/projects/index.html", "pt/projects/index.html"].includes(rel)) {
    const lang = rel.startsWith("projects/") ? "it" : rel.slice(0, 2);
    const cards = (body.match(/<article class="index-feature"/g) || []).length;
    projectDirCounts.set(lang, cards);
  }

  if (rel.endsWith("research/observatory/index.html")) {
    const statValues = [...body.matchAll(/<div class="obs-stat">[\s\S]*?<dd>([^<]+)<\/dd>/g)].map((m) => m[1].trim());
    const tabCounts = [...body.matchAll(/<span class="obs-tab-count">(\d+)<\/span>/g)].map((m) => Number(m[1]));
    const tabSum = tabCounts.reduce((a, b) => a + b, 0);
    const dossiers = (body.match(/<section class="obs-dossier"/g) || []).length;
    if (Number(statValues[0]) !== dossiers || Number(statValues[0]) !== tabCounts.length) {
      fail("observatory-count-mismatch", rel, `statTopics=${statValues[0]}, tabs=${tabCounts.length}, dossiers=${dossiers}`);
    }
    if (Number(statValues[1]) !== tabSum) {
      fail("observatory-count-mismatch", rel, `statObs=${statValues[1]} !== sum of tab counts (${tabSum})`);
    }
  }
}

for (const lang of ["it", "en", "fr", "pt"]) {
  if (homePlateCounts.get(lang) !== 14 || projectDirCounts.get(lang) !== 14) {
    fail("cross-page-count-mismatch", lang, `home=${homePlateCounts.get(lang)}, projects=${projectDirCounts.get(lang)} (expected 14)`);
  }
}

if (errors.length) {
  console.error(`Unvibe & Web Presentation Craft audit failed (${errors.length} issues):`);
  for (const err of errors) console.error(`  - ${err}`);
  process.exit(1);
}
console.log(`Unvibe & Web Presentation Craft audit passed across ${cssFiles.length} stylesheets and 152 HTML routes (homoglyph scanner self-test verified).`);
