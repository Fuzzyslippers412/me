export const editionStyles = [
  "styles/editorial-shell.css",
  "styles/editorial-landings.css",
  "styles/editorial-research.css",
  "styles/editorial-reading.css",
  "styles/four-project-home.css",
  "styles/kinfolio-source.css"
];

export const editionScripts = ["scripts/four-project-home.js", "scripts/kinfolio-source.js"];

export const editionSocialCovers = Object.fromEntries(
  ["it", "en", "fr", "pt"].map(lang => [lang, `media/editorial/social-${lang}.png`])
);

export function stylesForRoute(route, config) {
  const [shell, landings, research, reading, home, kinfolio] = editionStyles;
  if (route === config.home) return [shell, landings, home];
  if (route === config.about) return [shell, landings];
  if (route === config.projects + "kinfolio/") return [shell, reading, kinfolio];
  return [shell, route === config.research ? research : reading];
}

export function scriptForRoute(route, config) {
  if (route === config.home) return editionScripts[0];
  if (route === config.projects + "kinfolio/") return editionScripts[1];
  return null;
}
