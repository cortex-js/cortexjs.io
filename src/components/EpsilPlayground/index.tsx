import React, { useCallback, useEffect, useRef, useState } from "react";
import useIsBrowser from "@docusaurus/useIsBrowser";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import ConsoleMarkup from "@site/src/components/ConsoleMarkup";
import EpsilCode from "@site/src/components/EpsilCode";
import { previewFormat } from "@site/src/shared/epsilPreview.mjs";
import { loadEpsil } from "@site/src/shared/loadEpsil";
import type { ComputeEngine } from "@cortex-js/compute-engine/epsil";
import { playgroundLink } from "./links";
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
  source = "",
  preview,
  autorun = true,
}: {
  source?: string;
  preview?: string;
  autorun?: boolean;
}): React.ReactNode {
  const isBrowser = useIsBrowser();
  const { siteConfig } = useDocusaurusContext();
  const [code, setCode] = useState(source.replace(/\n$/, ""));
  const [output, setOutput] = useState<Result | null>(null);
  const showingPreview = !output && preview && code === source;
  const result: Result | null = showingPreview
    ? { epsil: preview, diagnostics: [] }
    : output;
  const [status, setStatus] = useState<"idle" | "loading" | "ready">("idle");
  const engineRef = useRef<ComputeEngine | null>(null);
  const revision = useRef(0);

  const run = useCallback(async () => {
    const requested = revision.current;
    setStatus((s) => (s === "ready" ? s : "loading"));
    try {
      const { ComputeEngine, executeEpsil, serializeEpsil } = await loadEpsil();
      // The reader may have edited the example during a slow download.
      if (requested !== revision.current) return;
      if (!engineRef.current) engineRef.current = new ComputeEngine();
      const ce = engineRef.current;
      setStatus("ready");

      const { value, diagnostics } = executeEpsil(ce, code, {
        // Wire `$…$` LaTeX islands to the engine's own LaTeX parser.
        parseLatex: (latex: string) => ce.parse(latex).json,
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
  }, [code, preview]);

  // Verified examples render their initial answer in the HTML. Load the
  // shared module on focus so it can download while the reader edits.
  useEffect(() => {
    if (isBrowser && autorun && !preview) run();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isBrowser]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault();
      run();
    }
  };

  return (
    <div className={styles.playground}>
      <div className={styles.editor}>
        <textarea
          className={styles.textarea}
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          value={code}
          rows={Math.max(2, code.split("\n").length)}
          onFocus={preview ? () => void loadEpsil().catch(() => {}) : undefined}
          onChange={(e) => {
            setCode(e.target.value);
            if (preview) {
              revision.current++;
              setStatus("idle");
              setOutput(null);
            }
          }}
          onKeyDown={onKeyDown}
          aria-label="Epsil source code"
        />
        <div className={styles.toolbar}>
          <button
            className={styles.run}
            onClick={run}
            disabled={status === "loading"}
          >
            {status === "loading" ? "Loading…" : "Run ⏎"}
          </button>
          <span className={styles.hint}>{"⌘/Ctrl + Enter"}</span>
          {siteConfig.url === "https://epsil.dev" && (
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

      {result && (
        <div className={styles.output}>
          {result.error && (
            <div className={styles.fatal}>{result.error}</div>
          )}

          {result.diagnostics?.map((d, i) => (
            <div
              key={i}
              className={d.severity === "error" ? styles.error : styles.warning}
            >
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

          {!result.error && result.json !== undefined && (
            <div className={styles.result}>
              <span className={styles.label}>MathJSON</span>
              <ConsoleMarkup value={result.json} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
