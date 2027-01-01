import React, { useEffect, useRef, useState } from "react";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import { useHistory } from "@docusaurus/router";
import worker from "@generated/epsil-workbench/default/worker.bundle";
import ConsoleMarkup from "@site/src/components/ConsoleMarkup";
import EpsilCode from "@site/src/components/EpsilCode";
import { clearDraft, initialDraft, saveDraft } from "./draft";
import { createSession } from "./session";
import styles from "./styles.module.css";

const sample = `// Sum of squares  →  1..5 |> _^2 |> sum
square(x) = x^2
// Break on line 6 to watch total grow.
let total = 0
for n in 1..5 {
  total += square(n)
}
total`;

// Tycho's icon factories return a fresh SVG node for each use.
function Action({ icon, children, ...props }) {
  return (
    <button type="button" {...props}>
      {icon && (
        <span
          aria-hidden="true"
          ref={(node) => {
            if (node) node.replaceChildren(icon());
          }}
        />
      )}
      {children}
    </button>
  );
}

function Share({ session }) {
  const [copied, setCopied] = useState(false);
  const [manual, setManual] = useState("");
  const timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    const url = session.shareUrl();
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(url);
      setManual("");
      setCopied(true);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
      setManual(url);
    }
  }

  return (
    <>
      <Action
        className={styles.share}
        onClick={copy}
        disabled={!session}
        title="Copy a link with the current code and breakpoints"
        icon={copied ? session.icons.iconCheck : session?.icons.iconLink}
      >
        <span aria-live="polite">{copied ? "Copied" : "Copy link"}</span>
      </Action>
      {manual && (
        <label className={styles.manual}>
          Copy this link
          <input
            autoFocus
            readOnly
            value={manual}
            onFocus={(e) => e.target.select()}
            onBlur={() => setManual("")}
          />
        </label>
      )}
    </>
  );
}

function Inspector({ state, session }) {
  const frame = state.frames[state.selected];
  return (
    <>
      <h3>Variables</h3>
      {frame.variables.length === 0 && <p>No variables in scope yet.</p>}
      <dl>
        {frame.variables.map(({ name, display }) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>{display}</dd>
          </div>
        ))}
      </dl>
      <h3>Call stack</h3>
      <div className={styles.stack}>
        {state.frames.map(({ name, at }, i) => (
          <button
            key={i}
            aria-pressed={i === state.selected}
            onClick={() => session.showFrame(i)}
          >
            {name || "Program"} <span>Line {at.line}</span>
          </button>
        ))}
      </div>
    </>
  );
}

function Output({ state }) {
  const errors = state.diagnostics?.some((d) => d.severity === "error");
  const hasResult = state.type === "done" && !errors && state.result !== undefined;
  return (
    <>
      {state.error && (
        <p className={styles.diagnostic} data-severity="error" role="alert">
          {state.error}
        </p>
      )}
      {state.diagnostics?.map((d, i) => (
        <p key={i} className={styles.diagnostic} data-severity={d.severity}>
          <strong>{d.severity}</strong> {d.message}
        </p>
      ))}
      {hasResult && (
        <>
          {typeof state.json === "number" && state.result.length <= 12 ? (
            <p className={styles.numberResult}>{state.result}</p>
          ) : (
            <EpsilCode code={state.result} className={styles.result} />
          )}
          <details>
            <summary>MathJSON</summary>
            <ConsoleMarkup value={state.json} />
          </details>
        </>
      )}
      {state.output?.length > 0 && (
        <>
          <h3>Console</h3>
          <pre>{state.output.join("\n")}</pre>
        </>
      )}
      {state.type === "done" && !hasResult && !errors && !state.output?.length && (
        <p className={styles.hint}>The program returned no value.</p>
      )}
    </>
  );
}

export default function EpsilWorkbench() {
  const { siteConfig } = useDocusaurusContext();
  const history = useHistory();
  const [saveStatus, setSaveStatus] = useState("");
  const parent = useRef(null);
  const session = useRef(null);
  const [state, setState] = useState({ type: "loading" });
  useEffect(() => {
    let disposed = false;
    // A linked example is editable data. Only Run or Debug executes it.
    const draft = initialDraft(sample);
    import("@generated/epsil-workbench/default/editor.js")
      .then((mod) => {
        if (disposed) return;
        session.current = createSession(
          mod,
          worker,
          parent.current,
          draft,
          setState,
          (source, lines) => {
            const saved = saveDraft(source, lines);
            if (!disposed)
              setSaveStatus(
                saved ? "Saved locally" : "Local saving unavailable",
              );
          },
        );
        setState({ type: "idle" });
      })
      .catch(() => {
        if (!disposed)
          setState({
            type: "error",
            error: "Could not load the editor. Reload to retry.",
          });
      });
    return () => {
      disposed = true;
      session.current?.destroy();
      session.current = null;
    };
  }, []);

  function reset() {
    if (
      !window.confirm(
        "Restore the sum of squares example and clear your saved code and breakpoints?",
      )
    )
      return;
    session.current.reset(sample);
    setSaveStatus(clearDraft() ? "" : "Local saving unavailable");
    if (location.hash) history.replace({ ...history.location, hash: "" });
  }

  const icons = session.current?.icons;
  const paused = state.type === "paused";
  const running = state.type === "running";
  const phase = state.type === "done" && state.diagnostics?.some((d) => d.severity === "error")
    ? "failed"
    : state.type;
  const status = {
    loading: "Loading editor…",
    idle: "Ready",
    running: "Running…",
    stopped: "Stopped",
    done: "Finished",
    failed: "Failed",
    error: "Error",
    paused: "Paused on line " + state.frames?.[0].at.line,
  };
  return (
    <main className={styles.main}>
      <div
        className={styles.toolbar}
        data-paused={paused}
        id="playground-controls"
        tabIndex={-1}
      >
        <h1 className={styles.heading}>Playground</h1>
        {!running && !paused && (
          <>
            <Action
              icon={icons?.iconPlay}
              className={styles.primary}
              disabled={!session.current}
              onClick={() => session.current.run(false)}
            >
              Run
            </Action>
            <Action
              icon={icons?.iconBug}
              title="Debug from the first breakpoint or the first statement"
              disabled={!session.current}
              onClick={() => session.current.run(true)}
            >
              Debug
            </Action>
            <Action
              icon={icons?.iconRestart}
              className={styles.quiet}
              disabled={!session.current}
              title="Restore the sum of squares example"
              onClick={reset}
            >
              Reset
            </Action>
          </>
        )}
        {paused && (
          <>
            <Action
              icon={icons.iconDebugContinue}
              className={styles.primary}
              onClick={() => session.current.resume("continue")}
            >
              Continue
            </Action>
            <Action
              icon={icons.iconStepOver}
              onClick={() => session.current.resume("over")}
            >
              Step over
            </Action>
            <Action
              icon={icons.iconStepInto}
              onClick={() => session.current.resume("into")}
            >
              Step into
            </Action>
            <Action
              icon={icons.iconStepOut}
              onClick={() => session.current.resume("out")}
            >
              Step out
            </Action>
          </>
        )}
        {running && state.debug && (
          <Action
            icon={icons.iconPause}
            onClick={() => session.current.pause()}
          >
            Pause
          </Action>
        )}
        {(running || paused) && (
          <Action
            icon={icons.iconStop}
            onClick={() => session.current.stop()}
          >
            Stop
          </Action>
        )}
        <Share session={session.current} />
      </div>
      <div className={styles.panes}>
        <section className={styles.source} aria-labelledby="source-heading">
          <div className={styles.paneHeader}>
            <h2 id="source-heading">Epsil source</h2>
          </div>
          <div className={styles.editor} ref={parent} />
        </section>
        <aside className={styles.inspector} aria-labelledby="output-heading">
          <div className={styles.paneHeader}>
            <h2 id="output-heading">Output</h2>
            <span className={styles.status} role="status" data-phase={phase}>
              {status[phase]}
            </span>
          </div>
          <div className={styles.readout}>
            {paused && <Inspector state={state} session={session.current} />}
            {["idle", "stopped", "loading"].includes(state.type) && (
              <p className={styles.hint}>
                {state.type === "idle"
                  ? "Run to see the result. To set a breakpoint, select a line number before choosing Debug."
                  : "Run the program to see its value."}
              </p>
            )}
            <Output state={state} />
          </div>
        </aside>
      </div>
      <div className={styles.footer}>
        <span id="editor-keys" className={styles.keys}>
          <span><kbd>⌘ / Ctrl + Enter</kbd> Run</span>
          <span><kbd>F9</kbd> Toggle breakpoint</span>
          <span><kbd>Esc</kbd> Leave editor</span>
        </span>
        <span className={styles.saveStatus} aria-live="polite">
          {saveStatus}
        </span>
        <span>Compute Engine {siteConfig.customFields.computeEngineVersion}</span>
      </div>
    </main>
  );
}
