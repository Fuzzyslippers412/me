import { readData, localizedPath, escapeHtml as e, contentDigest, languages } from "./editorial-content.mjs";
const projectNames = new Map((await readData("projects")).projects.map(p => [p.slug, p.name]));
export function researchProjectName(note) {
  if (!projectNames.has(note.project)) throw new Error("Unknown research project " + note.project);
  return projectNames.get(note.project);
}

export const researchNotes = (await readData("research-notes")).notes;
export const researchNotePath = (slug, lang) => localizedPath(lang, `/research/${slug}/`);

export function validateResearchNotes(notes, review) {
  const seen = new Set();
  for (const note of notes) {
    if (!/^[a-z0-9-]+$/.test(note.slug) || seen.has(note.slug)) throw new Error("Invalid or duplicate research slug");
    seen.add(note.slug);
    for (const lang of languages) {
      const copy = note.locales[lang];
      if (!copy?.title || !copy.summary || copy.sections?.length !== note.locales.en.sections.length) throw new Error(`${note.slug}/${lang}: missing research translation`);
      if (note.locales.en.scope && !copy.scope?.trim()) throw new Error(`${note.slug}/${lang}: missing evidence scope`);
      copy.sections.forEach((section, i) => {
        if (note.locales.en.sections[i].caption && !section.caption?.trim()) throw new Error(`${note.slug}/${lang}: missing figure caption`);
        if (!section.heading || section.paragraphs?.length !== note.locales.en.sections[i].paragraphs.length || section.paragraphs.some((p) => !p.trim())) throw new Error(`${note.slug}/${lang}: incomplete research section`);
      });
      if (lang !== "en" && review[`note:${note.slug}`]?.[lang] !== contentDigest({ ...note, locales: note.locales.en })) throw new Error(`${note.slug}/${lang}: stale research translation`);
    }
  }
}

export function renderResearchNotes(lang, project) {
  const items = researchNotes.filter((note) => !project || note.project === project);
  if (!items.length) return "";
  return `<ol class="technical-notes">${items.map((note) => `<li><a href="${researchNotePath(note.slug, lang)}"><span>${e(note.locales[lang].title)}</span><small>${e(researchProjectName(note))}</small></a></li>`).join("")}</ol>`;
}

export const scopeCopy = {
  it: { label: "Nota tecnica", source: "Queste osservazioni riguardano lo stato del codice di Home al 27 ottobre 2026 e i risultati di test e compilazione locali. Non ho ancora validato il client su una TV fisica né pubblicato un servizio aperto.", door: "Queste osservazioni descrivono il modello dati e le regole di citazione implementati in Door Notes. Gli esempi pubblici mostrano percorsi documentati e collegamenti aperti senza certificare storie lavorative individuali.", project: "Contesto del progetto", author: "Nota di", related: "Altre note", sourceLink: "Metodo e fonti di Door Notes" },
  en: { label: "Technical note", source: "These observations come from the 27 October 2026 Home source tree and local build and test runs. I have not yet validated the client on a physical television or released it as a public service.", door: "These observations describe the data model and citation rules built into Door Notes. Public examples separate documented episodes from open links without certifying individual careers.", project: "Project context", author: "Note by", related: "Further notes", sourceLink: "Door Notes methodology and sources" },
  fr: { label: "Note technique", source: "Ces observations portent sur le code de Home au 27 octobre 2026 et sur des résultats locaux de compilation et de tests. Je n’ai pas encore validé le client sur un téléviseur physique ni ouvert de service public.", door: "Ces observations décrivent le modèle de données et les règles de citation intégrés à Door Notes. Les exemples publics distinguent les étapes documentées des liens ouverts sans certifier de parcours individuel.", project: "Contexte du projet", author: "Note de", related: "Autres notes", sourceLink: "Méthode et sources de Door Notes" },
  pt: { label: "Nota técnica", source: "Estas observações dizem respeito ao código de Home a 27 de outubro de 2026 e aos resultados locais de compilação e testes. Ainda não validei o cliente num televisor físico nem lancei um serviço público.", door: "Estas observações descrevem o modelo de dados e as regras de citação implementados no Door Notes. Os exemplos públicos separam episódios documentados de ligações em aberto sem certificar percursos individuais.", project: "Contexto do projeto", author: "Nota de", related: "Outras notas", sourceLink: "Método e fontes de Door Notes" }
};
