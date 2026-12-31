import Icon from "../Icon";
import styles from "./styles.module.css";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import BrowserOnly from "@docusaurus/BrowserOnly";

export default function DocMetadata({ lastUpdated }) {
  const { siteConfig } = useDocusaurusContext();
  return (
    <BrowserOnly>
      {() => {
        const engineVersion =
          siteConfig.customFields?.computeEngineVersion ?? window.ComputeEngine?.version;
        const version = window.MathfieldElement?.version;
        return (
          <>
            {lastUpdated && (
              <p className={styles.version}>
                <Icon name="calendar-days" />
                Last updated {lastUpdated}
              </p>
            )}
            {version && (
              <p className={styles.version}>
                <Icon name="code-branch" />
                MathField <span className={styles.versionNumber}>{version}</span>
              </p>
            )}
            {engineVersion && (
              <p className={styles.version}>
                <Icon name="code-branch" />
                Compute Engine{" "}
                <span className={styles.versionNumber}>
                  {engineVersion}
                </span>
              </p>
            )}
          </>
        );
      }}
    </BrowserOnly>
  );
}