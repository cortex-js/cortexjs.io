// Advertise the Markdown version of a documentation page.
//
// The llms-txt plugin emits /mcp.md alongside /mcp/. This link also works
// on hosts that don't negotiate content types.

import React from "react";
import Layout from "@theme-original/DocItem/Layout";
import Head from "@docusaurus/Head";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import { useDoc } from "@docusaurus/plugin-content-docs/client";

import { markdownPath } from "@site/plugins/llms-txt/markdown-path";

export default function DocItemLayout(props) {
  const { metadata } = useDoc();
  const { siteConfig } = useDocusaurusContext();

  return (
    <>
      <Head>
        <link
          rel="alternate"
          type="text/markdown"
          href={markdownPath(metadata.permalink, siteConfig.baseUrl)}
        />
      </Head>
      <Layout {...props} />
    </>
  );
}
