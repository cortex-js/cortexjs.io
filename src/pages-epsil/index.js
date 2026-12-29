// Landing page for the standalone epsil.dev site.
//
// The docs plugin on that site is rooted at `/`, so this page and the docs
// share a route namespace. `scripts/sync-epsil-docs.mjs` maps the upstream
// section root `/epsil/` to `/introduction/` for exactly that reason — this
// page owns `/`.

import Layout from "@theme/Layout";
import Heading from "@theme/Heading";
import CodeBlock from "@theme/CodeBlock";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import EpsilPlayground from "@site/src/components/EpsilPlayground";
import GraphPaperBanner from "@site/src/components/GraphPaperBanner";
import styles from "./index.module.css";

// The playground reuses the engine. Verify the result on both runs with
// npm run verify:snippets.
const HERO_SOURCE = `// Fibonacci
fib(0) = 0
fib(1) = 1
fib(n: integer) = fib(n - 1) + fib(n - 2)

// Add the terms from F(5) through F(10)
map(fib, 5..10) |> sum
// ➔ 136`;

// Each `code` is lifted or adapted from a fence in `docs/epsil/`, noted per
// entry — and every one has been executed against the engine in
// ../compute-engine, with its `// ➔` comments checked against real output.
// Re-run them after an engine bump rather than trusting them by eye: import
// `executeEpsil` from the sibling repo's `dist/esm/epsil.js`, pass a
// `parseLatex` option (the `$…$` islands below need it), and treat any
// `severity === "error"` diagnostic as a failure — except in the types sample,
// where the rejected binding is the point.
// Unlike HERO_SOURCE these are static — never executed on the page — so they
// carry their result comments rather than relying on the REPL to produce one.
const FEATURES = [
  {
    // docs/epsil/tour.md — pipelines
    title: "Expressive",
    body: "Read a pipeline from top to bottom. Start with the numbers from 1 to 10, keep the even ones, square each one and add the results.",
    code: `1..10
  |> filter(n => n % 2 == 0)
  |> n => n^2
  |> sum
// ➔ 220`,
    href: "/tour/",
    cta: "Take the tour",
  },
  {
    // docs/epsil/examples.md — "Solve, then verify"
    title: "Symbolic by default",
    body: "Expressions stay exact until you ask for a number. Simplify, differentiate and solve without leaving the language.",
    code: `solve(x + 1 == 6, x)
// ➔ [5]`,
    href: "/evaluation/#symbolic-by-default",
    cta: "How evaluation works",
  },
  {
    // docs/epsil/operators.md — implicit multiplication
    title: "Math you can read",
    body: "Implicit multiplication, superscripts, ranges and LaTeX islands — notation that matches what you would write on paper.",
    code: `2x + 3x^3           // 2 * x + 3 * (x^3)
$\\sqrt{\\frac1n}$    // √(1/n)`,
    href: "/syntax/",
    cta: "Read the syntax",
  },
  {
    // docs/epsil/examples.md — "Units and Measurements", with the measured
    // quantities given units. Engine-checked: metres and centimetres reconcile
    // and the quadrature error comes out at 0.32 m².
    title: "Units and uncertainty",
    body: "Quantities carry their units through a computation and reconcile as they go, while measurements propagate their error — 10 ± 0.1 m by 250 ± 2 cm is 25.00 ± 0.32 m².",
    code: `let L = measurement($10\\,\\mathrm{m}$, 0.1)
let W = measurement($250\\,\\mathrm{cm}$, 2)
N(unitConvert(L * W, $\\mathrm{m^2}$))
// ➔ (25.00 ± 0.32) m^2`,
    href: "/examples/#units-and-measurements",
    cta: "See it work",
  },
  {
    title: "Types that describe your data",
    body: "Epsil infers types from values. Add an annotation to check a constraint, such as requiring every measurement in a list to be a number.",
    code: `let lengths: list<number> = [1, 2, "three"]
// The type checker flags the string before the code runs.`,
    href: "/types/",
    cta: "How types work",
  },
  {
    // docs/epsil/evaluation.md — "Values and bindings"
    title: "Values never change",
    body: "Sorting a list produces a new list. Keep both versions by giving the result a new name, or assign it back to the original variable.",
    code: `let xs = [3, 1, 2]
let ys = sort(xs)
(xs, ys)
// ➔ ([3, 1, 2], [1, 2, 3])`,
    href: "/evaluation/#values-and-bindings",
    cta: "Values and bindings",
  },
  {
    // docs/epsil/control-flow.md — "Effect specifiers". Both definitions were
    // checked against the engine in ../compute-engine: `roll(1..6)` returns an
    // integer, and the same body declared `pure` is rejected.
    title: "Effects are in the signature",
    body: "Console, network, filesystem, randomness and six more are tracked. Effects are inferred from a body, and a written specifier becomes a contract it has to keep.",
    code: `function roll(xs) random -> integer { random(xs) }
function double(x) pure -> number { 2x }

// Declaring the first one pure is rejected: its
// body performs an effect it did not admit to.`,
    href: "/control-flow/#effect-specifiers",
    cta: "Effect specifiers",
  },
  {
    // docs/epsil/from-python.md — "Errors"
    title: "Errors are values",
    body: "If one square root fails, the other results are still available. Count the failures by selecting the error values.",
    code: `let roots = map(x => sqrt(x), [16, -4, "banana", 81])
length(filter(roots, isError))
// ➔ 1`,
    href: "/control-flow/",
    cta: "Control flow",
  },
  {
    // Closing row: a call to action rather than a language feature, so it runs
    // full width with no sample (see `.featureWide`).
    title: "Built for humans, tuned for agents",
    body: "A small, unambiguous grammar with a machine-readable spec, an MCP server and a CLI, so tools can generate and check it.",
    href: "/for-agents/",
    cta: "Epsil for AI agents",
  },
];

export default function Home() {
  const { siteConfig } = useDocusaurusContext();

  return (
    <Layout
      title="A language for scientific computing"
      description={siteConfig.tagline}
    >
      <main className={styles.main}>
        <header className={styles.hero}>
          <div className={styles.heroText}>
            <p className={styles.eyebrow}>Experimental</p>
            <Heading as="h1" className={styles.title}>
              Epsil
            </Heading>
            <p className={styles.tagline}>
              A programming language for scientific computing
            </p>
            <div className={styles.actions}>
              <a className={styles.primaryButton} href="/getting-started/">
                Get Started
              </a>
              <a className={styles.secondaryButton} href="/syntax/">
                Language Reference
              </a>
            </div>
          </div>

          {/* Decorative: the heading beside it already names the product, so
              an alt text here would only repeat it to a screen reader. */}
          <div className={styles.heroArt}>
            <img
              className={styles.heroImage}
              src="/img/hand-cube.jpg"
              alt=""
              width="948"
              height="948"
              loading="eager"
            />
          </div>
        </header>

        <GraphPaperBanner />

        <section className={styles.playground} aria-label="Try Epsil">
          <h2 className={styles.sectionTitle}>Try it</h2>
          <p className={styles.sectionLead}>
            This runs in your browser. Edit the source and re-run it.
          </p>
          <EpsilPlayground source={HERO_SOURCE} />
        </section>

        <section className={styles.features} aria-label="Highlights">
          {FEATURES.map((feature) => (
            <article
              className={
                feature.code
                  ? styles.feature
                  : `${styles.feature} ${styles.featureWide}`
              }
              key={feature.title}
            >
              <div className={styles.featureText}>
                <Heading as="h2" className={styles.featureTitle}>
                  {feature.title}
                </Heading>
                <p className={styles.featureBody}>{feature.body}</p>
                <a className={styles.featureLink} href={feature.href}>
                  {feature.cta}
                </a>
              </div>
              {feature.code && (
                <div className={styles.featureCode}>
                  <CodeBlock language="epsil">{feature.code}</CodeBlock>
                </div>
              )}
            </article>
          ))}
        </section>

        <section className={styles.install} aria-label="Install">
          <h2 className={styles.sectionTitle}>Use it from JavaScript</h2>
          <pre className={styles.installCode}>
            <code>{`import { ComputeEngine, executeEpsil } from
  "@cortex-js/compute-engine/epsil";

const ce = new ComputeEngine();
const { value, diagnostics } = executeEpsil(ce, "1 + 2");`}</code>
          </pre>
          <p className={styles.sectionLead}>
            There is also a <a href="/cli/">command-line REPL</a>, a{" "}
            <a href="/vscode/">VS Code extension</a> and an{" "}
            <a href="/mcp/">MCP server</a>.
          </p>
        </section>
      </main>
    </Layout>
  );
}
