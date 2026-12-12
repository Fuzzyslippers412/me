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
  "style.css", "styles/editorial-shell.css", "styles/editorial-landings.css",
  "styles/editorial-research.css", "styles/editorial-reading.css",
  "styles/four-project-home.css", "styles/kinfolio-source.css",
  "scripts/four-project-home.js", "scripts/kinfolio-source.js"
];

// English programming notes have no prefix; the Italian edition owns the other root routes.
function routeLanguage(route) {
  return route.match(/^\/(en|it|fr|pt)\//)?.[1] || (route.startsWith("/updates/") ? "en" : "it");
}

function expectedStyles(route) {
  const path = route.replace(/^\/(en|it|fr|pt)\//, "/");
  const type = ["/", "/about/"].includes(path) ? "landings" : path === "/research/" ? "research" : "reading";
  const styles = ["/style.css", "/styles/editorial-shell.css", "/styles/editorial-" + type + ".css"];
  if (path === "/") styles.push("/styles/four-project-home.css");
  if (path === "/projects/kinfolio/") styles.push("/styles/kinfolio-source.css");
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
  assert.deepEqual(stylesIn(await read("404.html", "utf8")), expectedStyles("/404.html"));
});

for (const lang of ["it", "en", "fr", "pt"]) {
  test(lang + ": static exhibits and source inspection are available before scripts run", async () => {
    const prefix = lang === "it" ? "" : lang + "/";
    const home = await read(prefix + "index.html", "utf8");
    const selectors = [...home.matchAll(/class="four-tab"[^>]*href="#([^"]+)"/g)].map(m => m[1]);
    assert.deepEqual(selectors, ["kinfolio", "door-notes", "theo-farm", "mudeca"]);
    for (const slug of selectors) {
      assert.ok(home.includes(`<article id="${slug}" class="four-panel" data-project="${slug}"`));
    }
    assert.ok(!home.includes("data-kf-source"));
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
      const styles = stylesIn(html);
      assert.deepEqual(styles, expectedStyles(route), route + " styles and cascade order");
      const path = route.replace(/^\/(en|it|fr|pt)\//, "/");
      for (const [scriptPath, expectedRoute] of [["four-project-home", "/"], ["kinfolio-source", "/projects/kinfolio/"]]) {
        const count = html.split('src="/scripts/' + scriptPath + '.js?').length - 1;
        assert.equal(count, path === expectedRoute ? 1 : 0, route + " / " + scriptPath);
      }
      assert.ok(!html.includes("/media/editorial/paper-study"), route + " still uses the retired artwork");
      for (const path of styles) assert.equal(publicFiles.get(path), path.slice(1), route + ": " + path);

      const slug = route.match(/\/projects\/([^/]+)\/$/)?.[1];
      const media = projects.find(project => project.slug === slug)?.media;
      const src = media?.src || "/media/editorial/social-" + lang + ".png";
      const alt = htmlAttribute(media?.alt[lang] || "Armel Tenkiang — " + locales[lang].role);
      assert.equal(publicFiles.get(src), src.slice(1), route + " share image allowlist");
      assert.equal(meta(html, "og:image", route), origin + src, route);
      assert.equal(meta(html, "twitter:image", route), origin + src, route);
      assert.equal(meta(html, "og:image:alt", route), alt, route);
      assert.equal(meta(html, "twitter:image:alt", route), alt, route);
      const [width, height] = await pngSize(src);
      assert.equal(meta(html, "og:image:width", route), String(width), route);
      assert.equal(meta(html, "og:image:height", route), String(height), route);
    }
  });
}
