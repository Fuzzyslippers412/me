export const editionStyles = [
  "styles/editorial-shell.css",
  "styles/editorial-landings.css",
  "styles/editorial-research.css",
  "styles/editorial-reading.css",
  "styles/four-project-home.css",
  "styles/kinfolio-source.css",
  "styles/field-writing.css",
  "styles/aradu-zero.css",
  "styles/illustrated-index.css",
  "styles/illustrated-shell.css",
  "styles/illustrated-studies.css",
  "styles/observatory.css"
];

export const editionScripts = ["scripts/four-project-home.js", "scripts/kinfolio-source.js", "scripts/field-research.js", "scripts/field-writing.js", "scripts/field-recovery.js", "scripts/aradu-zero.js", "scripts/illustrated-index.js", "scripts/observatory.js"];

export const atlasImages = ["landscape", "journal-about", "journal-kinfolio", "journal-updates"]
  .map(name => `media/atlas/${name}.svg`);

export const editionSocialCovers = Object.fromEntries(
  ["it", "en", "fr", "pt"].map(lang => [lang, `media/editorial/social-${lang}.png`])
);

export function isStudy(route, config) {
  return (route.startsWith(config.projects) && route !== config.projects) || route === config.research + "galidima/";
}

export function stylesForRoute(route, config) {
  const [shell, landings, research, reading, home, kinfolio, writing, aradu, directory, paper, studies, observatory] = editionStyles;
  if (route === config.projects) return [shell, paper, directory];
  if (route === config.research + "observatory/") return [shell, reading, observatory];
  if (isStudy(route, config)) {
    const styles = [shell];
    if (route === config.projects + "kinfolio/") styles.push(kinfolio);
    const out = [...styles, paper, studies];
    if (route === config.projects + "aradu-zero/") out.push(aradu);
    return out;
  }
  if (route === config.home) return [shell, landings, home, aradu];
  if (route === config.about) return [shell, landings, writing];
  if (route === config.updates) return [shell, reading, writing];
  return [shell, route === config.research ? research : reading];
}

export function scriptsForRoute(route, config) {
  const [home, kinfolio, research, writing, recovery, aradu, directory, observatory] = editionScripts;
  if (route === config.projects) return [directory];
  if (route === config.research + "observatory/") return [observatory];
  if (route === config.home) return [home, aradu];
  if (route === config.projects + "kinfolio/") return [kinfolio];
  if (route === config.projects + "aradu-zero/") return [aradu];
  if (route === config.research) return [research];
  if (route === config.updates) return [writing];
  if (route === "/404.html") return [recovery];
  return [];
}
