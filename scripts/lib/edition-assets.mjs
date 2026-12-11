export const editionStyles = [
  "styles/editorial-shell.css",
  "styles/editorial-landings.css",
  "styles/editorial-research.css",
  "styles/editorial-reading.css"
];

export const editionArtwork = [
  "media/editorial/paper-study.webp",
  "media/editorial/paper-study-small.webp"
];

export const editionSocialCovers = Object.fromEntries(
  ["it", "en", "fr", "pt"].map(lang => [lang, `media/editorial/social-${lang}.png`])
);

export function stylesForRoute(route, config) {
  const [shell, landings, research, reading] = editionStyles;
  if (route === config.home || route === config.about) return [shell, landings];
  return [shell, route === config.research ? research : reading];
}
