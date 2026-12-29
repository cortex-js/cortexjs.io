---
title: Introduction - Compute Engine
sidebar_label: Introduction
hide_title: true
slug: /compute-engine/
date: Last Modified
description: The Compute Engine is a JavaScript/TypeScript library for symbolic computing and numeric evaluation of mathematical expressions.
sidebar_class_name: "compass-icon"
---

<HeroImage path="/img/hand-gears.jpg" >
# Compute Engine
</HeroImage>

<Intro>
Use the Compute Engine in JavaScript or TypeScript to parse LaTeX, work with
symbolic expressions, and calculate exact or approximate results. It runs in
the browser and in Node.js.
</Intro>

<GraphPaperBanner />

**Try it.** Change the value of `x` in the last line. The first line parses a
polynomial, the second shows its [MathJSON](/math-json/) representation, and
the last substitutes a number and evaluates the result.

```live
const expr = ce.parse("x^2 + 2x + 1");
console.log(expr.json);
console.log(expr.subs({ x: 3 }).evaluate().toString()); // 16
```

## Getting Started

### Node.js or a bundled app

Install the package in your project directory.

```bash
npm install @cortex-js/compute-engine
```

Save this example as `example.mjs` and run `node example.mjs`. The first
result is an exact fraction. The second is a decimal approximation.

```js
import { ComputeEngine } from "@cortex-js/compute-engine";

const ce = new ComputeEngine();
const expr = ce.parse("\\frac{1}{3} + \\frac{1}{3}");
console.log(expr.evaluate().toString()); // 2/3
console.log(expr.N().toString());        // 0.666…
```

### Browser without a build step

Use a module script to import the same class from a CDN. Open the browser
console to see the result.

```html
<script type="module">
  import { ComputeEngine } from "https://esm.run/@cortex-js/compute-engine";

  const ce = new ComputeEngine();
  console.log(ce.parse("e^{i\\pi}").evaluate().toString()); // -1
</script>
```

### Reading the examples

The guides use `ce` for a `ComputeEngine` instance and `expr` for an
expression. The interactive playgrounds provide `ce` for you. When copying
an example into your app, include the import and constructor above.

| If you have… | Use | You get |
| :--- | :--- | :--- |
| A LaTeX string | `ce.parse("x^2")` | An expression |
| [MathJSON](/math-json/) data | `ce.expr(["Power", "x", 2])` | The same expression |
| An expression to store or send | `expr.json` | MathJSON data |
| An expression to display in a [mathfield](https://mathlive.io/mathfield/guides/interacting/) | `expr.latex` | A LaTeX string |
| An expression to inspect in a log | `expr.toString()` | Readable text |

For input that changes as a user types, check
[`expr.isValid`](/compute-engine/guides/expressions/#errors) before calculating.
Then choose whether to [evaluate](/compute-engine/guides/evaluate/),
[simplify](/compute-engine/guides/simplify/), or
[compile](/compute-engine/guides/compiling/) the expression.

<ReadMore path="/compute-engine/demo/">
Try the **interactive demo** <Icon name="chevron-right-bold" />
</ReadMore>

## Free Functions

For a single calculation you can import a function directly. These
functions share a default engine. Use `getDefaultEngine()` to configure it,
or create separate `ComputeEngine` instances when calculations should have
independent symbol assignments.

```js
import { evaluate, simplify, N } from "@cortex-js/compute-engine";

console.log(simplify("x+x+1").toString());  // 2x + 1
console.log(evaluate("2^{11}-1").toString()); // 2047
console.log(N("\\frac{1}{3}").toString());   // 0.333…
```

| Function                               | Purpose                                                        |
| :------------------------------------- | :------------------------------------------------------------- |
| `evaluate(expr \| latex)`                | Evaluate an expression or LaTeX input symbolically.            |
| `N(expr \| latex)`                       | Numerically evaluate an expression or LaTeX input.             |
| `simplify(expr \| latex)`                | Simplify an expression or LaTeX input.                         |
| `assign(id, value)` / `assign(record)` | Assign one symbol value or many at once.                       |
| `expand(expr \| latex)`                  | Expand distributively at the top level (`Expression \| null`). |
| `expandAll(expr \| latex)`               | Expand distributively recursively (`Expression \| null`).      |
| `factor(expr \| latex)`                  | Factor an expression.                                          |
| `solve(expr \| latex, vars?)`            | Solve equations/systems (returns solve result variants).       |
| `compile(expr \| latex, options?)`       | Compile to a target language with `CompilationResult`.         |
| `parse(latex)`                         | Parse a LaTeX string into an `Expression`.                     |

The free functions also accept a looser math syntax. For instance,
`N("(1+sqrt(5))/2")` approximates the golden ratio. With `ce.parse()`,
use the LaTeX spelling `ce.parse("(1+\\sqrt{5})/2")`.

```live
console.log(N("(1+sqrt(5))/2").toString());
console.log(expand("(a+b)^2").toString());
```

## Finding an Engine Loaded by the Page

**To find a Compute Engine that the page has already loaded**, without
importing it yourself, read the global slot
`Symbol.for("io.cortexjs.compute-engine")`. This is for a component, such as a
web component in its own bundle, that must work with a copy of the Compute
Engine loaded by the page. When the main entry point
(`@cortex-js/compute-engine`) loads, it stores an object in this slot:

```js
const global = globalThis[Symbol.for("io.cortexjs.compute-engine")];
if (global?.ComputeEngine) {
  const ce = new global.ComputeEngine();
  console.log(global.version, ce.parse("1+1").evaluate().toString());
}
```

The object holds `ComputeEngine` (the class), `version`, `LatexSyntax`,
`LATEX_DICTIONARY`, `compile`, `canCompile`, `functionLiteralKey`,
`createDocumentEnvironment`, the type guards (`isExpression`, `isNumber`,
`isSymbol`, `isFunction`, `isString`, `isCharacter`, `isTensor`,
`isDictionary`, `isObject`, `isMutableArray`, `isCollection`,
`isIndexedCollection`), the helpers `numericValue` and `sym`, and
`mapsEveryOperand`, which tells whether an operator definition maps over every
collection operand. Its TypeScript type is
`ComputeEngineGlobal`. The type guards test the structure of an expression,
so they work on an expression made by another copy of the bundle.

The contract is additive: a later version can add a member, but a member keeps
its meaning and is not removed. Test each member before you use it, since an
older version can lack a newer one. When several copies load, the last one to
load owns the slot. The main entry point and the Epsil entry point
(`/epsil`) store it; `/core` and the other entry points do not.



## MathJSON Standard Library

The [standard library](/compute-engine/standard-library/) defines the
functions and symbols available to an engine. Browse the
[reference by topic](/library/), then expand **MathJSON** under an entry
to see how to represent it in JavaScript.

For example, look up [arithmetic](/reference/arithmetic/) for `Add` and
`Multiply`, [calculus](/reference/calculus/) for `D` and `Integrate`, or
[collections](/reference/collections/) for `List` and `Map`.

<ReadMore path="/compute-engine/guides/augmenting/">
Add your own **functions and symbols** <Icon name="chevron-right-bold" />
</ReadMore>

<ReadMore path="/compute-engine/guides/latex-syntax/">
Customize **LaTeX parsing and serialization** <Icon name="chevron-right-bold" />
</ReadMore>
