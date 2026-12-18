import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import { writeFileAtomically } from "./lib/write-atomically.mjs";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const siteUrl = "https://armeltenkiang.com";
const dataDir = path.join(rootDir, "data", "observatory");

const escapeHtml = (value) => String(value ?? "")
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&#39;");

const locales = {
  it: {
    route: "/research/observatory/",
    home: "/",
    projects: "/projects/",
    research: "/research/",
    updates: "/it/updates/",
    about: "/about/",
    ogLocale: "it_IT",
    title: "Osservatorio sulla Trasformazione IA — Armel Tenkiang",
    description: "Osservatorio longitudinale dal 2022 sulla trasformazione industriale guidata dall’IA: dataset scaricabili, grafici, previsioni e fonti ARADU ZERO.",
    eyebrow: "Ricerca pubblica longitudinale",
    heading: "AI Transformation Observatory",
    intro: "Dataset longitudinali dal 2022, fonti primarie archiviate con impronta SHA-256, distinzione esplicita tra fatti verificati e dichiarazioni aziendali, previsioni tracciate e fonti degli episodi di ARADU ZERO.",
    labels: {
      datasets: "Scarica dataset",
      observations: "Osservazioni verificate",
      timeline: "Cronologia storica (dal 2022)",
      predictions: "Registro delle previsioni",
      methodology: "Metodologia e integrità accademica",
      methodologyCopy: "Ogni osservazione quantitativa conserva editore, autore, URL originale, date di pubblicazione e acquisizione, riferimento esatto di pagina o tabella, metodologia di misura, campione, copertura geografica, valore e unità originali, limiti/conflitti di interesse e cronologia append-only delle revisioni. Le note private di ricerca non entrano mai in questo repository.",
      araduNote: "I dati, i grafici e le fonti primarie di questa pagina supportano la produzione degli episodi di ARADU ZERO.",
      date: "Data", metric: "Metrica", value: "Valore", claim: "Tipo", source: "Fonte e riferimento", limits: "Metodologia e limiti",
      target: "Scadenza", forecast: "Previsione", confidence: "Confidenza", criteria: "Criterio di verifica", outcome: "Esito"
    },
    nav: ["Home", "Progetti", "Ricerca", "Aggiornamenti", "Profilo"],
    footer: "Armel Tenkiang — sistemi, ricerca e note di progetto."
  },
  en: {
    route: "/en/research/observatory/",
    home: "/en/",
    projects: "/en/projects/",
    research: "/en/research/",
    updates: "/updates/",
    about: "/en/about/",
    ogLocale: "en_US",
    title: "AI Transformation Observatory — Armel Tenkiang",
    description: "Longitudinal public research (2022+) tracking AI industry transformation with downloadable datasets, charts, methodology, tracked predictions, and ARADU ZERO episode sources.",
    eyebrow: "Longitudinal public research",
    heading: "AI Transformation Observatory",
    intro: "Longitudinal datasets dating back to 2022, primary sources archived with SHA-256 fingerprints, strict separation between verified facts and company-reported claims, tracked predictions, and underlying research for ARADU ZERO episodes.",
    labels: {
      datasets: "Download datasets",
      observations: "Verified observations",
      timeline: "Historical timeline (2022+)",
      predictions: "Tracked prediction ledger",
      methodology: "Methodology and academic provenance",
      methodologyCopy: "Every quantitative observation retains original publisher, author, source URL, publication and retrieval dates, exact page or table locator, measurement methodology, sample size, geographical coverage, original value and unit, limitations/conflicts of interest, and append-only revision history. Private research notebooks never enter this public repository.",
      araduNote: "The underlying data, methodology, charts, and primary citations on this page directly support ARADU ZERO episodes.",
      date: "Date", metric: "Metric", value: "Value", claim: "Claim type", source: "Source and locator", limits: "Methodology and limits",
      target: "Target date", forecast: "Prediction", confidence: "Confidence", criteria: "Resolution criteria", outcome: "Outcome"
    },
    nav: ["Home", "Projects", "Research", "Updates", "About"],
    footer: "Armel Tenkiang — systems, research, and project notes."
  },
  fr: {
    route: "/fr/research/observatory/",
    home: "/fr/",
    projects: "/fr/projects/",
    research: "/fr/research/",
    updates: "/fr/updates/",
    about: "/fr/about/",
    ogLocale: "fr_FR",
    title: "Observatoire de la Transformation IA — Armel Tenkiang",
    description: "Observatoire longitudinal depuis 2022 sur la transformation industrielle par l’IA : données téléchargeables, graphiques, prédictions et sources ARADU ZERO.",
    eyebrow: "Recherche publique longitudinale",
    heading: "AI Transformation Observatory",
    intro: "Jeux de données longitudinaux depuis 2022, sources primaires archivées avec empreinte SHA-256, séparation stricte entre faits vérifiés et déclarations d’entreprises, prédictions suivies et sources des épisodes d’ARADU ZERO.",
    labels: {
      datasets: "Télécharger les données",
      observations: "Observations vérifiées",
      timeline: "Chronologie historique (2022+)",
      predictions: "Registre des prédictions",
      methodology: "Méthodologie et provenance académique",
      methodologyCopy: "Chaque observation quantitative conserve l’éditeur, l’auteur, l’URL d’origine, les dates de publication et de collecte, la référence exacte de page ou de tableau, la méthodologie, l’échantillon, la zone géographique, la valeur et l’unité d’origine, les limites/conflits d’intérêts et l’historique append-only des révisions.",
      araduNote: "Les données, graphiques et sources primaires de cette page étayent directement les épisodes d’ARADU ZERO.",
      date: "Date", metric: "Indicateur", value: "Valeur", claim: "Type", source: "Source et référence", limits: "Méthodologie et limites",
      target: "Échéance", forecast: "Prédiction", confidence: "Confiance", criteria: "Critère de vérification", outcome: "Résultat"
    },
    nav: ["Accueil", "Projets", "Recherche", "Notes", "Profil"],
    footer: "Armel Tenkiang — systèmes, recherche et notes de projet."
  },
  pt: {
    route: "/pt/research/observatory/",
    home: "/pt/",
    projects: "/pt/projects/",
    research: "/pt/research/",
    updates: "/pt/updates/",
    about: "/pt/about/",
    ogLocale: "pt_PT",
    title: "Observatório da Transformação IA — Armel Tenkiang",
    description: "Observatório longitudinal desde 2022 sobre a transformação industrial pela IA: dados descarregáveis, gráficos, previsões e fontes ARADU ZERO.",
    eyebrow: "Investigação pública longitudinal",
    heading: "AI Transformation Observatory",
    intro: "Conjuntos de dados longitudinais desde 2022, fontes primárias arquivadas com hash SHA-256, separação rigorosa entre factos verificados e declarações empresariais, previsões acompanhadas e fontes dos episódios de ARADU ZERO.",
    labels: {
      datasets: "Descarregar dados",
      observations: "Observações verificadas",
      timeline: "Linha temporal histórica (2022+)",
      predictions: "Registo de previsões",
      methodology: "Metodologia e proveniência académica",
      methodologyCopy: "Cada observação quantitativa preserva editora, autor, URL original, datas de publicação e recolha, referência exata de página ou tabela, metodologia, amostra, cobertura geográfica, valor e unidade originais, limitações/conflitos de interesse e histórico append-only de revisões.",
      araduNote: "Os dados, gráficos e citações primárias desta página suportam diretamente os episódios de ARADU ZERO.",
      date: "Data", metric: "Métrica", value: "Valor", claim: "Tipo", source: "Fonte e referência", limits: "Metodologia e limites",
      target: "Prazo", forecast: "Previsão", confidence: "Confiança", criteria: "Critério de verificação", outcome: "Resultado"
    },
    nav: ["Início", "Projetos", "Investigação", "Atualizações", "Perfil"],
    footer: "Armel Tenkiang — sistemas, investigação e notas de projeto."
  }
};

const alternates = {
  en: `${siteUrl}/en/research/observatory/`,
  fr: `${siteUrl}/fr/research/observatory/`,
  pt: `${siteUrl}/pt/research/observatory/`,
  it: `${siteUrl}/research/observatory/`,
  "x-default": `${siteUrl}/research/observatory/`
};

let manifest = { exportedAt: "2026-12-18", janitorScore: 100, topics: [] };
try {
  manifest = JSON.parse(await fs.readFile(path.join(dataDir, "observatory-manifest.json"), "utf8"));
} catch {
  // No synced data yet; render clean empty shell
}

const topicPayloads = [];
for (const item of manifest.topics || []) {
  try {
    const payload = JSON.parse(await fs.readFile(path.join(dataDir, item.slug, "data.json"), "utf8"));
    topicPayloads.push(payload);
  } catch {
    // Skip incomplete topic
  }
}

const renderPage = (lang, page) => {
  const canonical = `${siteUrl}${page.route}`;
  const languageLinks = Object.entries(alternates)
    .map(([code, href]) => `    <link rel="alternate" hreflang="${code}" href="${href}" />`)
    .join("\n");
  const switchLinks = ["it", "en", "fr", "pt"]
    .map((code) => `        <a href="${locales[code].route}"${code === lang ? ' aria-current="page"' : ""}>${code.toUpperCase()}</a>`)
    .join("\n");

  const structuredData = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${canonical}#webpage`,
    url: canonical,
    name: page.title,
    description: page.description,
    inLanguage: lang,
    author: { "@id": `${siteUrl}/#person` },
    isPartOf: { "@id": `${siteUrl}/#website` }
  });

  const topicsHtml = topicPayloads.map(({ topic, observations, timeline, predictions }) => `
      <section class="content-section" id="${escapeHtml(topic.slug)}">
        <h2>${escapeHtml(topic.title)}</h2>
        <p>${escapeHtml(topic.summary)}</p>
        <p class="section-links">
          <strong>${escapeHtml(page.labels.datasets)}:</strong>
          <a href="/data/observatory/${escapeHtml(topic.slug)}/dataset.csv">CSV</a> ·
          <a href="/data/observatory/${escapeHtml(topic.slug)}/data.json">JSON</a> ·
          <a href="/data/observatory/${escapeHtml(topic.slug)}/chart-web.svg">SVG</a>
        </p>
        <figure style="margin:1.5rem 0">
          <img src="/data/observatory/${escapeHtml(topic.slug)}/chart-web.svg" width="860" height="420" alt="${escapeHtml(topic.title)}" style="max-width:100%;height:auto;display:block;border:1px solid rgba(0,0,0,0.1)" />
        </figure>

        <h3>${escapeHtml(page.labels.observations)} (${observations.length})</h3>
        <div style="overflow-x:auto">
          <table style="width:100%;border-collapse:collapse;font-size:0.9rem">
            <thead>
              <tr>
                <th style="text-align:left;padding:0.5rem;border-bottom:1px solid currentColor">${escapeHtml(page.labels.date)}</th>
                <th style="text-align:left;padding:0.5rem;border-bottom:1px solid currentColor">${escapeHtml(page.labels.metric)}</th>
                <th style="text-align:left;padding:0.5rem;border-bottom:1px solid currentColor">${escapeHtml(page.labels.value)}</th>
                <th style="text-align:left;padding:0.5rem;border-bottom:1px solid currentColor">${escapeHtml(page.labels.claim)}</th>
                <th style="text-align:left;padding:0.5rem;border-bottom:1px solid currentColor">${escapeHtml(page.labels.source)}</th>
                <th style="text-align:left;padding:0.5rem;border-bottom:1px solid currentColor">${escapeHtml(page.labels.limits)}</th>
              </tr>
            </thead>
            <tbody>
              ${observations.map((o) => `
              <tr>
                <td style="padding:0.5rem;border-bottom:1px solid rgba(0,0,0,0.1);white-space:nowrap">${escapeHtml(o.observed_date)}</td>
                <td style="padding:0.5rem;border-bottom:1px solid rgba(0,0,0,0.1)">${escapeHtml(o.metric_name)}</td>
                <td style="padding:0.5rem;border-bottom:1px solid rgba(0,0,0,0.1);white-space:nowrap"><strong>${escapeHtml(o.raw_value ?? o.raw_value_text)}</strong> ${escapeHtml(o.unit)}</td>
                <td style="padding:0.5rem;border-bottom:1px solid rgba(0,0,0,0.1)"><code>${escapeHtml(o.claim_type)}</code></td>
                <td style="padding:0.5rem;border-bottom:1px solid rgba(0,0,0,0.1)"><a href="${escapeHtml(o.source_url)}">${escapeHtml(o.publisher)}</a> — ${escapeHtml(o.locator)}</td>
                <td style="padding:0.5rem;border-bottom:1px solid rgba(0,0,0,0.1)">${escapeHtml(o.methodology)} (${escapeHtml(o.limitations_coi)})</td>
              </tr>`).join("")}
            </tbody>
          </table>
        </div>

        <h3>${escapeHtml(page.labels.timeline)}</h3>
        <ul>
          ${timeline.map((ev) => `<li><strong>${escapeHtml(ev.event_date)} — ${escapeHtml(ev.title)}:</strong> ${escapeHtml(ev.summary)} (<a href="${escapeHtml(ev.source_url)}">${escapeHtml(ev.publisher)}</a>)</li>`).join("\n          ")}
        </ul>

        <h3>${escapeHtml(page.labels.predictions)}</h3>
        <div style="overflow-x:auto">
          <table style="width:100%;border-collapse:collapse;font-size:0.9rem">
            <thead>
              <tr>
                <th style="text-align:left;padding:0.5rem;border-bottom:1px solid currentColor">${escapeHtml(page.labels.target)}</th>
                <th style="text-align:left;padding:0.5rem;border-bottom:1px solid currentColor">${escapeHtml(page.labels.forecast)}</th>
                <th style="text-align:left;padding:0.5rem;border-bottom:1px solid currentColor">${escapeHtml(page.labels.confidence)}</th>
                <th style="text-align:left;padding:0.5rem;border-bottom:1px solid currentColor">${escapeHtml(page.labels.criteria)}</th>
                <th style="text-align:left;padding:0.5rem;border-bottom:1px solid currentColor">${escapeHtml(page.labels.outcome)}</th>
              </tr>
            </thead>
            <tbody>
              ${predictions.map((p) => `
              <tr>
                <td style="padding:0.5rem;border-bottom:1px solid rgba(0,0,0,0.1);white-space:nowrap">${escapeHtml(p.target_date)}</td>
                <td style="padding:0.5rem;border-bottom:1px solid rgba(0,0,0,0.1)">${escapeHtml(p.statement)}</td>
                <td style="padding:0.5rem;border-bottom:1px solid rgba(0,0,0,0.1)">${escapeHtml(p.confidence)}%</td>
                <td style="padding:0.5rem;border-bottom:1px solid rgba(0,0,0,0.1)">${escapeHtml(p.resolution_criteria)}</td>
                <td style="padding:0.5rem;border-bottom:1px solid rgba(0,0,0,0.1)"><code>${escapeHtml(p.outcome)}</code></td>
              </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </section>
  `).join("\n");

  return `<!DOCTYPE html>
<html lang="${lang}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(page.title)}</title>
    <meta name="description" content="${escapeHtml(page.description)}" />
    <meta name="author" content="Armel Tenkiang" />
    <meta name="robots" content="index,follow,max-image-preview:large" />
    <meta name="theme-color" content="#fbf8f1" />
    <link rel="canonical" href="${canonical}" />
    <link rel="icon" href="/favicon.ico" sizes="16x16 32x32" />
    <link rel="icon" href="/favicon.png" type="image/png" sizes="512x512" />
    <link rel="apple-touch-icon" sizes="180x180" href="/favicon.png" />
    <link rel="manifest" href="/site.webmanifest" />
${languageLinks}

    <meta property="og:title" content="${escapeHtml(page.title)}" />
    <meta property="og:description" content="${escapeHtml(page.description)}" />
    <meta property="og:locale" content="${page.ogLocale}" />
    <meta property="og:site_name" content="Armel Tenkiang" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="${siteUrl}/og-image.png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="Armel Tenkiang — AI Transformation Observatory" />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(page.title)}" />
    <meta name="twitter:description" content="${escapeHtml(page.description)}" />
    <meta name="twitter:image" content="${siteUrl}/og-image.png" />
    <meta name="twitter:image:alt" content="Armel Tenkiang — AI Transformation Observatory" />

    <link rel="preload" href="/fonts/satoshi-variable.woff2" as="font" type="font/woff2" crossorigin />
    <link rel="stylesheet" href="/style.css?v=30" />
    <script type="application/ld+json">${structuredData}</script>
  </head>
  <body>
    <a class="skip-link" href="#main-content">Skip to content</a>
    <header class="site-header">
      <a class="logo" href="${page.home}" aria-label="Armel Tenkiang — Home">A</a>
      <nav class="nav" aria-label="Primary">
        <a href="${page.home}">${escapeHtml(page.nav[0])}</a>
        <a href="${page.projects}">${escapeHtml(page.nav[1])}</a>
        <a href="${page.research}" aria-current="page">${escapeHtml(page.nav[2])}</a>
        <a href="${page.updates}">${escapeHtml(page.nav[3])}</a>
        <a href="${page.about}">${escapeHtml(page.nav[4])}</a>
      </nav>
      <div class="lang-switch" aria-label="Language">
${switchLinks}
      </div>
    </header>

    <main id="main-content" class="page">
      <header class="page-header">
        <p class="eyebrow">${escapeHtml(page.eyebrow)}</p>
        <h1>${escapeHtml(page.heading)}</h1>
        <p class="lead">${escapeHtml(page.intro)}</p>
        <p class="page-byline">Armel Tenkiang · <time datetime="${escapeHtml((manifest.exportedAt || "2026-12-18").slice(0, 10))}">${escapeHtml((manifest.exportedAt || "2026-12-18").slice(0, 10))}</time></p>
      </header>

${topicsHtml}

      <section class="content-section" id="methodology">
        <h2>${escapeHtml(page.labels.methodology)}</h2>
        <p>${escapeHtml(page.labels.methodologyCopy)}</p>
        <p>${escapeHtml(page.labels.araduNote)} <a href="${page.projects}aradu-zero/">ARADU ZERO</a></p>
      </section>
    </main>

    <footer class="site-footer">
      <p>${escapeHtml(page.footer)}</p>
      <p>© 2026 Armel Tenkiang. All rights reserved.</p>
    </footer>
  </body>
</html>
`;
};

for (const [lang, page] of Object.entries(locales)) {
  const directory = path.join(rootDir, page.route.replace(/^\//, ""));
  await fs.mkdir(directory, { recursive: true });
  await writeFileAtomically(path.join(directory, "index.html"), renderPage(lang, page), "utf8");
}

console.log(`Wrote ${Object.keys(locales).length} localized AI Transformation Observatory pages.`);
