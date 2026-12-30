// Make sure that a release of epsil.dev is built from committed Tycho source,
// and record the commit. The site bundles the working tree of `../tycho`,
// which can hold unfinished edits (plugins/epsil-workbench, plugins/epsil-math).
//
//   node scripts/check-tycho.mjs before   refuse uncommitted files
//   node scripts/check-tycho.mjs after    the same, refuse a change during the
//                                         build, and record the commit
//   node scripts/check-tycho.mjs commit   print the commit of build-epsil/
//
// Only the files that the site uses count: other work in Tycho does not block
// a release.
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const path = (name) => fileURLToPath(new URL("../" + name, import.meta.url));
const tycho = path("../tycho");
const record = path("build-epsil.tycho.json");

const git = (...args) =>
  execFileSync("git", ["-C", tycho, ...args], { encoding: "utf8" }).trim();

function fail(message) {
  console.error("check-tycho: " + message);
  process.exit(1);
}

/** The files of Tycho in the bundles of the site, and the data it copies. */
async function usedFiles() {
  const { build } = createRequire(path("../tycho/package.json"))("esbuild");
  const inputs = await Promise.all(
    [
      ["browser", ["epsil-workbench/editor.js", "epsil-workbench/worker.js"]],
      ["browser", ["epsil-math/render.js", "epsil-math/field.js"]],
      ["node", ["epsil-math/static.js"]],
    ].map(async ([platform, entries]) => {
      const { metafile } = await build({
        absWorkingDir: tycho,
        entryPoints: entries.map((file) => path("plugins/" + file)),
        bundle: true,
        format: "esm",
        platform,
        outdir: "unused",
        write: false,
        metafile: true,
        logLevel: "error",
        alias: { "@tycho": path("../tycho/src") },
        nodePaths: [path("../tycho/node_modules")],
        external: ["@cortex-js/*"],
      });
      return Object.keys(metafile.inputs);
    }),
  );
  return [
    ...new Set(inputs.flat().filter((file) => file.startsWith("src/"))),
    ...["", ".metrics", ".outlines"].map(
      (suffix) => `font-data/latin-modern-math${suffix}.json`,
    ),
    "LICENSE.md",
    "package.json",
    "package-lock.json",
  ];
}

// The home page names the hashed assets of its build.
const buildId = () =>
  createHash("sha256").update(readFileSync(path("build-epsil/index.html"))).digest("hex");

const mode = process.argv[2];
if (mode === "commit") {
  const saved = existsSync(record) && JSON.parse(readFileSync(record, "utf8"));
  if (saved?.build !== buildId())
    fail("build-epsil/ has no record of its Tycho commit; `npm run stage` writes one.");
  console.log(saved.commit);
} else if (mode === "before" || mode === "after") {
  if (!existsSync(tycho)) fail(`${tycho} does not exist.`);
  const files = await usedFiles();
  const changed = git("status", "--porcelain", "--untracked-files=all", "--", ...files);
  if (changed)
    fail(
      "epsil.dev uses these files of ../tycho, which have uncommitted changes:\n\n" +
        changed +
        "\n\nCommit them in Tycho, then stage again.",
    );
  const commit = git("rev-parse", "HEAD");
  if (mode === "before") {
    writeFileSync(record, JSON.stringify({ commit }) + "\n");
  } else {
    const start = JSON.parse(readFileSync(record, "utf8")).commit;
    if (git("diff", "--name-only", start, commit, "--", ...files)) {
      rmSync(record);
      fail(`Tycho changed during the build (${start} to ${commit}). Stage again.`);
    }
    writeFileSync(record, JSON.stringify({ commit: start, build: buildId() }) + "\n");
  }
  console.log(`check-tycho: ${files.length} files of Tycho, all committed at ${commit}`);
} else {
  fail("usage: check-tycho.mjs before | after | commit");
}
