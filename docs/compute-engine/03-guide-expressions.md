---
title: Expressions
description: Create expressions from LaTeX or MathJSON, inspect their structure and convert the results to JavaScript values or strings.
slug: /compute-engine/guides/expressions/
layout: single
date: Last Modified
sidebar:
  - nav: "universal"
toc: true
---

<Intro>
The Compute Engine produces and manipulates
[symbolic expressions](<https://en.wikipedia.org/wiki/Expression_(mathematics)>)
such as numbers, constants, variables and functions.
</Intro>

A [MathJSON expression](/math-json/) is data you can store or exchange.
The Compute Engine wraps that data in an `Expression` object so you can
inspect its structure, substitute values, or evaluate it. This is often
called **boxing**.

```live
const fromLatex = ce.parse("x^2 + 1");
const fromJson = ce.expr(["Add", ["Power", "x", 2], 1]);

console.log(fromLatex.isSame(fromJson)); // true
console.log(fromLatex.subs({ x: 3 }).evaluate().toString()); // 10
console.log(fromLatex.json); // ["Add", ["Power", "x", 2], 1]
```

The last line still contains `x`. Substitution returns a new expression
and leaves the original available for the next calculation.

When using the Epsil language frontend, `%` is the infix `Mod` operator and a
postfix `!` is `Factorial`:

```text
a % b       // Mod(a, b)
n!          // Factorial(n)
```

The postfix `!` must immediately follow its operand. Prefix `!x` remains
logical `Not`, and `x != y` remains `NotEqual`. Epsil also supports chained
collection indexing: `m[2][1]` is equivalent to `m[2, 1]`.

## Creating Expressions

**To create an expression from LaTeX**, use `ce.parse()` with your own
engine, or import the free function `parse` to use the shared engine.

```js
import { parse } from "@cortex-js/compute-engine";

const expr = parse("3 + x + y");
console.log(expr.operator);
// ➔ "Add"

console.log(expr.json);
// ➔ ["Add", "x", "y", 3]
```


**To create an `Expression` object from a MathJSON expression** use the `ce.expr()`
method.

The input of `ce.expr()` can be:
- a [MathJSON expression](/math-json/)
- an `Expression` (in which case it is returned as-is)
- an `ExpressionInput`, that is a MathJSON expression with some of its
  subexpressions already represented as `Expression` values.

The result is an `Expression` object.

```js
let expr = ce.expr(1.729e3);
console.log(expr.re);
// ➔ 1729

console.log(expr.isPositive);
// ➔ true

expr = ce.expr({ num: "+Infinity" });
console.log(expr.latex);
// ➔ "\infty"

expr = ce.expr(["Add", 3, "x"]);
console.log(expr.operator);
// ➔ "Add"
```

## Canonical Expressions

The **canonical form** of an expression is a conventional way of writing an
expression.

For example, the canonical form of a fraction is a reduced
rational number, written as a tuple of two integers, such that the GCD of the
numerator and denominator is 1, and the denominator is positive.

```live
const expr = ce.parse("\\frac{30}{-50}");
console.log(expr.json);
// ➔ ["Rational", -3, 5]
```

The canonical form of a rational with a denominator of 1 is an integer.

```js
const expr = ce.parse("\\frac{17}{1}");
console.log(expr);
// ➔ 17
```

**To determine if a non-canonical expression is a reduced (canonical) rational 
number** check that the GCD of the numerator and denominator is 1.

```js example
const input = ce.parse("\\frac{30}{50}", {form: 'raw'});
console.info(ce.expr(
  ["GCD", ["NumeratorDenominator", input]]
).evaluate().valueOf() === 1);
// ➔ false
```


The canonical form of an addition or multiplication will have its arguments
ordered in a canonical way.

```js
const expr = ce.parse("2+x+1");
console.log(expr.json);
// ➔ ["Add", "x", 3]
```

<ReadMore path="/compute-engine/guides/canonical-form/" > 
Read more about the **Canonical Form** <Icon name="chevron-right-bold" />
</ReadMore>

By default, `ce.expr()` and `ce.parse()` produce a canonical expression.

**To get a non-canonical expression instead**, use
`ce.expr(expr, {form: 'raw'})` or `ce.parse(latex, {form: 'raw'})`.

When using `ce.parse()`, the non-canonical form sticks closer to the original 
LaTeX input. When using `ce.expr()`, the non-canonical form matches the
input MathJSON.

```js
const latex = "\\frac{30}{-50}";

ce.parse(latex).json;
// canonical form ➔ ["Rational", -3, 5]

ce.parse(latex, { form: 'raw' }).json;
// raw form ➔ ["Divide", 30, ["Negate", 50]]

ce.expr(["Divide", 30, -50], { form: 'raw' }).json;
// non-canonical form ➔ ["Divide", 30, -50]
```

**To obtain the canonical representation of a non-canonical expression** use
`expr.canonical`.

A raw expression can contain syntax errors. Canonicalization can also
detect semantic errors, such as adding a boolean to a number. Check
[`expr.isValid` and `expr.errors`](#errors) on the canonical expression
before using input from an editor.

## String Representation

The `expr.toString()` method returns an [AsciiMath](https://asciimath.org/) string representation of the expression.

```live
let expr = ce.parse("3x^2+\\sqrt{2}");
console.log(expr.toString());
```

A template literal calls `expr.toString()` for you.

```live
const expr = ce.parse("3x^2+\\sqrt{2}");
console.log(`Expression: ${expr}`);
```

**To output an AsciiMath representation of the expression to the console** use
`expr.print()`.

```live
let expr = ce.parse("\\frac{1+\\sqrt{5}}{2}");
expr.print();
```

**To obtain a LaTeX representation of the expression** use `expr.latex` or
`expr.toLatex()` for additional formatting options.

```live
let expr = ce.parse("3x^2+\\sqrt{2}");
console.log(expr.latex);
```







## Unboxing

**To get plain MathJSON data**, read `expr.json`. This is called
**unboxing**. If the engine has already put the expression in canonical
form, the terms may appear in a different order from the input.

```js
const expr = ce.expr(["Add", 3, "x"]);
console.log(expr.json);
// ➔ ["Add", "x", 3]
```

**To customize the output**, call `expr.toMathJson(options)`. You can
include metadata, control shorthand notation, or exclude specific operators.
See [JsonSerializationOptions](/compute-engine/api/#jsonserializationoptions)
for the available settings.

```live
const expr = ce.parse("2 + \\frac{q}{p}");
console.log("expr.json:", expr.json);

console.log("expr.toMathJson():", expr.toMathJson({
  exclude: ["Divide"], // Don't use `Divide` functions,
  // use `Multiply`/`Power` instead
  shorthands: [], // Don't use any shorthands
}));
```




## Mutability

Unless otherwise specified, expressions are immutable.

The functions that manipulate Expressions, such as `expr.simplify()`,
`expr.evaluate()`, `expr.N()` return a new Expression, without modifying
`expr`.

However, the properties of the expression may change, since some of them may
depend on contextual information which can change over time.

For example, `ce.expr('n').isPositive` may return `undefined` if nothing is known 
about the symbol `n`. But if an assumption about the symbol is made later, or a value
assigned to it, then `ce.expr('n').isPositive` may take a different value.

```js
const expr = ce.expr("n");
console.log(expr.isPositive);
// ➔ undefined

ce.assume(ce.parse("n > 0"));
console.log(expr.isPositive);
// ➔ true
```

What doesn't change is the fact that `expr` represents the symbol `"n"`.

## Pure Expressions

A pure expression is an expression that produces no side effect (doesn't change
the state of the Compute Engine) and always evaluates to the same value when the same
arguments are applied to it.

The `Sin` function is pure: it evaluates to the same value when the
same arguments are applied to it.

On the other hand, the `Random` function is not pure: by
its nature it evaluates to a different value on every evaluation.

Numbers, symbols and strings are pure.

### Effects

Being impure is not a single thing: an expression is impure because it carries
one or more **effects**. There are nine of them — `console`, `entropy`,
`environment`, `fs_read`, `fs_write`, `network`, `random`, `scope` and `time`.
`Random` carries `random` (it draws from the ambient random stream); `Assign`,
`Declare` and `Assume` carry `scope` (they mutate a binding that outlives the
call). An expression with no effects is pure. Effects can also be declared as
part of a function's type — see
[Effect Specifiers](/compute-engine/guides/types/#effect-specifiers).

**To check if an expression is pure** use `expr.isPure`.

**To find out *which* effects it carries** use `expr.effects`: `undefined` when
there are none, `'any'` when the effects are not known, otherwise the labels in
alphabetical order. It reports what evaluating the expression **does**, not
what the value it produces **can do** if you later invoke it — a symbol bound
to a drawing function has no effects, because evaluating it just yields the
function. The latent effects of a callable live on its type, as
`expr.type.effects`.

```js
ce.parse("1 + x^2").effects;                     // ➔ undefined
ce.box(["Random"]).effects;                      // ➔ ["random"]
ce.box(["Assign", "q", 1]).effects;              // ➔ ["scope"]

ce.assign("rf", ce.box(["Function", ["Random"], "x"]));
ce.box("rf").effects;                            // ➔ undefined (producing)
ce.box("rf").type.effects;                       // ➔ ["random"] (invoking)
ce.box(["Map", "rf", ["List", 1, 2]]).effects;   // ➔ ["random"]
```

### Purity Is Computed, Not Looked Up

The effects of a function expression are not simply "the operator's effects
plus every operand's effects". They are computed by looking at what the
expression will actually *do*, following symbols through their current
bindings. Four consequences are worth knowing:

- **Held content contributes nothing.** `Hold` never evaluates its operand, so
  `Hold(Random())` is pure. The draw resurfaces where the content is forced:
  `ReleaseHold(Hold(Random()))` is impure.

- **A frame discharges what it delimits.** `WithRandomSeed(42, Random())` is
  pure. The frame absorbs the draws inside it, and the whole block genuinely
  replays identically on re-evaluation — which is exactly what purity claims.
  (Two `Random()` calls *within* one frame still return different values; that
  is the frame's stream advancing, not an effect escaping.) A `scope` write is
  not discharged: `WithRandomSeed(42, Block(Assign(x, 1), Random()))` is
  impure.

- **A function literal is pure; its arrow carries the effect.** `x |-> Random()`
  is pure — building the function draws nothing. The effect lives on its type,
  `(unknown) random -> number`, and fires when the function is applied.

- **Callbacks are resolved through their bindings.** `Map(f, xs)` is pure
  exactly when `f` is. If `f` is currently bound to a drawing function, the
  whole expression is impure; reassign `f` to a pure function and it becomes
  pure.

```js
ce.box(["Hold", ["Random"]]).isPure;                  // ➔ true
ce.box(["WithRandomSeed", 42, ["Random"]]).isPure;    // ➔ true
ce.box(["Function", ["Random"], "x"]).isPure;         // ➔ true

ce.assign("f", ce.box(["Function", ["Random"], "x"]));
ce.box(["Map", "f", ["List", 1, 2, 3]]).isPure;       // ➔ false

ce.assign("f", ce.box(["Function", ["Multiply", "x", 2], "x"]));
ce.box(["Map", "f", ["List", 1, 2, 3]]).isPure;       // ➔ true
```

## Checking the Kind of Expression

To identify if an expression is a number literal, a symbol, a function expression
or a string, use **type guards**. Type guards narrow the type of the expression
and provide type-safe access to properties specific to that expression type:

<div className="symbols-table first-column-header" style={{"--first-col-width":"18ch"}}>

| Kind           | Type Guard                  |
| :------------- | :---------------------------------- |
| **Number Literal**     | `isNumber(expr)`              |
| **Function Expression**   | `isFunction(expr)` or `isFunction(expr, 'Add')`  |
| **Symbol**     | `isSymbol(expr)` or `isSymbol(expr, 'Pi')`  |
| **String**     | `isString(expr)`         |

</div>

After using a type guard, you can safely access properties specific to that type:

```js
import { isNumber, isSymbol, isFunction } from '@cortex-js/compute-engine';

const expr = ce.parse("3.14");

// Check if it's a number and access its numeric value
if (isNumber(expr)) {
  console.log(expr.numericValue);  // Type-safe access
  console.log(expr.isNumberLiteral); // Always true for number literals
}

// Check if it's a symbol and access its name
const sym = ce.parse("x");
if (isSymbol(sym)) {
  console.log(sym.symbol);  // Type-safe access to symbol name
}

// Check for a specific symbol in one step
if (isSymbol(sym, 'Pi')) {
  // sym is the Pi symbol
}

// Check if it's a function and access its operands
const fn = ce.parse("2 + 3");
if (isFunction(fn)) {
  console.log(fn.operator);  // "Add"
  console.log(fn.ops.length); // 2
  console.log(fn.op1, fn.op2); // Access first and second operands
}

// Check for a specific operator in one step
if (isFunction(fn, 'Add')) {
  // fn is a function expression with operator "Add"
  console.log(fn.op1, fn.op2);
}
```

For convenience, use the `sym()` and `numericValue()` helpers to skip
explicit type checking:

```js
import { sym, numericValue } from '@cortex-js/compute-engine';

const expr = ce.parse("Pi");
if (sym(expr) === 'Pi') {
  // This is the Pi symbol
}

// Extract the numeric value of an expression, or undefined if not a number literal
const val = numericValue(ce.parse("3.14"));  // number | NumericValue | undefined
```

### The Shape of an Expression Before Evaluation

Two properties of an expression tell different things about a collection:

- `expr.isCollection` (and `expr.count`, `expr.each()`, `expr.at()`) tells
  whether a collection value is present that can be walked **now**.
- `expr.staticShape` tells which collection shape the expression
  **promises**. It is `{ indexed, count, elementType }`, or `undefined` when
  the expression promises no collection. It reads a call or a symbol from its
  type, without evaluating it. For a collection value it reads the
  collection's own `count`: for a lazy view over a computed source, such as
  `Join(f(1), [4])` or a `Filter`, that count evaluates the source, which
  calls `f` or runs the filter's function once per element.

For a slice returned by a function literal, the bounds can tell you how many
positions the result has even before you supply the source list. For example,
with `T` declared as `list<real>`, the call `Apply((i: real) ↦ T[1..i], 2)`
has `staticShape.count` equal to `2`. Its `count` is still `undefined`.
Joining that call with `[3]` using `ListJoin` gives a promised length of
`3`. When a bound depends on an unavailable value, the length can remain
unknown.

The same calculation works for a named helper when the engine can read
its function definition. With `f(lo, hi) = T[lo..hi]` and `T: list<real>`,
`ListJoin(f(2, 3), f(1, 3))` has `staticShape.count` equal to `5` even
when the host has yet to supply `T`.

A call of a function that returns a list has no value before it is evaluated,
but its type gives its shape:

```js
ce.assign('f', ce.parse('n \\mapsto [n, n+1, n+2, \\frac{n}{2}]'));
const call = ce.parse('f(3)');

call.isCollection;
// ➔ false
call.count;
// ➔ undefined
call.staticShape;
// ➔ { indexed: true, count: 4, elementType: 'rational' }
call.evaluate().toString();
// ➔ [3,4,5,3/2]

ce.declare('g', '(integer) -> list<real>');
ce.parse('g(3)').staticShape;
// ➔ { indexed: true, count: undefined, elementType: 'real' }

ce.parse('\\sin(x)').staticShape;
// ➔ undefined
```

A symbol declared with a collection type and no value (`L: vector<2>`) gives
its declared shape. A call of a name that was never declared gives
`undefined`: its type is a guess, not a promise. An `If` with an else branch
whose branches are collections gives the shape they agree on.

The elements still come from the value: when the value does not have the
declared type, `each()` can give another number of elements than
`staticShape.count`.

## Accessing the Value of an Expression

**To access the expression as a MathJSON expression** use
`expr.json`. To access the evaluated value as MathJSON, evaluate first:
`expr.evaluate().json`.

**To access the value of an expression as a JavaScript primitive** use
`expr.valueOf()`. The result is a JavaScript primitive, such as a number, string or
boolean. When converting to a number, the result may have lost precision if the
original expression had more than 15 digits of precision.


**To access the value of an expression as a JavaScript number** use
`expr.re`. The result is the real part of the number, as a JavaScript number, 
or `NaN` if the expression is not a number. Use `expr.im` to get the imaginary part.

In general, expressions need to be evaluated before they can be converted to a
JavaScript primitive. For example, `ce.parse("2 + 3").valueOf()` will return
`"2 + 3"`, while `ce.parse("2 + 3").evaluate().valueOf()` will return `5`.

If the expression is a number literal or a symbol with a numeric value, the
`expr.value` property will return the value of the expression as `Expression`
or `undefined` if the expression is not a number.



## Errors

When parsing incomplete input, the Compute Engine keeps as much of the
expression as possible. It inserts `Error` expressions where it encounters
problems. **Check `expr.isValid` before evaluating the input.** To inspect
all the problems, read `expr.errors`.

```live
const expr = ce.parse("\\frac{1}{}");
if (expr.isValid) {
  console.log(expr.evaluate().toString());
} else {
  console.log(expr.errors.map(error => error.json));
  // ➔ [["Error", "'missing'"]]
}
```

Try putting `2` in the empty denominator. The same code now prints `1/2`.

### Parsing Errors

In `["Error", cause, location]` the cause is a string or an `ErrorCode`
expression with additional details. The optional location identifies the
affected input. For example, the parser can preserve an unknown command
in a `LatexString`.

```js
console.log(ce.parse("\\oops").json);
// ➔ ["Error", "'unexpected-command'", ["LatexString", "'\\oops'"]]

console.log(ce.parse("1+\\frac{2}").json);
// ➔ ["Add", 1, ["Divide", 2, ["Error", "'missing'"]]]
```

### Semantic Errors

A syntactically complete expression can still have the wrong type of
argument. For example, `\frac{1}{2=x}` puts an equation in the denominator.
The raw parse preserves that structure. When the engine resolves the
definition of `Divide`, it expects a number there.

```live
const raw = ce.parse("\\frac{1}{2=x}", { form: "raw" });
console.log(raw.json);
// ➔ ["Divide", 1, ["Equal", 2, "x"]]
console.log(raw.canonical.isValid); // false
console.log(raw.canonical.errors.map(error => error.json));
```

Move the closing brace before the equals sign to get `\frac{1}{2}=x`.
The equation now compares the fraction with `x`.

<div className="symbols-table first-column-header"  style={{"--first-col-width":"26ch"}}>

| Error Code                     | Meaning                                                                                                          |
| :----------------------------- | :--------------------------------------------------------------------------------------------------------------- |
| `syntax-error`                 | the parsing could not continue                                                                                   |
| `missing`                      | an expression was expected                                                                                       |
| `unexpected-argument`          | too many arguments provided                                                                                      |
| `expected-argument`            | not enough arguments provided                                                                                    |
| `expected-expression`          | an expression was expected inside an enclosure (parentheses)                                                     |
| `assignment-to-list-element`   | `d["x"] := v` with a string index, `L[k] := v` in a `let` statement or a `where` item, and `n_{k} := v` outside a block are not supported; `L[k] := v` alone is `L := ReplaceAt(L, k, v)`, and gives this error at evaluation when `L` has no value |
| `assignment-to-library-function` | `a+b := v`, `\sin(x) := v` and `N_n := v` are not supported: the assignment would replace a function of a library; declare the name first with `ce.declare()` to replace it |
| `assignment-to-function-value` | `f_3 := v` when `f` is a function of the scope: `f_3` is `f(3)`, the value of the function, which an assignment cannot change; use another name |
| `invalid-subscripted-name`     | `T_{1/2} := v`: the subscript makes no valid name; write a text subscript, such as `T_{\text{half}}` |
| `invalid-sequence-subscript`   | `a_{2n} := v` when `a` is a sequence, or `g_{n+1} := 5`: the subscript is neither an index variable nor an index variable plus or minus an integer that the value uses; define the sequence for the index, as in `a_n := …` |
| `unexpected-command`           | the command is unknown, or not applicable in the current parsing context                                         |
| `unexpected-token`             | the character does not apply to the current parsing context                                                      |
| `incompatible-type`          | the type of the provided argument does not match the expected type                                                         |
| `invalid-symbol`           | the symbol cannot be used (see [MathJSON Symbols](/math-json/#symbols))                                      |
| `expected-closing-delimiter`   | a closing `}` was expected, but is missing                                                                       |
| `unexpected-closing-delimiter` | a closing `}` was encountered, but not expected                                                                  |
| `expected-environment-name`    | the name of an environment should be provided with a `\begin` or `\end` command                                  |
| `unknown-environment`          | the environment name provided cannot be parsed                                                                   |
| `unbalanced-environment`       | the named used with the `\begin` and `\end` commands should match                                                |
| `unexpected-operator`          | the operator does not apply to the current parsing context. Could be an infix or postfix operator without a rhs. |
| `unexpected-digit`             | the string included some characters outside of the range of expected digits                                      |
| `expected-string-argument`     | the argument was expected to be a string                                                                         |
| `unexpected-base`              | the base is outside of the expected range (2..36)                                                                |
| `iteration-limit-exceeded`     | a loop has reached the maximum iteration limit                                                                   |

</div>

**Try other inputs** to see which problems your application may need to
handle. The example logs the errors separately from the surrounding expression.

```live
for (const latex of ["x+", "\\begin{oops}\\end{oops}", "x_{a", "1+(2=2)+3"]) {
  const expr = ce.parse(latex);
  console.log(latex, expr.errors.map(error => error.json));
}
```
