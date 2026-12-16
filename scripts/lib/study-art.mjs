import { systemsArt } from "./study-systems-art.mjs";
import { furtherArt } from "./study-further-art.mjs";
import { araduCaseHeader } from "./aradu-zero.mjs";
import { renderExhibitArt } from "./home-exhibit-art.mjs";
import { readData } from "./editorial-content.mjs";

const exhibits = await readData("home-exhibits");

// GhostProtocol pairs a sealed payment with its separately visible receipt.
const transfer = `<defs>
  <pattern id="gp-hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(34)"><path d="M1 0v5" stroke="#784629" stroke-width="1" opacity=".5"/></pattern>
  <pattern id="gp-dots" width="11" height="11" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1" fill="#f9e5ff" opacity=".24"/></pattern>
</defs>
<rect width="480" height="300" fill="#42385d"/>
<rect width="480" height="300" fill="url(#gp-dots)"/>
<g fill="#f4c677" stroke="#efb86b" stroke-width="2">
  <path d="M0 114h51l68-67h176M280 253h111l55-55h34" stroke-dasharray="5 5" fill="none"/>
  <circle cx="51" cy="114" r="7"/><circle cx="119" cy="47" r="7"/><circle cx="391" cy="253" r="7"/><circle cx="446" cy="198" r="7"/>
</g>
<g transform="translate(297 22) rotate(13 59 91)" stroke="#25223a" fill="none">
  <path d="M0 0H118V172l-10 10-10-10-10 10-10-10-10 10-10-10-10 10-10-10-10 10-10-10-10 10-8-10Z" stroke-width="2.4" fill="#b7dac3"/>
  <path d="M10 12H107V160H10Z" stroke="#49745d"/>
  <circle cx="60" cy="48" r="22" fill="#346456" stroke-width="1.7"/>
  <path d="M48 49l9 9 16-20" stroke="#fff2ca" stroke-width="4"/>
  <path d="M24 86h70m-70 10h48m7 0h15m-70 10h48m7 0h15M24 122h70" stroke-width="1.6"/>
  <path d="M35 140h60" stroke-width="13" stroke-dasharray="2 2 1 2 3"/>
</g>
<g transform="translate(85 86) rotate(-11 133 81)" stroke="#30243b" stroke-linejoin="round">
  <rect x="3" y="10" width="274" height="172" fill="#28223c"/>
  <rect width="274" height="169" fill="#e4c190" stroke-width="2.7"/>
  <path d="M0 0l130 97 144-97v169H0Z" fill="url(#gp-hatch)" stroke="none"/>
  <path d="M0 169l124-95q13-9 25 0l125 95Z" fill="#f0d5a8" stroke-width="2"/>
  <path d="M12 166l109-82m32 0 109 82M1 0l129 109q8 7 17 0L274 0" fill="none" stroke-width=".8"/>
  <path d="M0 0h274L147 101q-10 9-20 0Z" fill="#ffebbd" stroke-width="2.1"/>
  <path d="M22 9h230L137 97Z" fill="none" stroke-width=".8"/>
  <path fill="#913e36" stroke-width="2.3" d="M103 106q-6-16 4-24 2-15 17-15 13-11 26-1 18 1 17 16 11 9 3 23-1 16-17 19-11 9-26 3-20 0-24-21Z"/>
  <circle cx="137" cy="94" r="31" fill="#cf5c3c" stroke-width="2.2"/>
  <circle cx="137" cy="94" r="24" fill="#ad4331" stroke="#ffb47a" stroke-width="1.3"/>
  <path d="M125 94l12-14 12 14-12 14Zm12-14v28m-12-14h24" stroke="#f9bd80" stroke-width="2.2" fill="none"/>
  <path d="M39 149h32M31 155h56M204 149h32M188 155h56" opacity=".55"/>
</g>`;

const prints = { ...systemsArt, ...furtherArt, ghostprotocol: transfer };

export function studyArt(slug, lang) {
  if (slug === "aradu-zero") return araduCaseHeader(lang).art;
  const caption = exhibits[lang][slug];
  if (caption?.art) return renderExhibitArt(slug, caption);
  if (!prints[slug]) throw new Error("Missing project illustration for " + slug);
  return `<svg class="study-print" viewBox="0 0 480 300" aria-hidden="true" focusable="false">${prints[slug]}</svg>`;
}
