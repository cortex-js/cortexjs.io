// Find the text that can hold delimited math. The client module uses it to
// decide whether to load the typesetter, so it imports nothing.
export const SKIP =
  "code-playground, math-field, noscript, script, style, textarea, pre, code, kbd, svg, .epsil-math, [contenteditable]";

export function mathTexts(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, (text) =>
    /\$[^$]+\$|\\[([]/.test(text.data) && !text.parentElement.closest(SKIP)
      ? NodeFilter.FILTER_ACCEPT
      : NodeFilter.FILTER_REJECT,
  );
  const texts = [];
  while (walker.nextNode()) texts.push(walker.currentNode);
  return texts;
}
