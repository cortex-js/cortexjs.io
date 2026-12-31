// Release epsil.dev from the last commit of Tycho, and record that commit. The
// working tree of `../tycho` can hold unfinished edits of other work, so a
// release bundles a copy of the commit (plugins/epsil-workbench and
// plugins/epsil-math read it when TYCHO_DIR names it).
//
//   node scripts/check-tycho.mjs before   copy the commit to
//                                         node_modules/.cache/tycho
//   node scripts/check-tycho.mjs after    record the commit of build-epsil/
//   node scripts/check-tycho.mjs commit   print the commit of build-epsil/
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, globSync, mkdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const path = (name) => fileURLToPath(new URL("../" + name, import.meta.url));
const tycho = path("../tycho");
const copy = path("node_modules/.cache/tycho");
const record = path("build-epsil.tycho.json");

const git = (...args) =>
  execFileSync("git", ["-C", tycho, ...args], { encoding: "utf8" }).trim();

function fail(message) {
  console.error("check-tycho: " + message);
  process.exit(1);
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
} else if (mode === "before") {
  if (!existsSync(tycho)) fail(`${tycho} does not exist.`);
  const commit = git("rev-parse", "HEAD");
  // Stop now, not after the build of mathlive.io, which comes first.
  const imports = globSync(path("plugins/epsil-*/*.js")).flatMap((file) =>
    [...readFileSync(file, "utf8").matchAll(/from "@tycho\/(.+?)"/g)].map((m) => "src/" + m[1]),
  );
  const committed = git("ls-tree", "-r", "--name-only", commit, "src").split("\n");
  const missing = [...new Set(imports)].filter((file) => !committed.includes(file));
  if (missing.length)
    fail(
      `the last commit of Tycho (${commit.slice(0, 9)}) does not have these files, which epsil.dev imports:\n  ` +
        missing.join("\n  ") +
        "\nCommit them in ../tycho, then stage again.",
    );
  rmSync(copy, { recursive: true, force: true });
  mkdirSync(copy, { recursive: true });
  const archive = copy + ".tar";
  git("archive", "--output", archive, commit, "src", "font-data", "LICENSE.md", "package.json", "tsconfig.json");
  execFileSync("tar", ["-xf", archive, "-C", copy]);
  rmSync(archive);
  symlinkSync(path("../tycho/node_modules"), copy + "/node_modules");
  writeFileSync(record, JSON.stringify({ commit }) + "\n");
  console.log(
    "check-tycho: the release uses this commit of Tycho, without its uncommitted changes:\n  " +
      git("log", "-1", "--format=%h %s", commit),
  );
} else if (mode === "after") {
  const { commit } = JSON.parse(readFileSync(record, "utf8"));
  writeFileSync(record, JSON.stringify({ commit, build: buildId() }) + "\n");
} else {
  fail("usage: check-tycho.mjs before | after | commit");
}
