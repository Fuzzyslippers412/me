// Four text-free plates for the 480 × 300 project covers. Use local pattern
// coordinates so the engraving follows the object when a piece is rotated.
const repeat = (count, draw) => Array.from({ length: count }, (_, i) => draw(i)).join("");
const dots = (id, ink, n = 6) => `<pattern id="${id}" width="${n}" height="${n}" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".85" fill="${ink}"/></pattern>`;
const hatch = (id, ink, n = 5, angle = 45) => `<pattern id="${id}" width="${n}" height="${n}" patternUnits="userSpaceOnUse" patternTransform="rotate(${angle})"><path d="M1 0v${n}" stroke="${ink}"/></pattern>`;

const home = `<defs>
  ${dots("home-dot", "#a2c1a7", 7)}
  ${hatch("home-grain", "#743f2a", 5, 0)}
  ${hatch("home-scan", "#fff3c5", 4, 90)}
  <path id="home-glass" d="M111 95Q201 87 281 95Q292 97 294 110Q301 156 294 197Q292 212 280 214Q196 221 111 214Q98 212 96 200Q89 149 96 107Q98 97 111 95Z"/>
  <clipPath id="home-window"><use href="#home-glass"/></clipPath>
  <path id="home-pine" d="m0 0 8 20-3-1 9 17-5-2 10 19-6-2 9 18h-44l9-18-6 2 10-19-5 2 9-17-3 1Z" fill="#1c413d"/>
  <g id="home-dial">
    <circle r="20" fill="#3a3027" stroke="#251f1e" stroke-width="2"/>
    <circle r="16.5" fill="#f1d59d" stroke="#9b704d" stroke-width="2"/>
    <circle r="11.5" fill="#c28955" stroke="#352721"/>
    <rect x="-3" y="-14" width="6" height="26" rx="2" fill="#37322a"/>
    <path d="M0-15v6" stroke="#f4dfb4" stroke-width="2"/>
  </g>
</defs>
<rect width="480" height="300" fill="#39726d"/>
<rect width="480" height="217" fill="url(#home-dot)" opacity=".48"/>
<path d="M0 218h480v82H0Z" fill="#284e4c"/>
<path d="M0 218h480M20 241h130m238-7h92M0 270h192m66 14h189m-30-38h63" stroke="#7ca08c" fill="none"/>
<path d="m24 248 139-23 219 10 25 18-125 11H49Z" fill="#192f30"/>
<g fill="none" stroke-linecap="round">
  <path d="m130 12 78 61 102-53" stroke="#1f3530" stroke-width="6"/>
  <path d="m130 11 78 61 102-53" stroke="#edd8ac" stroke-width="3"/>
</g>
<g stroke="#352820" stroke-width="2" stroke-linejoin="round">
  <path d="M182 67q3-16 23-16t24 16m-132 162 1 20h21l6-20m185 0 5 20h21l3-20" fill="#794127"/>
  <path d="M97 63h263q12 0 18 9l6 10v141q0 8-9 9l-30 5H87z" fill="#713924"/>
  <path d="M370 75h10v149h-10z" fill="url(#home-grain)" stroke="none"/>
  <rect x="61" y="63" width="309" height="176" rx="13" fill="#c06a38"/>
  <rect x="66" y="67" width="299" height="167" rx="10" fill="none" stroke="#e69f62"/>
  <rect x="76" y="77" width="287" height="149" rx="6" fill="#523328"/>
  <rect x="80" y="81" width="229" height="141" rx="6" fill="#ead19f"/>
  <rect x="84" y="85" width="221" height="133" rx="8" fill="#977652" stroke-width="1"/>
  <rect x="315" y="81" width="44" height="141" rx="3" fill="#c88b53"/>
</g>
<g clip-path="url(#home-window)">
  <path fill="#edaf5d" d="M90 88h211v136H90z"/>
  <circle cx="221" cy="138" r="32" fill="#fff2c6"/>
  <path d="M74 149Q113 119 171 145T248 143q39-28 69-14v95H74Z" fill="#b95738"/>
  <path d="m77 170 50-30 42 8 63 27 34-21 49-15v87H77Z" fill="#51816b"/>
  <path d="M94 190Q128 159 227 170q30 3 84-26v82H94Z" fill="#a6ad67"/>
  <g stroke="#243c30" stroke-width="2" stroke-linejoin="round">
    <path d="M168 150h39v21h-39zm29 21v-20l12-13 12 13v20Z" fill="#fff0c7"/>
    <path d="m163 152 12-15h34l-12 15Z" fill="#8a3d26"/>
    <path d="M183 136v-7h5v7m16 35v-12h7v12m-37-15v6m9-6v6" fill="#274c40"/>
  </g>
  <path d="M70 155q25-10 83 15t91 0l58-24v83H70Z" fill="#27514a"/>
  <use href="#home-pine" x="125" y="116"/>
  <use href="#home-pine" transform="translate(258 132) scale(.69)"/>
  <use href="#home-pine" transform="translate(282 113) scale(.9)"/>
  <path d="M200 175q-49 11 1 17t-16 30h42q45-27-5-32t-14-15Z" fill="#edd68b"/>
  <path fill="url(#home-scan)" d="M83 87h227v142H83z" opacity=".25"/>
</g>
<use href="#home-glass" fill="none" stroke="#2c2b24" stroke-width="3"/>
<path d="M102 130q0-27 12-28l51-3" fill="none" stroke="#ffefcb" stroke-width="3" opacity=".72"/>
<use href="#home-dial" transform="translate(337 106) rotate(40)"/>
<use href="#home-dial" transform="translate(337 151) rotate(-65)"/>
<rect x="321" y="178" width="32" height="38" rx="2" fill="url(#home-grain)" stroke="#483026"/>
<path d="M350 268l46-103 35 12-27 82-25 16Z" fill="#172f2e"/>
<g transform="translate(415 149) rotate(20)" stroke="#202424" stroke-width="2">
  <rect x="-20" width="42" height="123" rx="7" fill="#1c2b2a"/>
  <rect x="-24" width="42" height="119" rx="7" fill="#464840"/>
  <circle cx="-12" cy="12" r="5" fill="#e46d46"/>
  <circle cx="-3" cy="40" r="15" fill="#ebcb93"/>
  <circle cx="-3" cy="40" r="7" fill="#434a42"/>
  <path d="M-15 68h8m7 0h8m-23 12h8m7 0h8m-23 12h8m7 0h8" stroke="#e6dcb7" stroke-width="5" stroke-linecap="round"/>
</g>`;

const galidima = `<defs>
  ${dots("galidima-dot", "#a5c1c4")}
  ${hatch("galidima-hatch", "#86a7a1")}
  <pattern id="galidima-grid" width="29" height="29" patternUnits="userSpaceOnUse">
    <path d="M0 29V0h29" stroke="#779195" stroke-width=".85" fill="none"/>
  </pattern>
  <clipPath id="galidima-glass"><circle r="96"/></clipPath>
  <circle id="galidima-node" r="4.5" stroke-width="1.6"/>
  <g id="galidima-graph">
    <path d="M-161-51h57l53-37 41 52 53-19 31 44 41-51 45 4M-168 4l64-55 46 56 48-41 27 58 57-33 47 45 76 8M-135 77l23-42 54-30 20 60 55-43 23 60 23-46 58-2 50-43M-112 35l-56-31m64-55-8 86m61-123-7 93m75 17 46 14 11-47m-112 76 78 17m3-137 72-7" fill="none" stroke-width="1.25"/>
    ${[[-161,-51],[-104,-51],[-51,-88],[-10,-36],[43,-55],[74,-11],[115,-62],[160,-58],[-168,4],[-58,5],[17,22],[121,34],[-135,77],[-112,35],[-38,65],[197,42],[40,82],[63,36],[171,-9]].map(([x,y]) => `<use href="#galidima-node" x="${x}" y="${y}"/>`).join("")}
  </g>
</defs>
<rect width="480" height="300" fill="#2e4053"/>
<rect width="480" height="300" fill="url(#galidima-grid)" opacity=".72"/>
<path d="M0 174 242 0H0zm183 126L480 83v217Z" fill="url(#galidima-dot)" opacity=".32"/>
<use href="#galidima-graph" transform="translate(195 145)" stroke="#a4b9af" fill="#293844"/>
<g transform="translate(193 146)" stroke="#1c2d35" stroke-width="2">
  <g transform="rotate(24)">
    <path d="M91 15h45l16-7h111q24 0 24 16t-24 16H152l-16-7H91Z" fill="#172632" opacity=".65"/>
    <rect x="96" y="-13" width="71" height="26" rx="3" fill="#bf8b55"/>
    <path d="M137-13q42 0 104-8 32-3 32 21t-32 21q-62-8-104-8Z" fill="#bc5b3b"/>
    <path d="M139 2q104 2 132-10 5 28-26 28L139 13Z" fill="#903b30" stroke="none"/>
    <path d="M158-7q49 0 92-7" stroke="#e29c6c" stroke-width="3"/>
    <rect x="132" y="-17" width="21" height="34" rx="3" fill="#edbf77"/>
    <path d="M138-16v32m8-32v32M111-5h20" stroke="#9c6c47"/>
    <circle cx="249" r="6.5" fill="#e3ba73"/>
  </g>
  <circle cx="-4" cy="10" r="117" fill="#152330" stroke="none" opacity=".6"/>
  <circle r="116" fill="#d3a163" stroke-width="3"/>
  <circle r="111" fill="#f9d992" stroke="#7d5a3f"/>
  <circle r="103" fill="#8e684c"/>
  <circle r="99" fill="#daede1" stroke-width="4"/>
  <g clip-path="url(#galidima-glass)" stroke-width="1.5">
    <path d="M-108 41Q-43 84 64-55l35-34v189h-207Z" fill="url(#galidima-hatch)" stroke="none" opacity=".7"/>
    <g transform="translate(6 5) scale(1.44)">
      <use href="#galidima-graph" stroke="#284751" fill="#fff0c0"/>
      <path d="m-112 35 54-30 48-41 27 58 57-33" fill="none" stroke="#b4422b" stroke-width="3.5"/>
      <g fill="#d6623f" stroke="#682b21">
        <circle cx="-58" cy="5" r="7"/><circle cx="-10" cy="-36" r="7"/><circle cx="17" cy="22" r="7"/>
        <circle cx="17" cy="22" r="13" fill="none" stroke-width="1.25"/>
      </g>
    </g>
    <path d="M-85-15a86 86 0 0 1 63-68" stroke="#fffcee" fill="none" stroke-width="7" stroke-linecap="round"/>
  </g>
</g>`;


const ledger = `<defs>
  ${dots("au-jour-le-jour-dot", "#99412b")}
  ${hatch("au-jour-le-jour-hatch", "#955032", 4, 0)}
  <g id="au-jour-le-jour-coin" stroke="#693f29" stroke-width="1.8">
    <path d="M-30 0v8a30 17 0 0 0 60 0V0Z" fill="#d69242"/>
    <path d="M-30 0v8a30 17 0 0 0 60 0V0Z" fill="url(#au-jour-le-jour-hatch)"/>
    <ellipse rx="30" ry="17" fill="#f7ce60"/>
    <ellipse rx="24" ry="13" fill="none" stroke-width="1.2" stroke="#b77832"/>
    <path d="M-12 3Q-2 4 11-5M1 0q-10-1-6-8 11 1 6 8t-12 6q1-5 12-6Z" fill="#a0622d" stroke="none"/>
  </g>
  <path id="au-jour-le-jour-left" d="M0 0q68-17 164 2v196q-82-21-164-3Z"/>
  <path id="au-jour-le-jour-right" d="M164 2q50-20 158-10v202q-87-9-158 4Z"/>
</defs>
<rect width="480" height="300" fill="#df8560"/>
<path d="M0 70 430 0h50v41L0 225Zm0 194 480-66v102H0Z" fill="url(#au-jour-le-jour-dot)" opacity=".63"/>
<g transform="matrix(.99 -.10 .09 .96 63 71)" stroke-linejoin="round">
  <path d="M-23 9Q40-4 162 6 264-18 337-5l-4 222q-84-11-176 10-90-26-176-1Z" fill="#a34932"/>
  <path d="M-13-6q69-13 167 1 86-21 179-10l6 218q-84-7-156 10-17 13-36 1-72-15-158-1Z" fill="#276054" stroke="#233d35" stroke-width="3"/>
  <g stroke="#6a5131" stroke-width="1.5">
    <use href="#au-jour-le-jour-left" x="-3" y="9" fill="#e1b67c"/>
    <use href="#au-jour-le-jour-right" x="3" y="7" fill="#d3aa75"/>
    <use href="#au-jour-le-jour-left" y="5" fill="#e9c98f"/>
    <use href="#au-jour-le-jour-right" y="4" fill="#edd195"/>
    <use href="#au-jour-le-jour-left" fill="#ffeec5"/>
    <use href="#au-jour-le-jour-right" fill="#fff6d8"/>
  </g>
  <path d="M145-1q19 3 37-4l-5 199-13 4-13-4Z" fill="#c29756" opacity=".29"/>
  <path d="M164 2v196" stroke="#996437" stroke-width="1.7"/>
  <g transform="translate(13 27) rotate(1 65 65)">
    <path d="M0 0h133v20H0Z" fill="#35766b"/>
    <path stroke="#fff0c3" d="M9 10h44m48 0h23" stroke-width="3"/>
    <g fill="none" stroke="#856f48">
      <path d="${repeat(8,i=>'M'+(i*19)+' 20v95')}${repeat(6,i=>'M0 '+(20+i*19)+'h133')}"/>
      <path d="M0 131h87M0 140h106M0 149h68" stroke-width="1.8"/>
    </g>
    <g fill="#b8c5a7"><path d="M20 40h17v17H20Zm57 19h17v17H77Zm-19 19h17v17H58Z"/></g>
    <g stroke="#2d6154" stroke-width="2.5" fill="none"><path d="m23 48 4 5 8-10m45 24 4 5 8-10M61 86l4 5 8-10"/></g>
    <g fill="none" stroke="#bf5034" stroke-width="3">
      <ellipse cx="66" cy="48" rx="11" ry="10"/><ellipse cx="105" cy="87" rx="11" ry="10"/>
    </g>
  </g>
  <g transform="translate(180 17) rotate(-4 65 78)">
    <path d="M0 0h85" stroke="#347264" stroke-width="7"/>
    <path d="M0 17h126m-126 3h126m-126 111h126m-126 3h126" stroke="#735637" stroke-width="1.5"/>
    <path d="${repeat(8,i=>'M0 '+(32+i*12)+'h126')}" stroke="#bbac86"/>
    <path d="M80 17v138m5-138v138" stroke="#d1744d"/>
    <path d="M3 28h43m-43 12h61m-61 12h23M3 76h42m-42 12h52m-52 12h43m-43 12h62
      M94 28h26m-18 12h18m-25 12h25M98 76h22m-29 12h29m-18 12h18m-33 12h33" stroke-width="2.5" stroke="#877958"/>
    <path d="M83 143h36" stroke="#b45336" stroke-width="5"/>
  </g>
  <path d="m179 176 15-3v51l-8-7-7 9Z" fill="#b34f32" stroke="#713426"/>
</g>
<g transform="translate(420 31) rotate(29)" stroke-width="1.5" stroke="#633922" stroke-linejoin="round">
  <path d="M4 6h22v215l-11 31-11-31z" fill="#754429" stroke="none" opacity=".34"/>
  <rect width="21" height="34" rx="5" fill="#c85a40"/>
  <path d="M0 24h21v187l-10 29L0 211Z" fill="#f4be4e"/>
  <path d="M12 25h8v185h-8Z" fill="#b77534" stroke="none"/>
  <path d="M5 31v176" stroke="#fff0be" stroke-width="3"/>
  <path d="M0 211q5-7 10 0 6-7 11 0l-10 29Z" fill="#fbe5ba"/>
  <path d="M7 230h7l-3 10Z" fill="#312c21"/>
  <path d="M-1 15h23v18H-1Z" fill="#bac2ad"/>
  <path d="M0 19h21M0 29h21"/>
</g>
<use href="#au-jour-le-jour-coin" x="65" y="246"/>
<use href="#au-jour-le-jour-coin" x="65" y="237"/>
<use href="#au-jour-le-jour-coin" x="65" y="228"/>
<use href="#au-jour-le-jour-coin" x="116" y="259"/>`;

const house = `<defs>
  ${hatch("mycasapro-roof", "#7ea3ac", 5, 30)}
  <pattern id="mycasapro-grid" width="21" height="21" patternUnits="userSpaceOnUse">
    <path d="M0 21V0h21" fill="none" stroke="#a2c2c7" stroke-width=".75"/>
  </pattern>
  <pattern id="mycasapro-siding" width="3" height="7" patternUnits="userSpaceOnUse">
    <path d="M0 1h3" stroke="#acc4b9"/>
  </pattern>
  <g id="mycasapro-pane" stroke="#f4e6c6">
    <path d="M0 0h27v44H0Z" fill="#254961" stroke-width="2"/>
    <path d="M-4 46h35M-2-3h31M13.5 0v44M0 21h27M0 24h27"/>
  </g>
  <g id="mycasapro-rule" stroke="#52391f" stroke-width="2">
    <rect x="-14" y="-15" width="251" height="30" rx="10" fill="#f4cd77"/>
    <path d="M-11 9h241" stroke="#d89548" stroke-width="5"/>
    <path d="${repeat(41,i=>'M'+(11+i*5)+'-14v'+(i%5===0?12:6))}" stroke-width="1.5"/>
    <path d="M20 4h183" stroke="#ab4c26"/>
    <circle cx="222" r="7" fill="#b2763f"/>
    <circle r="8" fill="#d7ac62"/>
    <circle r="3" fill="#513727" stroke="none"/>
  </g>
</defs>
<rect width="480" height="300" fill="#315d79"/>
<rect width="480" height="300" fill="url(#mycasapro-grid)" opacity=".6"/>
<g transform="translate(22 18)" stroke="#a9c6c5" stroke-width="1" fill="none">
  <path d="M-22 204h389M3 209h320M19 0v236M306 0v232M136-18v237M-22 45h363M-22 131h390M161 75h196" stroke-dasharray="8 5"/>
  <path d="M7 16h307M19 4v22m-5-5 10-10m107 10 10-10m-5-7v22m170-22v22m-5-5 10-10M0 35v181M-5 50l10-10m-10 96 10-10m-10 83 10-10M-14 45h26m-26 86h26m-26 73h26"/>
  <g stroke="#f5e5bf" stroke-width="2" stroke-linejoin="round">
    <path d="M248 66V36h18v50m-21-50h24v-4h-24Z" fill="#315d79"/>
    <path d="M20 130h286v74H20Z" fill="url(#mycasapro-siding)"/>
    <path d="M20 130 68 75h197l44 55Z" fill="url(#mycasapro-roof)"/>
    <path d="M15 131h302l-5 5H17Z" fill="#315d79"/>
    <path d="M72 115 136 54l64 61v89H72Z" fill="#315d79"/>
    <path d="M72 115 136 54l64 61v89H72Z" fill="url(#mycasapro-siding)"/>
    <path d="m59 116 77-75 78 75-5 5-73-69-73 69Z" fill="#f5e5bf"/>
    <circle cx="136" cy="91" r="13" fill="#24485d"/>
    <path d="M123 91h26m-13-13v26"/>
    <path d="M84 131v73m108-73v73M114 200v-64h44v64" stroke-width="3"/>
    <path d="M119 199v-59h34v59M124 145h24v21h-24Zm0 27h24v21h-24Z" fill="#24485d"/>
    <path d="M126 176h2m-20 29v-5h56v5m-61 5v-5h66v5m-72 5v-5h78v5Z" fill="#315d79"/>
    <path d="M12 204h93m63 0h152"/>
  </g>
  <use href="#mycasapro-pane" x="33" y="147"/>
  <use href="#mycasapro-pane" x="212" y="147"/>
  <use href="#mycasapro-pane" x="260" y="147"/>
  <path d="M20 219v18m52-18v18m128-18v18M306 219v18M11 228h307M14 233l10-10m43 10 10-10m118 10 10-10m96 10 10-10"/>
</g>
<path d="m394 45 28 5-80 190-225 49-13-27 205-43Z" fill="#183c53" opacity=".7"/>
<use href="#mycasapro-rule" transform="translate(333 236) rotate(-67)"/>
<use href="#mycasapro-rule" transform="translate(333 236) rotate(171)"/>`;

export const systemsArt = { home, galidima, "au-jour-le-jour": ledger, mycasapro: house };
