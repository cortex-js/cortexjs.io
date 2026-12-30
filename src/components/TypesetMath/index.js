// A formula that plugins/epsil-math typeset when the site was built. The LaTeX
// is its accessible name, and its text when it could not be typeset.
export default function TypesetMath({ latex, svg, block }) {
  const className = block ? "epsil-math epsil-math-block" : "epsil-math";
  if (!svg) return <code>{latex}</code>;
  return (
    <span
      className={className}
      role="math"
      aria-label={latex}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}

/** The glyph outlines that the formulas of the page refer to. */
export function TypesetMathGlyphs({ glyphs }) {
  return (
    <svg
      aria-hidden="true"
      width="0"
      height="0"
      style={{ position: "absolute" }}
      dangerouslySetInnerHTML={{ __html: `<defs>${glyphs}</defs>` }}
    />
  );
}
