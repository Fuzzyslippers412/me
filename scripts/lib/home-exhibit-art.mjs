import { escapeHtml } from "./editorial-content.mjs";

const illustrations = {
  "kinfolio": (copy) => `<defs><pattern id="kin-ruled" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".65" fill="#f9d59e" opacity=".44"/></pattern></defs>
            <rect width="320" height="206" fill="#b95131"/><rect width="320" height="206" fill="url(#kin-ruled)"/>
            <g transform="translate(35 24) rotate(-12 116 84)">
              <path d="M-8 35h48l8-12h152l10 121H0z" fill="#743721" stroke="#47281d"/>
              <path d="M2 22h161l24 125H7z" fill="#e2a17e" stroke="#4f2e24"/>
              <path d="M18 14h168v126H18z" fill="#ead9ab" stroke="#593428" stroke-width="1.4"/>
              <g fill="none" stroke="#ac8059"><path d="M22 24h160M22 30h160M22 36h160"/><path d="M31 40v94M43 40v94M55 40v94M67 40v94"/></g>
            </g>
            <g transform="translate(68 37) rotate(4 97 62)">
              <path d="M0 0h191v118H0z" fill="#fff0ce" stroke="#4b2d20" stroke-width="1.6"/>
              <rect x="9" y="9" width="173" height="100" fill="none" stroke="#aa825c" stroke-width=".7"/>
              <text x="18" y="26" font-size="9" class="four-art-mono" letter-spacing="2" fill="#583722">${escapeHtml(copy.source)}</text>
              <path d="M18 33h154" stroke="#9f7956"/>
              <text x="17" y="62" font-size="31" textLength="157" lengthAdjust="spacingAndGlyphs" class="four-art-serif" fill="#402a20">${escapeHtml(copy.lead)}</text>
              <g stroke="#927859" fill="none"><path d="M18 74h139m-139 8h109m-109 8h125m-125 8h78"/></g>
            </g>
            <g transform="translate(217 91) rotate(13)"><path d="M9 4v39a8 8 0 0 1-16 0V5A11 11 0 0 1 15 5v35" fill="none" stroke="#532e20" stroke-width="3"/><path d="M9 4v39a8 8 0 0 1-16 0V5A11 11 0 0 1 15 5v35" fill="none" stroke="#e0c498" stroke-width="1.2"/></g>
            <g transform="translate(139 146) rotate(-8)"><path fill="#f6d8ad" stroke="#893b2b" stroke-width="2.5" d="M0 0h119v27H0z"/><path fill="none" stroke="#a34c35" d="M4 4h111v19H4z"/><text x="60" y="18" text-anchor="middle" font-size="11" letter-spacing="1.7" class="four-art-mono" fill="#873823">${escapeHtml(copy.review)}</text></g>`,

  "door-notes": (copy) => `<defs><pattern id="door-lines" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M0 7 7 0" stroke="#6d8488" stroke-width="1"/></pattern></defs>
            <rect width="320" height="206" fill="#344b58"/>
            <path d="M5 188H99v-80a65 65 0 0 1 130 0v80h85" fill="none" stroke="#69818a" stroke-width=".9"/>
            <path d="M40 187v-76a78 78 0 0 1 156 0v76h-30v-76a48 48 0 0 0-96 0v76z" fill="#d7cba4" stroke="#182e3c" stroke-width="1.5"/>
            <path d="M48 187v-76a70 70 0 0 1 140 0v76" fill="none" stroke="#52656a"/>
            <path d="M55 187v-76a63 63 0 0 1 126 0v76" fill="none" stroke="#657378"/>
            <path d="M71 187v-76a47 47 0 0 1 94 0v76z" fill="#1f3641"/>
            <path d="m83 186 36-16v-91l-36 16z" fill="url(#door-lines)" stroke="#92a2a0"/>
            <path d="M6 170h78c26 0 31-13 50-13h48" fill="none" stroke="#e9ab64" stroke-width="3"/>
            <path d="M181 157c25 0 32-33 54-33h40" fill="none" stroke="#e9ab64" stroke-width="3" stroke-dasharray="5 5"/>
            <circle cx="84" cy="170" r="6" fill="#e9ab64" stroke="#344b58" stroke-width="2"/><circle cx="181" cy="157" r="6" fill="#e9ab64" stroke="#344b58" stroke-width="2"/><circle cx="275" cy="124" r="6" fill="#344b58" stroke="#e9ab64" stroke-width="2"/>
            <g fill="#f2deb1" class="four-art-mono" letter-spacing="1"><text x="226" y="76" font-size="10">${escapeHtml(copy.city)}</text><text x="226" y="91" font-size="10">${escapeHtml(copy.teacher)}</text></g><path d="M226 98h48" stroke="#91a3a5"/>`,

  "theo-farm": (copy) => `<defs><pattern id="theo-grid" width="18" height="18" patternUnits="userSpaceOnUse"><path d="M0 18V0h18" stroke="#9eaa76" fill="none" stroke-width=".8"/></pattern><pattern id="theo-furrows" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(20)"><path d="M2 0v9" stroke="#4c613d" stroke-width="3"/></pattern><path id="theo-contour" d="M-31 49C46 26 25-17 107-13s69 52 129 49 60-12 124 23"/><path id="theo-field" d="m74 69 69-25 54 12 26 30-24 35-85 14-47-20z"/></defs>
            <rect width="320" height="206" fill="#ccd09d"/><rect width="320" height="206" fill="url(#theo-grid)"/>
            <g fill="none" stroke="#819065" stroke-width="1.25"><use href="#theo-contour" y="5"/><use href="#theo-contour" y="14"/><use href="#theo-contour" y="24"/><use href="#theo-contour" y="34"/><use href="#theo-contour" y="45"/><use href="#theo-contour" y="58"/><use href="#theo-contour" y="71"/><use href="#theo-contour" y="85"/><use href="#theo-contour" y="101"/><use href="#theo-contour" y="118"/><use href="#theo-contour" y="137"/><use href="#theo-contour" y="154"/><use href="#theo-contour" y="174"/></g>
            <g transform="translate(0 7)"><use href="#theo-field" fill="#b0bb84" stroke="#3f563c" stroke-width="2.1"/><use href="#theo-field" fill="url(#theo-furrows)" stroke="#3f563c" stroke-width="1.3"/>
            <path d="m188 133 39-44 15 13-13 37-47 23-49-12 7-7z" fill="#738454" stroke="#364f38" stroke-width="1.6"/>
            <path d="M-7 178c49-28 67-6 115-27s40-4 92-21 52-58 130-56" fill="none" stroke="#eee3b6" stroke-width="5"/><path d="M-7 178c49-28 67-6 115-27s40-4 92-21 52-58 130-56" fill="none" stroke="#667956" stroke-width="1.1"/></g>
            <g transform="translate(247 21)" fill="#354d36"><path d="M11 30V8m0-5-5 12 5-4 5 4z" stroke="#354d36" fill="none" stroke-width="1.4"/><text x="21" y="13" font-size="10" class="four-art-mono">N</text></g>
            <g transform="translate(35 162)"><rect width="122" height="21" fill="#ede7c5" stroke="#526247"/><text x="61" y="14" text-anchor="middle" fill="#374a34" font-size="10" letter-spacing="1.3" class="four-art-mono">${escapeHtml(copy.draft)}</text></g>`,

  "mudeca": () => `<defs><pattern id="mu-dots" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".75" fill="#b09d60"/></pattern></defs>
            <rect width="320" height="206" fill="#e8c872"/><path d="M0 185 320 119v87H0z" fill="url(#mu-dots)"/>
            <g transform="translate(33 35) rotate(-4 126 71)">
              <path d="m7 20 82-6 66 4 78-20 26 123-75 28-72-8-81 6z" fill="#a68552" opacity=".65"/>
              <path d="m0 13 79-8 23 131-81 5z" fill="#fbebc3" stroke="#604b37" stroke-width="1.5"/>
              <path d="m79 5 68 12 30 128-75-9z" fill="#cdad82" stroke="#604b37" stroke-width="1.5"/>
              <path d="m147 17 78-21 29 124-77 25z" fill="#f5dfb0" stroke="#604b37" stroke-width="1.5"/>
              <g transform="matrix(.94,-.06,.16,1,10,21)">
                <g fill="none" stroke="#614c3d" stroke-width="2.2" stroke-linejoin="round">
                  <path d="m2 27 23-18 23 18M8 23v23h35V23M21 46V33h9v13M13 29v5m24-5v5"/>
                  <path d="M7 77h37v22H7zM17 77v-5h16v5M7 84q18 8 37 0"/><path d="M23 86h5v4h-5z" fill="#99553d"/>
                </g>
                <path d="M2 55h53m-53 6h36m-36 45h49" fill="none" stroke="#8f7859"/>
              </g>
              <g transform="matrix(1,.17,.22,.99,86,17)">
                <g stroke="#654835" stroke-width="1.8" stroke-linejoin="round">
                  <path d="M3 12h34v24H16l-10 8v-8H3z" fill="#f8e5b7"/>
                  <path d="M19 28h33v22h-4v8l-11-8H19z" fill="#a96143"/>
                </g>
                <path d="M9 19h21m-21 6h13m4 10h17m-17 6h12" fill="none" stroke="#70513d"/>
                <path d="M5 69h42m-42 7h32m-32 8h39m-39 8h32" fill="none" stroke="#8b7154"/>
              </g>
              <g transform="matrix(.94,-.28,.22,.96,159,26)">
                <text x="0" y="22" class="four-art-serif" font-size="17" fill="#5e4839">M’muock</text>
                <path d="M1 30h53" stroke="#8f7859"/>
                <path d="M1 55h5m3-5v10m5-17v24m5-18v12m5-29v43m5-33v22m5-16v12m5-19v26m5-18v10m4-5h6" fill="none" stroke="#914a31" stroke-width="2.1" stroke-linecap="round"/>
                <path d="M2 83h50m-50 7h40m-40 7h46" fill="none" stroke="#8f7859"/>
              </g>
            </g>`,

  "aradu-zero": () => `<defs><pattern id="az-grid" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M0 12h12M12 0v12" stroke="#2d4456" stroke-width=".6" fill="none"/></pattern></defs>
            <rect width="320" height="206" fill="#182734"/><rect width="320" height="206" fill="url(#az-grid)"/>
            <path d="M0 162h320v44H0z" fill="#101b24"/>
            <path d="M24 162 92 78l44 34 62-64 54 46 44 68z" fill="#233748" stroke="#47667d" stroke-width="1.2"/>
            <path d="M58 144c44-58 118-92 204-76" fill="none" stroke="#e9ab64" stroke-width="3" stroke-linecap="round"/>
            <path d="M92 152c38-42 96-66 164-56" fill="none" stroke="#f6d8ad" stroke-width="1.3" stroke-dasharray="6 5"/>
            <g fill="#f6d8ad" class="four-art-mono" letter-spacing="0.6"><text x="24" y="34" font-size="11">201 ms frame check</text></g>
            <g stroke="#e9ab64" stroke-width="1.5"><path d="M24 182h272"/><path d="M72 176v12m72-12v12m72-12v12m64-12v12"/></g>`,

  "mycasapro": (copy) => `<defs><pattern id="mcp-grid" width="14" height="14" patternUnits="userSpaceOnUse"><path d="M0 14V0h14" fill="none" stroke="#d5cfc2" stroke-width=".75"/></pattern></defs>
            <rect width="320" height="206" fill="#f1eee7"/><rect width="320" height="206" fill="url(#mcp-grid)"/>
            <g transform="translate(24 30)" stroke="#284235" stroke-width="1.8" stroke-linejoin="round" fill="none">
              <path d="M12 68 78 18l66 50v72H12z" fill="#fbfaf6"/>
              <path d="M2 71 78 12l76 59" stroke="#365747" stroke-width="2.6" stroke-linecap="round"/>
              <rect x="61" y="96" width="34" height="44" fill="#365747"/>
              <rect x="28" y="84" width="22" height="22" fill="#e7e2d7"/>
              <rect x="106" y="84" width="22" height="22" fill="#e7e2d7"/>
              <path d="M12 140h132"/>
            </g>
            <g transform="translate(178 28)">
              <rect width="120" height="144" fill="#fbfaf6" stroke="#284235" stroke-width="1.5"/>
              <rect x="8" y="8" width="104" height="128" fill="none" stroke="#ccc6b9" stroke-width=".9"/>
              <text x="16" y="27" font-size="8.5" letter-spacing="1.2" class="four-art-mono" fill="#365747">${escapeHtml(copy.register || "HOME REGISTER")}</text>
              <path d="M16 35h88" stroke="#365747" stroke-width="1.2"/>
              <path d="M16 52h84M16 64h64M16 82h84M16 94h54" stroke="#7a756b" stroke-width="1.2"/>
              <rect x="16" y="108" width="88" height="20" fill="#365747"/>
              <text x="60" y="121" text-anchor="middle" font-size="8.5" letter-spacing="1" class="four-art-mono" fill="#f1eee7">127.0.0.1</text>
            </g>`
};

export function renderExhibitArt(slug, copy) {
  const drawing = illustrations[slug];
  if (!drawing || !copy?.art) throw new Error(`Missing exhibit illustration for ${slug}`);
  return `<svg class="four-art" viewBox="0 0 320 206" role="img" aria-label="${escapeHtml(copy.art)}" preserveAspectRatio="xMidYMid slice">${drawing(copy)}</svg>`;
}
