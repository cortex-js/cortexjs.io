import React, { useEffect, useRef, useState } from "react";
import worker from "@generated/epsil-workbench/default/worker.bundle";
import ConsoleMarkup from "@site/src/components/ConsoleMarkup";
import EpsilCode from "@site/src/components/EpsilCode";
import { createSession } from "./session";
import styles from "./styles.module.css";

const sample = `// Sum of squares
square(x) = x^2

let total = 0
for n in 1..5 {
  total += square(n)
}
total`;

function Inspector({ state, session }) {
  const frame = state.frames[state.selected];
  return (
    <>
      <h2>Variables</h2>
      {frame.variables.length === 0 && <p>No variables in scope yet.</p>}
      <dl>
        {frame.variables.map(({ name, display }) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>{display}</dd>
          </div>
        ))}
      </dl>
      <h2>Call stack</h2>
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
  return (
    <>
      {state.error && <p role="alert">{state.error}</p>}
      {state.diagnostics?.map((d, i) => (
        <p key={i}>
          <strong>{d.severity}</strong> {d.message}
        </p>
      ))}
      {state.type === "done" && !errors && state.result !== undefined && (
        <>
          <h2>Result</h2>
          <EpsilCode code={state.result} className={styles.result} />
          <details>
            <summary>MathJSON</summary>
            <ConsoleMarkup value={state.json} />
          </details>
        </>
      )}
      {state.output?.length > 0 && (
        <>
          <h2>Console</h2>
          <pre>{state.output.join("\n")}</pre>
        </>
      )}
    </>
  );
}

export default function EpsilWorkbench() {
  const parent = useRef(null);
  const session = useRef(null);
  const [state, setState] = useState({ type: "loading" });
  useEffect(() => {
    let disposed = false;
    // A linked example is editable data. Only Run or Debug executes it.
    const source =
      new URLSearchParams(location.hash.slice(1)).get("code") ?? sample;
    import("@generated/epsil-workbench/default/editor.js")
      .then((mod) => {
        if (disposed) return;
        session.current = createSession(
          mod,
          worker,
          parent.current,
          source,
          setState,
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

  const paused = state.type === "paused";
  const running = state.type === "running";
  const status = {
    loading: "Loading editor…",
    idle: "Ready",
    running: "Running…",
    stopped: "Stopped",
    done: state.diagnostics?.some((d) => d.severity === "error")
      ? "Failed"
      : "Finished",
    error: "Error",
    paused: "Paused on line " + state.frames?.[0].at.line,
  };
  return (
    <main className={styles.main}>
      <h1>Playground</h1>
      <div className={styles.workbench}>
        <div className={styles.toolbar} id="playground-controls" tabIndex={-1}>
          {!running && !paused && (
            <>
              <button
                className={styles.primary}
                disabled={!session.current}
                onClick={() => session.current.run(false)}
              >
                Run
              </button>
              <button
                disabled={!session.current}
                onClick={() => session.current.run(true)}
              >
                Debug
              </button>
            </>
          )}
          {paused && (
            <>
              <button
                className={styles.primary}
                onClick={() => session.current.resume("continue")}
              >
                Continue
              </button>
              <button onClick={() => session.current.resume("over")}>
                Step over
              </button>
              <button onClick={() => session.current.resume("into")}>
                Step into
              </button>
              <button onClick={() => session.current.resume("out")}>
                Step out
              </button>
            </>
          )}
          {running && state.debug && (
            <button onClick={() => session.current.pause()}>Pause</button>
          )}
          {(running || paused) && (
            <button onClick={() => session.current.stop()}>Stop</button>
          )}
          <span role="status">{status[state.type]}</span>
        </div>
        <div className={styles.panes}>
          <div className={styles.editor} ref={parent} />
          <aside className={styles.inspector}>
            {paused && <Inspector state={state} session={session.current} />}
            {["idle", "stopped", "loading"].includes(state.type) && (
              <>
                <h2>Run and debug</h2>
                <p>
                  Choose <b>Run</b> to see the result here.
                </p>
                <p>
                  Click a line number to set a breakpoint, then choose{" "}
                  <b>Debug</b>. Without a breakpoint, execution pauses at the
                  first statement.
                </p>
              </>
            )}
            <Output state={state} />
          </aside>
        </div>
      </div>
      <p id="editor-keys" className={styles.keys}>
        <kbd>⌘ / Ctrl + Enter</kbd> Run <kbd>F9</kbd> Toggle breakpoint{" "}
        <kbd>Esc</kbd> Leave editor
      </p>
    </main>
  );
}
