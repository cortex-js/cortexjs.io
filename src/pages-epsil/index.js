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
const HERO_SOURCE = `area(r) = pi * r^2
D(area(r), r)`;
const HERO_PREVIEW = "2 * pi * r";

// These static examples come from docs/epsil/. Run npm run verify:snippets
// to check their printed results and the expected type error against the
// site's pinned Compute Engine.
const FEATURES = [
  {
    // docs/epsil/tour.md — pipelines
    title: "Expressive",
    body: "Read a pipeline from top to bottom. Start with the numbers from 1 to 10, keep the even ones, square each one and add the results.",
    code: `(1..10)[_ % 2 == 0]
  |> _^2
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
    code: `let L = measurement(10 m, 0.1)
let W = measurement(250 cm, 2)
L * W |> m^2 |> N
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
    code: `[16, -4, "banana", 81]
  |> map(sqrt)
  |> filter(isError)
  |> length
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
              <a className={styles.secondaryButton} href="/why-epsil/">
                Why Epsil?
              </a>
              <a className={styles.referenceLink} href="/syntax/">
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

        <section className={styles.playground} aria-label="Try Epsil">
          <h2 className={styles.sectionTitle}>How fast does a circle grow?</h2>
          <p className={styles.sectionLead}>
            Differentiate a circle’s area with respect to its radius and you
            get its circumference. Change the last line to <code>area(3)</code>{" "}
            and press <strong>Run</strong> to find the exact area for a radius of 3.
          </p>
          <EpsilPlayground source={HERO_SOURCE} preview={HERO_PREVIEW} />
          <p className={styles.sectionLead}>
            Try the <a href="/exercises/">exercises</a> or{" "}
            <a href="/visual-pipelines/">trace a pipeline</a> step by step.
            Look up syntax in the <a href="/pocket-reference/">pocket reference</a>,
            check <a href="/common-mistakes/">common mistakes</a> or try a
            recipe in the <a href="/cookbook/">Epsil Cookbook</a>.
          </p>
        </section>

        <GraphPaperBanner />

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
