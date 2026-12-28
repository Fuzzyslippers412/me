import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import { writeFileAtomically } from "./lib/write-atomically.mjs";
import { dualRegisterCopy, renderReadingLensBar } from "./lib/dual-register-copy.mjs";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const siteUrl = "https://armeltenkiang.com";
const dataDir = path.join(rootDir, "data", "observatory");

const normalizeObsSourceUrl = (url, pageRoute = "/en/research/observatory/") => {
  const raw = String(url ?? "").trim();
  const m = raw.match(/^https:\/\/armeltenkiang\.com\/(?:(en|fr|pt|it)\/)?research\/observatory\/([a-z0-9-]+)\/?(?:#.*)?$/i);
  if (m) return `${siteUrl}${pageRoute}#${m[2].toLowerCase()}`;
  return raw;
};

const escapeHtml = (value) => String(value ?? "")
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&#39;");

const formatNum = (v) => {
  if (typeof v !== "number" || !Number.isFinite(v)) return String(v ?? "");
  if (Math.abs(v) >= 1000) return v.toLocaleString("en-US", { maximumFractionDigits: 1 });
  if (v !== 0 && Math.abs(v) < 1) return Number(v.toPrecision(3)).toString();
  return Number(v.toFixed(2)).toString();
};

const slugifyKey = (str) =>
  String(str || "series")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 36) || "series";

// Map each Observatory topic to the apps, systems, and productions in Armel's portfolio that draw on it
const topicSystemsMap = {
  "death-of-traditional-video-game-industry": [
    { name: "ARADU ZERO", kind: "project", slug: "aradu-zero" }
  ],
  "ai-inference-cost-collapse": [
    { name: "ChattyPatty", kind: "project", slug: "chattypatty" },
    { name: "Galidima", kind: "research", slug: "galidima" }
  ],
  "hyperscaler-ai-capex-surge": [
    { name: "ChattyPatty", kind: "project", slug: "chattypatty" },
    { name: "Soundcheck.AI", kind: "project", slug: "soundcheck-ai" },
    { name: "Respometer", kind: "project", slug: "respometer" }
  ],
  "ai-film-animation-hollywood-labor": [
    { name: "ARADU ZERO", kind: "project", slug: "aradu-zero" },
    { name: "MUDECA", kind: "project", slug: "mudeca" }
  ],
  "ai-accelerated-cybercrime-household-risk": [
    { name: "GhostProtocol", kind: "project", slug: "ghostprotocol" },
    { name: "Home", kind: "project", slug: "home" },
    { name: "Au Jour Le Jour", kind: "project", slug: "au-jour-le-jour" },
    { name: "MyCasaPro", kind: "project", slug: "mycasapro" }
  ],
  "ai-data-center-power-water-and-foundry-concentra": [
    { name: "ChattyPatty", kind: "project", slug: "chattypatty" },
    { name: "THEO", kind: "project", slug: "theo-farm" },
    { name: "Soundcheck.AI", kind: "project", slug: "soundcheck-ai" }
  ],
  "entry-level-knowledge-work-compression-in-ai-exp": [
    { name: "Door Notes", kind: "project", slug: "door-notes" },
    { name: "MUDECA", kind: "project", slug: "mudeca" }
  ],
  "u-s-china-frontier-convergence-and-model-opacity": [
    { name: "ChattyPatty", kind: "project", slug: "chattypatty" },
    { name: "Galidima", kind: "research", slug: "galidima" },
    { name: "Respometer", kind: "project", slug: "respometer" }
  ]
};

function inferSystemsForTopic(topic) {
  if (topicSystemsMap[topic.slug]) return topicSystemsMap[topic.slug];
  const hay = `${topic.slug} ${topic.title} ${topic.domain} ${topic.summary}`.toLowerCase();
  const out = [];
  if (/game|steam|unreal|animation|film|studio/.test(hay)) out.push({ name: "ARADU ZERO", kind: "project", slug: "aradu-zero" });
  if (/inference|compute|gpu|model|benchmark|capex|data center/.test(hay)) out.push({ name: "ChattyPatty", kind: "project", slug: "chattypatty" });
  if (/local|memory|sqlite|opacity/.test(hay)) out.push({ name: "Galidima", kind: "research", slug: "galidima" });
  if (/cyber|fraud|privacy|scam|security/.test(hay)) out.push({ name: "GhostProtocol", kind: "project", slug: "ghostprotocol" });
  if (/labor|career|employment|education/.test(hay)) out.push({ name: "Door Notes", kind: "project", slug: "door-notes" });
  if (/filing|sec|capex|financial/.test(hay)) out.push({ name: "Soundcheck.AI", kind: "project", slug: "soundcheck-ai" });
  return out.slice(0, 4);
}

// Concise localized tab labels for flagship topics (falls back cleanly for future topics)
const shortTopicTitles = {
  en: {
    "death-of-traditional-video-game-industry": "Video Games & AI",
    "ai-inference-cost-collapse": "Falling AI Costs",
    "hyperscaler-ai-capex-surge": "Big Tech AI Spending",
    "ai-film-animation-hollywood-labor": "Film & Animation Jobs",
    "ai-accelerated-cybercrime-household-risk": "AI Scams & Home Fraud",
    "ai-data-center-power-water-and-foundry-concentra": "Data Center Power & Chips",
    "entry-level-knowledge-work-compression-in-ai-exp": "Entry-Level Jobs & AI",
    "u-s-china-frontier-convergence-and-model-opacity": "Global AI Race & Transparency"
  },
  it: {
    "death-of-traditional-video-game-industry": "Videogiochi e IA",
    "ai-inference-cost-collapse": "Crollo dei costi IA",
    "hyperscaler-ai-capex-surge": "Spesa dei giganti tech",
    "ai-film-animation-hollywood-labor": "Lavoro in cinema e animazione",
    "ai-accelerated-cybercrime-household-risk": "Truffe IA e rischi domestici",
    "ai-data-center-power-water-and-foundry-concentra": "Energia dei Data Center",
    "entry-level-knowledge-work-compression-in-ai-exp": "Lavoro giovanile e IA",
    "u-s-china-frontier-convergence-and-model-opacity": "Corsa globale e trasparenza IA"
  },
  fr: {
    "death-of-traditional-video-game-industry": "Jeu vidéo et IA",
    "ai-inference-cost-collapse": "Chute des coûts de l’IA",
    "hyperscaler-ai-capex-surge": "Dépenses des géants tech",
    "ai-film-animation-hollywood-labor": "Métiers du cinéma et animation",
    "ai-accelerated-cybercrime-household-risk": "Arnaques IA et foyers",
    "ai-data-center-power-water-and-foundry-concentra": "Énergie des centres de données",
    "entry-level-knowledge-work-compression-in-ai-exp": "Emploi junior et IA",
    "u-s-china-frontier-convergence-and-model-opacity": "Course mondiale et transparence"
  },
  pt: {
    "death-of-traditional-video-game-industry": "Videojogos e IA",
    "ai-inference-cost-collapse": "Queda dos custos da IA",
    "hyperscaler-ai-capex-surge": "Gastos das gigantes tech",
    "ai-film-animation-hollywood-labor": "Trabalho em cinema e animação",
    "ai-accelerated-cybercrime-household-risk": "Burlas com IA e famílias",
    "ai-data-center-power-water-and-foundry-concentra": "Energia dos centros de dados",
    "entry-level-knowledge-work-compression-in-ai-exp": "Emprego júnior e IA",
    "u-s-china-frontier-convergence-and-model-opacity": "Corrida global e transparência"
  }
};

function shortLabelForTopic(lang, topic) {
  const mapped = shortTopicTitles[lang]?.[topic.slug];
  if (mapped) return mapped;
  const stripped = String(topic.title || "").replace(/\s*\([^)]*\)\s*$/g, "").trim();
  return stripped.length > 36 ? `${stripped.slice(0, 34).trimEnd()}…` : stripped;
}

const locales = {
  it: {
    route: "/research/observatory/",
    home: "/",
    projects: "/projects/",
    research: "/research/",
    updates: "/it/updates/",
    about: "/about/",
    ogLocale: "it_IT",
    title: "Osservatorio di Ricerca — Armel Tenkiang",
    description: "Laboratorio di ricerca dal 2022 con aggiornamenti, commenti del ricercatore, dataset scaricabili, previsioni verificabili e fonti primarie SHA-256.",
    eyebrow: "Laboratorio personale di ricerca (dal 2022)",
    heading: "Osservatorio di Ricerca",
    intro: "Indagini sul mondo reale dal 2022 su come l’IA sta davvero cambiando videogiochi, costi di calcolo, investimenti dei giganti tecnologici, lavoro nel cinema e nell’animazione e truffe alle famiglie — basate su documenti pubblici originali e collegate direttamente al software e alle storie che costruisco.",
    labels: {
      statTopics: "Indagini attive",
      statTopicsSub: "Seguite dal 2022",
      statObs: "Fonti pubbliche verificate",
      statObsSub: "Bilanci, registri e cataloghi",
      statPreds: "Previsioni datate",
      statPredsSub: "Verificabili nel tempo",
      statScore: "Controllo delle fonti",
      statScoreSub: "Tutti i riferimenti verificati",
      legendTitle: "Come sono classificate le fonti:",
      claims: {
        verified_fact: "Fatto ufficiale / revisionato",
        independent_estimate: "Indagine o stima indipendente",
        company_reported: "Dichiarazione aziendale",
        analysis: "Calcolo derivato"
      },
      tabsNav: "Seleziona indagine di ricerca",
      since: "Dal",
      datasets: "Dati grezzi:",
      systemsLabel: "Progetti collegati:",
      latestSignal: "Ultimo dato rilevato",
      baselineDelta: "Variazione storica",
      thesisKicker: "Domanda centrale e confronto tra le prove",
      supporting: "Numeri a favore",
      challenging: "Contro-prove e limiti",
      chartHeading: "Andamento nel tempo",
      observations: "Registro delle fonti pubbliche",
      timeline: "Tappe principali (dal 2022)",
      predictions: "Previsioni pubbliche tracciate",
      methodology: "Come verifico i dati e come guidano i miei progetti",
      methodologyCopy: "Ogni dato conserva editore, autore, link originale, data di pubblicazione e raccolta, pagina o tabella esatta, metodo di misura, campione, area geografica e possibili conflitti di interesse. I taccuini privati restano offline.",
      engineCopy: "Queste indagini guidano direttamente il software che sviluppo — dai sistemi IA privati e distribuiti (ChattyPatty, Galidima) agli strumenti per la privacy domestica (GhostProtocol, Home, Au Jour Le Jour, MyCasaPro), agli archivi verificabili (Kinfolio, Door Notes, THEO, Soundcheck.AI, Respometer) fino ad ARADU ZERO.",
      date: "Data",
      metric: "Cosa misura",
      value: "Valore",
      claim: "Tipo di fonte",
      source: "Fonte primaria e riferimento",
      inspectMethod: "Metodologia, campione e limiti",
      methodLabel: "Metodologia",
      sampleLabel: "Campione e area",
      limitsLabel: "Limiti e conflitti d’interesse",
      rightsLabel: "Diritti e hash SHA-256",
      target: "Scadenza",
      confidence: "Confidenza",
      criteria: "Criterio oggettivo di verifica",
      outcomes: { open: "Aperta", correct: "Corretta", incorrect: "Errata", partially_correct: "Parziale", invalidated: "Invalidata" },
      upcomingHeading: "Nuove piste di ricerca aperte (raccolta fonti primarie in corso)"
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
    title: "The Research Observatory — Armel Tenkiang",
    description: "Personal research lab (2022+) with researcher commentary, lab dispatches, SHA-256 primary sources, charts, and tracked predictions by Armel Tenkiang.",
    eyebrow: "Personal research lab (since 2022)",
    heading: "The Research Observatory",
    intro: "Real-world investigations since 2022 into how AI is actually changing video games, computing costs, Big Tech infrastructure spending, film and animation jobs, and household fraud — grounded in original public records and connected directly to the software and stories I build.",
    labels: {
      statTopics: "Active investigations",
      statTopicsSub: "Tracked from 2022 onward",
      statObs: "Verified public records",
      statObsSub: "Official filings & catalogs",
      statPreds: "Dated forecasts",
      statPredsSub: "Scored publicly over time",
      statScore: "Source link check",
      statScoreSub: "Every citation verified",
      legendTitle: "How sources are labeled:",
      claims: {
        verified_fact: "Official / Audited Fact",
        independent_estimate: "Independent Survey / Estimate",
        company_reported: "Company-Reported",
        analysis: "Calculated Comparison"
      },
      tabsNav: "Select research investigation",
      since: "Since",
      datasets: "Datasets:",
      systemsLabel: "Connected projects:",
      latestSignal: "Latest verified reading",
      baselineDelta: "Change over time",
      thesisKicker: "Core question & both sides of the evidence",
      supporting: "Evidence supporting",
      challenging: "Counter-evidence & limits",
      chartHeading: "Change over time",
      observations: "Public source records",
      timeline: "Key milestones (since 2022)",
      predictions: "Publicly scored forecasts",
      methodology: "How sources are checked & how this lab informs my work",
      methodologyCopy: "Every figure records the original publisher, author, link, publication and check dates, exact page or table, measurement method, sample size, geography, and known limitations or conflicts of interest. Private working notebooks stay offline.",
      engineCopy: "Rather than sitting in a silo, these investigations directly shape my software and creative work — informing shared and private AI tools (ChattyPatty, Galidima), household privacy apps (GhostProtocol, Home, Au Jour Le Jour, MyCasaPro), source-checked archive tools (Kinfolio, Door Notes, THEO, Soundcheck.AI, Respometer), and ARADU ZERO.",
      date: "Date",
      metric: "What is measured",
      value: "Figure",
      claim: "Source type",
      source: "Primary source & locator",
      inspectMethod: "Methodology, sample & limitations",
      methodLabel: "Methodology",
      sampleLabel: "Sample & coverage",
      limitsLabel: "Limitations & conflicts of interest",
      rightsLabel: "Usage rights & Vault SHA-256",
      target: "Target",
      confidence: "Confidence",
      criteria: "Resolution criteria",
      outcomes: { open: "Open", correct: "Correct", incorrect: "Incorrect", partially_correct: "Partially correct", invalidated: "Invalidated" },
      upcomingHeading: "Newly opened research tracks (initial primary-source verification in progress)"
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
    title: "Observatoire de Recherche — Armel Tenkiang",
    description: "Laboratoire personnel de recherche depuis 2022 : notes du laboratoire, commentaires, données longitudinales SHA-256 et prédictions réfutables suivies.",
    eyebrow: "Laboratoire personnel de recherche (depuis 2022)",
    heading: "Observatoire de Recherche",
    intro: "Enquêtes concrètes depuis 2022 sur la façon dont l’IA transforme réellement le jeu vidéo, les coûts de calcul, les dépenses des géants technologiques, les métiers du cinéma et de l’animation et les arnaques visant les foyers — fondées sur des documents publics originaux et reliées aux logiciels et récits que je construis.",
    labels: {
      statTopics: "Enquêtes actives",
      statTopicsSub: "Suivies depuis 2022",
      statObs: "Sources publiques vérifiées",
      statObsSub: "Rapports officiels et catalogues",
      statPreds: "Prédictions datées",
      statPredsSub: "Évaluées publiquement",
      statScore: "Contrôle des sources",
      statScoreSub: "Chaque référence vérifiée",
      legendTitle: "Comment les sources sont classées :",
      claims: {
        verified_fact: "Fait officiel / audité",
        independent_estimate: "Enquête ou estimation indépendante",
        company_reported: "Déclaration d’entreprise",
        analysis: "Calcul comparatif"
      },
      tabsNav: "Choisir une enquête de recherche",
      since: "Depuis",
      datasets: "Données :",
      systemsLabel: "Projets reliés :",
      latestSignal: "Dernière mesure vérifiée",
      baselineDelta: "Évolution dans le temps",
      thesisKicker: "Question centrale et arguments des deux côtés",
      supporting: "Chiffres à l’appui",
      challenging: "Contre-preuves et limites",
      chartHeading: "Évolution dans le temps",
      observations: "Registre des sources publiques",
      timeline: "Repères clés (depuis 2022)",
      predictions: "Prédictions publiques suivies",
      methodology: "Comment les sources sont vérifiées et éclairent mes projets",
      methodologyCopy: "Chaque chiffre conserve l’éditeur, l’auteur, le lien d’origine, les dates de publication et de consultation, la page ou le tableau exact, la méthode, l’échantillon, la zone géographique et les limites connues.",
      engineCopy: "Ces enquêtes nourrissent directement mes logiciels et créations — de l’IA privée ou partagée (ChattyPatty, Galidima) aux outils domestiques respectueux de la vie privée (GhostProtocol, Home, Au Jour Le Jour, MyCasaPro), aux outils d’archives vérifiables (Kinfolio, Door Notes, THEO, Soundcheck.AI, Respometer) et à ARADU ZERO.",
      date: "Date",
      metric: "Ce qui est mesuré",
      value: "Mesure",
      claim: "Type de source",
      source: "Source primaire et référence",
      inspectMethod: "Méthodologie, échantillon et limites",
      methodLabel: "Méthodologie",
      sampleLabel: "Échantillon et périmètre",
      limitsLabel: "Limites et conflits d’intérêts",
      rightsLabel: "Droits et empreinte SHA-256",
      target: "Échéance",
      confidence: "Confiance",
      criteria: "Critère de vérification",
      outcomes: { open: "Ouverte", correct: "Correcte", incorrect: "Incorrecte", partially_correct: "Partielle", invalidated: "Invalidée" },
      upcomingHeading: "Nouveaux axes ouverts (collecte et vérification primaire en cours)"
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
    title: "Observatório de Investigação — Armel Tenkiang",
    description: "Laboratório pessoal de investigação desde 2022: atualizações, comentários do investigador, dados longitudinais SHA-256 e previsões falsificáveis.",
    eyebrow: "Laboratório pessoal de investigação (desde 2022)",
    heading: "Observatório de Investigação",
    intro: "Investigações concretas desde 2022 sobre como a IA está realmente a mudar os videojogos, os custos de computação, os gastos das gigantes tecnológicas, o trabalho no cinema e na animação e as burlas às famílias — baseadas em documentos públicos originais e ligadas ao software e às histórias que construo.",
    labels: {
      statTopics: "Investigações ativas",
      statTopicsSub: "Acompanhadas desde 2022",
      statObs: "Registos públicos verificados",
      statObsSub: "Relatórios oficiais e catálogos",
      statPreds: "Previsões datadas",
      statPredsSub: "Avaliadas publicamente",
      statScore: "Verificação de fontes",
      statScoreSub: "Todas as citações confirmadas",
      legendTitle: "Como as fontes são classificadas:",
      claims: {
        verified_fact: "Facto oficial / auditado",
        independent_estimate: "Inquérito ou estimativa independente",
        company_reported: "Declaração empresarial",
        analysis: "Cálculo comparativo"
      },
      tabsNav: "Selecionar investigação",
      since: "Desde",
      datasets: "Dados:",
      systemsLabel: "Projetos ligados:",
      latestSignal: "Última leitura verificada",
      baselineDelta: "Mudança ao longo do tempo",
      thesisKicker: "Questão central e ambos os lados da evidência",
      supporting: "Dados a favor",
      challenging: "Contra-evidência e limites",
      chartHeading: "Evolução ao longo do tempo",
      observations: "Registo de fontes públicas",
      timeline: "Marcos principais (desde 2022)",
      predictions: "Previsões públicas acompanhadas",
      methodology: "Como verifico as fontes e como orientam os meus projetos",
      methodologyCopy: "Cada número preserva a entidade publicadora, autor, link original, datas de publicação e consulta, página ou tabela exata, método, amostra, cobertura geográfica e limitações conhecidas.",
      engineCopy: "Estas investigações fundamentam diretamente os meus sistemas e criações — da IA privada ou partilhada (ChattyPatty, Galidima) às aplicações domésticas privadas (GhostProtocol, Home, Au Jour Le Jour, MyCasaPro), às ferramentas de arquivo verificável (Kinfolio, Door Notes, THEO, Soundcheck.AI, Respometer) e ao ARADU ZERO.",
      date: "Data",
      metric: "O que é medido",
      value: "Valor",
      claim: "Tipo de fonte",
      source: "Fonte primária e referência",
      inspectMethod: "Metodologia, amostra e limitações",
      methodLabel: "Metodologia",
      sampleLabel: "Amostra e cobertura",
      limitsLabel: "Limitações e conflitos de interesse",
      rightsLabel: "Direitos e hash SHA-256",
      target: "Prazo",
      confidence: "Confiança",
      criteria: "Critério de verificação",
      outcomes: { open: "Aberta", correct: "Correta", incorrect: "Incorreta", partially_correct: "Parcial", invalidated: "Invalidada" },
      upcomingHeading: "Novas frentes abertas (recolha e verificação primária em curso)"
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
  "x-default": `${siteUrl}/en/research/observatory/`
};

function badgeClassForClaim(claimType) {
  if (claimType === "verified_fact") return "obs-badge obs-badge--fact";
  if (claimType === "company_reported") return "obs-badge obs-badge--company";
  if (claimType === "analysis") return "obs-badge obs-badge--analysis";
  return "obs-badge obs-badge--estimate";
}

function extractSeries(observations) {
  const numeric = observations.filter((o) => typeof o.raw_value === "number" && Number.isFinite(o.raw_value));
  const byKey = new Map();
  for (const o of numeric) {
    const k = slugifyKey(o.series_key || o.unit || "value");
    if (!byKey.has(k)) byKey.set(k, []);
    byKey.get(k).push(o);
  }
  const list = [];
  for (const [key, items] of byKey.entries()) {
    items.sort((a, b) => String(a.observed_date).localeCompare(String(b.observed_date)));
    const unit = items[0]?.unit || "value";
    const label = (items[items.length - 1]?.metric_name || unit)
      .replace(/\s*\((?:19|20)\d{2}[^)]*\)\s*$/, "")
      .replace(/\s*\(FY\d{2,4}\)\s*$/i, "");
    list.push({ key, label, unit, items });
  }
  list.sort((a, b) => b.items.length - a.items.length);
  const multi = list.filter((s) => s.items.length >= 2);
  return multi.length ? [...multi, ...list.filter((s) => s.items.length < 2)] : list;
}

function renderEditorialSvg(series, topicTitle) {
  const pts = series.items;
  const width = 640;
  const height = 360;
  const padL = 82;
  const padR = 24;
  const padT = 78;
  const padB = 64;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const denseAttr = pts.length >= 7 ? ' data-dense="true"' : "";

  const vals = pts.map((o) => o.raw_value);
  const allPositive = vals.length >= 2 && vals.every((v) => v > 0);
  const posMin = allPositive ? Math.min(...vals) : 0;
  const posMax = allPositive ? Math.max(...vals) : 0;
  const useLogScale = allPositive && posMax / posMin >= 25;

  const grid = [];
  let yOf;
  let zeroY;

  if (useLogScale) {
    const logMin = Math.floor(Math.log10(posMin) - 0.15);
    const logMax = Math.ceil(Math.log10(posMax) + 0.15);
    const logSpan = Math.max(1, logMax - logMin);
    yOf = (v) => padT + ((logMax - Math.log10(Math.max(v, 10 ** logMin))) / logSpan) * plotH;
    zeroY = padT + plotH;
    for (let exp = logMin; exp <= logMax; exp++) {
      const val = 10 ** exp;
      const y = yOf(val);
      grid.push(
        `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${width - padR}" y2="${y.toFixed(1)}" stroke="#bfb6a2" stroke-width="1" />` +
        `<text class="obs-svg-axis" x="${padL - 10}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="13.5" fill="#464a43" font-family="Hanken Grotesk,system-ui,sans-serif">${escapeHtml(formatNum(val))}</text>`
      );
    }
  } else {
    const rawMin = Math.min(0, ...vals);
    const rawMax = Math.max(0, ...vals);
    const minVal = rawMin < 0 ? rawMin * 1.12 : 0;
    const maxVal = rawMax > 0 ? rawMax * 1.16 : (rawMin < 0 ? 0 : 1);
    const span = Math.max(1e-9, maxVal - minVal);
    yOf = (v) => padT + ((maxVal - v) / span) * plotH;
    zeroY = yOf(0);
    const ticks = 4;
    for (let i = 0; i <= ticks; i++) {
      const val = minVal + (span / ticks) * i;
      const y = yOf(val);
      grid.push(
        `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${width - padR}" y2="${y.toFixed(1)}" stroke="#bfb6a2" stroke-width="${Math.abs(val) < 1e-6 ? 1.4 : 1}" />` +
        `<text class="obs-svg-axis" x="${padL - 10}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="13.5" fill="#464a43" font-family="Hanken Grotesk,system-ui,sans-serif">${escapeHtml(formatNum(Math.round(val * 100) / 100))}</text>`
      );
    }
  }

  const yearsSeen = pts.map((o) => String(o.observed_date).slice(0, 4));
  const duplicateYears = new Set(yearsSeen).size < yearsSeen.length;
  const slotW = pts.length > 0 ? plotW / pts.length : plotW;
  const barW = Math.min(slotW * 0.54, 74);
  const centers = [];

  const bars = pts.map((o, idx) => {
    const v = o.raw_value;
    const valY = yOf(v);
    const y = Math.min(valY, zeroY);
    const h = Math.max(useLogScale ? 4 : 2, Math.abs(valY - zeroY));
    const cx = padL + slotW * idx + slotW / 2;
    const x = cx - barW / 2;
    const labelY = v >= 0 ? Math.max(padT - 6, y - 10) : y + h + 18;
    const fill = o.claim_type === "verified_fact" ? "#171917" : (o.claim_type === "company_reported" ? "#822516" : "#243845");
    const xLabel = duplicateYears
      ? `${String(o.observed_date).slice(0, 7)}`
      : String(o.observed_date).slice(0, 4);
    centers.push({ cx, cy: valY });
    return [
      `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" fill-opacity="${useLogScale ? "0.88" : "1"}"><title>${escapeHtml(`${o.metric_name}: ${formatNum(v)} ${o.unit} (${o.observed_date}, ${o.publisher})`)}</title></rect>`,
      `<text class="obs-svg-val" x="${cx.toFixed(1)}" y="${labelY.toFixed(1)}" text-anchor="middle" font-size="14.5" font-weight="600" fill="#171917" font-family="Hanken Grotesk,system-ui,sans-serif">${escapeHtml(formatNum(v))}</text>`,
      `<text class="obs-svg-year" x="${cx.toFixed(1)}" y="${(padT + plotH + 24).toFixed(1)}" text-anchor="middle" font-size="13.5" fill="#464a43" font-family="Hanken Grotesk,system-ui,sans-serif">${escapeHtml(xLabel)}</text>`
    ].join("");
  }).join("");

  const connector = useLogScale && centers.length >= 2
    ? `<polyline fill="none" stroke="#171917" stroke-width="1.8" stroke-dasharray="4 3" points="${centers.map((c) => `${c.cx.toFixed(1)},${c.cy.toFixed(1)}`).join(" ")}" />`
    : "";

  const rawTitle = String(series.label || "");
  const cleanTitle = rawTitle.length > 48 ? `${rawTitle.slice(0, 46).trimEnd()}…` : rawTitle;
  const subUnit = useLogScale ? `${series.unit} · Log10 scale` : series.unit;
  const publishers = [...new Set(pts.map((o) => o.publisher).filter(Boolean))].join(", ");
  const rawFooter = `${publishers} — armeltenkiang.com`;
  const footer = rawFooter.length > 66 ? `${rawFooter.slice(0, 64).trimEnd()}…` : rawFooter;

  return `<svg class="obs-svg"${denseAttr} viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="${escapeHtml(`${series.label} (${subUnit}) — ${topicTitle}`)}">
    <rect width="${width}" height="${height}" fill="#f2ede2" />
    <text class="obs-svg-title" x="${padL}" y="30" font-size="18.5" font-weight="500" fill="#171917" font-family="Newsreader,Georgia,serif">${escapeHtml(cleanTitle)}</text>
    <text class="obs-svg-sub" x="${padL}" y="52" font-size="13.5" fill="#464a43" font-family="Hanken Grotesk,system-ui,sans-serif">${escapeHtml(subUnit)}</text>
    ${grid.join("")}
    ${bars}
    ${connector}
    <text class="obs-svg-foot" x="${padL}" y="${height - 14}" font-size="12" fill="#464a43" font-family="Hanken Grotesk,system-ui,sans-serif">${escapeHtml(footer)}</text>
  </svg>`;
}

let manifest = { exportedAt: "2026-12-18", janitorScore: 100, topics: [] };
try {
  manifest = JSON.parse(await fs.readFile(path.join(dataDir, "observatory-manifest.json"), "utf8"));
} catch {
  // Empty fallback
}

let dispatches = [];
try {
  const dispRaw = JSON.parse(await fs.readFile(path.join(dataDir, "dispatches.json"), "utf8"));
  dispatches = Array.isArray(dispRaw.dispatches) ? dispRaw.dispatches : [];
} catch {
  // Optional dispatches
}

const dispatchCopy = {
  it: {
    heading: "Dal laboratorio: aggiornamenti e commenti di ricerca",
    sub: "Note in prima persona sulle indagini in corso e commenti sui risultati pubblicati dal Research Observatory.",
    inlineKicker: "Nota del ricercatore dal laboratorio",
    openDossier: "Apri dossier",
    openSystem: "Sistema collegato",
    appsHeading: "Protocolli e regole applicative derivate",
    kinds: {
      commentary: "Commento del ricercatore",
      research_update: "Aggiornamento di ricerca",
      finding_note: "Nota sul risultato",
      forecast_note: "Nota sulla previsione"
    }
  },
  en: {
    heading: "Lab dispatches & researcher commentary",
    sub: "First-person updates on active investigations and commentary on findings pushed out of The Research Observatory.",
    inlineKicker: "Researcher commentary from the lab",
    openDossier: "Inspect dossier",
    openSystem: "Connected system",
    appsHeading: "Grounded engineering & studio protocols",
    kinds: {
      commentary: "Researcher commentary",
      research_update: "Research update",
      finding_note: "Finding note",
      forecast_note: "Forecast note"
    }
  },
  fr: {
    heading: "Notes du laboratoire et commentaires de recherche",
    sub: "Mises à jour à la première personne sur mes recherches en cours et commentaires sur les résultats publiés par le laboratoire.",
    inlineKicker: "Commentaire du chercheur",
    openDossier: "Ouvrir le dossier",
    openSystem: "Système lié",
    appsHeading: "Protocoles et règles d’ingénierie dérivés",
    kinds: {
      commentary: "Commentaire de recherche",
      research_update: "Point de recherche",
      finding_note: "Note d’observation",
      forecast_note: "Note de prédiction"
    }
  },
  pt: {
    heading: "Notas do laboratório e comentários de investigação",
    sub: "Atualizações na primeira pessoa sobre investigações em curso e comentários sobre resultados publicados pelo laboratório.",
    inlineKicker: "Comentário do investigador",
    openDossier: "Abrir dossiê",
    openSystem: "Sistema associado",
    appsHeading: "Protocolos e regras de aplicação derivados",
    kinds: {
      commentary: "Comentário de investigação",
      research_update: "Atualização de investigação",
      finding_note: "Nota de resultado",
      forecast_note: "Nota de previsão"
    }
  }
};

const projectDisplayNames = {
  "aradu-zero": "ARADU ZERO",
  kinfolio: "Kinfolio",
  "door-notes": "Door Notes",
  "theo-farm": "THEO",
  mudeca: "MUDECA",
  home: "Home",
  galidima: "Galidima",
  "au-jour-le-jour": "Au Jour Le Jour",
  chattypatty: "ChattyPatty",
  ghostprotocol: "GhostProtocol",
  mycasapro: "MyCasaPro",
  respometer: "Respometer",
  "soundcheck-ai": "Soundcheck.AI",
  "liga-do-povo": "Liga do Povo"
};

// Keep flagship gaming/AI topic first, followed by inference, CapEx, film, and cybercrime
const preferredOrder = [
  "death-of-traditional-video-game-industry",
  "ai-inference-cost-collapse",
  "hyperscaler-ai-capex-surge",
  "ai-film-animation-hollywood-labor",
  "ai-accelerated-cybercrime-household-risk"
];

const allTopicPayloads = [];
for (const item of manifest.topics || []) {
  try {
    const payload = JSON.parse(await fs.readFile(path.join(dataDir, item.slug, "data.json"), "utf8"));
    allTopicPayloads.push(payload);
  } catch {
    // Skip incomplete topic
  }
}
allTopicPayloads.sort((a, b) => {
  const ia = preferredOrder.indexOf(a.topic.slug);
  const ib = preferredOrder.indexOf(b.topic.slug);
  if (ia !== -1 && ib !== -1) return ia - ib;
  if (ia !== -1) return -1;
  if (ib !== -1) return 1;
  return a.topic.slug.localeCompare(b.topic.slug);
});

// Active dossiers have >= 1 verified public observation; newly opened 0-observation tracks appear in an upcoming queue until populated
const topicPayloads = allTopicPayloads.filter((p) => (p.observations?.length || 0) > 0);
const upcomingPayloads = allTopicPayloads.filter((p) => (p.observations?.length || 0) === 0);

const totalObservations = topicPayloads.reduce((sum, p) => sum + (p.observations?.length || 0), 0);
const totalPredictions = topicPayloads.reduce((sum, p) => sum + (p.predictions?.length || 0), 0);

const renderPage = (lang, page) => {
  const canonical = `${siteUrl}${page.route}`;
  const enAttr = lang === "en" ? "" : ' lang="en"';
  const skipText = { it: "Vai al contenuto", en: "Skip to content", fr: "Aller au contenu", pt: "Saltar para o conteúdo" }[lang] || "Skip to content";
  const rightsText = { it: "Tutti i diritti riservati.", en: "All rights reserved.", fr: "Tous droits réservés.", pt: "Todos os direitos reservados." }[lang] || "All rights reserved.";
  const languageLinks = Object.entries(alternates)
    .map(([code, href]) => `    <link rel="alternate" hreflang="${code}" href="${href}" />`)
    .join("\n");
  const switchLinks = ["en", "fr", "pt", "it"]
    .map((code) => `        <a${code === lang ? ' class="active" aria-current="page"' : ""} href="${locales[code].route}" lang="${code}">${code.toUpperCase()}</a>`)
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

  const tabsHtml = topicPayloads.map(({ topic, observations }) => {
    const shortTitle = shortLabelForTopic(lang, topic);
    return `          <a class="obs-tab" id="tab-${escapeHtml(topic.slug)}" href="#${escapeHtml(topic.slug)}"><span>${escapeHtml(shortTitle)}</span><span class="obs-tab-count">${observations.length}</span></a>`;
  }).join("\n");

  const upcomingHtml = upcomingPayloads.length
    ? `        <section class="obs-upcoming" aria-label="${escapeHtml(page.labels.upcomingHeading)}">
          <h3>${escapeHtml(page.labels.upcomingHeading)} (${upcomingPayloads.length})</h3>
          <div class="obs-predictions">
            ${upcomingPayloads.map(({ topic }) => {
              const linked = inferSystemsForTopic(topic);
              return `<article class="obs-pred-card">
              <div class="obs-pred-top">
                <span class="obs-pred-target">${escapeHtml(topic.domain)}</span>
              </div>
              <p class="obs-pred-stmt">${escapeHtml(topic.title)}</p>
              <p class="obs-pred-crit">${escapeHtml(topic.summary)}</p>
              ${linked.length ? `<div class="obs-systems">${linked.map((sys) => `<a class="obs-sys-link" href="${sys.kind === "research" ? `${page.research}${sys.slug}/` : `${page.projects}${sys.slug}/`}">${escapeHtml(sys.name)} →</a>`).join(" ")}</div>` : ""}
            </article>`;
            }).join("\n            ")}
          </div>
        </section>`
    : "";

  const dCopy = dispatchCopy[lang] || dispatchCopy.en;
  const dualCopy = dualRegisterCopy[lang] || dualRegisterCopy.en;
  const obsDual = dualCopy.observatory;
  const dispatchesHtml = dispatches.length
    ? `        <section class="obs-dispatches" id="dispatches" aria-labelledby="obs-dispatches-title">
          <div class="obs-dispatches-head">
            <div>
              <h2 id="obs-dispatches-title">${escapeHtml(dCopy.heading)}</h2>
              <p>${escapeHtml(dCopy.sub)}</p>
            </div>
            <div class="obs-downloads" data-register="technical">
              <a class="obs-dl-pill" href="/data/observatory/dispatches.json">JSON ↓</a>
              <a class="obs-dl-pill" href="/feed.xml">Atom ↗</a>
            </div>
          </div>
          <div class="obs-dispatch-grid">
            ${dispatches.map((d) => {
              const kindLabel = dCopy.kinds[d.kind] || dCopy.kinds.commentary;
              const topicLabel = d.topicSlug ? shortLabelForTopic(lang, { slug: d.topicSlug, title: d.topicTitle || d.topicSlug }) : "";
              const projName = d.projectSlug ? (projectDisplayNames[d.projectSlug] || d.projectSlug) : "";
              const projHref = d.projectSlug
                ? (d.projectSlug === "galidima" ? `${page.research}galidima/` : `${page.projects}${d.projectSlug}/`)
                : "";
              const plainTakeaway = obsDual.dispatchPlain[d.id] || "";
              const dispTitle = obsDual.dispatchTitles?.[d.id] || d.title;
              const dispLangAttr = obsDual.dispatchTitles?.[d.id] ? "" : enAttr;
              return `<article class="obs-dispatch-card" id="dispatch-${escapeHtml(d.slug)}"${d.topicSlug ? ` data-topic-slug="${escapeHtml(d.topicSlug)}"` : ""}>
              <div class="obs-dispatch-meta">
                <time datetime="${escapeHtml(d.publishedDate)}">${escapeHtml(d.publishedDate)}</time>
                <span class="obs-dispatch-kind">${escapeHtml(kindLabel)}</span>
              </div>
              <h3${dispLangAttr}>${escapeHtml(dispTitle)}</h3>
              ${plainTakeaway ? `<p class="obs-plain-takeaway" data-register="plain-only">${escapeHtml(plainTakeaway)}</p>` : ""}
              <p class="obs-dispatch-body" data-register="technical"${enAttr}>${escapeHtml(d.body)}</p>
              ${(d.topicSlug || projHref) ? `<div class="obs-dispatch-links">
                ${d.topicSlug ? `<a class="obs-sys-link" href="#${escapeHtml(d.topicSlug)}">${escapeHtml(dCopy.openDossier)}: ${escapeHtml(topicLabel)} ↓</a>` : ""}
                ${projHref ? `<a class="obs-sys-link" href="${escapeHtml(projHref)}">${escapeHtml(projName)} →</a>` : ""}
              </div>` : ""}
            </article>`;
            }).join("\n            ")}
          </div>
        </section>`
    : "";

  const dossiersHtml = topicPayloads.map(({ topic, theses = [], observations = [], timeline = [], predictions = [], applications = [] }) => {
    const seriesList = extractSeries(observations);
    const obsById = new Map(observations.map((o) => [o.id, o]));

    // Connected systems & productions pills
    const linkedSystems = inferSystemsForTopic(topic);
    const systemsHtml = linkedSystems.length
      ? `          <div class="obs-systems">
            <span class="obs-systems-label">${escapeHtml(page.labels.systemsLabel)}</span>
            ${linkedSystems.map((sys) => {
              const href = sys.kind === "research" ? `${page.research}${sys.slug}/` : `${page.projects}${sys.slug}/`;
              return `<a class="obs-sys-link" href="${href}">${escapeHtml(sys.name)} <span aria-hidden="true">→</span></a>`;
            }).join("\n            ")}
          </div>`
      : "";

    // Key signal cards (up to 3 top series)
    const signalsHtml = seriesList.slice(0, 3).map((s) => {
      const first = s.items[0];
      const latest = s.items[s.items.length - 1];
      let deltaCopy = `${latest.observed_date.slice(0, 4)} · ${latest.publisher}`;
      if (s.items.length >= 2 && first.raw_value !== 0) {
        const pct = ((latest.raw_value - first.raw_value) / Math.abs(first.raw_value)) * 100;
        const sign = pct >= 0 ? "+" : "";
        deltaCopy = `${sign}${pct.toFixed(0)}% vs ${first.observed_date.slice(0, 4)} (${formatNum(first.raw_value)}) · ${latest.publisher}`;
      }
      return `          <div class="obs-signal-card">
            <span class="obs-signal-kicker">${escapeHtml(page.labels.latestSignal)} · ${escapeHtml(latest.observed_date.slice(0, 4))}</span>
            <div class="obs-signal-val">${escapeHtml(formatNum(latest.raw_value))}</div>
            <div class="obs-signal-unit">${escapeHtml(s.label)} (${escapeHtml(s.unit)})</div>
            <div class="obs-signal-delta">${escapeHtml(deltaCopy)}</div>
          </div>`;
    }).join("\n");

    // Steelmanned public thesis box
    const primaryThesis = theses[0] || null;
    let thesisHtml = "";
    if (primaryThesis) {
      const supObs = (primaryThesis.supportingIds || []).map((id) => obsById.get(id)).filter(Boolean);
      const conObs = (primaryThesis.contradictingIds || []).map((id) => obsById.get(id)).filter(Boolean);
      thesisHtml = `
        <div class="obs-thesis-box">
          <div>
            <div class="obs-thesis-kicker">${escapeHtml(page.labels.thesisKicker)}</div>
            <h3${enAttr}>${escapeHtml(primaryThesis.title)}</h3>
          </div>
          <p class="obs-thesis-stmt"${enAttr}>${escapeHtml(primaryThesis.statement)}</p>
          ${(supObs.length || conObs.length) ? `<div class="obs-dialectic">
            <div class="obs-stance obs-stance--support">
              <h4>${escapeHtml(page.labels.supporting)} (${supObs.length})</h4>
              <ul${enAttr}>
                ${supObs.map((o) => `<li><strong>${escapeHtml(formatNum(o.raw_value ?? o.raw_value_text))} ${escapeHtml(o.unit)}</strong> — ${escapeHtml(o.metric_name)} (${escapeHtml(o.publisher)})</li>`).join("")}
              </ul>
            </div>
            <div class="obs-stance obs-stance--challenge">
              <h4>${escapeHtml(page.labels.challenging)} (${conObs.length})</h4>
              <ul${enAttr}>
                ${conObs.map((o) => `<li><strong>${escapeHtml(formatNum(o.raw_value ?? o.raw_value_text))} ${escapeHtml(o.unit)}</strong> — ${escapeHtml(o.metric_name)} (${escapeHtml(o.publisher)})</li>`).join("")}
              </ul>
            </div>
          </div>` : ""}
        </div>`;
    }

    // Multi-series interactive chart card
    const pillsHtml = seriesList.length > 1
      ? `<div class="obs-series-pills">
              ${seriesList.map((s, idx) => `<button class="obs-series-btn" type="button" aria-pressed="${idx === 0 ? "true" : "false"}" data-series-target="chart-${escapeHtml(topic.slug)}-${escapeHtml(s.key)}">${escapeHtml(s.label)}</button>`).join("\n              ")}
            </div>`
      : "";

    const chartPanelsHtml = seriesList.map((s, idx) => `
          <div class="obs-chart-panel" id="chart-${escapeHtml(topic.slug)}-${escapeHtml(s.key)}"${idx > 0 ? " hidden" : ""}>
            ${renderEditorialSvg(s, topic.title)}
          </div>`).join("");

    // Clean scannable Evidence Ledger rows (most recent 12 inline; older baseline rows in expandable archive when > 12)
    const renderRow = (o) => {
      const claimLabel = page.labels.claims[o.claim_type] || o.claim_type;
      return `              <tr>
                <td class="obs-date">${escapeHtml(o.observed_date)}</td>
                <td>
                  <strong>${escapeHtml(o.metric_name)}</strong>
                  <details class="obs-method" data-register="technical">
                    <summary>${escapeHtml(page.labels.inspectMethod)}</summary>
                    <div class="obs-method-grid">
                      <div><strong>${escapeHtml(page.labels.methodLabel)}:</strong> ${escapeHtml(o.methodology)}</div>
                      ${(o.sample_size || o.geo_coverage) ? `<div><strong>${escapeHtml(page.labels.sampleLabel)}:</strong> ${escapeHtml([o.sample_size, o.geo_coverage].filter(Boolean).join(" · "))}</div>` : ""}
                      <div><strong>${escapeHtml(page.labels.limitsLabel)}:</strong> ${escapeHtml(o.limitations_coi)}</div>
                      <div class="obs-hash"><strong>${escapeHtml(page.labels.rightsLabel)}:</strong> ${escapeHtml(o.usage_rights)} · <a class="obs-source-link" href="/data/observatory/sources-manifest.json" title="Full 64-char SHA-256: ${escapeHtml(o.source_sha256 || "")}">SHA-256 ${escapeHtml(String(o.source_sha256 || "").slice(0, 12))}</a> (${escapeHtml(o.source_capture_kind || "full_document")}) · v${escapeHtml(o.revision_no || 1)}</div>
                    </div>
                  </details>
                </td>
                <td class="obs-figure-cell">
                  <span class="obs-figure-num">${escapeHtml(formatNum(o.raw_value ?? o.raw_value_text))}</span>
                  <span class="obs-figure-unit">${escapeHtml(o.unit)}</span>
                </td>
                <td><span class="${badgeClassForClaim(o.claim_type)}">${escapeHtml(claimLabel)}</span></td>
                <td>
                  <a class="obs-source-link" href="${escapeHtml(normalizeObsSourceUrl(o.source_url, page.route))}" target="_blank" rel="noopener">${escapeHtml(o.publisher)}</a>
                  <span class="obs-locator">${escapeHtml(o.locator)}</span>
                </td>
              </tr>`;
    };
    const sortedRecentFirst = [...observations].sort((a, b) => String(b.observed_date).localeCompare(String(a.observed_date)));
    const inlineObs = sortedRecentFirst.slice(0, 12);
    const archivedObs = sortedRecentFirst.slice(12);
    const obsRowsHtml = inlineObs.map(renderRow).join("\n");
    const moreLabel = {
      en: `Show ${archivedObs.length} earlier baseline observations`,
      it: `Mostra ${archivedObs.length} osservazioni storiche precedenti`,
      fr: `Afficher ${archivedObs.length} observations historiques antérieures`,
      pt: `Mostrar ${archivedObs.length} observações históricas anteriores`
    }[lang] || `Show ${archivedObs.length} earlier observations`;
    const archivedTableHtml = archivedObs.length
      ? `            <details class="obs-method">
              <summary>${escapeHtml(moreLabel)}</summary>
              <div class="obs-ledger-wrap">
                <table class="obs-table">
                  <tbody${enAttr}>
${archivedObs.map(renderRow).join("\n")}
                  </tbody>
                </table>
              </div>
            </details>`
      : "";

    // Chronological Timeline spine
    const timelineHtml = timeline.length
      ? `        <div class="obs-section-block">
          <h3>${escapeHtml(page.labels.timeline)}</h3>
          <ol class="obs-timeline">
            ${timeline.map((ev) => `<li>
              <span class="obs-tl-date">${escapeHtml(ev.event_date)}</span>
              <span class="obs-tl-title">${escapeHtml(ev.title)}</span>
              <p class="obs-tl-copy">${escapeHtml(ev.summary)} <a class="obs-source-link" href="${escapeHtml(ev.source_url)}" target="_blank" rel="noopener">${escapeHtml(ev.publisher)} ↗</a></p>
            </li>`).join("\n            ")}
          </ol>
        </div>`
      : "";

    // Falsifiable Prediction Forecast Cards
    const predictionsHtml = predictions.length
      ? `        <div class="obs-section-block">
          <h3>${escapeHtml(page.labels.predictions)} (${predictions.length})</h3>
          <div class="obs-predictions">
            ${predictions.map((p) => {
              const outcomeLabel = page.labels.outcomes[p.outcome] || p.outcome;
              const statusCls = p.outcome === "correct" ? "obs-pred-status obs-pred-status--correct" : "obs-pred-status";
              const conf = Math.max(0, Math.min(100, Number(p.confidence || 0)));
              return `<article class="obs-pred-card">
              <div class="obs-pred-top">
                <span class="obs-pred-target">${escapeHtml(page.labels.target)}: ${escapeHtml(p.target_date)}</span>
                <span class="${statusCls}">${escapeHtml(outcomeLabel)}</span>
              </div>
              <p class="obs-pred-stmt">${escapeHtml(p.statement)}</p>
              <div class="obs-conf-meter">
                <div class="obs-conf-row"><span>${escapeHtml(page.labels.confidence)}</span><span>${conf}%</span></div>
                <div class="obs-conf-track" aria-hidden="true"><svg viewBox="0 0 100 6" preserveAspectRatio="none" class="obs-svg"><rect width="${conf}" height="6" fill="#8e2b1b" /></svg></div>
              </div>
              <p class="obs-pred-crit"><strong>${escapeHtml(page.labels.criteria)}:</strong> ${escapeHtml(p.resolution_criteria)}</p>
            </article>`;
            }).join("\n            ")}
          </div>
        </div>`
      : "";

    const topicNotes = dispatches.filter((d) => d.topicSlug === topic.slug);
    const topicCommentaryHtml = topicNotes.length
      ? `        <div class="obs-commentary-box">
          <div class="obs-thesis-kicker">${escapeHtml(dCopy.inlineKicker)}</div>
          ${topicNotes.map((d) => {
            const plainTakeaway = obsDual.dispatchPlain[d.id] || "";
            const dispTitle = obsDual.dispatchTitles?.[d.id] || d.title;
            const dispLangAttr = obsDual.dispatchTitles?.[d.id] ? "" : enAttr;
            return `<div class="obs-commentary-entry">
            <div class="obs-dispatch-meta"><time datetime="${escapeHtml(d.publishedDate)}">${escapeHtml(d.publishedDate)}</time><span class="obs-dispatch-kind">${escapeHtml(dCopy.kinds[d.kind] || dCopy.kinds.commentary)}</span></div>
            <h3${dispLangAttr}>${escapeHtml(dispTitle)}</h3>
            ${plainTakeaway ? `<p class="obs-plain-takeaway" data-register="plain-only">${escapeHtml(plainTakeaway)}</p>` : ""}
            <p data-register="technical"${enAttr}>${escapeHtml(d.body)}</p>
          </div>`;
          }).join("\n          ")}
        </div>`
      : "";

    const applicationsHtml = applications.length
      ? `        <div class="obs-section-block">
          <h3>${escapeHtml(dCopy.appsHeading)} (${applications.length})</h3>
          <div class="obs-predictions">
            ${applications.map((a) => `<article class="obs-pred-card">
              <div class="obs-pred-top"><span class="obs-pred-target">${escapeHtml(a.audience)}</span></div>
              <p class="obs-pred-stmt"${enAttr}>${escapeHtml(a.title)}</p>
              ${a.hook ? `<p class="obs-tl-copy"${enAttr}>${escapeHtml(a.hook)}</p>` : ""}
              ${a.caveats ? `<p class="obs-pred-crit"${enAttr}>${escapeHtml(a.caveats)}</p>` : ""}
            </article>`).join("\n            ")}
          </div>
        </div>`
      : "";

    const dossierPlain = obsDual.dossierPlain[topic.slug];
    const localizedDossierTitle = obsDual.dossierTitles?.[topic.slug] || topic.title;
    const dossierTitleAttr = obsDual.dossierTitles?.[topic.slug] ? "" : enAttr;
    const dossierPlainHtml = dossierPlain
      ? `            <div class="obs-dossier-plain" data-register="plain-only">
              <span class="obs-dossier-plain-kicker">${escapeHtml(dualCopy.inPlainTerms)} · ${escapeHtml(dualCopy.whyItMatters)}</span>
              <p class="obs-dossier-plain-head">${escapeHtml(dossierPlain.headline)}</p>
              <p class="obs-dossier-plain-body">${escapeHtml(dossierPlain.plain)}</p>
            </div>`
      : "";

    return `        <section class="obs-dossier" id="${escapeHtml(topic.slug)}">
          <div class="obs-dossier-head">
            <div class="obs-meta-bar">
              <span class="obs-domain">${escapeHtml(topic.domain)} · ${escapeHtml(page.labels.since)} ${escapeHtml(topic.start_year || 2022)}</span>
              <div class="obs-downloads" data-register="technical">
                <span>${escapeHtml(page.labels.datasets)}</span>
                <a class="obs-dl-pill" href="/data/observatory/${escapeHtml(topic.slug)}/dataset.csv">CSV ↓</a>
                <a class="obs-dl-pill" href="/data/observatory/${escapeHtml(topic.slug)}/data.json">JSON ↓</a>
                <a class="obs-dl-pill" href="/data/observatory/${escapeHtml(topic.slug)}/chart-web.svg">SVG ↓</a>
                <a class="obs-dl-pill" href="/data/observatory/sources-manifest.json">SHA-256 ↓</a>
              </div>
            </div>
            <h2${dossierTitleAttr}>${escapeHtml(localizedDossierTitle)}</h2>
${dossierPlainHtml}
            <p class="obs-summary" data-register="technical"${enAttr}>${escapeHtml(topic.summary)}</p>
${systemsHtml}
          </div>

${topicCommentaryHtml}

          <div class="obs-chart-card">
            <div class="obs-chart-top">
              <h3>${escapeHtml(page.labels.chartHeading)}</h3>
              ${pillsHtml}
            </div>
${chartPanelsHtml}
          </div>

          <div class="obs-signals">
${signalsHtml}
          </div>
${thesisHtml}

          <div class="obs-section-block">
            <h3>${escapeHtml(page.labels.observations)} (${observations.length})</h3>
            <div class="obs-ledger-wrap">
              <table class="obs-table">
                <thead>
                  <tr>
                    <th>${escapeHtml(page.labels.date)}</th>
                    <th>${escapeHtml(page.labels.metric)}</th>
                    <th>${escapeHtml(page.labels.value)}</th>
                    <th>${escapeHtml(page.labels.claim)}</th>
                    <th>${escapeHtml(page.labels.source)}</th>
                  </tr>
                </thead>
                <tbody${enAttr}>
${obsRowsHtml}
                </tbody>
              </table>
            </div>
${archivedTableHtml}
          </div>

${timelineHtml}
${predictionsHtml}
${applicationsHtml}
        </section>`;
  }).join("\n\n");

  return `<!DOCTYPE html>
<html lang="${lang}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(page.title)}</title>
    <meta name="description" content="${escapeHtml(page.description)}" />
    <meta name="author" content="Armel Tenkiang" />
    <meta name="robots" content="index,follow,max-image-preview:large" />
    <meta name="theme-color" content="#F2EDE2" />
    <link rel="canonical" href="${canonical}" />
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    <link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48" />
    <link rel="icon" href="/favicon-48.png" type="image/png" sizes="48x48" />
    <link rel="icon" href="/favicon.png" type="image/png" sizes="512x512" />
    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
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
    <meta property="og:image:alt" content="Armel Tenkiang — The Research Observatory" />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(page.title)}" />
    <meta name="twitter:description" content="${escapeHtml(page.description)}" />
    <meta name="twitter:image" content="${siteUrl}/og-image.png" />
    <meta name="twitter:image:alt" content="Armel Tenkiang — The Research Observatory" />

    <link rel="preload" href="/fonts/hanken-grotesk-latin.woff2" as="font" type="font/woff2" crossorigin />
    <link rel="stylesheet" href="/style.css?v=44" />
    <script type="application/ld+json">${structuredData}</script>
  </head>
  <body>
    <a class="skip-link" href="#main-content">${escapeHtml(skipText)}</a>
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

      <div class="obs-shell">
        ${renderReadingLensBar(lang, escapeHtml)}

        <div class="obs-welcome-box">
          <span class="obs-thesis-kicker">${escapeHtml(obsDual.welcomeKicker)}</span>
          <p class="obs-welcome-headline">${escapeHtml(obsDual.welcomeHeadline)}</p>
          <p class="obs-welcome-plain" data-register="plain-only">${escapeHtml(obsDual.welcomePlain)}</p>
          <p class="obs-welcome-tech" data-register="technical">${escapeHtml(obsDual.welcomeTech)}</p>
        </div>

        <dl class="obs-scorecard">
          <div class="obs-stat">
            <dt>${escapeHtml(page.labels.statTopics)}</dt>
            <dd>${topicPayloads.length}</dd>
            <small>${escapeHtml(page.labels.statTopicsSub)}</small>
          </div>
          <div class="obs-stat">
            <dt>${escapeHtml(page.labels.statObs)}</dt>
            <dd>${totalObservations}</dd>
            <small>${escapeHtml(page.labels.statObsSub)}</small>
          </div>
          <div class="obs-stat">
            <dt>${escapeHtml(page.labels.statPreds)}</dt>
            <dd>${totalPredictions}</dd>
            <small>${escapeHtml(page.labels.statPredsSub)}</small>
          </div>
          <div class="obs-stat">
            <dt>${escapeHtml(page.labels.statScore)}</dt>
            <dd>${escapeHtml(manifest.janitorScore ?? 100)}/100</dd>
            <small>${escapeHtml(page.labels.statScoreSub)}</small>
          </div>
        </dl>

${dispatchesHtml}

        <div class="obs-legend" aria-label="${escapeHtml(page.labels.legendTitle)}">
          <span class="obs-legend-label">${escapeHtml(page.labels.legendTitle)}</span>
          <div class="obs-legend-grid">
            <div class="obs-legend-item"><span class="obs-badge obs-badge--fact">${escapeHtml(page.labels.claims.verified_fact)}</span><small>${escapeHtml(obsDual.tierExplain.verified_fact)}</small></div>
            <div class="obs-legend-item"><span class="obs-badge obs-badge--estimate">${escapeHtml(page.labels.claims.independent_estimate)}</span><small>${escapeHtml(obsDual.tierExplain.independent_estimate)}</small></div>
            <div class="obs-legend-item"><span class="obs-badge obs-badge--company">${escapeHtml(page.labels.claims.company_reported)}</span><small>${escapeHtml(obsDual.tierExplain.company_reported)}</small></div>
            <div class="obs-legend-item"><span class="obs-badge obs-badge--analysis">${escapeHtml(page.labels.claims.analysis)}</span><small>${escapeHtml(obsDual.tierExplain.analysis)}</small></div>
          </div>
        </div>

        <nav class="obs-tabs" aria-label="${escapeHtml(page.labels.tabsNav)}">
${tabsHtml}
        </nav>

${dossiersHtml}

${upcomingHtml}

        <section class="obs-methodology" id="methodology">
          <h2>${escapeHtml(page.labels.methodology)}</h2>
          <p>${escapeHtml(page.labels.methodologyCopy)}</p>
          <p>${escapeHtml(page.labels.engineCopy)}</p>
        </section>
      </div>
    </main>

    <footer class="site-footer">
      <p>${escapeHtml(page.footer)}</p>
      <p>© 2026 Armel Tenkiang. ${escapeHtml(rightsText)}</p>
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
