# Documentation website for Epsil, Compute Engine and MathLive

This repository builds two Docusaurus sites from Markdown, MDX, and shared
React components.

| Site | Content | Development server | Build output |
| :--- | :--- | :--- | :--- |
| [mathlive.io](https://mathlive.io/) | MathLive guides, demos, and tutorials | `npm start` on port 3000 | `build/` |
| [epsil.dev](https://epsil.dev/) | Epsil, Compute Engine, and MathJSON | `npm run start:epsil` on port 3001 | `build-epsil/` |

## Preview a change

Use Node.js 26.13.0 or newer and npm 10.5.0 or newer to meet the Compute
Engine package requirements. From the repository root, install the locked
dependencies and start the site you're editing.

```bash
npm ci
npm start
```

Open [localhost:3000](http://localhost:3000/). To preview Epsil or the
Compute Engine, run `npm run start:epsil` in another terminal and open
[localhost:3001](http://localhost:3001/). Both servers can run together.
The Epsil site needs a sibling `../tycho` checkout with its npm dependencies
installed. The [playground plugin](plugins/epsil-workbench/) bundles the editor
and debugger directly from Tycho source, and the [math plugin](plugins/epsil-math/)
typesets the formulas with it. You can skip building Tycho itself.
Restart the dev server after updating Tycho. The dev server reads Tycho's
working tree, but `npm run stage` and `npm run stage:epsil` use its last commit.

To try the [playground](http://localhost:3001/playground/), click line 6 of
the sample, choose **Debug**, then **Step into** to inspect the argument of
`square`. Run `node scripts/verify-epsil-playground.mjs` with the dev server
running to test the integration with Tycho's Playwright and Chromium.

The playground shows the pinned Compute Engine version below the editor.
It saves the last edited program and its breakpoints in this browser.
A shared link opens its own code and replaces the saved draft only after
an edit. **Reset** clears the saved draft and restores the sum of squares
example after confirmation.

Epsil search uses the index from the last `build-epsil/` build. Rebuild
after changing headings or adding pages to test search results.

## Find the source

| Change | Edit | Navigation |
| :--- | :--- | :--- |
| Mathfield guides and tutorials, and the About and SDK pages | [docs/mathfield](docs/mathfield/) and [docs](docs/) | [sidebars.js](sidebars.js) |
| Compute Engine guides and MathJSON | [docs/compute-engine](docs/compute-engine/) | [sidebars.compute-engine.js](sidebars.compute-engine.js) |
| Epsil language guides | `../compute-engine/src/epsil/docs/` | [sidebars.epsil.js](sidebars.epsil.js) |
| Site-authored Epsil guides, exercises and cookbook | [docs/epsil](docs/epsil/) (`.mdx` only) | [sidebars.epsil.js](sidebars.epsil.js) |
| Long examples and explanations in library entries | [reference-details](reference-details/README.md) | [sidebars.epsil.js](sidebars.epsil.js) |
| Operators and keywords in the epsil.dev search | [config/search-aliases.json](config/search-aliases.json) | None |
| Landing pages | [src/pages](src/pages/) and [src/pages-epsil](src/pages-epsil/) | [Shared navigation](src/shared/config/) |

Follow the [documentation style guide](STYLE_GUIDE.md). Use root-relative
links within a site and absolute links between sites. For example, a
MathLive guide links to `https://epsil.dev/math-json/`, while a Compute
Engine guide links to `/math-json/`.

**Edit generated pages at their source.** `npm run sync:epsil` replaces
the `.md` files under `docs/epsil/`, merges the reference details, and refreshes the Compute
Engine agent card and generated search and redirect data. The full build
also assembles `api.md` and `changelog.md` for both libraries from the local
`_api.md` and `_changelog.md` headers and each sibling's `src/api.md` and
`CHANGELOG.md`. The older Compute Engine releases, from `CHANGELOG-2026.md`,
become `changelog-2026.md`. It also copies the Epsil syntax highlighter to
`src/hljs/epsil-mode.js` from `../compute-engine/src/epsil/highlight-js-mode.js`. Review the diff after regenerating.

The [Pipelines guide](docs/epsil/pipelines.md) comes from
`../compute-engine/src/epsil/docs/pipelines.md`. At sync time the site
replaces `<!-- pipeline-diagram -->` with the interactive diagram and
renders the CLI examples with the pinned editor's output formatting.
Keep the upstream `// ➔` assertions for the engine's documentation tests.

### Add an article or recipe

Create a page in `docs/epsil/` with the `.mdx` extension and add it to
[the sidebar](sidebars.epsil.js). The [snippet checks](scripts/verify-landing-snippets.mjs)
discover these pages automatically. For a notebook article, follow
[Why Epsil?](docs/epsil/why-epsil.mdx) in the Discover Epsil group.
Copy the notebook export from `../tycho/playground/notebook/` to
`static-epsil/notebooks/` and link to it with the `download` attribute.

For a short recipe, edit [the cookbook](docs/epsil/cookbook.mdx).
Give the question a stable heading ID, link to it in the opening list,
and explain the result and one input the reader can change. Update the
recipe counts in the browser and output checks when adding a recipe.
The topic index at the top of `../compute-engine/src/epsil/docs/examples.md`
connects programs, recipes and related exercises.

Keep each example independent. Put its single-line Epsil result after
`➔` on the opening fence so the HTML includes the answer before the
reader loads the engine.

````md
```epsil-live ➔ 42
6 * 7
```
````

Run `npm run verify:snippets` after changing any examples. The check uses
the same serializer as the inline editor. An `epsil-live` fence without a
`➔` result runs when the page loads, but the check rejects one in an `.mdx` page.

For [exercises](docs/epsil/exercises.mdx), put a working starter that
returns a different answer, a one-line hint and the solution in one fence.
Each check runs in a fresh engine and compares the serialized final value
with the result on the opening line. The same solution goes into the
offline Markdown and the snippet checks.

````md
```epsil-exercise ➔ 42
6 + 7
// Hint: Which operation gives the area of a six-by-seven rectangle?
// Solution
6 * 7
```
````

When adding an exercise, update the counts in `scripts/verify-epsil-site.mjs`
and `scripts/verify-epsil-playground.mjs`. The browser check tries every
starter and loads each solution.

Run `npm run lint:examples` to review Epsil fences in the guides, articles
and hand-written reference details. To check one file, run
`npm run lint:examples -- docs/epsil/cookbook.mdx`. The check suggests
pipelines for nested collection calls and comprehensions or reductions
for simple accumulator loops. It parses the code without executing it.
Suggestions are advisory. Keep examples that teach loop semantics, show
an error or compare different spellings.

## Check the sites

Stop the development server for the site you're building so it doesn't
rewrite the same generated files during the build. These commands check
the pages in your working tree, including internal links and anchors,
without syncing upstream content. Run either or both.

```bash
npx docusaurus build
DOCUSAURUS_GENERATED_FILES_DIR_NAME=.docusaurus-epsil \
  npx docusaurus build --config docusaurus.epsil.config.ts --out-dir build-epsil
```

Run `npm run serve` to preview the MathLive build. For Epsil, run
`npx wrangler pages dev build-epsil` to include the Pages middleware.
Try the changed examples in the browser and follow cross-site links.
Docusaurus checks links within each site separately.

### Refresh content and verify examples

For the full workflow, keep the `mathlive`, `compute-engine`, `tycho`, and
`epsil.dev` checkouts side by side. Install the sibling packages'
dependencies, and build `mathlive` and `compute-engine` before preparing a
release.

| Command | What it does |
| :--- | :--- |
| `npm run verify:snippets` | Checks the landing page, all Epsil MDX pages and the Pipelines guide against the pinned Compute Engine. Runs the landing page's main example and each `epsil-live` preview twice, and reports style suggestions. |
| `npm run verify:compat` | Compares examples on the installed release and the local Compute Engine source. Requires the sibling checkout's `tsx`. |
| `npm run lint:examples` | Reports style suggestions for Epsil examples in Markdown and MDX. |
| `node --test scripts/lint-epsil-examples.test.mjs` | Tests the example style checks. |
| `node --test scripts/epsil-learning.test.mjs` | Checks the exercise format and compares each pipeline diagram stage with the pinned engine. |
| `node scripts/verify-epsil-site.mjs` | Checks the built site in `build-epsil/` for link previews, sitemap entries, Markdown exports and moved references. Pass another output directory as an argument. |
| `node --test plugins/llms-txt/epsil-markdown.test.mjs` | Checks that Markdown conversion preserves code, MathJSON names, LaTeX commands and links. |
| `npm run verify:details` | Checks the Epsil fences in `reference-details/` against the CLI in `../compute-engine/src/` using that checkout's `tsx`. |
| `npm run sync:epsil` | Regenerates and lints Epsil pages using the sibling checkout. |
| `npm run build` | Refreshes both libraries' docs, syncs Epsil, and builds both sites. |

The full [build script](scripts/build.sh) uses Bash, macOS-style `sed -i ''`,
Perl, and Python 3. It also removes the deployment submodule's `CNAME`
marker. Use the direct Docusaurus commands above for a local check.
`npm run update` updates npm dependencies and reports outdated packages.

### Sharing and offline reading

The Epsil sharing card is a static PNG. Run `node scripts/render-epsil-card.mjs`
to regenerate it from the cube logo and the plotted curves. The renderer
uses the same Playwright installation in `../tycho` as the browser checks.

The Epsil build exports Markdown for individual pages, bundles and agent
skills. When adding a new interactive component, provide a text equivalent
in [the Markdown converter](plugins/llms-txt/epsil-markdown.js). Keep code
examples intact. Old reference URLs still serve a link to the new page,
but only the current page belongs in the sitemap and agent index.

### Update the Compute Engine on epsil.dev

The site pins `@cortex-js/compute-engine` in [package.json](package.json).
The playground worker, inline examples, JavaScript guides, and WebMCP load
the same self-hosted module. The editor bundles just the syntax highlighter
from that release. Updating Tycho or publishing a new package leaves the
deployed version unchanged.

Run `npm run update:ce` for the latest published release. To select a
specific release, use `npm run update:ce -- <version>`.
The command pins the dependency, checks the snippets and TypeScript, builds
epsil.dev in a temporary directory, and runs the Chromium checks against
that build. It uses the same Tycho checkout and browser as the playground
test. It leaves the package changes in place for review if a check fails.

Review `package.json` and `package-lock.json` together. Restart any running
Epsil dev server to see the new version. To publish, stop that server,
run `npm run stage:epsil`, review the synced docs and preview the build,
then run `npm run deploy:epsil`.

Before publishing synced docs, run `npm run verify:compat`. It compares the
site's installed release with `../compute-engine/src/` on the landing page,
MDX previews, live guide examples, selected guides with standalone programs
and reference examples with expected outputs. It skips unseeded random
draws and guide examples marked as intentional errors.

A difference in the result, printed output or diagnostic codes fails the
check and shows both runs. Check the sibling revision and the site pin
before changing an example. Keep running `verify:snippets` and
`verify:details` to check the answers printed on the site.

## Stage and publish

The [staging script](scripts/stage.sh) clears both output directories,
builds both sites, assembles the declaration bundles from the siblings'
`dist/types/` directories, and copies MathLive to the GitHub Pages
submodule. Initialize it before staging. The Epsil build uses the last commit
of `../tycho`, so commit any Tycho change that the site needs first.

```bash
git submodule update --init
npm run stage
```

Inspect both builds and the changes in `submodules/cortex-js.github.io/`.
Staging writes `.nojekyll` and a `CNAME` for `mathlive.io` there. For an
Epsil-only release, `npm run stage:epsil` syncs the language docs and builds
just `build-epsil/`. Use the full staging process when refreshing API pages
or changelogs.

**The deploy commands publish to production.** Check Cloudflare access
with `npx wrangler whoami` and sign in with `npx wrangler login` if needed.

| Command | Publishes |
| :--- | :--- |
| `npm run deploy:epsil` | Uploads `build-epsil/` and the Pages functions to Cloudflare Pages. |
| `npm run deploy:mathlive` | Commits and pushes the staged GitHub Pages submodule to `master`. |
| `npm run deploy` | Publishes Epsil first, then MathLive. |

If the second step fails after Epsil has been published, fix the MathLive
issue and retry just `npm run deploy:mathlive`.

[Join the community on Discord](https://discord.gg/yhmvVeJ4Hd).
