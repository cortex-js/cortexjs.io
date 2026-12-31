import { visit } from "unist-util-visit";
import { parseExercise } from "./exercise.mjs";

// The upstream documentation tests run these pages' examples individually
// (compute-engine/test/epsil/documentation.test.ts). Other pages mix complete
// programs with fragments, so the button also looks for a result comment.
const independent =
  /\/epsil\/(?:reference\/[^/]+|examples|library|style|for-agents|from-python|from-mathematica)\.md$/;

/**
 * Remark plugin: turn ```epsil-live fenced code blocks into an interactive
 * <EpsilPlayground> element. Plain ```epsil blocks keep their static
 * highlighting and may get an Open in playground action.
 *
 * The block's text becomes the `source` prop. The component is registered
 * globally in `src/theme/MDXComponents.js`, so no per-page import is needed.
 */
export default function epsilPlaygroundRemarkPlugin() {
  return async (tree, file) => {
    const standalone = independent.test(file.path?.replaceAll("\\", "/"));
    const markdown = String(file);
    visit(tree, "code", (node) => {
      if (node.lang === "epsil") {
        const offset = node.position?.start.offset ?? 0;
        const diagnostic = markdown
          .slice(Math.max(0, offset - 128), offset)
          .trimEnd()
          .endsWith("<!-- epsil-test: expect-diagnostics -->");
        const needsHost = /^\s*(?:import|export)\b/m.test(node.value);
        if (diagnostic || needsHost || standalone) {
          node.data ??= {};
          node.data.hProperties ??= {};
          node.data.hProperties.className = [
            "language-epsil",
            diagnostic || needsHost ? "epsil-fragment" : "epsil-runnable",
          ];
        }
        return;
      }
      const exercise = node.lang === "epsil-exercise";
      if (!exercise && node.lang !== "epsil-live") return;

      const source = node.value ?? "";
      // A verified result on the opening fence makes the example readable
      // before the browser has downloaded the Compute Engine.
      const preview = node.meta?.match(/^➔\s+(.+)$/)?.[1].trim();

      if (exercise && !preview) throw new Error("Missing ➔ result for epsil-exercise");
      const props = exercise ? parseExercise(source) : { source };
      const jsxNode = {
        type: "mdxJsxFlowElement",
        name: "EpsilPlayground",
        attributes: Object.entries(props).map(([name, value]) => ({
          type: "mdxJsxAttribute", name, value,
        })),
        children: [],
      };
      if (preview) {
        jsxNode.attributes.push({
          type: "mdxJsxAttribute",
          name: "preview",
          value: preview,
        });
      }

      Object.keys(node).forEach((key) => delete node[key]);
      Object.keys(jsxNode).forEach((key) => (node[key] = jsxNode[key]));
    });
  };
}
