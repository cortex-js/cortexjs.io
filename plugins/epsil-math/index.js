// Tycho's math typesetter and mathfield for epsil.dev, from the source of the
// sibling checkout. mathlive.io keeps MathLive.
//
// typeset.js typesets the math of the docs when the site is built. This plugin
// bundles what a browser still needs, loaded only on the pages that use it: the
// mathfield, and the typesetter for text that a component makes at run time.
//
// Tycho is proprietary and this repository is public: its bundles and glyph
// data are generated and never committed.
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { basename, resolve } from "node:path";
import { fromTycho, loadTypesetter, tycho } from "./typeset.js";

const FONT = "latin-modern-math";

export default function epsilMath({ siteDir }) {
  const dir = resolve(siteDir, "plugins/epsil-math");
  const entries = ["render.js", "field.js"].map((file) => resolve(dir, file));
  let glyphDir;
  let version;
  return {
    name: "epsil-math",
    getPathsToWatch: () => entries,
    async contentLoaded({ actions }) {
      ({ version } = await loadTypesetter());
      const { build } = fromTycho("esbuild");
      // The mathfield shares the typesetter's chunks, so a page with both
      // holds one copy.
      const { outputFiles } = await build({
        entryPoints: entries,
        bundle: true,
        splitting: true,
        format: "esm",
        minify: true,
        target: "es2022",
        outdir: "epsil-math",
        write: false,
        alias: { "@tycho": resolve(tycho, "src") },
        nodePaths: [resolve(tycho, "node_modules")],
        // Tycho resolves its data files from the module URL. The site sets
        // the glyph data URL itself (render.js), and webpack would otherwise
        // try to resolve these paths at build time.
        define: { "import.meta.url": "location.href" },
        banner: {
          js: "/*!\n" + readFileSync(resolve(tycho, "LICENSE.md"), "utf8") + "\n*/",
        },
      });
      for (const file of outputFiles)
        await actions.createData(basename(file.path), file.text);

      // Tycho asks for the glyph data by file name, so the hash that makes
      // these files safe to cache is in the name of their directory.
      const hash = createHash("sha256");
      for (const name of [`${FONT}.json`, `${FONT}.metrics.json`, `${FONT}.outlines.json`]) {
        const text = readFileSync(resolve(tycho, "font-data", name), "utf8");
        hash.update(text);
        await actions.createData(name + ".glyphs", text);
      }
      glyphDir = `assets/epsil-math/${hash.digest("hex").slice(0, 8)}/`;
    },
    getClientModules: () =>
      ["font.css", "style.css", "client.js"].map((file) => resolve(dir, file)),
    configureWebpack({ cache }) {
      return {
        // The compiled pages contain the typeset math, so they are out of date
        // when the typesetter changes.
        ...(cache?.version && {
          cache: { ...cache, version: `${cache.version}:${version}` },
        }),
        module: {
          rules: [
            {
              test: /\.glyphs$/,
              type: "asset/resource",
              generator: { filename: glyphDir + "[name]" },
            },
          ],
        },
      };
    },
  };
}
