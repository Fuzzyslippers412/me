import { araduFeature } from "./aradu-zero.mjs";
import { editorial, publicProjectSite, readData } from "./editorial-content.mjs";
import { renderResearchNotes } from "./research-notes.mjs";
export const selectedProjects = editorial.selectedProjects;
const exhibitEditions = await readData("home-exhibits");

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
  it: "Osservatorio sulla Trasformazione IA",
  en: "AI Transformation Observatory",
  fr: "Observatoire de la Transformation IA",
  pt: "Observatório da Transformação IA"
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

function renderExhibitTab(project, edition) {
  const { slug } = project;
  const name = slug === "mudeca" ? "MUDECA" : project.name;
  return `<a class="four-tab" id="tab-${slug}" href="#${slug}" data-panel="${slug}">
        <span class="four-tab-label">${escape(name)} <span class="four-choice" aria-hidden="true">↓</span></span>
        <span class="four-topic">${escape(edition[slug].topic)}</span>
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

function renderExhibitPanel(project, lang, config) {
  const { slug } = project;
  const { copy, status, url, media, action } = exhibitInfo(project, lang, config);
  const resources = renderProjectLinks(project, lang, { className: "four-resource" });
  const aside = project.feature ? renderFeatureAside(project, lang) : "";
  return `<article id="${slug}" class="four-panel" data-project="${slug}" data-state="${escape(project.status.toLowerCase())}" aria-labelledby="story-${slug}">
        <div class="four-panel-copy">
          <div class="four-rubric"><h3 id="story-${slug}"><a href="${url}">${escape(project.name)}</a></h3><span>${escape(status)}</span></div>
          <p class="four-example">${escape(copy.detail)}</p>
          <div class="four-links"><a class="four-action" href="${escape(action)}">${escape(copy.action)}</a><a class="four-study" href="${url}">${editionCopy[lang].study} <span aria-hidden="true">→</span></a></div>
          <details class="four-resources"><summary>${editionCopy[lang].links}</summary>
            <p>${escape(project.summary[lang])}</p>
            <div class="four-links">${resources}</div>${aside}
          </details>
        </div>
        ${renderProjectMedia(project, lang, "exhibit", media)}
      </article>`;
}

export function renderPersonalHome(html, { lang, config, projectData }) {
  const text = homeCopy(lang);
  const edition = exhibitEditions[lang];
  const projects = selectedProjects.map((slug) => projectData.projects.find((project) => project.slug === slug));
  if (projects.some((project) => !project?.summary?.[lang])) throw new Error(`Missing selected-project content for ${lang}`);
  const updates = html.match(/<section class="updates"[\s\S]*?<\/section>/)?.[0];
  const stats = [...html.matchAll(/<p class="section-note"[^>]*>[\s\S]*?<\/p>/g)].find(([paragraph]) => paragraph.includes("data-github-contribs"))?.[0];
  if (!updates || !stats) throw new Error(`Missing activity fallback in ${lang} homepage`);
  const articleUrl = `${config.research}galidima/`;
  const home = projectData.projects.find((project) => project.slug === "home");
  const auJour = projectData.projects.find((project) => project.slug === "au-jour-le-jour");
  if (!home?.summary?.[lang] || !auJour?.summary?.[lang]) throw new Error(`Missing engineering-project content for ${lang}`);
  const engineeringDetails = text.engineeringDetails || {};
  const main = `<main id="main-content">
      <section class="introduction" id="home">
        <div class="field-layout">
          <div class="four-masthead">
            <h1>Armel <em>Tenkiang</em></h1>
            <p class="four-role">${escape(text.role)}</p>
            <p class="four-statement">${escape(edition.deck)}</p>
            <a class="four-index" href="${config.projects}">${escape(text.index)} <span aria-hidden="true">→</span></a>
          </div>
          <div class="four-gallery" role="group" aria-label="${escape(edition.choose)}">
            <img src="/media/atlas/landscape.svg" width="860" height="512" alt="${escape(edition.landscape)}" fetchpriority="high" />
            ${projects.map((project) => renderExhibitTab(project, edition)).join("\n")}
          </div>
        </div>
      </section>

      <section class="selected-work" id="projects" aria-labelledby="selected-work-title">
        <h2 id="selected-work-title">${escape(edition.heading)}</h2>
        <div class="four-details">${projects.map((project) => renderExhibitPanel(project, lang, config)).join("\n")}</div>
        <a class="four-index" href="${config.projects}">${escape(text.index)} <span aria-hidden="true">→</span></a>
      </section>

      <section class="research-interlude" id="engineering" aria-labelledby="engineering-title">
        <div class="research-copy">
          <h2 id="engineering-title">${escape(text.engineering)}</h2>
          <div class="engineering-grid">
            <article class="engineering-card"><span class="tag">${text.statuses[home.status] || escape(home.status)}</span><h3><a href="${config.projects}home/">Home</a></h3><p>${escape(engineeringDetails.home || home.summary[lang])}</p></article>
            <article class="engineering-card"><span class="tag">${text.galidimaLabel}</span><h3><a href="${articleUrl}">Galidima</a></h3><p>${escape(engineeringDetails.galidima || text.galidimaDescription)}</p></article>
            <article class="engineering-card"><span class="tag">${text.statuses[auJour.status] || escape(auJour.status)}</span><h3><a href="${config.projects}au-jour-le-jour/">Au Jour Le Jour</a></h3><p>${escape(engineeringDetails.auJourLeJour || auJour.summary[lang])}</p></article>
          </div>
        </div>
      </section>

      ${araduFeature(lang, config.projects)}

      <section class="atlas-reflection" aria-labelledby="reflection-title">
        <div class="research-copy">
          <div class="four-research">
            <div><h2 id="reflection-title">${escape(edition.question)}</h2><p>${escape(edition.prompt)}</p></div>
            <div class="four-research-links">
              <a class="four-index" href="${config.research}observatory/">${escape(observatoryLabels[lang])} <span aria-hidden="true">→</span></a>
              <a class="four-index" href="${config.research}">${escape(edition.atlas)} <span aria-hidden="true">→</span></a>
            </div>
          </div>
          <div class="engineering-notes"><h3>${text.related}</h3>${renderResearchNotes(lang)}</div>
        </div>
      </section>

      ${updates.replace(/\s*<a class="updates-archive"[^>]*>[\s\S]*?<\/a>/g, "").replace(/\s*<details class="activity-stats">[\s\S]*?<\/details>/g, "").replace("</section>", `  <a class="updates-archive" href="${config.updates}">${text.archive}</a>\n        <details class="activity-stats"><summary>${text.activity}</summary>${stats}</details>\n      </section>`)}

      <section class="listening" id="listening" aria-labelledby="listening-title">
        <div class="listening-intro"><h2 id="listening-title">${text.listening}</h2><p>${text.music}</p></div>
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
