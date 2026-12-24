// Hero scene for the Albero homepage, in a soft style. A real tree shape: one trunk that divides into limbs,
// clumps of foliage with leafy edges at the limb ends, and roots that grow out of the trunk's own base.
// Light comes from the upper right. Exports one <svg> string.
// The fruit are not drawn here: each one is part of its link in the page, so it can be clicked and can react.
let seed = 23;
const R = () => (seed = (seed * 16807) % 2147483647) / 2147483647,
  r = (a, b) => a + R() * (b - a),
  f = (n) => +n.toFixed(1);
const B = (p, t) => {
  const u = 1 - t;
  return [0, 1].map((i) => u ** 3 * p[0][i] + 3 * u * u * t * p[1][i] + 3 * u * t * t * p[2][i] + t ** 3 * p[3][i]);
};
const A = (p, t) => {
  const u = 1 - t,
    d = [0, 1].map(
      (i) => 3 * u * u * (p[1][i] - p[0][i]) + 6 * u * t * (p[2][i] - p[1][i]) + 3 * t * t * (p[3][i] - p[2][i]),
    );
  return Math.atan2(d[1], d[0]);
};
// A tapered limb along a cubic curve, from width w0 to w1.
const limb = (p, w0, w1, n = 18, wf) => {
  const a = [],
    b = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n,
      [x, y] = B(p, t),
      g = A(p, t),
      w = (wf ? wf(t) : w0 + (w1 - w0) * t ** 0.8) / 2,
      nx = Math.sin(g),
      ny = -Math.cos(g);
    a.push([x + nx * w, y + ny * w]);
    b.unshift([x - nx * w, y - ny * w]);
  }
  return (
    "M" +
    a
      .concat(b)
      .map((pt) => pt.map(f).join(" "))
      .join("L") +
    "Z"
  );
};
// A limb that leaves its parent in the parent's own direction and then bends away by turn radians.
const shoot = (m, t, turn, len, w0, w1) => {
  const [x, y] = B(m, t),
    g0 = A(m, t),
    g = g0 + turn,
    c0 = [Math.cos(g0), Math.sin(g0)],
    c = [Math.cos(g), Math.sin(g)];
  return limb(
    [
      [x, y],
      [x + c0[0] * len * 0.34, y + c0[1] * len * 0.34],
      [x + c0[0] * len * 0.3 + c[0] * len * 0.4, y + c0[1] * len * 0.3 + c[1] * len * 0.4],
      [x + c0[0] * len * 0.24 + c[0] * len * 0.86, y + c0[1] * len * 0.24 + c[1] * len * 0.86],
    ],
    w0,
    w1,
    12,
  );
};
// Wood. Every limb starts inside the trunk and runs with it before turning away, so the joins are smooth.
// The limbs and the roots all begin deep inside the trunk, so none of their ends show.
const LIMBS = [
  [
    [391, 566],
    [383, 470],
    [262, 424],
    [128, 340],
  ],
  [
    [394, 556],
    [384, 420],
    [292, 330],
    [216, 182],
  ],
  [
    [398, 548],
    [392, 400],
    [356, 232],
    [330, 92],
  ],
  [
    [402, 548],
    [409, 400],
    [450, 232],
    [484, 80],
  ],
  [
    [406, 556],
    [418, 420],
    [516, 322],
    [590, 170],
  ],
  [
    [409, 566],
    [421, 470],
    [548, 420],
    [674, 334],
  ],
];
const ROOTS = [
  [
    [391, 556],
    [383, 652],
    [318, 728],
    [214, 730],
  ],
  [
    [395, 566],
    [386, 694],
    [338, 780],
    [262, 826],
  ],
  [
    [400, 572],
    [404, 702],
    [424, 790],
    [406, 852],
  ],
  [
    [405, 566],
    [432, 686],
    [520, 738],
    [618, 772],
  ],
  [
    [409, 556],
    [440, 646],
    [584, 676],
    [708, 700],
  ],
];
// the trunk flares towards the ground and widens a little where it divides
const wood = [
  limb(
    [
      [400, 646],
      [404, 590],
      [396, 536],
      [400, 440],
    ],
    0,
    0,
    22,
    (t) => 48 + 40 * (1 - t) ** 4 + 12 * t ** 3,
  ),
  ...LIMBS.map((m, i) => limb(m, [27, 30, 32, 32, 30, 27][i], 7)),
  shoot(LIMBS[0], 0.56, 0.75, 96, 13, 5),
  shoot(LIMBS[1], 0.5, -0.7, 110, 14, 5),
  shoot(LIMBS[1], 0.66, 0.8, 90, 12, 5),
  shoot(LIMBS[4], 0.5, 0.7, 110, 14, 5),
  shoot(LIMBS[4], 0.66, -0.8, 90, 12, 5),
  shoot(LIMBS[5], 0.56, -0.75, 96, 13, 5),
  shoot(LIMBS[2], 0.6, -0.6, 80, 11, 5),
  shoot(LIMBS[3], 0.6, 0.6, 80, 11, 5),
].join("");
const roots = [
  ...ROOTS.map((m, k) => limb(m, [30, 28, 27, 28, 30][k], k ? 6 : 4.4)),
  shoot(ROOTS[1], 0.5, 0.55, 104, 11, 5),
  shoot(ROOTS[2], 0.52, -0.5, 92, 10, 5),
  shoot(ROOTS[3], 0.46, 0.55, 108, 11, 5),
  shoot(ROOTS[4], 0.44, 0.5, 112, 11, 5),
  shoot(ROOTS[0], 0.6, 0.42, 88, 10, 5),
].join("");
let rail = "M" + B(ROOTS[0], 0.8).map(f).join(" ") + "L214 730";
for (let x = 214, i = 0; x > -2400; x -= 240, i++)
  rail += `C${x - 80} ${730 + (i % 2 ? 5 : -5)} ${x - 160} ${730 + (i % 2 ? -5 : 5)} ${x - 240} 730`;
// Foliage colour, from deep shade (0) to full light (1).
const RAMP = [
  [6, 70, 83],
  [10, 98, 112],
  [17, 130, 145],
  [49, 166, 167],
  [136, 220, 204],
];
const ramp = (v) => {
  v = Math.max(0, Math.min(0.999, v)) * 4;
  const i = Math.floor(v),
    t = v - i;
  return (
    "#" +
    RAMP[i]
      .map((c, k) =>
        Math.round(c + (RAMP[i + 1][k] - c) * t)
          .toString(16)
          .padStart(2, "0"),
      )
      .join("")
  );
};
// Clumps as [x, y, half-width, half-height, front?]. Back clumps sit behind the limbs, front clumps hide the limb ends.
const CLUMPS = [
  [262, 286, 118, 74, 0],
  [400, 178, 150, 92, 0],
  [548, 280, 118, 74, 0],
  [400, 318, 116, 58, 0],
  [150, 326, 88, 56, 1],
  [222, 184, 98, 64, 1],
  [336, 100, 96, 62, 1],
  [486, 92, 100, 64, 1],
  [596, 174, 98, 64, 1],
  [664, 320, 90, 56, 1],
  [400, 222, 112, 68, 1],
  [296, 296, 78, 46, 1],
  [508, 292, 80, 46, 1],
];
let defs = "";
const clump = ([cx, cy, rx, ry, front], i) => {
  const n = 12,
    rad = [...Array(n)].map(() => r(0.86, 1.1)),
    at = (a) => {
      const u = ((((a / (2 * Math.PI)) * n) % n) + n) % n,
        j = Math.floor(u),
        t = u - j,
        s = t * t * (3 - 2 * t);
      return rad[j] + (rad[(j + 1) % n] - rad[j]) * s;
    },
    pt = (a, k = 1) => [cx + Math.cos(a) * rx * at(a) * k, cy + Math.sin(a) * ry * at(a) * k];
  // a closed smooth curve through points on the clump's wavy edge
  const P = [...Array(24)].map((_, j) => pt((j / 24) * 2 * Math.PI));
  let d = "M" + P[0].map(f).join(" ");
  for (let j = 0; j < 24; j++) {
    const p0 = P[(j + 23) % 24],
      p1 = P[j],
      p2 = P[(j + 1) % 24],
      p3 = P[(j + 2) % 24];
    d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`;
  }
  // brightness: clumps up and to the right catch more light, back clumps sit in shade
  const b = 0.5 + ((cx - 400) * 0.5 - (cy - 230) * 0.62) / 560 - (front ? 0 : 0.2),
    v = [b + 0.3, b + 0.03, b - 0.25],
    x1 = cx + rx * 0.5,
    y1 = cy - ry,
    x2 = cx - rx * 0.5,
    y2 = cy + ry,
    L = (x2 - x1) ** 2 + (y2 - y1) ** 2;
  const local = (x, y) => {
    const s = Math.max(0, Math.min(1, ((x - x1) * (x2 - x1) + (y - y1) * (y2 - y1)) / L));
    return s < 0.5 ? v[0] + (v[1] - v[0]) * s * 2 : v[1] + (v[2] - v[1]) * (s - 0.5) * 2;
  };
  defs += `<linearGradient id="c${i}" gradientUnits="userSpaceOnUse" x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}"><stop offset="0" stop-color="${ramp(v[0])}"/><stop offset=".5" stop-color="${ramp(v[1])}"/><stop offset="1" stop-color="${ramp(v[2])}"/></linearGradient>`;
  const leaf = (x, y, a, len, fill, o) =>
    `<use href="#lf" transform="translate(${Math.round(x)} ${Math.round(y)})rotate(${Math.round(a * 57.296)})scale(${(len / 100).toFixed(2).slice(1)})" fill="${fill}"${o ? ` opacity="${o}"` : ""}/>`;
  let edge = "",
    inner = "";
  const m = Math.round((rx + ry) * 0.21);
  // leaves around the edge point outwards, so the outline reads as foliage
  for (let j = 0; j < m; j++) {
    const a = ((j + r(-0.3, 0.3)) / m) * 2 * Math.PI,
      [x, y] = pt(a, 0.86),
      out = Math.atan2(Math.sin(a) * rx, Math.cos(a) * ry) + r(-0.55, 0.55);
    edge += leaf(x, y, out, r(34, 50), ramp(local(x, y) + r(-0.03, 0.05)));
  }
  // a scatter of lighter and darker leaves inside gives the surface some texture
  for (let j = 0; j < 9; j++) {
    const a = r(0, 6.283),
      k = Math.sqrt(R()) * 0.7,
      [x, y] = pt(a, k),
      lit = R() < 0.6;
    inner += leaf(x, y, r(-2.4, -0.3), r(30, 46), ramp(local(x, y) + (lit ? 0.13 : -0.1)), lit ? ".75" : ".6");
  }
  return `<g filter="url(#sh${front ? "" : "b"})">${edge}<path d="${d}" fill="url(#c${i})"/>${inner}</g>`;
};
const back = CLUMPS.map((c, i) => (c[4] ? "" : clump(c, i))).join(""),
  front = CLUMPS.map((c, i) => (c[4] ? clump(c, i) : "")).join("");
const far = (x) => 538 - 30 * Math.sin(x / 230 + 0.6) - 14 * Math.sin(x / 83),
  mid = (x) => 582 - 16 * Math.sin(x / 170 + 2) - 7 * Math.sin(x / 57 + 1),
  grs = (x) => 604 - 4 * Math.sin(x / 120 + 1) - 2 * Math.sin(x / 40);
const wave = (fn, y1) => {
  let d = "",
    px,
    py;
  for (let x = -2400; x <= 3300; x += 100) {
    const y = fn(x);
    d += px === undefined ? `M${x} ${f(y)}` : `Q${px} ${f(py)} ${(px + x) / 2} ${f((py + y) / 2)}`;
    px = x;
    py = y;
  }
  return d + `L3300 ${y1}L-2400 ${y1}Z`;
};
const turbine = (x, h, a) => {
  const y = far(x) + 12,
    t = y - h;
  return (
    `<path class="tb" stroke-width="3.4" d="M${x} ${f(y)}V${f(t)}"/>` +
    [0, 120, 240]
      .map((d) => {
        const g = ((a + d) * Math.PI) / 180;
        return `<path class="tb" stroke-width="3" d="M${x} ${f(t)}l${f(Math.cos(g) * h * 0.42)} ${f(Math.sin(g) * h * 0.42)}"/>`;
      })
      .join("")
  );
};
const v = (id, a, b, y1, y2) =>
  `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="${y1}" x2="0" y2="${y2}"><stop offset="0" style="stop-color:var(${a})"/><stop offset="1" style="stop-color:var(${b})"/></linearGradient>`;
const BOX = 'x="60" y="40" width="700" height="830"';
module.exports = `<svg viewBox="0 0 800 860" aria-hidden="true" focusable="false"><defs>${defs}<path id="lf" d="M0 0C22-34 68-36 95-7Q102 0 95 7C68 36 22 34 0 0Z"/>
${v("gfar", "--far2", "--far", 500, 620)}${v("gmid", "--mid2", "--mid", 560, 630)}${v("ggrs", "--grass2", "--grass", 598, 626)}${v("gsoil", "--soil2", "--soil", 620, 900)}
<linearGradient id="gwood" gradientUnits="userSpaceOnUse" x1="352" y1="0" x2="450" y2="0"><stop offset="0" stop-color="#052d34"/><stop offset=".55" stop-color="#0a4c57"/><stop offset="1" stop-color="#1f7f8b"/></linearGradient>
<linearGradient id="gunder" gradientUnits="userSpaceOnUse" x1="0" y1="360" x2="0" y2="530"><stop offset="0" stop-color="#03222a" stop-opacity=".7"/><stop offset="1" stop-color="#03222a" stop-opacity="0"/></linearGradient>
<linearGradient id="groot" gradientUnits="userSpaceOnUse" x1="0" y1="590" x2="0" y2="668"><stop offset="0" stop-color="#7fae1e" stop-opacity="0"/><stop offset=".5" stop-color="#9cc22c" stop-opacity=".82"/><stop offset="1" style="stop-color:var(--root)"/></linearGradient>
<filter id="soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9"/></filter>
<filter id="sh" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="-3" dy="9" stdDeviation="9" flood-color="#032a31" flood-opacity=".4"/></filter><filter id="shb" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="-2" dy="6" stdDeviation="8" flood-color="#032a31" flood-opacity=".2"/></filter>
<filter id="goo" filterUnits="userSpaceOnUse" ${BOX}><feGaussianBlur stdDeviation="5"/><feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 20 -6"/></filter>
<mask id="mwood" maskUnits="userSpaceOnUse" ${BOX}><g fill="#fff" filter="url(#goo)"><path d="${wood}"/><path d="${roots}"/><path d="${rail}" fill="none" stroke="#fff" stroke-width="4.4"/></g></mask>
<clipPath id="under"><rect x="-2400" y="622" width="5700" height="300"/></clipPath></defs>
${turbine(26, 84, 20)}${turbine(84, 64, 75)}${turbine(-52, 56, 50)}<path fill="url(#gfar)" d="${wave(far, 640)}"/><path fill="url(#gmid)" d="${wave(mid, 640)}"/>
<path class="bird" d="M30 150q7-8 13 0q6-8 13 0M78 118q5-6 10 0q5-6 10 0"/>
<path fill="url(#ggrs)" d="${wave(grs, 640)}"/><rect fill="url(#gsoil)" x="-2400" y="620" width="5700" height="2400"/>
<ellipse cx="386" cy="618" rx="220" ry="12" fill="#04262c" opacity=".3" filter="url(#soft)"/>
<path class="root" d="${roots}" filter="url(#soft)" opacity=".3" clip-path="url(#under)"/>
${back}
<g mask="url(#mwood)"><rect ${BOX} fill="url(#gwood)"/><rect ${BOX} fill="url(#gunder)"/><rect ${BOX} fill="url(#groot)"/></g>
<path class="rail" d="${rail}"/>
${front}</svg>`;
