import { EditorView } from "@codemirror/view";

export { createEpsilEditor } from "@tycho/graph-paper/epsil-editor/epsil-editor.ts";
export { iconBreakpoint } from "@tycho/ui/icons/icons/breakpoint.ts";
export { iconDebugPausedLine } from "@tycho/ui/icons/icons/debug-paused-line.ts";

// A paused line may be outside CodeMirror's rendered viewport.
export function reveal(editor, offset) {
  const view = EditorView.findFromDOM(editor.contentElement);
  view?.dispatch({ effects: EditorView.scrollIntoView(offset) });
}

// Keep toolbar icons in the same lazy bundle as the gutter icons.
export { iconPlay } from "@tycho/ui/icons/icons/play.ts";
export { iconBug } from "@tycho/ui/icons/icons/bug.ts";
export { iconDebugContinue } from "@tycho/ui/icons/icons/debug-continue.ts";
export { iconStepOver } from "@tycho/ui/icons/icons/step-over.ts";
export { iconStepInto } from "@tycho/ui/icons/icons/step-into.ts";
export { iconStepOut } from "@tycho/ui/icons/icons/step-out.ts";
export { iconRestart } from "@tycho/ui/icons/icons/restart.ts";
export { iconStop } from "@tycho/ui/icons/icons/stop.ts";
export { iconPause } from "@tycho/ui/icons/icons/pause.ts";
export { iconLink } from "@tycho/ui/icons/icons/link.ts";
export { iconCheck } from "@tycho/ui/icons/icons/check.ts";
