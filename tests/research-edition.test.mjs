import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";

const root = new URL("../", import.meta.url);
const projects = { Kinfolio: "projects/kinfolio/", "Door Notes": "projects/door-notes/", Home: "projects/home/", Galidima: "research/galidima/", "ARADU ZERO": "projects/aradu-zero/" };
const topics = ["changing-evidence", "local-state", "private-state", "bounded-context", "local-inference"];

for (const lang of ["it", "en", "fr", "pt"]) {
  test(lang + ": research matrix links match their topic and language", async () => {
    const prefix = lang === "it" ? "/" : "/" + lang + "/";
    const html = await fs.readFile(new URL("." + prefix + "research/index.html", root), "utf8");
    const matrix = html.match(/<div class="research-matrix">([\s\S]*?)<\/table>/)?.[1];
    assert.ok(matrix, "Missing research matrix");
    assert.equal((html.match(/id="atlas-matrix"/g) || []).length, 1, "Stable matrix link");
    assert.ok(matrix.includes('<table id="atlas-matrix">'));
    assert.match(matrix, /<caption>[^<]+<\/caption>/);
    assert.equal((matrix.match(/<th scope="row">/g) || []).length, topics.length);
    for (const topic of topics) {
      const row = matrix.match(new RegExp('<tr><th scope="row"><a href="#' + topic + '"[\\s\\S]*?<\\/tr>'))[0];
      const section = html.match(new RegExp('<section class="research-item" id="' + topic + '"[\\s\\S]*?<\\/section>'))[0];
      const links = [...row.matchAll(/<a class="research-relation" href="([^"]+)" aria-label="([^"]+)"/g)];
      for (const [name, path] of Object.entries(projects)) {
        assert.equal(links.some((m) => m[1] === prefix + path && m[2].endsWith(" — " + name)), section.includes('href="' + prefix + path + '"'), topic + " — " + name);
      }
      assert.equal(links.length, [...section.matchAll(/href="([^"]+)"/g)].filter((m) => Object.values(projects).some((path) => m[1] === prefix + path)).length);
    }
    for (const path of Object.values(projects)) assert.ok(matrix.includes('href="' + prefix + path + '"'), path);
    for (let id = 1; id <= 8; id++) assert.equal((html.match(new RegExp(' id="section-' + id + '"', 'g')) || []).length, 1);
    assert.ok(html.includes('class="research-note-link" href="' + prefix + 'research/research-leads-and-evidence/"'));
    assert.ok(html.indexOf('class="research-matrix"') < html.indexOf('class="research-index-header"'));
  });
}
