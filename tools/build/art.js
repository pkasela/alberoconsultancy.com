// Small illustrations for Albero pages. All use the logo's shapes: the leaf, and the black ring around an olive core.
const o = (x, y, s = 1) =>
  `<g transform="translate(${x} ${y})scale(${s})"><circle r="22" fill="#0b0d12"/><circle r="14.5" fill="#8caa13"/></g>`;
const svg = (b, w = 320, h = 250, c = "") =>
  `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true" focusable="false"${c}>${b}</svg>`;
const bar = (x, y, w, c = "#c9d2b4", h = 7) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${c}"/>`;
const LF = "M0 0c-13-12-12-27 0-40c12 13 13 28 0 40Z",
  LH = "M0 0c-13-12-12-27 0-40Z";
const coin = (x, n) => {
  let s = `<ellipse cx="${x - 20}" cy="218" rx="58" ry="12" fill="#0b0d12" fill-opacity=".16"/>`;
  for (let i = 0; i < n; i++) {
    const y = 214 - i * 16;
    s += `<ellipse cx="${x}" cy="${y}" rx="42" ry="13" fill="#073b43"/><rect x="${x - 42}" y="${y - 16}" width="84" height="16" fill="#073b43"/><ellipse cx="${x}" cy="${y - 16}" rx="42" ry="13" fill="${i == n - 1 ? "#0d7482" : "#0c5661"}"/>`;
  }
  return s + `<ellipse cx="${x}" cy="${214 - n * 16}" rx="26" ry="7.5" fill="none" stroke="#c9dc5a" stroke-width="3"/>`;
};
module.exports = {
  report:
    svg(`<g transform="rotate(8 200 130)"><rect x="128" y="34" width="150" height="190" rx="10" fill="#0d7482"/>${bar(146, 58, 84, "#2f9aa0", 10)}${bar(146, 78, 56, "#2f9aa0", 10)}</g>
<g transform="rotate(-7 150 130)"><rect x="70" y="42" width="156" height="196" rx="10" fill="#0b0d12" fill-opacity=".14"/><rect x="60" y="30" width="156" height="196" rx="10" fill="#fff"/>
${o(104, 96)}<path d="M104 75c-12-11-11-24 0-35c11 11 12 24 0 35Z" fill="#0d7482" stroke="#fff" stroke-width="2.5"/>
${bar(142, 78, 54, "#0b0d12", 9)}${bar(142, 96, 40)}${bar(142, 110, 48)}${bar(78, 138, 120)}${bar(78, 152, 96)}
<rect x="78" y="184" width="26" height="26" rx="4" fill="#0d7482"/><rect x="112" y="170" width="26" height="40" rx="4" fill="#8caa13"/><rect x="146" y="178" width="26" height="32" rx="4" fill="#0b0d12"/></g>`),
  pathway: svg(`<path d="M40 30V206H296" fill="none" stroke="#5fa9a2" stroke-width="2.5" stroke-linecap="round"/>
<path d="M40 62C96 64 112 104 152 124S232 198 286 204V206H40Z" fill="#0c5661"/>
<path d="M40 62C96 64 112 104 152 124S232 198 286 204" fill="none" stroke="#c9dc5a" stroke-width="6" stroke-linecap="round"/>
${[
  [40, 62],
  [152, 124],
  [286, 204],
]
  .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="#073b43" stroke="#c9dc5a" stroke-width="5"/>`)
  .join("")}
<path d="M286 188c-13-12-12-27 0-38c12 11 13 26 0 38Z" fill="#c9dc5a"/><path d="M286 188c-13-12-12-27 0-38Z" fill="#a9c72a"/>
<text x="40" y="236" class="lbl">Baseline</text><text x="290" y="236" class="lbl" text-anchor="end">Net zero</text>`),
  finance:
    svg(`${coin(84, 2)}${coin(160, 4)}${coin(236, 6)}<path d="M236 116C234 98 238 84 236 66" fill="none" stroke="#0b0d12" stroke-width="4" stroke-linecap="round"/>
<g transform="translate(236 70)rotate(-38)"><path d="M0 0c-13-12-12-27 0-40c12 13 13 28 0 40Z" fill="#f5f8e1"/><path d="M0 0c-13-12-12-27 0-40Z" fill="#dfe8b0"/></g>
<g transform="translate(236 88)rotate(52)"><path d="M0 0c-11-10-10-23 0-34c10 11 11 24 0 34Z" fill="#f5f8e1"/><path d="M0 0c-11-10-10-23 0-34Z" fill="#dfe8b0"/></g>`),
  calendar:
    svg(`<rect x="86" y="52" width="172" height="172" rx="14" fill="#0b0d12" fill-opacity=".13"/><rect x="74" y="38" width="172" height="172" rx="14" fill="#fff"/>
<path d="M74 82V52a14 14 0 0 1 14-14h144a14 14 0 0 1 14 14v30Z" fill="#0d7482"/>
${[114, 206].map((x) => `<circle cx="${x}" cy="38" r="9" fill="#fff" stroke="#0b0d12" stroke-width="5"/>`).join("")}
${[0, 1, 2].map((j) => [0, 1, 2, 3, 4].map((i) => (j == 1 && i == 3 ? o(102 + i * 29, 114 + j * 32, 0.78) : `<rect x="${92 + i * 29}" y="${104 + j * 32}" width="20" height="20" rx="5" fill="#e3e9d2"/>`)).join("")).join("")}`),
  ledger:
    svg(`<g transform="rotate(-4 160 125)"><rect x="92" y="40" width="160" height="196" rx="10" fill="#0b0d12" fill-opacity=".13"/><rect x="80" y="28" width="160" height="196" rx="10" fill="#fff"/>
${bar(98, 48, 70, "#0b0d12", 10)}${[0, 1, 2, 3].map((i) => bar(98, 78 + i * 22, [78, 60, 86, 66][i]) + bar(196, 78 + i * 22, 26, "#0d7482")).join("")}
<path d="M98 172H222" stroke="#0b0d12" stroke-width="3" stroke-linecap="round"/>${bar(98, 186, 50, "#0b0d12", 9)}</g>
<g transform="translate(226 190)"><circle r="30" fill="#0b0d12"/><circle r="20" fill="#8caa13"/><path d="M-9 0l6 7l12-13" fill="none" stroke="#0b0d12" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></g>`),
  compass:
    svg(`<ellipse cx="150" cy="230" rx="88" ry="9" fill="#0b0d12" fill-opacity=".13"/><circle cx="160" cy="124" r="94" fill="#0b0d12"/><circle cx="160" cy="124" r="77" fill="#fff"/>
${[0, 90, 180, 270].map((a) => `<rect x="157" y="54" width="6" height="14" rx="3" fill="#0b0d12" transform="rotate(${a} 160 124)"/>`).join("")}
<g transform="rotate(34 160 124)"><path d="M160 124c-19-22-17-47 0-66c17 19 19 44 0 66Z" fill="#0d7482"/><path d="M160 124c-19-22-17-47 0-66Z" fill="#0a5c68"/><path d="M160 124c-19 22-17 47 0 66c17-19 19-44 0-66Z" fill="#8caa13"/><path d="M160 124c-19 22-17 47 0 66Z" fill="#7a960d"/></g><circle cx="160" cy="124" r="8" fill="#0b0d12"/>`),
  envelope:
    svg(`<rect x="70" y="74" width="204" height="136" rx="12" fill="#0b0d12" fill-opacity=".13"/><rect x="58" y="60" width="204" height="136" rx="12" fill="#fff"/>
<path d="M62 68l98 74l98-74" fill="none" stroke="#0b0d12" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>${o(160, 150, 1.1)}<path d="M160 126c-12-11-11-24 0-35c11 11 12 24 0 35Z" fill="#0d7482" stroke="#fff" stroke-width="2.5"/>`),
  // The eight below belong to the reporting and communications pages.
  footprint: svg(`<ellipse cx="156" cy="232" rx="78" ry="8" fill="#0b0d12" fill-opacity=".13"/>
<g transform="translate(146 228)rotate(9)scale(5 3.8)"><path d="${LF}" fill="#0d7482"/><path d="${LH}" fill="#0a5c68"/></g>
${[
  [112, 62, 0.98],
  [156, 34, 0.8],
  [196, 40, 0.68],
  [228, 60, 0.58],
  [250, 88, 0.5],
]
  .map((t) => o(...t))
  .join("")}`),
  matrix:
    svg(`<rect x="62" y="42" width="220" height="190" rx="12" fill="#0b0d12" fill-opacity=".13"/><rect x="50" y="28" width="220" height="190" rx="12" fill="#fff"/>
<rect x="164" y="48" width="88" height="70" rx="10" fill="#e6eebe"/><path d="M78 46V190H252" fill="none" stroke="#0b0d12" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
${[
  [104, 162],
  [130, 130],
  [152, 168],
  [110, 102],
  [196, 160],
  [228, 142],
  [142, 84],
]
  .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7.5" fill="#c9d2b4"/>`)
  .join("")}
<circle cx="188" cy="98" r="10" fill="#0d7482"/>${o(226, 74, 0.82)}${bar(120, 200, 92)}`),
  score:
    svg(`<rect x="46" y="48" width="184" height="176" rx="12" fill="#0b0d12" fill-opacity=".13"/><rect x="34" y="34" width="184" height="176" rx="12" fill="#fff"/>
${[0, 1, 2, 3].map((i) => bar(52, 56 + i * 38, [44, 60, 38, 52][i], "#0b0d12", 8) + `<rect x="52" y="${72 + i * 38}" width="148" height="11" rx="5.5" fill="#e3e9d2"/><rect x="52" y="${72 + i * 38}" width="${[122, 92, 136, 70][i]}" height="11" rx="5.5" fill="${i % 2 ? "#8caa13" : "#0d7482"}"/>`).join("")}
${[154, 206].map((r) => `<g transform="translate(246 168)rotate(${r})scale(1.5)"><path d="${LF}" fill="#0d7482"/><path d="${LH}" fill="#0a5c68"/></g>`).join("")}
<circle cx="246" cy="150" r="36" fill="#0b0d12"/><circle cx="246" cy="150" r="24.5" fill="#8caa13"/><path d="M237 161l9-23l9 23M240.500 154h11" fill="none" stroke="#0b0d12" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`),
  climate:
    svg(`${o(248, 62, 1.2)}<rect x="104" y="72" width="116" height="170" rx="10" fill="#0b0d12" fill-opacity=".13"/><rect x="92" y="60" width="116" height="180" rx="10" fill="#fff"/>
${[0, 1, 2, 3].map((j) => [0, 1, 2].map((i) => `<rect x="${108 + i * 30}" y="${78 + j * 30}" width="20" height="18" rx="4" fill="${(i + j) % 3 == 1 ? "#0d7482" : "#e3e9d2"}"/>`).join("")).join("")}
<path d="M-10 196${"q20-16 40 0t40 0".repeat(5)}V260H-10Z" fill="#2f9aa0"/><path d="M-30 216${"q20-14 40 0t40 0".repeat(5)}V260H-30Z" fill="#0d7482"/>`),
  assure:
    svg(`<rect x="74" y="50" width="160" height="186" rx="10" fill="#0b0d12" fill-opacity=".13"/><rect x="62" y="38" width="160" height="186" rx="10" fill="#fff"/><rect x="110" y="26" width="64" height="26" rx="9" fill="#0b0d12"/>
${[0, 1, 2, 3].map((i) => `<circle cx="88" cy="${84 + i * 33}" r="10" fill="#8caa13"/><path d="M83 ${84 + i * 33}l4 4l7-8" fill="none" stroke="#0b0d12" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>` + bar(110, 80 + i * 33, [86, 66, 92, 58][i])).join("")}
<path d="M246 196l26 30" stroke="#0b0d12" stroke-width="13" stroke-linecap="round"/><circle cx="226" cy="172" r="38" fill="#0b0d12"/><circle cx="226" cy="172" r="27" fill="#e6eebe"/><path d="M214 172l8 9l16-18" fill="none" stroke="#0d7482" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>`),
  speak:
    svg(`<path d="M68 54h170a18 18 0 0 1 18 18v80a18 18 0 0 1-18 18H132l-44 34l8-34H68a18 18 0 0 1-18-18V72a18 18 0 0 1 18-18Z" fill="#0b0d12" fill-opacity=".13"/>
<path d="M56 40h170a18 18 0 0 1 18 18v80a18 18 0 0 1-18 18H120l-44 34l8-34H56a18 18 0 0 1-18-18V58a18 18 0 0 1 18-18Z" fill="#fff"/>
${bar(60, 64, 92, "#0b0d12", 9)}${bar(60, 88, 150)}${bar(60, 104, 124)}${bar(60, 120, 138)}
<path d="M196 136h78a16 16 0 0 1 16 16v44a16 16 0 0 1-16 16h-6l6 28l-36-28h-42a16 16 0 0 1-16-16v-44a16 16 0 0 1 16-16Z" fill="#0d7482"/>
${[212, 235, 258].map((x) => `<circle cx="${x}" cy="174" r="7" fill="#c9dc5a"/>`).join("")}`),
  claim:
    svg(`<g transform="rotate(-8 160 125)"><path d="M72 140l46-50h134v100H118Z" fill="#0b0d12" fill-opacity=".13" stroke="#0b0d12" stroke-opacity=".13" stroke-width="18" stroke-linejoin="round"/>
<path d="M60 126l46-50h134v100H106Z" fill="#fff" stroke="#fff" stroke-width="18" stroke-linejoin="round"/><circle cx="96" cy="126" r="9" fill="none" stroke="#0b0d12" stroke-width="4.5"/>
<g transform="translate(146 158)scale(1.9)"><path d="${LF}" fill="#0d7482"/><path d="${LH}" fill="#0a5c68"/></g>${bar(176, 96, 54, "#0b0d12", 9)}${bar(176, 118, 46)}${bar(176, 134, 36)}</g>
<g transform="translate(240 190)"><circle r="30" fill="#0b0d12"/><circle r="20" fill="#8caa13"/><path d="M-9 0l6 7l12-13" fill="none" stroke="#0b0d12" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></g>`),
  people: svg(`${[
    [216, 50],
    [250, 158],
    [160, 220],
    [70, 158],
    [104, 50],
  ]
    .map(([x, y]) => `<path d="M160 128L${x} ${y}" stroke="#0b0d12" stroke-width="3.5" stroke-linecap="round"/>`)
    .join("")}
${[
  [216, 50, "#0d7482"],
  [250, 158, "#8caa13"],
  [160, 220, "#0b0d12"],
  [70, 158, "#0d7482"],
  [104, 50, "#8caa13"],
]
  .map(
    ([x, y, c]) =>
      `<g transform="translate(${x} ${y})"><circle cy="3" r="25" fill="#0b0d12" fill-opacity=".13"/><circle r="25" fill="#fff"/><circle cy="-7" r="7" fill="${c}"/><path d="M-12 14a12 11 0 0 1 24 0Z" fill="${c}"/></g>`,
  )
  .join("")}
${o(160, 128, 1.5)}<path d="M160 96c-16-15-15-33 0-48c15 15 16 33 0 48Z" fill="#0d7482" stroke="#fff" stroke-width="3"/>`),
  rings: svg(
    `<g data-s="3"><circle cx="200" cy="200" r="192" fill="#3d9aa0"/><text x="200" y="366" class="rl ink">Scope 3</text></g>
<g data-s="2"><circle cx="200" cy="200" r="130" fill="#0d7482"/><text x="200" y="304" class="rl">Scope 2</text></g>
<g data-s="1"><circle cx="200" cy="200" r="68" fill="#0b0d12"/><circle cx="200" cy="200" r="47" fill="#8caa13"/><path d="M200 132c-22-20-20-45 0-64c20 19 22 44 0 64Z" fill="#c9dc5a"/><path d="M200 132c-22-20-20-45 0-64Z" fill="#a9c72a"/><text x="200" y="206" class="rl ink">Scope 1</text></g>`,
    400,
    400,
    ' class="rings"',
  ),
};
