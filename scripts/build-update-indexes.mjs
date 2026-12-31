import { updatesIntro } from "./lib/field-writing.mjs";
import { notePath, getLocalizedNote } from "./lib/update-locales.mjs";
import { dualRegisterCopy } from "./lib/dual-register-copy.mjs";
import fs from "fs/promises";
import { withActivityTitles } from "./lib/activity-copy.mjs";
import path from "path";
import { fileURLToPath } from "url";
import { writeFileAtomically } from "./lib/write-atomically.mjs";
import { activityCheckLabels, formatActivityCheck } from "./lib/activity-time.mjs";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const siteUrl = "https://armeltenkiang.com";
const notes = JSON.parse(await fs.readFile(path.join(rootDir, "data/update-notes.json"), "utf8")).items || [];
const updates = JSON.parse(await fs.readFile(path.join(rootDir, "data/updates.json"), "utf8"));
updates.items = (updates.items || []).map(withActivityTitles);
let dispatches = [];
try {
  const dispData = JSON.parse(await fs.readFile(path.join(rootDir, "data/observatory/dispatches.json"), "utf8"));
  dispatches = Array.isArray(dispData.dispatches) ? dispData.dispatches : [];
} catch {
  // Optional observatory dispatches
}

const obsDispatchesCopy = {
  it: {
    heading: "Dall’Osservatorio di Ricerca",
    openLab: "Apri l’Osservatorio",
    note: "Aggiornamenti di ricerca e commenti in prima persona pubblicati dall’Osservatorio di Ricerca.",
    sourceLabel: "Osservatorio di Ricerca"
  },
  en: {
    heading: "From The Research Observatory",
    openLab: "Open Observatory",
    note: "Research updates and first-person commentary pushed directly from The Research Observatory.",
    sourceLabel: "Research Observatory"
  },
  fr: {
    heading: "Depuis l’Observatoire de Recherche",
    openLab: "Ouvrir l’Observatoire",
    note: "Mises à jour de recherche et commentaires à la première personne publiés depuis l’Observatoire de Recherche.",
    sourceLabel: "Observatoire de Recherche"
  },
  pt: {
    heading: "Do Observatório de Investigação",
    openLab: "Abrir o Observatório",
    note: "Atualizações de investigação e comentários na primeira pessoa publicados a partir do Observatório de Investigação.",
    sourceLabel: "Observatório de Investigação"
  }
};

const routes = {
  it: "/it/updates/",
  en: "/updates/",
  fr: "/fr/updates/",
  pt: "/pt/updates/"
};

const localeData = {
  it: {
    locale: "it-IT", og: "it_IT", home: "/", projects: "/projects/", research: "/research/", about: "/about/",
    nav: ["Home", "Progetti", "Ricerca", "Aggiornamenti", "Profilo"],
    skip: "Vai al contenuto", heading: "Aggiornamenti di programmazione",
    title: "Aggiornamenti di programmazione — Armel Tenkiang",
    description: "Note tecniche di Armel Tenkiang basate su commit verificati, fonti di progetto e modifiche pubblicate.",
    notesCopy: "Note tecniche di Armel Tenkiang ricavate da commit e prove di rilascio verificabili. Ogni voce distingue il codice attuale dal lavoro storico.",
    recentCopy: "Feed mobile dei progetti. Le note sopra restano il registro permanente e indicizzabile.",
    original: "Le note si aprono nella lingua selezionata. I link esterni rimandano alle fonti originali.", historical: "Storico",
    footer: "Sistemi, ricerca e note di progetto."
  },
  en: {
    locale: "en-US", og: "en_US", home: "/en/", projects: "/en/projects/", research: "/en/research/", about: "/en/about/",
    nav: ["Home", "Projects", "Research", "Updates", "About"],
    skip: "Skip to content", heading: "Programming Updates",
    title: "Programming Updates — Armel Tenkiang",
    description: "Technical notes by Armel Tenkiang based on verified commits, project sources, and published changes.",
    notesCopy: "Technical notes by Armel Tenkiang, written from verifiable project commits and release evidence. Each entry distinguishes current code from historical work.",
    recentCopy: "A rolling project feed. The notes above remain the permanent, indexable record.",
    original: "Notes open in the selected language. External links lead to the original sources.", historical: "Historical",
    footer: "Systems, research, and project notes."
  },
  fr: {
    locale: "fr-FR", og: "fr_FR", home: "/fr/", projects: "/fr/projects/", research: "/fr/research/", about: "/fr/about/",
    nav: ["Accueil", "Projets", "Recherche", "Notes", "Profil"],
    skip: "Aller au contenu", heading: "Notes de programmation",
    title: "Notes de programmation — Armel Tenkiang",
    description: "Notes techniques d’Armel Tenkiang fondées sur des commits vérifiés, des sources de projet et des changements publiés.",
    notesCopy: "Notes techniques d’Armel Tenkiang tirées de commits et de preuves de publication vérifiables. Chaque entrée distingue le code actuel du travail historique.",
    recentCopy: "Flux courant des projets. Les notes ci-dessus restent le registre permanent et indexable.",
    original: "Les notes s’ouvrent dans la langue choisie. Les liens externes renvoient aux sources originales.", historical: "Historique",
    footer: "Systèmes, recherche et notes de projet."
  },
  pt: {
    locale: "pt-PT", og: "pt_PT", home: "/pt/", projects: "/pt/projects/", research: "/pt/research/", about: "/pt/about/",
    nav: ["Início", "Projetos", "Investigação", "Notas", "Perfil"],
    skip: "Ir para o conteúdo", heading: "Notas de programação",
    title: "Notas de programação — Armel Tenkiang",
    description: "Notas técnicas de Armel Tenkiang baseadas em commits verificados, fontes dos projetos e alterações publicadas.",
    notesCopy: "Notas técnicas de Armel Tenkiang elaboradas a partir de commits e provas de publicação verificáveis. Cada entrada distingue o código atual do trabalho histórico.",
    recentCopy: "Feed corrente dos projetos. As notas acima permanecem como registo permanente e indexável.",
    original: "As notas abrem na língua selecionada. As ligações externas remetem para as fontes originais.", historical: "Histórico",
    footer: "Sistemas, investigação e notas de projeto."
  }
};



const escapeHtml = (value) => String(value ?? "")
  .replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;").replaceAll("'", "&#39;");

const safeUrl = (value) => {
  if (/^\/(?!\/)/.test(String(value || ""))) return String(value);
  const parsed = new URL(value);
  return ["http:", "https:"].includes(parsed.protocol) ? parsed.href : "/updates/";
};

const formatDate = (value, locale, options) => new Intl.DateTimeFormat(locale, {
  timeZone: "UTC", ...options
}).format(new Date(value));

const renderObservatoryItems = (lang, config) => {
  if (!dispatches.length) return "";
  const copy = obsDispatchesCopy[lang] || obsDispatchesCopy.en;
  const localizedTitles = dualRegisterCopy[lang]?.observatory?.dispatchTitles || {};
  const obsRoute = `${config.research}observatory/`;
  const rows = dispatches.slice(0, 5).map((d) => {
    const translated = localizedTitles[d.id];
    const titleText = translated || d.title;
    const langAttr = translated || lang === "en" ? "" : ' lang="en"';
    return `          <li><a href="${obsRoute}#dispatch-${escapeHtml(d.slug)}"><time class="update-date" datetime="${escapeHtml(d.publishedDate)}">${escapeHtml(formatDate(`${d.publishedDate}T00:00:00Z`, config.locale, { day: "numeric", month: "short", year: "numeric" }))}</time><span class="update-project">${escapeHtml(copy.sourceLabel)}</span><span class="update-title"${langAttr}>${escapeHtml(titleText)}</span></a></li>`;
  }).join("\n");
  return `      <section class="page-section writing-archive" id="observatory-dispatches">
        <div class="writing-archive-head">
          <h2>${escapeHtml(copy.heading)}</h2>
          <a href="${obsRoute}">${escapeHtml(copy.openLab)} <span aria-hidden="true">→</span></a>
        </div>
        <ul class="updates-list">
${rows}
        </ul>
        <p class="section-note">${escapeHtml(copy.note)}</p>
      </section>\n`;
};

const renderNoteItems = (lang, config) => notes.map((note) => {
  const title = getLocalizedNote(note, lang).title;
  const status = note.historical ? `<span class="update-status">${escapeHtml(config.historical)}</span>` : "";
  return `          <li><a href="${notePath(note.slug, lang)}" hreflang="${lang}"><time class="update-date" datetime="${escapeHtml(note.date.slice(0, 10))}">${escapeHtml(formatDate(note.date, config.locale, { day: "numeric", month: "short", year: "numeric" }))}</time><span class="update-project">${escapeHtml(note.source)}</span><span class="update-title">${escapeHtml(title)}${status}</span></a></li>`;
}).join("\n");

const renderRecentItems = (config) => (updates.items || []).slice(0, 5).map((item) =>
  `          <li><a href="${escapeHtml(safeUrl(item.display_urls?.[config.locale.slice(0, 2)] || item.url))}"><time class="update-date" datetime="${escapeHtml(item.date || "")}">${escapeHtml(formatDate(item.date, config.locale, { month: "long", year: "numeric" }))}</time><span class="update-project">${escapeHtml(item.source)}</span><span class="update-title">${escapeHtml(item.display_titles?.[config.locale.slice(0, 2)] || item.title)}</span></a></li>`
).join("\n");

const renderAlternates = () => Object.entries(routes).map(([lang, route]) =>
  `    <link rel="alternate" hreflang="${lang}" href="${siteUrl}${route}" />`
).concat(`    <link rel="alternate" hreflang="x-default" href="${siteUrl}${routes.en}" />`).join("\n");

const renderLanguageSwitch = (active) => Object.entries(routes).map(([lang, route]) =>
  `        <a${lang === active ? ' class="active" aria-current="page"' : ""} href="${route}" lang="${lang}">${lang.toUpperCase()}</a>`
).join("\n");

const renderPage = (lang) => {
  const config = localeData[lang];
  const canonical = `${siteUrl}${routes[lang]}`;
  const checked = formatActivityCheck(updates, config.locale);
  const checkedLabel = activityCheckLabels[lang];
  const intro = updatesIntro(lang, notes, config);
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${canonical}#updates`,
    url: canonical,
    name: config.title,
    description: config.description,
    inLanguage: lang,
    author: { "@type": "Person", "@id": `${siteUrl}/#person`, name: "Armel Tenkiang", url: `${siteUrl}${config.about}` }
  };
  return `<!doctype html>
<html lang="${lang}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${escapeHtml(config.title)}</title>
    <meta name="description" content="${escapeHtml(config.description)}" />
    <meta name="robots" content="index, follow" />
    <meta name="author" content="Armel Tenkiang" />
    <meta name="theme-color" content="#f5f3ec" />
    <link rel="canonical" href="${canonical}" />
${renderAlternates()}
    <link rel="author" href="${config.about}" />
    <link rel="me" href="https://github.com/Fuzzyslippers412" />
    <link rel="me" href="https://soundcloud.com/armel-tenkiang" />
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    <link rel="icon" href="/favicon.ico" sizes="16x16 32x32" />
    <link rel="icon" href="/favicon-48.png" type="image/png" sizes="48x48" />
    <link rel="icon" href="/favicon.png" type="image/png" sizes="512x512" />
    <link rel="apple-touch-icon" sizes="180x180" href="/favicon.png" />
    <link rel="manifest" href="/site.webmanifest" />
    <link rel="alternate" type="application/atom+xml" title="Armel Tenkiang — Technical Notes" href="/feed.xml" />
    <meta property="og:title" content="${escapeHtml(config.title)}" />
    <meta property="og:description" content="${escapeHtml(config.description)}" />
    <meta property="og:locale" content="${config.og}" />
    <meta property="og:site_name" content="Armel Tenkiang" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="${siteUrl}/og-image.png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="Armel Tenkiang — systems, research, and software" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(config.title)}" />
    <meta name="twitter:description" content="${escapeHtml(config.description)}" />
    <meta name="twitter:image" content="${siteUrl}/og-image.png" />
    <meta name="twitter:image:alt" content="Armel Tenkiang — systems, research, and software" />
    <link rel="preload" href="/fonts/satoshi-variable.woff2" as="font" type="font/woff2" crossorigin />
    <link rel="stylesheet" href="/style.css?v=30" />
    <script src="/scripts/updates.js" defer></script>
    <script type="application/ld+json">
${JSON.stringify(schema, null, 2)}
    </script>
  </head>
  <body class="updates-view">
    <a class="skip-link" href="#main-content">${escapeHtml(config.skip)}</a>
    <div class="bg"><div class="orb orb-a"></div><div class="orb orb-b"></div><div class="grid"></div></div>
    <header class="site-header">
      <a class="logo" href="${config.home}" aria-label="Armel Tenkiang — Home">A</a>
      <nav class="nav" aria-label="Primary">
        <a href="${config.home}">${config.nav[0]}</a><a href="${config.projects}">${config.nav[1]}</a><a href="${config.research}">${config.nav[2]}</a><a href="${routes[lang]}" aria-current="page">${config.nav[3]}</a><a href="${config.about}">${config.nav[4]}</a>
      </nav>
      <div class="lang-switch" aria-label="Language">
${renderLanguageSwitch(lang)}
      </div>
    </header>
    <main id="main-content" class="page">
      <nav class="breadcrumbs" aria-label="Breadcrumb"><a href="${config.home}">Armel Tenkiang</a><span aria-hidden="true">/</span><span aria-current="page">${escapeHtml(config.nav[3])}</span></nav>
      ${intro.hero}
${renderObservatoryItems(lang, config)}      <section class="page-section writing-archive" id="notes">
        <div class="writing-archive-head">
          <h2>${escapeHtml(intro.heading)}</h2>
          ${intro.filter}
        </div>
        <ul id="note-list" class="updates-list" data-update-archive>
${renderNoteItems(lang, config)}
        </ul>
        <p class="section-note">${escapeHtml(config.notesCopy)}</p>
      </section>
      <section class="page-section writing-archive" id="activity">
        <div class="writing-archive-head">
          <h2>${escapeHtml(intro.activity)}</h2>
          <a href="/feed.xml">Atom <span aria-hidden="true">↗</span></a>
        </div>
        <ul class="updates-list" data-updates>
${renderRecentItems(config)}
        </ul>
        <p class="section-note">${escapeHtml(config.recentCopy)} ${escapeHtml(config.original)}</p>
        <p class="updates-note updates-updated" data-updated-at data-prefix="${escapeHtml(checkedLabel)}">${escapeHtml(checkedLabel)} ${escapeHtml(checked)}</p>
      </section>
    </main>
    <footer class="site-footer"><div class="footer-signature"><a href="${config.home}">Armel Tenkiang</a><span>${escapeHtml(config.footer)}</span></div></footer>
  </body>
</html>
`;
};

for (const lang of Object.keys(routes)) {
  const relative = routes[lang] === "/updates/" ? "updates/index.html" : `${routes[lang].slice(1)}index.html`;
  const target = path.join(rootDir, relative);
  await fs.mkdir(path.dirname(target), { recursive: true });
  await writeFileAtomically(target, renderPage(lang), "utf8");
}

console.log("Wrote 4 localized programming-update indexes.");
