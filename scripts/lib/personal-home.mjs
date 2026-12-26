import fs from "node:fs/promises";
import { editorial, publicProjectSite, readData } from "./editorial-content.mjs";
import { renderResearchNotes } from "./research-notes.mjs";
import { atlasEditions } from "./field-research.mjs";
import { studyArt } from "./study-art.mjs";
export const selectedProjects = editorial.selectedProjects;
const exhibitEditions = await readData("home-exhibits");

let observatoryManifest = { janitorScore: 100, topics: [] };
let observatoryDispatches = [];
try {
  observatoryManifest = JSON.parse(await fs.readFile(new URL("../../data/observatory/observatory-manifest.json", import.meta.url), "utf8"));
} catch {
  // Optional observatory manifest
}
try {
  const rawDispatches = JSON.parse(await fs.readFile(new URL("../../data/observatory/dispatches.json", import.meta.url), "utf8"));
  observatoryDispatches = Array.isArray(rawDispatches.dispatches) ? rawDispatches.dispatches : [];
} catch {
  // Optional observatory dispatches
}

const projectNature = {
  kinfolio: "archive",
  "door-notes": "archive",
  "theo-farm": "archive",
  respometer: "archive",
  "soundcheck-ai": "archive",
  "aradu-zero": "storm",
  mudeca: "hearth",
  "liga-do-povo": "hearth",
  home: "pine",
  galidima: "pine",
  "au-jour-le-jour": "pine",
  chattypatty: "pine",
  ghostprotocol: "pine",
  mycasapro: "pine"
};

const natureCopy = {
  en: {
    navLabel: "Jump to any system by computing domain",
    groups: {
      archive: "Provenance & Retrieval",
      storm: "Real-Time & Game AI",
      hearth: "Community & Language",
      pine: "Local-First, ML & Crypto"
    },
    labKicker: "The Research Observatory · Live Lab",
    labFeedHeading: "Latest dispatches & commentary from the lab",
    labStats: ["Dossiers", "Primary observations", "Forecasts", "SHA-256 score"],
    labPulse: "Research Observatory",
    openDispatch: "Read commentary",
    kinds: {
      commentary: "Commentary",
      research_update: "Lab update",
      finding_note: "Finding note",
      forecast_note: "Forecast"
    }
  },
  it: {
    navLabel: "Vai a un sistema per area informatica",
    groups: {
      archive: "Provenienza e retrieval",
      storm: "Tempo reale e Game AI",
      hearth: "Comunità e lingua",
      pine: "Local-first, ML e crittografia"
    },
    labKicker: "The Research Observatory · Laboratorio",
    labFeedHeading: "Ultimi aggiornamenti e commenti dal laboratorio",
    labStats: ["Dossiers", "Osservazioni primarie", "Previsioni", "Integrità SHA-256"],
    labPulse: "Research Observatory",
    openDispatch: "Leggi il commento",
    kinds: {
      commentary: "Commento",
      research_update: "Aggiornamento",
      finding_note: "Nota dati",
      forecast_note: "Previsione"
    }
  },
  fr: {
    navLabel: "Accéder à un système par domaine informatique",
    groups: {
      archive: "Provenance et recherche",
      storm: "Temps réel et IA de jeu",
      hearth: "Communauté et langue",
      pine: "Local-first, ML et crypto"
    },
    labKicker: "The Research Observatory · Laboratoire",
    labFeedHeading: "Dernières notes et commentaires du laboratoire",
    labStats: ["Dossiers", "Observations primaires", "Prédictions", "Intégrité SHA-256"],
    labPulse: "Research Observatory",
    openDispatch: "Lire le commentaire",
    kinds: {
      commentary: "Commentaire",
      research_update: "Recherche",
      finding_note: "Observation",
      forecast_note: "Prédiction"
    }
  },
  pt: {
    navLabel: "Ir para qualquer sistema por domínio",
    groups: {
      archive: "Proveniência e recuperação",
      storm: "Tempo real e IA de jogos",
      hearth: "Comunidade e língua",
      pine: "Local-first, ML e cripto"
    },
    labKicker: "The Research Observatory · Laboratório",
    labFeedHeading: "Últimas notas e comentários do laboratório",
    labStats: ["Dossiês", "Observações primárias", "Previsões", "Integridade SHA-256"],
    labPulse: "Research Observatory",
    openDispatch: "Ler comentário",
    kinds: {
      commentary: "Comentário",
      research_update: "Investigação",
      finding_note: "Resultado",
      forecast_note: "Previsão"
    }
  }
};

const projectResearchTopic = {
  kinfolio: "changing-evidence",
  "door-notes": "changing-evidence",
  "theo-farm": "changing-evidence",
  mudeca: "changing-evidence",
  "aradu-zero": "changing-evidence",
  home: "local-state",
  galidima: "local-inference",
  "au-jour-le-jour": "local-state",
  mycasapro: "local-state",
  "liga-do-povo": "changing-evidence",
  respometer: "changing-evidence",
  chattypatty: "bounded-context",
  "soundcheck-ai": "changing-evidence",
  ghostprotocol: "private-state"
};

const publicRepos = {
  kinfolio: "https://github.com/Fuzzyslippers412/kinfolio-skill",
  "door-notes": "https://github.com/Fuzzyslippers412/pipeline-map-open",
  "au-jour-le-jour": "https://github.com/Fuzzyslippers412/AuJourLeJour",
  chattypatty: "https://github.com/Fuzzyslippers412/ChattyPatty",
  mycasapro: "https://github.com/Fuzzyslippers412/Mycasapro"
};

const computingCategories = {
  en: {
    kinfolio: "Information Retrieval & Entity Resolution",
    "door-notes": "Knowledge Representation & Provenance",
    "theo-farm": "Retrieval-Augmented Generation",
    mudeca: "HCI & Low-Resource Language Tech",
    "aradu-zero": "Real-Time Graphics & Game AI",
    home: "Fault-Tolerant & Local-First Systems",
    galidima: "ML Systems & Hybrid Memory",
    "au-jour-le-jour": "Local-First Storage & Data Durability",
    mycasapro: "Systems Security & Access Control",
    "liga-do-povo": "Spatial & Social Computing",
    respometer: "Data Provenance & Temporal Modeling",
    chattypatty: "Distributed Systems & ML Inference",
    "soundcheck-ai": "Document Intelligence & Info Extraction",
    ghostprotocol: "Applied Cryptography & Privacy"
  },
  it: {
    kinfolio: "Information Retrieval e risoluzione entità",
    "door-notes": "Rappresentazione della conoscenza",
    "theo-farm": "Retrieval-Augmented Generation",
    mudeca: "HCI e tecnologie linguistiche",
    "aradu-zero": "Grafica in tempo reale e Game AI",
    home: "Sistemi local-first e fault-tolerant",
    galidima: "Sistemi ML e memoria ibrida",
    "au-jour-le-jour": "Archiviazione locale e durabilità dati",
    mycasapro: "Sicurezza dei sistemi e controllo accessi",
    "liga-do-povo": "Sistemi spaziali e social computing",
    respometer: "Provenienza dati e modelli temporali",
    chattypatty: "Sistemi distribuiti e inferenza ML",
    "soundcheck-ai": "Analisi documentale ed estrazione dati",
    ghostprotocol: "Crittografia applicata e privacy"
  },
  fr: {
    kinfolio: "Recherche d’information et résolution d’entités",
    "door-notes": "Représentation des connaissances",
    "theo-farm": "Génération augmentée par récupération",
    mudeca: "IHM et langues peu dotées",
    "aradu-zero": "Graphisme temps réel et IA de jeu",
    home: "Systèmes local-first tolérants aux pannes",
    galidima: "Systèmes ML et mémoire hybride",
    "au-jour-le-jour": "Stockage local et durabilité des données",
    mycasapro: "Sécurité des systèmes et contrôle d’accès",
    "liga-do-povo": "Informatique spatiale et sociale",
    respometer: "Provenance des données et modélisation",
    chattypatty: "Systèmes distribués et inférence ML",
    "soundcheck-ai": "Analyse documentaire et extraction",
    ghostprotocol: "Cryptographie appliquée et vie privée"
  },
  pt: {
    kinfolio: "Recuperação de informação e entidades",
    "door-notes": "Representação de conhecimento",
    "theo-farm": "Geração aumentada por recuperação",
    mudeca: "IHC e línguas de baixos recursos",
    "aradu-zero": "Gráficos em tempo real e IA de jogos",
    home: "Sistemas local-first tolerantes a falhas",
    galidima: "Sistemas ML e memória híbrida",
    "au-jour-le-jour": "Armazenamento local e durabilidade",
    mycasapro: "Segurança de sistemas e controlo de acesso",
    "liga-do-povo": "Computação espacial e social",
    respometer: "Proveniência de dados e modelação",
    chattypatty: "Sistemas distribuídos e inferência ML",
    "soundcheck-ai": "Análise documental e extração",
    ghostprotocol: "Criptografia aplicada e privacidade"
  }
};

const updatesLabels = {
  it: "Aggiornamenti di programmazione",
  en: "Programming updates",
  fr: "Notes de programmation",
  pt: "Atualizações de programação"
};

const pagerCopy = {
  it: { nav: "Scorri i progetti", prev: "Progetti precedenti", next: "Progetti successivi", page: "Pagina" },
  en: { nav: "Browse projects", prev: "Previous projects", next: "Next projects", page: "Page" },
  fr: { nav: "Parcourir les projets", prev: "Projets précédents", next: "Projets suivants", page: "Page" },
  pt: { nav: "Explorar projetos", prev: "Projetos anteriores", next: "Projetos seguintes", page: "Página" }
};

const researchAreaLabels = {
  it: "Area di ricerca",
  en: "Research area",
  fr: "Axe de recherche",
  pt: "Área de investigação"
};

export const homeCopy = (lang) => {
  if (!editorial.locales[lang]) throw new Error(`Missing homepage language: ${lang}`);
  return editorial.locales[lang];
};
const escape = (value) => String(value).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("'", "&#39;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

const listeningNotes = {
  it: {
    midi: "Sintetizzatori e bozze sequenziate",
    day: "Ritmi per le ore di studio",
    night: "Selezione più calma per la sera"
  },
  en: {
    midi: "Synth sketches and sequenced grooves",
    day: "Steady mixes for studio hours",
    night: "Slower sets for late sessions"
  },
  fr: {
    midi: "Esquisses au synthétiseur et séquences",
    day: "Sélections rythmées pour travailler",
    night: "Tempos plus calmes pour la nuit"
  },
  pt: {
    midi: "Esboços de sintetizador e sequências",
    day: "Seleções com ritmo para o dia de trabalho",
    night: "Tempos mais calmos para a noite"
  }
};

const observatoryLabels = {
  it: "Entra nel Research Observatory",
  en: "Enter The Research Observatory",
  fr: "Entrer dans The Research Observatory",
  pt: "Entrar no Research Observatory"
};

const editionCopy = {
  it: { about: "Profilo", education: "Formazione e primi incarichi", practice: "Il mio lavoro oggi", study: "Leggi il caso di studio", links: "Risorse del progetto" },
  en: { about: "About", education: "Education and early work", practice: "Current practice", study: "Read the case study", links: "Project resources" },
  fr: { about: "À propos", education: "Formation et débuts professionnels", practice: "Ma pratique actuelle", study: "Lire l’étude de cas", links: "Ressources du projet" },
  pt: { about: "Sobre", education: "Formação e início de carreira", practice: "O meu trabalho atual", study: "Ler o estudo de caso", links: "Recursos do projeto" }
};

const projectMedia = (project, lang, media) => {
  if (!media) return null;
  if (!/^\/media\/projects\/[a-z0-9][a-z0-9-]*\.png$/.test(media.src || "")) throw new Error(`Unsafe project media path for ${project.slug}`);
  if (!Number.isInteger(media.width) || media.width < 1 || !Number.isInteger(media.height) || media.height < 1) throw new Error(`Invalid project media dimensions for ${project.slug}`);
  if (!media.alt?.[lang]?.trim() || !media.caption?.[lang]?.trim()) throw new Error(`Missing localized project media copy for ${project.slug}/${lang}`);
  const href = media.localizedUrls?.[lang] ?? media.href;
  if (href) {
    try {
      const target = new URL(href);
      if (target.protocol !== "https:" || target.username || target.password) throw new Error("unsafe URL");
    } catch {
      throw new Error(`Unsafe project media target for ${project.slug}`);
    }
  }
  return media;
};

const projectLinks = (project, lang, includeSite, resources) => {
  const links = [];
  const site = includeSite ? publicProjectSite(project) : null;
  if (site) links.push({ url: site, label: homeCopy(lang).site });
  for (const link of resources) {
    let url;
    try {
      url = new URL(link.localizedUrls?.[lang] ?? link.url);
      if (url.protocol !== "https:" || url.username || url.password) throw new Error("unsafe URL");
    } catch {
      throw new Error(`Unsafe project link for ${project.slug}`);
    }
    const label = link.labels?.[lang];
    if (!label?.trim()) throw new Error(`Missing localized project link for ${project.slug}/${lang}`);
    const existing = links.findIndex((item) => item.url === url.href);
    if (existing >= 0) links[existing] = { url: url.href, label };
    else links.push({ url: url.href, label });
  }
  return links;
};

export function renderProjectMedia(project, lang, variant = "card", source = project.media) {
  const media = projectMedia(project, lang, source);
  if (!media) return "";
  const image = `<img src="${escape(media.src)}" width="${media.width}" height="${media.height}" alt="${escape(media.alt[lang])}" loading="lazy" decoding="async" />`;
  const href = media.localizedUrls?.[lang] ?? media.href;
  const visual = href
    ? `<a href="${escape(href)}" target="_blank" rel="noopener" aria-label="${escape(media.caption[lang])}">${image}</a>`
    : image;
  return `<figure class="project-media project-media--${escape(variant)}" data-project-media="${escape(project.slug)}">${visual}<figcaption>${escape(media.caption[lang])}</figcaption></figure>`;
}

export function renderProjectLinks(project, lang, { className = "card-link", includeSite = true, resources = project.links || [] } = {}) {
  return projectLinks(project, lang, includeSite, resources)
    .map(({ url, label }) => `<a class="${escape(className)}" href="${escape(url)}" target="_blank" rel="noopener">${escape(label)}</a>`)
    .join("\n          ");
}

export function renderInvitationBoundary(lang, id = "invitation-boundary") {
  const text = homeCopy(lang);
  const b = text.boundary;
  return `<figure class="boundary-figure" aria-labelledby="${id}">
          <figcaption id="${id}">${b[0]}</figcaption>
          <div class="boundary-zones">
            <div class="boundary-owner"><span>${b[1]}</span><strong>${b[2]}</strong><p>${b[3]}</p></div>
            <div class="boundary-bridge"><span>${b[4]}</span><small>${b[5]}</small></div>
            <div class="boundary-guest"><span>${b[6]}</span><strong>${b[7]}</strong><p>${b[8]}</p></div>
          </div>
          <p class="boundary-note">${text.boundaryNote}</p>
        </figure>`;
}

function renderFeatureAside(project, lang, links = "") {
  const key = project.feature?.item;
  const delivery = project.caseStudy?.[lang]?.items.find((item) => item.id === key)?.description;
  const label = project.feature?.labels[lang];
  if (!key || !delivery || !label) throw new Error(`Missing featured evidence for ${project.slug}/${lang}`);
  return `<details class="project-aside"><summary>${escape(label)}</summary><p>${escape(delivery)}</p>${links ? `<div class="edition-resources">${links}</div>` : ""}</details>`;
}

export function renderProjectCard(project, lang, route, feature = false, landing = false) {
  const text = homeCopy(lang);
  const state = project.status.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const links = renderProjectLinks(project, lang);
  const studyLink = `<a class="card-link card-note" href="${route}${project.slug}/">${landing ? editionCopy[lang].study : text.note}</a>`;
  const detail = feature && !landing ? renderFeatureAside(project, lang) : "";
  const resources = landing && !feature && links ? `<details class="edition-project-links"><summary>${editionCopy[lang].links}</summary><div class="edition-resources">${links}</div></details>` : "";
  return `<article class="card card--${state}${feature ? " card--featured" : ""}" data-project="${project.slug}" data-state="${state}">
        <div class="tag${["Live", "Active"].includes(project.status) ? " tag-active" : ""}">${text.statuses[project.status] || escape(project.status)}</div>
        <h3><a href="${route}${project.slug}/">${escape(project.name)}</a></h3>
        <p>${escape(project.summary[lang])}</p>${detail}
        <div class="card-actions">${studyLink}${landing ? "" : links}</div>${resources ? `\n        ${resources}` : ""}
      </article>`;
}

function renderHomeTab(item, lang) {
  const { slug, name } = item;
  const displayName = slug === "mudeca" ? "MUDECA" : name;
  const category = computingCategories[lang]?.[slug] || computingCategories.en[slug] || "";
  const nature = projectNature[slug] || "pine";
  return `<a class="four-tab" id="tab-${slug}" href="#${slug}" data-panel="${slug}" data-nature="${nature}">
        <span class="four-tab-label">${escape(displayName)} <span class="four-choice" aria-hidden="true">↓</span></span>
        <span class="four-topic">${escape(category)}</span>
      </a>`;
}

export function exhibitInfo(project, lang, config) {
  const edition = exhibitEditions[lang];
  const { slug } = project;
  const copy = edition[slug];
  const pilot = slug === "kinfolio" && project.status === "Live";
  const status = pilot ? edition.pilot : homeCopy(lang).statuses[project.status] || project.status;
  const url = `${config.projects}${slug}/`;
  const media = projectMedia(project, lang, slug === "mudeca" ? project.sectionMedia.recordings : project.media);
  const action = slug === "kinfolio" ? `${url}#source` : media.localizedUrls?.[lang] ?? media.href;
  if (!action || !copy.action || !copy.detail || !copy.topic) throw new Error(`Missing Field Atlas exhibit for ${slug}/${lang}`);
  return { copy, status, url, media, action };
}

function renderUnifiedPanel(item, lang, config) {
  const text = homeCopy(lang);
  const { slug, name } = item;
  const nature = projectNature[slug] || "pine";
  const natureLabel = (natureCopy[lang] || natureCopy.en).groups[nature];
  const category = computingCategories[lang]?.[slug] || computingCategories.en[slug] || "";
  const topicId = projectResearchTopic[slug] || "changing-evidence";
  const topicName = atlasEditions[lang].topics[topicId][0];
  const researchHref = `${config.research}#${topicId}`;
  const isSelected = selectedProjects.includes(slug);
  const isGalidima = slug === "galidima";

  if (isSelected) {
    const { copy, status, url, media, action } = exhibitInfo(item, lang, config);
    const resources = renderProjectLinks(item, lang, { className: "four-resource" });
    const aside = item.feature ? renderFeatureAside(item, lang) : "";
    return `<article id="${slug}" class="four-panel" data-project="${slug}" data-nature="${nature}" data-state="${escape(item.status.toLowerCase())}" aria-labelledby="story-${slug}">
        <div class="four-panel-copy">
          <p class="four-nature-kicker"><span class="nature-dot" aria-hidden="true"></span>${escape(natureLabel)} · ${escape(category)}</p>
          <div class="four-rubric"><h3 id="story-${slug}"><a href="${url}">${escape(name)}</a></h3><span>${escape(status)}</span></div>
          <p class="four-area"><span class="four-area-label">${escape(researchAreaLabels[lang])}:</span> <a href="${researchHref}">${escape(topicName)} <span aria-hidden="true">→</span></a></p>
          <p class="four-example">${escape(copy.detail)}</p>
          <div class="four-links"><a class="four-action" href="${escape(action)}">${escape(copy.action)}</a><a class="four-study" href="${url}">${editionCopy[lang].study} <span aria-hidden="true">→</span></a></div>
          <details class="four-resources"><summary>${editionCopy[lang].links}</summary>
            <p>${escape(item.summary[lang])}</p>
            <div class="four-links">${resources}</div>${aside}
          </details>
        </div>
        ${renderProjectMedia(item, lang, "exhibit", media)}
      </article>`;
  }

  const url = isGalidima ? `${config.research}galidima/` : `${config.projects}${slug}/`;
  const status = isGalidima ? text.galidimaLabel : (text.statuses[item.status] || item.status);
  const summary = isGalidima ? (text.engineeringDetails?.galidima || text.galidimaDescription) : item.summary[lang];
  const site = isGalidima ? null : publicProjectSite(item);
  const repo = publicRepos[slug];
  const primaryAction = site
    ? `<a class="four-action" href="${escape(site)}" target="_blank" rel="noopener">${escape(text.site)} <span aria-hidden="true">↗</span></a>`
    : `<a class="four-action" href="${url}">${escape(isGalidima ? text.reading : editionCopy[lang].study)} <span aria-hidden="true">→</span></a>`;
  const secondaryAction = site
    ? `<a class="four-study" href="${url}">${editionCopy[lang].study} <span aria-hidden="true">→</span></a>`
    : "";
  const repoAction = repo
    ? `<a class="four-study" href="${escape(repo)}" target="_blank" rel="noopener">GitHub <span aria-hidden="true">↗</span></a>`
    : "";

  return `<article id="${slug}" class="four-panel"${isGalidima ? ' data-note="galidima"' : ` data-project="${slug}"`} data-nature="${nature}" aria-labelledby="story-${slug}">
        <div class="four-panel-copy">
          <p class="four-nature-kicker"><span class="nature-dot" aria-hidden="true"></span>${escape(natureLabel)} · ${escape(category)}</p>
          <div class="four-rubric"><h3 id="story-${slug}"><a href="${url}">${escape(name)}</a></h3><span>${escape(status)}</span></div>
          <p class="four-area"><span class="four-area-label">${escape(researchAreaLabels[lang])}:</span> <a href="${researchHref}">${escape(topicName)} <span aria-hidden="true">→</span></a></p>
          <p class="four-example">${escape(summary)}</p>
          <div class="four-links">${primaryAction}${secondaryAction}${repoAction}</div>
        </div>
        <figure class="project-media project-media--print"><a href="${url}" aria-label="${escape(name)}">${studyArt(slug, lang)}</a></figure>
      </article>`;
}

export function renderPersonalHome(html, { lang, config, projectData }) {
  const text = homeCopy(lang);
  const edition = exhibitEditions[lang];
  const pager = pagerCopy[lang];
  const bySlug = new Map(projectData.projects.map((p) => [p.slug, p]));
  // Slide 1 highlights Kinfolio, Door Notes, ARADU ZERO, MUDECA; subsequent slides hold all remaining work.
  const orderedSlugs = [
    "kinfolio", "door-notes", "aradu-zero", "mudeca",
    "theo-farm", "home", "galidima", "au-jour-le-jour",
    "respometer", "soundcheck-ai", "chattypatty", "ghostprotocol",
    "mycasapro", "liga-do-povo",
    ...editorial.projectOrder.filter((s) => ![
      "kinfolio", "door-notes", "aradu-zero", "mudeca",
      "theo-farm", "home", "galidima", "au-jour-le-jour",
      "respometer", "soundcheck-ai", "chattypatty", "ghostprotocol",
      "mycasapro", "liga-do-povo"
    ].includes(s))
  ];
  const items = orderedSlugs
    .map((slug) => slug === "galidima" ? { slug: "galidima", name: "Galidima" } : bySlug.get(slug))
    .filter(Boolean);
  if (selectedProjects.some((s) => !bySlug.get(s)?.summary?.[lang])) throw new Error(`Missing selected-project content for ${lang}`);

  const slides = [];
  for (let i = 0; i < items.length; i += 4) slides.push(items.slice(i, i + 4));

  const slidesHtml = slides.map((group, idx) => `
              <div class="four-slide" data-slide="${idx}">
                ${group.map((item, pos) => renderHomeTab(item, lang).replace('class="four-tab"', `class="four-tab four-slot-${pos}"`)).join("\n                ")}
              </div>`).join("");

  const dotsHtml = slides.map((_, idx) =>
    `<button type="button" class="four-dot" data-go="${idx}" aria-label="${escape(pager.page)} ${idx + 1}"${idx === 0 ? ' aria-current="true"' : ""}></button>`
  ).join("");

  const nCopy = natureCopy[lang] || natureCopy.en;
  const activeTopics = (observatoryManifest.topics || []).filter((t) => (t.observationCount || 0) > 0);
  const totalObsCount = activeTopics.reduce((sum, t) => sum + (t.observationCount || 0), 0);
  const totalPredCount = activeTopics.reduce((sum, t) => sum + (t.predictionCount || 0), 0);
  const janitorScore = observatoryManifest.janitorScore ?? 100;
  const enAttr = lang === "en" ? "" : ' lang="en"';

  const natureGroupsHtml = ["archive", "storm", "hearth", "pine"].map((natureKey) => {
    const groupItems = items.filter((it) => (projectNature[it.slug] || "pine") === natureKey);
    const chips = groupItems.map((it) => {
      const displayName = it.slug === "mudeca" ? "MUDECA" : it.name;
      const isFirst = it.slug === items[0]?.slug;
      return `<button type="button" class="nature-chip" data-nature="${natureKey}" data-select-project="${it.slug}" aria-pressed="${isFirst ? "true" : "false"}">${escape(displayName)}</button>`;
    }).join("");
    return `<div class="nature-group" data-nature="${natureKey}">
              <span class="nature-group-title"><span class="nature-dot" aria-hidden="true"></span>${escape(nCopy.groups[natureKey])}</span>
              <div class="nature-chips">${chips}</div>
            </div>`;
  }).join("\n            ");

  const homeDispatchesHtml = observatoryDispatches.slice(0, 3).map((d) => {
    const kindLabel = nCopy.kinds[d.kind] || nCopy.kinds.commentary;
    const excerpt = String(d.body || "").length > 185 ? `${String(d.body).slice(0, 182).trimEnd()}…` : String(d.body || "");
    return `<article class="home-dispatch-card">
                  <div class="home-dispatch-meta">
                    <time datetime="${escape(d.publishedDate)}">${escape(d.publishedDate)}</time>
                    <span class="home-dispatch-kind">${escape(kindLabel)}</span>
                  </div>
                  <h3${enAttr}><a href="${config.research}observatory/#dispatch-${escape(d.slug)}">${escape(d.title)}</a></h3>
                  <p class="home-dispatch-body"${enAttr}>${escape(excerpt)}</p>
                </article>`;
  }).join("\n                ");

  const main = `<main id="main-content">
      <section class="introduction" id="intro" data-active-nature="archive">
        <div class="field-layout">
          <div class="four-masthead">
            <h1>Armel <em>Tenkiang</em></h1>
            <p class="four-role">${escape(text.role)}</p>
            <p class="four-orientation">${escape(text.orientation)}</p>
            <div class="four-masthead-actions">
              <a class="four-lab-pill" href="${config.research}observatory/#dispatches"><span class="lab-live-dot" aria-hidden="true"></span><span>${escape(nCopy.labPulse)}</span><small>${activeTopics.length} · ${totalObsCount}</small></a>
              <a class="four-index" href="${config.projects}">${escape(text.index)} <span aria-hidden="true">→</span></a>
            </div>
          </div>
          <div class="four-gallery" role="group" aria-label="${escape(edition.choose)}">
            <div class="four-stage">
              <div class="four-backdrop" aria-hidden="true">
                <img src="/media/atlas/landscape.svg" width="860" height="512" alt="${escape(edition.landscape)}" fetchpriority="high" />
              </div>
              <div class="four-track" tabindex="0" aria-label="${escape(pager.nav)}">${slidesHtml}
              </div>
            </div>
            <div class="four-pager" aria-label="${escape(pager.nav)}">
              <button type="button" class="four-arrow" data-dir="-1" aria-label="${escape(pager.prev)}">←</button>
              <div class="four-dots">${dotsHtml}</div>
              <span class="four-counter" aria-live="polite">1 / ${slides.length}</span>
              <button type="button" class="four-arrow" data-dir="1" aria-label="${escape(pager.next)}">→</button>
            </div>
          </div>
        </div>
      </section>

      <section class="selected-work" id="projects" aria-labelledby="selected-work-title">
        <h2 id="selected-work-title">${escape(edition.heading)}</h2>
        <div class="nature-matrix" role="group" aria-label="${escape(nCopy.navLabel)}">
          ${natureGroupsHtml}
        </div>
        <div class="four-details">${items.map((item) => renderUnifiedPanel(item, lang, config)).join("\n")}</div>
        <a class="four-index" href="${config.projects}">${escape(text.index)} <span aria-hidden="true">→</span></a>
      </section>

      <section class="research-interlude" id="research" aria-labelledby="reflection-title">
        <div class="research-copy">
          <div class="four-research">
            <div class="four-research-lead">
              <p class="four-lab-kicker"><span class="lab-live-dot" aria-hidden="true"></span>${escape(nCopy.labKicker)}</p>
              <h2 id="reflection-title">${escape(edition.question)}</h2>
              <p>${escape(edition.prompt)}</p>
              <dl class="four-lab-stats">
                <div><dt>${escape(nCopy.labStats[0])}</dt><dd>${activeTopics.length}</dd></div>
                <div><dt>${escape(nCopy.labStats[1])}</dt><dd>${totalObsCount}</dd></div>
                <div><dt>${escape(nCopy.labStats[2])}</dt><dd>${totalPredCount}</dd></div>
                <div><dt>${escape(nCopy.labStats[3])}</dt><dd>${janitorScore}/100</dd></div>
              </dl>
              <div class="four-research-links">
                <a class="four-index four-index--primary" href="${config.research}observatory/">${escape(observatoryLabels[lang])} <span aria-hidden="true">→</span></a>
                <a class="four-index" href="${config.research}">${escape(edition.atlas)} <span aria-hidden="true">→</span></a>
                <a class="four-index" href="${config.updates}">${escape(updatesLabels[lang])} <span aria-hidden="true">→</span></a>
              </div>
            </div>
            ${homeDispatchesHtml ? `<div class="four-lab-stream" aria-label="${escape(nCopy.labFeedHeading)}">
              <p class="four-stream-heading">${escape(nCopy.labFeedHeading)}</p>
              <div class="home-dispatch-list">
                ${homeDispatchesHtml}
              </div>
            </div>` : ""}
          </div>
        </div>
      </section>

      <section class="listening" id="listening" aria-labelledby="listening-title">
        <div class="listening-intro"><h2 id="listening-title">${text.listening}</h2></div>
        <nav class="listening-shelf" aria-label="${text.playlists}">
          <a class="listening-midi" href="https://soundcloud.com/armel-tenkiang/sets/midi" target="_blank" rel="noopener"><span>MIDI</span><span class="playlist-note">${escape(listeningNotes[lang].midi)}</span><span class="playlist-platform">SoundCloud <span aria-hidden="true">↗</span></span></a>
          <a class="listening-day" href="https://soundcloud.com/armel-tenkiang/sets/daytime" target="_blank" rel="noopener"><span>Daytime</span><span class="playlist-note">${escape(listeningNotes[lang].day)}</span><span class="playlist-platform">SoundCloud <span aria-hidden="true">↗</span></span></a>
          <a class="listening-night" href="https://soundcloud.com/armel-tenkiang/sets/nightime" target="_blank" rel="noopener"><span>Nighttime</span><span class="playlist-note">${escape(listeningNotes[lang].night)}</span><span class="playlist-platform">SoundCloud <span aria-hidden="true">↗</span></span></a>
        </nav>
      </section>

      <section class="personal-end" id="contact">
        <h2>${text.profile}</h2>
        <div class="personal-copy"><p>${text.about[0]}</p><p>${text.background}</p><a class="about-link" href="${config.about || `${config.home}about/`}">${text.profileLink} <span aria-hidden="true">↗</span></a>
        <nav class="profile-links" aria-label="Armel Tenkiang">
          <a href="https://github.com/Fuzzyslippers412" rel="me noopener" target="_blank">GitHub</a>
          <a href="https://soundcloud.com/armel-tenkiang" rel="me noopener" target="_blank">SoundCloud</a>
          <a href="mailto:atenkiang2019@gmail.com">${text.contact}</a>
        </nav>
        </div>
      </section>
    </main>`;
  return html.replace(/<main\b[^>]*>[\s\S]*?<\/main>/, main);
}

import { aboutOpening } from "./field-writing.mjs";

export function refineAbout(html, lang) {
  const text = homeCopy(lang);
  const opening = aboutOpening(lang, text.about.map(escape));
  const current = /<!-- field-about:start -->[\s\S]*?<!-- field-about:end -->/;
  const previous = /(?:<span class="eyebrow">[^<]*<\/span>\s*)?(?:<div class="edition-about-head">|<h1>)[\s\S]*?<section class="page-section(?: about-intro)?">[\s\S]*?<\/section>/;
  html = html.replace(current.test(html) ? current : previous, () => opening);
  return html.replace(/\s*<section class="page-section">\s*<h2>([^<]+)<\/h2>[\s\S]*?<\/section>/g, (section, heading) => text.redundant.includes(heading.trim()) ? "" : section);
}
