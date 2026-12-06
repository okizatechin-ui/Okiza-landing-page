// Fictional, explicitly labeled sample report data for StrideCraft (stridecraft.in).
// Used consistently across the homepage hero excerpt, report preview tabs, and audit delivery.

export const SAMPLE_REPORT = {
  label: "Sample report",
  brandName: "StrideCraft",
  domain: "stridecraft.in",
  category: "Running footwear (fictional example)",
  centerpiecePrompt: {
    question: "Which running shoes are good for wide feet under ₹5,000?",
    engine: "Perplexity",
    checkedAt: "Dec 4, 2026",
    brandMentioned: false,
    brandStatus: "Not mentioned",
    competitorObserved: "Campus Running",
    citedSource: "runrepeat.com/guides/best-wide-running-shoes",
    citedSourceNote: "Independent buying guide (brand named in answer; external guide linked as source)",
  },
  scorecard: {
    seoScore: "74 / 100",
    aeoStructure: "68 / 100",
    geoMentions: "1 / 5 prompts",
    checkedDate: "Dec 4, 2026",
  },
  seoAeoFindings: [
    {
      id: "seo-canonical",
      type: "Search Engine Optimization (SEO)",
      check: "Canonical tag presence",
      status: "Needs attention",
      affectedPage: "/shoes/wide-fit-road-runner",
      found:
        "No <link rel=\"canonical\"> tag found on the product page. Filter query URLs can split indexing signals.",
      recommendation:
        "Add a self-referencing canonical tag pointing to https://stridecraft.in/shoes/wide-fit-road-runner.",
    },
    {
      id: "aeo-headings",
      type: "Answer Engine Optimization (AEO)",
      check: "Heading hierarchy",
      status: "Needs attention",
      affectedPage: "/guides/wide-feet-running-shoes",
      found:
        "Section headings jump from H2 directly to H4 in the width-sizing guide, making answer extraction less clear.",
      recommendation:
        "Change the width-chart subheadings from H4 to H3 so sections follow a sequential hierarchy.",
    },
  ],
  promptTracking: [
    {
      id: "p1",
      prompt: "Which running shoes are good for wide feet under ₹5,000?",
      engine: "Perplexity",
      checkedAt: "Dec 4, 2026",
      mention: "Not mentioned (Campus Running named)",
      citedSource: "runrepeat.com/guides/best-wide-running-shoes",
      hasCitation: true,
    },
    {
      id: "p2",
      prompt: "Best cushioned daily trainers for wide feet in India",
      engine: "ChatGPT",
      checkedAt: "Dec 4, 2026",
      mention: "StrideCraft named",
      citedSource: "No source cited",
      hasCitation: false,
    },
    {
      id: "p3",
      prompt: "Affordable marathon training shoes under ₹5,000",
      engine: "Perplexity",
      checkedAt: "Dec 4, 2026",
      mention: "Not mentioned (Asian Footwears named)",
      citedSource: "runnersworld.com/gear/budget-running-shoes",
      hasCitation: true,
    },
  ],
  competitorKeywords: [
    {
      id: "k1",
      keyword: "wide feet running shoes under 5000",
      targetPage: "/shoes/wide-fit-road-runner",
      competitor: "Campus Running",
      competitorUrl: "campusactivewear.com/running-wide-fit",
      evidence:
        "Competitor page includes a forefoot-width comparison table and sizing FAQ that directly answers buyer comparison queries.",
    },
    {
      id: "k2",
      keyword: "best budget daily trainer india",
      targetPage: "/guides/wide-feet-running-shoes",
      competitor: "Asian Footwears",
      competitorUrl: "asianfootwears.com/running-collection",
      evidence:
        "Named in 2 of 5 checked prompts and referenced alongside third-party budget shoe roundups.",
    },
  ],
  auditDelivery: {
    reportingPeriod: "Weekly audit report · Nov 28 – Dec 4, 2026",
    trackingCadence: "Daily prompt & site checks; weekly or twice-weekly compiled audit delivery by plan.",
    siteFinding:
      "Missing canonical tag on /shoes/wide-fit-road-runner and skipped H2→H4 heading on /guides/wide-feet-running-shoes.",
    competitorObservation:
      "Campus Running was named for \"Which running shoes are good for wide feet under ₹5,000?\" while an independent buying guide was cited.",
    nextStep:
      "Add a self-referencing canonical tag and a forefoot-width table to /shoes/wide-fit-road-runner, then re-check in the next audit.",
  },
};
