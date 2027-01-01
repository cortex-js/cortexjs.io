import { useState } from "react";
import Link from "@docusaurus/Link";
import Layout from "@theme/Layout";
import GraphPaperBanner from "@site/src/components/GraphPaperBanner";
import GraphPaperLink from "@site/src/components/GraphPaperLink";
import styles from "./index.module.css";

const initialLatex = "x^2+1";

function EquationDemo() {
  const [latex, setLatex] = useState(initialLatex);

  return (
    <div className={styles.demo}>
      <div className={styles.editArea}>
        <label className={styles.label} htmlFor="demo-equation">
          Edit the equation
        </label>
        <math-field
          id="demo-equation"
          aria-label="Edit the equation"
          className={styles.field}
          onInput={(event) => setLatex(event.currentTarget.value)}
        >
          {initialLatex}
        </math-field>
      </div>
      <div className={styles.source}>
        <span className={styles.label}>LaTeX output</span>
        <code dir="ltr">{latex}</code>
        <GraphPaperLink topic="mathlive-home" latex={latex} />
      </div>
    </div>
  );
}

const developerTools = [
  {
    name: "Mathfield",
    url: "/mathfield/",
    description: "Type an expression with a physical or virtual keyboard.",
    example: <math><msup><mi>x</mi><mn>2</mn></msup><mo>+</mo><mn>1</mn></math>,
  },
  {
    name: "Compute Engine",
    url: "https://epsil.dev/compute-engine/",
    description: "Substitute a value for a variable and evaluate the result.",
    example: <math><msup><mn>3</mn><mn>2</mn></msup><mo>+</mo><mn>1</mn><mo>=</mo><mn>10</mn></math>,
  },
  {
    name: "MathJSON",
    url: "https://epsil.dev/math-json/",
    description: "Store the same expression as structured JSON.",
    example: <code>{'["Add", ["Power", "x", 2], 1]'}</code>,
  },
  {
    name: "Epsil",
    url: "https://epsil.dev/",
    description: "Define functions in a language for scientific computing.",
    example: <code>f(x) = x^2 + 1</code>,
  },
];

export default function Home() {
  return (
    <Layout
      title="Math input for the web"
      description="Add an equation editor to your web app with MathLive. Try an editable mathfield, see its LaTeX output, and explore the developer tools."
    >
      <main className={styles.home}>
        <section className={styles.hero} aria-labelledby="home-title">
          <div className={styles.intro}>
            <div className={styles.brand}>
              <img src="/img/logo.svg" alt="" width="30" height="30" />
              MathLive
            </div>
            <h1 id="home-title">Math input <br />for the web</h1>
            <p>Add an equation editor to your web app with the <code>&lt;math-field&gt;</code> component.</p>
            <Link to="/mathfield/guides/getting-started/" className={styles.getStarted}>
              Get started <span aria-hidden="true">→</span>
            </Link>
          </div>
          <EquationDemo />
        </section>

        <GraphPaperBanner experiment />

        <section className={styles.tools} aria-labelledby="tools-title">
          <h2 id="tools-title">Developer tools</h2>
          <div className={styles.cards}>
            {developerTools.map(({ name, url, description, example }) => (
              <article key={name} className={styles.card}>
                <h3>
                  <Link to={url}>{name}<span aria-hidden="true">→</span></Link>
                </h3>
                <div className={styles.example}>{example}</div>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </Layout>
  );
}
