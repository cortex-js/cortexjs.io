// Load Tycho on the pages with a <math-field>, or with delimited math that a
// component makes at run time. The math of the docs is already typeset.
import glyphsUrl from "@generated/epsil-math/default/latin-modern-math.json.glyphs";
import "@generated/epsil-math/default/latin-modern-math.metrics.json.glyphs";
import "@generated/epsil-math/default/latin-modern-math.outlines.json.glyphs";
import { afterHydration } from "../../modules/after-hydration";
import { mathTexts } from "./find";

async function update() {
  const root = document.getElementById("__docusaurus");
  const field = root.querySelector("math-field");
  const math =
    root.querySelector("code.language-math") || mathTexts(root).length > 0;
  if (!field && !math) return;
  const { loadMathFont, renderMath } = await import(
    "@generated/epsil-math/default/render.js"
  );
  await loadMathFont(new URL(".", new URL(glyphsUrl, location.href)).href);
  if (field) await import("@generated/epsil-math/default/field.js");
  if (math) await renderMath(root);
}

export function onRouteDidUpdate({ location, previousLocation }) {
  if (location.pathname === previousLocation?.pathname) return;
  afterHydration(() =>
    update().catch((error) => console.error("Could not load the math typesetter", error)),
  );
}
