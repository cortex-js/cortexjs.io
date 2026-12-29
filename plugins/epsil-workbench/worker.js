// Each run gets a fresh engine. The host can terminate this worker even
// when a synchronous computation is too busy to handle a stop message.
import {
  ComputeEngine,
  executeEpsil,
  executeEpsilAsync,
  serializeEpsil,
  epsilDiagnosticMessage,
  epsilCompletions,
  epsilSignatureHelp,
  epsilHover,
  epsilDefinition,
  checkEpsil,
  epsilDebugStatements,
  parseEpsil,
} from "@cortex-js/compute-engine/epsil";
import { DebugRuntime } from "@tycho/graph-paper/epsil-debug/debug-runtime.ts";
import { debugHookLines } from "@tycho/graph-paper/epsil-debug/debug-hook-lines.ts";

let runtime;
const analysis = new ComputeEngine();

function messages(diagnostics) {
  return diagnostics.map((d) => ({
    severity: d.severity,
    range: d.range,
    message: epsilDiagnosticMessage(d),
  }));
}

function complete(source, offset) {
  const list = epsilCompletions(analysis, source, offset);
  if (!list) return null;
  return {
    from: list.range[0],
    to: list.replaceEnd,
    items: list.items
      .filter((item) => item.fit !== "never")
      .map((item) => ({
        label: item.label,
        type:
          { fixit: "fix", "latex-command": "keyword" }[item.kind] ??
          item.kind.replace(/^library-/, ""),
        detail: item.detail ?? item.kind,
        typed: !!item.detail,
        mismatch: item.fit === "maybe",
        insert: item.insertText,
        snippet: item.snippet,
        info: item.description,
        examples: item.examples,
        matchRanges: item.matchRanges,
        edits: item.edits,
      })),
  };
}

const services = {
  complete,
  signatureHelp: (text, offset) => epsilSignatureHelp(analysis, text, offset),
  hover: (text, offset) => epsilHover(analysis, text, offset),
  definition: (text, offset) => epsilDefinition(analysis, text, offset)?.name,
  check(text) {
    const diagnostics = messages(checkEpsil(analysis, text).diagnostics);
    const lines = diagnostics.some((d) => d.severity === "error")
      ? null
      : debugHookLines(
          parseEpsil(text)[0],
          text,
          epsilDebugStatements(analysis, text),
        );
    return { diagnostics, lines };
  },
};

async function run({ source, debug, breakpoints }) {
  const ce = new ComputeEngine();
  ce.pushScope();
  const output = [];
  const log = (line) => {
    if (output.length < 200) output.push(line.slice(0, 2000));
    else if (output.length === 200) output.push("…");
  };
  if (debug) {
    runtime = new DebugRuntime({
      source,
      breakpoints,
      pauseAtEntry: !breakpoints.length,
      paused: ({ frames, reason }) =>
        postMessage({ type: "paused", frames, reason, output }),
      resumed() {},
    });
  }
  const { value, diagnostics } = await ce.withTimeLimit(10000, () =>
    ce.withEffects({ console: { log, readLine: () => undefined } }, () =>
      debug
        ? executeEpsilAsync(ce, source, { debug: runtime.hooks(ce) })
        : executeEpsil(ce, source),
    ),
  );
  const json = value?.json;
  let result;
  if (json !== undefined) {
    try {
      result = serializeEpsil(json);
    } catch {
      result = JSON.stringify(json);
    }
  }
  postMessage({
    type: "done",
    result,
    json,
    output,
    diagnostics: messages(diagnostics),
  });
}

self.onmessage = async ({ data }) => {
  try {
    switch (data.type) {
      case "run":
        try {
          await run(data);
        } finally {
          runtime = null;
        }
        break;
      case "resume":
        runtime.resume(data.mode);
        break;
      case "pause":
        runtime?.pause();
        break;
      case "breakpoints":
        runtime?.setBreakpoints(data.lines);
        break;
      case "service": {
        const result = analysis.withTimeLimit(1500, () =>
          services[data.method](data.source, data.offset),
        );
        postMessage({ type: "reply", id: data.id, result: result ?? null });
        break;
      }
    }
  } catch (error) {
    if (data.type === "service")
      postMessage({ type: "reply", id: data.id, result: null });
    else postMessage({ type: "error", error: String(error) });
  }
};
