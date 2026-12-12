import { escapeHtml } from "./editorial-content.mjs";

const copy = {
  en: {
    title: "Follow the record.",
    intro: "A family remembers Mara Vale. A register lists M. Vale on the same street. Inspect the entry and decide whether to keep the possible match as a lead.",
    heading: "Source comparison",
    illustration: "Portfolio illustration",
    memory: "Family memory",
    entry: "Register entry",
    fiction: "Fictional source",
    record: "Bellwick register, 1912",
    inspect: "Inspect source",
    reopen: "Reopen source",
    pending: "Possible match · Awaiting review",
    lead: "Kept as a lead · Identity remains unresolved",
    rejected: "Match rejected · Source remains available",
    diagram: "A comparison of two names",
    diagramDesc: "Contour lines surround Mara and M. The surname and initial suggest a possible match.",
    dialogIntro: "Compare a family memory with one register entry.",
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
    close: "Close source inspection",
    temporary: "Your choice applies to this example until you reload the page.",
    productHeading: "Research-plan review in Kinfolio"
  },
  fr: {
    title: "Remonter à la source.",
    intro: "Une famille se souvient de Mara Vale. Un registre mentionne M. Vale dans la même rue. Examinez cette ligne et décidez si le rapprochement mérite d’être conservé comme piste.",
    heading: "Comparaison des sources",
    illustration: "Illustration du portfolio",
    memory: "Souvenir familial",
    entry: "Ligne du registre",
    fiction: "Source fictive",
    record: "Registre de Bellwick, 1912",
    inspect: "Examiner la source",
    reopen: "Revoir la source",
    pending: "Rapprochement possible · À examiner",
    lead: "Piste conservée · Identité encore incertaine",
    rejected: "Rapprochement écarté · Source toujours disponible",
    diagram: "Comparaison de deux noms",
    diagramDesc: "Des courbes entourent Mara et M. Le nom de famille et l’initiale suggèrent un rapprochement possible.",
    dialogIntro: "Comparez un souvenir familial avec une ligne du registre.",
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
    close: "Fermer l’examen de la source",
    temporary: "Votre choix s’applique à cet exemple jusqu’au rechargement de la page.",
    productHeading: "Examiner un plan de recherche dans Kinfolio"
  },
  it: {
    title: "Segui la traccia.",
    intro: "Una famiglia ricorda Mara Vale. Un registro riporta M. Vale nella stessa via. Esamina la voce e decidi se conservare la possibile corrispondenza come pista.",
    heading: "Confronto tra le fonti",
    illustration: "Illustrazione del portfolio",
    memory: "Ricordo di famiglia",
    entry: "Voce del registro",
    fiction: "Fonte fittizia",
    record: "Registro di Bellwick, 1912",
    inspect: "Esamina la fonte",
    reopen: "Riapri la fonte",
    pending: "Possibile corrispondenza · Da esaminare",
    lead: "Pista conservata · Identità ancora incerta",
    rejected: "Corrispondenza scartata · Fonte ancora disponibile",
    diagram: "Confronto tra due nomi",
    diagramDesc: "Le linee di contorno circondano Mara e M. Il cognome e l’iniziale suggeriscono una possibile corrispondenza.",
    dialogIntro: "Confronta un ricordo di famiglia con una voce del registro.",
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
    close: "Chiudi l’esame della fonte",
    temporary: "La scelta vale per questo esempio fino al ricaricamento della pagina.",
    productHeading: "Revisione di un piano di ricerca in Kinfolio"
  },
  pt: {
    title: "Seguir o rasto.",
    intro: "Uma família lembra-se de Mara Vale. Um registo menciona M. Vale na mesma rua. Examine a entrada e decida se vale a pena guardar esta possível correspondência como pista.",
    heading: "Comparação de fontes",
    illustration: "Ilustração do portefólio",
    memory: "Memória familiar",
    entry: "Entrada do registo",
    fiction: "Fonte fictícia",
    record: "Registo de Bellwick, 1912",
    inspect: "Examinar a fonte",
    reopen: "Reabrir a fonte",
    pending: "Possível correspondência · Por analisar",
    lead: "Pista guardada · A identidade continua por confirmar",
    rejected: "Correspondência rejeitada · Fonte ainda disponível",
    diagram: "Comparação de dois nomes",
    diagramDesc: "As linhas de contorno rodeiam Mara e M. O apelido e a inicial sugerem uma possível correspondência.",
    dialogIntro: "Compare uma memória familiar com uma entrada do registo.",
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
    close: "Fechar a consulta da fonte",
    temporary: "A sua escolha aplica-se a este exemplo até recarregar a página.",
    productHeading: "Revisão de um plano de investigação no Kinfolio"
  }
};

// Two uneven outlines are reused at different scales to draw the name comparison.
// Defining the outlines once keeps the static, script-free diagram lightweight.
function contour(phase) {
  const points = [];
  for (let i = 0; i < 88; i++) {
    const angle = i * 2 * Math.PI / 88;
    const radius = 100 * (1 + .055 * Math.sin(3 * angle + phase)
      + .043 * Math.cos(5 * angle + .8) + .065 * Math.sin(2 * angle + .14));
    points.push(`${(radius * Math.cos(angle)).toFixed(1)},${(radius * Math.sin(angle)).toFixed(1)}`);
  }
  return "M" + points.join(" ") + "Z";
}

function rings(id, center, direction) {
  return Array.from({ length: 17 }, (_, layer) => {
    const scale = (58 + layer * 3.75) / 100;
    const rotation = direction * (22 - layer * .6);
    const stroke = direction > 0 && layer === 12 ? "#dfed8b" : "currentColor";
    return `<use href="#${id}" transform="translate(${center} 141) rotate(${rotation.toFixed(1)}) scale(${scale.toFixed(4)})" stroke="${stroke}" opacity="${layer % 4 === 0 ? .8 : .43}"/>`;
  }).join("\n");
}

function diagram(t) {
  return `<svg class="kf-art" viewBox="0 0 650 280" role="img" aria-labelledby="kf-art-title kf-art-desc">
    <title id="kf-art-title">${escapeHtml(t.diagram)}</title>
    <desc id="kf-art-desc">${escapeHtml(t.diagramDesc)}</desc>
    <defs>
      <path id="kf-memory-contour" d="${contour(2.2)}" vector-effect="non-scaling-stroke"/>
      <path id="kf-entry-contour" d="${contour(.45)}" vector-effect="non-scaling-stroke"/>
      <pattern id="kf-dots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".72" fill="#dbe1ff" opacity=".4"/></pattern>
    </defs>
    <rect width="650" height="280" fill="url(#kf-dots)"/>
    <g fill="none" stroke-width="1.1" color="#d3dcff">
      ${rings("kf-memory-contour", 209, -1)}
      ${rings("kf-entry-contour", 440, 1)}
    </g>
    <g fill="none" stroke-width="1.5">
      <g class="kf-thread" stroke="#e4ef95"><path d="M281 141H382" stroke-dasharray="3 5"/><circle cx="327" cy="141" r="6" fill="#e4ef95"/><circle cx="327" cy="141" r="10" opacity=".65"/></g>
      <circle class="kf-lead-mark" cx="327" cy="141" r="17" stroke="#e4ef95" stroke-dasharray="16 5"/>
      <g class="kf-reject-mark" stroke="#fff"><path d="M281 141h27m38 0h36" stroke-dasharray="3 5"/><path d="m318 132 18 18m0-18-18 18" stroke-width="3"/></g>
    </g>
    <g fill="none" stroke="#d9e5fa" stroke-width="1" opacity=".8"><path d="M69 35h11m-5-5v10M562 229h11m-5-5v10M70 238h10m-5-5v10M577 34h10m-5-5v10"/></g>
    <g class="kf-engraved" text-anchor="middle" fill="#f3f4ff"><text x="209" y="165" font-size="68">Mara</text><text x="440" y="169" font-size="80">M.</text></g>
  </svg>`;
}

export function renderKinfolioSource(lang) {
  const t = copy[lang];
  const e = escapeHtml;
  const translation = t.translation
    ? `<small class="kf-translation">${e(t.translationLabel)} · <q>${e(t.translation)}</q></small>` : "";
  return `<section class="kf-study" aria-labelledby="kf-title">
    <div class="kf-intro"><h2 id="kf-title">${e(t.title)}</h2><p>${e(t.intro)}</p></div>
    <figure class="kf-exhibit" data-kf-source aria-labelledby="kf-comparison-label">
      <div class="kf-head"><strong id="kf-comparison-label">${e(t.heading)}</strong><span>${e(t.illustration)}</span></div>
      <div class="kf-graphic">
        ${diagram(t)}
        <div class="kf-keys"><span>${e(t.memory)}<b>Mara Vale</b></span><span>${e(t.entry)}<b>M. Vale</b></span></div>
      </div>
      <details class="kf-fallback">
        <summary class="kf-toolbar"><span class="kf-key"><small>${e(t.fiction)}</small><strong>${e(t.record)}</strong></span><span class="kf-action"><span class="kf-trigger-label" data-reopen="${e(t.reopen)}">${e(t.inspect)}</span><span aria-hidden="true">+</span></span></summary>
        <div class="kf-panel">
          <div class="kf-panel-bar"><strong>${e(t.fiction)}</strong><button class="kf-close" type="button" aria-label="${e(t.close)}" hidden>×</button></div>
          <div class="kf-panel-body">
            <h3 id="kf-record-title">${e(t.record)}</h3><p id="kf-description">${e(t.dialogIntro)}</p>
            <dl class="kf-source-facts">
              <div><dt>${e(t.memory)}</dt><dd><q>${e(t.memoryQuote)}</q></dd></div>
              <div><dt>${e(t.transcript)}</dt><dd><q class="kf-quote" lang="en">Vale, M. — boarder, 4 Mill Lane.</q>${translation}</dd></div>
              <div><dt>${e(t.locator)}</dt><dd>${e(t.citation)}</dd></div>
            </dl>
            <p class="kf-uncertainty"><strong>${e(t.openQuestion)}</strong>${e(t.uncertainty)}</p>
            <div class="kf-review" hidden>
              <div class="kf-choices"><button type="button" data-kf-choice="lead">${e(t.keep)}</button><button type="button" data-kf-choice="rejected">${e(t.reject)}</button></div>
              <button type="button" class="kf-clear" hidden>${e(t.clear)}</button>
              <p class="kf-note">${e(t.temporary)}</p>
            </div>
          </div>
        </div>
      </details>
      <figcaption class="kf-status" aria-live="polite" data-lead="${e(t.lead)}" data-rejected="${e(t.rejected)}">${e(t.pending)}</figcaption>
    </figure>
  </section>`;
}

export function kinfolioPlanHeading(lang) {
  return `<h2 class="kf-plan-heading">${escapeHtml(copy[lang].productHeading)}</h2>`;
}
