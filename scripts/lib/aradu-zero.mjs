const base = "/media/aradu-zero/";
const cast = { issa: "Issa", "dean-owens": "Dean Owens", hugh: "Hugh", tony: "Tony", harlem: "Harlem" };
const tracks = { en: "English", fr: "Français", it: "Italiano", pt: "Português" };
export const araduAssets = [
  "issa-arc.webp", "issa-mane.webp", "issa-vs-colossus.webp", "two-taps.jpg", "the-last-human-things.jpg",
  "gameplay-teaser.webp", "gameplay-teaser-720.mp4",
  ...Object.keys(tracks).map(code => `gameplay-teaser.${code}.vtt`),
  ...Object.keys(cast).map(id => `cast/${id}.webp`)
].map(file => base.slice(1) + file);

const editions = {
  en: {
    label: "Creative computing", study: "Read the case study", watch: "Watch Two Taps",
    pitch: "In my animated series, Issa comes face to face with his double. In the fighting game, you decide his next move.",
    trailer: "Gameplay trailer", play: "Watch gameplay", close: "Close video",
    status: "Game in development", title: "From animation to the arena", hub: "Explore ARADU ZERO",
    series: "Animated series", part: "Part", audio: "In English", cast: "Meet the cast", profiles: "Character profiles",
    match: "Watch Issa vs. Colossus", transcript: "Video description",
    action: "Thunder rolls as Issa transforms. Drums build as Dean sends three rivals spinning into a tornado. Issa reaches the Colossus and vanishes in a flash. The arena goes dark under an eclipse. Dean takes the last rival into the air as the music fades.",
    poster: "Issa surrounded by lightning in Two Taps, the second episode of ARADU ZERO."
  },
  fr: {
    label: "Informatique créative", study: "Lire l’étude de cas", watch: "Voir Two Taps",
    pitch: "Dans ma série animée, Issa se retrouve face à son double. Dans le jeu de combat, c’est vous qui décidez de son prochain geste.",
    trailer: "Bande-annonce du jeu", play: "Voir la bande-annonce", close: "Fermer la vidéo",
    status: "Jeu en développement", title: "De l’animation à l’arène", hub: "Découvrir ARADU ZERO",
    series: "Série animée", part: "Partie", audio: "En anglais", cast: "Les personnages", profiles: "Fiches des personnages",
    match: "Voir Issa face au Colosse", transcript: "Description de la vidéo",
    action: "Le tonnerre gronde et Issa se transforme. Au rythme des tambours, Dean emporte trois adversaires dans une tornade. Issa rejoint le Colosse et disparaît dans un éclair. Une éclipse plonge l’arène dans le noir. Dean projette son dernier adversaire en l’air tandis que la musique s’éteint.",
    poster: "Issa au milieu des éclairs dans Two Taps, le deuxième épisode d’ARADU ZERO."
  },
  it: {
    label: "Informatica creativa", study: "Caso di studio", watch: "Guarda Two Taps",
    pitch: "Nella mia serie animata, Issa si trova faccia a faccia con il suo doppio. Nel picchiaduro sei tu a decidere la sua prossima mossa.",
    trailer: "Trailer di gioco", play: "Guarda il trailer", close: "Chiudi il video",
    status: "Gioco in sviluppo", title: "Dall’animazione all’arena", hub: "Esplora ARADU ZERO",
    series: "Serie animata", part: "Parte", audio: "In inglese", cast: "I personaggi", profiles: "Schede dei personaggi",
    match: "Guarda Issa contro il Colosso", transcript: "Descrizione del video",
    action: "Risuona un tuono e Issa si trasforma. Al ritmo dei tamburi, Dean trascina tre avversari in un tornado. Issa raggiunge il Colosso e svanisce in un lampo. Un’eclissi oscura l’arena. Dean scaglia in aria l’ultimo avversario mentre la musica sfuma.",
    poster: "Issa circondato dai fulmini in Two Taps, il secondo episodio di ARADU ZERO."
  },
  pt: {
    label: "Computação criativa", study: "Ler o estudo de caso", watch: "Ver Two Taps",
    pitch: "Na minha série de animação, Issa vê-se frente a frente com o seu duplo. No jogo de luta, a próxima jogada de Issa está nas tuas mãos.",
    trailer: "Trailer do jogo", play: "Ver o jogo em ação", close: "Fechar o vídeo",
    status: "Jogo em desenvolvimento", title: "Da animação à arena", hub: "Explorar ARADU ZERO",
    series: "Série de animação", part: "Parte", audio: "Em inglês", cast: "As personagens", profiles: "Perfis das personagens",
    match: "Ver Issa contra o Colosso", transcript: "Descrição do vídeo",
    action: "Ouve-se um trovão e Issa transforma-se. Ao ritmo dos tambores, Dean envolve três adversários num tornado. Issa chega ao Colosso e desaparece num clarão. Um eclipse escurece a arena. Dean lança o último adversário ao ar enquanto a música se desvanece.",
    poster: "Issa rodeado de relâmpagos em Two Taps, o segundo episódio de ARADU ZERO."
  }
};
const playIcon = '<svg width="15" height="16" viewBox="0 0 15 16" fill="currentColor" aria-hidden="true"><path d="M2 1 14 8 2 15Z"/></svg>';
const out = '<span aria-hidden="true">↗</span>';
const hub = "https://araduzero.com/";
const img = (name, width, height, eager = false) =>
  `<img src="${base}${name}" width="${width}" height="${height}" alt="" loading="${eager ? "eager" : "lazy"}" decoding="async" />`;

export function araduCover(lang) {
  return { src: base + "two-taps.jpg", width: 1920, height: 1080, alt: editions[lang].poster };
}

function player(lang) {
  return `<video controls playsinline preload="none" width="1280" height="720" poster="${base}gameplay-teaser.webp" aria-label="ARADU ZERO · ${editions[lang].trailer}" src="${base}gameplay-teaser-720.mp4">
      ${Object.entries(tracks).map(([code, language]) => `<track kind="captions" srclang="${code}" label="${language}" src="${base}gameplay-teaser.${code}.vtt"${lang === code ? " default" : ""} />`).join("\n      ")}
      <a href="${hub}game/#game-trailer">${editions[lang].trailer}</a>
    </video>`;
}

export function araduFeature(lang, projects) {
  const copy = editions[lang];
  const route = projects + "aradu-zero/";
  return `<section class="aradu-feature" id="aradu-zero" aria-labelledby="aradu-title">
        <div class="az-scene">
          <div class="az-art">${img("issa-arc.webp", 800, 450)}</div>
          <div class="az-copy">
            <p class="az-label"><span aria-hidden="true"></span>${copy.label}</p>
            <h2 id="aradu-title"><a href="${route}">ARADU <em>ZERO</em></a></h2>
            <p class="az-pitch">${copy.pitch}</p>
            <div class="az-choices">
              <a class="az-watch" href="${hub}watch/two-taps/">${playIcon}${copy.watch}</a>
              <a class="az-read" href="${route}">${copy.study} <span aria-hidden="true">→</span></a>
            </div>
          </div>
          <a class="az-reel" href="${route}#gameplay">
            <span class="az-frame">${img("issa-vs-colossus.webp",1920,1080)}${playIcon}</span>
            <span>${copy.trailer}<small>00:24</small></span>
          </a>
        </div>
        <template id="az-player">
          <dialog aria-labelledby="az-dialog-title">
            <form method="dialog"><strong id="az-dialog-title">ARADU ZERO · ${copy.trailer}</strong><button autofocus aria-label="${copy.close}">×</button></form>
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
    links: `<a class="az-watch" href="#gameplay">${playIcon}${t.play}</a><a class="az-read" href="${hub}">${t.hub} ${out}</a>`
  };
}

export function araduGame(lang) {
  const t = editions[lang];
  return `<div id="gameplay" class="az-player">
      ${player(lang)}
      <div class="az-caption"><span>${t.trailer} · 00:24</span><a href="${hub}game/#issa-vs-colossus">${t.match} ${out}</a></div>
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
  return `<div class="az-films">
      <p>${t.series} · ${t.audio}</p>
      ${episode(1,"The Last Human Things","the-last-human-things.jpg",1440,810,"03:00")}
      ${episode(2,"Two Taps","two-taps.jpg",1920,1080,"05:07")}
    </div>`;
}

export function araduCast(lang) {
  const t = editions[lang];
  const cards = Object.entries(cast).map(([id,name]) => `<a href="${hub}cast/${id}/">${img("cast/"+id+".webp",760,760)}<span>${name} ${out}</span></a>`);
  return `<aside class="az-cast" aria-labelledby="cast-title">
      <h2 id="cast-title">${t.cast}</h2>
      <a href="${hub}cast/">${t.profiles} ${out}</a>
      <div>${cards.join("\n        ")}</div>
    </aside>`;
}
