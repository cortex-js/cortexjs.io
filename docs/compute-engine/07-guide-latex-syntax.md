---
title: Parsing and Serializing LaTeX
sidebar_label: LaTeX Syntax
description: Parse LaTeX into expressions, customize the dictionary of recognized commands and control how expressions are written back to LaTeX.
slug: /compute-engine/guides/latex-syntax/
date: Last Modified
---

<Intro>
The Compute Engine manipulates MathJSON expressions. It can also convert LaTeX strings to
MathJSON expressions (**parsing**) and output MathJSON expressions as LaTeX
string (**serializing**)
</Intro>

:::info[Note]
In this documentation, functions such as `ce.expr()` and `ce.parse()` require a
`ComputeEngine` instance which is denoted by a `ce.` prefix.<br/>Functions that
apply to an expression, such as `expr.simplify()` are denoted with an
`expr.` prefix.
:::

**To create a new instance of the Compute Engine**, use the
`new ComputeEngine()` constructor. When using the full package, LaTeX support
is included automatically.

```javascript
import { ComputeEngine } from '@cortex-js/compute-engine';
const ce = new ComputeEngine();
```

If you are using only the `core` sub-path, inject a `LatexSyntax` instance to
enable LaTeX parsing and serialization:

```javascript
import { ComputeEngine } from '@cortex-js/compute-engine/core';
import { LatexSyntax } from '@cortex-js/compute-engine/latex-syntax';

const ce = new ComputeEngine({ latexSyntax: new LatexSyntax() });
```

Without a `LatexSyntax`, calling `ce.parse()`, `.latex`, or `.toLatex()` will
throw an error. MathJSON operations (`ce.expr()`, `.json`, `.evaluate()`, etc.)
work without it.

<hr/>

**To parse input from a [MathLive mathfield](https://mathlive.io/mathfield/)**,
pass its `value` property to `ce.parse()`. Read `.json` on the result for
MathJSON, or `.latex` to return a formula to the editor.

```js
import { MathfieldElement } from "mathlive";
import { ComputeEngine } from "@cortex-js/compute-engine";

const ce = new ComputeEngine();
MathfieldElement.computeEngine = ce;
const mf = document.querySelector("math-field");
mf.addEventListener("input", () => {
  const expr = ce.parse(mf.value);
  if (expr.isValid) console.log(expr.json);
});
```

The assignment to `MathfieldElement.computeEngine` makes your engine
available to all mathfields on this page.

<ReadMore path="https://mathlive.io/mathfield/guides/interacting/#using-a-mathfield-with-the-compute-engine">
Read and evaluate **mathfield input** <Icon name="chevron-right-bold" />
</ReadMore>

<hr/>

**To parse a LaTeX string as a MathJSON expression**, call the `ce.parse()`
function.

```javascript
console.log(ce.parse("5x + 1").json);
// ➔  ["Add", ["Multiply", 5, "x"], 1]
```

By default, `ce.parse()` returns a
[canonical expression](/compute-engine/guides/canonical-form/). To get a
non-canonical expression instead, use the `{form: 'raw'}` option: The
non-canonical form is closer to the literal LaTeX input.

```js
ce.parse("\\frac{7}{-4}").json;
// ➔  ["Rational", -7, 4]

ce.parse("\\frac{7}{-4}", { form: 'raw' }).json;
// ➔  ["Divide", 7, -4]
```

## The Compute Engine Natural Parser

Unlike a programming language, mathematical notation is surprisingly ambiguous
and full of idiosyncrasies. Mathematicians frequently invent new notations, or
have their own preferences to represent even common concepts.


The Compute Engine Natural Parser interprets expressions using the notation you
are already familiar with. Write as you would on a blackboard, and get back a
semantic representation as an expression ready to be processed.

| LaTeX | MathJSON      |
| :--- | :--- |
| <big>$$ \sin 3t + \cos 2t $$ </big><br/>`\sin 3t + \cos 2t`     | `["Add", ["Sin", ["Multiply", 3, "t"]], ["Cos", ["Multiply", 2, "t"]]]` |
| <big>$$ \int \frac{dx}{x} $$</big><br/>`\int \frac{dx}{x}`     | `["Integrate", ["Divide", 1, "x"], "x"]` |
| <big>$$ 123.4(567) $$ </big><br/>`123.4(567)` | `["Rational", 45679, 370]`   |
| <big>$$ 123.4\overline{567} $$ </big><br/>`123.4\overline{567}` | `["Rational", 45679, 370]`  |
| <big>$$ \vert a+\vert b\vert+c\vert $$ </big><br/>`\|a+\|b\|+c\| `   | `["Abs", ["Add", "a", ["Abs", "b"], "c"]]` |
| <big>$$ \vert\vert a\vert\vert+\vert b\vert $$ </big><br/>`\|\|a\|\|+\|b\|`   | `["Add", ["Norm", "a"], ["Abs", "b"]]` |

The Compute Engine Natural Parser will apply maximum effort to parse the input
string as LaTeX, even if it includes errors. If errors are encountered, the
resulting expression will have its `expr.isValid` property set to `false`. An
`["Error"]` expression will be produced where a problem was encountered. To get
the list of all the errors in an expression, use `expr.errors` which will return
an array of `["Error"]` expressions.

Common LaTeX variations are also accepted even when not strictly necessary. For
example, a one-sided delimiter group written with a TeX *null delimiter* —
`\sin\left(x\right.` — parses the same as a closed `\sin\left(x\right)` group.

<ReadMore path="/compute-engine/guides/expressions/#errors" > 
Read more about the **errors** that can be returned. <Icon name="chevron-right-bold" />
</ReadMore>

### Symbol Types and Ambiguous Applications

The meaning of `f(x)` depends on what `f` represents. Declare known symbols
before parsing expressions that use them:

```js
ce.declare('f', '(real) -> real');
ce.declare('a', 'real');
ce.declare('L', 'list<real>');

ce.parse('f(x)').json;   // ["f", "x"]
ce.parse('a(x+1)').json; // ["Multiply", "a", ["Add", "x", 1]]
```

A name written in parentheses is a factor, not the head of a function
application: `(k)(x - 1)` is `k·(x - 1)`, `(a)(b)` is `a·b` and `(k)(x, y)` is
`k·(x, y)`. Only a name that the library or a declaration defines as a function
keeps the application reading: `(\sin)(x)` is `sin(x)`, and `(f)(3)` is `f(3)`
when `f` is declared a function. A function type that the engine only inferred
(`ce.infer()` of an `f(x)`) does not count.

```js
ce.parse('(k)(x-1)').json;  // ["Multiply", "k", ["Add", "x", -1]]
ce.parse('(\\sin)(x)').json; // ["Sin", "x"]
ce.parse('(f)(3)^2').json;  // ["Power", ["f", 3], 2], with f declared as above
```

Declarations also affect subscript parsing: a subscript can index a known
collection rather than form a new symbol name. If a host discovers types after
an initial parse, it should reparse the authored source under the final
declarations. Reboxing an already chosen MathJSON structure cannot recover the
original ambiguity.

The same rule applies when a name changes from a function to a number. A
function body that was parsed while `a` was a function keeps the call `a(t+1)`.
After `a` gets a number, that call is an error. Parse the definition again to
get the product:

```js
ce.parse('a(x) := x^2').evaluate();
ce.parse('h(t) := a(t+1)').evaluate();
ce.parse('h(1)').evaluate().json;  // 4

ce.assign('a', 3);
ce.parse('h(1)').evaluate().json;
// ["Error", ["ErrorCode", "'incompatible-type'", "'function'", "'3'"], "'3'"]

ce.parse('h(t) := a(t+1)').evaluate();  // parsed again: a(t+1) is a product
ce.parse('h(1)').evaluate().json;  // 6
```

Use `resolveSymbol(name)` to supply facts held outside the engine:

```js
ce.latexOptions = {
  ...ce.latexOptions,
  resolveSymbol: (name) => name === 'g' ? { type: 'function' } : undefined,
};
```

Explicit declarations and lexical parameters take precedence, including an
explicit `unknown` declaration. Inferred, unassigned guesses can yield to the
handler. Answers must be stable within a parse. The returned boxed expression
retains these facts for deferred canonicalization without declaring them in the
caller's scope; exporting only its MathJSON does not export that type environment.

Use `resolveApplication(context)` for a notation policy that varies by
occurrence. It runs only when declarations and symbol facts have not settled the
parenthesized head. Return `'apply'`, `'multiply'`, or `undefined` to keep the
engine's default reading:

```js
const raw = ce.parse('u(x+1)', {
  form: 'raw',
  resolveApplication: ({ head }) => head === 'u' ? 'multiply' : undefined,
});
raw.canonical.json; // ["Multiply", "u", ["Add", "x", 1]]
```

The context contains the head, parsed arguments, source offsets, and enclosing
operators with one-based operand indices. A host can therefore distinguish a
complete definition head from an occurrence inside its body. Offsets refer to
the normalized LaTeX input. Explicit application decisions are encoded in raw
MathJSON and survive later canonicalization or JSON transport; they do not
declare the symbol. Both handlers can be set per parse or on `ce.latexOptions`.

### Notations Read by the Type of Their Operand

Some notations have two common meanings. The parser picks one from the
declared type of the operand, and keeps the other reading for every other
operand:

| LaTeX | Operand | MathJSON |
| :--- | :--- | :--- |
| `\bar{z}` | not a list | `["Conjugate", "z"]`, as `\overline{z}` |
| `\bar{L}`, `\bar{[1, 2, 3]}` | a list, a vector or a tuple; a list literal | `["Mean", "L"]` |
| `\mathbb{P}(A)` | | `["P_doublestruck", "A"]`, a function application |
| `\mathbb{P}` | | `"Primes"`, the set of prime numbers |
| `\mathbb{E}[X]` | | `["E_doublestruck", "X"]`, as `\mathbb{E}(X)` |
| `S^c`, `S^{c}`, `\overline{S}` | a set | `["Complement", "S"]` |
| `B^c`, `\overline{B}` | not a set | `["Power", "B", "c"]`, `["Conjugate", "B"]` |
| `\text{Var}(X)` | | `["Var", "X"]`, as `\operatorname{Var}(X)` |
| `\mathbf{u} \cdot \mathbf{v}` | two bold symbols declared as vectors | `["Dot", "u_bold", "v_bold"]` |
| `\mathbf{u} \cdot \mathbf{v}` | other symbols | `["Multiply", "u_bold", "v_bold"]` |

A set is a symbol declared as a set, a number set such as `\mathbb{Q}`, or a
set expression such as `(A \cup B)^c`. A braced number set that has a closure,
`\overline{\mathbb{R}}`, keeps the conjugate reading. A word in `\text{…}`
is the name of a function only when it starts with an uppercase letter
(`\text{Var}`, `\text{Area}`) and the `(` follows it directly. It keeps the
text reading when it starts with a lowercase letter (`\text{when}`,
`\text{sin}`), when it is a keyword, when the parser reads it as a function of
its own, when it names an operator of the library (`\text{If}`, `\text{Hold}`),
when it is declared as a value that is not a function, or when any space
comes before the `(` (`\text{Var} (X)`, `\text{Speed}\ (\mathrm{m/s})`,
`\text{Area}~(x)`). The call reading needs a ComputeEngine: a `LatexSyntax`
parser with no engine cannot tell a library operator from a function of
yours, and keeps the text reading for every word.

The type is the one known when the LaTeX is parsed. A list bound earlier in
the same parse, as in `x \coloneq [1, 2, 3]; \bar{x}`, has no type yet, so
`\bar{x}` reads as `["Conjugate", "x"]`. Declare `x` before the parse, or write
`\operatorname{mean}(x)`.

```js
ce.declare('L', 'list<real>');
ce.declare('S', 'set<real>');
ce.declare('u_bold', 'vector');
ce.declare('v_bold', 'vector');

ce.parse('\\bar{z}').json;     // ["Conjugate", "z"]
ce.parse('\\bar{L}').json;     // ["Mean", "L"]
ce.parse('S^c').json;          // ["Complement", "S"]
ce.parse('\\mathbb{P}(A)').json; // ["P_doublestruck", "A"]
ce.parse('\\mathbf{u} \\cdot \\mathbf{v}').json; // ["Dot", "u_bold", "v_bold"]
```

A `\log` with no subscript is the common logarithm, `["Log", "x"]`. The parse
option `bareLogBase: "e"` reads it as the natural logarithm, as `\ln`; see
[Other Parsing Options](#other-parsing-options).

### Geometry Notation

Geometry commands parse to **inert structural heads**: they capture the notation
without prescribing a computation, so they evaluate to themselves.

| LaTeX | MathJSON |
| :--- | :--- |
| `AB \parallel CD` | `["Parallel", ["Multiply", "A", "B"], ["Multiply", "C", "D"]]` |
| `AB \perp CD`     | `["Perpendicular", ["Multiply", "A", "B"], ["Multiply", "C", "D"]]` |
| `\angle ABC`      | `["Angle", "A", "B", "C"]` |
| `\varangle ABC`   | `["Angle", "A", "B", "C"]` |
| `\triangle ABC`   | `["Triangle", "A", "B", "C"]` |
| `\widehat{AB}`    | `["Arc", "A", "B"]` |
| `\vec{AB}`        | `["OverVector", "A", "B"]` |
| `\overrightarrow{AB}` | `["OverRightArrow", "A", "B"]` |

A run of symbols under `\vec`, `\overrightarrow`, `\overleftarrow` or
`\overleftrightarrow` gives one operand for each point. Only symbols spread:
`\vec{2x}` is `["OverVector", ["Multiply", 2, "x"]]`.

### Scripts on the Left of a Base

Scripts before a base parse to the inert head `Prescript(base, sub, sup)`,
with `Nothing` for a missing script. The base keeps its own scripts.

| LaTeX | MathJSON |
| :--- | :--- |
| `{}^{14}_{6}C` | `["Prescript", "C", 6, 14]` |
| `{}_nC_k`      | `["Prescript", "C_k", "n", "Nothing"]` |
| `_p^qx_r^s`    | `["Prescript", ["Power", "x_r", "s"], "p", "q"]` |

The scripts start the input or a group, or follow an opening bracket, a
separator (`,`, `;`, `&`, `\\`) or an empty group `{}`. After an operator, a script belongs to the
operator, as in TeX (`M \otimes_R N`), so write `a+{}_nC_k`. After an
operand, `{}_n` is a subscript of that operand: `a{}_nx` is
`["Multiply", "a_n", "x"]`. Write `a\cdot{}_nx` for the product of `a` and
`Prescript(x, n, Nothing)`.

### Notation Changes

These parsing rules changed recently and may affect existing input:

- **`\parallel`** is now the geometric relation `Parallel` (as shown above),
  consistent with `\perp` → `Perpendicular`. For logical disjunction, use `\lor`
  or `\vee`, which parse to `Or` (unchanged).
- **`\rightarrow`** is now the mapping arrow `To` (matching `\to`), so
  `f: \mathbb{R} \rightarrow \mathbb{R}` reads as a function signature. For
  logical implication, use `\Rightarrow`, `\implies` or `\Longrightarrow`, which
  parse to `Implies` (unchanged).
- **`\text{...}`** that names a unit is a unit only after a number or as an
  operand of a product, a quotient, a power or a root (`5\,\text{A}`,
  `\text{V}/\sqrt{\text{Hz}}`). Elsewhere it is a string, so
  `\{\text{A}, \text{B}, \text{C}\}` is a set of strings. Write `\mathrm{...}`
  for a unit by itself. [Unit aliases](/compute-engine/guides/units/#english-unit-words)
  include `mph` for miles per hour and `rpm` for turns per minute.
  For example, `2\text{rpm}` has the unit `turn/min`.
  To write a variable with the same name, use `\operatorname{rpm}`.
  The serializer uses this spelling for variables named after multi-letter
  unit aliases.
- **`\psi^{(m)}(z)`** is the polygamma function `PolyGamma`, and **`\Phi`**
  with three arguments, `\Phi(z, s, a)`, is the Lerch transcendent `LerchPhi`.
  `\psi(z)` and `\Phi(x)` are still applications of the functions `psi` and
  `Phi`, and a declaration of `psi` or `Phi` keeps its own reading.
- **`\varphi`** is the constant `GoldenRatio`, **`\gamma`** is `EulerGamma`,
  **`\zeta`** is the function `Zeta` and **`\delta_1`** is a `KroneckerDelta`,
  unless you declare or assign a symbol with the name of the command: after
  `ce.assign("varphi", 0.3)`, `\varphi` is `varphi`, and after
  `ce.assign("gamma_1", 2)`, `\gamma_1` is `gamma_1`. The library names are then
  `\operatorname{GoldenRatio}`, `\operatorname{EulerGamma}` and
  `\operatorname{Zeta}`. When `zeta` is a number, `\zeta(2)` is a product.
  A bare `\pi` is always the constant `Pi`. The `latex` property uses the
  library names in the same cases, so that the LaTeX reads back as the same
  expression: `ce.box("GoldenRatio").latex` is `\varphi`, and
  `\operatorname{GoldenRatio}` when `varphi` is declared.

```javascript
ce.parse("x \\rightarrow y").json;
// ➔ ["To", "x", "y"]

ce.parse("P \\implies Q").json;
// ➔ ["Implies", "P", "Q"]

ce.parse("\\{\\text{A}, \\text{B}, \\text{C}\\}").json;
// ➔ ["Set", "'C'", "'B'", "'A'"]

ce.parse("\\psi^{(1)}(1)").json;
// ➔ ["PolyGamma", 1, 1]

ce.parse("\\Phi(z, s, a)").json;
// ➔ ["LerchPhi", "z", "s", "a"]
```

### Based Numerals

A numeral with an **integer-literal subscript base**, e.g. `10111_2` or
`2748_{16}`, parses to a numeric [`BaseForm`](/compute-engine/reference/strings/#baseform),
so arithmetic on based numerals works:

```javascript
ce.parse("10111_2").json;
// ➔ ["BaseForm", 23, 2]

ce.parse("1011_2 \\cdot 101_2").evaluate();
// ➔ 55
```

The guard is strict: every digit must be valid for the base (`19_2` stays an
inert `Subscript`), and a subscripted symbol (`x_2`) is unchanged. A **symbol**
subscript base (e.g. `161_b`) parses to `BaseForm` of the digit polynomial in
that base, so base equations solve symbolically. See
[`BaseForm`](/compute-engine/reference/strings/#baseform) for details.

A numeral with a **letter digit** (a base above 10, up to 36) is written as
text with the base as a subscript. It parses to the number, and a `BaseForm`
with a letter digit is serialized in this form:

```javascript
ce.parse("\\text{2a}_{16}").json;
// ➔ 42

ce.box(["BaseForm", 42, 16]).latex;
// ➔ \text{2a}_{16}
```

### Repeating Decimals

A repeating-decimal literal — vinculum (`0.\overline{3}`), dots
(`0.\overset{.}{1}4285\overset{.}{7}`), parenthetical (`1.54(2345)`), or arc
(`0.\wideparen{142857}`) notation — boxes directly to the exact `Rational` it
represents:

```javascript
ce.parse("0.\\overline{3}").json;
// ➔ ["Rational", 1, 3]

ce.parse("1.54(2345)").json;
// ➔ ["Rational", 1542191, 999900]
```

The MathJSON shorthand `{num: "0.(3)"}` is handled the same way.

### Elliptical Notation

An `Add` or `Multiply` written with an **ellipsis** (`\dots`, which parses to the
`ContinuationPlaceholder` symbol) is a notational pattern, not an arithmetic one.
It keeps its operands in source order, and `evaluate()`, `N()`, and `simplify()`
return it unchanged — no numeric terms are folded across the ellipsis:

```javascript
ce.parse("1 + 2 + \\dots + n").json;
// ➔ ["Add", 1, 2, "ContinuationPlaceholder", "n"]

ce.parse("2 \\cdot 4 \\cdot \\dots \\cdot 2n").json;
// ➔ ["Multiply", 2, 4, "ContinuationPlaceholder", ["Multiply", 2, "n"]]
```

Subtraction-spelled ellipses (`1 - 2 + 4 - \dots + x`) stay inert too, and such
products round-trip through LaTeX (an explicit `\times` is emitted around the
ellipsis). To turn elliptical notation into a formal `Sum` or `Product`, use the
[`Interpret`](/compute-engine/reference/arithmetic/#interpret) operator. A
sequence written with braces, `\{a_n\}_{n=1}^{\infty}`, parses to the inert
[`IndexedSequence`](/compute-engine/reference/collections/#indexedsequence) head.

### Extremum over a Set or a Range

A subscript under `\max`, `\min`, `\sup` or `\inf` gives the values the
extremum is taken over. The body is a function of the index, applied to each
element with `Map`:

| LaTeX | Set |
| :--- | :--- |
| `\max_{x \in S} f` | `S` |
| `\max_{x \in S, x > 1} f` | `["Filter", "S", ["Function", ["Greater", "x", 1], "x"]]` |
| `\max_{i=1}^{n} f`, `\max_{i=1..n} f` | `["Range", 1, "n", 1]` |
| `\max_{1 \le i \le n} f` | `["Range", 1, "n", 1]`, for the index names `i`, `j`, `k`, `m` and `n` only |

```javascript
ce.parse("\\max_{1 \\le i \\le 3} i").json;
// ➔ ["Max", ["Map", ["Function", "i", "i"], ["Range", 1, 3, 1]]]

ce.parse("\\max_{1 \\le i \\le 3} i").evaluate().json;
// ➔ 3
```

An inequality is a range of integers only when the index is named `i`, `j`,
`k`, `m` or `n`. With another name it is an `expected-set-membership` error,
because `\sup_{0 \le x \le 1} x(1-x)` is usually over the real interval, and
the integers 0 and 1 would give a wrong value. The name alone decides:
`\sup_{0 \le n \le 1} n(1-n)` is over the integers 0 and 1, and evaluates to
`0`, not to the supremum `1/4` over the real interval. An inequality with one
bound, such as `\min_{i \le n} a_i`, is an error too: write `\min_{i=1}^{n}
a_i`.

### A stored formula in a derivative, an integral or a limit

In LaTeX, a derivative, an integral or a limit names its variable.
Write the differential when integrating a formula. Without it the engine
expects a function. For example, `\int_0^1 \sin x` gives a type error
and keeps both bounds in the diagnostic. Include `dx` to integrate
the formula with respect to `x`.

`\frac{d}{dx} x^3` is the derivative of the formula `x^3` in the variable `x`:

```js
ce.parse('\\frac{d}{dx} x^3', { form: 'raw' }).json;
// ➔ ["D", ["Power", "x", 3], "x"]
```

An `x` in a formula that a name holds is the variable too. A function of `x` gives
the same results:

```js
ce.parse('p := x^2').evaluate();
ce.parse('\\frac{d}{dx} p').evaluate().print();
// ➔ 2x
ce.parse('\\int_0^1 p \\,dx').evaluate().print();
// ➔ 1/3
ce.parse('\\lim_{x \\to 3} p').evaluate().print();
// ➔ 9

ce.parse('q(x) := x^2').evaluate();
ce.parse('\\frac{d}{dx} q(x)').evaluate().print();
// ➔ 2x
ce.parse('\\int_0^1 q(x) \\,dx').evaluate().print();
// ➔ 1/3
ce.parse('\\lim_{x \\to 3} q(x)').evaluate().print();
// ➔ 9
```

Parentheses around the name, as in `\frac{\mathrm{d}\left(p\right)}{\mathrm{d}x}`,
do not change the result.

A function supplied with a variable is called at that variable. With
`q` as defined above, both `["D", "q", "x"]` and
`["D", ["Function", ["Power", "t", 2], "t"], "x"]` give `2x`.

The MathJSON forms with a variable, such as `["D", "p", "x"]`, give the same
results. In a function that you write, `["Function", "p", "x"]`, the parameter is
not the `x` of `p`, so the derivative of that function is `0`.

### Evaluation at a point

When a bar follows a formula, name the variable on the bar.
`\left.\left(x^2\right)\right|_{x=1}^{3}` gives 8. The engine evaluates
the square at 3 and subtracts its value at 1. With only numbers on the
bar, the operand must be a function. The engine never chooses a variable
from the names in the formula.

### Notation Recoveries

The parser applies maximum effort to recover common notation that would
otherwise error:

| LaTeX | MathJSON | Note |
| :--- | :--- | :--- |
| `13^{\text{th}}` | `13` | Ordinal superscripts (`st`/`nd`/`rd`/`th`) devolve to the base number |
| `x^{}`, `x_{}`, `\alpha_{}` | `x`, `x`, `alpha` | Empty scripts are dropped |
| `1{,}000` | `1000` | The `{,}` thin-separator thousands idiom (between digits) |
| `\cancel{x}`, `\bcancel{x}`, `\xcancel{x}` | `x` | Unwrap to their body |
| `\cancelto{4}{72}` | `4` | Parses to the replacement value |
| `d \not= 0` | `["NotEqual", "d", 0]` | `\not`-prefixed relations compose into the negated relation |
| `a \not\in B` | `["NotElement", "a", "B"]` | |
| `a \not\le b` | `["Not", ["LessEqual", "a", "b"]]` | Relations without a dedicated negated head wrap in `Not(…)` |
| `\pmod{7}` | `["Mod", …, 7]` | Standalone `\pmod` places the modulus as the second argument of `Mod` |
| `\sin a'` | `["Sin", ["Prime", "a"]]` | Primed variables type-check as arguments |

A bare `\equiv` (or the `≡` character) parses as
[`IdenticallyEqual`](/compute-engine/reference/core/#identicallyequal); it is a
congruence, `Congruent`, only when followed by `\pmod n`. `\not\equiv`
(optionally with a trailing `\pmod n`) negates a congruence, and a
chain of congruence steps such as
`3^{27}\equiv 3^7\pmod{100}\equiv 87\pmod{100}` folds into a conjunction of the
adjacent steps.

Note that when a European `decimalSeparator: '{,}'` is configured, that
convention takes precedence, so `3{,}14` parses as `3.14` in that mode.

## Subscripts and Superscripts

The superscript and subscript functions below are inert: they evaluate to
themselves.

<div className="symbols-table first-column-header">

| Function      |                  | Description                                                    |
| :------------ | :--------------- | :------------------------------------------------------------- |
| `Subminus`    | $$ x_- $$      |                                                                |
| `Subplus`     | $$ x_+$$       |                                                                |
| `Subscript`   | $$ x_{n} $$    | See below for details on subscript handling.                   |
| `Substar`     | $$ x_*$$       |                                                                |
| `Superdagger` | $$ x^\dagger$$ |                                                                |
| `Superminus`  | $$ x^-$$       |                                                                |
| `Superplus`   | $$ x^+$$       |                                                                |
| `Superstar`   | $$ \mathbb{Z}^*$$ | A `*` superscript on a number set. On any other operand, `x^*` is `ConjugateTranspose(x)`, as `x^\ast` is. |

</div>

### Subscript Handling

When a symbol has a subscript, the Compute Engine uses the symbol's declared
type to determine how to interpret the subscript.

#### Subscripts on Regular Symbols

For symbols that are not declared as collections, simple subscripts become
part of the symbol name:

| LaTeX | Result | Notes |
| :---- | :----- | :---- |
| `A_1` | `A_1` | Numeric subscript becomes part of symbol name |
| `A_{n}` | `A_n` | Single-letter subscript becomes part of symbol name |
| `A_{max}` | `A_max` | Multi-letter subscript becomes part of symbol name |
| `x_{ij}` | `x_ij` | Common for matrix indices |
| `T_{max}` | `T_max` | Common for named subscripts |

When it writes such a symbol, the Compute Engine writes a subscript that is a
word of three or more letters upright: `T_max` is written `T_{\mathrm{max}}`,
and `x_ij` is written `x_{ij}`.

Complex subscripts (containing operators, commas, or parentheses) create
`Subscript` expressions that can be used in arithmetic:

| LaTeX | Result | Notes |
| :---- | :----- | :---- |
| `a_{n+1}` | `["Subscript", "a", ["Add", "n", 1]]` | Expression subscript |
| `a_{n,m}` | `["Subscript", "a", ["Sequence", "n", "m"]]` | Multi-index |
| `A_{(n+1)}` | `["Subscript", "A", ["Add", "n", 1]]` | Parentheses indicate expression |
| `A_{(n)}` | `["Subscript", "A", ["Delimiter", "n"]]` | The index is the value of `n`, not the name `n` |
| `A_{n+0}` | `["Subscript", "A", ["Delimiter", "n"]]` | The canonical form of the index is the symbol `n` |
| `A_{(3)}` | `A_3` | The canonical form of the index is a number |

The index is in canonical form, so a free `i` is the imaginary unit:
`A_{i+1}` holds `["Complex", 1, 1]`. Declare `i` to use it as a variable.

`A_{(n)}` keeps its parentheses because `["Subscript", "A", "n"]` is the
compound symbol `A_n`. When you read the index of this form with `.op2`, you
get `Delimiter(n)`, and its value is the value of `n`.

In the body of a sum or a product, a subscript that is the index is read by
value: `\sum_{n=1}^{3} A_{n}` and `\sum_{n=1}^{3} A_{(n)}` both give
`A_1+A_2+A_3`, and the canonical term is
`["Subscript", "A", ["Delimiter", "n"]]` in both. The same applies to the
variable of a comprehension over integers. The variable of `D` or `Integrate`
is not an index: in `["D", ["Subscript", "c", "x"], "x"]`, `c_x` is a compound
symbol. A compound symbol that you declared or assigned stays that symbol:
after `ce.assign("A_n", 5)`, `\sum_{n=1}^{3} A_{n}` gives `15`. The name of a
function in a call also stays one name: `\sum_{k=1}^{2} f_k(x)` gives
`2f_k(x)`.

A product index is written in parentheses, `A_{(mn)}`, because `A_{mn}` is the
compound symbol `A_mn`.

These `Subscript` expressions can be used in arithmetic operations:

```javascript
ce.parse('a_{n+1} + 1');   // → ["Add", ["Subscript", "a", ...], 1]
ce.parse('2 * a_{n+1}');   // → ["Multiply", 2, ["Subscript", "a", ...]]
```

#### Subscripts on Collection-Typed Symbols

When a symbol is declared as a collection type or a tuple type (`list`, `tuple`, `matrix`, etc.),
**all subscripts** are converted to [`At()`](/compute-engine/reference/collections/#at)
indexing operations:

```javascript
ce.declare('v', 'list<number>');
ce.parse('v_n');      // → ["At", "v", "n"]
ce.parse('v_{n+1}');  // → ["At", "v", ["Add", "n", 1]]
ce.parse('v_{i,j}');  // → ["At", "v", ["Tuple", "i", "j"]]
```

For a single numeric index, the type of the resulting `At()` expression
is inferred from the collection's element type. For example, if `v` is declared as `list<number>`, then `v_n`
has type `number` and can be used in arithmetic:

```javascript
ce.declare('v', 'list<number>');
ce.parse('v_n + 1');      // → ["Add", ["At", "v", "n"], 1]
ce.parse('2 * v_{n+1}');  // → ["Multiply", 2, ["At", "v", ...]]
```

In MathJSON, `At` also accepts a unary predicate or a set. For a list,
these selectors return a list of the matching elements in input order.
For example, with the declaration above, `ce.box(['At', 'v', 'IsPrime'])`
has type `list<number>` and canonicalizes to `Filter(v, IsPrime)`.
See [selection in Epsil](/reference/collections/#selecting-elements)
for the bracket syntax.

An ordering built with [`By`](/reference/collections/#by) also works in
`At`. It sorts the elements as `Sort` does. Use `Ordering` for the original
positions and `Reverse` on the ordering to change direction while preserving
ties. See [Pipelines](/pipelines/) for examples in Epsil.

#### Custom Subscript Evaluation

For mathematical sequences like Fibonacci numbers ($F_n$) or indexed coefficients
($a_n$), you can define a custom `subscriptEvaluate` handler that evaluates
subscripted expressions:

```javascript
ce.declare('F', {
  subscriptEvaluate: (subscript, { engine }) => {
    const n = subscript.re;
    if (!Number.isInteger(n) || n < 0) return undefined;
    // Calculate Fibonacci...
    return engine.number(fibValue);
  },
});

ce.parse('F_{10}').evaluate();  // → 55
ce.parse('F_5').evaluate();     // → 5
ce.parse('F_n').evaluate();     // → stays as Subscript(F, n)
```

Both simple subscripts (`F_5`) and complex subscripts (`F_{10}`) are kept as
`Subscript` expressions when the base symbol has a `subscriptEvaluate` handler.
This allows the handler to be called during evaluation.

The handler should return `undefined` when the subscript is symbolic or outside
the valid domain, causing the expression to remain unevaluated.

Subscripted expressions with `subscriptEvaluate` have type `number` and can be
used in arithmetic operations:

```javascript
ce.parse('F_{5} + F_{3}').evaluate();  // → 8 (5 + 3)
```

<ReadMore path="/compute-engine/guides/augmenting/#declaring-a-sequence-with-subscript-evaluation" >
Learn more about **declaring sequences with subscript evaluation**. <Icon name="chevron-right-bold" />
</ReadMore>

#### Styled Subscripts

To apply a specific style to a subscript (italic, bold, etc.), use the
appropriate LaTeX command:

| LaTeX | Result | Notes |
| :---- | :----- | :---- |
| `A_{\mathit{max}}` | `A_max_italic` | Italic subscript |
| `A_{\mathbf{max}}` | `A_max_bold` | Bold subscript |
| `A_{\mathrm{max}}` | `A_max` | Upright (roman) subscript |

The style suffix (`_italic`, `_bold`, etc.) becomes part of the symbol name,
allowing you to distinguish between differently styled versions of the same
subscript if needed.

#### Bracket Notation for Indexing

Regardless of the symbol's type, you can use bracket notation to explicitly
create an `At` indexing expression:

| LaTeX | Result | Notes |
| :---- | :----- | :---- |
| `v[n]` | `["At", "v", "n"]` | Explicit indexing |
| `A[i,j]` | `["At", "A", "i", "j"]` | Multi-dimensional indexing |

This is useful when you want to index into a symbol without declaring its type,
or when you need to be explicit about the indexing operation.

## Serializing to LaTeX

**To serialize an expression to a LaTeX string**, read the `expr.latex`
property.

```javascript
console.log(ce.expr(["Add", ["Power", "x", 3], 2]).latex);
// ➔  "x^3 + 2"
```

## Control Structure Keywords

The Compute Engine parser recognizes a set of keywords (`if`, `then`, `else`,
`for`, `where`, `and`, `or`, `for all`, …) that express control structures and
logic in LaTeX.

Each keyword can be written three equivalent ways:

- **`\keyword{if}`** — the preferred form. It keeps the input in math mode and
  renders with the symmetric spacing expected of a keyword.
- **`\text{if}`** — the conventional form. It switches to text mode, which is
  awkward to enter inside a formula.
- **`\operatorname{if}`** (or `\mathrm{if}`) — the operator-name spelling, with
  the tighter spacing used for function names.

All three parse to the same expression and may be mixed freely. Multi-word
keywords are written as a single token, e.g. `\keyword{for all}` or
`\keyword{such that}`.

:::info[Note]
`\keyword{...}` requires the rendering environment (such as MathLive) to define
the `\keyword` command. `\text{...}` and `\operatorname{...}` render everywhere.
All three are always accepted on input.
:::

### Inline Conditionals

Use the `if`, `then`, and `else` keywords:

```live
console.log(ce.parse("\\keyword{if} x > 0 \\keyword{then} x \\keyword{else} -x").json);
// ➔ ["If", ["Less", 0, "x"], "x", ["Negate", "x"]]
```

The canonical form writes `x > 0` as `["Less", 0, "x"]`. With
`{canonical: false}` the parser keeps `["Greater", "x", 0]`. A comparison
that could have effects, such as a call of an unknown function compared
with zero, keeps its direction even in canonical form.

The `else` branch is optional: `\keyword{if} x > 0 \keyword{then} x` parses to
`["If", ["Less", 0, "x"], "x"]`. When it is omitted and the condition is false,
no branch is selected and the result is the absent value of the branch: `NaN`
for a number, a point of `NaN` coordinates for a point, and `Missing` — the
marker for a value the expression never supplied — for any other value. Test
for it with `IsMissing` or supply a value with
`Coalesce` (`??`) before computing on it: compiled code carries the marker to
those operators, but what any other operator makes of it (`Missing + 1`,
`Missing > 0`) is not specified there; see
[Caveats of compiled code](/compute-engine/guides/compiling/#values-that-are-absent).

### Local Bindings with `where`

The `where` keyword binds variables to values in an expression:

```live
console.log(ce.parse("a + b \\keyword{where} a \\coloneq 1, b \\coloneq 2").json);
// ➔ ["Block", ["Declare", "a", "'unknown'", 1],
//             ["Declare", "b", "'unknown'", 2],
//             ["Add", "a", "b"]]
```

Each binding declares its name with a value. A binding is a statement, so it
cannot be an operand: `f(a \coloneq 2)` is the error `assignment-in-operand`,
and `a \coloneq b \coloneq 1` is the syntax error `chained-assignment`. Write
two statements instead. A binding declares a new name, so a list element is not
a binding: `L[k] \coloneq 5` in a `where` item is the syntax error
`assignment-to-list-element`.

A target that is a function of a library, such as `a + b \coloneq 5`,
`\sin(x) \coloneq 5` or `N(x) \coloneq x + 1`, is the syntax error
`assignment-to-library-function`: the assignment would change every later use of
the function. To replace a library function, declare the name first, with
`ce.declare('N', 'function')`. A value that is not a function is a variable:
`N \coloneq 5` gives `5`.

A subscript on a library function is the same error when the assignment would
define the function or a sequence with its name: `N_n \coloneq n + 1` and the
recurrence `N_n \coloneq N_{n-1} + 1`. A term of a sequence alone
(`N_0 \coloneq 1`) stays valid, and so does a local with such a name in a block:
`N_n \coloneq 5; N_n + 1` gives `6`.

### Loops

Use the `for`, `from`, `to`, and `do` keywords:

```live
console.log(ce.parse("\\keyword{for} i \\keyword{from} 1 \\keyword{to} 10 \\keyword{do} i^2").json);
// ➔ ["Loop", ["Power", "i", 2], ["Element", "i", ["Range", 1, 10]]]
```

### Semicolon Blocks

Semicolons separate statements in a block. When any statement is an assignment,
the result is wrapped in a `Block`. The first assignment of a name is its
declaration, and it has a value:

```live
console.log(ce.parse("x \\coloneq 3; x^2 + 1").json);
// ➔ ["Block", ["Declare", "x", "'unknown'", 3],
//             ["Add", ["Power", "x", 2], 1]]
```

A block that ends with an assignment has the value `Nothing`: end the block
with the name. The first assignment of a name must be at the level of the
block. In a branch of an `If`, in a loop body or in a case of a `Match`, an
assignment is an `Assign`, which never declares a name: when no scope declares
the name, it is the error `assignment-to-undeclared-variable`. Assign a value
to the name before the branch. A use of a name before its declaration is the
error
`read-before-declaration`. A later assignment must keep the type of the local
(a number can become another number, not a string); otherwise it is the error
`assignment-type-mismatch`.

An assignment to a list element, `L[k] \coloneq v`, gives the list a new value
with the element replaced: it is `Assign(L, ReplaceAt(L, k, v))`. It does not
declare a local, so it changes the list that is in scope:

```live
console.log(ce.parse("L \\coloneq [10, 20, 30]; L[2] \\coloneq 5; L").json);
// ➔ ["Block", ["Declare", "L", "'unknown'", ["List", 10, 20, 30]],
//             ["Assign", "L", ["ReplaceAt", "L", 2, 5]],
//             "L"]

console.log(ce.parse("L \\coloneq [10, 20, 30]; L[2] \\coloneq 5; L").evaluate().json);
// ➔ ["List", 10, 5, 30]
```

A matrix element is `M[j, i] \coloneq v` or `M[j][i] \coloneq v`, which is
`Assign(M, ReplaceAt(M, j, i, v))`. Lists have value semantics: after
`A \coloneq L`, the assignment `L[1] \coloneq 5` does not change `A`. A string
index (`d["x"] \coloneq 5`) is the syntax error `assignment-to-list-element`,
because a list needs a position, and a list that is a function of a
library (`N[1] \coloneq 5`) is the syntax error `assignment-to-library-function`.

MathJSON also supports [selection writes](/reference/collections/#updating-a-selection).
For example, `ce.box(["ReplaceAt", ["List", 1, 2, 3], ["List", 1, 3], 9]).evaluate()`
gives the list `[9, 2, 9]`. Each selected position must exist and appear
only once.

A write that cannot give a list is an error, and the variable keeps its value.
An index that is zero, not an integer or past the end is the error
`out-of-range`:

```live
console.log(ce.parse("L \\coloneq [10, 20, 30]; L[5] \\coloneq 1; L").evaluate().json);
// ➔ ["Error", ["ErrorCode", "'out-of-range'", "'an index in 1..3 or -3..-1'", "'5'"]]
```

A variable with no value as the target is the error
`assignment-to-list-element`, and a number as the target is the error
`incompatible-type` that `ReplaceAt` gives. A string or a tuple is written as
`ReplaceAt` writes it, and gives a list. An index with no
numeric value (`L[k] \coloneq 5` with `k` unknown) leaves the write
unevaluated, and `L` holds it.

The subscript spelling of an element is not an assignment to the list: in a
block, `n_{1} \coloneq 7` declares the local `n_1`, also when `n` is a list,
and `n_{1}[1] \coloneq 9` changes that local. Outside a block,
`n_{1} \coloneq 7` is the syntax error `assignment-to-list-element`: write
`n[1] \coloneq 7` to change the list `n`.

<ReadMore path="/compute-engine/reference/control-structures/" >
Read more about the **control structure** operators.
</ReadMore>

## Alternate Syntax

The parser accepts several alternate forms in addition to the preferred LaTeX
constructs documented above. They cover dot-style component access,
restriction predicates, list-range ellipsis, and trailing for-comprehensions.

Each alternate form lowers to an existing AST head — the parser absorbs the
syntactic variation; downstream evaluation, simplification, and compilation
operate on a single shape.

### Component Access

Use `.` to extract a component of a tuple, a member of a list, or a property
of a complex number. The accepted member names map to existing semantic
heads at parse time (no generic accessor head is introduced).

```live
console.log(ce.parse("p.x").json);
// ➔ ["PointX", "p"]

console.log(ce.parse("L.\\operatorname{count}").json);
// ➔ ["Length", "L"]

console.log(ce.parse("z.\\operatorname{re}").json);
// ➔ ["Real", "z"]
```

Recognized members: `x`, `y`, `z` (→ `PointX`, `PointY`, `PointZ`); `real`,
`re` (→ `Real`); `imag`, `im` (→ `Imaginary`); `count`, `length`
(→ `Length`); `total` (→ `Sum`); `max` (→ `Max`); `min` (→ `Min`); `mean`
(→ `Mean`); `median` (→ `Median`); `stdev` (→ `StandardDeviation`, the sample
standard deviation); `sort` (→ `Sort`); `unique` (→ `Unique`). `PointX`,
`PointY` and `PointZ` take a coordinate of a point, and of each point of a list
of points.

```live
console.log(ce.parse("\\left[3,1,2,1\\right].\\operatorname{mean}").evaluate().json);
// ➔ ["Rational", 7, 4]
```

Two surface forms are accepted: bare-letter (`p.x`) and operator-name
(`L.\operatorname{count}` or `L.\max`). `\mathrm{...}` is not accepted as
a member name.

Component access composes with chained access, function calls, and other
postfix operators:

```live
console.log(ce.parse("p.x.\\operatorname{real}").json);
// ➔ ["Real", ["PointX", "p"]]
```

**Disambiguation from decimal points.** After an integer or a complete
decimal, a `.` followed by a letter or `\operatorname{...}` is component
access, not a decimal continuation:

```live
console.log(ce.parse("1.x", { form: "raw" }).json);
// ➔ ["PointX", 1]

console.log(ce.parse("1.5.x", { form: "raw" }).json);
// ➔ ["PointX", 1.5]
```

`PointX(1)` is a legal raw parse. The canonical form holds an `Error`
expression, since `1` is not a collection.

#### Round-tripping with `dotNotation`

By default the serializer emits the standard function-call form
(`\mathrm{PointX}(p)`). To preserve the dot-notation form in output —
useful when the source was authored with dot notation — enable the `dotNotation`
serialization option:

```ts
const ce = new ComputeEngine();
ce.latexOptions = { dotNotation: true };

ce.parse('p.x').toLatex();           // ➔ "p.x"
ce.parse('L.\\operatorname{count}').toLatex(); // ➔ "L.\\operatorname{count}"
```

Per-call override is also supported:

```ts
ce.expr(['PointX', 'p']).toLatex({ dotNotation: true }); // ➔ "p.x"
ce.expr(['Mean', 'L']).toLatex({ dotNotation: true }); // ➔ "L.\\operatorname{mean}"
```

Multi-operand forms (e.g. `Sum` with an index range) are never emitted as dot
notation — only arity-1 forms are affected.

### Points in a Function Body

In a function body, a point `(a, b)` parses to `PointList(a, b)` when a
coordinate reads a parameter of the function that can receive a list: a
parameter with no declared type, or one declared with a type that admits a
list (`real | list<real>`, `list<number>`, `any`). A call with a list then
gives a list of points, and a call with numbers gives a point. Lists of
different lengths pair up to the shorter one. A parameter declared with a
scalar type, a free symbol, and a point written outside a function keep
`Tuple`.

```live
console.log(ce.parse("t \\mapsto (t, t^2)").json);
// ➔ ["Function", ["Block", ["PointList", "t", ["Power", "t", 2]]], "t"]

console.log(ce.parse("(t\\colon real) \\mapsto (t, t^2)").json);
// ➔ ["Function", ["Block", ["Tuple", "t", ["Power", "t", 2]]], ["Typed", "t", "'real'"]]

ce.parse("f(t) \\coloneq (t, t^2)").evaluate();
console.log(ce.parse("f([1, 2])").evaluate().toString());
// ➔ [(1, 1),(2, 4)]
console.log(ce.parse("f(3)").evaluate().toString());
// ➔ (3, 9)
```

### Restriction Braces

Trailing `\{cond\}` after an expression masks the value by a predicate. This
parses to a single-branch `["If", cond, expr]`:

```live
console.log(ce.parse("f(x)\\left\\{0 < x < 2\\right\\}").json);
// ➔ ["If", ["Less", 0, "x", 2], ["f", "x"]]
```

When `cond` evaluates to `True`, the expression evaluates to `expr`; when
`False`, to the absent value of `expr`: `NaN` for a number, a point of `NaN`
coordinates for a point, and `Missing` for any other value. An undecided predicate holds the expression
unevaluated. Discharge an absent value with `IsMissing` or `Coalesce`
before computing on it when the expression is compiled.

The restriction applies to the whole of the smallest group that holds it:
the whole statement (a relation included), one side of `\to`, the body of
`for` or `where`, one comma item, the content of a delimiter or of a LaTeX
argument, a piecewise condition or arm, the body of a big operator, or one
operand of a logical connective.

```live
console.log(ce.parse("y=x^2\\{x>0\\}").json);
// ➔ ["If", ["Less", 0, "x"], ["Equal", "y", ["Power", "x", 2]]]
```

Stacked restrictions in one group merge into a single `If` with an `And`
condition, in written order:

```live
console.log(ce.parse("x\\left\\{x>0\\right\\}\\left\\{x<10\\right\\}").json);
// ➔ ["If", ["And", ["Less", 0, "x"], ["Less", "x", 10]], "x"]
```

A condition alone in braces, with no expression before it, is the value 1
where the condition holds: `\{x>1\}` is `["If", ["Less", 1, "x"], 1]`.
Standalone `\{1, 2, 3\}` continues to parse as a `Set` literal.

The serializer does not write the brace: a single-branch `If` is written
with `where`, for example `x^2\text{ where }0\lt x`.

### List Ranges

Inside list literals, an ellipsis (`...`, `\ldots`, or `\dots`) produces
a `Range`:

```live
console.log(ce.parse("\\left[1...9\\right]").json);
// ➔ ["Range", 1, 9]

console.log(ce.parse("\\left[1, 3, \\ldots, 9\\right]").json);
// ➔ ["Range", 1, 9, 2]   (step inferred from 3 - 1 = 2)

console.log(ce.parse("\\left[0, 0.1, 0.2, \\ldots, 1\\right]").json);
// ➔ ["Range", 0, 1, 0.1]   (float step, tolerance-validated)
```

Intermediate samples are validated against the inferred step within
`ce.tolerance` — `0.1 + 0.1 ≠ 0.2` exactly but is accepted within tolerance.
Inconsistent samples produce a parse error.

Outside list literals, the ellipsis tokens continue to parse as the
`ContinuationPlaceholder` symbol.

### For-Comprehensions

A trailing `\operatorname{for}` clause produces a list comprehension —
the variadic form of `Loop`:

```live
console.log(
  ce.parse("(x, y) \\operatorname{for} x = \\left[1...2\\right], y = \\left[1...2\\right]").json
);
// ➔ ["Loop",
//      ["Tuple", "x", "y"],
//      ["Element", "x", ["Range", 1, 2]],
//      ["Element", "y", ["Range", 1, 2]]]
```

Multiple bindings iterate as nested loops. Later bindings see earlier ones
in scope, so a clause's collection can depend on a name bound by an earlier
clause:

```live
console.log(
  ce.parse("(x, y) \\operatorname{for} x = \\left[1...3\\right], y = \\left[1...x\\right]").json
);
// Evaluating this Loop produces 6 tuples: (1,1), (2,1), (2,2), (3,1), (3,2), (3,3)
```

`\operatorname{for}` binds looser than `,` and `=`, so the body expression
is parsed before the keyword fires. Bound names do not leak into the
enclosing scope.

<ReadMore path="/compute-engine/reference/control-structures/" >
Read more about the `Loop` operator and restrictions in the **control structures** reference.
</ReadMore>

## Customizing Parsing

The LaTeX parsing can be customized by providing a `ParseLatexOptions` object as
the second argument to the `ce.parse()` function.

### Customizing the Parsing of Numbers

See the [Number Formatting](#number-formatting) section for details on how to
customize the parsing of numbers. Most of the same options are available for
parsing as for serialization.

### Other Parsing Options

| Key | Description |
| :--- | :--- |
| `strict` | When `true`, parse conventional LaTeX syntax. When `false`, also accept the Compute Engine's loose input forms, including bare function names such as `sin(x)`, `sqrt(x)`, `mod(x, 2)`, `pow(x, 2)`, `trunc(x)`, `sgn(x)` and `Re(z)`; the operators `*`, `**`, `÷`, `=<` and `<>`; `+-` and `-+` for `\pm` and `\mp` when the two signs touch; the words `in` and `infinity`; parenthesized superscripts/subscripts; and an unbraced subscript or exponent read as one operand (`x_max` is `x_{max}`, `e^-x` is `e^{-x}`, `x^pi` is `x^{\pi}`). Loose mode is intended for interactive input similar to ASCIIMath or Typst; it is not a separate expression language. **Default:** `true`. |
| `skipSpace` | If `true`, ignore space characters in a math zone. Default is `true`. |
| `parseNumbers` | When parsing a decimal number, e.g. `3.1415`:<br/>- `"auto"` or `"decimal"`: if a decimal number, parse it as an approximate   decimal number with a whole part and a fractional part<br/> - `"rational"`: if a decimal number, parse it as an exact rational number with a numerator  and a denominator. If not a decimal number, parse it as a regular number.<br/>- `"never"`: do not parse numbers, instead return each token making up the number (minus sign, digits, decimal marker, etc...).<br/><br/> **Note**: a repeating-decimal literal (e.g. `1.33(333)` or `0.\overline{3}`) always boxes to the exact `Rational` it represents, regardless of this setting. **Default**: `"auto"`|
| `preserveLatex` | If `true`, the expression will be decorated with the LaTeX fragments corresponding to each element of the expression. The top-level expression, that is the one returned by `parse()`, will include the verbatim LaTeX input that was parsed. The sub-expressions may contain a slightly different LaTeX, for example with consecutive spaces replaced by one, with comments removed, and with some low-level LaTeX commands replaced, for example `\egroup` and `\bgroup`. **Default:** `false` |
| `diagnostics` | When `true` and `strict` is `false`, the result has a `parseDiagnostics` array. Each entry reports a reading choice that has a second common reading, with a code that starts with `ambiguous-`, the source span (`start`, `end`) and a `detail` object. The reading does not change. Codes include `ambiguous-digit-groups` (`2 3` is read as `23`), `ambiguous-letter-run` (`eps` is read as `e·p·s`), `ambiguous-denominator` (`1/2x` is read as `1/(2x)`), `ambiguous-exponent-end` (`x^2y` is read as `x^2·y`), `ambiguous-implicit-subscript` (`x2` is read as `x_2`), `ambiguous-function-argument` (`sin x y` is read as `sin(x·y)`), `ambiguous-constant-name` (`e = 1.6e-19`), `ambiguous-log-base` (`log(x, 2)`) and `ambiguous-sign` (`x = ±1`). For example, `ce.parse('y = 2 3', { strict: false, diagnostics: true }).parseDiagnostics` is `[{ code: "ambiguous-digit-groups", start: 4, end: 7, detail: { digits: "23" } }]`. In strict mode the array is empty. **Default:** `false` |
| `onAmbiguity` | `"report"` keeps the reading and reports the diagnostic when `diagnostics` is `true`. `"error"` replaces the smallest expression that holds the source span of each `ambiguous-*` diagnostic by an `Error` node whose code is the diagnostic code and whose argument is the source text: `ce.parse('y = 2 3', { strict: false, onAmbiguity: 'error' }).json` is `["Equal", "y", ["Error", "'ambiguous-digit-groups'", ["LatexString", "'2 3'"]]]`. It works without `diagnostics: true`. In strict mode the option has no effect. **Default:** `"report"` |
| `bareLogBase` | The base of a `\log` with no subscript: `10` reads `\log x` as `["Log", "x"]`, the common logarithm; `"e"` reads it as `["Ln", "x"]`, as `\ln x`. A subscript gives the base in both cases (`\log_2 x`). `ce.parse('\\log x', { bareLogBase: "e" }).json` is `["Ln", "x"]`. A host that parses the LaTeX it stores again passes the same value to the serialize option `bareLogBase`: with `"e"`, `ce.box(["Log", "x"]).toLatex({ bareLogBase: "e" })` is `\log_{10}(x)`, which reads back as `["Log", "x"]`, and `["Ln", "x"]` is written `\ln(x)`. **Default:** `10` |
| `plusMinus` | How `p \pm q` and `p \mp q` are read (also `±`, `\plusmn`, `∓`). `"measurement"` reads `3 \pm 0.1` as `["Measurement", 3, 0.1]`, a value with an uncertainty. `"branches"` reads `p \pm q` as `["PlusMinus", p, q]`, the two values `p - q` and `p + q`: `3 \pm 2` evaluates to the list `[1, 5]`, and `x=\frac{-b\pm\sqrt{b^2-4c}}{2}` with `b = -6` and `c = 5` evaluates to the two equations `[x == 1, x == 5]`. An element-wise operation (arithmetic, a function such as `\cos`) maps over the two values, as over any list: `2 \cdot \pm 3 + 1` is `[-5, 7]`. A comparison maps only against a single value, and an aggregate such as `\max` reads the two values as one collection. With `"branches"`, `p \mp q` gives the values `p + q` and `p - q`, so the upper signs of `±` and `∓` in one formula go together. **Default:** `"measurement"`. |

```js
ce.parse('x + 0.5', { parseNumbers: "rational" }).print();
// ➔ x + 1/2
```

#### `getSymbolType`

This handler is invoked when the parser encounters a symbol
that has not yet been declared.

The `symbol` argument is a [valid symbol](/math-json/#symbols).

The handler should return the type of the symbol.


```live
console.info(ce.parse("f(x)", {
  getSymbolType: (symbol) => {
    if (symbol === "f") {
      return "function";
    }
    return "unknown";
  },
}).json);
```

#### `parseUnexpectedToken`

This handler is invoked when the parser encounters a token that it does not
know how to handle.

The `lhs` argument is the previous token, if any.

The handler can access the unexpected token with `parser.peek`. If
it is a token that should be recognized, the handler can consume it
by calling `parser.nextToken()`.

The handler should return an expression or `null` if the token is not
recognized.

```live
console.info(ce.parse("3\\frac{1}{\\foo}", {
  parseUnexpectedToken: (lhs, parser) => {
    if (parser.peek === '\\foo') {
      parser.nextToken();
      return "foo";
    }
    return null;
  },
}).json);
```

## Customizing Serialization

While `expr.latex` provides a simple, default serialization to LaTeX, it may not
always be the most suitable for your needs.

**To customize the serialization to LaTeX**, use the `expr.toLatex()` method.

The argument of the `expr.toLatex()` method is a `SerializeLatexOptions` object
that can be used to customize the serialization. The keys are explained in the
sections below.

### Number Formatting

| Key | Description |
| :--- | :--- |
| `digits` | How many digits to display, and how they are counted. Use `"auto"` (round to the evaluation precision), `"max"` (all available digits), `{ significant: n }` (round to `n` significant figures), or `{ fractional: n }` (`n` digits after the decimal point). Default is `"auto"`. See [Significant Figures and Decimal Places](#significant-figures-and-decimal-places) below. |
| `notation` | The notation to use for numbers. Use `"auto"`, `"scientific"`, `"engineering"`, or `"adaptiveScientific"`. The `"adaptiveScientific"` mode uses scientific notation but avoids exponents within the range specified by `avoidExponentsInRange`. Default is `"auto"`. |
| `avoidExponentsInRange` | The inclusive exponent range for decimal notation. In `"auto"`, floats outside this range use scientific notation. Default is `[-7, 20]`. |
| `digitGroupSeparator` | The LaTeX string used to separate groups of digits, for example thousands. Default is `"\,"`. To turn off group separators, set to `""`. If a string tuple is provided, the first string is used to group digits in the whole part and the second string to group digits in the fractional part. |
| `digitGroupSize` | The number of digits in a group. If set to `"lakh"` the digits are in groups of 2, except for the last group which has 3 digits. If a tuple is provided, the first element is used for the whole part and the second element for the fractional part. Default is `3`. |
| `exponentProduct` | A LaTeX string inserted before an exponent, if necessary. Default is `"\cdot"`. |
| `beginExponentMarker` | A LaTeX string used as template to format an exponent. Default value is `"10^{"`. |
| `endExponentMarker` | A LaTeX string used as template to format an exponent. Default value is `"}"`. |
| `truncationMarker` | When parsing, a LaTeX string after the fractional digits that marks a number written with fewer digits than it has (`3.1415\ldots`). The serializer does not write it: use `digits` to choose how many digits are written. Default is `"\ldots"`. |
| `repeatingDecimal` | The decoration around repeating digits. Valid values are `"auto"`, `"vinculum"`, `"dots"`, `"parentheses"`,  `"arc"` and `"none"`. Default is `"auto"`. |

#### Notation Modes Comparison

The following table shows how different numbers are serialized with each notation mode (using default `avoidExponentsInRange` of `[-7, 20]`):

| Value | `"auto"` | `"scientific"` | `"engineering"` | `"adaptiveScientific"` |
| :---- | :------- | :------------- | :-------------- | :--------------------- |
| 0.000001234 | $0.000\,001\,234$ | $1.234 \cdot 10^{-6}$ | $0.000\,001\,234$ | $0.000\,001\,234$ |
| 0.0000001234 | $0.000\,000\,123\,4$ | $1.234 \cdot 10^{-7}$ | $123.4 \cdot 10^{-9}$ | $0.000\,000\,123\,4$ |
| 3.14159 | $3.141\,59$ | $3.141\,59$ | $3.141\,59$ | $3.141\,59$ |
| 1234.5 | $1\,234.5$ | $1.234\,5 \cdot 10^{3}$ | $1\,234.5$ | $1\,234.5$ |
| 12345678 | $12\,345\,678$ | $1.234\,567\,8 \cdot 10^{7}$ | $12\,345\,678$ | $12\,345\,678$ |
| 1e21 | $1.0 \cdot 10^{21}$ | $1.0 \cdot 10^{21}$ | $1.0 \cdot 10^{21}$ | $1.0 \cdot 10^{21}$ |

- **`"auto"`**: Uses decimal notation within `avoidExponentsInRange`, otherwise scientific notation. Plain exact integers keep all their digits.
- **`"scientific"`**: Always uses scientific notation with one digit before the decimal point. Ignores `avoidExponentsInRange`.
- **`"engineering"`**: Uses scientific notation with exponents that are multiples of 3.
- **`"adaptiveScientific"`**: Normalizes to scientific notation first, then falls back to decimal if the exponent is within `avoidExponentsInRange`.

#### Difference between `"auto"` and `"adaptiveScientific"`

With the default `avoidExponentsInRange` of `[-7, 20]`, `"auto"` and `"adaptiveScientific"` produce similar results. The difference becomes apparent with a custom range.

With `avoidExponentsInRange: [-2, 2]`:

| Value | `"auto"` | `"adaptiveScientific"` |
| :---- | :------- | :--------------------- |
| 0.05 | $0.05$ | $0.05$ |
| 0.005 | $5.0 \cdot 10^{-3}$ | $5.0 \cdot 10^{-3}$ |
| 50 | $50$ | $50$ |
| 5000 | $5\,000$ | $5 \cdot 10^{3}$ |
| 1234.5 | $1.234\,5 \cdot 10^{3}$ | $1.234\,5 \cdot 10^{3}$ |

Both modes apply the range to floats. Only `"adaptiveScientific"` converts a plain exact integer outside the range to scientific notation.

```live
console.log(ce.parse("\\pi").N().toLatex({
    digits: { fractional: 6 },
}));
```


```live
console.log(ce.expr(700).toLatex({
  notation: "scientific",
  avoidExponentsInRange: null,
  exponentProduct: "\\times"
}));
// ➔ "7\times10^{2}"

console.log(ce.expr(123456.789).toLatex({
  notation: "scientific",
  avoidExponentsInRange: null,
  exponentProduct: "\\times",
}));
// ➔ "1.234\,567\,89\times10^{5}"
```

### Significant Figures and Decimal Places

The `digits` option controls how many digits of a number are **displayed**. This
is a formatting choice only — it does not change the stored value or the
precision of computation.

| Value | Description |
| :--- | :--- |
| `"auto"` | Round to the engine's evaluation precision (the default). |
| `"max"` | Show all available digits, without rounding. |
| `{ significant: n }` | Round to `n` significant figures. |
| `{ fractional: n }` | Show `n` digits after the decimal point. |

```live
console.log(ce.parse("\\pi").N().toLatex({ digits: { significant: 3 } }));
// ➔ "3.14"

console.log(ce.parse("\\pi").N().toLatex({ digits: { fractional: 2 } }));
// ➔ "3.14"

console.log(ce.parse("2.71828").toLatex({ digits: { significant: 3 } }));
// ➔ "2.72"
```

A few things to note:

- **Rounding is independent of notation.** `digits` only decides which digits
  survive; whether the result is shown in fixed or scientific notation is still
  governed by `notation` and `avoidExponentsInRange`. For example, `1500` at two
  significant figures stays `1500` in fixed notation (ambiguous by convention) —
  set `notation: "scientific"` for an unambiguous `1.5 \cdot 10^{3}`.

- **`{ significant: n }` does not round exact values.** Exact integers,
  rationals, and radicals are displayed in full — only inexact (floating-point)
  values are rounded to `n` significant figures. `{ fractional: n }` applies to
  all values.

```live
console.log(ce.parse("123456").toLatex({ digits: { significant: 3 } }));
// ➔ "123\,456"  (exact integer — displayed in full, not rounded; \, is the
//                digit-group separator, rendered as a thin space)

console.log(ce.parse("\\frac{1}{3}").toLatex({ digits: { significant: 3 } }));
// ➔ "\frac{1}{3}"  (exact rational — displayed as a fraction)
```

The `digits` option is also available on `expr.toMathJson()` and (for the plain
string form) is honored by `expr.toString()`.

### Customizing the Decimal Separator

The world is
[about evenly split](https://en.wikipedia.org/wiki/Decimal_separator#/media/File:DecimalSeparator.svg)
between using a dot or a comma as a decimal marker.

By default, the ComputeEngine is configured to use a dot, i.e. $ 3.1415 $.

**To use a comma as a decimal marker**, set the `decimalSeparator` option:

```live
console.log(ce.expr(3.141).toLatex({ 
    decimalSeparator: "{,}"
}));
```

Note that in LaTeX, in order to get the correct spacing around the comma, it
must be surrounded by curly brackets.


### Special Numbers and Symbols

| Key | Description |
| :--- | :--- |
| `positiveInfinity` | The LaTeX string used to represent positive infinity. Default is `"\infty"` $ \infty $. |
| `negativeInfinity` | The LaTeX string used to represent negative infinity. Default is `"-\infty"` $ -\infty $. |
| `imaginaryUnit` | The default spelling is `\imaginaryI`. Set `ce.latexOptions = { imaginaryUnit: "j" }` to use `j` as the imaginary unit and free `i` for a variable. A declaration, parameter or index can shadow the letter. The engine writes `\imaginaryJ`. Both `\imaginaryI` and `\imaginaryJ` always denote the unit. The option on a single parse affects only that parse. |
| `bareLogBase` | The base of a `\log` with no subscript in the LaTeX that is written, the counterpart of the parse option. With `"e"`, `["Log", "x"]` is written `\log_{10}(x)`; `["Ln", "x"]` is written `\ln(x)` with either value. **Default:** `10` |
| `exponentialE` | The LaTeX string used to represent `ExponentialE` and the base of `Exp`. With `exponentialE: "e"`, `["Exp", "x"]` is written `e^{x}`. The round trip holds after canonicalization: a non-canonical parse reads `\exponentialE^{x+1}` as `["Power", "ExponentialE", ...]`, and `\exp(x+1)` as `["Exp", ...]`. Default is `"\exponentialE"` $ \exponentialE $ |
| `notANumber` | The LaTeX string to represent the number NaN. Default value is `"\operatorname{NaN}"` $ \operatorname{NaN} $. |
| `prettify` | If `true`, the output will be formatted to be more human-readable. Default is `false`. |
| `invisibleMultiply` | A LaTeX string to use as an invisible multiply operator between expressions. Use `"\cdot"` to use a $ \cdot $. Default is `""`. |
| `invisiblePlus` | A LaTeX string to use as an invisible plus operator between expressions, for example with mixed numbers. Leave it empty to join the main number and the fraction. Use `"+"` to insert an explicit $ + $ operator between them. Default is `""`. |
| `multiply` | The explicit multiplication sign. The default is `"\times"`. An empty string still produces `\times` where juxtaposition would change the meaning, such as between two numbers. Use `invisibleMultiply` for products such as `2x`. |
| `missingSymbol` | A LaTeX string to use when a symbol is missing. Default is `"\placeholder{}"` $ \placeholder{} $. |
| `dmsFormat` | When `true`, serialize angle quantities in degrees-minutes-seconds format (e.g., `9°30'`). When `false` (default), use decimal degrees. |
| `angleNormalization` | Normalize angles during serialization. `"none"` (default): no normalization. `"0...360"`: normalize to $[0, 360)$. `"-180...180"`: normalize to $[-180, 180]$. |
| `tupleStyle` | How to spell a tuple. `"auto"` (default): the parenthesized list `(a,b)`, except for a tuple with an operand that is or can be a list of numbers, which is spelled `\operatorname{Tuple}(…)` because the parenthesized list parses back as a list of points (`PointList`). `"parentheses"`: always the parenthesized list, for a display that is not parsed back. |

```live
console.log(parse("3\\frac{1}{4}").toLatex({ 
    invisiblePlus: "+"
}));
```

### Customizing the Serialization Style

In addition, the keys `applyFunctionStyle`, `groupStyle`, `powerStyle`, 
`rootStyle`, `fractionStyle`, `logicStyle`, `numericSetStyle`,
`absoluteValueStyle`, `differentialSpaceStyle`, `openIntervalStyle`,
`intervalSeparatorStyle`,
`inequalityStyle`, `emptySetStyle` and `impliesStyle`
can be used to customize the serialization of specific types of expressions.



For example, a group can be indicated by simple parentheses, or by a 
`\left...\right` command. A fraction can be indicated by a 
`\frac{}{}` command or by a `{}{}^{-1}`.

The Compute Engine includes some built-in defaults, but they can be customized
as desired. These style options are functions that take an expression fragment
and return a string indicating the desired style.


For example to always represent fractions with a solidus (forward slash) use:

```live
console.log(parse("\\frac{3}{5}").toLatex({
  fractionStyle: () => "quotient"
}));

console.log(parse("\\frac{3}{5}").toLatex({
  fractionStyle: () => "inline-solidus"
}));

```

The style option handler has two arguments:

- the expression fragment being styled
- the depth/level of the expression in the overall expression

For example, to serialize fractions deeper than level 0 as
an inline solidus:

```live

console.log(parse("\\frac{a}{b}+\\sqrt{\\frac{c}{d}}").toLatex({
  fractionStyle: (expr, level) =>
     level > 0 ? "inline-solidus" : "quotient"
}));
```

#### Function Application

**To customize the serialization of function application**, use the
`applyFunctionStyle` style option handler.

```live
console.log(parse("\\sin x").toLatex({
  applyFunctionStyle: () => "big"
}));
```


|   |                     |                       |
| :------------ | :------------------- | :--------------------- |
| `"paren"`     | `\sin(x)`            | $$\sin(x)$$            |
| `"leftright"` | `\sin\left(x\right)` | $$\sin\left(x\right)$$ |
| `"big"`       | `\sin\bigl(x\bigr)`  | $$\sin\bigl(x\bigr)$$  |
| `"none"`      | `\sin x`             | $$\sin x$$             |

#### Group

**To customize the serialization of groups**, use the `groupStyle` style option
handler.

```live
console.log(parse("(a+b)", {form: 'raw'}).toLatex({
  groupStyle: () => "big"
}));
```

|               |                     |                       |
| :------------ | :------------------ | :-------------------- |
| `"paren"`     | `x(a+b)`            | $$x(a+b)$$            |
| `"leftright"` | `x\left(a+b\right)` | $$x\left(a+b\right)$$ |
| `"big"`       | `x\bigl(a+b\bigr)`  | $$x\bigl(a+b\bigr)$$  |
| `"none"`      | `x a+b`             | $$ x a+b$$            |

#### Root

A minus sign does not increase the nesting level used to choose a root style.

**To customize how roots are serialized**, use the `rootStyle` style option
handler.

```live
console.log(parse("\\sqrt{2}").toLatex({
  rootStyle: () => "solidus"
}));
```

To serialize the square root of $-4$ before it simplifies to $2i$, keep its
written form with `ce.box(["Sqrt", -4], { canonical: false })`. Calling
`.toLatex({ rootStyle: "solidus" })` on that expression gives
`(-4)^{1/2}`. Both exponent styles enclose the negative base in parentheses.

| `rootStyle`  | LaTeX                  |
| :----------- | :--------------------- |
| `"radical"`  | `\sqrt{-4}`            |
| `"quotient"` | `(-4)^{\frac{1}{2}}`   |
| `"solidus"`  | `(-4)^{1/2}`           |

#### Fraction

**To customize how fractions are serialized**, use the `fractionStyle` style
option handler.

```live
console.log(parse("\\frac{3}{5}").toLatex({
  fractionStyle: () => "nice-solidus"
}));
```

|                    |     |     |
| :----------------- | :-- | :-- |
| `"quotient"`       |     |     |
| `"inline-solidus"` |     |     |
| `"nice-solidus"`   |     |     |
| `"reciprocal"`     |     |     |
| `"factor"`         |     |     |

#### Logic

**To customize how logic expressions are serialized**, use the `logicStyle` style
option handler.

```live
console.log(parse("p\\land q").toLatex({
  logicStyle: () => "word"
}));
```

|                    |                    |                      |
| :----------------- | :----------------- | :------------------- |
| `"word"`           | `a \text{ and } b` | $$a \text{ and } b$$ |
| `"boolean"`        |                    |                      |
| `"uppercase-word"` | `p \text{ AND } q`  | $ p \text{ AND } q $                     |
| `"punctuation"`    |                    |                      |

#### Control Structure Keywords

**To customize how control structure keywords** (`if`/`then`/`else`, `for`,
`break`, `return`, …) **are serialized**, use the `keywordStyle` option.

```live
console.log(parse("\\keyword{if} x > 0 \\keyword{then} 1 \\keyword{else} 0").toLatex({
  keywordStyle: "keyword"
}));
```

| Value             |                                       |
| :---------------- | :------------------------------------ |
| `"text"` (default) | `\text{if } x \text{ then } 1 …`     |
| `"keyword"`        | `\keyword{if} x \keyword{then} 1 …`  |
| `"operatorname"`   | `\operatorname{if} x …`              |

#### Power

**To customize how powers are serialized**, use the `powerStyle` style option
handler.

```live
console.log(parse("x^2").toLatex({
  powerStyle: () => "solidus"
}));
```

|              |     |     |
| :----------- | :-- | :-- |
| `"root"`     |     |     |
| `"solidus"`  |     |     |
| `"quotient"` |     |     |

#### Numeric Sets

**To customize how numeric sets are serialized**, use the `numericSetStyle` style
option handler.

```live
console.log(parse("x \\in \\Z").toLatex({
  numericSetStyle: () => "interval"
}));
```

|                 |     |     |
| :-------------- | :-- | :-- |
| `"compact"`     |     |     |
| `"regular"`     |     |     |
| `"interval"`    |     |     |
| `"set-builder"` |     |     |

#### Absolute Value

**To customize the bars of an absolute value**, use the `absoluteValueStyle`
style option handler.

```live
console.log(parse("|-x|").toLatex({
  absoluteValueStyle: () => "lvert"
}));
```

| Value                    |                   |
| :----------------------- | :---------------- |
| `"left-right"` (default) | `\left\|-x\right\|` |
| `"lvert"`                | `\lvert-x\rvert`    |
| `"bar"`                  | `\|-x\|`            |

With `"bar"`, an absolute value whose body holds a bar of its own (a nested
absolute value) is written with `\left|{…}\right|`, so that it reads back as
written: `\left|{|x||y|}\right|`.

#### Differential

**To remove the thin space before the differential of an integral**, use the
`differentialSpaceStyle` style option handler.

```live
console.log(parse("\\int \\sin x\\,dx").toLatex({
  differentialSpaceStyle: () => "none"
}));
```

| Value                    |                                     |
| :----------------------- | :---------------------------------- |
| `"thin-space"` (default) | `\int\!\sin(x)\, \differentialD x` |
| `"none"`                 | `\int\!\sin(x) \differentialD x`    |

#### Interval

**To write an open or half-open interval with reversed brackets** (the ISO
80000-2 notation), use the `openIntervalStyle` style option handler.

```live
console.log(parse("x \\in (a, b)").toLatex({
  openIntervalStyle: () => "reversed-brackets"
}));
```

| Value                     |                           |                           |
| :------------------------ | :------------------------ | :------------------------ |
| `"parentheses"` (default) | `x\in\lparen a, b\rparen` | `x\in\lbrack a, b\rparen` |
| `"reversed-brackets"`     | `x\in\rbrack a, b\lbrack` | `x\in\lbrack a, b\lbrack` |

**To separate the bounds with a semicolon**, as is usual where the decimal
separator is a comma, use the `intervalSeparatorStyle` style option.

```live
console.log(parse("x \\in [0.5, 1)").toLatex({
  decimalSeparator: "{,}",
  openIntervalStyle: "reversed-brackets",
  intervalSeparatorStyle: "semicolon"
}));
```

| Value               |                           |
| :------------------ | :------------------------ |
| `"comma"` (default) | `x\in\lbrack a, b\rbrack` |
| `"semicolon"`       | `x\in\lbrack a; b\rbrack` |

The parser reads all these forms, whatever the value of the options. The
separator does not follow `decimalSeparator`: set both options.

#### Inequality, Empty Set and Implication

The `inequalityStyle`, `emptySetStyle` and `impliesStyle` style option
handlers choose the command of `LessEqual` and `GreaterEqual`, of `EmptySet`
and of `Implies`.

```live
console.log(parse("x \\le y").toLatex({
  inequalityStyle: () => "leqslant"
}));
console.log(parse("A \\cap B = \\emptyset").toLatex({
  emptySetStyle: () => "varnothing"
}));
console.log(parse("p \\implies q").toLatex({
  impliesStyle: () => "Rightarrow"
}));
```

| Option            | Default                 | Other                       |
| :---------------- | :---------------------- | :-------------------------- |
| `inequalityStyle` | `"le"`: `x\le y`        | `"leqslant"`: `x\leqslant y` |
| `emptySetStyle`   | `"emptyset"`: `\emptyset` | `"varnothing"`: `\varnothing` |
| `impliesStyle`    | `"implies"`: `p\implies q` | `"Rightarrow"`: `p\Rightarrow q` |

## Customizing the LaTeX Dictionary

The <a href ="/math-json/">MathJSON format</a> is independent of any source or
target language (LaTeX, MathASCII, Python, etc...) or of any specific
interpretation of the symbols used in a MathJSON expression (`"Pi"`,
`"Sin"`, etc...).

A **LaTeX dictionary** defines how a MathJSON expression can be expressed as a
LaTeX string (**serialization**) or constructed from a LaTeX string
(**parsing**).

The Compute Engine includes a default LaTeX dictionary to parse and serialize
common math expressions.

It includes definitions such as:

- "_The `Power` function is represented as "`x^{n}`"_"
- "_The `Divide` function is represented as "`\frac{x}{y}`"_".

Note that the dictionary will include LaTeX commands as triggers. LaTeX commands
are usually prefixed with a backslash, such as `\frac` or `\pm`. It will also
reference MathJSON symbols. MathJSON symbols are usually capitalized,
such as `Divide` or `PlusMinus` and are not prefixed with a backslash.


**To extend the LaTeX syntax**, create a `LatexSyntax` instance with a custom
dictionary and pass it to the `ComputeEngine` constructor.

The simplest way to add a custom LaTeX command for a function is to provide
a declarative entry with `name`, `kind`, and a trigger. No custom `parse`
handler is needed:

```js
import { ComputeEngine } from '@cortex-js/compute-engine';
import { LatexSyntax, LATEX_DICTIONARY } from '@cortex-js/compute-engine/latex-syntax';

const syntax = new LatexSyntax({
  dictionary: [
    ...LATEX_DICTIONARY,
    {
      name: "triple",
      kind: "function",
      latexTrigger: "\\triple",
      // "implicit" so that \triple{x}, \triple(x), and \triple x all work
      arguments: "implicit",
      serialize: "\\triple",
    },
  ],
});

const ce = new ComputeEngine({ latexSyntax: syntax });

ce.parse("\\triple{5}").json;
// ➔ ["triple", 5]
```

If the function has already been declared with `ce.declare()`, parsing and
evaluating work together:

```js
ce.declare("triple", {
  signature: "number -> number",
  evaluate: ([x]) => x.mul(3),
});

ce.parse("\\triple{5}").evaluate().json;
// ➔ 15
```

For **multi-character names** that don't need their own LaTeX command, use
`symbolTrigger` instead of `latexTrigger`. This matches
`\operatorname{name}` and `\mathrm{name}` automatically:

```js
const syntax = new LatexSyntax({
  dictionary: [
    ...LATEX_DICTIONARY,
    {
      kind: "function",
      symbolTrigger: "double",
      parse: "double",
    },
  ],
});
const ce = new ComputeEngine({ latexSyntax: syntax });

ce.parse("\\operatorname{double}(5)").json;
// ➔ ["double", 5]
```

For more complex parsing — for example when a command takes multiple
LaTeX group arguments — use a custom `parse` handler:

```live
ce.latexSyntax.addEntries([{
  latexTrigger: "\\smallfrac",
  parse: (parser) => [
    "Divide",
    parser.parseGroup() ?? ["Error", "'missing'"],
    parser.parseGroup() ?? ["Error", "'missing'"],
  ],
}]);

console.log(ce.parse("\\smallfrac{1}{5}").json);
// ➔ ["Rational", 1, 5]
```

Each call to `parseGroup()` reads one braced argument. For integer
arguments the engine puts the quotient in canonical rational form.

**To override an existing entry**, create a new dictionary array that includes
the default entries and add your own entry at the end.

Entries at the end of the array will override earlier entries. When parsing
an expression, the first entry (starting at the bottom) whose trigger
matches is selected.

```js
const syntax = new LatexSyntax({
  dictionary: [
    ...LATEX_DICTIONARY,
    // The entry below will override the default entry for the `\times` command
    {
      latexTrigger: ['\\times'],
      name: 'CrossProduct',
      kind: 'infix',
      associativity: 'none',
      precedence: 390,
    },
  ],
});
const ce = new ComputeEngine({ latexSyntax: syntax });
```

:::tip
Individual domain dictionaries are also available as named exports:
`ARITHMETIC_DICTIONARY`, `CALCULUS_DICTIONARY`, `TRIGONOMETRY_DICTIONARY`, etc.
Use these to build a minimal dictionary with only the domains you need.
:::

The `precedence` property is used to determine the order of operations when parsing
expressions, but it does not impact whether an entry is used for parsing. Only the 
`latexTrigger` or `symbolTrigger` properties are used to determine if an entry
is used for parsing.

Note that `latexTrigger` can be an array of tokens. However, the tokens
are not interpreted as alternatives. The array is treated as a sequence of tokens
that must be matched in order.

### LaTeX Dictionary Entries

Each entry in the LaTeX dictionary is an object with the following properties:

- `kind`

  The kind of expression associated with this entry. 
  
  Valid values are `prefix`, `postfix`, `infix`, `expression`, `function`, `symbol`,
  `environment` and `matchfix`. 
  
  If not provided, the default is `expression`.
  
  The meaning of the values and how to use them is explained below.

  Note that it is possible to provide multiple entries with the same `latexTrigger`
  or `symbolTrigger` but with different `kind` properties. For example, the
  `+` operator is both an `infix` (binary) and a `prefix` (unary) operator.

- `latexTrigger`

  A LaTeX fragment that will trigger the entry. For example, `^{+}` or `\mathbb{D}`.

- `symbolTrigger`

  A string, usually wrapped in a LaTeX command, that will trigger the entry. 
  
  For example, if `symbolTrigger` is `floor`, the LaTeX
  command `\mathrm{floor}` or `\operatorname{floor}` will trigger the entry.

  A function or expression entry yields to a declaration of its word, when
  the entry reads the word as another name: the entry
  `{ symbolTrigger: "gcd", parse: "GCD" }` reads `\operatorname{gcd}(x, y)`
  as `GCD`, and as a call of `gcd` after `ce.declare("gcd", "function")`. An
  entry whose `name`, or whose `parse` when it is a name, is the word itself
  is always used. See
  [Using `max`, `gcd` or `mean` as a Name](/compute-engine/guides/symbols/#using-max-gcd-or-mean-as-a-name).

  Only one of `latexTrigger` or `symbolTrigger` should be provided. 
  
  If `kind`  is `"environment"`, only `symbolTrigger` is valid, and it 
  represents the name of the environment.
  
  If kind is `matchfix`, both `openTrigger` and `closeTrigger` must be provided instead.

- `parse`

  A handler that will be invoked when the trigger is encountered in the
  LaTeX input. 
  
  It will be passed a `parser` object that can be used to parse the
  input. 
  
  The `parse` handler is invoked when the preconditions for the entry are met. 
  For example, an `infix` entry will only be invoked if the trigger is 
  encountered in the LaTeX input and there is a left-hand side to the operator.
  
  The signature of the `parse` handler will vary depending on the `kind`. 
  For example, for an entry of kind `infix` the left-hand side argument
  will be passed to the `parse` handler. See below for more info about parsing
  for each `kind`.

  The `parse` handler should return a MathJSON expression or `null` if the
  expression is not recognized. When `null` is returned, the Compute Engine
  Natural Parser will backtrack and attempt to find another handler that matches
  the current token. If there can be no ambiguity and the expression is not
  recognized, the `parse` handler should return an `["Error"]` expression. In
  general, it is better to return `null` and let the Compute Engine Natural
  Parser attempt to find another handler that matches the current token.
  If none is found, an `["Error"]` expression will be returned.


- `serialize`

  A handler that will be invoked when the `expr.latex` property is
  read. It will be passed a `Serializer` object that can be used to serialize
  the expression. The `serialize` handler should return a LaTeX string. See
  below for more info about serialization.

  If a `serialize` handler is provided, the `name` property must be provided as
  well.

- `name`
  
  The name of the MathJSON symbol associated with this entry.
  
  If provided, a default `parse` handler will be used that is equivalent to:
  `parse: name`.

  It is possible to have multiple definitions with the same triggers, but the
  `name` property must be unique. The record with the `name` property will be used
  to serialize the expression. A `serialize` handler is invalid if the `name`
  property is not provided.
  
  The `name` property must be unique. However, multiple entries
  can have different triggers that produce the same expression. This is useful
  for synonyms, such as `\operatorname{floor}` and `\lfloor`...`\rfloor`.

- `standaloneSymbol`

  Set it to `true` when the LaTeX of this entry, written with no operands,
  reads back as the symbol `name`. This is the case for a constant (`\pi`), a
  set (`\emptyset`) and a function command (`\sin`).

  When it is not `true`, a symbol with no operands is written
  `\mathrm{Name}`, and the `serialize` handler of the entry is not used for
  it. See [Serializing a Symbol](#serializing-a-symbol).

  **Default**: `false`

The examples below define individual entries. To try one, register it
with `ce.latexSyntax.addEntries([entry])` on a fresh engine. Use a separate
engine for each example that overrides a built-in command.

#### Expressions

The most general type of entry is one of kind `expression`. If no `kind`
property is provided, the kind is assumed to be `expression`.

For entries of kind `expression` the `parse` handler is invoked when the trigger
is encountered in the LaTeX input. The `parse` handler is passed a `parser`
object that can be used to parse the input.

The kind `expression` is suitable for a simple symbol, for example a
mathematical constant. It can also be used for more complex constructs, such as
to parse a series of tokens representing an integral expression. In this case,
the `parse` handler would be responsible for parsing the entire expression and
would use the `parser` object to parse the tokens.

If the tokens are not recognized, the `parse` handler should return `null` and
the parser will continue to look for another handler that matches the current
token.

#### Functions

The `function` kind is a special case of `expression` where the expression is a
function, possibly using multi-character symbols, as in
`\operatorname{concat}`. 

Unlike an `expression` entry, after the `parse` handler is invoked, the 
parser will look for a pair of parentheses to parse the arguments of the 
function and apply them to the function.

The parse handler should return the symbol corresponding to the function,
such as `Concatenate`. As a shortcut, the `parse` handler can be provided as an
Expression. For example:

```javascript
const entry = {
  kind: "function",
  symbolTrigger: "concat",
  parse: "Concatenate"
};
```

#### Operators: prefix, infix, postfix

The `prefix`, `infix` and `postfix` kinds are used for operators.

Entries for `prefix`, `infix` and `postfix` operators must include a
`precedence` property. The `precedence` property is a number that indicates the
precedence of the operator. The higher the number, the higher the precedence,
that is the more "binding" the operator is.

For example, the `precedence` of the `Add` operator is 275
(`ADDITION_PRECEDENCE`), while the `precedence` of the `Multiply` operator is
390 (`MULTIPLICATION_PRECEDENCE`).

In `1 + 2 * 3`, the `Multiply` operator has a **higher** precedence than the
`Add` operator, so it is applied first.

The precedence range is an integer from 0 to 1000.

Here are some rough ranges for the precedence:

- 800: prefix and postfix operators: `\lnot` etc...
  - `POSTFIX_PRECEDENCE` = 810: `!`, `'`
- 700: some arithmetic operators
  - `EXPONENTIATION_PRECEDENCE` = 700: `^`
- 600: some binary operators
  - `DIVISION_PRECEDENCE` = 600: `\div`
- 300: some logic and arithmetic operators: `\land`, `\lor` etc...
  - `MULTIPLICATION_PRECEDENCE` = 390: `\times`
- 200: arithmetic operators, inequalities:
  - `ADDITION_PRECEDENCE` = 275: `+` `-`
  - `ARROW_PRECEDENCE` = 270: `\to` `\rightarrow`
  - `ASSIGNMENT_PRECEDENCE` = 260: `:=`
  - `COMPARISON_PRECEDENCE` = 245: `\lt` `\gt`
  - 241: `\leq`
- 0: `,`, `;`, etc...

An **infix** handler receives the expression to its left. It must read
the right operand. Here the parser stops before another operator of the
same or lower precedence, so the operation associates to the left.

```javascript
const entry = {
  kind: "infix",
  latexTrigger: "\\oplus",
  precedence: 275,
  parse: (parser, lhs, until) => {
    const rhs = parser.parseExpression({ ...until, minPrec: 276 });
    return rhs === null ? null : ["Concatenate", lhs, rhs];
  },
};
```

A **prefix** handler reads its operand from the tokens that follow the
operator. This example interprets `\neg x` as arithmetic negation.

```javascript
const entry = {
  kind: "prefix",
  latexTrigger: "\\neg",
  precedence: 400,
  parse: (parser, until) => {
    const rhs = parser.parseExpression({ ...until, minPrec: 400 });
    return rhs === null ? null : ["Negate", rhs];
  },
};
```

A **postfix** handler receives the operand that precedes the operator.
For example, a factorial uses the literal `!` token. The LaTeX command
`\!` adjusts spacing.

```javascript
const entry = {
  kind: "postfix",
  latexTrigger: "!",
  precedence: 810,
  parse: (parser, lhs) => ["Factorial", lhs],
};
```

#### Environment

For a LaTeX environment, `symbolTrigger` gives the name between the braces
of `\begin{…}`. The `parseTabular()` method reads the cells into rows.
Wrap each row and the array of rows in MathJSON `List` expressions.

```javascript
const entry = {
  kind: "environment",
  symbolTrigger: "matrix",
  parse: (parser) => {
    const rows = parser.parseTabular();
    if (!rows) return null;
    return ["Matrix", ["List", ...rows.map(row => ["List", ...row])]];
  },
};
```

#### Matchfix

The `matchfix` kind is used for LaTeX commands that are used to enclose an
expression. 

The `openTrigger` and `closeTrigger` indicate the LaTeX commands
that enclose the expression. The `parse` handler is passed a `parser` object and
the "body" (the expression between the open and close delimiters). The `parse`
handler should return a MathJSON expression.

```javascript
const entry = {
  kind: "matchfix",
  openTrigger: '\\lvert',
  closeTrigger: '\\rvert',
  parse: (parser, body) => {
    return ["Abs", body];
  },
};
```

### Parsing

When parsing a LaTeX string, the first step is to tokenize the string according
to the LaTeX syntax. For example, the input string `\frac{ab}{10}` will result
in the tokens `["\\frac", "{", "a", "b", "}", "{", "1", "0", "}"]`. 

Note that each LaTeX command is a single token, but that digits and ordinary 
letters are each separate tokens.

The `parse` handler is invoked when the trigger is encountered in the LaTeX
token strings.

A function entry can name its operator directly. For instance, to read
`\quot(1,2)` as a division, use `kind: "function"`. The parser handles
the parentheses and the comma.

```javascript
const entry = {
  kind: "function",
  latexTrigger: "\\quot",
  parse: "Divide",
};
```

To handle other argument forms, supply a function for `parse`. The
`parser` argument lets you inspect and consume tokens.

- `parser.peek` is the current token.
- `parser.index` is the index of the current token. If backtracking is
  necessary, it is possible to set the index to a previous value.
- `parser.nextToken()` returns the next token and advances the index.
- `parser.skipSpace()` in LaTeX math mode, skip over "space" which includes
  space tokens, and empty groups `{}`. Whether space tokens are skipped or not
  depends on the `skipSpace` option.
- `parser.skipVisualSpace()` skip over "visual space" which includes space
  tokens, empty groups `{}`, and commands such as `\,` and `\!`.
- `parser.match(token)` consumes one matching token and returns a boolean.
- `parser.matchAll(tokens)` consumes the entire sequence on a match and
  returns `false` if it doesn't match.
- `parser.matchAny(tokens)` consumes and returns the first token if it's
  one of the alternatives. Otherwise it returns an empty string.
- `parser.parseChar()` reads a character, including one encoded with
  `\char` or `\unicode`.
- `parser.parseGroup()` return an expression if the next token is a group begin
  token `{` followed by a sequence of LaTeX tokens until a group end token `}`
  is encountered, or `null` otherwise.
- `parser.parseToken()` return an expression if the next token can be parsed as
  a MathJSON expression, or `null` otherwise. This is useful when the argument
  of a LaTeX command can be a single token, for example for `\sqrt5`. Some, but
  not all, LaTeX commands accept a single token as an argument.
- `parser.parseOptionalGroup()` return an expression if the next token is an
  optional group begin token `[` followed by a sequence of LaTeX tokens until an
  optional group end token `]` is encountered, or `null` otherwise.
- `parser.parseExpression()` return an expression if the next tokens can be
  parsed as a MathJSON expression, or `null` otherwise. After this call, there
  may be some tokens left to parse.
- `parser.parseArguments()` return an array of expressions if the next tokens
  can be parsed as a sequence of MathJSON expressions separated by a comma, or
  `null` otherwise. This is useful to parse the argument of a function. For
  example with `f(x, y, z)`, the arguments would be `[x, y, z]`.

If the `parse()` handler returns `null`, the parser will continue to look for
another handler that matches the current token.

To read `\quot{1}{2}`, use `parseGroup()` twice. Try this entry in place
of the function entry above.

```javascript
const entry = {
  latexTrigger: "\\quot",
  parse: (parser) => {
    const numerator = parser.parseGroup();
    const denominator = parser.parseGroup();
    if (numerator === null || denominator === null) return null;
    return ["Divide", numerator, denominator];
  },
};
```

For a binary operator such as `1\div 2`, use an infix entry. The parser
supplies the numerator as `lhs`.

```javascript
const entry = {
  latexTrigger: "\\div",
  kind: "infix",
  precedence: 390,
  parse: (parser, lhs, until) => {
    const rhs = parser.parseExpression({ ...until, minPrec: 391 });
    return rhs === null ? null : ["Divide", lhs, rhs];
  },
};
```

### Binding a Name in a Custom Entry

A custom entry that declares a name — a `with` clause, a loop form — reads
its binder with `parser.binderSymbol()` and rewrites the body with
`parser.rebindSubscripts()`, not with `parser.parseSymbol()`.

The reason is the reading of a subscripted name. When `n` is declared as a
list, `n_{0}` is the element access `At(n, 0)` everywhere, except in a
binder position, where it is the new name `n_0`: the index of a sum, the
variable of a comprehension, a local of a `where` clause. The built-in
binders use the two methods below for that, and a custom entry needs them
too, because `parseSymbol()` cannot read `n_{0}` as a new name when `n` is a
list.

- `parser.binderSymbol(expr)` gives the name that `expr` declares in a
  binder position: a symbol is its own name, the `At(n, 0)` that the symbol
  parser made from `n_{0}` is `"n_0"`, and any other expression gives
  `null`.
- `parser.rebindSubscripts(expr, names)` replaces, in `expr`, each such
  element access whose name is in `names` with the name. A body that was
  parsed before the clause (the left-hand side of an infix entry) is
  rewritten the same way.

```javascript
// `expr \operatorname{with} a = v_1, b = v_2` parses to
// `Block(Declare(a, "unknown", v_1), Declare(b, "unknown", v_2), expr)`
const entry = {
  symbolTrigger: "with",
  kind: "infix",
  associativity: "none",
  precedence: 21,
  parse: (parser, lhs, until) => {
    const terminator = {
      minPrec: 21,
      condition: (p) => {
        if (until.condition?.(p)) return true;
        const saved = p.index;
        p.skipVisualSpace();
        const isComma = p.peek === ",";
        p.index = saved;
        return isComma;
      },
    };
    const names = new Set();
    const block = [];
    do {
      parser.skipVisualSpace();
      // The binding is read as an expression: with `n` a list, the
      // left-hand side of `n_{0} = 2` is `At(n, 0)`, which
      // `binderSymbol()` reads as the new name `n_0`.
      let binding = parser.parseExpression(terminator);
      if (binding === null || binding[0] !== "Equal") return null;
      binding = parser.rebindSubscripts(binding, names);
      const name = parser.binderSymbol(binding[1]);
      if (name === null) return null;
      names.add(name);
      block.push(["Declare", name, "unknown", binding[2]]);
      parser.skipVisualSpace();
    } while (parser.match(","));
    if (block.length === 0) return null;
    // The body was parsed before the clause: its `n_{0}` is `At(n, 0)`
    // until it is rebound to the local.
    block.push(parser.rebindSubscripts(lhs, names));
    return ["Block", ...block];
  },
};
```

With this entry and `n` declared `list<number>`,
`n_{0}+1\operatorname{with}n_{0}=2` parses to
`["Block", ["Declare", "n_0", "unknown", 2], ["Add", "n_0", 1]]`
and evaluates to `3`; `n_{1}` outside the clause is still the first element
of `n`.

### Serializing

When serializing a MathJSON expression to a LaTeX string, the `serialize()`
handler is invoked. You must specify a `name` property to associate the
serialization handler with a MathJSON symbol.

```javascript
const entry = {
  name: "Concatenate",
  kind: "function",
  latexTrigger: "\\concat",
  serialize: (serializer, expr) =>
    "\\concat" + serializer.wrapArguments(expr),
};
ce.latexSyntax.addEntries([entry]);
console.log(ce.expr(["Concatenate", 1, 2]).latex);
// ➔ \concat(1, 2)
```

Reading `.latex` invokes the serializer. The dictionary entry controls the
notation. To define what the function computes, see
[Extending the Compute Engine](/compute-engine/guides/augmenting/).

Note that we did not provide a `parse()` handler: if a `name` property is
provided, a default `parse` handler will be used that is equivalent to:
`parse: name`.

It is possible to have multiple definitions with the same triggers, but the
`name` property must be unique. The record with the `name` property will be used
to serialize the expression. A `serialize` handler is invalid if the `name`
property is not provided.

#### Serializing a Symbol

An entry is used to serialize a symbol with no operands only when it sets
`standaloneSymbol: true`. This applies to a constant such as `Pi`, and to an
operator used as a value, such as the `Sin` in `["Map", "xs", "Sin"]`.

The reason is that most entries describe a notation that needs operands. With
no operands, the entry for `Factorial` gives `!` and the entry for `Abs` gives
`\left|\right|`, and these do not read back as the symbol. So the default is the
spelling that always reads back: `\mathrm{Name}`.

```js
const syntax = new LatexSyntax({
  dictionary: [
    ...LATEX_DICTIONARY,
    { name: "PlasticRatio", latexTrigger: "\\rho", standaloneSymbol: true },
  ],
});
const ce = new ComputeEngine({ latexSyntax: syntax });

ce.parse("\\rho + 1").json;
// ➔ ["Add", "PlasticRatio", 1]

ce.parse("\\rho + 1").latex;
// ➔ \rho+1
```

Without `standaloneSymbol: true`, `\rho` is still parsed as `PlasticRatio`,
but the symbol is written `\mathrm{PlasticRatio}`.

**To change the LaTeX of a symbol of the default dictionary**, remove its
entry and add your own. The `name` of an entry must be unique, so the default
entry is filtered out. For example, the constant `EulerGamma` is written
`\operatorname{EulerGamma}` by default, because `\gamma` is often a variable.
To write it `\gamma`:

```js
const syntax = new LatexSyntax({
  dictionary: [
    ...LATEX_DICTIONARY.filter((entry) => entry.name !== "EulerGamma"),
    { name: "EulerGamma", latexTrigger: "\\gamma", standaloneSymbol: true },
  ],
});
const ce = new ComputeEngine({ latexSyntax: syntax });

ce.expr(["Add", "EulerGamma", 1]).latex;
// ➔ 1+\gamma

ce.parse("\\gamma + 1").json;
// ➔ ["Add", 1, "EulerGamma"]
```

The five number symbols whose spelling is a serialization option
(`positiveInfinity`, `negativeInfinity`, `notANumber`, `imaginaryUnit` and
`exponentialE`) do not need the flag.

**To add entries to a running engine**, call `ce.latexSyntax.addEntries(entries)`.
The next parse or serialization uses them. The default dictionary and the array
given as the `dictionary` option are not modified. An engine created without the
`latexSyntax` option has its own `LatexSyntax`, so the entries apply to that
engine only; a `LatexSyntax` instance given to several engines is shared, and
the entries apply to all of them.

```js
ce.declare("Sq", "(number) -> number");
ce.box(["Sq", 3]).latex;
// ➔ \operatorname{Sq}(3)

ce.latexSyntax.addEntries([
  { name: "Sq", kind: "function", latexTrigger: "\\operatorname{sq}" },
]);

ce.box(["Sq", 3]).latex;
// ➔ \operatorname{sq}(3)

ce.parse("\\operatorname{sq}(3)").json;
// ➔ ["Sq", 3]
```

## Using a New Function with a Mathfield

You may also want to use your new function with a mathfield.

First you need to define a LaTeX macro so that the mathfield knows how to render
this command. Let's define the `\smallfrac` macro.

```js
const mfe = document.querySelector("math-field");

mfe.macros = {
  ...mfe.macros,
  smallfrac: {
    args: 2,
    def: "{}^{#1}\\!\\!/\\!{}_{#2}",
  },
};
```

The `def` property tells MathLive how to display `\smallfrac`. Register
the [two-argument parser](#customizing-the-latex-dictionary) for the same
command with the Compute Engine so it can interpret the fraction.

The `#1` token in `def` is a reference to the first argument and `#2` to the
second one.

You may also want to define an inline shortcut to make it easier to input the
command.

With the code below, we define a shortcut "smallfrac".

When typed, the shortcut is replaced with the associated LaTeX.

The `#@` token represents the argument to the left of the shortcut, and the `#?`
token represents a placeholder to be filled by the user.

```js
mfe.inlineShortcuts = {
  ...mfe.inlineShortcuts,
  smallfrac: "\\smallfrac{#@}{#?}",
};
```

<ReadMore path="https://mathlive.io/mathfield/guides/shortcuts/" > 
Learn more about **Key Bindings and Inline Shortcuts**<Icon name="chevron-right-bold" />
</ReadMore>

You can now parse the input from a mathfield using:

```js
console.log(ce.parse(mfe.value).json);
```

To share this configuration with other mathfields on the page, set
`MathfieldElement.computeEngine = ce`. Use the same engine when you turn a
computed result back into LaTeX.

```js
const result = ce.parse(mfe.value).evaluate();
mfe.value = result.latex;
```
