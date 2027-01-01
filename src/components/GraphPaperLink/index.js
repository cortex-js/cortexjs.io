import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import { mathfieldPlot, plotLink } from "./plots.mjs";
import styles from "./styles.module.css";

export default function GraphPaperLink({ topic, latex, children }) {
  const { siteConfig } = useDocusaurusContext();
  const plot = latex === undefined ? undefined : mathfieldPlot(latex);
  const href = plotLink(siteConfig.url, topic, plot);
  if (!href) {
    return (
      <span className={styles.hint}>
        {plot
          ? "Shorten the formula to open it in Graph Paper."
          : "Enter a function such as y = x² to open it in Graph Paper."}
      </span>
    );
  }
  return (
    <span className={styles.action}>
      {children}
      <a href={href} target="_blank" rel="noopener noreferrer">
        Open in Graph Paper <span aria-hidden="true">↗</span>
      </a>
    </span>
  );
}
