import Layout from "@theme/Layout";
import EpsilWorkbench from "@site/src/components/EpsilWorkbench";

export default function Playground() {
  return (
    <Layout
      title="Playground"
      description="Write, run and debug Epsil programs in your browser."
    >
      <EpsilWorkbench />
    </Layout>
  );
}
