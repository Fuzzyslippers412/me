import { araduCaseHeader } from "./aradu-zero.mjs";
import { editorial, escapeHtml as e } from "./editorial-content.mjs";
import { directoryGroups } from "./illustrated-index.mjs";
import { studyArt } from "./study-art.mjs";
import { studyCopy } from "./study-copy.mjs";

const region = (key, content) => `<!-- presentation:${key}:start -->${content}<!-- presentation:${key}:end -->`;

function studyNav(slug, { lang, config, projectData }) {
  const groups = directoryGroups(projectData);
  const projects = groups.flat();
  const index = projects.findIndex(p => p.slug === slug);
  if (index < 0) throw new Error("Unlisted project " + slug);
  const label = e(editorial.locales[lang].index);
  const link = (offset, direction, caption) => {
    const item = projects[(index + offset + projects.length) % projects.length];
    const root = item.slug === "galidima" ? config.research : config.projects;
    const art = studyArt(item.slug, lang).replace('loading="eager"', 'loading="lazy"');
    return `<a href="${root}${item.slug}/" rel="${direction}">
          <span aria-hidden="true">${art}</span>
          <span><small>${e(caption)}</small>${e(item.name)}</span>
        </a>`;
  };
  return `<nav class="study-nav" aria-label="${label}">
        ${link(-1, "prev", studyCopy[lang].previous)}
        <a href="${config.projects}">${label}</a>
        ${link(1, "next", studyCopy[lang].next)}
      </nav>`;
}

export function frameReading(html, context) {
  const { lang, route, config, project } = context;
  if (!project && !(route !== config.research && route.startsWith(config.research)) && !html.includes('class="update-note-view"')) return html;
  const slug = project?.slug || (route === config.research + "galidima/" ? "galidima" : "");
  // Build the wrappers last so the original byline, links and headings remain source data.
  const attribute = slug ? ` data-study="${e(slug)}"` : "";
  const open = region("cover-open", `<div class="atlas-cover"><div class="atlas-heading"${attribute}>`);
  const graphic = slug ? `<div class="atlas-visual">${studyArt(slug, lang)}</div>` : "";
  const close = region("cover-close", `</div>${graphic}</div>`);
  if (slug) {
    const intro = slug === "aradu-zero" ? araduCaseHeader(lang).title
      : `<p class="atlas-intro">${e(studyCopy[lang].titles[slug])}</p>`;
    html = html.replace("</h1>", "</h1>" + region("cover-title", intro));
    html = html.replace(/\s*<\/main>/, end => region("study-nav", studyNav(slug, context)) + end);
  }
  const end = /<p class="page-byline">[\s\S]*?<\/p>(?:\s*<div class="(?:cta|atlas-actions)">[\s\S]*?<\/div>)?/;
  if (!end.test(html)) throw new Error(`Missing article byline for ${route}`);
  return html.replace(/<main\b[^>]*>/, block => block + open).replace(end, block => block + close);
}
