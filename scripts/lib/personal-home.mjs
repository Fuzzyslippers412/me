import fs from "node:fs/promises";
import { editorial, publicProjectSite, readData } from "./editorial-content.mjs";
import { atlasEditions } from "./field-research.mjs";
import { illustratedCopy } from "./illustrated-copy.mjs";
import { studyArt } from "./study-art.mjs";
import { aboutOpening } from "./field-writing.mjs";
import { dualRegisterCopy, renderReadingLensBar } from "./dual-register-copy.mjs";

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

const projectDiscipline = {
  kinfolio: { id: "ir-knowledge", index: 0 },
  "door-notes": { id: "ir-knowledge", index: 0 },
  "theo-farm": { id: "ir-knowledge", index: 0 },
  respometer: { id: "ir-knowledge", index: 0 },
  "soundcheck-ai": { id: "ir-knowledge", index: 0 },
  chattypatty: { id: "distributed-ml", index: 1 },
  galidima: { id: "distributed-ml", index: 1 },
  home: { id: "distributed-ml", index: 1 },
  "au-jour-le-jour": { id: "distributed-ml", index: 1 },
  ghostprotocol: { id: "security-crypto", index: 2 },
  mycasapro: { id: "security-crypto", index: 2 },
  "aradu-zero": { id: "graphics-hci", index: 3 },
  mudeca: { id: "graphics-hci", index: 3 },
  "liga-do-povo": { id: "graphics-hci", index: 3 }
};

const disciplineIds = ["ir-knowledge", "distributed-ml", "security-crypto", "graphics-hci"];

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

const broadsheetCopy = {
  en: {
    folioI: "FOLIO I · COMPUTING & VERIFIABLE EVIDENCE",
    jumpSystems: "I. Printmaker’s contact sheet",
    jumpSystemsCount: "14 systems ↓",
    jumpObs: "II. The Research Observatory",
    jumpObsMeta: (topics, obs) => `${topics} dossiers · ${obs} SHA-256 records →`,
    jumpAtlas: "III. Cross-project research matrix",
    jumpAtlasMeta: "5 questions →",
    benchKicker: "PROOF PRESS · LEAD VS. PRIMARY RECORD",
    benchCaption: "3 interactive proofs",
    leadTag: "01 · UNVERIFIED LEAD",
    proofTag: "02 · PRIMARY PROOF & BOUNDARY",
    leverOn: "Redline proof: Active",
    leverOff: "Redline proof: Isolation view",
    leverAria: "Toggle primary-source redline verification",
    sheetMeta: "14 plates · 4 computing disciplines",
    filterLabel: "Filter contact sheet by computing discipline",
    allSystems: "All plates",
    cabinetHeading: "Engraved Systems & Research Cabinet",
    cabinetMeta: "FIG. 06 – FIG. 14 · Linocut & screenprint studies",
    folioIII: "FOLIO III · THE RESEARCH OBSERVATORY (SINCE 2022)",
    labFeedHeading: "DATED LAB DISPATCHES & COMMENTARY",
    labLangNote: "",
    labStats: ["Investigations", "Verified sources", "Forecasts", "Source check"],
    kinds: {
      commentary: "COMMENTARY",
      research_update: "LAB UPDATE",
      finding_note: "FINDING NOTE",
      forecast_note: "FORECAST"
    },
    listeningFolio: "FOLIO IV · STUDIO PRESSINGS",
    specimens: [
      {
        id: "kinfolio",
        num: "SPECIMEN 01",
        title: "Kinfolio",
        leadClaim: "“M. Vale, 14 Mill Lane” (1912 Directory) → Assumed match for Mara Vale.",
        leadDetail: "An automated archive search proposes adding the directory line straight into Mara Vale’s family tree.",
        proofClaim: "Held for family review — 1910 Bellwick Census lists Martin Vale and Mara Vale as two different people.",
        proofDetail: "Every AI suggestion stays pinned to the original page scan until a family member reviews and confirms it.",
        linkLabel: "Inspect the Bellwick register",
        href: (config) => `${config.projects}kinfolio/#source`
      },
      {
        id: "aradu-zero",
        num: "SPECIMEN 02",
        title: "ARADU ZERO",
        leadClaim: "Holding a button for a fifth of a second → Assumed to trigger the same quick jab every time.",
        leadDetail: "Looking only at the stopwatch makes two identical button presses seem like they should always do the same move.",
        proofClaim: "Frame-by-frame receipt — Whether a press lands just before or after a frame check flips jab into aim.",
        proofDetail: "Our game engines record the exact frame a button was read so fights stay fair and consistent across PC and Roblox.",
        linkLabel: "Inspect the paired frame study",
        href: (config) => `${config.projects}aradu-zero/`
      },
      {
        id: "galidima",
        num: "SPECIMEN 03",
        title: "Galidima",
        leadClaim: "A typical AI chatbot summarizes household bills and local rules in one confident paragraph.",
        leadDetail: "Chatbots blend your notes and rough mental math together, sounding sure of themselves even when the total is wrong.",
        proofClaim: "Exact calculator boundary — Real databases and calculators run the numbers outside the AI.",
        proofDetail: "The AI is never allowed to guess arithmetic or overwrite your records; it only explains verified figures and cites the rule.",
        linkLabel: "Inspect the Galidima boundary",
        href: (config) => `${config.research}galidima/`
      }
    ]
  },
  it: {
    folioI: "FOGLIO I · INFORMATICA E PROVE VERIFICABILI",
    jumpSystems: "I. Tavola completa dei sistemi",
    jumpSystemsCount: "14 opere ↓",
    jumpObs: "II. Osservatorio di Ricerca",
    jumpObsMeta: (topics, obs) => `${topics} dossier · ${obs} fonti SHA-256 →`,
    jumpAtlas: "III. Matrice della ricerca",
    jumpAtlasMeta: "5 questioni →",
    benchKicker: "TORCHIO DI PROVA · PISTA CONTRO FONTE PRIMARIA",
    benchCaption: "3 prove interattive",
    leadTag: "01 · PISTA NON VERIFICATA",
    proofTag: "02 · PROVA PRIMARIA E VINCOLO",
    leverOn: "Verifica a matita rossa: Attiva",
    leverOff: "Verifica a matita rossa: Solo pista",
    leverAria: "Attiva o isola la verifica sulla fonte primaria",
    sheetMeta: "14 tavole · 4 aree dell’informatica",
    filterLabel: "Filtra la tavola per area informatica",
    allSystems: "Tutte le tavole",
    cabinetHeading: "Gabinetto delle incisioni e dei sistemi",
    cabinetMeta: "FIG. 06 – FIG. 14 · Studi xilografici e architetture",
    folioIII: "FOGLIO III · OSSERVATORIO DI RICERCA (DAL 2022)",
    labFeedHeading: "NOTE DATATE E COMMENTI DAL LABORATORIO",
    labLangNote: "Dispacci originali in inglese (EN)",
    labStats: ["Indagini", "Fonti verificate", "Previsioni", "Controllo fonti"],
    kinds: {
      commentary: "COMMENTO",
      research_update: "AGGIORNAMENTO",
      finding_note: "NOTA DATI",
      forecast_note: "PREVISIONE"
    },
    listeningFolio: "FOGLIO IV · INCISIONI D’ASCOLTO",
    specimens: [
      {
        id: "kinfolio",
        num: "PROVA 01",
        title: "Kinfolio",
        leadClaim: "«M. Vale, 14 Mill Lane» (Annuario 1912) → Corrispondenza presunta con Mara Vale.",
        leadDetail: "Una ricerca automatica propone di unire subito la riga dell’annuario all’albero genealogico di Mara Vale.",
        proofClaim: "In attesa della famiglia — Il censimento di Bellwick del 1910 distingue Martin Vale e Mara Vale.",
        proofDetail: "Ogni pista resta legata alla pagina originale scansionata; solo la conferma di un familiare la trasforma in storia.",
        linkLabel: "Esamina il registro di Bellwick",
        href: (config) => `${config.projects}kinfolio/#source`
      },
      {
        id: "aradu-zero",
        num: "PROVA 02",
        title: "ARADU ZERO",
        leadClaim: "Premere un tasto per un quinto di secondo → Si pensa produca sempre lo stesso colpo rapido.",
        leadDetail: "Guardando solo il cronometro sembra che due pressioni identiche debbano dare sempre la stessa mossa.",
        proofClaim: "Ricevuta fotogramma per fotogramma — L’istante in cui il gioco legge il controller distingue colpo e mira.",
        proofDetail: "Il motore registra il fotogramma esatto in cui il comando viene letto, mantenendo i duelli equi su PC e Roblox.",
        linkLabel: "Leggi lo studio sui frame",
        href: (config) => `${config.projects}aradu-zero/`
      },
      {
        id: "galidima",
        num: "PROVA 03",
        title: "Galidima",
        leadClaim: "Un comune chatbot riassume bollette di casa e regole locali in un’unica risposta sicura di sé.",
        leadDetail: "I chatbot mescolano appunti e calcoli a mente, sembrando convincenti anche quando il totale è sbagliato.",
        proofClaim: "Calcolatrice separata dall’IA — Database e strumenti esatti eseguono i conti fuori dal modello.",
        proofDetail: "L’IA non può inventare cifre né riscrivere i tuoi dati: spiega solo risultati verificati citando la regola.",
        linkLabel: "Esamina il confine di Galidima",
        href: (config) => `${config.research}galidima/`
      }
    ]
  },
  fr: {
    folioI: "FOLIO I · INFORMATIQUE ET PREUVES VÉRIFIABLES",
    jumpSystems: "I. Planche-contact des systèmes",
    jumpSystemsCount: "14 systèmes ↓",
    jumpObs: "II. Observatoire de Recherche",
    jumpObsMeta: (topics, obs) => `${topics} dossiers · ${obs} sources SHA-256 →`,
    jumpAtlas: "III. Matrice de recherche",
    jumpAtlasMeta: "5 axes →",
    benchKicker: "PRESSE D’ÉPREUVE · PISTE CONTRE SOURCE PRIMAIRE",
    benchCaption: "3 épreuves interactives",
    leadTag: "01 · PISTE NON VÉRIFIÉE",
    proofTag: "02 · PREUVE PRIMAIRE ET FRONTIÈRE",
    leverOn: "Annotation au crayon rouge : Active",
    leverOff: "Annotation au crayon rouge : Piste isolée",
    leverAria: "Afficher ou isoler la vérification sur source primaire",
    sheetMeta: "14 planches · 4 domaines informatiques",
    filterLabel: "Filtrer la planche-contact par domaine informatique",
    allSystems: "Toutes les planches",
    cabinetHeading: "Cabinet des gravures et systèmes",
    cabinetMeta: "FIG. 06 – FIG. 14 · Gravures sur bois et architectures",
    folioIII: "FOLIO III · OBSERVATOIRE DE RECHERCHE (DEPUIS 2022)",
    labFeedHeading: "NOTES DATÉES ET COMMENTAIRES DU LABORATOIRE",
    labLangNote: "Dépêches primaires en anglais (EN)",
    labStats: ["Enquêtes", "Sources vérifiées", "Prédictions", "Intégrité"],
    kinds: {
      commentary: "COMMENTAIRE",
      research_update: "RECHERCHE",
      finding_note: "OBSERVATION",
      forecast_note: "PRÉDICTION"
    },
    listeningFolio: "FOLIO IV · PRESSAGES D’ATELIER",
    specimens: [
      {
        id: "kinfolio",
        num: "ÉPREUVE 01",
        title: "Kinfolio",
        leadClaim: "« M. Vale, 14 Mill Lane » (Annuaire 1912) → Correspondance supposée avec Mara Vale.",
        leadDetail: "Une recherche automatique propose d’ajouter directement cette ligne à l’arbre familial de Mara Vale.",
        proofClaim: "Gardé pour examen familial — Le recensement de Bellwick (1910) distingue Martin Vale et Mara Vale.",
        proofDetail: "Chaque piste reste attachée à la page d’archive numérisée ; seule la famille valide un lien généalogique.",
        linkLabel: "Examiner le registre de Bellwick",
        href: (config) => `${config.projects}kinfolio/#source`
      },
      {
        id: "aradu-zero",
        num: "ÉPREUVE 02",
        title: "ARADU ZERO",
        leadClaim: "Tenir un bouton un cinquième de seconde → Supposé donner toujours le même coup rapide.",
        leadDetail: "Vu au seul chronomètre, deux pressions de même durée semblent devoir déclencher le même geste.",
        proofClaim: "Reçu image par image — L’instant exact où le jeu lit la manette fait basculer du coup rapide à la visée.",
        proofDetail: "Nos moteurs notent l’image précise où le bouton est lu afin que les combats restent équitables sur PC et Roblox.",
        linkLabel: "Lire l’étude sur les trames",
        href: (config) => `${config.projects}aradu-zero/`
      },
      {
        id: "galidima",
        num: "ÉPREUVE 03",
        title: "Galidima",
        leadClaim: "Un chatbot classique résume factures du foyer et règles locales d’un ton très assuré.",
        leadDetail: "Les chatbots mélangent vos notes et du calcul approximatif, paraissant sûrs d’eux même quand le total est faux.",
        proofClaim: "Calculatrice hors de l’IA — La base de données et un outil exact font les comptes séparément.",
        proofDetail: "L’IA n’a jamais le droit d’improviser un calcul ni de modifier vos dossiers ; elle explique des chiffres vérifiés.",
        linkLabel: "Examiner la frontière Galidima",
        href: (config) => `${config.research}galidima/`
      }
    ]
  },
  pt: {
    folioI: "FÓLIO I · COMPUTAÇÃO E EVIDÊNCIA VERIFICÁVEL",
    jumpSystems: "I. Folha de contacto dos sistemas",
    jumpSystemsCount: "14 sistemas ↓",
    jumpObs: "II. Observatório de Investigação",
    jumpObsMeta: (topics, obs) => `${topics} dossiês · ${obs} fontes SHA-256 →`,
    jumpAtlas: "III. Matriz de investigação",
    jumpAtlasMeta: "5 questões →",
    benchKicker: "PRENSA DE PROVA · PISTA CONTRA REGISTO PRIMÁRIO",
    benchCaption: "3 provas interativas",
    leadTag: "01 · PISTA NÃO VERIFICADA",
    proofTag: "02 · PROVA PRIMÁRIA E FRONTEIRA",
    leverOn: "Prova a lápis vermelho: Ativa",
    leverOff: "Prova a lápis vermelho: Pista isolada",
    leverAria: "Alternar verificação de fonte primária a lápis vermelho",
    sheetMeta: "14 gravuras · 4 domínios da computação",
    filterLabel: "Filtrar folha de contacto por domínio da computação",
    allSystems: "Todas as gravuras",
    cabinetHeading: "Gabinete de xilogravuras e sistemas",
    cabinetMeta: "FIG. 06 – FIG. 14 · Estudos gravados e arquiteturas",
    folioIII: "FÓLIO III · OBSERVATÓRIO DE INVESTIGAÇÃO (DESDE 2022)",
    labFeedHeading: "NOTAS DATADAS E COMENTÁRIOS DO LABORATÓRIO",
    labLangNote: "Despachos originais em inglês (EN)",
    labStats: ["Investigações", "Fontes verificadas", "Previsões", "Verificação"],
    kinds: {
      commentary: "COMENTÁRIO",
      research_update: "INVESTIGAÇÃO",
      finding_note: "RESULTADO",
      forecast_note: "PREVISÃO"
    },
    listeningFolio: "FÓLIO IV · PRENSAGENS DE ESTÚDIO",
    specimens: [
      {
        id: "kinfolio",
        num: "PROVA 01",
        title: "Kinfolio",
        leadClaim: "«M. Vale, 14 Mill Lane» (Anuário 1912) → Correspondência presumida para Mara Vale.",
        leadDetail: "Uma pesquisa automática propõe juntar logo a linha do anuário à árvore genealógica de Mara Vale.",
        proofClaim: "Guardado para revisão — O censo de Bellwick (1910) lista Martin Vale e Mara Vale como duas pessoas distintas.",
        proofDetail: "Cada sugestão permanece ligada à página original digitalizada até que um familiar a confirme.",
        linkLabel: "Inspecionar o registo de Bellwick",
        href: (config) => `${config.projects}kinfolio/#source`
      },
      {
        id: "aradu-zero",
        num: "PROVA 02",
        title: "ARADU ZERO",
        leadClaim: "Premir um botão por um quinto de segundo → Assumido como o mesmo golpe rápido sempre.",
        leadDetail: "Olhando apenas para o cronómetro parece que dois toques iguais deviam fazer sempre o mesmo movimento.",
        proofClaim: "Recibo fotograma a fotograma — O instante em que o jogo lê o comando separa o golpe rápido da pontaria.",
        proofDetail: "Os nossos motores registam o fotograma exato em que o botão foi lido para manter os combates justos no PC e Roblox.",
        linkLabel: "Ler o estudo de fotogramas",
        href: (config) => `${config.projects}aradu-zero/`
      },
      {
        id: "galidima",
        num: "PROVA 03",
        title: "Galidima",
        leadClaim: "Um chatbot comum resume contas da casa e regras locais num parágrafo cheio de certezas.",
        leadDetail: "Os chatbots misturam notas e contas aproximadas, parecendo confiantes mesmo quando o total está errado.",
        proofClaim: "Calculadora fora da IA — A base de dados e uma ferramenta exata fazem as contas em separado.",
        proofDetail: "A IA nunca pode adivinhar números nem alterar os seus registos; apenas explica valores verificados e cita a regra.",
        linkLabel: "Inspecionar a fronteira Galidima",
        href: (config) => `${config.research}galidima/`
      }
    ]
  }
};

const updatesLabels = {
  it: "Aggiornamenti di programmazione",
  en: "Programming updates",
  fr: "Notes de programmation",
  pt: "Atualizações de programação"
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
  it: "Entra nell’Osservatorio di Ricerca",
  en: "Enter The Research Observatory",
  fr: "Entrer dans l’Observatoire de Recherche",
  pt: "Entrar no Observatório de Investigação"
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

function renderRedlineSvg() {
  return `<svg class="proof-redline-mark" viewBox="0 0 68 18" fill="none" aria-hidden="true" focusable="false"><path d="M2 14C16 4 46 3 65 9M10 16C28 11 49 11 62 14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M56 4l7 5-6 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}

function renderProofBench(lang, config) {
  const bCopy = broadsheetCopy[lang] || broadsheetCopy.en;
  const dCopy = dualRegisterCopy[lang] || dualRegisterCopy.en;
  const tabsHtml = bCopy.specimens.map((sp, index) => {
    const pRole = dCopy.projects[sp.id]?.humanRole || "";
    return `
                <button type="button" class="proof-tab" id="proof-tab-${sp.id}" data-proof-target="${sp.id}" aria-selected="${index === 0 ? "true" : "false"}">
                  <small>${escape(sp.num)}</small>
                  <strong>${escape(sp.title)}</strong>
                  ${pRole ? `<span class="proof-tab-role">${escape(pRole)}</span>` : ""}
                </button>`;
  }).join("");

  const panelsHtml = bCopy.specimens.map((sp, index) => {
    const humanQ = dCopy.proofQuestions[sp.id] || "";
    const techSpec = dCopy.proofSpecs[sp.id] || "";
    return `
                <div class="proof-specimen" id="proof-panel-${sp.id}" data-proof-panel="${sp.id}"${index === 0 ? "" : " hidden"}>
                  ${humanQ ? `<p class="proof-human-question" data-register="plain-only">${escape(humanQ)}</p>` : ""}
                  <div class="proof-stage-grid">
                    <div class="proof-slip proof-slip--lead">
                      <div class="proof-slip-head"><span class="proof-slip-tag">${escape(bCopy.leadTag)}</span></div>
                      <p class="proof-slip-claim">${escape(sp.leadClaim)}</p>
                      <p class="proof-slip-detail">${escape(sp.leadDetail)}</p>
                    </div>
                    <div class="proof-slip proof-slip--verified">
                      <div class="proof-slip-head"><span class="proof-slip-tag">${escape(bCopy.proofTag)}</span>${renderRedlineSvg()}</div>
                      <p class="proof-slip-claim">${escape(sp.proofClaim)}</p>
                      <p class="proof-slip-detail">${escape(sp.proofDetail)}</p>
                    </div>
                  </div>
                  ${techSpec ? `<p class="proof-tech-spec" data-register="technical"><strong>${escape(dCopy.underTheHood)}:</strong> ${escape(techSpec)}</p>` : ""}
                  <div class="proof-controls">
                    <button type="button" class="proof-lever" data-proof-toggle aria-pressed="true" aria-label="${escape(bCopy.leverAria)}" data-label-on="${escape(bCopy.leverOn)}" data-label-off="${escape(bCopy.leverOff)}">${escape(bCopy.leverOn)}</button>
                    <a class="proof-open-link" href="${escape(sp.href(config))}">${escape(sp.linkLabel)} <span aria-hidden="true">→</span></a>
                  </div>
                </div>`;
  }).join("");

  return `<div class="proof-bench" data-proof-bench data-proof-mode="verified" role="region" aria-label="${escape(bCopy.benchKicker)}">
              <div class="proof-bench-head">
                <span class="proof-bench-kicker">${escape(bCopy.benchKicker)}</span>
                <span class="proof-bench-caption">${escape(bCopy.benchCaption)}</span>
              </div>
              <p class="proof-bench-intro" data-register="plain-only">${escape(dCopy.proofBenchIntro)}</p>
              <div class="proof-tabs" role="tablist" aria-label="${escape(bCopy.benchCaption)}">${tabsHtml}
              </div>
              <div class="proof-specimens">${panelsHtml}
              </div>
            </div>`;
}

function renderFeaturedExhibit(item, index, lang, config) {
  const { slug, name } = item;
  const figNum = `FIG. 0${index + 1}`;
  const disc = projectDiscipline[slug] || { id: "ir-knowledge", index: 0 };
  const category = computingCategories[lang]?.[slug] || computingCategories.en[slug] || "";
  const dCopy = dualRegisterCopy[lang] || dualRegisterCopy.en;
  const pDual = dCopy.projects[slug] || { humanRole: "", plain: "", tech: "" };
  const topicId = projectResearchTopic[slug] || "changing-evidence";
  const topicName = atlasEditions[lang].topics[topicId][0];
  const researchHref = `${config.research}#${topicId}`;
  const { copy, status, url, media, action } = exhibitInfo(item, lang, config);
  const resources = renderProjectLinks(item, lang, { className: "four-resource" });
  const aside = item.feature ? renderFeatureAside(item, lang) : "";
  const leadClass = index === 0 ? " exhibit-plate--lead" : "";

  return `<article id="${slug}" class="exhibit-plate${leadClass}" data-project="${slug}" data-discipline="${disc.id}" data-state="${escape(item.status.toLowerCase())}" aria-labelledby="story-${slug}">
          <div class="exhibit-plate-copy">
            <div class="plate-folio-line"><a class="plate-folio-num" href="#${slug}">${figNum}</a><span class="plate-human-badge">${escape(copy.topic)}</span><span class="plate-status">${escape(status)}</span></div>
            <h3 id="story-${slug}"><a href="${url}">${escape(name)}</a></h3>
            <p class="plate-human-title">${escape(copy.title)}</p>
            <p class="plate-example">${escape(copy.detail)}</p>
            <div class="plate-tech-box" data-register="technical">
              <p class="plate-discipline"><strong>${escape(dCopy.underTheHood)}:</strong> ${escape(category)} · ${escape(pDual.tech)}</p>
              <p class="plate-research-line"><span>${escape(researchAreaLabels[lang])}:</span> <a href="${researchHref}">${escape(topicName)} <span aria-hidden="true">→</span></a></p>
            </div>
            <div class="four-links"><a class="four-action" href="${escape(action)}">${escape(copy.action)}</a><a class="four-study" href="${url}">${editionCopy[lang].study} <span aria-hidden="true">→</span></a></div>
            <details class="four-resources"><summary>${editionCopy[lang].links}</summary>
              <p>${escape(item.summary[lang])}</p>
              <div class="four-links">${resources}</div>${aside}
            </details>
          </div>
          ${renderProjectMedia(item, lang, "exhibit", media)}
        </article>`;
}

function renderCabinetPlate(item, figNumber, lang, config) {
  const text = homeCopy(lang);
  const { slug, name } = item;
  const isGalidima = slug === "galidima";
  const figLabel = `FIG. ${String(figNumber).padStart(2, "0")}`;
  const disc = projectDiscipline[slug] || { id: "distributed-ml", index: 1 };
  const category = computingCategories[lang]?.[slug] || computingCategories.en[slug] || "";
  const dCopy = dualRegisterCopy[lang] || dualRegisterCopy.en;
  const pDual = dCopy.projects[slug] || { humanRole: "", plain: "", tech: "" };
  const topicId = projectResearchTopic[slug] || "changing-evidence";
  const topicName = atlasEditions[lang].topics[topicId][0];
  const researchHref = `${config.research}#${topicId}`;
  const url = isGalidima ? `${config.research}galidima/` : `${config.projects}${slug}/`;
  const status = isGalidima ? text.galidimaLabel : (text.statuses[item.status] || item.status);
  const fallbackSummary = isGalidima ? (text.engineeringDetails?.galidima || text.galidimaDescription) : item.summary[lang];
  const plainSummary = isGalidima ? `${fallbackSummary} ${pDual.plain || ""}`.trim() : (pDual.plain || fallbackSummary);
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

  return `<article id="${slug}" class="cabinet-plate"${isGalidima ? ' data-note="galidima"' : ` data-project="${slug}"`} data-discipline="${disc.id}" aria-labelledby="story-${slug}">
          <div class="plate-folio-line"><a class="plate-folio-num" href="#${slug}">${figLabel}</a><span class="plate-status">${escape(status)}</span></div>
          <figure class="project-media project-media--print"><a href="${url}" aria-label="${escape(name)}">${studyArt(slug, lang)}</a></figure>
          <h3 id="story-${slug}"><a href="${url}">${escape(name)}</a></h3>
          ${pDual.humanRole ? `<p class="plate-human-role">${escape(pDual.humanRole)}</p>` : ""}
          <p class="cabinet-summary">${escape(plainSummary)}</p>
          <div class="plate-tech-box" data-register="technical">
            <p class="plate-discipline"><strong>${escape(dCopy.underTheHood)}:</strong> ${escape(category)}${pDual.tech ? ` · ${escape(pDual.tech)}` : ""}</p>
            <p class="plate-research-line"><span>${escape(researchAreaLabels[lang])}:</span> <a href="${researchHref}">${escape(topicName)} <span aria-hidden="true">→</span></a></p>
          </div>
          <div class="four-links">${primaryAction}${secondaryAction}${repoAction}</div>
        </article>`;
}

export function renderPersonalHome(html, { lang, config, projectData }) {
  const text = homeCopy(lang);
  const edition = exhibitEditions[lang];
  const bCopy = broadsheetCopy[lang] || broadsheetCopy.en;
  const iCopy = illustratedCopy[lang] || illustratedCopy.en;
  const bySlug = new Map(projectData.projects.map((p) => [p.slug, p]));

  if (selectedProjects.some((s) => !bySlug.get(s)?.summary?.[lang])) {
    throw new Error(`Missing selected-project content for ${lang}`);
  }

  const featuredOrder = ["kinfolio", "door-notes", "aradu-zero", "mudeca", "theo-farm"];
  const cabinetOrder = [
    "home", "galidima", "au-jour-le-jour",
    "respometer", "soundcheck-ai", "chattypatty",
    "ghostprotocol", "mycasapro", "liga-do-povo",
    ...editorial.projectOrder.filter((s) => !featuredOrder.includes(s) && ![
      "home", "galidima", "au-jour-le-jour",
      "respometer", "soundcheck-ai", "chattypatty",
      "ghostprotocol", "mycasapro", "liga-do-povo"
    ].includes(s))
  ];

  const featuredItems = featuredOrder.map((slug) => bySlug.get(slug)).filter(Boolean);
  const cabinetItems = cabinetOrder
    .map((slug) => (slug === "galidima" ? { slug: "galidima", name: "Galidima" } : bySlug.get(slug)))
    .filter(Boolean);
  const allItems = [...featuredItems, ...cabinetItems];

  const disciplineCounts = Object.fromEntries(
    disciplineIds.map((id) => [id, allItems.filter((it) => projectDiscipline[it.slug]?.id === id).length])
  );

  const dCopy = dualRegisterCopy[lang] || dualRegisterCopy.en;

  const filterButtonsHtml = [
    `<button type="button" class="discipline-btn" data-filter-discipline="all" aria-pressed="true"><span class="disc-btn-copy"><strong>${escape(bCopy.allSystems)}</strong></span><small>${allItems.length}</small></button>`,
    ...disciplineIds.map((id, idx) =>
      `<button type="button" class="discipline-btn" data-filter-discipline="${id}" aria-pressed="false"><span class="disc-btn-copy"><strong>${escape(dCopy.disciplinesPlain[id])}</strong><em data-register="technical">${escape(iCopy.groups[idx])}</em></span><small>${disciplineCounts[id]}</small></button>`
    )
  ].join("\n          ");

  const activeTopics = (observatoryManifest.topics || []).filter((t) => (t.observationCount || 0) > 0);
  const totalObsCount = activeTopics.reduce((sum, t) => sum + (t.observationCount || 0), 0);
  const totalPredCount = activeTopics.reduce((sum, t) => sum + (t.predictionCount || 0), 0);
  const janitorScore = observatoryManifest.janitorScore ?? 100;
  const enAttr = lang === "en" ? "" : ' lang="en"';

  const homeDispatchesHtml = observatoryDispatches.slice(0, 3).map((d, idx) => {
    const kindLabel = bCopy.kinds[d.kind] || bCopy.kinds.commentary;
    const plainTakeaway = dCopy.observatory.dispatchPlain[d.id] || "";
    const dispTitle = dCopy.observatory.dispatchTitles?.[d.id] || d.title;
    const titleLangAttr = dCopy.observatory.dispatchTitles?.[d.id] ? "" : enAttr;
    const excerpt = String(d.body || "").length > 185 ? `${String(d.body).slice(0, 182).trimEnd()}…` : String(d.body || "");
    return `<article class="home-dispatch-entry">
                  <div class="home-dispatch-meta">
                    <span>0${idx + 1}</span>
                    <time datetime="${escape(d.publishedDate)}">${escape(d.publishedDate)}</time>
                    <span class="home-dispatch-kind">${escape(kindLabel)}</span>
                  </div>
                  <h3${titleLangAttr}><a href="${config.research}observatory/#dispatch-${escape(d.slug)}">${escape(dispTitle)}</a></h3>
                  ${plainTakeaway ? `<p class="home-dispatch-plain" data-register="plain-only">${escape(plainTakeaway)}</p>` : ""}
                  <p class="home-dispatch-body" data-register="technical"${enAttr}>${escape(excerpt)}</p>
                </article>`;
  }).join("\n                ");

  const pillarsHtml = dCopy.whatIDo.pillars.map((pillar) => `<div class="what-i-do-card">
              <div class="what-i-do-head"><span>${escape(pillar.num)}</span><strong>${escape(pillar.humanTitle)}</strong></div>
              <p class="what-i-do-plain">${escape(pillar.plain)}</p>
              <p class="what-i-do-tech" data-register="technical">${escape(pillar.tech)}</p>
            </div>`).join("\n            ");

  const main = `<main id="main-content">
      <section class="introduction" id="intro">
        ${renderReadingLensBar(lang, escape)}
        <div class="broadsheet-front">
          <div class="broadsheet-masthead">
            <p class="folio-stamp">${escape(bCopy.folioI)}</p>
            <h1>Armel <em>Tenkiang</em></h1>
            <p class="broadsheet-role">${escape(text.role)}</p>
            <p class="broadsheet-lede">${escape(text.intro)}</p>
            <p class="broadsheet-human-deck">${escape(edition.deck)}</p>
            <p class="broadsheet-sublede" data-register="technical">${escape(text.welcome)}</p>
            <nav class="broadsheet-index-links" aria-label="${escape(edition.choose)}">
              <a class="broadsheet-jump" href="#projects"><span>${escape(dCopy.homeJumps.systemsTitle)}</span><small>${escape(dCopy.homeJumps.systemsPlain)}</small></a>
              <a class="broadsheet-jump" href="${config.research}observatory/#dispatches"><span>${escape(dCopy.homeJumps.obsTitle)}</span><small>${escape(dCopy.homeJumps.obsPlain(activeTopics.length))}</small></a>
              <a class="broadsheet-jump" href="${config.research}#atlas-matrix"><span>${escape(dCopy.homeJumps.atlasTitle)}</span><small>${escape(dCopy.homeJumps.atlasPlain)}</small></a>
            </nav>
          </div>
          ${renderProofBench(lang, config)}
        </div>
        <div class="what-i-do-ledger" data-register="plain-only" aria-label="${escape(dCopy.whatIDo.kicker)}">
          <div class="what-i-do-top">
            <span class="folio-stamp">${escape(dCopy.whatIDo.kicker)}</span>
            <p class="what-i-do-headline">${escape(dCopy.whatIDo.headline)}</p>
          </div>
          <div class="what-i-do-grid">
            ${pillarsHtml}
          </div>
        </div>
      </section>

      <section class="selected-work" id="projects" aria-labelledby="selected-work-title">
        <div class="contact-sheet-head">
          <h2 id="selected-work-title">${escape(edition.heading)}</h2>
          <p class="contact-sheet-sub">${escape(bCopy.sheetMeta)}</p>
        </div>
        <div class="discipline-bar" role="group" aria-label="${escape(bCopy.filterLabel)}">
          ${filterButtonsHtml}
        </div>
        <div class="exhibit-ledger">
          ${featuredItems.map((item, idx) => renderFeaturedExhibit(item, idx, lang, config)).join("\n          ")}
        </div>
        <div class="cabinet-head" data-cabinet-head>
          <h3>${escape(bCopy.cabinetHeading)}</h3>
          <p>${escape(bCopy.cabinetMeta)}</p>
        </div>
        <div class="woodcut-cabinet">
          ${cabinetItems.map((item, idx) => renderCabinetPlate(item, featuredItems.length + idx + 1, lang, config)).join("\n          ")}
        </div>
        <div class="contact-sheet-foot">
          <a class="broadsheet-all-link" href="${config.projects}">${escape(text.index)} <span aria-hidden="true">→</span></a>
        </div>
      </section>

      <section class="research-interlude" id="research" aria-labelledby="reflection-title">
        <div class="research-copy">
          <div class="observatory-broadsheet">
            <div class="obs-folio-lead">
              <p class="folio-stamp">${escape(bCopy.folioIII)}</p>
              <h2 id="reflection-title">${escape(edition.question)}</h2>
              <p>${escape(edition.prompt)}</p>
              <dl class="obs-colophon-line">
                <div><dt>${escape(bCopy.labStats[0])}</dt><dd>${activeTopics.length}</dd></div>
                <div><dt>${escape(bCopy.labStats[1])}</dt><dd>${totalObsCount}</dd></div>
                <div><dt>${escape(bCopy.labStats[2])}</dt><dd>${totalPredCount}</dd></div>
                <div><dt>${escape(bCopy.labStats[3])}</dt><dd>${janitorScore}/100</dd></div>
              </dl>
              <div class="obs-folio-actions">
                <a class="obs-enter-btn" href="${config.research}observatory/">${escape(observatoryLabels[lang])} <span aria-hidden="true">→</span></a>
                <a class="obs-secondary-link" href="${config.research}">${escape(edition.atlas)} <span aria-hidden="true">→</span></a>
                <a class="obs-secondary-link" href="${config.updates}">${escape(updatesLabels[lang])} <span aria-hidden="true">→</span></a>
              </div>
            </div>
            ${homeDispatchesHtml ? `<div class="obs-dispatch-ledger" aria-label="${escape(bCopy.labFeedHeading)}">
              <div class="obs-ledger-head">
                <span>${escape(bCopy.labFeedHeading)}</span>
                ${bCopy.labLangNote ? `<span class="obs-ledger-lang-note">${escape(bCopy.labLangNote)}</span>` : ""}
              </div>
              <div class="home-dispatch-list">
                ${homeDispatchesHtml}
              </div>
            </div>` : ""}
          </div>
        </div>
      </section>

      <section class="listening" id="listening" aria-labelledby="listening-title">
        <div class="listening-intro">
          <h2 id="listening-title">${text.listening}</h2>
          <span class="listening-folio-tag">${escape(bCopy.listeningFolio)}</span>
        </div>
        <nav class="listening-shelf" aria-label="${text.playlists}">
          <a class="listening-midi" data-side="SIDE A · 01" href="https://soundcloud.com/armel-tenkiang/sets/midi" target="_blank" rel="noopener"><span>MIDI</span><span class="playlist-note">${escape(listeningNotes[lang].midi)}</span><span class="playlist-platform">SoundCloud <span aria-hidden="true">↗</span></span></a>
          <a class="listening-day" data-side="SIDE B · 02" href="https://soundcloud.com/armel-tenkiang/sets/daytime" target="_blank" rel="noopener"><span>Daytime</span><span class="playlist-note">${escape(listeningNotes[lang].day)}</span><span class="playlist-platform">SoundCloud <span aria-hidden="true">↗</span></span></a>
          <a class="listening-night" data-side="SIDE C · 03" href="https://soundcloud.com/armel-tenkiang/sets/nightime" target="_blank" rel="noopener"><span>Nighttime</span><span class="playlist-note">${escape(listeningNotes[lang].night)}</span><span class="playlist-platform">SoundCloud <span aria-hidden="true">↗</span></span></a>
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

export function refineAbout(html, lang) {
  const text = homeCopy(lang);
  const opening = aboutOpening(lang, text.about.map(escape));
  const current = /<!-- field-about:start -->[\s\S]*?<!-- field-about:end -->/;
  const previous = /(?:<span class="eyebrow">[^<]*<\/span>\s*)?(?:<div class="edition-about-head">|<h1>)[\s\S]*?<section class="page-section(?: about-intro)?">[\s\S]*?<\/section>/;
  html = html.replace(current.test(html) ? current : previous, () => opening);
  return html.replace(/\s*<section class="page-section">\s*<h2>([^<]+)<\/h2>[\s\S]*?<\/section>/g, (section, heading) => text.redundant.includes(heading.trim()) ? "" : section);
}
