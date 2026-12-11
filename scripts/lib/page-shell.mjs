import { languages, localizedPath, origin, escapeHtml as e } from "./editorial-content.mjs";

export function pageShell({ lang, route, title, description, main, schema, media }) {
  const url = origin + localizedPath(lang, route);
  const social = media?.src
    ? { url: new URL(media.src, origin).href, width: media.width, height: media.height, alt: media.alt || title }
    : { url: `${origin}/og-image.png`, width: 1200, height: 630, alt: title };
  const alternates = [...languages, "x-default"].map((code) => `<link rel="alternate" hreflang="${code}" href="${origin}${localizedPath(code === "x-default" ? "it" : code, route)}" />`).join("\n    ");
  const switcher = languages.map((code) => `<a${code === lang ? ' class="active"' : ""} href="${origin}${localizedPath(code, route)}" lang="${code}">${code.toUpperCase()}</a>`).join("\n        ");
  return `<!doctype html>
<html lang="${lang}">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${e(title)}</title>
    <meta name="description" content="${e(description)}" />
    <meta name="robots" content="index,follow,max-image-preview:large" />
    <link rel="canonical" href="${url}" />
    ${alternates}
    <meta property="og:type" content="article" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${e(title)}" />
    <meta property="og:description" content="${e(description)}" />
    <meta property="og:locale" content="${{ it: "it_IT", en: "en_US", fr: "fr_FR", pt: "pt_PT" }[lang]}" />
    <meta property="og:image" content="${e(social.url)}" />
    <meta property="og:image:width" content="${social.width}" />
    <meta property="og:image:height" content="${social.height}" />
    <meta property="og:image:alt" content="${e(social.alt)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${e(title)}" />
    <meta name="twitter:description" content="${e(description)}" />
    <meta name="twitter:image" content="${e(social.url)}" />
    <meta name="twitter:image:alt" content="${e(social.alt)}" />
    <link rel="stylesheet" href="/style.css?v=43" />
${schema ? `    <script type="application/ld+json">\n${JSON.stringify(schema, null, 2).replaceAll("<", "\\u003c")}\n    </script>` : ""}
  </head>
  <body>
    <header class="site-header">
      <a class="logo" href="${localizedPath(lang, "/")}">AT</a>
      <nav class="nav">
      </nav>
      <div class="lang-switch">
        ${switcher}
      </div>
    </header>
    <main id="main-content" class="page">
      ${main}
    </main>
    <footer class="site-footer">
    </footer>
  </body>
</html>
`;
}
