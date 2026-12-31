import { playgroundHash, readPlaygroundLink } from "../EpsilPlayground/links";

const key = "epsil.playground.draft.v1";

// Reuse the link format, including its validation of breakpoint line numbers.
// Opening an example never replaces the draft until the visitor edits it.
export function initialDraft(sample) {
  const linked = readPlaygroundLink(location.hash);
  if (linked) return linked;
  try {
    const saved = readPlaygroundLink(localStorage.getItem(key) ?? "");
    if (saved) return saved;
  } catch {
    // Storage can be disabled even when the editor is fully functional.
  }
  return { source: sample, breakpoints: [] };
}

export function saveDraft(source, breakpoints) {
  try {
    localStorage.setItem(key, playgroundHash(source, breakpoints));
    return true;
  } catch {
    return false;
  }
}

export function clearDraft() {
  try {
    localStorage.removeItem(key);
    return true;
  } catch {
    return false;
  }
}
