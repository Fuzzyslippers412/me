import { escapeHtml } from "./editorial-content.mjs";
const copy = {
  en: {
    title: "Follow the record.",
    intro: "A family remembers Mara Vale. A register lists M. Vale on the same street. Inspect the entry and decide whether to keep the possible match as a lead.",

    memory: "Family memory",
    entry: "Register entry",
    fiction: "Fictional source",
    record: "Bellwick register, 1912",
    inspect: "Inspect source",
    pending: "Possible match · Awaiting review",
    lead: "Kept as a lead · Identity remains unresolved",
    rejected: "Match rejected · Source remains available",

    memoryQuote: "Mara Vale boarded on Mill Lane.",
    transcript: "Transcript",
    translation: "",
    translationLabel: "",
    locator: "Citation locator",
    citation: "Bellwick household register, 1912, folio 18, line 7. Fictional demonstration collection.",
    openQuestion: "What remains open",
    uncertainty: "The surname, initial and street agree. The entry gives no full first name or identifying relative. A second source could distinguish another M. Vale.",
    keep: "Keep as a lead",
    reject: "Reject this match",
    clear: "Clear my decision",
    temporary: "Your choice applies to this example until you reload the page.",
    productHeading: "Research-plan review in Kinfolio"
  },
  fr: {
    title: "Remonter à la source.",
    intro: "Une famille se souvient de Mara Vale. Un registre mentionne M. Vale dans la même rue. Examinez cette ligne et décidez si le rapprochement mérite d’être conservé comme piste.",

    memory: "Souvenir familial",
    entry: "Ligne du registre",
    fiction: "Source fictive",
    record: "Registre de Bellwick, 1912",
    inspect: "Examiner la source",
    pending: "Rapprochement possible · À examiner",
    lead: "Piste conservée · Identité encore incertaine",
    rejected: "Rapprochement écarté · Source toujours disponible",

    memoryQuote: "Mara Vale vivait en pension dans Mill Lane.",
    transcript: "Transcription",
    translation: "Vale, M. — en pension, 4 Mill Lane.",
    translationLabel: "Traduction",
    locator: "Référence précise",
    citation: "Registre des ménages de Bellwick, 1912, folio 18, ligne 7. Collection fictive créée pour cet exemple.",
    openQuestion: "Ce qui reste à établir",
    uncertainty: "Le nom, l’initiale et la rue concordent. Le registre ne donne ni le prénom complet ni un proche qui permettrait d’identifier la personne. Une deuxième source pourrait révéler qu’il s’agit d’un autre M. Vale.",
    keep: "Garder cette piste",
    reject: "Écarter ce rapprochement",
    clear: "Annuler ma décision",
    temporary: "Votre choix s’applique à cet exemple jusqu’au rechargement de la page.",
    productHeading: "Examiner un plan de recherche dans Kinfolio"
  },
  it: {
    title: "Segui la traccia.",
    intro: "Una famiglia ricorda Mara Vale. Un registro riporta M. Vale nella stessa via. Esamina la voce e decidi se conservare la possibile corrispondenza come pista.",

    memory: "Ricordo di famiglia",
    entry: "Voce del registro",
    fiction: "Fonte fittizia",
    record: "Registro di Bellwick, 1912",
    inspect: "Esamina la fonte",
    pending: "Possibile corrispondenza · Da esaminare",
    lead: "Pista conservata · Identità ancora incerta",
    rejected: "Corrispondenza scartata · Fonte ancora disponibile",

    memoryQuote: "Mara Vale viveva a pensione in Mill Lane.",
    transcript: "Trascrizione",
    translation: "Vale, M. — a pensione, 4 Mill Lane.",
    translationLabel: "Traduzione",
    locator: "Riferimento preciso",
    citation: "Registro delle famiglie di Bellwick, 1912, foglio 18, riga 7. Raccolta fittizia creata per questo esempio.",
    openQuestion: "Che cosa resta da chiarire",
    uncertainty: "Cognome, iniziale e via coincidono. La voce non indica il nome completo né un parente che permetta di identificare la persona. Una seconda fonte potrebbe rivelare che si tratta di un’altra persona di nome M. Vale.",
    keep: "Conserva la pista",
    reject: "Scarta la corrispondenza",
    clear: "Annulla la mia decisione",
    temporary: "La scelta vale per questo esempio fino al ricaricamento della pagina.",
    productHeading: "Revisione di un piano di ricerca in Kinfolio"
  },
  pt: {
    title: "Seguir o rasto.",
    intro: "Uma família lembra-se de Mara Vale. Um registo menciona M. Vale na mesma rua. Examine a entrada e decida se vale a pena guardar esta possível correspondência como pista.",

    memory: "Memória familiar",
    entry: "Entrada do registo",
    fiction: "Fonte fictícia",
    record: "Registo de Bellwick, 1912",
    inspect: "Examinar a fonte",
    pending: "Possível correspondência · Por analisar",
    lead: "Pista guardada · A identidade continua por confirmar",
    rejected: "Correspondência rejeitada · Fonte ainda disponível",

    memoryQuote: "Mara Vale vivia numa pensão em Mill Lane.",
    transcript: "Transcrição",
    translation: "Vale, M. — em regime de pensão, 4 Mill Lane.",
    translationLabel: "Tradução",
    locator: "Referência exata",
    citation: "Registo dos agregados familiares de Bellwick, 1912, fólio 18, linha 7. Coleção fictícia criada para este exemplo.",
    openQuestion: "O que falta esclarecer",
    uncertainty: "O apelido, a inicial e a rua coincidem. A entrada não indica o nome próprio completo nem um familiar que permita identificar a pessoa. Uma segunda fonte poderia revelar que se trata de outra pessoa com o nome M. Vale.",
    keep: "Guardar como pista",
    reject: "Rejeitar esta correspondência",
    clear: "Anular a minha decisão",
    temporary: "A sua escolha aplica-se a este exemplo até recarregar a página.",
    productHeading: "Revisão de um plano de investigação no Kinfolio"
  }
};
// Two uneven outlines are reused at different scales to draw the name comparison.
// Defining the outlines once keeps the static, script-free diagram lightweight.

const names = {
  en: ["Is this the same person?", "Boarded on Mill Lane.", "Boarder, 4 Mill Lane."],
  fr: ["Est-ce la même personne ?", "Pensionnaire à Mill Lane.", "Pensionnaire au 4, Mill Lane."],
  it: ["È la stessa persona?", "Abitava in pensione a Mill Lane.", "Pensione al numero 4 di Mill Lane."],
  pt: ["É a mesma pessoa?", "Vivia numa pensão em Mill Lane.", "Hóspede no n.º 4 de Mill Lane."]
};

export function renderKinfolioSource(lang) {
  const t = copy[lang];
  const [question, memory, record] = names[lang];
  const e = escapeHtml;
  const translation = t.translation
    ? `<small class="kf-translation">${e(t.translationLabel)} · <q>${e(t.translation)}</q></small>` : "";
  return `<section class="kf-study" id="source" aria-labelledby="kf-title">
    <div class="kf-intro"><h2 id="kf-title">${e(question)}</h2><p>${e(t.intro)}</p><strong>${e(t.fiction)}</strong></div>
    <div class="kf-exhibit" data-kf-source>
      <div class="kf-compare">
        <div><span>${e(t.memory)}</span><strong>Mara Vale</strong><p>${e(memory)}</p></div>
        <div><span>${e(t.record)}</span><strong>M. Vale</strong><p>${e(record)}</p></div>
      </div>
      <details class="kf-fallback">
        <summary>${e(t.inspect)}</summary>
        <dl>
          <div><dt>${e(t.memory)}</dt><dd>${e(t.memoryQuote)}</dd></div>
          <div><dt>${e(t.transcript)}</dt><dd><q lang="en">Vale, M. — boarder, 4 Mill Lane.</q>${translation}</dd></div>
          <div><dt>${e(t.locator)}</dt><dd>${e(t.citation)}</dd></div>
          <div><dt>${e(t.openQuestion)}</dt><dd>${e(t.uncertainty)}</dd></div>
        </dl>
        <div class="kf-review" hidden>
          <button type="button" data-kf-choice="lead">${e(t.keep)}</button>
          <button type="button" data-kf-choice="rejected">${e(t.reject)}</button>
          <button type="button" class="kf-clear" hidden>${e(t.clear)}</button>
          <p class="kf-status" role="status" data-lead="${e(t.lead)}" data-rejected="${e(t.rejected)}">${e(t.pending)}</p>
          <p>${e(t.temporary)}</p>
        </div>
      </details>
    </div>
  </section>`;
}

export function kinfolioPlanHeading(lang) {
  return `<h2 class="kf-plan-heading">${escapeHtml(copy[lang].productHeading)}</h2>`;
}
