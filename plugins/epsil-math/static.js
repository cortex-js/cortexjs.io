// Typeset math in Node, as the HTML of SVG images. Bundled by typeset.js.
import { math, parse, registerMathFontFiles, renderToSVGMarkup } from "@tycho/ssr.ts";
import { FONT, SCALE } from "./options.js";

export function loadFont(files) {
  registerMathFontFiles(files);
  math.typography.mathFont = FONT;
  // The site serves no other font for the text in a formula.
  math.typography.textFont = FONT;
}

export function toSVG(latex, display) {
  return renderToSVGMarkup(parse(latex), {
    mode: display ? "display" : "inline",
    mathFontScale: SCALE,
  });
}
