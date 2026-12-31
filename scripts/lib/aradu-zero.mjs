const base = "/media/aradu-zero/";
const cast = [
  ["aradu", "issa", "Aradu"],
  ["harmattan", "dean-owens", "Harmattan"],
  ["modibo", "hugh", "Modibo"],
  ["ona", "tony", "Ona"],
  ["harlem", "harlem", "Harlem"],
  ["jauro", "noor", "Jauro"],
  ["ndongo", "fadi", "Ndongo"],
  ["nformi", "loic", "Nformi"]
];
const tracks = { en: "English", fr: "Français", it: "Italiano", pt: "Português" };
export const araduAssets = [
  "issa-arc.webp", "issa-mane.webp", "issa-vs-colossus.webp", "two-taps.jpg", "you-picked-up.jpg", "the-last-human-things.jpg",
  "put-me-through.jpg", "accounted-for.jpg", "already-checked-in.jpg", "shutdown.jpg",
  "gameplay-teaser.webp", "gameplay-teaser-720.mp4",
  ...Object.keys(tracks).map(code => `gameplay-teaser.${code}.vtt`),
  ...cast.map(([, file]) => `cast/${file}.webp`)
].map(file => base.slice(1) + file);

// The full videos stream from the series site. Keep this index usable without JavaScript.
const clips = {
  shorts: [
    ["shorts/you-were-already-here/", "You Were Already Here", "01:35"],
    ["shorts/the-invitation/", "The Invitation", "01:58"],
    ["shorts/game-over/", "Game Over", "02:00"],
    ["shorts/the-second-call/", "The Second Call", "01:00"],
    ["shorts/dont-answer-me/", "Don’t Answer Me", "01:09"],
    ["shorts/the-fifth-star/", "The Fifth Star", "01:27"],
    ["shorts/half-a-beat/", "Half a Beat", "01:36"],
  ],
  pc: [
    ["game/#teleport", "Mark &amp; Strike", "00:14"],
    ["game/#linked", "Linked Escape", "00:20"],
    ["game/#nightfall", "Nightfall", "00:35"],
    ["game/#harmattan-skyfall-cut", "Skyfall Cut", "00:35"],
    ["game/#aradu-thunder-mane", "Thunder Mane", "00:35"],
    ["game/#harmattan-crosswind", "Crosswind", "00:13"],
    ["game/#eye-of-the-storm", "Eye of the Storm", "00:16"],
    ["game/#lightning-duel", "Lightning Duel", "00:09"],
    ["game/#black-horizon", "Black Horizon", "01:00"],
    ["game/#aradu-vs-colossus", "Aradu vs. Colossus", "00:13"],
  ],
  roblox: [
    ["game/#roblox-aradu", "Aradu", "00:45"],
    ["game/#roblox-harmattan", "Harmattan", "00:45"],
    ["game/#roblox-ona-harlem", "Ona + Harlem", "00:45"],
    ["game/#roblox-modibo", "Modibo", "00:45"],
    ["game/#roblox-jauro", "Jauro", "00:45"],
    ["game/#roblox-nformi", "Nformi", "00:45"],
    ["game/#roblox-kivuli", "Kivuli", "00:45"],
    ["game/#roblox-mawj", "Mawj", "00:45"],
  ],
};

const editions = {
  en: {
    label: "Gwintara Studios, Creative computing", study: "Read the case study", watch: "Start Part 5",
    pitch: "At City Hall, a clerk is listed as present. Outside, her daughter is putting up missing-person posters.",
    shorts: "Short films", pc: "Development PC gameplay", roblox: "Roblox character guides",
    collection: "Explore the collection", compare: "Compare the designs", radio: "Listen to ARADU Radio",
    trailer: "Gameplay trailer", play: "Watch gameplay", close: "Close video",
    status: "Live on Roblox, PC in development", title: "Input timing and replay in Unreal Engine", hub: "Animated series", chapter: "Chapter",
    series: "Animated series", part: "Part", audio: "in English", cast: "Meet the cast", profiles: "Character profiles",
    match: "Watch Aradu vs. Colossus", transcript: "Video description",
    action: "Thunder rolls as Aradu transforms. Drums build as Harmattan sends three rivals spinning into a tornado. Aradu reaches the Colossus and vanishes in a flash. The arena goes dark under an eclipse. Harmattan takes the last rival into the air as the music fades.",
    poster: "You Picked Up, the third episode of ARADU ZERO."
  },
  fr: {
    label: "Gwintara Studios, Informatique créative", study: "Lire l’étude de cas", watch: "Voir la partie 5",
    pitch: "À la mairie, une employée est inscrite comme présente. Dehors, sa fille placarde des avis de disparition.",
    shorts: "Courts métrages", pc: "Séquences PC en développement", roblox: "Guides des personnages sur Roblox",
    collection: "Découvrir la collection", compare: "Comparer les créations", radio: "Écouter ARADU Radio",
    trailer: "Bande-annonce du jeu", play: "Voir le jeu en action", close: "Fermer la vidéo",
    status: "En ligne sur Roblox, PC en développement", title: "Chronométrer les commandes et rejouer un combat sous Unreal Engine", hub: "Série animée", chapter: "Chapitre",
    series: "Série animée", part: "Partie", audio: "en anglais", cast: "Les personnages", profiles: "Fiches des personnages",
    match: "Voir Aradu face au Colosse", transcript: "Description de la vidéo",
    action: "Le tonnerre gronde et Aradu se transforme. Au rythme des tambours, Harmattan emporte trois adversaires dans une tornade. Aradu rejoint le Colosse et disparaît dans un éclair. Une éclipse plonge l’arène dans le noir. Harmattan projette son dernier adversaire en l’air tandis que la musique s’éteint.",
    poster: "You Picked Up, troisième épisode d’ARADU ZERO."
  },
  it: {
    label: "Gwintara Studios, Informatica creativa", study: "Caso di studio", watch: "Guarda la parte 5",
    pitch: "In municipio un’impiegata risulta presente. Fuori, sua figlia affigge volantini per ritrovarla.",
    shorts: "Cortometraggi", pc: "Sequenze PC in sviluppo", roblox: "Guide ai personaggi di Roblox",
    collection: "Esplora la collezione", compare: "Confronta i modelli", radio: "Ascolta ARADU Radio",
    trailer: "Trailer di gioco", play: "Guarda il trailer", close: "Chiudi il video",
    status: "Online su Roblox, PC in sviluppo", title: "Tempi dei comandi e ripetibilità in Unreal Engine", hub: "Serie animata", chapter: "Capitolo",
    series: "Serie animata", part: "Parte", audio: "in inglese", cast: "I personaggi", profiles: "Schede dei personaggi",
    match: "Guarda Aradu contro il Colosso", transcript: "Descrizione del video",
    action: "Risuona un tuono e Aradu si trasforma. Al ritmo dei tamburi, Harmattan trascina tre avversari in un tornado. Aradu raggiunge il Colosso e svanisce in un lampo. Un’eclissi oscura l’arena. Harmattan scaglia in aria l’ultimo avversario mentre la musica sfuma.",
    poster: "You Picked Up, il terzo episodio di ARADU ZERO."
  },
  pt: {
    label: "Gwintara Studios, Computação criativa", study: "Ler o estudo de caso", watch: "Ver a parte 5",
    pitch: "Na câmara municipal, uma funcionária consta do registo de presenças. Lá fora, a filha afixa cartazes à sua procura.",
    shorts: "Curtas-metragens", pc: "Jogabilidade PC em desenvolvimento", roblox: "Guias das personagens no Roblox",
    collection: "Explorar a coleção", compare: "Comparar as peças", radio: "Ouvir ARADU Radio",
    trailer: "Trailer do jogo", play: "Ver o jogo em ação", close: "Fechar o vídeo",
    status: "Online no Roblox, PC em desenvolvimento", title: "Tempo dos comandos e repetição de combates em Unreal Engine", hub: "Série de animação", chapter: "Capítulo",
    series: "Série de animação", part: "Parte", audio: "em inglês", cast: "As personagens", profiles: "Perfis das personagens",
    match: "Ver Aradu contra o Colosso", transcript: "Descrição do vídeo",
    action: "Ouve-se um trovão e Aradu transforma-se. Ao ritmo dos tambores, Harmattan envolve três adversários num tornado. Aradu chega ao Colosso e desaparece num clarão. Um eclipse escurece a arena. Harmattan lança o último adversário ao ar enquanto a música se desvanece.",
    poster: "You Picked Up, o terceiro episódio de ARADU ZERO."
  }
};
const playIcon = '<svg width="15" height="16" viewBox="0 0 15 16" fill="currentColor" aria-hidden="true"><path d="M2 1 14 8 2 15Z"/></svg>';
const out = '<span aria-hidden="true">↗</span>';
const hub = "https://araduzero.com/";
const img = (name, width, height, eager = false) =>
  `<img src="${base}${name}" width="${width}" height="${height}" alt="" loading="${eager ? "eager" : "lazy"}" decoding="${eager ? "sync" : "async"}" />`;

export function araduCover(lang) {
  return { src: base + "you-picked-up.jpg", width: 1920, height: 1080, alt: editions[lang].poster };
}

function player(lang) {
  return `<video controls playsinline preload="none" width="1280" height="720" poster="${base}gameplay-teaser.webp" aria-label="ARADU ZERO: ${editions[lang].trailer}" src="${base}gameplay-teaser-720.mp4">
      ${Object.entries(tracks).map(([code, language]) => `<track kind="captions" srclang="${code}" label="${language}" src="${base}gameplay-teaser.${code}.vtt"${lang === code ? " default" : ""} />`).join("\n      ")}
      <a href="${hub}game/#game-trailer">${editions[lang].trailer}</a>
    </video>`;
}

export function araduFeature(lang, projects) {
  const copy = editions[lang];
  const route = projects + "aradu-zero/";
  return `<section class="aradu-feature" id="aradu-zero-showcase" aria-labelledby="aradu-title">
        <div class="az-scene">
          <div class="az-art">${img("issa-arc.webp", 800, 450, true)}</div>
          <div class="az-copy">
            <p class="az-label"><span aria-hidden="true"></span>${copy.label}</p>
            <h2 id="aradu-title"><a href="${route}">ARADU <em>ZERO</em></a></h2>
            <p class="az-pitch">${copy.pitch}</p>
            <div class="az-choices">
              <a class="az-watch" href="${hub}watch/accounted-for/">${playIcon}${copy.watch}</a>
              <a class="az-read" href="${route}">${copy.study} <span aria-hidden="true">→</span></a>
            </div>
          </div>
          <a class="az-reel" href="${route}#gameplay">
            <span class="az-frame">${img("issa-vs-colossus.webp", 1920, 1080, true)}${playIcon}</span>
            <span>${copy.trailer}<small>00:24</small></span>
          </a>
        </div>
        <template id="az-player">
          <dialog aria-labelledby="az-dialog-title">
            <form method="dialog"><strong id="az-dialog-title">ARADU ZERO: ${copy.trailer}</strong><button autofocus aria-label="${copy.close}">×</button></form>
            ${player(lang)}
            <a class="az-read" href="${route}#gameplay">${copy.study} <span aria-hidden="true">→</span></a>
          </dialog>
        </template>
      </section>`;
}

export function araduCaseHeader(lang) {
  const t = editions[lang];
  return {
    art: img("issa-mane.webp",800,450,true),
    title: `<p class="atlas-intro">${t.title}</p>`,
    status: t.status,
    links: `<a class="az-watch" href="#gameplay">${playIcon}${t.play}</a><a class="az-read" href="#episodes">${t.hub} ↓</a>`
  };
}

export function araduGame(lang) {
  const t = editions[lang];
  return `<div id="gameplay" class="az-player">
      ${player(lang)}
      <div class="az-caption"><span>${t.trailer} (00:24)</span><a href="${hub}game/#aradu-vs-colossus">${t.match} ${out}</a></div>
      <details><summary>${t.transcript}</summary><p>${t.action}</p></details>
    </div>`;
}

export function araduFilms(lang) {
  const t = editions[lang];
  const episode = (part, title, file, width, height, length) => `<a href="${hub}watch/${file.replace(/\.jpg$/, "")}/">
      <span class="az-frame">${img(file,width,height)}${playIcon}<small>${length}</small></span>
      <span class="az-part">${t.part} ${part}</span>
      <strong lang="en">${title}</strong> ${out}
    </a>`;
  return `<div class="az-films" id="episodes">
      <p>${t.series}, ${t.audio}</p>
      ${episode(1,"The Last Human Things","the-last-human-things.jpg",1440,810,"03:00")}
      ${episode(2,"Two Taps","two-taps.jpg",1920,1080,"05:07")}
      ${episode(3,"You Picked Up","you-picked-up.jpg",1920,1080,"04:33")}
      ${episode(4,"Put Me Through","put-me-through.jpg",1920,1080,"02:30")}
    </div>
    <div class="az-films az-chapters">
      <p>${t.part} 5, New York</p>
      ${episode(`5, ${t.chapter} 1`,"Accounted For","accounted-for.jpg",1920,1080,"02:30")}
      ${episode(`5, ${t.chapter} 2`,"Already Checked In","already-checked-in.jpg",1920,1080,"03:12")}
      ${episode(`5, ${t.chapter} 3`,"Shutdown","shutdown.jpg",1920,1080,"05:00")}
    </div>
    <div class="az-clips">
      ${Object.entries(clips).map(([key, entries]) => `<details>
        <summary>${t[key]} <small>${entries.length}</small></summary>
        ${entries.map(([path,name,time]) => `<a href="${hub}${path}"><span lang="en">${name}</span><small>${time}</small>${out}</a>`).join("\n        ")}
      </details>`).join("\n      ")}
    </div>
    <div class="az-collection">
      <a href="${hub}radio/">${t.radio} ${out}</a>
      <a href="${hub}merch/">${t.collection} ${out}</a>
      <a href="https://merch.araduzero.com/#compare">${t.compare} ${out}</a>
    </div>`;
}

export function araduCast(lang) {
  const t = editions[lang];
  const cards = cast.map(([slug, file, name]) => `<a href="${hub}cast/${slug}/">${img("cast/"+file+".webp",760,760)}<span>${name} ${out}</span></a>`);
  return `<aside class="az-cast" aria-labelledby="cast-title">
      <h2 id="cast-title">${t.cast}</h2>
      <a href="${hub}cast/">${t.profiles} ${out}</a>
      <div>${cards.join("\n        ")}</div>
    </aside>`;
}
