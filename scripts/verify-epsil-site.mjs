// Check the artifacts a link preview, a crawler and an offline reader see.
// Run after the Epsil production build, without a server or network access.
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join, sep } from "node:path";
import { load } from "cheerio";

const root = process.argv[2] ?? "build-epsil";
const read = (file) => readFileSync(join(root, file), "utf8").replace(/\r\n/g, "\n");
const site = "https://epsil.dev";
const image = "/img/epsil-card.png";
const png = readFileSync(join(root, image));
assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630]);

const index = read("llms.txt");
const bundle = read("llms-full.txt");
const sitemap = new Set(
  load(read("sitemap.xml"), { xmlMode: true })("loc")
    .map((_, element) => element.children[0].data)
    .get(),
);
let moved = 0;
let docs = 0;
for (const entry of readdirSync(root, { recursive: true })) {
  const path = entry.split(sep).join("/");
  if (path !== "index.html" && !path.endsWith("/index.html")) continue;
  const $ = load(read(path));
  const url = site + "/" + path.slice(0, -"index.html".length);
  if (path === "visual-pipelines/index.html") {
    assert.equal($('link[rel="canonical"]').attr("href"), site + "/pipelines/");
    assert.equal($('meta[name="robots"]').attr("content"), "noindex");
    assert.ok(!sitemap.has(url) && !index.includes("visual-pipelines.md"));
    continue;
  }
  for (const key of ['property="og:image"', 'name="twitter:image"'])
    assert.equal($("meta[" + key + "]").attr("content"), site + image, url);
  for (const key of ['property="og:description"', 'name="description"']) {
    const description = $("meta[" + key + "]").attr("content");
    assert.ok(description && !description.includes("<!--"), url + " " + key);
  }

  const destination = $("[data-moved-to]").attr("data-moved-to");
  assert.equal(sitemap.has(url), !destination, url);
  const alt = $('link[rel="alternate"][type="text/markdown"]').attr("href");
  if (!alt) {
    assert.ok(url === site + "/" || url === site + "/playground/", url);
    continue;
  }
  const body = read(alt);
  assert.ok(body.includes("# "), alt);
  assert.equal(index.includes("(" + site + alt + ")"), !destination, alt);
  if (destination) {
    moved++;
    assert.match($('meta[name="robots"]').attr("content"), /noindex/);
    assert.ok(body.includes("(" + site + destination + ")"), alt);
    assert.ok(!bundle.includes("Source: " + url + "\n"), url);
    continue;
  }
  docs++;
  if (!/\/changelog(-\d+)?\.md$/.test(alt)) assert.ok(bundle.includes("Source: " + url + "\n"), alt);
  const prose = body.replace(/^([ \t]*)(`{3,}|~{3,})[^\n]*\n[\s\S]*?^\1\2[ \t]*$/gm, "");
  assert.doesNotMatch(prose, /@site\/|^:::|className=|style=\{\{/m, alt);
  assert.doesNotMatch(
    prose,
    /<\/?(?:ReferenceMoved|MemberCard|ReadMore|HeroImage|MathJson|Intro|Icon|ErrorBoundary|GraphPaperBanner|GraphPaperLink|PendulumWave|CollatzPath|CurveFit|PipelineDiagram|ComputeEngineDemo)\b/,
    alt,
  );
  assert.doesNotMatch(body, /^(?:```|~~~)(?:epsil-live|epsil-exercise|live)\b/m, alt);
}
assert.ok(moved > 0 && docs > 0);
assert.equal(sitemap.size, docs + 2);
assert.match(read("reference/arithmetic.md"), /\*\*MathJSON\*\* `Add` · \*\*LaTeX\*\* `\+`/);
assert.match(read("reference/colors.md"), /`red` \| #d7170b/);
assert.match(read("compute-engine/api.md"), /```ts\ntype AngularUnit/);
assert.match(
  read("compute-engine.md"),
  /import \{ ComputeEngine \} from "@cortex-js\/compute-engine"/,
);
assert.match(read("introduction.md"), /\]\(https:\/\/epsil.dev\/cookbook\/\)/);
for (const [file, count] of [
  ["cookbook.md", 19],
  ["pocket-reference.md", 3],
  ["common-mistakes.md", 7],
  ["pipelines.md", 24],
  ["exercises.md", 9],
]) {
  assert.equal(read(file).match(/^Expected result /gm)?.length, count, file);
}
assert.match(read("cookbook.md"), /\(107, 109\)\]/);
assert.equal(read("exercises.md").match(/^\*\*Hint\*\*/gm)?.length, 9);
assert.equal(read("exercises.md").match(/^\*\*One solution\*\*/gm)?.length, 9);
assert.ok(read("pipelines.md").includes("[Explore the interactive pipeline diagram]"));
const pipelines = load(read("pipelines/index.html"));
for (const id of [
  "filter", "map", "broadcast", "lazy", "what-does-a-function-receive",
  "where-does-the-input-go", "select-by-value-or-by-position", "sort-then-select-a-field",
  "look-up-keys-and-convert-measurements", "ask-several-questions-of-one-input",
  "rewrite-a-formula", "how-much-work-runs",
]) assert.equal(pipelines("article #" + id).length, 1, id);
assert.ok(read("llms-guide.txt").includes("Source: " + site + "/examples/"));
assert.ok(
  read("cookbook.md").includes("[Compare the fits](https://epsil.dev/cookbook/#curve-fit)"),
);
console.log("Epsil site checks passed for", docs, "documents and", moved, "legacy references.");
