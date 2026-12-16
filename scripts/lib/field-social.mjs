// Optional. Run node scripts/lib/field-social.mjs [path-to-playwright-package] [browser-channel].
// Without arguments this uses Playwright installed locally or on NODE_PATH and bundled Chromium.
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { editorial, escapeHtml, languages, origin, readData } from "./editorial-content.mjs";
import { editionSocialCovers } from "./edition-assets.mjs";
import { writeFileAtomically } from "./write-atomically.mjs";

const { chromium } = createRequire(import.meta.url)(process.argv[2] ? resolve(process.argv[2]) : "playwright");
const file = name => fileURLToPath(new URL(`../../${name}`, import.meta.url));
const font = name => readFile(file(`fonts/${name}-latin.woff2`), "base64");
const serif = await font("newsreader");
const sans = await font("hanken-grotesk");
const landscape = await readFile(file("media/atlas/landscape.svg"), "utf8");
const { projects } = await readData("projects");
const label = slug => escapeHtml(slug === "mudeca" ? "MUDECA" : projects.find(p => p.slug === slug).name);

// Place the labels in the illustration's own coordinate system to match its leader lines.
function cover(lang) {
  const role = escapeHtml(editorial.locales[lang].role);
  const [profession, research] = role.split(/ (?=(?:and|et|e) )/);
  if (!research) throw new Error(`Review the social cover line break for ${lang}`);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" xml:lang="${lang}" role="img" aria-labelledby="title desc">
  <title id="title">Armel Tenkiang</title>
  <desc id="desc">${role} · ${new URL(origin).hostname}</desc>
  <style>
    @font-face{font-family:Newsreader;src:url(data:font/woff2;base64,${serif});font-weight:200 800}
    @font-face{font-family:Hanken;src:url(data:font/woff2;base64,${sans});font-weight:400 600}
    text{text-rendering:geometricPrecision;font-family:Newsreader,Georgia,serif;letter-spacing:-.04em}
    .role{font-family:Hanken,sans-serif;font-weight:450;letter-spacing:-.025em}
  </style>
  <rect width="1200" height="630" fill="#113e35"/>
  <g fill="#f4f8f6">
    <g font-size="116">
      <text x="58" y="241" style="letter-spacing:-.055em">Armel</text>
      <text transform="translate(61 353) skewX(-13)" style="letter-spacing:-.055em" fill="#d8efac" font-weight="375">Tenkiang</text>
    </g>
    <g font-size="34">
      <text class="role" x="60" y="449">${profession}</text>
      <text class="role" x="60" y="490">${research}</text>
    </g>
    <g transform="translate(502 110.2) scale(.8)">
      ${landscape.replace("<svg ", '<svg width="860" height="512" ')}
      <g font-size="39" text-anchor="middle">
        <text x="190" y="54">${label("kinfolio")}</text>
        <text x="635" y="54">${label("door-notes")}</text>
        <text x="190" y="491">${label("theo-farm")}</text>
        <text x="635" y="491">${label("mudeca")}</text>
      </g>
    </g>
  </g>
</svg>\n`;
}

const browser = await chromium.launch({ channel: process.argv[3] });
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  for (const lang of languages) {
    const svg = cover(lang);
    await page.setContent(`<style>body{margin:0}</style>${svg}`);
    await page.evaluate(async () => {
      await document.fonts.ready;
      if ([...document.fonts].some(f => f.status !== "loaded")) throw new Error("Cover fonts did not load");
      for (const text of document.querySelectorAll(".role")) {
        if (text.getBoundingClientRect().right > 500) throw new Error(`Role too wide: ${text.textContent}`);
      }
    });
    const png = await page.screenshot();
    await writeFileAtomically(file(editionSocialCovers[lang]), png);
    if (lang === "en") {
      await writeFileAtomically(file("og-image.png"), png);
      await writeFileAtomically(file("og-image.svg"), svg);
    }
  }
} finally {
  await browser.close();
}
