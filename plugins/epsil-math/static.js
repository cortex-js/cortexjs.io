// Typeset math in Node, as the HTML of SVG images. Bundled by typeset.js.
import { math, parse, registerMathFontFiles, renderToSVGMarkup } from "@tycho/ssr.ts";
import { FONT, MIN_BREAK_WIDTH, MIN_BREAK_WIDTH_IN_TABLE, SCALE } from "./options.js";

export function loadFont(files) {
  registerMathFontFiles(files);
  math.typography.mathFont = FONT;
  // The site serves no other font for the text in a formula.
  math.typography.textFont = FONT;
}

export function toSVG(latex, { display, inTable }) {
  return renderToSVGMarkup(parse(latex), {
    mode: display ? "display" : "inline",
    mathFontScale: SCALE,
    minBreakWidth: inTable ? MIN_BREAK_WIDTH_IN_TABLE : MIN_BREAK_WIDTH,
  });
}
