import React, { useCallback, useEffect, useRef, useState } from "react";
import useIsBrowser from "@docusaurus/useIsBrowser";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import ConsoleMarkup from "@site/src/components/ConsoleMarkup";
import EpsilCode from "@site/src/components/EpsilCode";
import { previewFormat } from "@site/src/shared/epsilPreview.mjs";
import { loadEpsil } from "@site/src/shared/loadEpsil";
import type { ComputeEngine } from "@cortex-js/compute-engine/epsil";
import { playgroundLink } from "./links";
import ClipboardActions from "./ClipboardActions";
import styles from "./styles.module.css";

// Turn a `DiagnosticMessage` (`code` or `[code, ...args]`) into a readable
// one-liner. We don't try to reproduce the engine's full message catalog —
// just surface the code and its arguments so the problem is legible.
function formatDiagnostic(message: unknown): string {
  if (Array.isArray(message)) {
    const [code, ...args] = message;
    const label = String(code).replace(/-/g, " ");
    if (args.length === 0) return label;
    return `${label}: ${args.map((a) => JSON.stringify(a)).join(", ")}`;
  }
  return String(message).replace(/-/g, " ");
}

interface Diagnostic {
  severity: "warning" | "error";
  message: unknown;
  range: [number, number, number?];
}

interface Result {
  json?: unknown;
  epsil?: string;
  diagnostics: Diagnostic[];
  error?: string;
}

export default function EpsilPlayground({
  editorId,
  source = "",
  preview,
  hint,
  solution,
  autorun = true,
}: {
  editorId?: string;
  source?: string;
  preview?: string;
  hint?: string;
  solution?: string;
  autorun?: boolean;
}): React.ReactNode {
  const isBrowser = useIsBrowser();
  const { siteConfig } = useDocusaurusContext();
  const original = source.replace(/\n$/, "");
  const exercise = solution !== undefined;
  const [code, setCode] = useState(original);
  const [output, setOutput] = useState<Result | null>(null);
  const showingPreview = !exercise && !output && preview && code === original;
  const result: Result | null = showingPreview ? { epsil: preview, diagnostics: [] } : output;
  const [status, setStatus] = useState<"idle" | "loading" | "ready">("idle");
  const engineRef = useRef<ComputeEngine | null>(null);
  const help = useRef<HTMLDivElement>(null);
  const revision = useRef(0);

  const run = useCallback(
    async (program: string) => {
      const requested = ++revision.current;
      setStatus((s) => (s === "ready" ? s : "loading"));
      try {
        const { ComputeEngine, executeEpsil, serializeEpsil } = await loadEpsil();
        // The reader may have edited the example during a slow download.
        if (requested !== revision.current) return;
        if (exercise || !engineRef.current) engineRef.current = new ComputeEngine();
        const ce = engineRef.current;
        setStatus("ready");

        const { value, diagnostics } = executeEpsil(ce, program, {
          // Wire `$…$` LaTeX islands to the engine's own LaTeX parser.
          parseLatex: (latex: string) => ce.parse(latex).json,
          ...(exercise ? { timeLimitMs: 3000 } : {}),
        });

        const json = value?.json;
        let epsil: string | undefined;
        try {
          // Serialize the result back to Epsil source for a readable rendering.
          if (json !== undefined)
            epsil = serializeEpsil(json, preview ? previewFormat : undefined);
        } catch {
          epsil = undefined;
        }

        setOutput({ json, epsil, diagnostics: diagnostics ?? [] });
      } catch (err) {
        if (requested !== revision.current) return;
        setStatus("ready");
        setOutput({
          diagnostics: [],
          error: err instanceof Error ? err.message : String(err),
        });
      }
    },
    [exercise, preview],
  );

  function edit(text: string) {
    revision.current++;
    setCode(text);
    setStatus("idle");
    setOutput(null);
  }

  function reset() {
    engineRef.current = null;
    help.current?.querySelectorAll("details").forEach((detail) => {
      detail.open = false;
    });
    edit(original);
    if (autorun && !preview) run(original);
  }

  // Verified examples render their initial answer in the HTML. Load the
  // shared module on focus so it can download while the reader edits.
  useEffect(() => {
    if (isBrowser && autorun && !preview) run(original);
    return () => {
      revision.current++;
    };
  }, [isBrowser, autorun, preview, original, run]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault();
      run(code);
    }
  };

  const correct =
    output?.epsil === preview && !output?.diagnostics.some((d) => d.severity === "error");
  const onEpsilSite = siteConfig.url === "https://epsil.dev";

  return (
    <div className={styles.playground}>
      <div className={styles.editor}>
        <textarea
          id={editorId}
          className={styles.textarea}
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          value={code}
          rows={Math.max(2, code.split("\n").length)}
          onFocus={preview ? () => void loadEpsil().catch(() => {}) : undefined}
          onChange={(e) => edit(e.target.value)}
          onKeyDown={onKeyDown}
          aria-label="Epsil source code"
        />
        <div className={styles.toolbar}>
          <button
            className={styles.run}
            type="button"
            onClick={() => run(code)}
            disabled={status === "loading"}
          >
            {status === "loading" ? "Loading…" : exercise ? "Check" : "Run ⏎"}
          </button>
          <span className={styles.hint}>{"⌘/Ctrl + Enter"}</span>
          <button
            type="button"
            className={styles.action}
            onClick={reset}
            title="Restore the original code and clear the session"
          >
            Reset
          </button>
          <ClipboardActions key={code} code={code} share={onEpsilSite} />
          {onEpsilSite && (
            <a
              className={styles.open}
              href={playgroundLink(code)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open in playground ↗
            </a>
          )}
        </div>
      </div>

      {exercise && (
        <div role="status" className={styles.feedback}>
          {output &&
            (correct ? (
              <strong className={styles.success}>Correct! Your result matches.</strong>
            ) : output.error || output.diagnostics.some((d) => d.severity === "error") ? (
              "Check the error below and try again."
            ) : (
              "Try again. Compare your result with the question or open the hint."
            ))}
        </div>
      )}
      {result && (
        <div className={styles.output}>
          {result.error && <div className={styles.fatal}>{result.error}</div>}

          {result.diagnostics?.map((d, i) => (
            <div key={i} className={d.severity === "error" ? styles.error : styles.warning}>
              <span className={styles.badge}>{d.severity}</span>
              {formatDiagnostic(d.message)}
            </div>
          ))}

          {!result.error && result.epsil !== undefined && (
            <div className={styles.result}>
              <span className={styles.label}>
                {showingPreview ? "Expected result" : "Epsil"}
              </span>
              <EpsilCode className={styles.epsil} code={result.epsil} />
            </div>
          )}

          {!exercise && !result.error && result.json !== undefined && (
            <div className={styles.result}>
              <span className={styles.label}>MathJSON</span>
              <ConsoleMarkup value={result.json} />
            </div>
          )}
        </div>
      )}
      {exercise && (
        <div ref={help} className={styles.help}>
          <details>
            <summary>Hint</summary>
            <p>{hint}</p>
          </details>
          <details>
            <summary>One solution</summary>
            <EpsilCode className={styles.epsil} code={solution} />
            <button type="button" className={styles.action} onClick={() => edit(solution)}>
              Load solution
            </button>
          </details>
        </div>
      )}
    </div>
  );
}
