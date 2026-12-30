// Typeset the math of the docs with Tycho when the site is built, so that a
// page needs neither a typesetter nor its data.
import { createHash } from "node:crypto";
import { createRequire } from "node:module";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { visit } from "unist-util-visit";

const dir = dirname(fileURLToPath(import.meta.url));
const site = resolve(dir, "../..");
// A release sets TYCHO_DIR (scripts/check-tycho.mjs).
export const tycho = resolve(site, process.env.TYCHO_DIR ?? "../tycho");
export const fromTycho = createRequire(resolve(tycho, "package.json"));

let typesetter;

/** Bundle the typesetter from Tycho's source, once. `version` changes with
 * its code and its font data. */
export function loadTypesetter() {
  return (typesetter ??= load());
}

async function load() {
  const { outputFiles } = await fromTycho("esbuild").build({
    entryPoints: [resolve(dir, "static.js")],
    bundle: true,
    format: "esm",
    platform: "node",
    write: false,
    alias: { "@tycho": resolve(tycho, "src") },
    nodePaths: [resolve(tycho, "node_modules")],
  });
  const read = (suffix) =>
    readFileSync(resolve(tycho, `font-data/latin-modern-math${suffix}.json`), "utf8");
  const data = { glyphs: read(""), metrics: read(".metrics"), outlines: read(".outlines") };
  const version = createHash("sha256")
    .update(outputFiles[0].contents)
    .update(Object.values(data).join())
    .digest("hex")
    .slice(0, 12);
  const cache = resolve(site, "node_modules/.cache/epsil-math");
  mkdirSync(cache, { recursive: true });
  const file = resolve(cache, `typesetter-${version}.mjs`);
  writeFileSync(file, outputFiles[0].contents);

  const { loadFont, toSVG } = await import(pathToFileURL(file).href);
  loadFont(
    Object.fromEntries(Object.entries(data).map(([k, v]) => [k, JSON.parse(v)])),
  );
  return { version, toSVG };
}

/** Draw each outline of `svg` from the glyphs that the page holds once. */
function shareGlyphs(svg, glyphs) {
  return svg.replace(/<path d="([^"]+)"/g, (_, d) => {
    if (!glyphs.has(d))
      glyphs.set(d, "math-" + createHash("sha256").update(d).digest("hex").slice(0, 8));
    return `<use href="#${glyphs.get(d)}"`;
  });
}

// In em. Narrower pieces fit in the text column of a phone.
const SCROLL_WIDTH = 12;

/** Put each wide piece of a formula in a box that scrolls when the piece does
 * not fit in the column (style.css). The box takes the place of the piece in
 * the line, so the formula still wraps between its pieces. */
function scrollWide(svg) {
  return svg.replace(/<svg [^>]*?style="([^"]*)"[^>]*>.*?<\/svg>/gs, (piece, style) => {
    if (!(parseFloat(/(?:^|;)width:([\d.]+)em/.exec(style)?.[1]) > SCROLL_WIDTH)) return piece;
    const place = style.match(/(?:vertical-align|margin-right):[^;]+/g) ?? [];
    return `<span class="epsil-math-wide" style="${place.join(";")}">${piece}</span>`;
  });
}

const attribute = (name, value) => ({ type: "mdxJsxAttribute", name, value });

/** Rehype plugin: replace the math that remark-math found, and give the
 * `<Latex>` components their typeset formula. */
export function rehypeTypesetMath() {
  return async (tree, file) => {
    const { toSVG } = await loadTypesetter();
    const glyphs = new Map();
    const typeset = (latex, options) => {
      try {
        const svg = toSVG(latex, options);
        // Tycho draws a command that it does not know as its name, in red.
        for (const [, command] of svg.matchAll(/>(\\[a-zA-Z]+)</g))
          console.warn(`[epsil-math] ${file.path}: unknown command ${command} in ${latex}`);
        return scrollWide(shareGlyphs(svg, glyphs));
      } catch (error) {
        console.warn(`[epsil-math] ${file.path}: could not typeset ${latex} (${error.message})`);
        return undefined;
      }
    };

    const tableNodes = new Set();
    visit(tree, (node) => {
      if ((node.tagName ?? node.name) === "table") visit(node, (x) => void tableNodes.add(x));
    });

    visit(tree, (node, index, parent) => {
      const inTable = tableNodes.has(node);
      if (node.name === "Latex") {
        const value = node.attributes.find((x) => x.name === "value")?.value;
        const svg = typeof value === "string" && typeset(value.trim(), { display: true, inTable });
        if (svg) node.attributes.push(attribute("svg", svg));
        return;
      }
      const code = node.tagName === "pre" ? node.children[0] : node;
      const classes = code?.properties?.className;
      if (code?.tagName !== "code" || !classes?.includes("language-math")) return;
      const latex = code.children.map((x) => x.value).join("").trim();
      const block = classes.includes("math-display");
      const svg = typeset(latex, { display: block, inTable });
      parent.children[index] = {
        type: block ? "mdxJsxFlowElement" : "mdxJsxTextElement",
        name: "TypesetMath",
        attributes: [
          attribute("latex", latex),
          ...(svg ? [attribute("svg", svg)] : []),
          ...(block ? [attribute("block", null)] : []),
        ],
        children: [],
      };
      return index + 1;
    });
    if (glyphs.size)
      tree.children.push({
        type: "mdxJsxFlowElement",
        name: "TypesetMathGlyphs",
        attributes: [
          attribute(
            "glyphs",
            [...glyphs].map(([d, id]) => `<path id="${id}" d="${d}"/>`).join(""),
          ),
        ],
        children: [],
      });
  };
}
