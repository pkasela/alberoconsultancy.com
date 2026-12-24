// Builds every page of alberoconsultancy.com into the repository root, with sitemap.xml, robots.txt and llms.txt.
// Run it with: node tools/build/build.js
// Page text lives in this file and in services.js. Styles and behaviour are written by hand in assets/site.css and assets/site.js.
const fs = require("fs"),
  path = require("path"),
  scene = require("./scene.js"),
  art = require("./art.js");
const ROOT = path.resolve(__dirname, "../..") + "/",
  BASE = "https://alberoconsultancy.com";
// the date the sourced facts were last checked, as shown on the pages and in the sitemap
const CHECKED = "24 December 2026",
  STAMP = "2026-12-24";
// Albero's phone number, written once. The call link, the WhatsApp link and the data for search engines all come from it.
const PHONE = "+971555370611";
const PHONE_SHOWN = PHONE.replace(/^(\+971)(\d{2})(\d{3})(\d{4})$/, "$1 $2 $3 $4");
const WHATSAPP = "https://wa.me/" + PHONE.slice(1);
// Where Albero works: all seven emirates and the wider GCC. The office itself is in Sharjah.
const EMIRATES = ["Abu Dhabi", "Dubai", "Sharjah", "Ajman", "Umm Al Quwain", "Ras Al Khaimah", "Fujairah"];
const AREA = EMIRATES.slice(0, -1).join(", ") + " and " + EMIRATES[6];
// the other five members of the Gulf Cooperation Council
const GCC = ["Bahrain", "Kuwait", "Oman", "Qatar", "Saudi Arabia"];
// the line under the buttons at the top of each page: a small pin and one sentence
const WHERE =
  '<p class="where"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 22s7-7.2 7-12.2A7 7 0 0 0 5 9.8C5 14.8 12 22 12 22Z" fill="currentColor"/><circle cx="12" cy="9.6" r="2.6" fill="#fff"/></svg><span>Serving Abu Dhabi, Dubai, Sharjah, the other emirates and the wider GCC.</span></p>';
// the address of a page: the homepage is "/", every other page is its slug with no ".html"
const u = (slug) => (slug == "home" ? "/" : "/" + slug);
const a = (url, t) => `<a href="${url}" target="_blank" rel="noopener">${t}</a>`;
const S = {
  ghg: a(
    "https://ghgprotocol.org/sites/default/files/standards/ghg-protocol-revised.pdf",
    "GHG Protocol Corporate Standard",
  ),
  gri: a("https://www.globalreporting.org/standards/", "GRI"),
  ifrs: a(
    "https://www.ifrs.org/supporting-implementation/supporting-materials-for-ifrs-sustainability-disclosure-standards/ifrs-s1/",
    "IFRS Foundation",
  ),
  gbp: a(
    "https://www.icmagroup.org/assets/documents/Sustainable-finance/2025-updates/Green-Bond-Principles-GBP-June-2025.pdf",
    "ICMA Green Bond Principles",
  ),
  sll: a(
    "https://www.icmagroup.org/assets/documents/Regulatory/Green-Bonds/LMASustainabilityLinkedLoanPrinciples-270919.pdf",
    "Sustainability Linked Loan Principles",
  ),
  ipcc: a("https://www.ipcc.ch/sr15/chapter/glossary/", "IPCC glossary"),
  law: a("https://uaelegislation.gov.ae/en/legislations/2558", "UAE Legislation"),
  sfwg: a(
    "https://rulebook.centralbank.ae/en/rulebook/principles-sustainability-related-disclosures",
    "Central Bank of the UAE Rulebook",
  ),
  wam: a(
    "https://www.wam.ae/en/article/3d0ti936-uae-sustainable-finance-working-group-issues-fifth",
    "Emirates News Agency",
  ),
  nz: a(
    "https://www.wam.ae/en/article/hszrfv1p-uae-unveils-national-net-zero-2050-pathway-cop27",
    "Emirates News Agency",
  ),
  ct: a(
    "https://u.ae/en/information-and-services/finance-and-investment/taxation/corporate-tax",
    "UAE Government portal",
  ),
  file: a(
    "https://tax.gov.ae/en/media.centre/News/federal.tax.authority.calls.on.all.persons.subject.to.corporate.tax.to.file.their.tax.returns.and.pay.the.corporate.tax.due.within.the.specified.timeframes.to.avoid.latepayment.penalties.aspx",
    "Federal Tax Authority",
  ),
  sbr: a(
    "https://tax.gov.ae/DataFolder/Files/Guides/CT/Small%20Business%20Relief%20Guide%20-%20EN%20-%2027%2008%202023.pdf",
    "Federal Tax Authority guide",
  ),
  vat: a("https://tax.gov.ae/en/taxes/Vat/vat.topics/registration.for.vat.aspx", "Federal Tax Authority"),
  ifrs2: a(
    "https://www.ifrs.org/sustainability/knowledge-hub/introduction-to-issb-and-ifrs-sustainability-disclosure-standards/",
    "IFRS Foundation introduction to IFRS S2",
  ),
  gri3: a(
    "https://www.globalreporting.org/publications/documents/english/gri-3-material-topics-2021/",
    "GRI 3: Material Topics 2021",
  ),
  gri1: a(
    "https://www.globalreporting.org/publications/documents/english/gri-1-foundation-2021/",
    "GRI 1: Foundation 2021",
  ),
  issa: a(
    "https://www.iaasb.org/focus-areas/understanding-international-standard-sustainability-assurance-5000",
    "IAASB on ISSA 5000",
  ),
  cdp: a("https://www.cdp.net/en/data/scores", "CDP"),
  eco: a("https://ecovadis.com/suppliers/ecovadis-medals-and-badges/", "EcoVadis"),
  iso: a("https://www.iso.org/standard/14021", "ISO 14021"),
  aa: a("https://www.accountability.org/standards/aa1000-stakeholder-engagement", "AccountAbility"),
  cons: a(
    "https://u.ae/en/information-and-services/justice-safety-and-the-law/consumer-protection",
    "UAE Government portal",
  ),
  claw: a("https://uaelegislation.gov.ae/en/legislations/1455", "UAE Legislation"),
  einv: a(
    "https://tax.gov.ae/Datafolder/Files/Pdf/2026/legislation/Ministerial%20Decision%20No.%20244%20of%202025%20on%20The%20Implementation%20of%20the%20Electronic%20Invoicing%20System%20-%20publishing%20-%2007%202026.pdf",
    "Ministerial Decision 244 of 2025",
  ),
};
// The order the work happens in. Every menu, list of services and the sitemap follow it, however the lists below are written:
// plan first, then report, then finance; the reporting cycle from deciding what matters to being rated; listening before telling.
const ORDER = [
  "home",
  "net-zero-planning",
  "esg-reporting",
  "sustainable-finance",
  "materiality-assessments",
  "carbon-footprint-reports",
  "climate-risk-disclosure",
  "assurance-readiness",
  "esg-ratings-questionnaires",
  "stakeholder-engagement",
  "green-claims-review",
  "sustainability-communications",
  "tax-advisory",
  "accounting-compliance",
  "business-advisory",
  "contact",
];
const inOrder = (list) => [...list].sort((a, b) => ORDER.indexOf(a[0]) - ORDER.indexOf(b[0]));
// The header shows Home and the three lead services. "What we do" opens a panel that lists every service by group.
const NAV = inOrder([
  ["home", "Home"],
  ["net-zero-planning", "Net zero planning"],
  ["esg-reporting", "ESG reporting"],
  ["sustainable-finance", "Sustainable finance"],
]);
const LEAD = inOrder([
  ["net-zero-planning", "Net zero planning"],
  ["esg-reporting", "ESG reporting"],
  ["sustainable-finance", "Sustainable finance"],
]);
// The four groups of services, named for what each one helps a business do.
const groups = () => [
  ["Plan, report &amp; finance", LEAD],
  ["Measure &amp; disclose", REP],
  ["Engage &amp; communicate", COM],
  ["Comply &amp; grow", SVC],
];
// A few words under each service in the "What we do" panel. The last three shorten Albero's own sentences.
const HOOK = {
  "net-zero-planning": "Targets, and a route to reach them",
  "esg-reporting": "Your performance, clearly told",
  "sustainable-finance": "Funding linked to greener outcomes",
  "materiality-assessments": "Find what matters most",
  "carbon-footprint-reports": "Know your emissions",
  "climate-risk-disclosure": "Climate risk in financial terms",
  "assurance-readiness": "Figures ready to be checked",
  "esg-ratings-questionnaires": "CDP, EcoVadis and customer requests",
  "stakeholder-engagement": "Hear what people expect",
  "green-claims-review": "Claims you can stand behind",
  "sustainability-communications": "Results, shared clearly",
  "tax-advisory": "Complex tax rules, simplified",
  "accounting-compliance": "Transparent, timely reporting",
  "business-advisory": "Challenges into opportunities",
};
// The lists of services by group. With "rich", each service also gets its few words.
const cols = (p, rich) =>
  groups()
    .map(
      ([t, l]) =>
        `<div><b>${t}</b>${l.map((s) => `<a href="${u(s[0])}"${p && p.slug == s[0] ? ' aria-current="page"' : ""}>${s[1]}${rich ? `<small>${HOOK[s[0]]}</small>` : ""}</a>`).join("")}</div>`,
    )
    .join("");
const head = (p) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${p.title}</title>
<meta name="description" content="${p.desc}">
${p.path ? `<link rel="canonical" href="${BASE + p.path}">` : '<meta name="robots" content="noindex">'}
<meta property="og:type" content="website">
<meta property="og:site_name" content="Albero Consultancy">
<meta property="og:title" content="${p.title}">
<meta property="og:description" content="${p.desc}">
${p.path ? `<meta property="og:url" content="${BASE + p.path}">\n` : ""}<meta property="og:image" content="${BASE}/assets/share.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Albero Consultancy: a tree whose fruit are net zero planning, ESG reporting and sustainable finance">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/favicon.png" type="image/png">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<link rel="preload" href="/assets/fonts/outfit.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/albert-sans.woff2" as="font" type="font/woff2" crossorigin>
<script>document.documentElement.classList.add('js');try{if(localStorage.getItem('albero:ecoMode')==='on')document.documentElement.classList.add('eco')}catch(e){}</script>
<link rel="stylesheet" href="/assets/site.css">
<!--ld-->
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="wrap">
<a class="brand" href="/"><img class="light" src="/assets/logo.png" width="775" height="440" alt="Albero Consultancy, home"><img class="dark" src="/assets/logo_eco.png" width="775" height="440" alt="Albero Consultancy, home"></a>
<button class="burger" id="burger" aria-expanded="false" aria-controls="nav">Menu</button>
<nav id="nav" aria-label="Main">${NAV.map((n) => `<a href="${u(n[0])}"${n[0] == "home" ? ' class="home"' : ""}${p.slug == n[0] ? ' aria-current="page"' : ""}>${n[1]}</a>`).join("")}<button class="more" id="more" aria-expanded="false" aria-controls="mega">What we do</button>
<div class="mega" id="mega">${cols(p, true)}</div><a class="btn" href="/contact">Talk to us</a></nav>
<button class="eco-toggle" id="eco" aria-pressed="false">Eco: Off</button>
</div></header>
<main id="main">`;
const band = `<section class="band contact" id="contact"><div class="wrap split">
<div><h2>Ready when you are</h2><p>Reach out and we’ll respond within one business day.</p>
<div class="acts"><a class="btn" href="${WHATSAPP}" target="_blank" rel="noopener">Chat on WhatsApp</a><a class="btn alt" href="mailto:info@alberoconsultancy.com?subject=Project%20Brief%20%E2%80%94%20Albero">Send a brief</a></div></div>
<dl><div><dt>Call</dt><dd><a href="tel:${PHONE}">${PHONE_SHOWN}</a></dd></div>
<div><dt>Email</dt><dd><a href="mailto:info@alberoconsultancy.com">info@alberoconsultancy.com</a></dd></div>
<div><dt>Hours</dt><dd>Mon–Sat, 9:00–18:00 (Gulf Standard Time)</dd></div>
<div><dt>Serving</dt><dd>All seven emirates: ${AREA}. Also the wider GCC.</dd></div>
<div><dt>Office</dt><dd>SRTIP, Block B/ B51/051 Sharjah<br><a href="https://maps.app.goo.gl/oqKeGGFRvKuiDHdM8" target="_blank" rel="noopener">Open in Maps</a></dd></div></dl>
</div></section>`;
const foot = (p) => `</main>${p.slug == "contact" ? "" : band}
<footer><svg viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true"><path d="M0 6C12 2 22 9 36 5S62 2 76 6S92 8 100 4" fill="none" stroke="#c9dc5a" stroke-width="4" vector-effect="non-scaling-stroke"/></svg>
<div class="wrap"><div><img src="/assets/logo_eco.png" width="775" height="440" alt="Albero Consultancy"><span>© <span id="year">2026</span> Albero. All rights reserved.</span></div>
${cols()}
<div><b>Albero</b><a href="/">Home</a><a href="/contact">Contact</a><a href="#" aria-label="Albero on LinkedIn">LinkedIn</a><a href="#" aria-label="Albero on X">X</a><a href="#" aria-label="Albero on Instagram">Instagram</a></div></div></footer>
<script src="/assets/site.js"></script>
</body></html>`;
// The fruit marker on the tree is the logo's own mark, drawn softly: a dark ring, a glossy olive core and a teal leaf.
// The leaf is the logo's teal, so a pale glow sits behind it to lift it off the teal crown.
// Each copy carries its own gradients and filters, named with k, so several can share a page.
const LEAF = "M0-20C-25-38-24-66 0-90C24-66 25-38 0-20Z";
const fruitSvg = (k) => `<svg viewBox="-46 -96 92 150" aria-hidden="true" focusable="false"><defs>
<radialGradient id="fc${k}" cx=".62" cy=".3" r=".8"><stop offset="0" stop-color="#eaf78e"/><stop offset=".5" stop-color="#9dbc1b"/><stop offset="1" stop-color="#63800a"/></radialGradient>
<radialGradient id="fr${k}" cx=".66" cy=".24" r=".9"><stop offset="0" stop-color="#4b5364"/><stop offset=".55" stop-color="#151920"/><stop offset="1" stop-color="#07090c"/></radialGradient>
<linearGradient id="fl${k}" x1=".8" y1="0" x2=".2" y2="1"><stop offset="0" stop-color="#3fb3b8"/><stop offset=".5" stop-color="#0d7482"/><stop offset="1" stop-color="#0a6472"/></linearGradient>
<filter id="fg${k}" x="-90%" y="-45%" width="280%" height="190%"><feGaussianBlur stdDeviation="4.2"/></filter>
<filter id="fs${k}" x="-35%" y="-20%" width="170%" height="155%"><feDropShadow dx="0" dy="7" stdDeviation="4.8" flood-color="#03262c" flood-opacity=".42"/></filter></defs>
<g transform="rotate(10 0 -20)" fill="#fcfee9" stroke="#fcfee9" stroke-linejoin="round" filter="url(#fg${k})"><path d="${LEAF}" stroke-width="24" opacity=".75"/><path d="${LEAF}" stroke-width="11"/></g>
<g filter="url(#fs${k})"><g transform="rotate(10 0 -20)"><path d="${LEAF}" fill="url(#fl${k})"/><path d="M0-27V-77" stroke="#fff" stroke-opacity=".38" stroke-width="2.4" stroke-linecap="round"/></g>
<circle r="33" fill="url(#fr${k})"/><circle r="21.5" fill="url(#fc${k})"/><ellipse cx="8" cy="-9" rx="6.5" ry="4" fill="#fff" fill-opacity=".75" transform="rotate(32 8 -9)"/>
<path d="M11-29a31 31 0 0 1 18 18" stroke="#fff" stroke-opacity=".3" stroke-width="3" fill="none" stroke-linecap="round"/></g></svg>`;
const fruit = fruitSvg("b");
const scopes = (h) => `<div class="split scopebox">${art.rings}<div>${h}
<ul class="scopes">
<li><button data-s="1" aria-pressed="false"><b>Scope 1</b><span>Direct emissions from sources the company owns or controls, such as boilers, generators and vehicles.</span></button></li>
<li><button data-s="2" aria-pressed="false"><b>Scope 2</b><span>Emissions from generating the electricity the company buys.</span></button></li>
<li><button data-s="3" aria-pressed="false"><b>Scope 3</b><span>Other indirect emissions along the value chain, from suppliers and transport to customers.</span></button></li>
</ul><p class="src">Source: ${S.ghg}.</p></div></div>`;
const faq = (q) =>
  q.map(([s, t], i) => `<details${i ? "" : " open"}><summary>${s}</summary><p>${t}</p></details>`).join("");
const steps = (l) => `<ol class="steps">${l.map(([b, t]) => `<li><b>${b}</b><span>${t}</span></li>`).join("")}</ol>`;
const checker = `<div class="check"><label for="fye">When does your 2026 financial year end?<select id="fye">${["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"].map((m, i) => `<option value="${i}"${i == 11 ? " selected" : ""}>End of ${m} 2026</option>`).join("")}</select></label>
<p>Corporate tax return and payment due by</p><div class="due" id="due" aria-live="polite">30 September 2027</div><p id="per" class="src">For a tax period that ends on 31 December 2026.</p></div>`;
const ESG = inOrder([
  [
    "esg-reporting",
    "ESG reporting",
    "Reports that set out your environmental, social and governance performance.",
    "report",
    "p-sky",
  ],
  [
    "net-zero-planning",
    "ESG and net zero planning",
    "A measured starting point, clear targets and a plan to reach them.",
    "pathway",
    "p-deep",
  ],
  [
    "sustainable-finance",
    "Sustainable finance",
    "Funding tied to environmental and social outcomes, such as green loans and bonds.",
    "finance",
    "p-olive",
  ],
]);
const SVC = [
  [
    "tax-advisory",
    "Tax Advisory",
    "Simplifying complex tax regulations and creating efficient structures that optimize your business outcomes.",
  ],
  [
    "accounting-compliance",
    "Accounting &amp; Compliance",
    "Delivering transparent and timely financial reporting to keep your business on track and compliant.",
  ],
  [
    "business-advisory",
    "Business Advisory",
    "Transforming challenges into opportunities with strategies tailored to your vision and long-term growth.",
  ],
];
// A service's one-line introduction, found by its address. The lists are sorted, so a position in one says nothing.
const leadOf = (slug) => [...ESG, ...SVC].find((x) => x[0] == slug)[2];
const SERVICES = require("./services.js")({ S, steps, faq, scopes });
const REP = inOrder(SERVICES.REP),
  COM = inOrder(SERVICES.COM),
  MORE = SERVICES.pages;
const NAME = Object.fromEntries([...LEAD, ...REP, ...COM, ...SVC].map((s) => [s[0], s[1]]));
// a leaf growing from a branch line: the marker for the branch services
const sprig =
  '<svg viewBox="0 0 40 40" aria-hidden="true" focusable="false"><path d="M2 38C4 17 17 4 38 2C40 23 25 38 2 38Z" fill="currentColor"/><path d="M2 38C4 17 17 4 38 2Z" fill="#000" fill-opacity=".2"/></svg>';
const branch = (t, d, l) =>
  `<div class="branch"><h3>${t}</h3><p>${d}</p><ul>${l.map((s) => `<li><a href="${u(s[0])}">${sprig}<b>${s[1]}</b><span>${s[2]}</span></a></li>`).join("")}</ul></div>`;
const inner = (p) =>
  head(p) +
  `<section class="inner"><div class="wrap"><div class="copy"><div class="bread"><a href="/">Home</a><span>/</span><span>${p.crumb}</span></div><h1>${p.h1}</h1><p>${p.lead}</p><div class="acts"><a class="btn" href="/contact">Start a conversation</a></div>${WHERE}</div><div class="plate ${p.plate || "p-sky"}">${art[p.art]}</div></div></section>
<div class="band"><div class="wrap page"><article class="prose"><p class="answer">${p.answer}</p>${p.body}<p class="src">${p.sources.length ? `Sources: ${p.sources.join(", ")}. Checked on ${CHECKED}. ` : ""}General information, not advice.</p></article>
<aside class="side"><h3>Related services</h3>${
    p.rel
      ? p.rel.map((k) => `<a href="${u(k)}">${NAME[k]}</a>`).join("")
      : SVC.filter((s) => s[0] != p.slug)
          .map((s) => `<a href="${u(s[0])}">${s[1]}</a>`)
          .join("") + '<a href="/#esg">ESG services</a>'
  }</aside></div></div>` +
  foot(p);
const P = [
  {
    slug: "home",
    path: "/",
    title: "Albero Consultancy",
    desc: "Albero Consultancy: net zero planning, ESG reporting and sustainable finance for businesses across the UAE and GCC, including Abu Dhabi, Dubai and Sharjah.",
    html: (p) =>
      head(p) +
      `
<section class="hero"><div class="sun"></div><div class="wrap">
<div class="copy"><h1>Empowering Enterprises for Tomorrow<small>ESG, net zero and sustainable finance consultancy across the UAE and GCC</small></h1>
<p>We simplify compliance, unlock growth opportunities, and provide strategic solutions tailored to your business.</p>
<div class="acts"><a class="btn" href="/contact">Start a conversation</a><a class="btn alt" href="#esg">Explore ESG services</a></div>${WHERE}</div>
<div class="scene">${scene}
${LEAD.map((s, i) => `<a class="tag ${i == 2 ? "r " : ""}t${i + 1}" href="${u(s[0])}">${fruitSvg(i + 1)}<span>${s[1]}</span></a>`).join("\n")}</div>
<nav class="rootnav" aria-label="Tax, accounting and advisory">${SVC.map((s) => `<a href="${u(s[0])}">${s[1]}</a>`).join("")}</nav>
</div></section>
<section class="band" id="esg"><div class="wrap"><div class="head"><h2>Net zero planning, ESG reporting and sustainable finance</h2><p class="lead">Driving sustainable practices and responsible growth to align your business with global ESG standards.</p></div>
<div class="trio">${ESG.map((s) => `<a class="panel ${s[4]}" href="${u(s[0])}">${art[s[3]]}<h3>${s[1]}</h3><p>${s[2]}</p><span>Read more</span></a>`).join("")}</div></div></section>
<section class="band tint" id="more-esg"><div class="wrap"><div class="head"><h2>Reporting and communications services</h2><p class="lead">The work that goes into an ESG report, and the work of telling people about it.</p></div>
<div class="branches">${branch("Measure &amp; disclose", "In the order the work happens: deciding what matters, measuring it, then getting it checked and rated.", REP)}${branch("Engage &amp; communicate", "Listening first, then saying it clearly, and only what can be backed up.", COM)}</div></div></section>
<section class="band deep"><div class="wrap">${scopes("<h2>A carbon footprint is counted in three scopes</h2><p>Most ESG reports and net zero plans start by measuring emissions. The Greenhouse Gas Protocol sorts them into three groups.</p>")}</div></section>
<section class="band" id="services"><div class="wrap"><div class="head"><h2>Tax, accounting and business advisory</h2></div>
<div class="svc">${SVC.map((s) => `<a href="${u(s[0])}"><h3>${s[1]}</h3><p>${s[2]}</p><span>Read more</span></a>`).join("")}</div></div></section>
<section class="band tint" id="dates"><div class="wrap"><div class="head"><h2>UAE dates worth knowing</h2><p class="lead">Checked against official sources on ${CHECKED}. General information, not advice.</p></div>
<ol class="when">
<li><b>30 May 2025</b><p>The UAE climate law took effect. It covers emission sources across the country, free zones included.</p>${S.law}</li>
<li><b>31 Dec 2026</b><p>Small Business Relief applies only to tax periods ending on or before this date.</p>${S.sbr}</li>
<li><b>1 Jan 2027</b><p>E-invoicing starts for businesses in scope with revenue of AED 50 million or more.</p>${S.einv}</li>
<li><b>1 Jul 2027</b><p>E-invoicing starts for businesses in scope with revenue below AED 50 million.</p>${S.einv}</li>
<li><b>30 Sep 2027</b><p>Corporate tax return and payment are due for a 2026 calendar year.</p>${S.file}</li>
<li><b>2050</b><p>The UAE’s target year for net zero emissions.</p>${S.nz}</li>
</ol></div></section>
<section class="band"><div class="wrap split" style="align-items:start"><div><h2>Questions businesses ask</h2><p class="lead">Short answers, each with its source.</p></div><div style="gap:0">${faq(
        [
          [
            "What does net zero mean?",
            `Cutting greenhouse gas emissions as far as possible and balancing what remains with removals. The UAE’s national target year is 2050. Sources: ${S.ipcc}, ${S.nz}.`,
          ],
          [
            "What is an ESG report?",
            `A report on how a company performs on environmental, social and governance matters. Two widely used sets of standards are the GRI Standards and IFRS S1 and S2. Sources: ${S.gri}, ${S.ifrs}.`,
          ],
          [
            "What is sustainable finance?",
            `Funding that takes environmental and social outcomes into account. A green bond, for example, is a bond whose proceeds go only to eligible green projects. Source: ${S.gbp}.`,
          ],
          [
            "Where does Albero work?",
            `In all seven emirates: ${AREA}. Albero also works across the wider GCC, the Gulf Cooperation Council, whose other members are ${GCC.slice(0, -1).join(", ")} and ${GCC[4]}. The office is in Sharjah.`,
          ],
          [
            "How quickly does Albero reply?",
            "We aim to reply within one business day. The office is open Monday to Saturday, 9:00 to 18:00 Gulf Standard Time.",
          ],
        ],
      )}</div></div></section>` +
      foot(p),
  },
  {
    slug: "esg-reporting",
    esg: 1,
    rel: [
      "materiality-assessments",
      "carbon-footprint-reports",
      "climate-risk-disclosure",
      "assurance-readiness",
      "esg-ratings-questionnaires",
      "sustainability-communications",
      "net-zero-planning",
      "sustainable-finance",
    ],
    path: "/esg-reporting",
    crumb: "ESG reporting",
    art: "report",
    title: "ESG Reporting in the UAE &amp; GCC: Abu Dhabi, Dubai, Sharjah | Albero",
    desc: "ESG reporting across the UAE and GCC, including Abu Dhabi, Dubai and Sharjah: what an ESG report covers, the GRI and IFRS standards, and the UAE climate law.",
    h1: "ESG reporting across the UAE and GCC",
    lead: leadOf("esg-reporting"),
    answer:
      "An ESG report sets out how a company performs on environmental, social and governance matters. Two widely used sets of standards are the GRI Standards and the IFRS Sustainability Disclosure Standards, IFRS S1 and S2.",
    sources: [S.gri, S.ifrs, S.ghg, S.law, S.sfwg],
    body: `
<h2>What an ESG report covers</h2><div class="cols3"><div><h3>Environmental</h3><p>Emissions, energy, water and waste.</p></div><div><h3>Social</h3><p>Workforce, health and safety, and community.</p></div><div><h3>Governance</h3><p>Board oversight, ethics and risk management.</p></div></div>
<p class="src">Typical topics. Each company reports on the ones that matter most to it.</p>
<h2>The standards most reports follow</h2>
<h3>GRI Standards</h3><p>A modular set: Universal Standards for every organisation, Sector Standards by industry, and Topic Standards on economic, environmental and social subjects. They focus on a company’s impacts on the economy, the environment and people.</p>
<h3>IFRS S1 and S2</h3><p>Issued on 26 June 2023 and effective for annual periods beginning on or after 1 January 2024. S1 sets general requirements for sustainability-related financial information, and S2 covers climate. Whether they are mandatory depends on each country’s rules.</p>
<h3>GHG Protocol</h3><p>The usual method for counting emissions, in <a href="/net-zero-planning#scopes">three scopes</a>.</p>
<h2>UAE rules to know</h2>
<ul><li>Federal Decree-Law No. 11 of 2024 on the Reduction of Climate Change Effects took effect on 30 May 2025. It applies to emission sources in the UAE, including free zones. Sources that the Ministry of Climate Change and Environment designates must measure their greenhouse gas emissions, report them regularly and keep the records for five years.</li>
<li>Fines under the law range from AED 50,000 to AED 2 million.</li>
<li>For reporting entities overseen by UAE financial regulators, the UAE Sustainable Finance Working Group issued Principles for Sustainability-related Disclosures in June 2024.</li></ul>
<h2>How a report usually comes together</h2>${steps([
      ["Choose the topics that matter", "The issues where the company has its biggest impacts and risks."],
      ["Gather the data", "Energy bills, fuel use, workforce figures and policies."],
      ["Count emissions", "Using the three scopes."],
      ["Write and review", "Against the chosen standard."],
      ["Publish and repeat", "Most companies report once a year."],
    ])}
<h2>Common questions</h2><div>${faq([
      [
        "Is an ESG report mandatory in the UAE?",
        "It depends on the business. The climate law requires designated emission sources to measure and report emissions, and reporting entities in the financial sector have their own disclosure principles. Check which rules apply to you.",
      ],
      [
        "How do GRI and IFRS S1 and S2 differ?",
        "GRI looks at a company’s impacts on the economy, the environment and people. IFRS S1 and S2 look at sustainability information that matters to investors.",
      ],
    ])}</div>`,
  },
  {
    slug: "net-zero-planning",
    esg: 1,
    rel: [
      "carbon-footprint-reports",
      "climate-risk-disclosure",
      "esg-reporting",
      "sustainable-finance",
      "tax-advisory",
    ],
    path: "/net-zero-planning",
    crumb: "Net zero planning",
    art: "pathway",
    plate: "p-deep",
    title: "Net Zero &amp; ESG Planning in the UAE &amp; GCC: Abu Dhabi, Dubai, Sharjah | Albero",
    desc: "ESG and net zero planning across the UAE and GCC, including Abu Dhabi, Dubai and Sharjah: what net zero means, the three emission scopes and what a plan contains.",
    h1: "Net zero and ESG planning across the UAE and GCC",
    lead: leadOf("net-zero-planning"),
    answer:
      "Net zero means cutting greenhouse gas emissions as far as possible and balancing what remains with removals. The UAE has set 2050 as its national target year.",
    sources: [S.ipcc, S.ghg, S.nz, S.law],
    body: `
<h2 id="scopes">Start with the footprint</h2>${scopes("<p>The Greenhouse Gas Protocol sorts a company’s emissions into three scopes.</p>")}
<h2>What a net zero plan contains</h2>${steps([
      ["A baseline", "A full count of emissions for one starting year."],
      ["Targets", "Near-term and long-term reduction goals, each with a date."],
      ["Reductions", "Energy efficiency, cleaner power and work with suppliers."],
      ["The remainder", "Emissions that cannot be cut are balanced with removals."],
      ["Progress reports", "Figures updated every year."],
    ])}
<h2>The UAE context</h2>
<ul><li>The UAE has committed to net zero emissions by 2050 and published a national pathway to reach it.</li>
<li>The climate law, Federal Decree-Law No. 11 of 2024, took effect on 30 May 2025. It asks emission sources to cut emissions by one or more listed means, starting with better energy efficiency and clean energy.</li></ul>
<h2>Common questions</h2><div>${faq([
      [
        "Is net zero the same as carbon neutral?",
        "At global scale the IPCC treats the two as equivalent for carbon dioxide. For a single company the terms are used differently from one standard to another, so say which standard you follow.",
      ],
      [
        "Which emissions does a plan have to include?",
        "Scopes 1 and 2 are the minimum under the GHG Protocol. Scope 3 is optional there, though many targets include the parts that matter most.",
      ],
    ])}</div>`,
  },
  {
    slug: "sustainable-finance",
    esg: 1,
    rel: [
      "esg-reporting",
      "net-zero-planning",
      "climate-risk-disclosure",
      "esg-ratings-questionnaires",
      "business-advisory",
    ],
    path: "/sustainable-finance",
    crumb: "Sustainable finance",
    art: "finance",
    plate: "p-olive",
    title: "Sustainable Finance Advisory in the UAE &amp; GCC: Abu Dhabi, Dubai, Sharjah | Albero",
    desc: "Sustainable finance across the UAE and GCC, including Abu Dhabi, Dubai and Sharjah: green bonds and loans, sustainability-linked finance and what lenders look for.",
    h1: "Sustainable finance across the UAE and GCC",
    lead: leadOf("sustainable-finance"),
    answer:
      "Sustainable finance is funding that takes environmental and social outcomes into account. It comes in two main forms: money raised for specific green projects, and loans or bonds whose terms depend on the borrower’s sustainability results.",
    sources: [S.gbp, S.sll, S.sfwg, S.wam],
    body: `
<h2>Two main forms</h2><div class="versus"><div class="a"><h3>Use of proceeds</h3><p>Green bonds and green loans. The money goes only to eligible green projects.</p><ul><li>Use of proceeds</li><li>Project evaluation and selection</li><li>Management of proceeds</li><li>Reporting</li></ul><p>The four components of the Green Bond Principles.</p></div>
<div class="b"><h3>Sustainability-linked</h3><p>Loans and bonds for general use. Terms such as the interest margin move with the borrower’s results against sustainability targets agreed in advance.</p></div></div>
<h2>What lenders and investors usually look for</h2><ul><li>Eligible projects or targets described clearly</li><li>Proceeds tracked separately</li><li>A report at least once a year</li><li>An external review, which the Green Bond Principles recommend</li></ul>
<h2>The UAE context</h2><p>The UAE Sustainable Finance Working Group was set up in 2019. Its members include UAE ministries, the Central Bank of the UAE, the Securities and Commodities Authority, the regulators of ADGM and DIFC, and the UAE’s stock exchanges. It has issued principles on climate-related financial risks (November 2023) and on sustainability-related disclosures (June 2024).</p>
<h2>Common questions</h2><div>${faq([
      [
        "What is a green bond?",
        "Any bond whose proceeds, or an equal amount, go only to finance or refinance eligible green projects, and which follows the four components of the Green Bond Principles.",
      ],
      [
        "What is a sustainability-linked loan?",
        "A loan that gives the borrower a financial reason to meet sustainability targets set in advance. The margin can fall when a target is met, or rise when it is missed.",
      ],
    ])}</div>`,
  },
  {
    slug: "tax-advisory",
    path: "/tax-advisory",
    crumb: "Tax Advisory",
    art: "calendar",
    title: "Tax Advisory in the UAE &amp; GCC: Abu Dhabi, Dubai, Sharjah | Albero",
    desc: "Tax advisory across the UAE and GCC, including Abu Dhabi, Dubai and Sharjah, with a plain guide to UAE corporate tax and VAT: rates, thresholds, deadlines and sources.",
    h1: "Tax advisory across the UAE and GCC",
    lead: leadOf("tax-advisory"),
    answer:
      "The UAE taxes business income above AED 375,000 at 9%, and income up to that amount at 0%. The return and payment are due within nine months of the end of the tax period.",
    sources: [S.ct, S.file, S.sbr, S.vat],
    body: `
<h2>Find your filing date</h2>${checker}
<h2>Corporate tax</h2><p>Small Business Relief lets an eligible UAE resident business be treated as having no taxable income, if its revenue was AED 3 million or less in this and every earlier tax period. It is available for tax periods that end on or before 31 December 2026.</p><p>The relief is not automatic. It is chosen inside the return, so the business must still file.</p>
<h2>VAT</h2><ul><li>Registration is mandatory for UAE residents once taxable supplies and imports pass AED 375,000 over 12 months, or are expected to within 30 days.</li><li>Voluntary registration starts at AED 187,500.</li><li>Returns and payment are due by the 28th day after the tax period ends.</li></ul>`,
  },
  {
    slug: "accounting-compliance",
    path: "/accounting-compliance",
    crumb: "Accounting &amp; Compliance",
    art: "ledger",
    title: "Accounting &amp; Compliance in the UAE &amp; GCC: Abu Dhabi, Dubai, Sharjah | Albero",
    desc: "Accounting and compliance across the UAE and GCC, including Abu Dhabi, Dubai and Sharjah, with the UAE e-invoicing dates for 2026 and 2027 and their official source.",
    h1: "Accounting and compliance across the UAE and GCC",
    lead: leadOf("accounting-compliance"),
    answer:
      "The UAE’s e-invoicing system starts in 2027. Businesses in scope with revenue of AED 50 million or more begin on 1 January 2027, and the rest on 1 July 2027.",
    sources: [S.einv],
    body: `
<h2>E-invoicing dates</h2>${steps([
      [
        "30 October 2026",
        "Deadline for businesses with revenue of AED 50 million or more to appoint an Accredited Service Provider.",
      ],
      ["1 January 2027", "Those businesses start using the system."],
      ["31 March 2027", "Deadline for businesses below AED 50 million to appoint a provider."],
      ["1 July 2027", "Those businesses start using the system."],
      ["1 October 2027", "Government entities start using the system."],
    ])}
<p class="src">Read the decision for which businesses and transactions are in scope.</p>`,
  },
  {
    slug: "business-advisory",
    path: "/business-advisory",
    crumb: "Business Advisory",
    art: "compass",
    title: "Business Advisory in the UAE &amp; GCC: Abu Dhabi, Dubai, Sharjah | Albero",
    desc: "Business advisory across the UAE and GCC, including Abu Dhabi, Dubai and Sharjah: what advisory work covers and the questions to settle before you start.",
    h1: "Business advisory across the UAE and GCC",
    lead: leadOf("business-advisory"),
    answer:
      "Business advisory is outside advice on the decisions that shape a company, such as planning, funding and growth.",
    sources: [],
    body: `
<h2>What advisory work typically covers</h2><div class="cols3"><div><h3>Planning</h3><p>Budgets, forecasts and cash flow.</p></div><div><h3>Growth</h3><p>New markets, pricing and investment cases.</p></div><div><h3>Change</h3><p>Restructuring, succession and exits.</p></div></div>
<h2>Questions to settle before you start</h2><ul><li>What decision does the work need to support?</li><li>What will be delivered, and by when?</li><li>Who does the work day to day?</li><li>How are fees set?</li><li>How will you know it worked?</li></ul>`,
  },
  {
    slug: "contact",
    path: "/contact",
    crumb: "Contact",
    title: "Contact Albero Consultancy | Sharjah Office, Serving the UAE &amp; GCC",
    desc: "Call, email or WhatsApp Albero Consultancy. Office at SRTIP, Sharjah, serving Abu Dhabi, Dubai, all the emirates and the GCC. Open Monday to Saturday, 9:00 to 18:00.",
    html: (p) =>
      head(p) +
      `
<section class="inner"><div class="wrap"><div class="copy"><div class="bread"><a href="/">Home</a><span>/</span><span>Contact</span></div><h1>Contact Albero</h1><p>We aim to reply within one business day.</p></div><div class="plate p-sky">${art.envelope}</div></div></section>
<div class="band"><div class="wrap"><div class="ways">
<a class="row" href="tel:${PHONE}"><b>Call</b><span class="big">${PHONE_SHOWN}</span><small>Mon–Sat, 9:00–18:00 (Gulf Standard Time)</small></a>
<a class="row" href="mailto:info@alberoconsultancy.com"><b>Email</b><span class="big">info@alberoconsultancy.com</span><small>We aim to reply within one business day.</small></a>
<a class="row" href="${WHATSAPP}" target="_blank" rel="noopener"><b>WhatsApp</b><span class="big">Chat on WhatsApp</span><small>Quick questions, meeting links, and updates.</small></a>
<a class="row" href="https://maps.app.goo.gl/oqKeGGFRvKuiDHdM8" target="_blank" rel="noopener"><b>Office — Sharjah</b><span class="big">SRTIP, Block B/ B51/051 Sharjah</span><small>Open in Maps</small></a>
<div class="row"><b>Serving</b><span class="big">All seven emirates and the GCC</span><small>${AREA}, and the wider GCC.</small></div>
<a class="row" href="mailto:info@alberoconsultancy.com?subject=Project%20Brief%20%E2%80%94%20Albero"><b>Project briefs</b><span class="big">Send a brief</span><small>Prefer sending a one‑pager? Email us your brief and we’ll take it from there.</small></a>
<div class="row"><b>Social</b><span class="soc"><a href="#" aria-label="Albero on LinkedIn">LinkedIn</a><a href="#" aria-label="Albero on X">X</a><a href="#" aria-label="Albero on Instagram">Instagram</a></span><small></small></div>
</div></div></div>` +
      foot(p),
  },
];
P.splice(4, 0, ...MORE);
P.sort((a, b) => ORDER.indexOf(a.slug) - ORDER.indexOf(b.slug));

// Structured data for search engines and AI tools. Every value repeats something a visitor can read on the site.
const ORG = {
  "@type": "ProfessionalService",
  "@id": BASE + "/#org",
  name: "Albero Consultancy",
  url: BASE + "/",
  logo: BASE + "/assets/logo.png",
  image: BASE + "/assets/share.jpg",
  telephone: PHONE,
  email: "info@alberoconsultancy.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "SRTIP, Block B/ B51/051",
    addressLocality: "Sharjah",
    addressCountry: "AE",
  },
  hasMap: "https://maps.app.goo.gl/oqKeGGFRvKuiDHdM8",
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "09:00",
    closes: "18:00",
  },
  areaServed: [
    { "@type": "Country", name: "United Arab Emirates" },
    ...EMIRATES.map((name) => ({ "@type": "AdministrativeArea", name })),
    { "@type": "Place", name: "Gulf Cooperation Council (GCC)" },
    ...GCC.map((name) => ({ "@type": "Country", name })),
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: PHONE,
    email: "info@alberoconsultancy.com",
    contactType: "customer service",
    areaServed: "AE",
    availableLanguage: "English",
  },
};
const SITE = {
  "@type": "WebSite",
  "@id": BASE + "/#site",
  name: "Albero Consultancy",
  alternateName: "Albero",
  url: BASE + "/",
  publisher: { "@id": ORG["@id"] },
};
const plain = (h) =>
  h
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
// The questions and answers are read back out of the finished page, so the data always matches the visible text.
const ld = (p, html) => {
  const url = BASE + p.path,
    g = [
      ORG,
      SITE,
      {
        "@type": p.slug == "contact" ? "ContactPage" : "WebPage",
        "@id": url + "#page",
        url,
        name: plain(p.title),
        description: plain(p.desc),
        isPartOf: { "@id": SITE["@id"] },
        about: { "@id": ORG["@id"] },
      },
    ];
  if (p.crumb)
    g.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        ["Home", BASE + "/"],
        [plain(p.crumb), url],
      ].map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })),
    });
  if (p.crumb && p.lead)
    g.push({
      "@type": "Service",
      name: plain(p.crumb),
      description: plain(p.lead),
      url,
      provider: { "@id": ORG["@id"] },
      areaServed: ORG.areaServed,
    });
  const qa = [...html.matchAll(/<summary>(.*?)<\/summary><p>(.*?)<\/p>/g)];
  if (qa.length)
    g.push({
      "@type": "FAQPage",
      mainEntity: qa.map((m) => ({
        "@type": "Question",
        name: plain(m[1]),
        acceptedAnswer: { "@type": "Answer", text: plain(m[2]) },
      })),
    });
  return `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": g }).replace(/</g, "\\u003c")}</script>`;
};

const write = (file, text) => fs.writeFileSync(ROOT + file, text);
for (const p of P) {
  const html = (p.html || inner)(p);
  write((p.slug == "home" ? "index" : p.slug) + ".html", html.replace("<!--ld-->", ld(p, html)));
}

// The page GitHub Pages shows for an address that does not exist.
const lost = {
  slug: "404",
  title: "Page not found | Albero Consultancy",
  desc: "This address does not lead to a page on the Albero Consultancy website.",
};
write(
  "404.html",
  (
    head(lost) +
    `<section class="inner"><div class="wrap"><div class="copy"><h1>Page not found</h1><p>This address does not lead anywhere. The page may have moved.</p><div class="acts"><a class="btn" href="/">Go to the homepage</a><a class="btn alt" href="/contact">Contact</a></div></div><div class="plate p-sky">${art.compass}</div></div></section>
<div class="band"><div class="wrap"><div class="head"><h2>What we do</h2></div><div class="dir">${cols(null, true)}</div></div></div>` +
    foot(lost)
  ).replace("<!--ld-->\n", ""),
);

// The homepage used to live at /home. That address now forwards to the main one.
write(
  "home.html",
  `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Albero Consultancy</title>
<link rel="canonical" href="${BASE}/">
<meta http-equiv="refresh" content="0; url=/">
<script>location.replace('/'+location.hash)</script>
</head>
<body><p><a href="/">Albero Consultancy is now at ${BASE.slice(8)}</a></p></body>
</html>
`,
);

write(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${P.map((p) => `<url><loc>${BASE + p.path}</loc><lastmod>${STAMP}</lastmod></url>`).join("\n")}
</urlset>
`,
);

// Search engines and AI tools are all welcome. Each AI crawler is named so the permission is explicit.
const BOTS = [
  "Googlebot",
  "Google-Extended",
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  "Claude-SearchBot",
  "Claude-User",
  "ClaudeBot",
  "PerplexityBot",
  "Perplexity-User",
];
const rules = "Allow: /\nDisallow: /tools/\n";
write(
  "robots.txt",
  `User-agent: *\n${rules}\n${BOTS.map((b) => `User-agent: ${b}`).join("\n")}\n${rules}\nSitemap: ${BASE}/sitemap.xml\n`,
);

// A plain-text guide to the site for AI tools, in the llms.txt format.
const list = (l) => l.map((s) => `- [${plain(s[1])}](${BASE + u(s[0])}): ${plain(s[2])}`).join("\n");
write(
  "llms.txt",
  `# Albero Consultancy

> ESG, net zero and sustainable finance consultancy serving all seven emirates of the UAE and the wider GCC, with tax, accounting and business advisory. The office is in Sharjah.

- Phone: ${PHONE_SHOWN}
- Email: info@alberoconsultancy.com
- Serving: all seven emirates (${AREA}) and the wider GCC (${GCC.join(", ")})
- Office: SRTIP, Block B/ B51/051 Sharjah
- Hours: Mon–Sat, 9:00–18:00 (Gulf Standard Time)

## ESG services

${list(ESG.map((s) => [s[0], NAME[s[0]], s[2]]))}

## Reporting services

${list(REP)}

## Communications services

${list(COM)}

## Tax, accounting and advisory

${list(SVC)}

## Contact

- [Contact Albero](${BASE}/contact): phone, email, WhatsApp and office address
`,
);
console.log(P.length + " pages, 404.html, home.html, sitemap.xml, robots.txt and llms.txt written to " + ROOT);
