---
title: Symbols
description: Give symbols values and types, control their scope and use names such as i, e and max as variables.
slug: /compute-engine/guides/symbols/
layout: single
date: Last Modified
toc: true
---


<Intro>
A **symbol** is a named object in the Compute Engine. It has a type and may 
hold a value. A symbol without a value represents a mathematical unknown in 
an expression.
</Intro>

**To change the value or type of a symbol**, use the `value` and `type`
properties of the symbol.

A symbol does not have to be declared before it can be used. The type of an
undeclared symbol in an expression is the type that its use in that expression
requires, and the type of a symbol with a value is inferred from its value.
Otherwise the type is `unknown`.

```live show-line-numbers
const n = ce.expr("n");
n.value = 5;
console.log("n =", n.value.toString(), ":", n.type);
```

**To get a list of all the symbols in an expression** use `expr.symbols`. This
includes all symbols, even those bound by scoping constructs like `Sum` or
`Product`.

**To get only the free variables** (symbols that are not constants, operators, or
bound by a scoping construct), use `expr.unknowns` or `expr.freeVariables`.

<ReadMore path="/compute-engine/guides/augmenting/" >
Read more about **adding definitions** for symbols and functions<Icon name="chevron-right-bold" />
</ReadMore>

## Scope

Symbols are defined within a **lexical scope**.

<ReadMore path="/compute-engine/guides/evaluate/#lexical-scopes-and-evaluation-contexts" >
Read more about **scopes**<Icon name="chevron-right-bold" /> 
</ReadMore>

## Unknowns and Constants

A symbol that has been declared, but has no values associated with it, is said
to be an **unknown**. Use `expr.unknowns` or `expr.freeVariables` to get the
list of unknowns in an expression. Symbols that are bound by scoping constructs
(e.g., the index variable `k` in `\sum_{k=0}^{10} k \cdot x`) are excluded, and
so are `Missing` and `Nothing`, which are values.

A symbol whose value cannot be changed is a **constant**. Constants are
identified by a special flag in their definition.

**To check if a symbol is a constant**, use the `expr.isConstant` property.

```js
console.log(ce.expr("x").isConstant);
// ➔ false

console.log(ce.expr("Pi").isConstant);
// ➔ true
```
:::warning

The value of constants may depend on settings of the Compute Engine. For
example, the value of `Pi` is determined based on the value of the `precision`
property. The values of constants in scope when the `precision` setting is
changed will be updated.

:::

```js
ce.precision = 4;
const smallPi = ce.expr("Pi"); // π with 4 digits
console.log(smallPi.latex);
// ➔ 3.1415

ce.precision = 10;
const bigPi = ce.expr("Pi"); // π with 10 digits
console.log(bigPi.latex);
// ➔ 3.1415926535

ce.precision = 100; // Future computations will be done with 100 digits

console.log("pi = ", smallPi, "=", bigPi);
// ➔ pi  = 3.1415 = 3.1415926535
```

## Using `i` or `e` as a Variable Name

`i` is the imaginary unit and `e` is Euler's number. Both are constants, and
both are substituted during canonicalization — so a formula that uses one as an
ordinary variable, most often as a list index, quietly computes with the
constant instead:

```js
console.log(ce.parse("A_{i,j}").json);
// ➔ ["Subscript", "A", ["Sequence", ["Complex", 0, 1], "j"]]
```

The index became $\imaginaryI$. Nothing errors; an indexed access built this
way simply yields `NaN`.

**To use one of these names as a variable, declare it before parsing anything
that mentions it.** A declaration shadows the constant for that scope:

```js
ce.declare("i", "integer");

console.log(ce.parse("A_{i,j}").json);
// ➔ ["Subscript", "A", ["Sequence", "i", "j"]]

ce.assign("L", ce.box(["List", 10, 20, 30]));
ce.assign("i", 2);
console.log(ce.parse("L_i").evaluate().toString());
// ➔ 20
console.log(ce.parse("L[i]").evaluate().toString());
// ➔ 20
```

Five things are worth knowing before you do this:

- **Declare before parsing.** An expression parsed before the declaration has
  already had the constant substituted, and declaring afterwards does not
  change it. Declare at engine setup.
- **MathJSON is affected too.** `ce.box()` substitutes the constant as
  `ce.parse()` does, so a host that writes `"e"` or `"i"` in MathJSON for a
  variable must declare it as well. Without the declaration, `subs()` does
  not reach the constant: the expression holds `ExponentialE`, not `e`, so
  the key `e` matches nothing and is ignored without an error.

  ```js
  const expr = ce.box(["Add", "e", "x"]);
  console.log(expr.json);
  // ➔ ["Add", "x", "ExponentialE"]
  console.log(expr.subs({ e: 0.7, x: 1 }).N().toString());
  // ➔ 3.71828182845904523536

  ce.declare("e", "real");   // `expr`, boxed before, keeps ExponentialE
  console.log(ce.box(["Add", "e", "x"]).subs({ e: 0.7, x: 1 }).N().toString());
  // ➔ 1.7
  ```
- **Prefer `integer` for an index.** `integer` rejects a fractional value at
  assignment; a symbol declared `unknown` accepts `i = 1.5` and passes the
  fractional index through to the access with no diagnostic.
- **Arithmetic with that name changes meaning in that scope**, and only there:
  with `i` declared and set to 2, `2i` is `4`, not the complex number. The
  dedicated spelling still works — `\imaginaryI` (and `\mathrm{i}`) always
  parses as the imaginary unit — and serialization is unaffected, because a
  complex value is written as `\imaginaryI`, never as a bare `i`. A complex
  result therefore survives a serialize-and-reparse round trip.
- **Bound variables are unaffected.** `\sum_{i=1}^{3} i` is `6` whether or not
  `i` is declared: a binder introduces its own index.

Declaring `e` follows the same rules but costs more, because it takes
$e^{x}$ with it. Write exponentials as `\exp(x)` instead — it canonicalizes to
`["Power", "ExponentialE", "x"]`, referring to the constant directly, so it is
unaffected by a variable named `e`.

To limit either declaration to part of a computation, declare it inside a
scope (see [Scope](#scope)); the constant is restored when the scope is
exited.

## Using `max`, `gcd` or `mean` as a Name

In LaTeX, some upright words are the names of library functions:
`\operatorname{gcd}` and `\mathrm{gcd}` are `GCD`, `\mathrm{max}` is `Max`,
`\operatorname{mean}` is `Mean`. The same is true for `min`, `lcm`, `rank`,
`sign`, `round`, `floor`, `exp`, `log`, `det`, `sin` and the other
trigonometric names. A variable or a function of yours with one of these
names is written with the same word, so without a declaration it is read as
the library function:

```js
console.log(ce.parse("\\mathrm{max}+1").json);
// ➔ ["Max", 1]
```

**To use one of these names, declare it before parsing anything that mentions
it.** A declaration shadows the library function for that scope:

```js
ce.declare("max", "real");
console.log(ce.parse("\\mathrm{max}+1").json);
// ➔ ["Add", "max", 1]

ce.declare("gcd", "function");
console.log(ce.parse("\\operatorname{gcd}(x, y)").json);
// ➔ ["gcd", "x", "y"]
```

Five things are worth knowing before you do this:

- **The command is still the library function.** `\max(a, b)` is `Max` and
  `\gcd(x, y)` is `GCD` in every scope. Only the upright word
  (`\mathrm{max}`, `\operatorname{max}`) is read as your name.
- **A variable does not take the call form.** When the name is declared with
  a type that is not a function, the word directly before an opening
  parenthesis (`(`, `\left(`, `\bigl(`, `\lparen`) is still the library
  function: with `max` declared as a number, `\mathrm{max}(a, b)` is
  `["Max", "a", "b"]`. To multiply such a variable by a parenthesized factor,
  write the product with `\cdot`, `\times` or a space command (`\,`). A
  subscript belongs to the variable: with `log` declared as a number,
  `\operatorname{log}_2(x)` is not a logarithm; write `\log_2(x)`. A name
  declared as a function takes the call form: `\operatorname{gcd}(x, y)`
  above is your `gcd`.
- **Only an explicit declaration counts**: `ce.declare()`, `ce.assign()`, or
  a fact of the `resolveSymbol` handler of `ce.parse()`. A name that an
  earlier expression only used does not change how LaTeX is read.
- **Declare before parsing.** A name that only the LaTeX introduces is read
  before anything declares it: without `ce.declare("max", …)`, the parameter
  of `f(\mathrm{max}) := \mathrm{max} + 1` is read as `Max`.
- **A library function without a command is written with its word.** `Mean`
  is written `\operatorname{mean}(x)`. In a scope that declares `mean` as a
  function, this LaTeX is read as a call of your `mean`, so the library
  function does not survive a serialize-and-reparse round trip there. A
  variable named `mean` does not have this effect. MathJSON is not affected:
  `["Mean", "x"]` and `["mean", "x"]` are different names. If you need both
  functions in LaTeX, choose another name for yours.

## Undeclared Symbols

Parsing or boxing an expression does not declare its symbols. A symbol with
no definition has no value, so it is an **unknown**, and it is evaluated with
the definition that the symbol has when the expression is evaluated.

```js
const symbol = ce.expr("m"); // m for mystery
console.log(symbol.type);
// ➔ "unknown"
console.log(ce.lookupDefinition("m"));
// ➔ undefined

ce.assign("m", 5);
console.log(ce.symbol("m").type);
// ➔ "integer"
```

The inferred type is `integer`: the numeric types are finite by default, so
`integer` promises a finite whole number.

The type that the uses of a symbol require is kept with the expression. The
`x` of `x + 1` has the type `number`, but the expression declares nothing, so
another expression does not read that type:

```js
const expr = ce.parse("x + 1");
console.log(expr.op1.type.toString());
// ➔ "number"
console.log(ce.box("x").type.toString());
// ➔ "unknown"
```

**To declare the symbols of some expressions with the types that their uses
require**, use `ce.infer()`. It declares each symbol that has no declared type
in the scope where a declaration of the name would go, marked as inferred, and
returns what it declared and what it skipped:

```js
const a = ce.parse("x + 1");
const b = ce.parse("x > 1");
ce.infer([a, b]);
// ➔ { declared: [{ name: "x", type: number, … }], skipped: [] }
console.log(ce.box("x").type.toString());
// ➔ "number"
```

The order of the expressions does not change the result. A symbol whose uses
conflict is not declared and is reported in `skipped`, with the reason
`"conflict"`: in `x + 1` and `x(3)`, `x` is a number and a function. The
other reasons are `"untyped"` (no use requires a type), `"defined"` (the
symbol has a declared type) and `"out-of-scope"`.

```js
ce.declare("g", "real");
ce.infer([ce.box(["List", "g", "q"])]);
// ➔ { declared: [],
//     skipped: [{ name: "g", reason: "defined", … },
//               { name: "q", reason: "untyped", … }] }
```

A symbol declared with the type `unknown` has no declared type: `ce.infer()`
gives it the type that its uses require.

```js
ce.declare("u", "unknown");
ce.infer([ce.parse("u + 1")]);
// ➔ { declared: [{ name: "u", type: number, … }], skipped: [] }
```

An expression reads a declaration made after it was created: after
`ce.declare("x", "string")`, the `x` of `expr` above has the type `string`.

## Migrating existing assignments

If your code reuses a name for different kinds of values, check the **second
assignment**. The first value assigned with `ce.assign()` establishes the
variable's type, even if an earlier use suggested a different type. Compatible
changes are still allowed. For example, assigning `4` and then `4.5` widens
the numeric type.

```js
ce.assign("n", ce.string("abc"));
ce.assign("n", 4); // throws TypeCompatibilityError
```

The failed assignment leaves `n` holding `"abc"`. Evaluating a MathJSON
`Assign` expression reports an `incompatible-type` error in the result.

Assigning an `Error` value stores the error, including in a typed variable.
A later assignment of a value of the declared type replaces it. For a list
or tuple with a failed element, the declared type still checks the shape and
the successful elements. A packed numeric array reports a failed cell write and
retains the previous number in its live buffer. An expression-backed array
can store the error in that cell.

**If both kinds of value are intentional**, declare a union before the first
assignment. In a fresh scope, write

```js
ce.declare("n", "string | number");
ce.assign("n", ce.string("abc"));
ce.assign("n", 4);
```

**If the name now means something different**, remove its binding in the
current scope and start again.

```js
ce.undeclare("n");
ce.assign("n", 4);
```

`ce.undeclare()` requires a local binding. If an enclosing scope also
declares the name, its declaration becomes visible again.

If an expression already contains a type error, [box the original input
again](/compute-engine/guides/evaluate/#rechecking-a-boxed-error) to check it
against the new binding.

## Forgetting a Symbol

Use `ce.assign("n", undefined)` to clear the value while keeping the type.
Use `ce.forget("n")` to also remove [assumptions](/compute-engine/guides/assumptions/)
about `n` in the current scope. Both keep the declaration, so neither lets you
switch from a string to a number.

With no arguments, `ce.forget()` clears assumptions in the current scope.
Assigned values remain in place.

## Temporary Names

A program sometimes needs a name of its own: a dummy variable, the parameter
of a function it builds, an input or a helper function it adds to a
compilation. The name must not be a name that the expressions at hand already
use.

**To get such a name**, use `ce.temporaryName()`. It returns
`<hint>_tmp<n>`, with `n` the smallest number such that the name has no
definition visible from the current scope and is not in the expressions or
the names given after the hint.

```js
ce.temporaryName('t');
// ➔ "t_tmp1"

const expr = ce.parse('t_{tmp1} + x');
ce.temporaryName('t', expr);
// ➔ "t_tmp2"

const a = ce.temporaryName('p');
ce.temporaryName('p', a);
// ➔ "p_tmp2"
```

The result is the name of an ordinary symbol. Declare it, assign it, or use it
as the parameter of a function, as any other name:

```js
const u = ce.temporaryName('u');
ce.declare(u, 'real');

ce.temporaryName('u');
// ➔ "u_tmp2"
```

The function keeps no state and declares nothing. Pass it every expression
that the name will be combined with, and the names you got earlier and have
not declared yet: a name that an expression only uses, without a declaration,
is seen only when that expression or that name is passed.

A name that ends with `_tmp` and a positive integer is reserved for
`ce.temporaryName()`. To get the hint back from a name, remove that suffix.
