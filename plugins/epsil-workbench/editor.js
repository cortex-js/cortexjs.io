import { EditorView } from "@codemirror/view";

export { createEpsilEditor } from "@tycho/graph-paper/epsil-editor/epsil-editor.ts";
export { iconBreakpoint } from "@tycho/ui/icons/icons/breakpoint.ts";
export { iconDebugPausedLine } from "@tycho/ui/icons/icons/debug-paused-line.ts";

// A paused line may be outside CodeMirror's rendered viewport.
export function reveal(editor, offset) {
  const view = EditorView.findFromDOM(editor.contentElement);
  view?.dispatch({ effects: EditorView.scrollIntoView(offset) });
}
