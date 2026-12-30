// Advisory only. Parse examples without running them, including examples
// with infinite ranges, effects or deliberately missing declarations.
import { readFile, readdir } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { parseEpsil } from "@cortex-js/compute-engine/epsil";
import { fromMarkdown } from "mdast-util-from-markdown";
import { visit } from "unist-util-visit";

const transforms = new Set(["map", "filter", "take", "drop", "sort", "reverse"]);
const consumers = new Set([
  ...transforms, "sum", "product", "mean", "length", "listfrom", "fold", "reduce",
]);

// Match one update, optionally guarded by an if. Leave loops with several
// statements, indexed writes or explicit loop control alone.
function accumulator(node) {
  const [op, target, value] = node?.fn ?? [];
  if (op === "Block" && node.fn.length === 2) return accumulator(target);
  if (op === "If" && node.fn.length === 3) {
    // A guard that reads the accumulator can depend on earlier iterations.
    const name = accumulator(value);
    if (name && !reads(target, name)) return name;
    return;
  }
  if (!target?.sym) return;
  if (op === "AddTo") return target.sym;
  if (op !== "Assign") return;
  const [update, first] = value?.fn ?? [];
  if (first?.sym === target.sym && ["Add", "Multiply", "append", "join"].includes(update))
    return target.sym;
  if (update === "List" && first?.fn?.[0] === "Spread" && first.fn[1]?.sym === target.sym)
    return target.sym;
}

function reads(node, name) {
  return node?.sym === name || node?.fn?.some((arg) => reads(arg, name));
}

export function suggestions(code) {
  // Some fragments deliberately abort parsing with #error. Never evaluate
  // host pragmas, and leave invalid programs to the documentation tests.
  let program, diagnostics;
  try {
    [program, diagnostics] = parseEpsil(code, undefined, {
      allowHostPragmas: false,
      pragmasAsWritten: true,
    });
  } catch {
    return [];
  }
  if (diagnostics.some((d) => d.severity === "error")) return [];
  const results = [];
  function walk(node) {
    const [head, ...args] = node?.fn ?? [];
    if (!head) return;
    const suggest = (message) => {
      const line = code.slice(0, node.sourceOffsets?.[0] ?? 0).split("\n").length;
      results.push({ line, message });
    };

    if (head === "Loop" && args[1]?.fn?.[0] === "Element") {
      const name = accumulator(args[0]);
      if (name) suggest(`Consider a comprehension or reduction for ${name}.`);
    }

    // Report only the outermost pair in a chain like sum(map(f, filter(...))).
    if (typeof head === "string" && consumers.has(head.toLowerCase())) {
      const nested = args.find((arg) => {
        const name = arg?.fn?.[0];
        return typeof name === "string" && transforms.has(name.toLowerCase());
      });
      if (nested) {
        suggest(`Consider piping ${nested.fn[0]} into ${head}.`);
        return;
      }
    }
    for (const arg of args) walk(arg);
  }
  walk(program);
  return results;
}

export function lintMarkdown(text) {
  const results = [];
  visit(fromMarkdown(text), "code", (block) => {
    if (!["epsil", "epsil-live", "epsil-exercise"].includes(block.lang)) return;
    const before = text.slice(0, block.position.start.offset).trimEnd();
    if (before.endsWith("<!-- epsil-test: expect-diagnostics -->")) return;
    for (const { line, message } of suggestions(block.value))
      results.push({ line: block.position.start.line + line, message });
  });
  return results;
}

async function main(files) {
  let count = 0;
  function report(location, results) {
    for (const { line, message } of results) {
      console.warn(`${location}:${line}  ${message}`);
      count++;
    }
  }
  if (!files.length) {
    // Check hand-written details at their source, not twice after a sync.
    for (const dir of ["docs/epsil", "reference-details"])
      for (const file of (await readdir(dir)).sort())
        if (/\.mdx?$/.test(file)) files.push(`${dir}/${file}`);
  }
  for (const file of files) report(file, lintMarkdown(await readFile(file, "utf8")));
  console.log(`[lint-epsil-examples] ${count} suggestion(s). Keep intentional teaching examples.`);
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url)
  await main(process.argv.slice(2));
