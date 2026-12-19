import { araduCover } from "../scripts/lib/aradu-zero.mjs";
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { previewFiles } from "../scripts/preview-site.mjs";

const root = new URL("../", import.meta.url);
const origin = "https://armeltenkiang.com";
const read = (file, encoding) => fs.readFile(new URL(file, root), encoding);
const sitemap = await read("sitemap.xml", "utf8");
const routes = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => new URL(m[1]).pathname);
const { projects } = JSON.parse(await read("data/projects.json", "utf8"));
const { locales } = JSON.parse(await read("data/editorial.json", "utf8"));
const publicFiles = await previewFiles();
const socialSizes = new Map();
const requiredAssets = [
  "styles/illustrated-index.css", "scripts/illustrated-index.js",
  "styles/illustrated-shell.css", "styles/illustrated-studies.css",
  "style.css", "styles/editorial-shell.css", "styles/editorial-landings.css",
  "styles/editorial-research.css", "styles/editorial-reading.css",
  "styles/four-project-home.css", "styles/kinfolio-source.css",
  "scripts/four-project-home.js", "scripts/kinfolio-source.js",
  "scripts/field-research.js", "scripts/field-writing.js", "scripts/field-recovery.js", "styles/field-writing.css",
  "styles/observatory.css", "scripts/observatory.js",
  "media/atlas/landscape.svg", "media/atlas/journal-kinfolio.svg",
  "media/atlas/journal-about.svg", "media/atlas/journal-updates.svg"
];

// English programming notes have no prefix; the Italian edition owns the other root routes.
function routeLanguage(route) {
  return route.match(/^\/(en|it|fr|pt)\//)?.[1] || (route.startsWith("/updates/") ? "en" : "it");
}

function expectedStyles(route) {
  const path = route.replace(/^\/(en|it|fr|pt)\//, "/");
  const base = ["/style.css", "/styles/editorial-shell.css"];
  if (path === "/projects/") return [...base, "/styles/illustrated-shell.css", "/styles/illustrated-index.css"];
  if (path.startsWith("/projects/") || path === "/research/galidima/") {
    if (path === "/projects/kinfolio/") base.push("/styles/kinfolio-source.css");
    const out = [...base, "/styles/illustrated-shell.css", "/styles/illustrated-studies.css"];
    if (path === "/projects/aradu-zero/") out.push("/styles/aradu-zero.css");
    return out;
  }
  const type = ["/", "/about/"].includes(path) ? "landings" : path === "/research/" ? "research" : "reading";
  const styles = ["/style.css", "/styles/editorial-shell.css", "/styles/editorial-" + type + ".css"];
  if (path === "/") styles.push("/styles/four-project-home.css");
  if (path === "/updates/" || path === "/about/") styles.push("/styles/field-writing.css");
  if (path === "/research/observatory/") styles.push("/styles/observatory.css");
  if (path === "/") styles.push("/styles/aradu-zero.css");
  return styles;
}

function stylesIn(html) {
  return [...html.matchAll(/<link rel="stylesheet" href="([^"]+)"/g)].map(m => new URL(m[1], origin).pathname);
}

function htmlAttribute(text) {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}

function meta(html, key, route) {
  const matches = [...html.matchAll(new RegExp('<meta (?:property|name)="' + key + '" content="([^"]*)"', "g"))];
  assert.equal(matches.length, 1, route + " must have exactly one " + key);
  return matches[0][1];
}

async function pngSize(path) {
  if (!socialSizes.has(path)) {
    const bytes = await read(path.slice(1));
    assert.equal(bytes.subarray(0, 8).toString("hex"), "89504e470d0a1a0a", path);
    assert.equal(bytes.subarray(12, 16).toString(), "IHDR", path);
    socialSizes.set(path, [bytes.readUInt32BE(16), bytes.readUInt32BE(20)]);
  }
  return socialSizes.get(path);
}

test("the editorial assets are public in preview and exist on disk", async () => {
  for (const file of requiredAssets) {
    assert.equal(publicFiles.get("/" + file), file, file);
    assert.ok((await fs.stat(new URL(file, root))).size > 0, file);
  }
  for (const lang of ["en", "fr", "it", "pt"]) {
    const file = "media/editorial/social-" + lang + ".png";
    assert.equal(publicFiles.get("/" + file), file, file);
    assert.deepEqual(await pngSize("/" + file), [1200, 630], file);
  }
  assert.ok((await read("og-image.png")).equals(await read("media/editorial/social-en.png")),
    "the legacy social image must match the English cover");
  const recovery = await read("404.html", "utf8");
  assert.equal(recovery.split('src="/scripts/field-recovery.js?').length - 1, 1);
  assert.deepEqual(stylesIn(recovery), expectedStyles("/404.html"));
  for (const lang of ["en", "fr", "it", "pt"]) {
    assert.equal(recovery.split('data-recovery-nav="' + lang + '"').length - 1, 1);
    assert.ok(recovery.includes('id="recovery-' + lang + '"'));
  }
});

for (const lang of ["it", "en", "fr", "pt"]) {
  test(lang + ": static exhibits and source inspection are available before scripts run", async () => {
    const prefix = lang === "it" ? "" : lang + "/";
    const home = await read(prefix + "index.html", "utf8");
    const selectors = [...home.matchAll(/class="four-tab[^"]*"[^>]*href="#([^"]+)"/g)].map(m => m[1]);
    assert.equal(selectors.length, projects.length + 1);
    assert.deepEqual(selectors.slice(0, 4), ["kinfolio", "door-notes", "aradu-zero", "mudeca"]);
    for (const slug of selectors) {
      assert.ok(home.includes(`<article id="${slug}" class="four-panel"`), `Missing panel for ${slug}`);
    }
    assert.ok(!home.includes("data-kf-source"));
    assert.ok(home.includes("/media/atlas/landscape.svg"));
    assert.ok(home.includes('class="four-track"'));
    const directory = await read(prefix + "projects/index.html", "utf8");
    const actions = (html, className) => [...html.matchAll(new RegExp('class="' + className + '" href="([^"]+)"', 'g'))].map(match => match[1]);
    const examples = actions(home, "four-action");
    assert.equal(examples.length, selectors.length);
    assert.ok(examples.some(url => /learn\?.*lesson=market-day/.test(url)));
    const directoryActions = new Set(actions(directory, "card-link try-source"));
    for (const url of examples.slice(0, 5)) {
      assert.ok(directoryActions.has(url), `Missing flagship action in directory: ${url}`);
    }
    assert.equal(directory.split('class="directory-thumbnail"').length - 1, projects.length + 1);
    const matrix = await read(prefix + "research/index.html", "utf8");
    assert.ok(matrix.includes('id="atlas-matrix"'));
    const topics = [...matrix.matchAll(/data-atlas-select="([^"]+)"/g)];
    assert.equal(topics.length, 5);
    for (const [,topic] of topics) {
      assert.ok(matrix.includes('id="focus-' + topic + '"'));
      assert.ok(matrix.includes('id="' + topic + '"'));
    }
    const study = await read(prefix + "projects/kinfolio/index.html", "utf8");
    const exhibit = study.indexOf("data-kf-source");
    assert.ok(exhibit > 0 && exhibit < study.indexOf('data-project-media="kinfolio"'));
    const fallback = study.match(/<details class="kf-fallback">([\s\S]*?)<\/details>/)?.[1];
    assert.ok(fallback, "No native source disclosure");
    for (const marker of ["<summary", "Mara Vale", "Mill Lane", "Bellwick", "1912", 'data-kf-choice="lead"', 'data-kf-choice="rejected"']) {
      assert.ok(fallback.includes(marker), marker);
    }
    assert.equal(fallback.includes('class="kf-translation"'), lang !== "en");
    assert.ok(study.includes('src="/media/projects/kinfolio-review.png"'));
  });

  test(lang + ": every canonical page uses its editorial layout and correct share image", async () => {
    const editionRoutes = routes.filter(route => routeLanguage(route) === lang);
    assert.ok(editionRoutes.length, "no canonical pages found");
    for (const route of editionRoutes) {
      const file = route.slice(1) + "index.html";
      assert.equal(publicFiles.get(route), file, route + " must resolve in preview");
      const html = await read(file, "utf8");
      assert.ok(html.includes('<html lang="' + lang + '"'), route + " language mismatch");
      assert.ok(html.includes('<link rel="canonical" href="' + origin + route + '"'), route + " canonical mismatch");
      assert.equal(html.split('class="atlas-locales"').length - 1, 1, route);
      assert.equal(meta(html, "theme-color", route), "#113E35", route);
      const styles = stylesIn(html);
      assert.deepEqual(styles, expectedStyles(route), route + " styles and cascade order");
      const path = route.replace(/^\/(en|it|fr|pt)\//, "/");
      for (const [scriptPath, expectedRoute] of [["illustrated-index", "/projects/"], ["four-project-home", "/"], ["kinfolio-source", "/projects/kinfolio/"], ["field-research", "/research/"], ["field-writing", "/updates/"], ["observatory", "/research/observatory/"]]) {
        const count = html.split('src="/scripts/' + scriptPath + '.js?').length - 1;
        assert.equal(count, path === expectedRoute ? 1 : 0, route + " / " + scriptPath);
      }
      assert.ok(!html.includes("/media/editorial/paper-study"), route + " still uses the retired artwork");
      for (const path of styles) assert.equal(publicFiles.get(path), path.slice(1), route + ": " + path);

      const article = /^\/(?:projects|research|updates)\/[^/]+\/$/.test(path);
      assert.equal(html.split('class="atlas-cover"').length - 1, Number(article), route + " article title");
      const slug = route.match(/\/projects\/([^/]+)\/$/)?.[1];
      const media = projects.find(project => project.slug === slug)?.media;
      const cover = slug === "aradu-zero" ? araduCover(lang) : null;
      const src = cover?.src || media?.src || "/media/editorial/social-" + lang + ".png";
      const alt = htmlAttribute(cover?.alt || media?.alt[lang] || "Armel Tenkiang — " + locales[lang].role);
      assert.equal(publicFiles.get(src), src.slice(1), route + " share image allowlist");
      assert.equal(meta(html, "og:image", route), origin + src, route);
      assert.equal(meta(html, "twitter:image", route), origin + src, route);
      assert.equal(meta(html, "og:image:alt", route), alt, route);
      assert.equal(meta(html, "twitter:image:alt", route), alt, route);
      const [width, height] = cover ? [1920, 1080] : await pngSize(src);
      assert.equal(meta(html, "og:image:width", route), String(width), route);
      assert.equal(meta(html, "og:image:height", route), String(height), route);
    }
  });
}
test("ARADU ZERO adds one feature outside the map and a localized, playable case study", async () => {
  const project = projects.find(p => p.slug === "aradu-zero");
  assert.ok(project && project.pageContent);
  assert.equal(publicFiles.get("/scripts/aradu-zero.js"), "scripts/aradu-zero.js");
  for (const lang of ["en", "fr", "it", "pt"]) {
    const prefix = lang === "it" ? "/" : `/${lang}/`;
    const route = prefix + "projects/aradu-zero/";
    const home = await read(prefix.slice(1) + "index.html", "utf8");
    const article = await read(route.slice(1) + "index.html", "utf8");
    assert.ok(routes.includes(route));
    assert.equal(home.split('id="aradu-zero"').length - 1, 1);
    assert.ok(home.includes(`href="${route}"`));
    assert.ok(article.includes('id="gameplay"'));
    assert.ok(article.includes('"applicationCategory": "GameApplication"'));
    assert.ok(!article.includes('"operatingSystem": "Web"'));
    assert.ok(article.includes('id="cast-title"'));
    assert.ok(article.includes('href="https://merch.araduzero.com/#compare"'));
    assert.equal(article.split('href="https://araduzero.com/shorts/').length - 1, 7);
    assert.equal(article.split('href="https://araduzero.com/game/#roblox-').length - 1, 4);
    assert.ok(article.includes('you-picked-up.jpg'));
    assert.ok(article.includes('04:33'));
    assert.equal(article.split('href="https://araduzero.com/watch/').length - 1, 7);
    assert.ok(article.includes('href="#episodes"') && article.includes('id="episodes"'));
    assert.ok(article.includes('05:00') && article.includes('03:12'));
    assert.ok(article.includes(lang === "en" ? "1.37 ms" : "1,37 ms"));
    assert.ok(article.includes('120 Hz'));
    for (const path of ["watch/put-me-through/", "watch/accounted-for/", "watch/already-checked-in/", "watch/shutdown/", "cast/jauro/", "cast/fadi/", "cast/nformi/"]) {
      assert.ok(article.includes(`href="${project.site}${path}"`), path);
    }
    assert.equal(project.site, "https://araduzero.com/");
    for (const part of ["watch/the-last-human-things/", "watch/two-taps/", "watch/you-picked-up/", "shorts/you-were-already-here/", "game/#teleport", "game/#roblox-harmattan", "merch/", "cast/", "cast/aradu/", "cast/harmattan/", "cast/modibo/", "cast/ona/", "cast/harlem/", "game/#aradu-vs-colossus", "game/#game-trailer"]) {
      assert.ok(article.includes(`href="${project.site}${part}"`), part);
    }
    for (const document of [article]) {
      assert.equal(document.split('src="/scripts/aradu-zero.js?').length - 1, 1);
      assert.match(document, /<video controls playsinline preload="none"/);
      assert.doesNotMatch(document, /<video[^>]*autoplay/i);
      const captions = [...document.matchAll(/<track kind="captions" srclang="([^"]+)"[^>]*>/g)];
      assert.equal(captions.length, 4);
      assert.deepEqual(captions.filter(([tag]) => tag.includes(" default")).map(([,code]) => code), [lang]);
      for (const [,url] of document.matchAll(/(?:src|poster)="(\/media\/aradu-zero\/[^"]+)"/g)) {
        assert.ok(publicFiles.has(url), url);
        assert.ok((await fs.stat(new URL(publicFiles.get(url), root))).size > 0, url);
      }
    }
    const cues = async code => (await read(`media/aradu-zero/gameplay-teaser.${code}.vtt`, "utf8")).match(/^.*-->.*$/gm);
    const timing = await cues(lang);
    assert.equal(timing.length, 11);
    assert.deepEqual(timing, await cues("en"));
  }
});

test("ARADU ZERO links to the measured Harbor comparison and back in each language", async () => {
  const { notes } = JSON.parse(await read("data/research-notes.json", "utf8"));
  const note = notes.find(n => n.slug === "aradu-zero-harbor");
  assert.equal(note.project, "aradu-zero");
  for (const lang of ["it", "en", "fr", "pt"]) {
    const prefix = lang === "it" ? "/" : `/${lang}/`;
    const project = prefix + "projects/aradu-zero/";
    const article = prefix + "research/aradu-zero-harbor/";
    const page = await read(project.slice(1) + "index.html", "utf8");
    const html = await read(article.slice(1) + "index.html", "utf8");
    const index = await read(prefix.slice(1) + "research/index.html", "utf8");
    assert.ok(routes.includes(article));
    const excerpt = page.split('id="aradu-zero-harbor"')[1]?.split("</section>")[0];
    assert.ok(excerpt?.includes(`href="${article}"`), lang);
    assert.ok(index.includes(`href="${article}"><small>ARADU ZERO</small>`), lang);
    assert.ok(html.includes(`href="${project}"`));
    assert.ok(html.includes(`"@id": "${origin}/#project-aradu-zero"`));
    const scope = html.split('class="page-section evidence-scope"')[1].split("</section>")[0];
    assert.ok(scope.includes(note.locales[lang].scope) && scope.includes("ARADU ZERO"));
    assert.equal(html.split('id="harbor-caption"').length - 1, 1);
    const peak = lang === "en" ? "16.33 m · 5.33 s" : "16,33 m · 5,33 s";
    assert.ok(html.includes(`<title id="harbor-peak">${peak}</title>`));
    assert.equal(html.match(/<polyline points="([^"]+)"/)[1].split(" ").length, 15);
    assert.doesNotMatch(html, /\/Users\/|pkg-port|\.cpp\b|\.log\b/);
  }
});

test("ARADU ZERO links to the MacDemo41 verification note and back in each language", async () => {
  const { notes } = JSON.parse(await read("data/research-notes.json", "utf8"));
  const note = notes.find(n => n.slug === "aradu-zero-verification");
  assert.equal(note.project, "aradu-zero");
  for (const lang of ["it", "en", "fr", "pt"]) {
    const prefix = lang === "it" ? "/" : `/${lang}/`;
    const project = prefix + "projects/aradu-zero/";
    const article = prefix + "research/aradu-zero-verification/";
    const page = await read(project.slice(1) + "index.html", "utf8");
    const html = await read(article.slice(1) + "index.html", "utf8");
    const index = await read(prefix.slice(1) + "research/index.html", "utf8");
    assert.ok(routes.includes(article), article);
    const excerpt = page.split('id="aradu-zero-verification"')[1]?.split("</section>")[0];
    assert.ok(excerpt?.includes(`href="${article}"`), lang);
    assert.ok(index.includes(`href="${article}"><small>ARADU ZERO</small>`), lang);
    assert.ok(html.includes(`href="${project}"`));
    assert.ok(html.includes(`"@id": "${origin}/#project-aradu-zero"`));
    const scope = html.split('class="page-section evidence-scope"')[1].split("</section>")[0];
    assert.ok(scope.includes(note.locales[lang].scope) && scope.includes("ARADU ZERO"));
    assert.ok(html.includes(lang === "en" ? "14.31 ms" : "14,31 ms"));
    assert.doesNotMatch(html, /\/Users\/|pkg-port|\.cpp\b|\.log\b/);
  }
});
