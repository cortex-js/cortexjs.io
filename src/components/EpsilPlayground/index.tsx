import React, { useCallback, useEffect, useRef, useState } from "react";
import useIsBrowser from "@docusaurus/useIsBrowser";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import ConsoleMarkup from "@site/src/components/ConsoleMarkup";
import EpsilCode from "@site/src/components/EpsilCode";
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
  autorun = true,
}: {
  source?: string;
  autorun?: boolean;
}): React.ReactNode {
  const isBrowser = useIsBrowser();
  const { siteConfig } = useDocusaurusContext();
  const [code, setCode] = useState(source.replace(/\n$/, ""));
  const [result, setResult] = useState<Result | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "ready">("idle");
  const engineRef = useRef<ComputeEngine | null>(null);

  const run = useCallback(async () => {
    setStatus((s) => (s === "ready" ? s : "loading"));
    try {
      const { ComputeEngine, executeEpsil, serializeEpsil } = await loadEpsil();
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
        if (json !== undefined) epsil = serializeEpsil(json);
      } catch {
        epsil = undefined;
      }

      setResult({ json, epsil, diagnostics: diagnostics ?? [] });
    } catch (err) {
      setStatus("ready");
      setResult({
        diagnostics: [],
        error: err instanceof Error ? err.message : String(err),
      });
    }
  }, [code]);

  // Auto-run once the component is live in the browser.
  useEffect(() => {
    if (isBrowser && autorun) run();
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
          onChange={(e) => setCode(e.target.value)}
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
              <span className={styles.label}>Epsil</span>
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
