// Exercise the installed release without syncing upstream docs or changing
// the build-epsil directory used for deployment.
import { spawn } from "node:child_process";
import { once } from "node:events";
import { mkdtemp, rm } from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import serve from "serve-handler";

const [version = "latest", ...extra] = process.argv.slice(2);
if (extra.length || !/^(latest|\d+\.\d+\.\d+(?:-[\w.-]+)?)$/.test(version)) {
  console.error("Usage: npm run update:ce [-- <version>]");
  process.exit(1);
}

async function run(command, args, env = {}) {
  const child = spawn(command, args, {
    stdio: "inherit",
    env: { ...process.env, ...env },
  });
  const [code, signal] = await once(child, "exit");
  if (code !== 0)
    throw new Error(`${command} ${args.join(" ")} failed (${signal ?? code})`);
}

await run("npm", [
  "install",
  "--save-exact",
  "--ignore-scripts",
  `@cortex-js/compute-engine@${version}`,
]);
await run("npm", ["run", "verify:snippets"], { EPSIL_SNIPPETS: "strict" });
await run("tsc", ["--noEmit"]);

const temp = await mkdtemp(join(tmpdir(), "epsil-ce-"));
const out = join(temp, "public");
const server = createServer((req, res) =>
  serve(req, res, {
    public: out,
    trailingSlash: true,
    directoryListing: false,
  }),
);
try {
  await run(
    "docusaurus",
    ["build", "--config", "docusaurus.epsil.config.ts", "--out-dir", out],
    { DOCUSAURUS_GENERATED_FILES_DIR_NAME: join(temp, "generated") },
  );
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  await run(process.execPath, [
    "scripts/verify-epsil-playground.mjs",
    `http://127.0.0.1:${server.address().port}`,
  ]);
  console.log("CE verified. Restart any running Epsil dev server to use it.");
} finally {
  server.close();
  await rm(temp, { recursive: true, force: true });
}
