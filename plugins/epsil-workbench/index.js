// Bundle Tycho's editor and debugger with the site's Compute Engine.
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import { basename, resolve } from "node:path";

export default function epsilWorkbench({ siteDir }) {
  // A release sets TYCHO_DIR (scripts/check-tycho.mjs).
  const tycho = resolve(siteDir, process.env.TYCHO_DIR ?? "../tycho");
  const fromSite = createRequire(resolve(siteDir, "package.json"));
  const fromTycho = createRequire(resolve(tycho, "package.json"));
  const dir = resolve(siteDir, "plugins/epsil-workbench");
  const entries = ["editor.js", "worker.js"].map((file) => resolve(dir, file));
  const engine = resolve(dir, "engine.js");
  let engineName;
  return {
    name: "epsil-workbench",
    getPathsToWatch: () => [...entries, engine],
    async contentLoaded({ actions }) {
      const { build } = fromTycho("esbuild");
      const license = (file) => "/*!\n" + readFileSync(file, "utf8") + "\n*/";
      const ceLicense = license(
        resolve(siteDir, "node_modules/@cortex-js/compute-engine/LICENSE"),
      );
      const options = {
        bundle: true,
        format: "esm",
        minify: true,
        target: "es2022",
        outdir: "assets/epsil",
        write: false,
      };
      // The worker and the main thread import the same cacheable ESM file.
      const {
        outputFiles: [module],
      } = await build({
        ...options,
        entryPoints: [engine],
        entryNames: "[name]-[hash]",
        banner: { js: ceLicense },
      });
      engineName = basename(module.path);
      await actions.createData("engine.bundle", module.text);
      const { outputFiles } = await build({
        ...options,
        entryPoints: entries,
        alias: { "@tycho": resolve(tycho, "src") },
        plugins: [
          {
            name: "site-compute-engine",
            setup(build) {
              // Only the worker needs the full engine. Resolve smaller entry
              // points (including the editor highlighter) from the site.
              build.onResolve(
                { filter: /^@cortex-js\/compute-engine(?:\/|$)/ },
                ({ path }) =>
                  path === "@cortex-js/compute-engine" ||
                  path === "@cortex-js/compute-engine/epsil"
                    ? { path: "./" + engineName, external: true }
                    : { path: fromSite.resolve(path) },
              );
            },
          },
        ],
        nodePaths: [resolve(tycho, "node_modules")],
        banner: {
          js: [
            license(resolve(tycho, "LICENSE.md")),
            license(resolve(tycho, "node_modules/@codemirror/view/LICENSE")),
            ceLicense,
          ].join("\n"),
        },
      });
      for (const file of outputFiles) {
        const name = basename(file.path);
        await actions.createData(
          name === "worker.js" ? "worker.bundle" : name,
          file.text,
        );
      }
    },
    getClientModules: () => [resolve(dir, "client.js")],
    configureWebpack() {
      // Keep both native ES modules together, outside the webpack runtime.
      return {
        module: {
          rules: [
            {
              test: /engine\.bundle$/,
              type: "asset/resource",
              generator: { filename: "assets/epsil/" + engineName },
            },
            {
              test: /worker\.bundle$/,
              type: "asset/resource",
              generator: { filename: "assets/epsil/worker-[contenthash:8].js" },
            },
          ],
        },
      };
    },
  };
}
