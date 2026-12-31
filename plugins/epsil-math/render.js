// Typeset math in the browser: the text that a component makes at run time, and
// all the math of a site built with EPSIL_MATH=browser.
import {
  math,
  setGlyphDataBaseUrl,
  typesetMath,
  waitForGlyphDataLoad,
  waitForGlyphTextMetricsLoad,
} from "@tycho/render.ts";
import { SKIP } from "./find.js";
import { FONT, MIN_BREAK_WIDTH, SCALE } from "./options.js";

let ready;

/** Load the font and its glyph data, once. */
export function loadMathFont(glyphDataUrl) {
  ready ??= (async () => {
    math.typography.mathFont = FONT;
    // The site serves no other font for the text in a formula.
    math.typography.textFont = FONT;
    setGlyphDataBaseUrl(glyphDataUrl);
    await Promise.all([
      // Both files of font.css: a canvas does not redraw when a font arrives.
      document.fonts.load(`16px "${FONT}"`, "x\u2a00"),
      waitForGlyphDataLoad(FONT),
      waitForGlyphTextMetricsLoad(FONT),
    ]);
  })();
  return ready;
}

/** Typeset the math below `root`: the elements that remark-math writes, and the
 * delimited math in text. */
export function renderMath(root) {
  return typesetMath(root, {
    output: "svg",
    fontFamily: FONT,
    mathFontScale: SCALE,
    minBreakWidth: MIN_BREAK_WIDTH,
    overflow: "scroll",
    // Follow the text color, also when the color mode changes.
    color: "currentColor",
    selectors: {
      // The theme writes a display formula without its <pre>.
      "code.math-display": "math/tex; mode=display",
      "code.math-inline": "math/tex; mode=inline",
    },
    markers: {
      "$$...$$": "math/tex; mode=display; layout=inline",
      "\\[...\\]": "math/tex; mode=display; layout=inline",
      "\\(...\\)": "math/tex; mode=inline",
      "$...$": "math/tex; mode=inline",
    },
    filter: (element) => !element.matches(SKIP),
    onError: (error, latex) => console.error("Could not typeset", latex, error),
  });
}
