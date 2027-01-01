import Layout from "@theme/Layout";
import { useLocation } from "@docusaurus/router";
import EpsilWorkbench from "@site/src/components/EpsilWorkbench";

export default function Playground() {
  const { hash } = useLocation();
  return (
    <Layout
      noFooter
      title="Playground"
      description="Write, run and debug Epsil programs in your browser."
    >
      <EpsilWorkbench key={hash} />
    </Layout>
  );
}
