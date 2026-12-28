// Run: node scripts/lib/field-social.mjs [path-to-playwright-package] [browser-channel]
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { editorial, escapeHtml, languages, origin } from "./editorial-content.mjs";
import { editionSocialCovers } from "./edition-assets.mjs";
import { writeFileAtomically } from "./write-atomically.mjs";

const { chromium } = createRequire(import.meta.url)(process.argv[2] ? resolve(process.argv[2]) : "playwright");
const file = (name) => fileURLToPath(new URL(`../../${name}`, import.meta.url));
const font = (name) => readFile(file(`fonts/${name}.woff2`), "base64");
const serif = await font("newsreader-latin");
const sans = await font("satoshi-variable");
const mono = await font("fragment-mono-latin");

const folioLabels = {
  it: {
    folio: "Informatica e prove verificabili",
    sheet: "14 sistemi, 5 indagini dal 2022, 4 edizioni",
    press: "Banco di prova: fonti primarie",
    p1: ["Tavola 1: Archivio", "“M. Vale” vs Cens. 1910"],
    p2: ["Tavola 2: Fonti", "Fonti certe vs aperte"],
    p3: ["Tavola 3: 120 Hz", "1,37 ms vs 14,31 ms"],
    p4: ["Tavola 4: Osservatorio", "Lab Ricerca", "Serie 2022–2026"]
  },
  en: {
    folio: "Computing and verifiable evidence",
    sheet: "14 systems, 5 investigations since 2022, 4 editions",
    press: "Proof press: primary evidence",
    p1: ["Plate 1: Archive", "“M. Vale” vs 1910 Roll"],
    p2: ["Plate 2: Provenance", "Verified vs open leads"],
    p3: ["Plate 3: 120 Hz tick", "1.37 ms vs 14.31 ms"],
    p4: ["Plate 4: Observatory", "Research Lab", "2022 to 2026 series"]
  },
  fr: {
    folio: "Informatique et preuves vérifiables",
    sheet: "14 systèmes, 5 enquêtes depuis 2022, 4 éditions",
    press: "Banc d’épreuve : preuves primaires",
    p1: ["Planche 1 : Archives", "« M. Vale » vs 1910"],
    p2: ["Planche 2 : Sources", "Pistes sûres vs ouvertes"],
    p3: ["Planche 3 : 120 Hz", "1,37 ms vs 14,31 ms"],
    p4: ["Planche 4 : Observatoire", "Labo Recherche", "Séries 2022 à 2026"]
  },
  pt: {
    folio: "Computação e evidência verificável",
    sheet: "14 sistemas, 5 investigações desde 2022, 4 edições",
    press: "Prensa de prova: fontes primárias",
    p1: ["Prancha 1: Arquivo", "«M. Vale» vs Censo 1910"],
    p2: ["Prancha 2: Fontes", "Fontes certas vs abertas"],
    p3: ["Prancha 3: 120 Hz", "1,37 ms vs 14,31 ms"],
    p4: ["Prancha 4: Observatório", "Lab Investigação", "Séries 2022 a 2026"]
  }
};

function cover(lang) {
  const role = escapeHtml(editorial.locales[lang].role);
  const f = folioLabels[lang] || folioLabels.en;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" xml:lang="${lang}" role="img" aria-labelledby="title desc">
  <title id="title">Armel Tenkiang</title>
  <desc id="desc">${role}, ${new URL(origin).hostname}</desc>
  <style>
    @font-face{font-family:Newsreader;src:url(data:font/woff2;base64,${serif});font-weight:200 800}
    @font-face{font-family:Satoshi;src:url(data:font/woff2;base64,${sans});font-weight:300 900}
    @font-face{font-family:FragMono;src:url(data:font/woff2;base64,${mono});font-weight:400}
    .serif{font-family:Newsreader,Georgia,serif;letter-spacing:-.048em}
    .sans{font-family:Satoshi,sans-serif;letter-spacing:-.018em}
    .mono{font-family:FragMono,monospace;letter-spacing:.01em}
  </style>
  <rect width="1200" height="630" fill="#f2ede2"/>
  <rect x="28" y="28" width="1144" height="574" fill="none" stroke="#171917" stroke-width="3"/>
  <rect x="35" y="35" width="1130" height="560" fill="none" stroke="#bfb6a2" stroke-width="1"/>
  <line x1="68" y1="104" x2="1132" y2="104" stroke="#171917" stroke-width="1.5"/>

  <!-- Engraved Printer's Seal & Folio Header -->
  <g transform="translate(68 54)">
    <rect width="34" height="34" fill="#171917"/>
    <path fill="#f2ede2" d="M8.5 26.5 16 7h2.5l7.5 19.5h-3L17.1 10.6 11.4 26.5Z"/>
    <path d="M10.5 20c4-1.8 8 1.8 13.5-.2" fill="none" stroke="#c85a3b" stroke-width="1.8"/>
    <text class="mono" x="50" y="22" font-size="14.5" fill="#8e2b1b">${escapeHtml(f.folio)}</text>
    <text class="mono" x="1064" y="22" font-size="14" text-anchor="end" fill="#464a43">armeltenkiang.com</text>
  </g>

  <!-- Left Monograph Masthead -->
  <g transform="translate(68 232)">
    <text class="serif" x="0" y="0" font-size="112" fill="#171917">Armel</text>
    <text class="serif" x="0" y="106" font-size="112" fill="#243845">Tenkiang</text>
    <line x1="0" y1="142" x2="490" y2="142" stroke="#bfb6a2" stroke-width="1.2"/>
    <text class="sans" x="0" y="182" font-size="27" font-weight="500" fill="#171917">${role}</text>
    <text class="mono" x="0" y="228" font-size="13.5" fill="#464a43">${escapeHtml(f.sheet)}</text>
    <!-- Bamileke ndop & Fulani khasa press signature -->
    <g transform="translate(0 256)" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
      <path stroke="#243845" d="M2 12L12 3L22 12L12 21ZM22 12L32 3L42 12L32 21ZM42 12L52 3L62 12L52 21Z"/>
      <path stroke="#bfb6a2" d="M70 12H80"/>
      <path stroke="#8e2b1b" d="M88 5H104L110 9L116 5H154M88 12H124L130 16L136 12H154M88 19H100L106 15L112 19H154"/>
    </g>
  </g>

  <!-- Right Proof Press Specimen & Contact Plate -->
  <g transform="translate(628 138)">
    <rect width="504" height="392" fill="#eae3d4" stroke="#171917" stroke-width="2"/>
    <text class="sans" x="26" y="38" font-size="15" font-weight="600" fill="#822516">${escapeHtml(f.press)}</text>
    <line x1="26" y1="50" x2="478" y2="50" stroke="#171917" stroke-width="1"/>

    <!-- 2x2 Engraved Specimen Contact Grid -->
    <g transform="translate(26 68)">
      <rect width="218" height="136" fill="#f2ede2" stroke="#171917" stroke-width="1.2"/>
      <text class="mono" x="14" y="25" font-size="13" fill="#822516">${escapeHtml(f.p1[0])}</text>
      <text class="serif" x="14" y="64" font-size="31" fill="#171917">Kinfolio</text>
      <text class="mono" x="14" y="96" font-size="13" fill="#464a43">${escapeHtml(f.p1[1])}</text>
      <path d="M14 114C62 104 140 105 196 113" fill="none" stroke="#822516" stroke-width="2" stroke-linecap="round"/>

      <g transform="translate(234 0)">
        <rect width="218" height="136" fill="#f2ede2" stroke="#171917" stroke-width="1.2"/>
        <text class="mono" x="14" y="25" font-size="13" fill="#822516">${escapeHtml(f.p2[0])}</text>
        <text class="serif" x="14" y="64" font-size="31" fill="#171917">Door Notes</text>
        <text class="mono" x="14" y="96" font-size="13" fill="#464a43">${escapeHtml(f.p2[1])}</text>
        <line x1="14" y1="114" x2="122" y2="114" stroke="#171917" stroke-width="2"/>
        <line x1="128" y1="114" x2="198" y2="114" stroke="#822516" stroke-width="2" stroke-dasharray="5 4"/>
      </g>

      <g transform="translate(0 152)">
        <rect width="218" height="136" fill="#1a2126" stroke="#171917" stroke-width="1.2"/>
        <text class="mono" x="14" y="25" font-size="13" fill="#e3b165">${escapeHtml(f.p3[0])}</text>
        <text class="serif" x="14" y="64" font-size="28" fill="#f2ede2">ARADU ZERO</text>
        <text class="mono" x="14" y="96" font-size="13" fill="#bfb6a2">${escapeHtml(f.p3[1])}</text>
        <path d="M14 114h84v-10h24v10h74" fill="none" stroke="#e3b165" stroke-width="2"/>
      </g>

      <g transform="translate(234 152)">
        <rect width="218" height="136" fill="#f2ede2" stroke="#171917" stroke-width="1.2"/>
        <text class="mono" x="14" y="25" font-size="13" fill="#822516">${escapeHtml(f.p4[0])}</text>
        <text class="serif" x="14" y="62" font-size="28" fill="#171917">${escapeHtml(f.p4[1])}</text>
        <text class="mono" x="14" y="94" font-size="13" fill="#464a43">${escapeHtml(f.p4[2])}</text>
        <path d="M14 122c44-2 86-8 126-13s38-6 58-10" fill="none" stroke="#243845" stroke-width="2.4" stroke-linecap="round"/>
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
      if ([...document.fonts].some((f) => f.status !== "loaded")) throw new Error("Cover fonts did not load");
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
