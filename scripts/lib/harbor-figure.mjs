import { escapeHtml as e } from "./editorial-content.mjs";

// Paired observations before 8.5 s, rounded to hundredths. Only elapsed seconds and
// 3D distance in metres between the two recorded Raptor positions are needed here.
const samples = [
  [1.47, 0.21], [1.95, 2.07], [2.43, 4.08], [2.92, 5.68], [3.40, 5.80],
  [3.88, 3.17], [4.37, 12.86], [4.85, 16.17], [5.33, 16.33], [5.82, 11.86],
  [6.30, 9.56], [6.78, 10.46], [7.27, 12.10], [7.75, 8.48], [8.23, 7.40]
];

export function harborFigure(lang, caption) {
  const x = t => Math.round(44 + (t - 1) * 45);
  const y = m => Math.round(173 - m * 8);
  const peak = samples.reduce((high, next) => high[1] > next[1] ? high : next);
  const number = new Intl.NumberFormat(lang, { minimumFractionDigits: 2 });
  const peakLabel = number.format(peak[1]) + " m · " + number.format(peak[0]) + " s";
  return `<figure>
    <svg viewBox="0 0 390 207" width="100%" role="img" aria-labelledby="harbor-peak" aria-describedby="harbor-caption"
         xmlns="http://www.w3.org/2000/svg" font-family="var(--mono)" font-size="12" fill="currentColor">
      <title id="harbor-peak">${peakLabel}</title>
      ${[0,5,10,15].map(m => `<path d="M44 ${y(m)}H377" stroke="currentColor" opacity=".2"/><text x="37" y="${y(m)+4}" text-anchor="end">${m} m</text>`).join("")}
      ${[2,4,6,8].map(t => `<text x="${x(t)}" y="194" text-anchor="middle">${t} s</text>`).join("")}
      <polyline points="${samples.map(([t,m]) => x(t)+","+y(m)).join(" ")}" fill="none" stroke="var(--pine)" stroke-width="2" stroke-linejoin="round"/>
      ${samples.map(([t,m]) => `<circle cx="${x(t)}" cy="${y(m)}" r="2.7" fill="var(--pine)"/>`).join("")}
      <path d="M${x(peak[0])} ${y(peak[1])}V173" stroke="var(--rust)" stroke-dasharray="3 4"/>
      <circle cx="${x(peak[0])}" cy="${y(peak[1])}" r="5" fill="var(--rust)" stroke="var(--paper)" stroke-width="1.5"/>
      <text x="${x(peak[0])}" y="24" text-anchor="middle" fill="var(--rust)" font-size="14">${peakLabel}</text>
    </svg>
    <figcaption id="harbor-caption">${e(caption)}</figcaption>
  </figure>`;
}
