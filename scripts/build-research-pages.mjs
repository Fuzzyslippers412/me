import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import { writeFileAtomically } from "./lib/write-atomically.mjs";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const siteUrl = "https://armeltenkiang.com";

const escapeHtml = (value) => String(value ?? "")
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&#39;");

const locales = {
  it: {
    route: "/research/",
    home: "/",
    projects: "/projects/",
    updates: "/it/updates/",
    about: "/about/",
    title: "Ricerca — Armel Tenkiang",
    description: "Ricerca applicata di Armel Tenkiang su sistemi local-first, stato privato verificabile, contesto vincolato per LLM e registri append-only.",
    eyebrow: "Ricerca applicata",
    heading: "Ricerca",
    meta: ["Sistemi distribuiti", "Privacy", "Ragionamento automatico"],
    sections: [
      {
        heading: "Ambito",
        paragraphs: ["La mia ricerca riguarda sistemi che devono rimanere comprensibili quando lo stato è distribuito, la connettività è intermittente o le decisioni automatizzate sono difficili da ispezionare. È un lavoro applicato: ogni area è legata a software che sto costruendo."]
      },
      {
        heading: "Stato local-first e recupero",
        paragraphs: ["Studio come mantenere un'applicazione utile offline, integrare modifiche ritardate senza nascondere i conflitti e conservare una cronologia leggibile da chi la usa.", "Gli strumenti principali sono CRDT, registri append-only, identificatori deterministici e percorsi di recupero che non dipendono dalla disponibilità permanente di un servizio."],
        topic: "local-state"
      },
      {
        heading: "Stato privato e verifica selettiva",
        paragraphs: ["Le prove a conoscenza zero e il settlement privato servono quando un sistema deve dimostrare che una condizione è stata soddisfatta senza esporre l'intero stato sottostante.", "Il lavoro attuale considera collegamenti di pagamento, divulgazione selettiva e registri di audit verificabili senza trasformare la privacy in opacità."],
        topic: "private-state"
      },
      {
        heading: "Contesto vincolato per LLM",
        paragraphs: ["Il comportamento di un modello dipende da ciò che entra nel contesto, da ciò che viene escluso e da come la memoria viene compressa.", "Esploro vincoli, confini di retrieval, provenienza e memoria controllabile per flussi in cui una risposta non supportata costa più di un rifiuto esplicito."],
        topic: "bounded-context"
      },
      {
        heading: "Inferenza locale ed evidenza",
        paragraphs: ["Un modello locale è utile solo se il sistema circostante controlla contesto, memoria, fonti e modalità di guasto.", "In Galidima, la cronologia ha budget espliciti, gli strumenti deterministici gestiscono calcoli e dati finanziari e le risposte contestate non vengono riutilizzate come fatti."],
        topic: "local-inference"
      },
      {
        heading: "Evidenza che cambia",
        paragraphs: ["Le analisi pubbliche e i sistemi operativi devono incorporare nuove prove senza riscrivere la storia. Mi interessano registri sensibili alle revisioni, variazioni di confidenza e code di revisione che separano le prove proposte dalle affermazioni pubblicate."],
        topic: "changing-evidence"
      },
      {
        heading: "Metodo",
        paragraphs: ["Il metodo comune è definire prima gli invarianti, rendere visibile l'incertezza, conservare le fonti e verificare le modalità degradate oltre al percorso ideale."],
        links: [["/it/updates/", "Note di programmazione"], ["https://github.com/Fuzzyslippers412", "GitHub"]]
      }
    ],
    nav: ["Home", "Progetti", "Ricerca", "Aggiornamenti", "Profilo"],
    footer: "Armel Tenkiang — sistemi, ricerca e note di progetto."
  },
  en: {
    route: "/en/research/",
    home: "/en/",
    projects: "/en/projects/",
    updates: "/updates/",
    about: "/en/about/",
    title: "Research — Armel Tenkiang",
    description: "Applied research by Armel Tenkiang on local-first systems, verifiable private state, bounded LLM context, and append-only coordination.",
    eyebrow: "Applied research",
    heading: "Research",
    meta: ["Distributed systems", "Privacy", "Machine reasoning"],
    sections: [
      {
        heading: "Scope",
        paragraphs: ["My research concerns systems that must remain understandable when state is distributed, connectivity is unreliable, or automated decisions are difficult to inspect. The work is practical: each area is tied to software I am building."]
      },
      {
        heading: "Local-first state and recovery",
        paragraphs: ["I study how an application can remain useful offline, merge delayed changes without hiding conflicts, and preserve an operator-readable history.", "The main tools are CRDTs, append-only event records, deterministic identifiers, and recovery paths that do not depend on a service remaining available."],
        topic: "local-state"
      },
      {
        heading: "Private state and selective verification",
        paragraphs: ["Zero-knowledge proofs and private settlement are useful when a system needs to establish that a condition was met without exposing the complete underlying state.", "Current work considers payment linkage, selective disclosure, and audit records whose claims can be checked without turning privacy into opacity."],
        topic: "private-state"
      },
      {
        heading: "Bounded context for LLM systems",
        paragraphs: ["A model's behaviour depends on what enters context, what is excluded, and how memory is compressed.", "I am exploring constraint design, retrieval boundaries, provenance, and controllable memory for workflows where unsupported output is more costly than an explicit refusal."],
        topic: "bounded-context"
      },
      {
        heading: "Local inference and evidence",
        paragraphs: ["A local model is useful only when the surrounding system controls context, memory, sources, and failure modes.", "In Galidima, recent history has explicit budgets, deterministic tools handle calculations and financial data, and contested answers are not reused as facts."],
        topic: "local-inference"
      },
      {
        heading: "Verification under changing evidence",
        paragraphs: ["Public analyses and operational systems need to absorb new evidence without rewriting history. I am interested in revision-aware records, confidence changes, and review queues that separate proposed evidence from published claims."],
        topic: "changing-evidence"
      },
      {
        heading: "Method",
        paragraphs: ["The common method is to define invariants first, expose uncertainty, preserve source evidence, and test degraded modes rather than only the happy path."],
        links: [["/updates/", "Programming notes"], ["https://github.com/Fuzzyslippers412", "GitHub"]]
      }
    ],
    nav: ["Home", "Projects", "Research", "Updates", "About"],
    footer: "Armel Tenkiang — systems, research, and project notes."
  },
  fr: {
    route: "/fr/research/",
    home: "/fr/",
    projects: "/fr/projects/",
    updates: "/fr/updates/",
    about: "/fr/about/",
    title: "Recherche — Armel Tenkiang",
    description: "Recherche appliquée d’Armel Tenkiang sur les systèmes local-first, l’état privé vérifiable, le contexte LLM contraint et les journaux append-only.",
    eyebrow: "Recherche appliquée",
    heading: "Recherche",
    meta: ["Systèmes distribués", "Vie privée", "Raisonnement automatique"],
    sections: [
      {
        heading: "Périmètre",
        paragraphs: ["Ma recherche porte sur des systèmes qui doivent rester compréhensibles lorsque l’état est distribué, la connexion intermittente ou les décisions automatisées difficiles à inspecter. Elle reste appliquée : chaque axe est lié à un logiciel que je construis."]
      },
      {
        heading: "État local-first et reprise",
        paragraphs: ["J’étudie comment une application peut rester utile hors ligne, intégrer des modifications différées sans masquer les conflits et conserver un historique lisible par l’opérateur.", "Les principaux outils sont les CRDT, les journaux d’événements append-only, les identifiants déterministes et les procédures de reprise qui ne dépendent pas de la disponibilité permanente d’un service."],
        topic: "local-state"
      },
      {
        heading: "État privé et vérification sélective",
        paragraphs: ["Les preuves à divulgation nulle de connaissance et le règlement privé sont utiles lorsqu’un système doit établir qu’une condition est remplie sans exposer tout l’état sous-jacent.", "Le travail actuel concerne les liens de paiement, la divulgation sélective et des journaux d’audit vérifiables sans transformer la confidentialité en opacité."],
        topic: "private-state"
      },
      {
        heading: "Contexte contraint pour les LLM",
        paragraphs: ["Le comportement d’un modèle dépend de ce qui entre dans le contexte, de ce qui en est exclu et de la manière dont la mémoire est compressée.", "J’explore la conception de contraintes, les limites de récupération, la provenance et la mémoire contrôlable pour les flux où une sortie non étayée coûte plus qu’un refus explicite."],
        topic: "bounded-context"
      },
      {
        heading: "Inférence locale et preuves",
        paragraphs: ["Un modèle local n’est utile que si le système qui l’entoure contrôle le contexte, la mémoire, les sources et les modes de panne.", "Dans Galidima, l’historique possède des budgets explicites, les outils déterministes traitent les calculs et les données financières, et les réponses contestées ne sont pas réutilisées comme des faits."],
        topic: "local-inference"
      },
      {
        heading: "Vérification face aux preuves changeantes",
        paragraphs: ["Les analyses publiques et les systèmes opérationnels doivent intégrer de nouvelles preuves sans réécrire l’historique. Je m’intéresse aux enregistrements sensibles aux révisions, aux variations de confiance et aux files de revue qui séparent les preuves proposées des affirmations publiées."],
        topic: "changing-evidence"
      },
      {
        heading: "Méthode",
        paragraphs: ["La méthode commune consiste à définir d’abord les invariants, rendre l’incertitude visible, conserver les sources et tester les modes dégradés plutôt que le seul parcours idéal."],
        links: [["/fr/updates/", "Notes de programmation"], ["https://github.com/Fuzzyslippers412", "GitHub"]]
      }
    ],
    nav: ["Accueil", "Projets", "Recherche", "Notes", "Profil"],
    footer: "Armel Tenkiang — systèmes, recherche et notes de projet."
  },
  pt: {
    route: "/pt/research/",
    home: "/pt/",
    projects: "/pt/projects/",
    updates: "/pt/updates/",
    about: "/pt/about/",
    title: "Investigação — Armel Tenkiang",
    description: "Investigação aplicada de Armel Tenkiang sobre sistemas local-first, estado privado verificável, contexto LLM limitado e registos append-only.",
    eyebrow: "Investigação aplicada",
    heading: "Investigação",
    meta: ["Sistemas distribuídos", "Privacidade", "Raciocínio automático"],
    sections: [
      {
        heading: "Âmbito",
        paragraphs: ["A minha investigação trata de sistemas que devem continuar compreensíveis quando o estado é distribuído, a ligação é intermitente ou as decisões automatizadas são difíceis de inspecionar. É trabalho aplicado: cada área está ligada a software que estou a construir."]
      },
      {
        heading: "Estado local-first e recuperação",
        paragraphs: ["Estudo como uma aplicação pode continuar útil offline, integrar alterações atrasadas sem esconder conflitos e preservar um histórico legível pelo operador.", "As ferramentas principais são CRDTs, registos de eventos append-only, identificadores determinísticos e percursos de recuperação que não dependem da disponibilidade permanente de um serviço."],
        topic: "local-state"
      },
      {
        heading: "Estado privado e verificação seletiva",
        paragraphs: ["As provas de conhecimento zero e a liquidação privada são úteis quando um sistema precisa de demonstrar que uma condição foi cumprida sem expor todo o estado subjacente.", "O trabalho atual considera ligações de pagamento, divulgação seletiva e registos de auditoria verificáveis sem transformar privacidade em opacidade."],
        topic: "private-state"
      },
      {
        heading: "Contexto limitado para sistemas LLM",
        paragraphs: ["O comportamento de um modelo depende do que entra no contexto, do que é excluído e de como a memória é comprimida.", "Exploro desenho de restrições, limites de recuperação, proveniência e memória controlável para fluxos em que uma saída sem suporte custa mais do que uma recusa explícita."],
        topic: "bounded-context"
      },
      {
        heading: "Inferência local e evidência",
        paragraphs: ["Um modelo local só é útil quando o sistema envolvente controla contexto, memória, fontes e modos de falha.", "Em Galidima, o histórico tem limites explícitos, ferramentas determinísticas tratam cálculos e dados financeiros, e respostas contestadas não são reutilizadas como factos."],
        topic: "local-inference"
      },
      {
        heading: "Verificação com provas em mudança",
        paragraphs: ["As análises públicas e os sistemas operacionais precisam de absorver novas provas sem reescrever o histórico. Interesso-me por registos sensíveis a revisões, alterações de confiança e filas de revisão que separam provas propostas de afirmações publicadas."],
        topic: "changing-evidence"
      },
      {
        heading: "Método",
        paragraphs: ["O método comum é definir primeiro os invariantes, tornar a incerteza visível, preservar as fontes e testar modos degradados em vez de apenas o percurso ideal."],
        links: [["/pt/updates/", "Notas de programação"], ["https://github.com/Fuzzyslippers412", "GitHub"]]
      }
    ],
    nav: ["Início", "Projetos", "Investigação", "Atualizações", "Perfil"],
    footer: "Armel Tenkiang — sistemas, investigação e notas de projeto."
  }
};

const alternates = {
  en: `${siteUrl}/en/research/`,
  fr: `${siteUrl}/fr/research/`,
  pt: `${siteUrl}/pt/research/`,
  it: `${siteUrl}/research/`,
  "x-default": `${siteUrl}/research/`
};

// The matrix and the reading sections share project associations and localized destinations.
const topicProjects = {
  "local-state": ["Home", "Au Jour Le Jour", "MyCasaPro"],
  "private-state": ["GhostProtocol", "Galidima"],
  "bounded-context": ["Galidima", "ChattyPatty"],
  "local-inference": ["Galidima"],
  "changing-evidence": ["Kinfolio", "Door Notes", "THEO", "Respometer", "Soundcheck.AI", "Liga do Povo"]
};
const projectSlugs = {
  Home: "home", "Au Jour Le Jour": "au-jour-le-jour", MyCasaPro: "mycasapro", GhostProtocol: "ghostprotocol",
  Galidima: "galidima", ChattyPatty: "chattypatty", Kinfolio: "kinfolio", "Door Notes": "door-notes",
  THEO: "theo-farm", Respometer: "respometer", "Soundcheck.AI": "soundcheck-ai", "Liga do Povo": "liga-do-povo"
};
const matrixColumns = ["Kinfolio", "Door Notes", "Home", "Galidima"];
const edition = {
  en: {
    feature: "Featured question", matrix: "Questions across projects", theme: "Theme", linked: "Linked project", empty: "No link shown",
    contents: "On this page", notes: "Technical notes", areas: "Research questions", readNote: "Read the research note",
    featureText: "Kinfolio and Door Notes both follow a lead back to its source. The researcher can inspect what the record supports and leave an uncertain connection open.",
    topics: {
      "changing-evidence": ["Changing evidence", "When does a lead become evidence?"],
      "local-state": ["Local-first recovery", "What survives a disconnection?"],
      "private-state": ["Selective verification", "What can a system prove while keeping a record private?"],
      "bounded-context": ["Bounded context", "What should a model remember?"],
      "local-inference": ["Local inference", "Which decisions belong outside the model?"]
    }
  },
  it: {
    feature: "Domanda in primo piano", matrix: "Le domande nei progetti", theme: "Tema", linked: "Progetto collegato", empty: "Nessun collegamento indicato",
    contents: "In questa pagina", notes: "Note tecniche", areas: "Domande di ricerca", readNote: "Leggi la nota di ricerca",
    featureText: "Kinfolio e Door Notes permettono di risalire da un indizio alla sua fonte. Chi fa ricerca può verificare che cosa documenta la fonte e lasciare aperto un collegamento incerto.",
    topics: {
      "changing-evidence": ["Prove in evoluzione", "Quando un indizio diventa una prova?"],
      "local-state": ["Recupero locale", "Che cosa resta disponibile quando si perde la connessione?"],
      "private-state": ["Verifica selettiva", "Che cosa può dimostrare un sistema mantenendo riservato un dato?"],
      "bounded-context": ["Contesto limitato", "Che cosa dovrebbe ricordare un modello?"],
      "local-inference": ["Inferenza locale", "Quali decisioni vanno prese fuori dal modello?"]
    }
  },
  fr: {
    feature: "Question à la une", matrix: "Les questions au fil des projets", theme: "Thème", linked: "Projet associé", empty: "Aucun lien indiqué",
    contents: "Sur cette page", notes: "Notes techniques", areas: "Questions de recherche", readNote: "Lire la note de recherche",
    featureText: "Kinfolio et Door Notes permettent de remonter d’une piste à sa source. On peut vérifier ce que le document établit et laisser ouverte une relation incertaine.",
    topics: {
      "changing-evidence": ["Preuves en évolution", "Quand une piste devient-elle une preuve ?"],
      "local-state": ["Reprise locale", "Que reste-t-il disponible après une déconnexion ?"],
      "private-state": ["Vérification sélective", "Que peut prouver un système tout en gardant des données confidentielles ?"],
      "bounded-context": ["Contexte limité", "Que devrait retenir un modèle ?"],
      "local-inference": ["Inférence locale", "Quelles décisions prendre en dehors du modèle ?"]
    }
  },
  pt: {
    feature: "Pergunta em destaque", matrix: "Perguntas por projeto", theme: "Tema", linked: "Projeto associado", empty: "Sem ligação indicada",
    contents: "Nesta página", notes: "Notas técnicas", areas: "Perguntas de investigação", readNote: "Ler a nota de investigação",
    featureText: "O Kinfolio e o Door Notes permitem seguir um indício até à sua fonte. Quem investiga pode verificar o que o documento sustenta e deixar em aberto uma ligação incerta.",
    topics: {
      "changing-evidence": ["Provas em evolução", "Quando é que um indício se torna uma prova?"],
      "local-state": ["Recuperação local", "O que continua disponível quando se perde a ligação?"],
      "private-state": ["Verificação seletiva", "O que pode um sistema provar sem divulgar um registo privado?"],
      "bounded-context": ["Contexto limitado", "O que deve um modelo recordar?"],
      "local-inference": ["Inferência local", "Que decisões devem ser tomadas fora do modelo?"]
    }
  }
};

function projectLink(name, page) {
  const base = name === "Galidima" ? page.route : page.projects;
  return [base + projectSlugs[name] + "/", name];
}

function renderMatrix(copy, page) {
  const rows = Object.entries(copy.topics).map(([id, [title]]) => {
    const cells = matrixColumns.map((name) => {
      if (!topicProjects[id].includes(name)) {
        return `<td><span class="research-unlinked" aria-hidden="true">·</span><span class="research-visually-hidden">${escapeHtml(copy.empty)}</span></td>`;
      }
      const [href] = projectLink(name, page);
      return `<td><a class="research-relation" href="${href}" aria-label="${escapeHtml(title + " — " + name)}"><span aria-hidden="true">●</span></a></td>`;
    }).join("");
    return `<tr><th scope="row"><a href="#${id}">${escapeHtml(title)}</a></th>${cells}</tr>`;
  }).join("\n");
  return `<div class="research-matrix">
        <table id="atlas-matrix"><caption>${escapeHtml(copy.matrix)}</caption>
        <thead><tr><th scope="col">${escapeHtml(copy.theme)}</th>${matrixColumns.map((name) => `<th scope="col">${escapeHtml(name)}</th>`).join("")}</tr></thead>
        <tbody>${rows}</tbody></table>
        <p class="research-matrix-key"><span aria-hidden="true">●</span> ${escapeHtml(copy.linked)}</p>
      </div>`;
}

const renderLinks = (links = []) => links.length
  ? `        <p class="research-links">${links.map(([href, label]) => {
      const external = href.startsWith("http");
      return `<a class="card-link" href="${escapeHtml(href)}"${external ? ' target="_blank" rel="noopener"' : ""}>${escapeHtml(label)}</a>`;
    }).join("")}</p>\n`
  : "";

const renderPage = (lang, page) => {
  const canonical = `${siteUrl}${page.route}`;
  const languageLinks = Object.entries(alternates)
    .map(([code, href]) => `    <link rel="alternate" hreflang="${code}" href="${href}" />`)
    .join("\n");
  const switchLinks = Object.entries({ en: "/en/research/", fr: "/fr/research/", pt: "/pt/research/", it: "/research/" })
    .map(([code, href]) => `    <a${code === lang ? ' class="active" aria-current="page"' : ""} href="${href}" lang="${code}">${code.toUpperCase()}</a>`)
    .join("\n");
  const copy = edition[lang];
  const [scope, ...details] = page.sections;
  const feature = details.find((section) => section.topic === "changing-evidence");
  const sections = details.map((section, index) => {
    const topic = section.topic;
    const title = topic ? copy.topics[topic][1] : section.heading;
    const links = topic ? topicProjects[topic].map((name) => projectLink(name, page)) : section.links;
    return `      <section class="research-item" id="${topic || "research-method"}">
        <h3 id="section-${index + 2}">${escapeHtml(title)}</h3>
        <div>${topic ? `<p class="research-label">${escapeHtml(section.heading)}</p>` : ""}
${section.paragraphs.map((paragraph) => `          <p>${escapeHtml(paragraph)}</p>`).join("\n")}
${renderLinks(links)}        </div>
      </section>`;
  }).join("\n\n");
  const contents = [
    ["#section-1", scope.heading],
    ...details.map((section) => ["#" + (section.topic || "research-method"), section.heading]),
    ["#technical-notes", copy.notes]
  ];

  return `<!doctype html>
<html lang="${lang}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${escapeHtml(page.title)}</title>
    <meta name="description" content="${escapeHtml(page.description)}" />
    <meta name="robots" content="index, follow" />
    <meta name="author" content="Armel Tenkiang" />
    <meta name="theme-color" content="#f5f3ec" />
    <link rel="canonical" href="${canonical}" />
    <link rel="me" href="https://github.com/Fuzzyslippers412" />
    <link rel="me" href="https://soundcloud.com/armel-tenkiang" />
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    <link rel="icon" href="/favicon.ico" sizes="16x16 32x32" />
    <link rel="icon" href="/favicon.png" type="image/png" sizes="512x512" />
    <link rel="apple-touch-icon" sizes="180x180" href="/favicon.png" />
    <link rel="manifest" href="/site.webmanifest" />
${languageLinks}

    <meta property="og:title" content="${escapeHtml(page.title)}" />
    <meta property="og:description" content="${escapeHtml(page.description)}" />
    <meta property="og:locale" content="${lang === "en" ? "en_US" : lang === "fr" ? "fr_FR" : lang === "pt" ? "pt_PT" : "it_IT"}" />
    <meta property="og:site_name" content="Armel Tenkiang" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="${siteUrl}/og-image.png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="Armel Tenkiang — systems, research, and software" />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(page.title)}" />
    <meta name="twitter:description" content="${escapeHtml(page.description)}" />
    <meta name="twitter:image" content="${siteUrl}/og-image.png" />
    <meta name="twitter:image:alt" content="Armel Tenkiang — systems, research, and software" />

    <link rel="preload" href="/fonts/hanken-grotesk-latin.woff2" as="font" type="font/woff2" crossorigin />
    <link rel="stylesheet" href="/style.css?v=30" />
  </head>
  <body>
    <a class="skip-link" href="#main-content">Skip to content</a>
    <header class="site-header">
      <a class="logo" href="${page.home}" aria-label="Armel Tenkiang — Home">A</a>
      <nav class="nav" aria-label="Primary">
        <a href="${page.home}">${escapeHtml(page.nav[0])}</a>
        <a href="${page.projects}">${escapeHtml(page.nav[1])}</a>
        <a href="${page.route}" aria-current="page">${escapeHtml(page.nav[2])}</a>
        <a href="${page.updates}">${escapeHtml(page.nav[3])}</a>
        <a href="${page.about}">${escapeHtml(page.nav[4])}</a>
      </nav>
      <div class="lang-switch" aria-label="Language">
${switchLinks}
      </div>
    </header>

    <main id="main-content" class="page research-page research-edition">
      <div class="research-opening" id="section-1">
        <h1>${escapeHtml(page.heading)}</h1>
        <p>${escapeHtml(scope.paragraphs.join(" "))}</p>
      </div>
      <div class="research-spread">
        <section class="research-feature" aria-labelledby="research-feature-title">
          <p class="research-kicker">${escapeHtml(copy.feature)}</p>
          <h2 id="research-feature-title">${escapeHtml(copy.topics[feature.topic][1])}</h2>
          <p class="research-feature-copy">${escapeHtml(copy.featureText)}</p>
          <a class="research-note-link" href="${page.route}research-leads-and-evidence/">${escapeHtml(copy.readNote)} <span aria-hidden="true">→</span></a>
        </section>
${renderMatrix(copy, page)}
      </div>
      <header class="research-index-header">
        <h2>${escapeHtml(copy.areas)}</h2>
        <details class="research-contents"><summary>${escapeHtml(copy.contents)}</summary>
          <nav aria-label="${escapeHtml(copy.contents)}"><ul>${contents.map(([href, text]) => `<li><a href="${href}">${escapeHtml(text)}</a></li>`).join("")}</ul></nav>
        </details>
      </header>
${sections}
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

console.log(`Wrote ${Object.keys(locales).length} localized research pages.`);
