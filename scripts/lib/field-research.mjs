import { escapeHtml as e } from "./editorial-content.mjs";
import { researchNotes, researchNotePath, researchProjectName } from "./research-notes.mjs";

// The short question and its linked research area are rendered from the same copy.
// A vertical bar marks where the italic phrase begins in each language.
export const atlasEditions = {
  en: {
    matrix: "Project atlas", theme: "Theme", linked: "Linked project", empty: "No link shown",
    hint: "Choose a theme for its question. A filled circle opens the project.",
    contents: "On this page", areas: "Research questions", notes: "Field notes", updates: "All programming updates",
    intro: "I start by asking what has to remain true when a source changes, a network fails or two records disagree. These notes follow those questions into the code.",
    topics: {
      "changing-evidence": ["Changing evidence", "When does a lead become |evidence?",
        "In Kinfolio’s fictional example, a register lists M.\u00a0Vale. A family remembers Mara\u00a0Vale. In both Kinfolio and Door Notes, I study how to show what a source supports and what remains open.", "Read the research note"],
      "local-state": ["Local-first recovery", "What survives a |disconnection?",
        "When a television loses contact with its household hub, some actions can wait. I study how to retain a change, retry it once the connection returns and avoid applying it twice.", "Read about reliable retries"],
      "private-state": ["Selective verification", "What can a system prove while keeping a |record private?",
        "An audit may need to establish that a condition was met. I study how to give a reviewer enough evidence to check that claim while keeping the rest of the record private.", "Explore the Galidima architecture"],
      "bounded-context": ["Bounded context", "What should a model |remember?",
        "In Galidima, I limit how much recent history a model can see. I study which details survive compression and how to stop a disputed answer from returning as an established fact.", "Explore Galidima’s memory design"],
      "local-inference": ["Local inference", "Which decisions belong |outside the model?",
        "A local model can interpret a question about a bill. In Galidima, a separate tool calculates the amount. I study where that boundary belongs and how a person can check the result.", "Read about local inference"]
    }
  },
  it: {
    matrix: "Atlante dei progetti", theme: "Tema", linked: "Progetto collegato", empty: "Nessun collegamento indicato",
    hint: "Scegli un tema per vedere la domanda. Un cerchio pieno apre il progetto.",
    contents: "In questa pagina", areas: "Domande di ricerca", notes: "Note sul campo", updates: "Tutti gli aggiornamenti di programmazione",
    intro: "Mi chiedo cosa debba restare vero quando una fonte cambia, una rete si interrompe o due registri discordano. In queste note seguo le domande fino al codice.",
    topics: {
      "changing-evidence": ["Prove in evoluzione", "Quando un indizio diventa |una prova?",
        "Nell’esempio fittizio di Kinfolio, in un registro compare M.\u00a0Vale. La famiglia ricorda Mara\u00a0Vale. In Kinfolio e Door Notes studio come distinguere ciò che la fonte conferma da ciò che resta da chiarire.", "Leggi la nota di ricerca"],
      "local-state": ["Recupero locale", "Cosa resta disponibile |senza rete?",
        "Quando il televisore perde il contatto con il nodo domestico, alcune azioni possono aspettare. Studio come conservare una modifica e riprovare al ritorno della connessione senza applicarla due volte.", "Come riprovare senza duplicare un’azione"],
      "private-state": ["Verifica selettiva", "Cosa si può dimostrare senza |rivelare i dati?",
        "Un controllo può richiedere la prova che una condizione sia stata soddisfatta. Studio come fornire gli elementi necessari per la verifica mantenendo riservato il resto del documento.", "Esplora l’architettura di Galidima"],
      "bounded-context": ["Contesto limitato", "Cosa dovrebbe |ricordare un modello?",
        "In Galidima limito la cronologia recente accessibile al modello. Studio quali dettagli sopravvivono alla compressione e come impedire che una risposta contestata venga riproposta come un fatto.", "La gestione della memoria in Galidima"],
      "local-inference": ["Inferenza locale", "Quali decisioni vanno prese |fuori dal modello?",
        "Un modello locale può interpretare una domanda su una bolletta. In Galidima, uno strumento separato calcola l’importo. Studio come definire questo confine e permettere a chi usa il sistema di verificare il risultato.", "Leggi la nota sull’inferenza locale"]
    }
  },
  fr: {
    matrix: "Atlas des projets", theme: "Thème", linked: "Projet associé", empty: "Aucun lien indiqué",
    hint: "Choisissez un thème pour lire la question. Un cercle plein ouvre le projet.",
    contents: "Sur cette page", areas: "Questions de recherche", notes: "Notes de terrain", updates: "Toutes les notes de programmation",
    intro: "Que doit-on pouvoir garantir quand une source change, que le réseau tombe en panne ou que deux documents se contredisent ? Ces notes suivent ces questions jusque dans le code.",
    topics: {
      "changing-evidence": ["Preuves en évolution", "Quand une piste devient-elle |une preuve ?",
        "Dans l’exemple fictif de Kinfolio, un registre mentionne M.\u00a0Vale. La famille se souvient de Mara\u00a0Vale. Dans Kinfolio et Door Notes, j’étudie comment distinguer ce que la source établit de ce qui reste à vérifier.", "Lire la note de recherche"],
      "local-state": ["Reprise locale", "Que reste-t-il |hors ligne ?",
        "Quand un téléviseur perd le contact avec le serveur domestique, certaines actions peuvent attendre. J’étudie comment conserver une modification et la relancer à la reconnexion sans l’appliquer deux fois.", "Relancer une action sans la dupliquer"],
      "private-state": ["Vérification sélective", "Que peut-on prouver sans |dévoiler les données ?",
        "Un audit peut exiger la preuve qu’une condition a été remplie. J’étudie comment fournir les éléments nécessaires à cette vérification tout en gardant le reste du dossier confidentiel.", "Explorer l’architecture de Galidima"],
      "bounded-context": ["Contexte limité", "Que devrait |retenir un modèle ?",
        "Dans Galidima, je limite l’historique récent que le modèle peut consulter. J’étudie les détails que la compression préserve et la façon d’éviter qu’une réponse contestée revienne comme un fait établi.", "La gestion de la mémoire dans Galidima"],
      "local-inference": ["Inférence locale", "Quelles décisions prendre |hors du modèle ?",
        "Un modèle local peut interpréter une question sur une facture. Dans Galidima, un outil distinct en calcule le montant. J’étudie où tracer cette limite et comment permettre à chacun de vérifier le résultat.", "Lire la note sur l’inférence locale"]
    }
  },
  pt: {
    matrix: "Atlas de projetos", theme: "Tema", linked: "Projeto associado", empty: "Sem ligação indicada",
    hint: "Escolha um tema para ver a pergunta. Um círculo preenchido abre o projeto.",
    contents: "Nesta página", areas: "Perguntas de investigação", notes: "Notas de campo", updates: "Todas as notas de programação",
    intro: "O que tem de continuar a ser verdade quando uma fonte muda, a rede falha ou dois registos se contradizem? Nestas notas, acompanho essas perguntas até ao código.",
    topics: {
      "changing-evidence": ["Provas em evolução", "Quando é que um indício se torna |uma prova?",
        "No exemplo fictício do Kinfolio, um registo menciona M.\u00a0Vale. A família recorda Mara\u00a0Vale. No Kinfolio e no Door Notes, estudo como distinguir o que a fonte confirma do que falta esclarecer.", "Ler a nota de investigação"],
      "local-state": ["Recuperação local", "O que fica disponível |sem ligação?",
        "Quando o televisor perde a ligação ao servidor doméstico, algumas ações podem esperar. Estudo como guardar uma alteração e voltar a tentar quando a ligação regressa, sem a aplicar duas vezes.", "Repetir uma ação sem a duplicar"],
      "private-state": ["Verificação seletiva", "O que se pode provar sem |divulgar os dados?",
        "Uma auditoria pode exigir prova de que uma condição foi cumprida. Estudo como fornecer os elementos necessários para essa verificação sem expor o resto do registo.", "Explorar a arquitetura do Galidima"],
      "bounded-context": ["Contexto limitado", "O que deve um modelo |recordar?",
        "No Galidima limito o histórico recente que o modelo pode consultar. Estudo que pormenores se mantêm após a compressão e como evitar que uma resposta contestada volte a ser apresentada como um facto.", "A gestão da memória no Galidima"],
      "local-inference": ["Inferência local", "Que decisões tomar |fora do modelo?",
        "Um modelo local pode interpretar uma pergunta sobre uma fatura. No Galidima, uma ferramenta separada calcula o montante. Estudo onde traçar esse limite e como permitir a quem usa o sistema verificar o resultado.", "Ler sobre a inferência local"]
    }
  }
};

const destinations = {
  "changing-evidence": "research-leads-and-evidence",
  "local-state": "retry-identity",
  "private-state": "galidima",
  "bounded-context": "galidima",
  "local-inference": "galidima"
};

export function renderAtlasQuestions(lang) {
  return Object.entries(atlasEditions[lang].topics).map(([id, [, question, summary, action]], index) => {
    const [intro, accent] = question.split("|");
    if (!intro || !accent || !summary || !action || !destinations[id]) throw new Error(`Incomplete atlas topic: ${lang}/${id}`);
    return `<article class="atlas-story" id="focus-${id}"${index ? " hidden" : ""}>
            <h2>${e(intro)}<em>${e(accent)}</em></h2>
            <p>${e(summary)}</p>
            <a class="research-note-link" href="${researchNotePath(destinations[id], lang)}">${e(action)} <span aria-hidden="true">↗</span></a>
          </article>`;
  }).join("\n          ");
}

const observatoryLabels = {
  en: "AI Transformation Observatory",
  it: "Osservatorio sulla Trasformazione IA",
  fr: "Observatoire de la Transformation IA",
  pt: "Observatório da Transformação IA"
};

const observatorySpotlights = {
  en: {
    kicker: "Longitudinal Engine",
    title: "AI Transformation Observatory (2022–Present)",
    copy: "Shared empirical research engine across my software systems and ARADU ZERO: primary sources archived with 64-character SHA-256 fingerprints, strict epistemic separation between audited facts and company-reported claims, steelmanned counter-evidence, and dated falsifiable predictions.",
    cta: "Open the Observatory dossiers"
  },
  it: {
    kicker: "Motore longitudinale",
    title: "Osservatorio sulla Trasformazione IA (2022–presente)",
    copy: "Motore di ricerca empirica condiviso tra i miei sistemi software e ARADU ZERO: fonti primarie archiviate con impronta SHA-256 a 64 caratteri, distinzione rigorosa tra fatti verificati e dichiarazioni aziendali, contro-evidenze e previsioni falsificabili.",
    cta: "Apri i dossier dell’Osservatorio"
  },
  fr: {
    kicker: "Moteur longitudinal",
    title: "Observatoire de la Transformation IA (2022–présent)",
    copy: "Socle empirique partagé par mes systèmes logiciels et ARADU ZERO : sources primaires archivées avec empreintes SHA-256 de 64 caractères, séparation stricte entre faits audités et déclarations d’entreprises, contre-preuves et prédictions réfutables.",
    cta: "Ouvrir les dossiers de l’Observatoire"
  },
  pt: {
    kicker: "Motor longitudinal",
    title: "Observatório da Transformação IA (2022–presente)",
    copy: "Motor empírico partilhado pelos meus sistemas de software e por ARADU ZERO: fontes primárias arquivadas com hashes SHA-256 de 64 caracteres, separação rigorosa entre factos auditados e declarações empresariais, contra-evidências e previsões falsificáveis.",
    cta: "Abrir os dossiês do Observatório"
  }
};

export function renderAtlasNotes(lang, updatesUrl) {
  const copy = atlasEditions[lang];
  const obs = observatorySpotlights[lang];
  const obsRoute = (lang === "it" ? "" : "/" + lang) + "/research/observatory/";
  const items = researchNotes.toSorted((a, b) => Number(b.project === "door-notes") - Number(a.project === "door-notes"));
  const entries = [
    `<li><a href="${obsRoute}"><small>${e(obs.kicker)}</small><span>${e(obs.title)}</span><span aria-hidden="true">↗</span></a></li>`,
    ...items.map(note => `<li><a href="${researchNotePath(note.slug, lang)}"><small>${e(researchProjectName(note))}</small><span>${e(note.locales[lang].title)}</span><span aria-hidden="true">↗</span></a></li>`)
  ].join("\n          ");
  return `<div class="research-opening" id="observatory-engine">
        <h2>${e(observatoryLabels[lang])}</h2>
        <div>
          <p>${e(obs.copy)}</p>
          <a class="research-note-link" href="${obsRoute}">${e(obs.cta)} <span aria-hidden="true">→</span></a>
        </div>
      </div>
      <section class="atlas-notes" id="technical-notes" aria-labelledby="section-8">
        <div>
          <h2 class="atlas-notes-title" id="section-8">${e(copy.notes)}</h2>
          <p>${e(copy.intro)}</p>
          <a class="research-note-link" href="${obsRoute}">${e(observatoryLabels[lang])} <span aria-hidden="true">→</span></a>
          <a class="research-note-link" href="${updatesUrl}">${e(copy.updates)} <span aria-hidden="true">→</span></a>
        </div>
        <ol>${entries}</ol>
      </section>`;
}

export function renderAtlasContours() {
  const lines = Array.from({ length: 22 }, (_, i) =>
    `<path d="M-30 ${245 + 6*i}C182 ${255 + 6*i} 291 ${90 + 10*i} 572 ${192 + 6*i}S899 ${63 + 10*i} 1125 ${126 + 6*i}S1380 ${78 + 3*i} 1510 ${110 + 6*i}"/>`);
  return `<svg class="atlas-orbit" viewBox="0 0 1440 330" preserveAspectRatio="none" aria-hidden="true" focusable="false"><g stroke="currentColor" stroke-width=".8" fill="none">${lines.join("")}</g></svg>`;
}
