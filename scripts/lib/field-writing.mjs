import { escapeHtml as e, localizedPath } from "./editorial-content.mjs";
import { notePath } from "./update-locales.mjs";

const editions = {
  en: {
    profile: ["From biology", "to ", "computing"],
    bio: "My early work took me from assay engineering at Siemens to software engineering at Google. Today I build software that lets people check a finding against the records behind it.",
    email: "Email me", journey: "My path into software", research: "Explore the research atlas", projects: "See the projects",
    philosophyHeading: "On technology and craft",
    philosophy: [
      "I view technology as an extension of human ingenuity. The computer has always been an extraordinarily powerful instrument, yet much of its potential has remained inaccessible without specialized technical knowledge.",
      "Artificial intelligence represents decades of human thought, research, experimentation and innovation across disciplines. Its ability to process information at remarkable speed does not diminish the importance of human understanding, judgment or creativity. Rather, it creates new possibilities for their application.",
      "To describe something simply as “built with AI” overlooks the thought, intention and decisions behind its creation.",
      "A sharper sword does not make someone a swordsman; it extends the capabilities of those who learn to wield it. I approach technology with that same philosophy: as a means of turning ideas into reality."
    ],
    feature: ["Technical notes", "& ", "updates."],
    question: "Permanent engineering notes from verified commits and release evidence, paired with a rolling project activity feed — led by Au Jour Le Jour’s single-language ledger state.",
    read: "Read the field note", all: "All notes", notes: "Technical notes", activity: "Project activity",
    filter: "Filter technical notes by project", any: "All projects"
  },
  it: {
    profile: ["Dalla biologia", "", "all’informatica"],
    bio: "Ho lavorato allo sviluppo di saggi analitici in Siemens e poi come ingegnere del software in Google. Oggi creo strumenti che permettono di verificare un risultato risalendo ai documenti di partenza.",
    email: "Scrivimi", journey: "Il mio percorso nell’informatica", research: "Esplora l’atlante della ricerca", projects: "Vedi i progetti",
    philosophyHeading: "Tecnologia e mestiere",
    philosophy: [
      "Considero la tecnologia un’estensione dell’ingegno umano. Il computer è sempre stato uno strumento straordinariamente potente, ma gran parte del suo potenziale è rimasta inaccessibile senza conoscenze tecniche specialistiche.",
      "L’intelligenza artificiale rappresenta decenni di pensiero, ricerca, sperimentazione e innovazione umana in molte discipline. La sua capacità di elaborare informazioni a una velocità notevole non riduce il valore della comprensione, del giudizio o della creatività umana. Al contrario, apre nuove possibilità per metterli in pratica.",
      "Descrivere un’opera semplicemente come “costruita con l’IA” trascura il pensiero, l’intenzione e le decisioni che stanno dietro alla sua realizzazione.",
      "Una spada più affilata non fa di nessuno uno spadaccino; estende le capacità di chi impara a impugnarla. Mi avvicino alla tecnologia con la stessa filosofia: come un mezzo per trasformare le idee in realtà."
    ],
    feature: ["Note tecniche", "e ", "aggiornamenti."],
    question: "Note ingegneristiche permanenti ricavate da commit verificati e prove di rilascio, affiancate dal flusso dei progetti — a partire dallo stato linguistico unico in Au Jour Le Jour.",
    read: "Leggi la nota", all: "Tutte le note", notes: "Note tecniche", activity: "Attività dei progetti",
    filter: "Filtra le note tecniche per progetto", any: "Tutti i progetti"
  },
  fr: {
    profile: ["De la biologie", "", "à l’informatique"],
    bio: "J’ai travaillé sur les essais analytiques chez Siemens, puis comme ingénieur logiciel chez Google. Aujourd’hui, je crée des outils qui permettent de vérifier un résultat en remontant aux documents d’origine.",
    email: "M’écrire", journey: "Mon parcours en informatique", research: "Explorer l’atlas de la recherche", projects: "Voir les projets",
    philosophyHeading: "Technologie et maîtrise",
    philosophy: [
      "Je considère la technologie comme un prolongement de l’ingéniosité humaine. L’ordinateur a toujours été un instrument d’une puissance remarquable, mais une grande partie de son potentiel est longtemps restée inaccessible sans connaissances techniques spécialisées.",
      "L’intelligence artificielle représente des décennies de réflexion, de recherche, d’expérimentation et d’innovation humaines à travers de nombreuses disciplines. Sa capacité à traiter l’information à une vitesse remarquable ne diminue pas l’importance de la compréhension, du jugement ou de la créativité humaine. Elle ouvre au contraire de nouvelles possibilités pour les mettre en œuvre.",
      "Réduire un travail à la formule « fait avec l’IA » laisse de côté la réflexion, l’intention et les décisions qui ont guidé sa création.",
      "Une lame plus affûtée ne fait pas de quelqu’un un escrimeur ; elle prolonge les capacités de celui qui apprend à la manier. J’aborde la technologie avec cette même philosophie : comme un moyen de transformer des idées en réalité."
    ],
    feature: ["Notes techniques", "et ", "mises à jour."],
    question: "Notes d’ingénierie permanentes tirées de commits vérifiés et de preuves de publication, accompagnées du flux d’activité des projets — à commencer par l’état linguistique unifié d’Au Jour Le Jour.",
    read: "Lire la note", all: "Toutes les notes", notes: "Notes techniques", activity: "Activité des projets",
    filter: "Filtrer les notes techniques par projet", any: "Tous les projets"
  },
  pt: {
    profile: ["Da biologia", "", "à informática"],
    bio: "Trabalhei no desenvolvimento de ensaios analíticos na Siemens e depois em engenharia de software na Google. Hoje crio ferramentas que permitem verificar um resultado consultando os registos que lhe deram origem.",
    email: "Enviar email", journey: "O meu percurso na informática", research: "Explorar o atlas de investigação", projects: "Ver os projetos",
    philosophyHeading: "Tecnologia e ofício",
    philosophy: [
      "Vejo a tecnologia como uma extensão da engenhosidade humana. O computador sempre foi um instrumento extraordinariamente poderoso, mas grande parte do seu potencial permaneceu inacessível sem conhecimentos técnicos especializados.",
      "A inteligência artificial representa décadas de pensamento, investigação, experimentação e inovação humana em várias disciplinas. A sua capacidade de processar informação a uma velocidade notável não diminui a importância da compreensão, do discernimento ou da criatividade humana. Pelo contrário, cria novas possibilidades para a sua aplicação.",
      "Descrever algo simplesmente como “feito com IA” ignora o pensamento, a intenção e as decisões por trás da sua criação.",
      "Uma espada mais afiada não faz de ninguém um espadachim; amplia as capacidades de quem aprende a manejá-la. Encaro a tecnologia com essa mesma filosofia: como um meio de transformar ideias em realidade."
    ],
    feature: ["Notas técnicas", "e ", "atualizações."],
    question: "Notas de engenharia permanentes baseadas em commits verificados e provas de publicação, acompanhadas pelo fluxo dos projetos — lideradas pelo estado linguístico único do Au Jour Le Jour.",
    read: "Ler a nota", all: "Todas as notas", notes: "Notas técnicas", activity: "Atividade dos projetos",
    filter: "Filtrar as notas técnicas por projeto", any: "Todos os projetos"
  }
};

function links(items) {
  return `<div class="writing-links">${items.map(([url, label, arrow]) =>
    `<a href="${e(url)}">${e(label)} <span aria-hidden="true">${arrow}</span></a>`
  ).join("")}</div>`;
}

function cover(kind, [first, join, emphasis], text, actions, byline = "") {
  return `<div class="writing-cover">
        <div class="writing-cover-grid">
          <div class="writing-cover-copy">
            <h1>${e(first)} <br>${e(join)}<em>${e(emphasis)}</em></h1>
            <p>${e(text)}</p>
            ${links(actions)}${byline}
          </div>
          <img width="800" height="540" src="/media/atlas/journal-${kind}.svg" alt="" />
        </div>
      </div>`;
}

// About is enhanced in place on every build. Keep the four approved paragraphs
// intact and replace the complete marked opening on subsequent passes.
export function aboutOpening(lang, [identity, education, experience, practice]) {
  const copy = editions[lang];
  return `<!-- field-about:start -->
      ${cover("about", copy.profile, copy.bio, [
        ["mailto:atenkiang2019@gmail.com", copy.email, "↗"],
        ["https://github.com/Fuzzyslippers412", "GitHub", "↗"]
      ])}
      <section class="page-section about-intro">
        <div class="writing-journey">
          <h2>${e(copy.journey)}</h2>
          <p>${identity}</p>
          ${links([
            [localizedPath(lang, "/research/"), copy.research, "→"],
            [localizedPath(lang, "/projects/"), copy.projects, "→"]
          ])}
        </div>
        <dl class="writing-timeline">
          <div><dt>University of Pittsburgh &amp; School of Computer Science</dt><dd><p>${education}</p></dd></div>
          <div><dt>Siemens &amp; Google</dt><dd><p>${experience}</p></dd></div>
          <div><dt>TypeScript &amp; Python</dt><dd><p>${practice}</p></dd></div>
        </dl>
      </section>
      <section class="page-section" id="technology-and-craft">
        <h2>${e(copy.philosophyHeading)}</h2>
        ${copy.philosophy.map(paragraph => `<p>${e(paragraph)}</p>`).join("\n        ")}
      </section>
      <!-- field-about:end -->`;
}

export function updatesIntro(lang, notes, config) {
  const copy = editions[lang];
  const note = notes.find(item => item.slug === "2026-08-au-jour-localized-year-review");
  const date = note && new Intl.DateTimeFormat(config.locale, {
    dateStyle: "long", timeZone: "UTC"
  }).format(new Date(note.date));
  const hero = note ? cover("updates", copy.feature, copy.question, [
    [notePath(note.slug, lang), copy.read, "↗"], ["#notes", copy.all, "↓"]
  ], `<p class="field-byline">${e(note.source)}, <time datetime="${e(note.date.slice(0, 10))}">${e(date)}</time></p>`) :
    `<h1>${e(config.heading)}</h1>`;
  const projects = [...new Set(notes.map(note => note.source))].sort((a, b) => a.localeCompare(b, config.locale));
  const filter = `<select data-writing-filter aria-label="${e(copy.filter)}" aria-controls="note-list" hidden>
          <option value="">${e(copy.any)}</option>
          ${projects.map(name => `<option>${e(name)}</option>`).join("\n          ")}
        </select>`;
  return { hero, filter, heading: copy.notes, activity: copy.activity };
}
