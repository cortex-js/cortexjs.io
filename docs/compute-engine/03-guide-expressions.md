---
title: Expressions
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

In the Compute Engine, expressions are represented internally using the
[MathJSON format](/math-json/).

They are wrapped in a JavaScript object, an instance of the `Expression` class.

Unlike the plain data types used by JSON, `Expression` objects allow an IDE, such
as **Visual Studio Code (VS Code)**, to provide hints in the editor regarding the
methods and properties available.

Expressions can be created from a LaTeX string or from a raw MathJSON
expression.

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

**To create a Expression from a LaTeX string** use the `parse()` or `ce.parse()`
function. You would use `ce.parse()` if you want to use a custom instance of 
the `ComputeEngine` class.

```js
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
const expr = ce.parse("2+x+\\pi+\\sqrt2+1");
console.log(expr.json);
// ➔ ["Add", "Pi", ["Sqrt", 2], "x", 1, 2]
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

ce.parse(latex);
// canonical form ➔ ["Rational", -3, 5]

ce.parse(latex, { form: 'raw' });
// non-canonical form ➔ ["Divide", 30, -50]

ce.expr(["Divide", 30, -50], { form: 'raw' });
// non-canonical form ➔ ["Divide", 30, -50]
```

**To obtain the canonical representation of a non-canonical expression** use
`expr.canonical`.

A non-canonical expression may include errors as a result of parsing from LaTeX,
if the LaTeX input contained LaTeX syntax errors.

A canonical expression may include additional errors compared to a non-canonical
expression, for example `["Divide", 2, 5, 6]` (three arguments instead of two),
`["Add", 2, "True"]` (mismatched argument type, expected a number but got a
boolean).

The canonical form of an expression which is not valid will include one or more
`["Error"]` expressions indicating the nature of the problem.

**To check if an expression contains errors** use `expr.isValid`. The `expr.errors`
property returns a list of all the `["Error"]` subexpressions.


When doing this check on a canonical expression it takes into consideration not
only possible syntax errors, but also semantic errors (incorrect number or
type of arguments, etc...).




## String Representation

The `expr.toString()` method returns an [AsciiMath](https://asciimath.org/) string representation of the expression.

```live
let expr = ce.parse("3x^2+\\sqrt{2}");
console.log(expr.toString());
```

When used in a context where a string is expected, the `expr.toString()` method
is called automatically.

```live
let expr = ce.parse("3x^2+\\sqrt{2}");
console.log(expr);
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

**To access the MathJSON expression of a expression as plain JSON** use
the `expr.json` property. This property is an "unboxed" version of the
expression.

```js
const expr = ce.expr(["Add", 3, "x"]);
console.log(expr.json);
// ➔ ["Add", 3, "x"]
```

**To customize the format of the MathJSON expression returned by `expr.json`**
use the `ce.toMathJson()` method.

Use this option to control:

- which metadata, if any, should be included
- whether to use shorthand notation
- to exclude some functions

See [JsonSerializationOptions](/compute-engine/api#jsonserializationoptions)
for more info about the formatting options available.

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

Sometimes, things go wrong.

If a expression is not valid, the `expr.isValid` property will be set to
`false`, and the `expr.errors` property will contain a list of all the
`["Error"]` subexpressions.

When something goes wrong the Compute Engine uses an
`["Error", <cause>, <location>]` expression.


The `<cause>` argument provides details about the nature of the problem. This
can be either a string or an `["ErrorCode"]` expression if there are additional
arguments to the error.

For example if the problem is that an argument of a function expression is a
boolean when a number was expected, an expression such as
`["Error", ["ErrorCode", "'incompatible-type'", "'number'", "'boolean'"]]` could
be returned.

The `<location>` argument indicates the context of the error. This can be a
`["Latex"]` expression when the problem occurred while parsing a LaTeX string,
or another expression if the problem was detected later.

### Parsing Errors

When parsing a LaTeX expression, the Compute Engine uses the **maximum effort**
doctrine. That is, even partially complete expressions are parsed, and as much
of the input as possible is reflected in the MathJSON result.

If required operands are missing (the denominator of a fraction, for example), a
`["Error", ""missing""]` error expression is inserted where the missing operand
should have been.

Problems that occur while parsing a LaTeX string will usually indicate a LaTeX
syntax error or typo: missing `}`, mistyped command name, etc...

### Semantic Errors

Some errors are not caught until an expression is bound, that is until an
attempt is made to associate its symbols to definitions.
This could include errors such as missing or mismatched arguments.

Some errors that could be considered LaTeX syntax errors may not surface until
binding occurs.

For example `\frac{1}{2=x}` (instead of `\frac{1}{2}=x`) will be parsed as
`["Divide", 1, ["Equal", 2, x]]`. The fact that the second argument of the
`"Divide"` function is a boolean and not a number will not be detected until the
definition for `"Divide"` has been located.

Name binding is done lazily, not upon boxing. To force the binding to occur,
request the canonical version of the expression.

**To check if an expression includes an `["Error"]` subexpression** check the
`expr.isValid` property.

**To get the list of all the `["Error"]` subexpression** use the `expr.errors`
property.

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

```ts
console.log(ce.parse("\\oops").json);
// ➔ ["Error", ["ErrorCode","'unexpected-command'","'\\oops'"], ["Latex","'\\oops'"]

console.log(ce.parse("\\oops{bar}+2").json);
// ➔  ["Add",
//        ["Error",
//          ["ErrorCode","'unexpected-command'","'\\oops'"],
//          ["Latex","'\\oops{bar}'"]
//        ],
//        2
//    ]

console.log(ce.parse("\\begin{oops}\\end{oops}").json);
// ➔ ["Error",["ErrorCode","'unknown-environment'",""oops""],["Latex","'\\\\begin{oops}\\\\end{oops}'"]

console.log(ce.parse("1+\\sqrt").json);
// ➔ ["Add", 1 ,["Sqrt", ["Error", ""missing""]]]

console.log(ce.parse("1+\\frac{2}").json);
// ➔ ["Add", 1, ["Divide", 2, ["Error",""missing""]]]

console.log(ce.parse("1+(2=2)+2").json);
// ➔ ["Add", 1, ["Delimiter", ["Equal", 2, 2]]]

console.log(ce.parse("1+(2=2)+3").canonical.json);
// ➔ ["Add",
//      1,
//      ["Error",
//          ["ErrorCode", "'incompatible-domain'", "Numbers", "Booleans"],
//          ["Delimiter", ["Equal", 2, 2]]
//      ],
//      3
//    ]

console.log(ce.parse("\\times 3").json);
// ➔ ["Sequence", ["Error", ["ErrorCode", "'unexpected-operator'", "'\\times'"], ["Latex","'\\times'"]], 3]

console.log(ce.parse("x__+1").json);
// ➔ ["Add", ["Subscript", "x", ["Error","'syntax-error'", ["Latex","'_'"]]], 1]

console.log(ce.parse("x_{a").json);
// ➔ ["Subscript", "x", ["Error", "'expected-closing-delimiter'", ["Latex","'{a'"]]]


console.log(ce.parse("x@2").json);
// ➔ ["Sequence", "x", ["Error", ["ErrorCode", "'unexpected-token'", "'@'"], ["Latex", "'@2'"]]]
```
