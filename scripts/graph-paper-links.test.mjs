import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { epsilMarkdown } from "../plugins/llms-txt/epsil-markdown.js";
import { mathfieldPlot, plotLink } from "../src/components/GraphPaperLink/plots.mjs";

test("the Markdown reference keeps the same six working graph links", async () => {
  const found = [];
  for (const library of ["arithmetic", "calculus", "core", "trigonometry"]) {
    const source = await readFile(
      new URL("../docs/epsil/reference/" + library + ".md", import.meta.url),
      "utf8",
    );
    const page = "https://epsil.dev/reference/" + library + "/";
    const markdown = epsilMarkdown(source, page);
    assert.doesNotMatch(markdown, /<GraphPaperLink/);
    for (const [, topic] of source.matchAll(/<GraphPaperLink topic="([^"]+)"/g)) {
      const href = plotLink(page, topic);
      assert.ok(markdown.includes("](" + href + ")"));
      assert.equal(new URL(href).searchParams.get("utm_content"), topic);
      found.push(topic);
    }
  }
  assert.deepEqual(found.sort(), [
    "complex",
    "derivative",
    "integral",
    "solve",
    "systems",
    "trigonometry",
  ]);
});

test("a MathLive edit travels in the fragment, separate from attribution", () => {
  const plot = mathfieldPlot("y = \\sin(x)+π");
  const url = new URL(plotLink("https://mathlive.io", "mathfield-demo", plot));
  assert.equal(url.origin + url.pathname, "https://graph-paper.io/new");
  assert.deepEqual(Object.fromEntries(url.searchParams), {
    utm_source: "mathlive.io",
    utm_campaign: "docs",
    utm_medium: "referral",
    utm_content: "mathfield-demo",
  });
  const doc = JSON.parse(decodeURIComponent(url.hash.slice("#json=".length)));
  assert.deepEqual(doc.series, [{ type: "line", fn: "\\sin(x)+π" }]);
  assert.equal(mathfieldPlot("x^2+y^2=1").series[0].type, "implicit");
  assert.equal(mathfieldPlot("x\\le2").series[0].type, "implicit");
});

test("empty, unfinished, or oversized input does not generate a link", () => {
  for (const input of ["", "\\placeholder{}", "y=", "x=\\pm2", "π".repeat(33000)])
    assert.equal(
      plotLink("https://mathlive.io", "mathlive-home", mathfieldPlot(input)),
      null,
    );
});
