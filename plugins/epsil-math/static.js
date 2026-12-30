// Typeset math in Node, as the HTML of SVG images. Bundled by typeset.js.
import {
  math,
  parseLatexWithErrors,
  registerMathFontFiles,
  renderToSVGMarkup,
  SVGGlyphRegistry,
} from "@tycho/ssr.ts";
import { FONT, MIN_BREAK_WIDTH, MIN_BREAK_WIDTH_IN_TABLE, SCALE } from "./options.js";

export function loadFont(files) {
  registerMathFontFiles(files);
  math.typography.mathFont = FONT;
  // The site serves no other font for the text in a formula.
  math.typography.textFont = FONT;
}

export { SVGGlyphRegistry };

export function typesetFormula(latex, { display, inTable, glyphRegistry }) {
  const { node, errors } = parseLatexWithErrors(latex);
  const svg = renderToSVGMarkup(node, {
    mode: display ? "display" : "inline",
    mathFontScale: SCALE,
    minBreakWidth: inTable ? MIN_BREAK_WIDTH_IN_TABLE : MIN_BREAK_WIDTH,
    overflow: "scroll",
    glyphRegistry,
  });
  return { svg, errors };
}
