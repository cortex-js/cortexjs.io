import test from "node:test";
import assert from "node:assert/strict";
import { ComputeEngine, executeEpsil } from "@cortex-js/compute-engine/epsil";
import { modes, stages } from "../src/components/PipelineDiagram/stages.mjs";
import { extractArticleSamples } from "./verify-landing-snippets.mjs";
import { epsilMarkdown } from "../plugins/llms-txt/epsil-markdown.js";
import { onRequest } from "../functions/_middleware.js";

test("old pipeline links preserve queries and select the matching format", async () => {
  for (const suffix of ["", "/", "/index.html", ".md"]) {
    const request = new Request("https://epsil.dev/visual-pipelines" + suffix + "?from=guide");
    const response = await onRequest({ request });
    assert.equal(response.status, 301);
    const target = suffix === ".md" ? "/pipelines.md" : "/pipelines/";
    assert.equal(response.headers.get("Location"), "https://epsil.dev" + target + "?from=guide");
  }
});

test("the editor and Markdown keep quoted names in pipeline answers", () => {
  const answer = "quantity(24, `in`)";
  const body = "~~~epsil-live ➔ " + answer + "\n2 feet |> inches\n~~~";
  const [sample] = extractArticleSamples(body, "pipelines.md");
  assert.equal(sample.preview, answer);
  assert.equal(sample.code, "2 feet |> inches");
  assert.equal(epsilMarkdown(body, "https://epsil.dev/pipelines/"),
    "~~~epsil\n2 feet |> inches\n~~~\n\nExpected result `` " + answer + " ``");
});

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
        const head = title === "Branch" ? "Tuple" : "List";
        assert.deepEqual(value.json, title === "Reduce" ? items[0] : [head, ...items], program);
      }
    }
  }
});

test("one list of rules makes a single pass", () => {
  const rows = stages("Substitute", 4, true);
  const program = rows.map(row => row.code).join(" ");
  const { value, diagnostics } = executeEpsil(new ComputeEngine(), program);
  assert.deepEqual(diagnostics, []);
  assert.deepEqual(value.json, ["List", ...rows.at(-1).cells]);
  assert.deepEqual(rows.at(-1).cells, ["y", 2]);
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
