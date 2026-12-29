import React from "react";
import { useCodeBlockContext } from "@docusaurus/theme-common/internal";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import CopyButton from "@theme-original/CodeBlock/Buttons/CopyButton";
import IconExternalLink from "@theme/Icon/ExternalLink";
import { playgroundLink } from "@site/src/components/EpsilPlayground/links";
import styles from "./styles.module.css";

export default function CodeBlockCopyButton(props) {
  const { siteConfig } = useDocusaurusContext();
  const {
    metadata: { language, code, className },
  } = useCodeBlockContext();
  // The landing page uses JSX CodeBlocks outside the Markdown pipeline.
  const canOpen =
    siteConfig.url === "https://epsil.dev" &&
    language === "epsil" &&
    (className.includes("epsil-runnable") ||
      (!className.includes("epsil-fragment") && /^\/\/ ➔ /m.test(code)));

  return (
    <>
      {canOpen && (
        <a
          className={styles.open}
          href={playgroundLink(code)}
          target="_blank"
          rel="noopener noreferrer"
          title="Open in playground"
          aria-label="Open in playground (new tab)"
        >
          <IconExternalLink width={18} height={18} />
        </a>
      )}
      <CopyButton {...props} />
    </>
  );
}
