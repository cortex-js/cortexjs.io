// Check the landing page samples and the results shown before a reader
// runs a site-authored MDX example.
//
// Static examples can silently drift from the site's pinned engine. The hero
// runs in a persistent session, so check it twice to catch redefinitions.
//
// Run it after an engine bump, after editing the page, and before a release:
//
//     npm run verify:snippets
//
// Set EPSIL_SNIPPETS=warn to report without failing (a release should not be
// held up by a cosmetic drift in a printed result).

import { previewFormat } from "../src/shared/epsilPreview.mjs";
import {
  areaMeasurement, maxLengthUncertainty, pipelineStages, uncertaintyStep,
} from "../src/components/LandingExamples/examples.mjs";
import { parseExercise } from "../plugins/epsil-playground/exercise.mjs";
import { suggestions } from "./lint-epsil-examples.mjs";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PAGE = path.join(ROOT, "src/pages-epsil/index.js");

// Samples that are SUPPOSED to produce an error diagnostic, keyed by card
// title. A title listed here that no longer appears on the page is itself an
// error — otherwise renaming a card would silently disable its check.
const EXPECTED_ERROR = new Map([["Types that describe your data", "static-type-error"]]);

/** Undo the escaping a JS template literal would have applied. */
function unescapeTemplate(raw) {
  return raw.replace(/\\\\/g, "\\").replace(/\\`/g, "`").replace(/\\\$/g, "$");
}

/**
 * Pull the hero source and every feature sample out of the page.
 *
 * Extraction is textual because the page is JSX importing `@theme/*` — it
 * cannot be imported from plain node. That makes it brittle, so the sample
 * count is checked against the number of `code:` fields in the file: a regex
 * that silently swallows two entries as one is a failure, not a quiet pass.
 */
export function extractSamples(source) {
  const samples = [];

  const hero = source.match(/const HERO_SOURCE = `([\s\S]*?)`;/);
  if (!hero) throw new Error("HERO_SOURCE not found in the page");
  const preview = source.match(/const HERO_PREVIEW = "([^"]+)";/);
  if (!preview) throw new Error("HERO_PREVIEW not found in the page");
  samples.push({ title: "(hero)", code: unescapeTemplate(hero[1]), preview: preview[1], rerun: true });

  const featureRe =
    /title: "([^"]+)",\n\s*body:[\s\S]*?\n\s*code: `([\s\S]*?)`\s*,/g;
  for (const [, title, raw] of source.matchAll(featureRe))
    samples.push({ title, code: unescapeTemplate(raw), rerun: false });

  const declared = (source.match(/^\s*code: `/gm) ?? []).length;
  const found = samples.length - 1; // minus the hero
  if (declared !== found) {
    throw new Error(
      `extracted ${found} feature sample(s) but the page declares ${declared} ` +
        `\`code:\` field(s) — the extraction regex is out of step with the page`
    );
  }

  for (const s of samples) {
    if (s.code.includes("${")) {
      throw new Error(
        `sample "${s.title}" interpolates a value; only literal samples can be verified`
      );
    }
  }
  return samples;
}

// Each site-authored article declares its initial outputs on the fences.
// Reject missing or malformed previews instead of silently losing coverage.
export function extractArticleSamples(source, name) {
  source = source.replaceAll("\r\n", "\n");
  const samples = [];
  const fences = /^(```|~~~)epsil-(live|exercise)[ \t]+➔[ \t]+([^\n]+)\n([\s\S]*?)^\1[ \t]*$/gm;
  for (const match of source.matchAll(fences)) {
    const [, , kind, expected, body] = match;
    const exercise = kind === "exercise";
    samples.push({
      title: `${name}:${source.slice(0, match.index).split("\n").length}`,
      preview: expected.trim(),
      code: exercise ? parseExercise(body).solution : body.trimEnd(),
      rerun: !exercise,
    });
  }
  const count = source.match(/^(?:```|~~~)epsil-(live|exercise)\b/gm)?.length ?? 0;
  if (!count || count !== samples.length || samples.some((s) => !s.preview))
    throw new Error(`${name}: each live example needs an ➔ result on its opening fence`);
  return samples;
}

/** Run one sample, returning its value and any error diagnostics. */
function runSample(
  { ComputeEngine, executeEpsil, serializeEpsil },
  { code, title, rerun, preview }
) {
  // One engine across passes, mirroring the REPL's shared session.
  const ce = new ComputeEngine();
  const parseLatex = (latex) => ce.parse(latex).json; // `$…$` islands
  const lastLine = code.trimEnd().split("\n").at(-1);
  const expected = preview ?? lastLine.match(/^\/\/ ➔ (.+)$/)?.[1];
  const expectedError = EXPECTED_ERROR.get(title);
  // Allow spacing after commas in the examples even if the printer omits it.
  const normalize = (text) => preview ? text : text.replace(/, +/g, ",");
  let result;
  for (let pass = 0; pass < (rerun ? 2 : 1); pass++) {
    const last = executeEpsil(ce, code, { parseLatex });
    const errors = (last.diagnostics ?? [])
      .filter((d) => d.severity === "error")
      .map((d) => (Array.isArray(d.message) ? d.message[0] : String(d.message)));
    // The inline editor shows serialized Epsil. The landing cards use String().
    const value = preview && last.value
      ? serializeEpsil(last.value.json, previewFormat)
      : String(last.value);
    const ok = expectedError
      ? errors.length === 1 && errors[0] === expectedError
      : errors.length === 0 &&
        !/^error\(/i.test(value) &&
        (expected === undefined || normalize(value) === normalize(expected));
    result = { ok, value, errors, expected: expectedError ?? expected };
    if (!ok) break;
  }
  return result;
}

export async function siteSamples() {
  const samples = extractSamples(await fs.readFile(PAGE, "utf8"));
  let pipeline = "";
  for (const { code, label, values } of pipelineStages) {
    pipeline = (pipeline + "\n" + code).trim();
    const expected = values.length === 1 ? values[0] : `[${values.join(", ")}]`;
    samples.push({ title: `Pipeline trace · ${label}`, code: `${pipeline}\n// ➔ ${expected}` });
  }
  for (let i = 0; i <= Math.round(maxLengthUncertainty / uncertaintyStep); i++) {
    const lengthError = Number((i * uncertaintyStep).toFixed(2));
    const { code, formatted } = areaMeasurement(lengthError);
    samples.push({
      title: `Area with length uncertainty ±${lengthError} m`,
      code: `${code}\n// ➔ (25.00 ± ${formatted}) m^2`,
    });
  }
  const docs = path.join(ROOT, "docs/epsil");
  const articles = (await fs.readdir(docs)).filter(
    (file) => file.endsWith(".mdx") || file === "pipelines.md"
  );
  for (const name of articles.sort()) {
    const source = await fs.readFile(path.join(docs, name), "utf8");
    samples.push(...extractArticleSamples(source, name));
  }
  return samples;
}

async function main() {
  const strict = process.env.EPSIL_SNIPPETS !== "warn";
  const api = await import("@cortex-js/compute-engine/epsil");
  const samples = await siteSamples();
  console.log(
    `[verify-landing-snippets] engine ${api.version} — ${samples.length} sample(s)`
  );

  const failures = [];
  for (const sample of samples) {
    for (const { line, message } of suggestions(sample.code))
      console.warn(`  style  ${sample.title} (line ${line} of sample)  ${message}`);
    const expectError = EXPECTED_ERROR.has(sample.title);
    const { ok, value, errors, expected } = runSample(api, sample);

    const label = ok ? (expectError ? "ok (expected error)" : "ok") : "FAIL";
    console.log(`  ${label}  ${sample.title}${sample.rerun ? " (run twice)" : ""}`);
    console.log(`      -> ${value}`);
    if (!ok && expected) console.log(`      expected: ${expected}`);
    if (errors.length) console.log(`      diagnostics: ${errors.join(", ")}`);
    if (!ok) failures.push(sample.title);
  }

  const titles = new Set(samples.map((s) => s.title));
  for (const title of EXPECTED_ERROR.keys()) {
    if (!titles.has(title)) {
      console.log(`  FAIL  "${title}" is listed as expecting an error but is not on the page`);
      failures.push(title);
    }
  }

  if (failures.length === 0) {
    console.log("[verify-landing-snippets] all samples verified");
    return;
  }
  console.error(
    `[verify-landing-snippets] ${strict ? "error" : "warning"}: ` +
      `${failures.length} sample(s) no longer behave as the page claims: ` +
      failures.join(", ")
  );
  if (strict) process.exitCode = 1;
}

// Only verify when run as a command. `extractSamples` is exported so this can
// also be imported (as `lint-epsil-docs.mjs` is) without executing anything.
const invokedDirectly =
  process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url;
if (invokedDirectly) await main();
