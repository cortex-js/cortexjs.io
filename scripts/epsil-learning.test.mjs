import test from "node:test";
import assert from "node:assert/strict";
import { ComputeEngine, executeEpsil } from "@cortex-js/compute-engine/epsil";
import { modes, stages } from "../src/components/PipelineDiagram/stages.mjs";
import { extractArticleSamples } from "./verify-landing-snippets.mjs";
import { epsilMarkdown } from "../plugins/llms-txt/epsil-markdown.js";

test("each pipeline row agrees with Epsil, including every lazy limit", () => {
  for (const mode of modes) {
    for (const count of mode === "Lazy" ? [1, 2, 3, 4] : [4]) {
      const rows = stages(mode, count);
      let code = "";
      for (const { title, cells, code: stage } of rows) {
        code = (code + " " + stage).trim();
        // Compare the visible prefix of an infinite stream. Only complete
        // pipelines may reduce the stream, after take has bounded it.
        let program = code;
        if (mode === "Lazy" && title === "Input")
          program += " |> take(_, " + cells.length + ")";
        if (mode === "Lazy" && title === "Filter")
          program += " |> take(_, " + count + ")";
        if (title === "Input") program += " |> listFrom";
        const { value, diagnostics } = executeEpsil(new ComputeEngine(), program, {
          timeLimitMs: 3000,
        });
        assert.deepEqual(diagnostics, [], program);
        const items = cells.filter(x => x !== null).map(x =>
          typeof x === "boolean" ? (x ? "True" : "False") : x
        );
        assert.deepEqual(value.json, title === "Reduce" ? items[0] : ["List", ...items], program);
      }
    }
  }
});

test("exercise solutions are verified independently and exported with the prompt", () => {
  const body = [
    "```epsil-exercise ➔ 42",
    "6 + 7",
    "// Hint: Multiply instead.",
    "// Solution",
    "let n = 6",
    "n * 7",
    "```",
  ].join("\n");
  const [sample] = extractArticleSamples(body, "test.mdx");
  assert.equal(sample.code, "let n = 6\nn * 7");
  assert.equal(sample.preview, "42");
  const offline = epsilMarkdown(body, "https://epsil.dev/exercises/");
  assert.equal(offline, [
    "```epsil\n6 + 7\n```", "**Hint** Multiply instead.", "**One solution**",
    "```epsil\nlet n = 6\nn * 7\n```", "Expected result `42`",
  ].join("\n\n"));
  for (const marker of ["// Hint:", "// Solution", "➔ 42"]) {
    assert.throws(() => extractArticleSamples(body.replace(marker, ""), "test.mdx"));
  }
});
