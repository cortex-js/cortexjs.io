import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { lintMarkdown, suggestions } from "./lint-epsil-examples.mjs";

test("one suggestion per chain, with the source line of the outer call", () => {
  const markdown = [
    "# A recipe",
    "```epsil-live ➔ 9",
    "let xs = [1, 2, 3]",
    "sum(map(x => x^2,",
    "  filter(xs, x => x > 2)))",
    "```",
  ].join("\r\n");
  assert.deepEqual(lintMarkdown(markdown), [
    { line: 4, message: "Consider piping map into sum." },
  ]);
});

test("simple totals, conditional counters and list builders", () => {
  for (const update of [
    "total = total + k^2",
    "if k > 2 { total += 1 }",
    "total = append(total, k)",
    "total = [...total, k]",
  ]) {
    const results = suggestions(`for k in 1..5 { ${update} }`);
    assert.equal(results.length, 1, update);
    assert.match(results[0].message, /comprehension.*total/);
  }
});

test("skip other languages, quoted code, fragments and intentional diagnostics", () => {
  const markdown = [
    "```js", "sum(map(f, xs))", "```",
    "````md", "```epsil", "sum(map(f, xs))", "```", "````",
    "<!-- epsil-test: expect-diagnostics -->", "",
    "```epsil", "length(filter(xs, bad))", "```",
    "~~~epsil", 'print("sum(map(f, xs))") // sum(map(f, xs))', "~~~",
    "```epsil", '#error("stop")', "```",
    "```epsil", "sum(map(f, xs)", "```",
  ].join("\n");
  assert.deepEqual(lintMarkdown(markdown), []);
});

test("pipelines, comprehensions and stateful loops need no suggestion", () => {
  for (const code of [
    "1..10 |> filter(isPrime) |> map(square) |> sum",
    "[x^2 for x in 1..10] |> sum",
    "while x < 5 { x += 1 }",
    "for x in xs { print(x) }",
    "for x in xs { a[x] += 1 }",
    "for x in xs { total += x; print(total) }",
    "for x in xs { if x not in seen { seen = [...seen, x] } }",
  ]) assert.deepEqual(suggestions(code), [], code);
});

test("the CLI reports findings without failing the command", (t) => {
  const dir = mkdtempSync(join(tmpdir(), "epsil-lint-"));
  t.after(() => rmSync(dir, { recursive: true }));
  const file = join(dir, "example.md");
  writeFileSync(file, "~~~epsil\nlength(filter(xs, isPrime))\n~~~");
  const result = spawnSync(process.execPath, ["scripts/lint-epsil-examples.mjs", file], {
    encoding: "utf8",
  });
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stderr, /example\.md:2 .*piping filter into length/);
  assert.match(result.stdout, /1 suggestion/);
});
