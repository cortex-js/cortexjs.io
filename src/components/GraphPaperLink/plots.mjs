import { graphPaperUrl } from "../../shared/graphPaper.mjs";

// These are the plots opened alongside the examples in reference-details/.
// The keys double as the fixed campaign IDs in the Graph Paper dashboard.
export const plots = {
  systems: {
    title: "Where the two lines meet",
    series: [
      { type: "line", fn: "3-x" },
      { type: "line", fn: "x-1" },
      { type: "scatter", x: [2], y: [1] },
    ],
  },
  solve: {
    title: "Roots of a quadratic",
    series: [
      { type: "line", fn: "x^2-5x+6" },
      { type: "scatter", x: [2, 3], y: [0, 0] },
    ],
    domain: { x: { range: [-1, 6] }, y: { range: [-1, 4] } },
  },
  derivative: {
    title: "Tangent to a cubic",
    variables: [
      { name: "a", value: "1", domain: { type: "range", min: "-2", max: "2" } },
    ],
    series: [
      { type: "line", fn: "x^3" },
      { type: "line", fn: "a^3 + 3a^2(x-a)" },
      { type: "scatter", fn: "(a,a^3)" },
    ],
  },
  integral: {
    title: "Area under the parabola",
    series: [
      { type: "line", fn: "x^2", domain: [0, 2], fill: { to: "zero", opacity: 0.35 } },
    ],
    domain: { x: { range: [-1, 3] }, y: { range: [-1, 5] } },
  },
  trigonometry: {
    title: "Amplitude, frequency and phase",
    variables: [
      { name: "a", value: "1", domain: { type: "range", min: "0", max: "3" } },
      { name: "b", value: "1", domain: { type: "range", min: "0", max: "5" } },
      { name: "c", value: "0", domain: { type: "range", min: "-\\pi", max: "\\pi" } },
    ],
    series: [{ type: "line", fn: "a\\sin(bx+c)" }],
    domain: { x: { range: [-7, 7] }, y: { range: [-3.5, 3.5] } },
  },
};

export function mathfieldPlot(latex) {
  const formula = latex.trim();
  if (!formula || /[±∓]|\\(?:placeholder|pm|mp|begin|end)(?![a-zA-Z])/.test(formula))
    return null;
  // Plot y = f(x) directly. Other equations and inequalities need both axes.
  const fn = formula.replace(/^(?:y|f\s*(?:\\left)?\(\s*x\s*(?:\\right)?\))\s*=\s*/, "");
  if (!fn || /[=<>]$/.test(fn)) return null;
  const implicit = /[=<>≤≥]|\\(?:leq?|geq?|lt|gt)(?![a-zA-Z])/.test(fn);
  return {
    title: "My MathLive graph",
    series: [{ type: implicit ? "implicit" : "line", fn }],
  };
}

// Use the same destination in the interactive page and its Markdown edition.
export function plotLink(siteUrl, topic, plot = plots[topic]) {
  const campaign = new URLSearchParams({
    utm_source: new URL(siteUrl).hostname,
    utm_medium: "referral",
    utm_campaign: "docs",
    utm_content: topic,
  });
  if (topic === "complex")
    return "https://graph-paper.io/showcase/en/domain-coloring?" + campaign;
  if (plot === undefined) throw new Error(`Unknown graph topic: ${topic}`);
  return plot && graphPaperUrl(plot, campaign);
}
