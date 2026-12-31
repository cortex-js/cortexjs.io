import { playgroundLink } from "../EpsilPlayground/links";

// A single editor and worker live for the lifetime of the playground page.
// Service replies are independent of the stream of pauses and run results.
export function createSession(
  mod,
  workerUrl,
  parent,
  { source, breakpoints },
  update,
  save,
) {
  const editor = mod.createEpsilEditor({
    parent,
    text: source,
    readOnly: false,
    label: "Epsil source code",
    describedBy: "editor-keys",
    placeholder: "Enter Epsil code…",
    breakpointGutter: {
      icon: mod.iconBreakpoint,
      debugLineIcon: mod.iconDebugPausedLine,
      titles: {
        active: "Remove breakpoint",
        unreachable: "No statement on this line",
        user: "Inactive breakpoint",
        "no-worker": "Debugger unavailable",
        paused: "Paused here",
        frame: "Selected frame",
      },
    },
  });
  editor.setBreakpoints(breakpoints);
  let worker;
  let running = false;
  let paused = null;
  let executable = null;
  let timer;
  let requestId = 0;
  const pending = new Map();

  function disconnect() {
    if (worker) {
      worker.onmessage = worker.onerror = null;
      worker.terminate();
      worker = null;
    }
    for (const resolve of pending.values()) resolve(null);
    pending.clear();
  }

  function finish(data) {
    running = false;
    paused = null;
    editor.setDebugView({});
    editor.setReadOnly(false);
    if (data.diagnostics)
      editor.setDiagnostics(data.diagnostics, editor.getValue(), "");
    update(data);
  }

  function showFrame(index) {
    const current = paused.frames[0].at;
    const frame = paused.frames[index];
    editor.setDebugView({
      paused: current.line,
      pausedRange: current.range,
      frame: index ? frame.at.line : undefined,
      inlineValues: frame.variables
        .filter((v) => v.declared)
        .map((v) => ({
          line: v.declared.line,
          text: v.name + " = " + v.display,
        })),
      hoverValue(name) {
        const v = frame.variables.find((v) => v.name === name);
        return v ? Promise.resolve(v.display) : null;
      },
    });
    mod.reveal(editor, frame.at.range.from);
    update({ ...paused, selected: index });
  }

  function connect() {
    if (worker) return worker;
    worker = new Worker(workerUrl, { type: "module" });
    worker.onerror = () => {
      disconnect();
      finish({
        type: "error",
        error: "The engine failed to load. Try running again.",
      });
    };
    worker.onmessage = ({ data }) => {
      if (data.type === "reply") {
        pending.get(data.id)?.(data.result);
        pending.delete(data.id);
      } else if (data.type === "paused") {
        paused = data;
        showFrame(0);
      } else finish(data);
    };
    return worker;
  }

  function ask(method, source, offset) {
    const id = ++requestId;
    const target = connect();
    return new Promise((resolve) => {
      pending.set(id, resolve);
      target.postMessage({ type: "service", id, method, source, offset });
    });
  }

  editor.setLanguageService({
    complete: (text, at) => ask("complete", text, at),
    signatureHelp: (text, at) => ask("signatureHelp", text, at),
    definition: (text, at) => ask("definition", text, at),
    hover: (text, at) => ask("hover", text, at),
  });

  function markBreakpoints() {
    const lines = editor.getBreakpoints();
    editor.setBreakpointMarks(
      executable
        ? lines
            .filter((line) => !executable.has(line))
            .map((line) => ({ line, state: "unreachable" }))
        : [],
    );
  }

  function check() {
    const text = editor.getValue();
    ask("check", text).then((result) => {
      if (!result || editor.getValue() !== text) return;
      executable = result.lines ? new Set(result.lines) : null;
      markBreakpoints();
      if (!running) editor.setDiagnostics(result.diagnostics, text, "");
    });
  }

  // Coalesce typing and breakpoint moves. Flush before navigation, including
  // full page reloads where React may never unmount the editor.
  let saveTimer;
  function flushDraft() {
    if (!saveTimer) return;
    clearTimeout(saveTimer);
    saveTimer = undefined;
    save(editor.getValue(), editor.getBreakpoints());
  }
  function scheduleSave() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(flushDraft, 250);
  }
  window.addEventListener("pagehide", flushDraft);
  editor.onInput(() => {
    scheduleSave();
    executable = null;
    update({ type: "idle" });
    clearTimeout(timer);
    timer = setTimeout(check, 300);
  });
  editor.onBreakpointsChange((lines) => {
    scheduleSave();
    queueMicrotask(markBreakpoints);
    if (running) worker.postMessage({ type: "breakpoints", lines });
  });
  check();

  function run(debug) {
    if (running) return;
    clearTimeout(timer);
    const target = connect();
    running = true;
    editor.setReadOnly(true);
    update({ type: "running", debug });
    target.postMessage({
      type: "run",
      debug,
      source: editor.getValue(),
      breakpoints: editor
        .getBreakpoints()
        .filter((line) => !executable || executable.has(line)),
    });
  }

  editor.dom.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
      event.preventDefault();
      run(false);
    } else if (event.key === "Escape" && !event.defaultPrevented) {
      document.getElementById("playground-controls")?.focus();
    }
  });

  return {
    icons: mod,
    shareUrl() {
      const path = playgroundLink(editor.getValue(), editor.getBreakpoints());
      return new URL(path, window.location.origin).href;
    },
    run,
    showFrame,
    pause() {
      worker.postMessage({ type: "pause" });
    },
    resume(mode) {
      if (!paused) return;
      paused = null;
      editor.setDebugView({});
      update({ type: "running", debug: true });
      worker.postMessage({ type: "resume", mode });
    },
    stop() {
      disconnect();
      finish({ type: "stopped" });
    },
    reset(text) {
      clearTimeout(timer);
      editor.setValue(text);
      editor.setBreakpoints([]);
      clearTimeout(saveTimer);
      saveTimer = undefined;
      executable = null;
      finish({ type: "idle", diagnostics: [] });
      check();
    },
    destroy() {
      window.removeEventListener("pagehide", flushDraft);
      flushDraft();
      clearTimeout(timer);
      disconnect();
      editor.destroy();
    },
  };
}
