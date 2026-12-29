import assert from "node:assert/strict";
import test from "node:test";
import { epsilMarkdown } from "./epsil-markdown.js";

const url = "https://epsil.dev/guide/";

test("keeps examples and literal markup, including nested backticks", () => {
  const code = [
    "````md",
    "```epsil-live ➔ 42",
    "6 * 7",
    "```",
    "````",
    "",
    "```js",
    'import Widget from "@site/widget";',
    'const tag = "<Intro>see [this](/demo/)</Intro>";',
    "```",
    "",
    "`` `while` ``, `<MemberCard>` and `list<number>`",
  ].join("\n");
  const output = epsilMarkdown(code + "\n[here](#section)", url);
  assert.equal(output, code + "\n[here](https://epsil.dev/guide/#section)");
});

test("exposes a runnable program and its verified result separately", () => {
  const source = "```epsil-live ➔ 1 / 2\n1 / 3 + 1 / 6\n```";
  assert.equal(
    epsilMarkdown(source, url),
    "```epsil\n1 / 3 + 1 / 6\n```\n\nExpected result `1 / 2`",
  );
  assert.equal(
    epsilMarkdown("```live\n:::html\n<p/>\n:::js\nrun()\n```", url),
    "```html\n<p/>\n```\n\n```js\nrun()\n```",
  );
});

test("keeps the MathJSON name, LaTeX commands, examples and links", () => {
  const source = [
    'import Card from "@site/Card";',
    "<MemberCard>",
    "### square root {#sqrt}",
    '<MathJson name="Sqrt" latex={["\\\\sqrt"]}>',
    '`["Sqrt", 4]`',
    "</MathJson>",
    '<ReadMore path="/library/">',
    'See **the library** <Icon name="next" />',
    "</ReadMore>",
    "</MemberCard>",
  ].join("\n");
  const result = epsilMarkdown(source, url);
  assert.match(result, /^### square root\n/);
  assert.ok(result.includes("**MathJSON** `Sqrt` · **LaTeX** `\\sqrt`"));
  assert.ok(result.includes('`["Sqrt", 4]`'));
  assert.ok(result.endsWith("[See **the library**](https://epsil.dev/library/)"));
  assert.doesNotMatch(result, /@site|MemberCard|ReadMore|Icon/);
});
