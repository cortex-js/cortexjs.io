// Compile both entries against Tycho's own dependencies. The editor is a
// lazy import on /playground/ and the engine runs only inside the worker.
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import { basename, resolve } from "node:path";

export default function epsilWorkbench({ siteDir }) {
  const tycho = resolve(siteDir, "../tycho");
  const fromTycho = createRequire(resolve(tycho, "package.json"));
  const entries = ["editor.js", "worker.js"].map((file) =>
    resolve(siteDir, "plugins/epsil-workbench", file),
  );
  return {
    name: "epsil-workbench",
    getPathsToWatch: () => entries,
    async contentLoaded({ actions }) {
      const { build } = fromTycho("esbuild");
      const licenses = [
        "LICENSE.md",
        "node_modules/@cortex-js/compute-engine/LICENSE",
        "node_modules/@codemirror/view/LICENSE",
      ]
        .map((file) => readFileSync(resolve(tycho, file), "utf8"))
        .join("\n");
      const { outputFiles } = await build({
        entryPoints: entries,
        alias: {
          "@tycho": resolve(tycho, "src"),
          "@cortex-js/compute-engine/epsil": fromTycho.resolve(
            "@cortex-js/compute-engine/epsil",
          ),
        },
        nodePaths: [resolve(tycho, "node_modules")],
        bundle: true,
        format: "esm",
        minify: true,
        target: "es2022",
        outdir: "assets/epsil",
        write: false,
        banner: { js: "/*!\n" + licenses + "\n*/" },
      });
      for (const file of outputFiles) {
        const name = basename(file.path);
        await actions.createData(
          name === "worker.js" ? "worker.bundle" : name,
          file.text,
        );
      }
    },
    configureWebpack() {
      // Serve the self-contained worker as a file, outside the page runtime.
      return {
        module: {
          rules: [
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
