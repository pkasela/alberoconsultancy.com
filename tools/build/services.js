// The eight supporting ESG services: five on the reporting branch and three on the communications branch.
// Each page explains its subject in general terms, with named sources. None of it is a claim about Albero.
module.exports = ({ S, steps, faq, scopes }) => {
  const L = (k, t) => `<a href="/${k}">${t}</a>`;
  // [slug, name, one-line introduction, illustration]
  const REP = [
    [
      "carbon-footprint-reports",
      "Carbon footprint reports",
      "Your greenhouse gas emissions, counted across the three scopes.",
      "footprint",
    ],
    [
      "materiality-assessments",
      "Materiality assessments",
      "Finding the sustainability topics that matter most to your business and the people around it.",
      "matrix",
    ],
    [
      "esg-ratings-questionnaires",
      "ESG ratings and questionnaires",
      "Answers and evidence for CDP, EcoVadis and the ESG questionnaires customers send.",
      "score",
    ],
    [
      "climate-risk-disclosure",
      "Climate risk disclosure",
      "How climate change could affect your finances, set out the way IFRS S2 asks.",
      "climate",
    ],
    [
      "assurance-readiness",
      "Assurance readiness",
      "Getting ESG figures and records ready for an independent check.",
      "assure",
    ],
  ];
  const COM = [
    [
      "sustainability-communications",
      "Sustainability communications",
      "Turning ESG results into clear pages, summaries and updates.",
      "speak",
    ],
    [
      "green-claims-review",
      "Green claims review",
      "Checking environmental claims before they are published, so each one can be backed up.",
      "claim",
    ],
    [
      "stakeholder-engagement",
      "Stakeholder engagement",
      "Asking employees, customers, suppliers and lenders what matters to them. It also feeds the materiality assessment.",
      "people",
    ],
  ];
  const page = (g, i, o) => {
    const s = (g ? COM : REP)[i];
    return { slug: s[0], path: "/" + s[0], crumb: s[1], art: s[3], lead: s[2], group: g ? "com" : "rep", ...o };
  };
  const pages = [
    page(0, 0, {
      title: "Carbon Footprint Reports in the UAE &amp; GCC: Abu Dhabi, Dubai, Sharjah | Albero",
      desc: "Carbon footprint reports across the UAE and GCC, including Abu Dhabi, Dubai and Sharjah: what a footprint measures, the three emission scopes and what the report contains.",
      h1: "Carbon footprint reports across the UAE and GCC",
      rel: [
        "net-zero-planning",
        "esg-reporting",
        "climate-risk-disclosure",
        "assurance-readiness",
        "materiality-assessments",
      ],
      answer:
        "A carbon footprint report states how much greenhouse gas a company’s activities release in a year. The usual method is the GHG Protocol Corporate Standard, which sorts emissions into three scopes.",
      sources: [S.ghg, S.law],
      body: `
<h2>The three scopes</h2>${scopes("<p>Scopes 1 and 2 are the minimum a company reports under the GHG Protocol. Scope 3 is optional.</p>")}
<h2>What the report contains</h2><ul><li><b>The boundary.</b> Which companies, sites and activities are counted.</li><li><b>The year.</b> The period covered, and a base year to compare later years against.</li><li><b>The results.</b> Emissions for each scope, in tonnes of carbon dioxide equivalent.</li><li><b>The workings.</b> The activity data and emission factors behind each figure.</li></ul>
<h2>How a footprint is put together</h2>${steps([
        ["Set the boundary", "Decide which operations are included."],
        ["Collect the data", "Fuel, electricity, travel, freight and purchases for the year."],
        ["Apply emission factors", "Convert each quantity into emissions."],
        ["Check and report", "Review the figures and write them up by scope."],
        ["Repeat each year", "So progress can be measured against the base year."],
      ])}
<h2>Where the footprint leads</h2><p>It is the baseline for a ${L("net-zero-planning", "net zero plan")}, a section of the ${L("esg-reporting", "ESG report")} and the source of the emissions figures in a ${L("climate-risk-disclosure", "climate risk disclosure")}.</p>
<p>In the UAE, emission sources that the Ministry of Climate Change and Environment designates must measure and report their greenhouse gas emissions under Federal Decree-Law No. 11 of 2024.</p>
<h2>Common questions</h2><div>${faq([
        [
          "Do we have to count Scope 3?",
          "The GHG Protocol Corporate Standard requires Scopes 1 and 2 and leaves Scope 3 optional. Some customers and lenders ask for it as well.",
        ],
        [
          "What does carbon dioxide equivalent mean?",
          "It expresses different greenhouse gases as a single figure, based on how much each one warms the planet compared with carbon dioxide.",
        ],
      ])}</div>`,
    }),
    page(0, 1, {
      title: "Materiality Assessments in the UAE &amp; GCC: Abu Dhabi, Dubai, Sharjah | Albero",
      desc: "Materiality assessments across the UAE and GCC, including Abu Dhabi, Dubai and Sharjah: how a company finds the sustainability topics to manage and report, following GRI 3.",
      h1: "Materiality assessments across the UAE and GCC",
      rel: [
        "stakeholder-engagement",
        "esg-reporting",
        "carbon-footprint-reports",
        "climate-risk-disclosure",
        "assurance-readiness",
      ],
      answer:
        "A materiality assessment works out which sustainability topics a company should manage and report on. Under the GRI Standards, material topics are the ones that reflect the company’s most significant impacts on the economy, the environment and people.",
      sources: [S.gri3, S.ifrs],
      body: `
<h2>Two ways of looking at it</h2><div class="versus"><div class="a"><h3>Impact</h3><p>The company’s effects on the economy, the environment and people. This is the view the GRI Standards take.</p></div><div class="b"><h3>Financial</h3><p>Sustainability matters that could affect the company’s own finances. This is the view IFRS S1 and S2 take.</p></div></div>
<p class="src">Using both views together is often called double materiality.</p>
<h2>The four steps in GRI 3</h2>${steps([
        ["Understand the context", "The company’s activities, business relationships and stakeholders."],
        ["Identify the impacts", "Actual and potential, negative and positive."],
        ["Assess their significance", "How serious each impact is compared with the others."],
        ["Prioritise", "Rank the impacts, set a cut-off and group them into topics for the report."],
      ])}
<p>GRI 3: Material Topics 2021 took effect on 1 January 2023.</p>
<h2>Where stakeholders come in</h2><p>GRI 3 expects a company to identify and assess its impacts while engaging with relevant stakeholders and experts, and to say in its report whose views informed the process. That is why ${L("stakeholder-engagement", "stakeholder engagement")} and a materiality assessment are usually planned together.</p>
<h2>Common questions</h2><div>${faq([
        [
          "How often is it repeated?",
          "GRI 3 treats identifying and assessing impacts as ongoing work. Each report lists the material topics and explains any changes from the previous one.",
        ],
        [
          "Does a materiality assessment come before the ESG report?",
          "Yes. It decides which topics the report covers.",
        ],
      ])}</div>`,
    }),
    page(0, 2, {
      title: "ESG Ratings &amp; Questionnaires in the UAE &amp; GCC: Abu Dhabi, Dubai, Sharjah | Albero",
      desc: "ESG ratings and questionnaires across the UAE and GCC, including Abu Dhabi, Dubai and Sharjah: how CDP and EcoVadis score a company, and what preparing an answer involves.",
      h1: "ESG ratings and questionnaires across the UAE and GCC",
      rel: [
        "esg-reporting",
        "carbon-footprint-reports",
        "assurance-readiness",
        "sustainable-finance",
        "sustainability-communications",
      ],
      answer:
        "An ESG rating is another organisation’s score of a company’s sustainability performance, so that customers, lenders and investors can compare it with others. Many ratings are built from a questionnaire the company answers with evidence. Two widely used ones are CDP and EcoVadis.",
      sources: [S.cdp, S.eco],
      body: `
<h2>CDP</h2><p>Companies disclose through CDP’s questionnaire and are scored on climate change, forests and water security. Each score is a letter from D- to A. The letters mark four levels: Disclosure, Awareness, Management and Leadership.</p>
<h2>EcoVadis</h2><p>EcoVadis rates a company on four themes: environment, labour and human rights, ethics, and sustainable procurement. Each theme, and the overall result, is scored from 0 to 100. Medals go by rank among rated companies: platinum for the top 1%, gold for the top 5%, silver for the top 15% and bronze for the top 35%.</p>
<h2>Customer and lender questionnaires</h2><p>Large buyers and banks also send their own ESG questionnaires. The questions overlap, so answers and evidence prepared once can be used again.</p>
<h2>What preparing an answer involves</h2>${steps([
        ["Read the questions and the scoring", "Know what earns points before writing anything."],
        ["Gather the evidence", "Policies, data, certificates and reports."],
        ["Find the gaps", "What is asked for and not yet in place."],
        ["Answer and submit", "Clear answers, each with its evidence."],
        ["Plan the next round", "Most ratings are repeated every year."],
      ])}
<h2>Common questions</h2><div>${faq([
        [
          "Is a rating the same as an ESG report?",
          "No. A report is the company’s own account, written to a standard such as GRI. A rating is someone else’s score of the company. Much of the underlying data is the same.",
        ],
        [
          "Who asks for a rating?",
          "Usually a customer, a lender or an investor that wants to compare the companies it works with.",
        ],
      ])}</div>`,
    }),
    page(0, 3, {
      title: "Climate Risk Disclosure (IFRS S2) in the UAE &amp; GCC: Abu Dhabi, Dubai, Sharjah | Albero",
      desc: "Climate risk disclosure across the UAE and GCC, including Abu Dhabi, Dubai and Sharjah: the four parts of IFRS S2, and physical and transition risks.",
      h1: "Climate risk disclosure across the UAE and GCC",
      rel: [
        "carbon-footprint-reports",
        "esg-reporting",
        "net-zero-planning",
        "sustainable-finance",
        "assurance-readiness",
      ],
      answer:
        "A climate risk disclosure tells lenders, investors and customers how climate change could affect a company’s finances, and what the company is doing about it. The standard for it is IFRS S2, which follows the structure of the earlier TCFD recommendations.",
      sources: [S.ifrs2, S.ifrs],
      body: `
<h2>The four parts of IFRS S2</h2><ul><li><b>Governance.</b> Who oversees climate-related risks and opportunities.</li><li><b>Strategy.</b> The risks and opportunities, their current and expected financial effects, and how well the business holds up under different climate scenarios.</li><li><b>Risk management.</b> How the company identifies, assesses, prioritises and monitors those risks.</li><li><b>Metrics and targets.</b> Greenhouse gas emissions, other climate measures and any targets the company has set.</li></ul>
<h2>Two kinds of risk</h2><div class="versus"><div class="a"><h3>Physical</h3><p>Damage and disruption from the climate itself, such as flooding, heat stress and water stress.</p></div><div class="b"><h3>Transition</h3><p>The cost of moving to a lower-carbon economy, such as new rules, carbon prices and changing demand.</p></div></div>
<h2>How it fits with the rest</h2><p>A ${L("carbon-footprint-reports", "carbon footprint report")} says what a company does to the climate. A climate risk disclosure says what the climate could do to the company. It uses the footprint’s figures and usually sits inside the ${L("esg-reporting", "ESG report")}.</p>
<p>IFRS S2 was issued on 26 June 2023 and is effective for annual periods beginning on or after 1 January 2024. Whether it is mandatory depends on each country’s rules.</p>
<h2>Common questions</h2><div>${faq([
        [
          "What is scenario analysis?",
          "Testing the business against different possible climate futures, to see how its strategy holds up in each. IFRS S2 asks companies to use it when assessing their resilience.",
        ],
        [
          "Do we need a carbon footprint first?",
          "In practice, yes. Greenhouse gas emissions are among the metrics IFRS S2 asks for.",
        ],
      ])}</div>`,
    }),
    page(0, 4, {
      title: "ESG Assurance Readiness in the UAE &amp; GCC: Abu Dhabi, Dubai, Sharjah | Albero",
      desc: "Assurance readiness across the UAE and GCC, including Abu Dhabi, Dubai and Sharjah: what sustainability assurance is, the ISSA 5000 standard, and how to prepare for it.",
      h1: "Assurance readiness across the UAE and GCC",
      rel: [
        "esg-reporting",
        "carbon-footprint-reports",
        "materiality-assessments",
        "esg-ratings-questionnaires",
        "accounting-compliance",
      ],
      answer:
        "Assurance is an independent check of a sustainability report, carried out by an assurance practitioner. Assurance readiness is the preparation that comes first: making sure the figures, the records behind them and the way they were produced will stand up to that check.",
      sources: [S.issa],
      body: `
<h2>The standard assurers work to</h2><p>ISSA 5000 is the international standard for sustainability assurance, from the International Auditing and Assurance Standards Board. It is effective for periods beginning on or after 15 December 2026 and covers both limited and reasonable assurance. Where it is adopted, it takes the place of ISAE 3000 (Revised) and ISAE 3410 for sustainability assurance.</p>
<h2>Two levels of assurance</h2><div class="versus"><div class="a"><h3>Limited</h3><p>The lighter level. The practitioner does substantially less work than for reasonable assurance, so the conclusion gives less confidence.</p></div><div class="b"><h3>Reasonable</h3><p>The higher level. The practitioner does more work, and the conclusion is stated in positive terms.</p></div></div>
<h2>What getting ready involves</h2>${steps([
        ["List what will be checked", "The figures and statements in scope."],
        ["Trace each figure to its source", "Bills, meter readings, payroll and other records."],
        ["Write down the method", "Boundaries, emission factors and estimates."],
        ["Tighten the controls", "Who collects the data, who reviews it and who signs it off."],
        ["Run a trial check", "Find the weak points before the assurer does."],
      ])}
<h2>Common questions</h2><div>${faq([
        [
          "Who gives the assurance?",
          "An independent practitioner, such as an audit firm. Readiness work is done beforehand and is separate from the assurance itself.",
        ],
        [
          "Is assurance mandatory?",
          "It depends on the country and on who is asking. ISSA 5000 applies to voluntary and mandatory engagements alike.",
        ],
      ])}</div>`,
    }),
    page(1, 0, {
      title: "Sustainability Communications in the UAE &amp; GCC: Abu Dhabi, Dubai, Sharjah | Albero",
      desc: "Sustainability communications across the UAE and GCC, including Abu Dhabi, Dubai and Sharjah: where ESG messages appear and the reporting principles that keep them trustworthy.",
      h1: "Sustainability communications across the UAE and GCC",
      rel: ["green-claims-review", "stakeholder-engagement", "esg-reporting", "esg-ratings-questionnaires"],
      answer:
        "Sustainability communications is how a company tells customers, staff, lenders and the public what it is doing on sustainability, in words they can follow. It draws on the same facts as the ESG report and has to agree with it.",
      sources: [S.gri1],
      body: `
<h2>Where it shows up</h2><ul><li>Website pages and summaries of the ESG report</li><li>Answers to tenders and customer questions</li><li>Updates for staff</li><li>Social media and press material</li><li>Presentations for lenders and investors</li></ul>
<h2>What makes it trustworthy</h2><p>The GRI Standards set eight principles for sustainability reporting: accuracy, balance, clarity, comparability, completeness, sustainability context, timeliness and verifiability. They are written for reports, and they are a sound test for any sustainability message.</p>
<div class="cols3"><div><h3>Balance</h3><p>Show what went badly as well as what went well.</p></div><div><h3>Clarity</h3><p>Explain jargon or leave it out.</p></div><div><h3>Verifiability</h3><p>Every figure traces back to a source.</p></div></div>
<h2>Claims need checking first</h2><p>Any statement about environmental benefit should go through a ${L("green-claims-review", "green claims review")} before it is published.</p>
<h2>Common questions</h2><div>${faq([
        [
          "Do we need an ESG report before we communicate?",
          "No, but you need the facts. Publish only figures and statements you can back up.",
        ],
        [
          "Who is it for?",
          "Customers, employees, lenders, investors and the wider public. Each group needs a different level of detail.",
        ],
      ])}</div>`,
    }),
    page(1, 1, {
      title: "Green Claims Review in the UAE &amp; GCC: Abu Dhabi, Dubai, Sharjah | Albero",
      desc: "Green claims review across the UAE and GCC, including Abu Dhabi, Dubai and Sharjah: checking environmental claims against ISO 14021 and UAE consumer protection law.",
      h1: "Green claims review across the UAE and GCC",
      rel: ["sustainability-communications", "carbon-footprint-reports", "esg-reporting", "stakeholder-engagement"],
      answer:
        "A green claims review checks the environmental statements a company makes about itself, its products or its services before they are published. The aim is that each claim is true, clear and backed by evidence, so that it cannot fairly be called greenwashing.",
      sources: [S.iso, S.cons, S.claw],
      body: `
<h2>Where claims appear</h2><p>Packaging and labels, websites, advertising, social media, tenders and reports.</p>
<h2>The standard for claims a company makes itself</h2><p>ISO 14021 covers self-declared environmental claims about products, whether in words, symbols or graphics, on labels, in advertising and on digital platforms. The current edition is ISO 14021:2026.</p>
<h2>UAE law on advertising</h2><p>The UAE’s consumer protection law, Federal Law No. 15 of 2020 as amended in 2023, bars suppliers and advertisers from describing goods or services with false data or advertising them in a misleading way. The UAE Government portal lists penalties of up to two years in prison and a fine of up to AED 2 million.</p>
<h2>What a review looks at</h2>${steps([
        ["List every claim", "Across packaging, web pages, adverts and sales material."],
        ["Read it as a customer would", "What would a reasonable person take it to mean?"],
        ["Find the evidence", "Data, test results or certificates that support it."],
        ["Reword or remove", "Make each claim specific, or take it out."],
        ["Keep the file", "So the evidence is at hand if anyone asks."],
      ])}
<p class="src">Broad words such as “green”, “eco-friendly” and “sustainable” are hard to back up unless the claim says exactly what is meant.</p>
<h2>Common questions</h2><div>${faq([
        [
          "What is greenwashing?",
          "Making a company, product or service sound better for the environment than the evidence supports.",
        ],
        [
          "Does the UAE law name environmental claims?",
          "Not by name. It covers false or misleading descriptions and advertising of goods and services in general.",
        ],
      ])}</div>`,
    }),
    page(1, 2, {
      title: "Stakeholder Engagement in the UAE &amp; GCC: Abu Dhabi, Dubai, Sharjah | Albero",
      desc: "Stakeholder engagement across the UAE and GCC, including Abu Dhabi, Dubai and Sharjah: who stakeholders are, how it feeds a materiality assessment, and the AA1000 standard.",
      h1: "Stakeholder engagement across the UAE and GCC",
      rel: ["materiality-assessments", "sustainability-communications", "esg-reporting", "green-claims-review"],
      answer:
        "Stakeholder engagement means asking the people a company affects, and the people who affect it, what matters to them, and then acting on what they say. It is one of the main inputs to a materiality assessment.",
      sources: [S.aa, S.gri3],
      body: `
<h2>Who stakeholders are</h2><div class="cols3"><div><h3>Inside</h3><p>Employees, owners and the board.</p></div><div><h3>In the value chain</h3><p>Customers, suppliers, lenders and investors.</p></div><div><h3>Around the business</h3><p>Regulators and local communities.</p></div></div>
<h2>Why it comes with the materiality assessment</h2><p>GRI 3 expects a company to identify and assess its impacts while engaging with relevant stakeholders and experts, and to say in its report whose views informed the process. See ${L("materiality-assessments", "materiality assessments")}.</p>
<h2>A standard for doing it well</h2><p>The AA1000 Stakeholder Engagement Standard from AccountAbility is a practical framework for planning and running engagement. It rests on the AccountAbility Principles, which include inclusivity, materiality and responsiveness.</p>
<h2>How it usually runs</h2>${steps([
        ["Map the stakeholders", "Who is affected, and who has influence."],
        ["Choose the method", "Surveys, interviews or workshops, depending on the group."],
        ["Ask and listen", "Record what each group raises."],
        ["Use the results", "Feed them into the materiality assessment and the report."],
        ["Report back", "Tell stakeholders what was done with their input."],
      ])}
<h2>Common questions</h2><div>${faq([
        [
          "Is it needed for a GRI report?",
          "A GRI report has to describe how the company determined its material topics, including the stakeholders and experts whose views informed the process.",
        ],
        [
          "Is it a one-off exercise?",
          "No. GRI 3 treats engagement as part of the company’s ongoing work to identify its impacts.",
        ],
      ])}</div>`,
    }),
  ];
  return { REP, COM, pages };
};
