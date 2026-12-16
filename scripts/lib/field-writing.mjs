import { escapeHtml as e, localizedPath } from "./editorial-content.mjs";
import { notePath } from "./update-locales.mjs";

const editions = {
  en: {
    profile: ["From biology", "to ", "computing"],
    bio: "My early work took me from assay engineering at Siemens to software engineering at Google. Today I build software that lets people check a finding against the records behind it.",
    email: "Email me", journey: "My path into software", research: "Explore the research atlas", projects: "See the projects",
    feature: ["One game,", "", "one link."],
    question: "Players use one link to find their weekly football match. What happens when the server goes offline?",
    read: "Read the field note", all: "All notes", notes: "Technical notes", activity: "Project activity",
    filter: "Filter technical notes by project", any: "All projects"
  },
  it: {
    profile: ["Dalla biologia", "", "all’informatica"],
    bio: "Ho lavorato allo sviluppo di saggi analitici in Siemens e poi come ingegnere del software in Google. Oggi creo strumenti che permettono di verificare un risultato risalendo ai documenti di partenza.",
    email: "Scrivimi", journey: "Il mio percorso nell’informatica", research: "Esplora l’atlante della ricerca", projects: "Vedi i progetti",
    feature: ["Una partita,", "", "un link."],
    question: "Per ritrovarsi alla partita di calcio settimanale, i giocatori usano un solo link. Che cosa succede se il server va offline?",
    read: "Leggi la nota", all: "Tutte le note", notes: "Note tecniche", activity: "Attività dei progetti",
    filter: "Filtra le note tecniche per progetto", any: "Tutti i progetti"
  },
  fr: {
    profile: ["De la biologie", "", "à l’informatique"],
    bio: "J’ai travaillé sur les essais analytiques chez Siemens, puis comme ingénieur logiciel chez Google. Aujourd’hui, je crée des outils qui permettent de vérifier un résultat en remontant aux documents d’origine.",
    email: "M’écrire", journey: "Mon parcours en informatique", research: "Explorer l’atlas de la recherche", projects: "Voir les projets",
    feature: ["Un match,", "", "un lien."],
    question: "Les joueurs utilisent un seul lien pour retrouver leur match de foot hebdomadaire. Que se passe-t-il si le serveur tombe en panne ?",
    read: "Lire la note", all: "Toutes les notes", notes: "Notes techniques", activity: "Activité des projets",
    filter: "Filtrer les notes techniques par projet", any: "Tous les projets"
  },
  pt: {
    profile: ["Da biologia", "", "à informática"],
    bio: "Trabalhei no desenvolvimento de ensaios analíticos na Siemens e depois em engenharia de software na Google. Hoje crio ferramentas que permitem verificar um resultado consultando os registos que lhe deram origem.",
    email: "Enviar email", journey: "O meu percurso na informática", research: "Explorar o atlas de investigação", projects: "Ver os projetos",
    feature: ["Um jogo,", "", "uma ligação."],
    question: "Os jogadores usam uma única ligação para encontrar o jogo de futebol da semana. O que acontece se o servidor ficar indisponível?",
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
          <div><dt>University of Pittsburgh &amp; Carnegie Mellon</dt><dd><p>${education}</p></dd></div>
          <div><dt>Siemens &amp; Google</dt><dd><p>${experience}</p></dd></div>
          <div><dt>TypeScript &amp; Python</dt><dd><p>${practice}</p></dd></div>
        </dl>
      </section>
      <!-- field-about:end -->`;
}

export function updatesIntro(lang, notes, config) {
  const copy = editions[lang];
  const note = notes.find(item => item.slug === "2026-07-liga-offline-links");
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
