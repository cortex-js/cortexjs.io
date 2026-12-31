import assert from "node:assert/strict";
import test from "node:test";
import * as engine from "@cortex-js/compute-engine/epsil";
import { compareSample, guideSamples, observe, unseeded } from "./verify-epsil-compat.mjs";

test("guide extraction selects complete examples and skips intentional errors", () => {
  const source = [
    "```epsil", "x + 1", "```",
    "```epsil-live", "2 + 2", "```",
    "<!-- epsil-test: expect-diagnostics -->", "",
    "```epsil-live", "invalid()", "```",
  ].join("\n");
  assert.deepEqual(guideSamples(source, "syntax.md"), [
    { title: "docs/epsil/syntax.md:4", code: "2 + 2", live: true },
  ]);
  assert.equal(guideSamples(source, "examples.md").length, 2);
});

test("random draws require a seed for comparison", () => {
  assert.ok(unseeded("Random(1..6)"));
  assert.ok(unseeded("randomSample(xs, 3)"));
  assert.ok(!unseeded("withRandomSeed(7, random())"));
});

test("each preview run captures its own output and the editor's result", () => {
  const sample = { code: "print(42)\n3/4", preview: "3 / 4", rerun: true };
  const expected = { result: "3 / 4", output: ["42"], diagnostics: [] };
  assert.deepEqual(observe(engine, sample), [expected, expected]);
  assert.equal(compareSample(engine, engine, sample), undefined);
});

test("a difference on the second run reports the pass and diagnostic code", () => {
  const sample = { title: "test.mdx:5", code: "2 + 2", rerun: true };
  const seen = new WeakSet();
  const changed = {
    ...engine,
    executeEpsil(ce, code, options) {
      const run = engine.executeEpsil(ce, code, options);
      if (seen.has(ce)) {
        return { ...run, diagnostics: [{ severity: "error", message: ["duplicate", "x"] }] };
      }
      seen.add(ce);
      return run;
    },
  };
  const report = compareSample(engine, changed, sample);
  assert.match(report, /test\.mdx:5 \(run 2\)/);
  assert.match(report, /"error","duplicate"/);
});
