// Compare the site's installed release with the local Compute Engine sources.
// Keep the reference CLI checks and the site's expected-result checks separate.
import { readFile, readdir } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { isDeepStrictEqual } from "node:util";
import { fromMarkdown } from "mdast-util-from-markdown";
import { visit } from "unist-util-visit";
import pkg from "../package.json" with { type: "json" };
import { previewFormat } from "../src/shared/epsilPreview.mjs";
import { siteSamples } from "./verify-landing-snippets.mjs";
import { extractPrograms } from "./verify-reference-details.mjs";

const root = new URL("../", import.meta.url);
// These guides, like the live blocks, contain standalone programs. Most
// other language guides also include fragments that require surrounding code.
const complete = new Set([
  "examples.md", "for-agents.md", "from-mathematica.md", "from-python.md",
  "library.md", "style.md",
]);

export function guideSamples(source, file) {
  const samples = [];
  visit(fromMarkdown(source), "code", (block) => {
    const live = block.lang === "epsil-live";
    if (!live && !(block.lang === "epsil" && complete.has(file))) return;
    const before = source.slice(0, block.position.start.offset).trimEnd();
    if (before.endsWith("<!-- epsil-test: expect-diagnostics -->")) return;
    samples.push({
      title: `docs/epsil/${file}:${block.position.start.line}`,
      code: block.value,
      live,
    });
  });
  return samples;
}

async function collect() {
  const samples = await siteSamples();
  for (const dir of ["docs/epsil/", "docs/epsil/reference/", "reference-details/"]) {
    const base = new URL(dir, root);
    for (const file of (await readdir(base)).sort()) {
      // siteSamples already checks the previews in the synced pipeline guide.
      if (!file.endsWith(".md") || (dir === "docs/epsil/" && file === "pipelines.md")) continue;
      const text = await readFile(new URL(file, base), "utf8");
      if (dir !== "reference-details/") {
        samples.push(...guideSamples(text, dir.slice("docs/epsil/".length) + file));
        continue;
      }
      for (const { code, expected, line } of extractPrograms(text, file)) {
        // Fences with no assertion may deliberately display a random draw.
        if (expected !== undefined) samples.push({ title: `${dir}${file}:${line}`, code });
      }
    }
  }
  return samples;
}

export function unseeded(code) {
  return /\brandom(?:Sample)?\s*\(/i.test(code) && !/\bwithRandomSeed\s*\(/i.test(code);
}

export function observe(api, { code, preview, live, rerun }) {
  const ce = new api.ComputeEngine();
  const output = [];
  ce.effects = {
    console: { log: (...args) => output.push(args.join(" ")), readLine: () => undefined },
  };
  const runs = [];
  for (let i = 0; i < (rerun ? 2 : 1); i++) {
    const { value, diagnostics } = api.executeEpsil(ce, code, {
      parseLatex: (latex) => ce.parse(latex).json,
      timeLimitMs: 5000,
    });
    const json = value?.json;
    if (json?.[0] === "Error" && json[2] === "timeout")
      throw new Error("Example exceeded the 5 second time limit");
    const result = (live || preview) && json !== undefined
      ? api.serializeEpsil(json, preview ? previewFormat : undefined)
      : String(value);
    runs.push({
      result,
      output: output.splice(0),
      diagnostics: (diagnostics ?? []).map(({ severity, message }) => [
        severity, Array.isArray(message) ? message[0] : message,
      ]),
    });
  }
  return runs;
}

export function compareSample(pinned, source, sample) {
  const siteRuns = observe(pinned, sample);
  const sourceRuns = observe(source, sample);
  const pass = siteRuns.findIndex((run, i) => !isDeepStrictEqual(run, sourceRuns[i]));
  if (pass === -1) return;
  return [
    `${sample.title} (run ${pass + 1})`,
    `  site    ${JSON.stringify(siteRuns[pass])}`,
    `  source  ${JSON.stringify(sourceRuns[pass])}`,
  ].join("\n");
}

async function main() {
  const pinned = await import("@cortex-js/compute-engine/epsil");
  const pin = pkg.dependencies["@cortex-js/compute-engine"];
  if (pinned.version !== pin)
    throw new Error(`Installed Compute Engine ${pinned.version} differs from the site pin ${pin}. Run npm ci.`);
  // Leave the sibling TypeScript project to its own compiler configuration.
  const source = await import(new URL("../compute-engine/src/epsil.ts", root).href);
  // The source's version export is a placeholder until the SDK is built.
  const manifest = new URL("../compute-engine/package.json", root);
  const { version } = JSON.parse(await readFile(manifest, "utf8"));
  console.log(`[verify:compat] site ${pin} vs local source (package ${version})`);
  let checked = 0;
  let skipped = 0;
  let differences = 0;
  for (const sample of await collect()) {
    if (unseeded(sample.code)) {
      skipped++;
      continue;
    }
    checked++;
    try {
      const difference = compareSample(pinned, source, sample);
      if (!difference) continue;
      console.error(difference);
    } catch (error) {
      console.error(`${sample.title}: ${error.message}`);
    }
    differences++;
  }
  console.log(`[verify:compat] ${checked} checked, ${differences} differences, ${skipped} unseeded examples skipped`);
  if (differences) process.exitCode = 1;
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url)
  await main();
