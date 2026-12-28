import { araduCaseHeader } from "./aradu-zero.mjs";
import { editorial, escapeHtml as e } from "./editorial-content.mjs";
import { directoryGroups } from "./illustrated-index.mjs";
import { studyArt } from "./study-art.mjs";
import { studyCopy } from "./study-copy.mjs";

const region = (key, content) => `<!-- presentation:${key}:start -->${content}<!-- presentation:${key}:end -->`;

function studyNav(slug, { lang, config, projectData }) {
  const groups = directoryGroups(projectData);
  const projects = groups.flat();
  const index = projects.findIndex(p => p.slug === slug);
  if (index < 0) throw new Error("Unlisted project " + slug);
  const label = e(editorial.locales[lang].index);
  const link = (offset, direction, caption) => {
    const item = projects[(index + offset + projects.length) % projects.length];
    const root = item.slug === "galidima" ? config.research : config.projects;
    const art = studyArt(item.slug, lang).replace('loading="eager"', 'loading="lazy"');
    return `<a href="${root}${item.slug}/" rel="${direction}">
          <span aria-hidden="true">${art}</span>
          <span><small>${e(caption)}</small>${e(item.name)}</span>
        </a>`;
  };
  return `<nav class="study-nav" aria-label="${label}">
        ${link(-1, "prev", studyCopy[lang].previous)}
        <a href="${config.projects}">${label}</a>
        ${link(1, "next", studyCopy[lang].next)}
      </nav>`;
}

const observatoryCoverArt = {
  it: "Illustrazione dell’Osservatorio: arco meridiano, serie storiche dal 2022 e sigillo di verifica SHA-256",
  en: "Observatory illustration: meridian instrument, longitudinal signal series since 2022, and SHA-256 provenance ledger",
  fr: "Illustration de l’Observatoire : méridien, séries longitudinales depuis 2022 et registre SHA-256",
  pt: "Ilustração do Observatório: meridiano, séries longitudinais desde 2022 e registo SHA-256"
};

function renderObservatoryArt(lang) {
  const label = e(observatoryCoverArt[lang] || observatoryCoverArt.en);
  return `<svg class="study-print" viewBox="0 0 480 300" role="img" aria-label="${label}">
    <defs>
      <pattern id="obs-grid" width="16" height="16" patternUnits="userSpaceOnUse">
        <path d="M16 0H0v16" fill="none" stroke="#313d46" stroke-width=".75"/>
      </pattern>
    </defs>
    <rect width="480" height="300" fill="#1a2126"/>
    <rect width="480" height="300" fill="url(#obs-grid)"/>
    <circle cx="298" cy="146" r="108" fill="none" stroke="#5d6f7a" stroke-width="1.2" stroke-dasharray="4 4"/>
    <circle cx="298" cy="146" r="82" fill="#141a1e" stroke="#f2ede2" stroke-width="1.5"/>
    <path d="M190 146h216M298 38v216" stroke="#42515a" stroke-width="1"/>
    <path d="M226 192c34-12 58-42 86-56s46-28 72-48" fill="none" stroke="#e3b165" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M226 206c38-4 68-18 98-22s44 6 62 14" fill="none" stroke="#c85a3b" stroke-width="2.2" stroke-dasharray="5 4" stroke-linecap="round"/>
    <g fill="#141a1e" stroke="#e3b165" stroke-width="2.2">
      <circle cx="226" cy="192" r="5"/><circle cx="272" cy="164" r="5"/><circle cx="312" cy="136" r="5"/><circle cx="350" cy="112" r="5"/><circle cx="384" cy="88" r="5.5" fill="#f2ede2"/>
    </g>
    <g transform="translate(30 40) rotate(-3 95 95)">
      <rect width="188" height="198" fill="#f2ede2" stroke="#171917" stroke-width="2"/>
      <rect x="10" y="10" width="168" height="178" fill="none" stroke="#bfb6a2" stroke-width=".9"/>
      <text x="20" y="31" font-size="9.5" class="four-art-mono" letter-spacing="1.6" fill="#822516">SHA-256 RECORD</text>
      <path d="M20 40h148" stroke="#bfb6a2"/>
      <text x="20" y="66" font-size="22" class="four-art-serif" fill="#171917">2022 → 2026</text>
      <g>
        <rect x="22" y="124" width="22" height="36" fill="#5e717c"/>
        <rect x="52" y="112" width="22" height="48" fill="#3e535f"/>
        <rect x="82" y="96" width="22" height="64" fill="#243845"/>
        <rect x="112" y="78" width="22" height="82" fill="#171917"/>
        <rect x="142" y="92" width="22" height="68" fill="#8e2b1b"/>
      </g>
      <path d="M20 162h148" stroke="#8a8270" stroke-width="1.2"/>
      <text x="20" y="179" font-size="8.5" class="four-art-mono" letter-spacing="1.1" fill="#464a43">100/100 PROVENANCE</text>
    </g>
  </svg>`;
}

export function frameReading(html, context) {
  const { lang, route, config, project } = context;
  if (!project && !(route !== config.research && route.startsWith(config.research)) && !html.includes('class="update-note-view"')) return html;
  const isObservatory = route === config.research + "observatory/";
  const slug = project?.slug || (route === config.research + "galidima/" ? "galidima" : "");
  // Build the wrappers last so the original byline, links and headings remain source data.
  const attribute = slug ? ` data-study="${e(slug)}"` : "";
  const open = region("cover-open", `<div class="atlas-cover"><div class="atlas-heading"${attribute}>`);
  const graphic = slug
    ? `<div class="atlas-visual">${studyArt(slug, lang)}</div>`
    : (isObservatory ? `<div class="atlas-visual">${renderObservatoryArt(lang)}</div>` : "");
  const close = region("cover-close", `</div>${graphic}</div>`);
  if (slug) {
    const intro = slug === "aradu-zero" ? araduCaseHeader(lang).title
      : `<p class="atlas-intro">${e(studyCopy[lang].titles[slug])}</p>`;
    html = html.replace("</h1>", "</h1>" + region("cover-title", intro));
    html = html.replace(/\s*<\/main>/, end => region("study-nav", studyNav(slug, context)) + end);
  }
  const end = /<p class="page-byline">[\s\S]*?<\/p>(?:\s*<div class="(?:cta|atlas-actions)">[\s\S]*?<\/div>)?/;
  if (!end.test(html)) throw new Error(`Missing article byline for ${route}`);
  return html.replace(/<main\b[^>]*>/, block => block + open).replace(end, block => block + close);
}
