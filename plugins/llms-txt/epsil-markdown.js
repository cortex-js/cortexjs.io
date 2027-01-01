import { parseExercise } from "../epsil-playground/exercise.mjs";
import { plotLink } from "../../src/components/GraphPaperLink/plots.mjs";

// Keep the authors' Markdown (including LaTeX, tables and code) rather than
// reconstructing it from highlighted HTML. Render the small vocabulary of
// components used by the Epsil and Compute Engine docs as static equivalents.
const inlineCode = (value) => value.includes("`") ? "`` " + value + " ``" : "`" + value + "`";

function mathJsonLabel(_, name, commands) {
  const latex = commands ? JSON.parse(commands) : [];
  return (
    "**MathJSON** " +
    inlineCode(name) +
    (latex.length ? " · **LaTeX** " + latex.map(inlineCode).join(", ") : "")
  );
}

function codeBlock(block) {
  // Preserve the program verbatim, with the verified result outside the
  // fence so copying the program doesn't copy an output line into the input.
  return block.replace(
    /^([ \t]*)(`{3,}|~{3,})(epsil-live|epsil-exercise|live)\b([^\n]*)\n([\s\S]*)$/,
    (_, indent, marker, language, meta, rest) => {
      const expected = meta.match(/^\s*➔\s+(.+)/)?.[1];
      if (language === "epsil-exercise") {
        const { source, hint, solution } = parseExercise(rest.slice(0, rest.lastIndexOf(marker)));
        const program = (code) => marker + "epsil\n" + code + "\n" + marker;
        return [program(source), "**Hint** " + hint, "**One solution**", program(solution),
          "Expected result " + inlineCode(expected)].join("\n\n");
      }
      // A live JS example may supply the DOM on which it operates.
      if (language === "live" && rest.startsWith(":::html\n"))
        return (
          indent +
          marker +
          "html\n" +
          rest
            .slice(":::html\n".length)
            .replace("\n:::js\n", "\n" + marker + "\n\n" + marker + "js\n")
        );
      return (
        indent +
        marker +
        (language === "live" ? "js" : "epsil") +
        "\n" +
        rest +
        (expected ? "\n\nExpected result " + inlineCode(expected) : "")
      );
    },
  );
}

export function epsilMarkdown(markdown, url) {
  // The demo is implemented entirely in React. The math-json page also
  // defines a widget before its opening heading. Keep the article, not the
  // component definitions.
  const route = new URL(url).pathname;
  if (route === "/compute-engine/demo/" && markdown.includes("<ComputeEngineDemo/>")) {
    return [
      "[Open the interactive Compute Engine demo](" +
        url +
        ") to edit a formula and inspect the result.",
      "For example, create a fraction from MathJSON to see its canonical form.",
      '```js\nimport { ComputeEngine } from "@cortex-js/compute-engine";\nconst ce = new ComputeEngine();\nconsole.log(ce.expr(["Divide", 165, 315]).json); // ["Rational", 11, 21]\n```',
    ].join("\n\n");
  }
  if (route === "/math-json/" && markdown.includes("export function MathJSONOutput")) {
    const start = markdown.indexOf("<HeroImage");
    if (start === -1) throw new Error("Missing MathJSON article after widget");
    markdown = markdown.slice(start);
  }

  // Protect code spans and fences before transforming prose. An example may
  // itself contain JSX, imports, a comment or a Markdown link.
  const saved = [];
  const protect = (value) => "\0" + (saved.push(value) - 1) + "\0";
  const text = markdown
    .replace(/^([ \t]*)(`{3,}|~{3,})[^\n]*\n[\s\S]*?^\1\2[ \t]*$/gm, (block) =>
      protect(codeBlock(block)),
    )
    .replace(/(?<!`)(`+)(?!`)(?:[^\n]|\n(?!\n))*?(?<!`)\1(?!`)/g, protect)
    .replace(/^import .+ from ['"]@site\/[^'"]+['"];?[ \t]*$/gm, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/^<MathJson name="([^"]+)"(?: latex={(\[.*\])})?\s*\/?>/gm, mathJsonLabel)
    .replace(/<\/MathJson>/g, "")
    .replace(/<\/?(?:Intro|MemberCard|ChangeLog|HeroImage|ErrorBoundary)\b[^>]*>/g, "")
    .replace(/<GraphPaperBanner\s*\/>/g, "[Graph Paper](https://graph-paper.io/)")
    .replace(
      /<GraphPaperLink topic="([^"]+)">([^<]+)<\/GraphPaperLink>/g,
      (_, topic, label) => `[${label.trim()}](${plotLink(url, topic)})`,
    )
    .replace(
      /<PendulumWave\s*\/>/g,
      "[See the pendulums in motion](" + url + "#build-a-pendulum-wave)",
    )
    .replace(/<CollatzPath\s*\/>/g, "[Explore the interactive Collatz plot](" + url + ")")
    .replace(/<PipelineDiagram\s*\/>/g, "[Explore the interactive pipeline diagram](" + url + ")")
    .replace(
      /<CurveFit\s*\/>/g,
      "The least-squares line is flat at 5.8 m. The quadratic peaks at 10.66 m after 2 seconds. [Compare the fits](" +
        url +
        "#curve-fit)",
    )
    .replace(
      /<MathJSONOutput>.*?<\/MathJSONOutput>/g,
      "[Try the interactive MathJSON converter](" + url + ")",
    )
    .replace(/<Icon [^>]*\/>/g, "")
    .replace(/<Latex value="([^"]*)"\s*\/>/g, (_, latex) => "$" + latex.trim() + "$")
    .replace(/<strong>(.*?)<\/strong>/g, "**$1**")
    .replace(/<code>(.*?)<\/code>/g, (_, code) => inlineCode(code))
    .replace(
      /<(?:ReadMore path|a href)\s*=\s*"([^"]+)"[^>]*>([\s\S]*?)<\/(?:ReadMore|a)>/g,
      (_, href, label) => "[" + label.trim().replace(/\s+/g, " ") + "](" + href + ")",
    )
    // Keep the actual color values from the swatches and palette arrays.
    .replace(/<div style={{[^>\n]*backgroundColor: '(#[\da-f]+)'[^>\n]*}}><\/div>/gi, "$1")
    .replace(/\{(\['#[^\n]*?'\])\.map\(c => <div [^>]*\/>\)}/g, (_, colors) =>
      colors.match(/#[\da-f]+/gi).join(", "),
    )
    .replace(/<\/?(?:div|small|big|kbd|sub)\b[^>]*>/g, "")
    .replace(/<br\s*\/?>/g, " ")
    .replace(/<hr\s*\/>/g, "\n---\n")
    .replace(
      /^:::(\w+)(?:\[([^\]]+)\])?[ \t]*$/gm,
      (_, kind, title) => "**" + (title || kind.toUpperCase()) + "**\n",
    )
    .replace(/^:::info[ \t]+/gm, "")
    .replace(/^:::[ \t]*$/gm, "")
    .replace(/^(#{1,6} .+?)\s+\{#[^\s}]+\}[ \t]*$/gm, "$1")
    // Section links must work from the combined bundle and downloaded skills.
    .replace(
      /\]\((\/(?!\/)|#)([^)\s]*)\)/g,
      (_, start, rest) => "](" + new URL(start + rest, url).href + ")",
    )
    .replace(/^[ \t]+$/gm, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  return text.replace(/\0(\d+)\0/g, (_, index) => saved[index]);
}
