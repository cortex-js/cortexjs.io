---
title: Evaluation of Expressions
description: Evaluate expressions with the Compute Engine. Work with scopes, handle errors and cancel asynchronous calculations.
slug: /compute-engine/guides/evaluate/
preamble:
---

# Evaluation

<Intro>
Evaluating an expression is the process of determining the value of the
expression. This involves looking up the definitions of symbols and functions,
evaluating the arguments of functions, and applying the function to the
arguments.
</Intro>

## Evaluation Methods

**To evaluate an expression**, use the `evaluate()` function.

```live
// String expression
console.log(evaluate("3^2"));

// Expression object
const expr = parse("2 + 2");
console.log(evaluate(expr));
```


:::info[Note]
The `expr.value` property does not evaluate the expression. If the expression
is a literal, it returns the literal value. If the expression is a symbol, it
looks up the symbol in the current scope and returns its value.
:::

```live
parse("x").value = 314;
console.info(parse('42').value)
console.info(parse('x').value)
console.info(parse('2 + 2').value)
```

The `N()` function provides a numeric evaluation of its argument.

```live
console.log(evaluate("2\\pi"));
console.log(N("2\\pi"));
```

:::info[Note]
The `N()` and `evaluate()` functions are shorthands for the `expr.N()` and 
`expr.evaluate()` methods. They use a common shared compute engine instance.

The `expr.N()` method is a shorthand for `expr.evaluate({numericApproximation: true})`.
:::


`expr.N()` can round intermediate values. When the result depends on a rounding
function or a comparison, use `expr.evaluate().N()`: it computes the exact value
first, and rounds only the result. In an expression, write
`["N", ["Evaluate", expr]]`. The exact computation can be much slower, for
example in a loop that computes each value from the previous one.

The MathJSON operator `N` accepts a real precision or a pair of precision
and accuracy goals. It truncates precision to a whole number of significant
digits and rounds accuracy up to a whole number of decimal places. For
example, `ce.box(['N', 'Pi', 4.5]).evaluate().json` gives `3.142`.
In a pair, use positive infinity for either goal to request only the other.
If the precision is still symbolic, the call stays unevaluated.

### Compilation

An expression can be evaluated by compiling it to JavaScript using the `compile()` function.
The result includes a `run` function that can be called to evaluate the expression.


```live
// import { compile } from '@cortex-js/compute-engine';
const result = compile('2\\pi');
console.log(result.success ? 'compiled' : 'fallback');
console.log(result.run?.());
```


<ReadMore path="/compute-engine/guides/compiling/" > 
Read more about **compiling expressions** <Icon name="chevron-right-bold" />
</ReadMore>

## Asynchronous Evaluation

Some computations can be time-consuming. For example, computing a very large
factorial. To prevent the browser from freezing, the Compute Engine can
perform some operations asynchronously.

**To perform an asynchronous evaluation**, use the `expr.evaluateAsync()` method.

```js
try {
  const fact = parse('(70!)!');
  const factResult = await fact.evaluateAsync();
  console.log(factResult);
} catch (e) {
  console.error(e);
}
```

The `expr.evaluateAsync()` method returns a `Promise` that resolves to the result
of the evaluation. It accepts the same `numericApproximation` options as `expr.evaluate()`.

Several `evaluateAsync()` calls can run at the same time on one engine. Each
evaluation keeps the scopes it opens (the index of a `Sum`, the locals of a
`Block`) to itself, so two sums over the same index name evaluated together do
not see each other's index. One engine per concurrent evaluation is not
necessary.

```js
const a = ce.parse('\\sum_{k=1}^{100000} k').evaluateAsync();
const b = ce.parse('\\sum_{k=1}^{1000} k^2').evaluateAsync();
await Promise.all([a, b]);
// ➔ [5000050000, 333833500]
```

It is also possible to interrupt an evaluation, for example by providing the user
with a pause/cancel button.

**To make an evaluation interruptible**, use an `AbortController`
object and a `signal`.

For example, to interrupt an evaluation after 500ms:

```js
const abort = new AbortController();
const signal = abort.signal;
setTimeout(() => abort.abort(), 500);
try {
  const fact = parse('(70!)!');
  const factResult = await fact.evaluateAsync({ signal });
  console.log(factResult);
} catch (e) {
  console.error(e);
}
```

```live
:::html
<div class="stack">
  <div class="row">
    <button id="evaluate-button">Evaluate</button>
    <button id="cancel-button" disabled>Cancel</button>
  </div>

  <div id="output"></div>
</div>
:::js
const abort = new AbortController();

document.getElementById('cancel-button').addEventListener('click', 
  () => abort.abort()
);

document.getElementById('evaluate-button').addEventListener('click', async () => {
  try {
    document.getElementById('evaluate-button').disabled = true;
    document.getElementById('cancel-button').disabled = false;

    const fact = ce.parse('(70!)!');
    const factResult = await fact.evaluateAsync({ signal: abort.signal });
    document.getElementById('output').textContent = factResult.toString();
    
    document.getElementById('evaluate-button').disabled = false;
    document.getElementById('cancel-button').disabled = true;
  } catch (e) {
    document.getElementById('evaluate-button').disabled = false;
    document.getElementById('cancel-button').disabled = true;
    console.error(e);
  }
});

```



**To set a time limit for an operation**, wrap it in a span with
`ce.withTimeLimit(limit, fn)`. The `limit` is either a number of milliseconds
or an object `{ ms, label }`; everything evaluated inside the callback shares
one deadline.

```js
try {
  const fact = ce.parse('(70!)!');
  const result = ce.withTimeLimit({ ms: 1000, label: 'my-app:eval' }, () =>
    fact.evaluate()
  );
  console.log(result);
} catch (e) {
  console.error(e);
}
```

Spans nest by taking the tighter deadline, and a `CancellationError` reports
which span's budget expired through its `attribution` and `spans` fields. See
the [Execution Constraints](/compute-engine/guides/execution-constraints/)
guide for the full model, including the iteration and recursion budgets.
(The former `ce.timeLimit` property has been removed — spans are the only
way to arm a deadline.)

When an operation is canceled either because of a timeout or an abort, a
`CancellationError` is thrown. The class can be imported from the package
to distinguish cancellations from other errors:

```js
import { CancellationError } from "@cortex-js/compute-engine";
```

The time limit is respected by long-running operations including iteration
over large or infinite collections, big operators (`Sum`, `Product`,
`Reduce`), number-theoretic functions (`Factorial`, `Totient`, `Sigma0`…),
and numeric limit extraction (`Limit`, `NLimit`).

Numerical integration is an exception: rather than throwing, Monte Carlo
integration (`NIntegrate`) returns the estimate computed from the samples
taken so far, with a correspondingly larger error bound.


## Errors

An [`["Error"]`](/compute-engine/reference/core/#error) is a **value**, and it
propagates along the ordinary value path. If an operand that a function
evaluates strictly turns out to be an error, the whole expression evaluates to
that error — not to a frozen expression wrapped around it. The propagated
error carries an `["ErrorTrace"]` breadcrumb recording the operators it passed
through, so the failure site is still recoverable.

```ts
console.log(ce.parse('\\ln(\\text{a}) + 2').evaluate().json);
// ➔ ["Error",
//      ["ErrorCode", "'incompatible-type'", "'number'", "'string'"],
//      "'a'",
//      ["ErrorTrace", ["ErrorFrame", "'Ln'", 1], ["ErrorFrame", "'Add'", 1]]]
```

A **collection** is the exception: an error among its elements stays in place,
because a collection containing an error is still a well-formed collection.

When a scalar condition is undecided, `If` and `Which` can keep a pure
selection symbolic. If a branch or a later guard that would have to wait
has a known impure effect, evaluation returns an `incompatible-type` error
at the condition (expected `boolean`). Neither branch runs. A branch may
update a temporary it declares. A write to an enclosing variable, output
or a random draw requires a decision. To delay such work, put it in a
function and call it once the condition can be decided.

An operand that is never evaluated cannot propagate anything. In a selection —
`["If"]`, `["Which"]` — or behind a short-circuit operator — `["And"]`,
`["Or"]` — the branch that is not taken is **dead code**, and an error inside it
never reaches the value:

```ts
console.log(ce.box(['If', 'True', 5, ['Divide', 'x']]).evaluate().json);
// ➔ 5
```

The diagnostic is not lost, only unevaluated: the boxed expression still holds
`["If", "True", 5, ["Divide", "x", ["Error", "'missing'"]]]`, so a tool that
walks the expression still reports it.

Errors do not spread past the tools that inspect them. `Type` reports
`"error"`, [`IsError`](/compute-engine/reference/core/#iserror) answers
`True`/`False`, and
[`Match`](/compute-engine/reference/control-structures/#match) decides on an
error subject — an `["Error", ...]` case destructures it, which is how a
failure is rescued.

`NaN` is **not** an error. It is an ordinary IEEE numeric value — it has its
own type, `nan`, under `number` — so it does not propagate this way: a
function applied to `NaN` runs and receives it, and is free to inspect it.

`NaN` is also **inexact**, so the exactness contract sends it down the numeric
branch: a numeric function of `NaN` numericizes under plain `evaluate()`,
without waiting for `.N()`, and the result is `NaN`.

```ts
console.log(ce.box(['Sin', NaN]).evaluate().json);
// ➔ "NaN"

console.log(ce.parse('\\ln(2)').evaluate().json);
// ➔ ["Ln", 2]      — an exact argument stays symbolic
```

A float operand makes the result a float, also when the value is a whole
number: the exact `0` divided by a float is the float `0.0`, and a float
exponent is kept.

```ts
console.log(ce.parse('0/2.5').evaluate().json);
// ➔ {"num": "0.0"}

console.log(ce.parse('3x^{2.0}').evaluate().json);
// ➔ ["Multiply", 3, ["Power", "x", {"num": "2.0"}]]   — not 3x^2
```


## Lexical Scopes and Evaluation Contexts

The Compute Engine supports
[lexical scoping](<https://en.wikipedia.org/wiki/Scope_(computer_science)>).

A **lexical scope** is a region of the code where a symbol is defined. 
Each scope has its own bindings table, which is a
mapping of symbols to their definitions. The definition includes the type
of the symbol, whether it is a constant and other properties.


An **evaluation context** is a snapshot of the current state of the Compute 
Engine. It includes the values of all symbols currently in scope and 
a chain of lexical scopes.

Evaluation contexts are arranged in a stack, with the current (top-most) 
evaluation context available with `ce.context`.

Evaluation contexts are created automatically, for example when a new scope is
created, or each time a recursive function is called.

Some functions may create their own scope. These functions have the `scoped`
flag set to `true`. For example, the `Block` function creates a new scope
when it is called: any declarations made in the block are only visible within the
block. Similarly, the `Sum` function creates a new scope so that the index
variable is not visible outside the sum.

When a block declares a local variable, its initial value can read an
outer variable of the same name. This also applies to operands that
`Expand` or `Simplify` holds until evaluation. If the outer `t` is
`4`, the declaration `["Declare", "t", "'integer'", ["Expand", ["Multiply", 2, "t"]]]`
in a block sets the local `t` to `8`.

### Binding

**[Name Binding](https://en.wikipedia.org/wiki/Name_binding) is the process of
associating a symbol with a definition.**

Name Binding should not be confused with **value binding** which is the process
of associating a **value** to a symbol.


To bind a symbol to a definition, the Compute Engine looks up the bindings table
of the current scope. If the symbol is not found in the table, the parent 
scope is searched, and so on until a definition is found.

If no definition is found, the symbol is not declared: it stays unbound, and
it is bound again each time the expression is evaluated, so it reads a
definition made later. Its type in the expression is the type that its uses
there require (`number` for the `x` of `x + 1`), or `unknown`. `ce.infer()`
declares such symbols with those types.

```mermaid
flowchart TD
  sym["symbol to bind"] --> cur["current scope"]
  cur -- "not found" --> parent["enclosing scopes,<br/>innermost first"]
  parent -- "not found" --> global["global scope<br/>(user definitions)"]
  global -- "not found" --> system["system scope<br/>(the standard library)"]
  system -- "not found" --> auto["no definition: the symbol<br/>is bound when it is evaluated"]
  cur -- found --> def["definition record"]
  parent -- found --> def
  global -- found --> def
  system -- found --> def
```

If the symbol is found, the definition record is used to evaluate the
expression. 

The definition record contains information about the symbol, such as its
type, whether it is a constant, and how to evaluate it.

There are two kind of definition records:
1. **Value Definition Record**: This record contains information about the
   symbol, such as its type and whether it is a constant.
2. **Operator Definition Record**: This record contains information about the
   operator, such as its signature and how to evaluate it.

Name binding is done during canonicalization. If name binding failed, the
`isValid` property of the expression is `false`.

**To get a list of the errors in an expression** use the `expr.errors` property.

<ReadMore path="/compute-engine/guides/expressions/#errors" > Read more about the
<strong>errors</strong> <Icon name="chevron-right-bold" /></ReadMore>

### Rechecking a boxed error

A valid reference to a variable reads its current value when you evaluate
the expression. But if boxing replaced an argument with an error, changing
the variable leaves that error in place. Keep the original input so you can
parse it again.

```js
ce.declare("n", "string | number");
ce.assign("n", ce.string("abc"));
const source = "n-1";
const expr = ce.parse(source);

ce.assign("n", 4);
expr.isValid;                           // false
expr.evaluate().operator;               // "Error"
ce.parse(source).evaluate().toString(); // "3"
```

For MathJSON, call `ce.expr(originalMathJSON)` again. The boxed expression's
`.json` already contains the error. Boxing can also choose an operator based
on the types available at the time. For example, absolute value bars around
a string become a character count. Rebox the original input to choose the
operator again after a [change of type](/compute-engine/guides/symbols/#migrating-existing-assignments).

Replacing a function can change which arguments it accepts. If a boxed
call failed because `m` held `1.5` at an integer parameter, replacing the
function body while keeping that integer parameter preserves the error.
A replacement that accepts real numbers can make the call valid again.

### Reusing a Factored Polynomial

With an explicit variable and numeric coefficients, the two-argument
form of `Factor` keeps the variable symbolic. Use the MathJSON operator
`Evaluate` to resolve it in the current scope.

```js
ce.assign('k', 7);
const p = ce.box(['Factor', ['Add', 'k', 1], 'k']).evaluate();
p.evaluate().toString(); // "k + 1"
ce.box(['Evaluate', p]).evaluate().toString(); // "8"
```

This applies to scalar polynomial arithmetic. If you serialize a letter
to MathJSON, only its spelling survives. Boxing the JSON again looks up
the name in the receiving scope.

### Bound Variables and Assigned Values

Some operators **bind** a variable of their own: `D`, `Integrate`, `Limit`,
`Sum`, `Product`, `Solve`, and `Function` (its parameters), among others. The
variable such an operator binds is a **pure symbol** — only its declared type
and any in-scope assumptions apply. A **value** assigned to a same-named symbol
does **not** apply to it while the operator works.

The result of a derivative, of an integral with no bounds and of a series is a
formula in the variable. When the variable has a value, the result is taken at
that value. For the derivative itself, give `D` a function, or the expression
alone.

```js
ce.assign('x', 5);
ce.parse('\\frac{d}{dx} x^2').evaluate().print();
// ➔ 10        (the derivative 2x, at x = 5)

ce.parse('\\int x^2 \\,dx').evaluate().print();
// ➔ 125/3     (the antiderivative 1/3 * x^3, at x = 5)

ce.box(['D', ['Power', 'x', 2]]).evaluate().print();
// ➔ (x) => 2x
```

A limit at a list of points pairs the points with the entries of a list
parameter. In Epsil, with `let p = [1, 2]`, the expression
`limit(p*t, t, [3, 5])` gives `[3, 10]`. A list of formulas written
explicitly asks for each formula at all the points. For example,
`limit([t, 2*t], t, [3, 5])` gives `[[3, 5], [6, 10]]`.

The bounds of an integral are not in the scope of its variable. With `x` set to
`5`, `\int_0^x x \,dx` is `25/2`. In a double integral, the inner bound can contain
the outer variable, also in the value of a name or in a function:

```js
ce.assign('top', ce.parse('x \\mapsto 1 - x'));
ce.box(['Integrate', ['Function', 1, 'x', 'y'],
  ['Limits', 'x', 0, 1], ['Limits', 'y', 0, ['top', 'x']]
]).evaluate().print();
// ➔ 1/2
```

A nested improper integral preserves the direction of divergence. For example,
integrating `y/x` first over `0 ≤ x ≤ 1` and then over `0 ≤ y ≤ 1` gives
positive infinity with both `.evaluate()` and `.N()`. Reversing the outer
bounds gives negative infinity. With outer bounds `−1 ≤ y ≤ 2`, the inner
integral takes both signs of infinity and the result is `NaN`.

The other names of the formula have their values. With `a := 3`, the derivative of
`a·x²` with respect to `x` is `6x`.

The variable position in `D`, `Integrate`, `Series` and the explicit
variable form of `Limit` accepts a computed symbol. In a fresh engine,
after `ce.assign('v', 'x')`, the derivative
`['D', ['Power', 'x', 3], 'v']` is zero. Write
`['D', ['Power', 'x', 3], ['Evaluate', 'v']]` to differentiate with
respect to `x` and get `3x^2`. The engine reads `v` before it binds `x`.

A name that holds a formula is read in the variable, alone or in a larger formula.
A function parameter does the same. A list stored in `g` supplies a system to
`JacobianMatrix` when the variables are given, as in
`['JacobianMatrix', 'g', ['List', 'x', 'y']]`. Use `['ReleaseHold', 'h']` to insert a
held system. A named function supplies its body and its declared parameter order.

With `ce.assign('x', 5)`, `['Solve', 'x', 'x']`, `['Solve', ['Add', 'x', 0], 'x']` and
`['Solve', ['Evaluate', 'x'], 'x']` all give `[0]`: `x` is the unknown.

In `Solve`, `NSolve` and `JacobianMatrix`, use `Evaluate` to read a list
of variables. After `ce.assign('vs', ce.box(['List', 'y', 'x']))`,
`['JacobianMatrix', ['Multiply', 'x', 'y'], 'vs']` gives `[0]` because
the variable is `vs`. Passing `['Evaluate', 'vs']` as the second operand
gives `[x, y]`, the derivatives in the order `y`, `x`. A literal list
can contain a request for one name, as in `['List', 'x', ['Evaluate', 'v']]`.

A whole name as the target of `ReplaceAll` supplies its value. With
`x` assigned 3, `['ReplaceAll', 'x', ['Rule', 'x', 5]]` gives 3. To
match the name itself, use `['ReleaseHold', ['Hold', 'x']]` as the
target. The same rule then gives 5.

The target of `ReplaceAll` also accepts an explicit request. With
`x` assigned 3, `['ReplaceAll', ['Power', 'x', 2], ['Rule', 'x', 5]]`
gives 25. Wrapping the target in `['Evaluate', ['Power', 'x', 2]]`
gives 9 because the rule sees the value of the power.

In a `ReplaceAll` rule, a wildcard keeps the free names of the part it
matches. If `_x` matches `t` in `Sin(t)`, a function parameter named `t`
in the replacement binds only its own occurrences. The matched `t`
stays free. Structural rules passed to `.replace()` can still bind names
in the matched expression.

A `Pipe` stage known to supply a rule or a collection of rules follows the
same convention for compound formulas. With `x` still assigned 3,
`['Pipe', ['Power', 'x', 2], ['Rule', 'x', 5]]` gives 25. A bare name
or a previous pipe supplies its value, so `['Pipe', 'x', ['Rule', 'x', 5]]`
gives 3. If the stage can be either a rule or a function, the input is
evaluated before the stage and a returned rule matches that value.

Escapes work inside the target and the pattern, before canonicalization.
`Evaluate` inserts a value. `ReleaseHold` splices one layer of syntax.
For example, with `x` still assigned 3, a target of
`['ReleaseHold', ['Hold', ['Power', 'x', 2]]]` lets the rule replace
`x` and gives 25. A stored `Rule` prepares its pattern once.

Function parameters follow the same rule. To match the argument bound to
`e`, use `['Evaluate', 'e']` as the target. A parameter on the left of
a rule also needs `Evaluate` to supply its value as the pattern.

To keep the result unevaluated, put `Hold` around the target. For example,
`['ReplaceAll', ['Hold', ['Power', 'x', 2]], ['Rule', 'x', 3]]` gives
`['Hold', ['Power', 3, 2]]`. Use `ReleaseHold` when ready to evaluate it.

A callback argument is evaluated once. For example, when a call produces
a mapping function, the same function processes each element. To obtain
a fresh function per element, make the call inside a function literal.
A finite elementwise calculation keeps its source values if you later
assign a different list to a source variable.

When you omit the variable, supply a function. You can use a function
literal, a name or a call that returns a function. This applies to
`D`, `Integrate`, `Limit`, `Solve` and `NSolve`. The function
supplies the variable. The derivative and the antiderivative are functions:

```js
ce.assign('f', ce.parse('t \\mapsto t^2'));
ce.box(['D', 'f']).evaluate().print();
// ➔ (t) => 2t

ce.box(['Integrate', 'f', 0, 1]).evaluate().print();
// ➔ 1/3

ce.box(['Limit', 'f', 2]).evaluate().print();
// ➔ 4

ce.box(['Solve', ['Function', ['Subtract', ['Power', 't', 2], 4], 't']])
  .evaluate().print();
// ➔ [2,-2]
```

The engine never chooses a parameter from the names in a formula.
Even a formula with one free name needs a variable or an explicit
function. In LaTeX, write the differential: `\int_0^1 x`,
with no `dx`, is the integral of a function named `x`.

### Using a stored formula

A name can hold the formula or a part of it. Name the variable, because the formula
is a value and not a function.
These examples start with a fresh engine.

```js
ce.assign('G', ce.parse('\\sin(x)'));
ce.box(['D', 'G', 'x']).evaluate().print();
// ➔ cos(x)
ce.box(['D', ['Multiply', 2, 'G'], 'x']).evaluate().print();
// ➔ 2cos(x)
ce.box(['Integrate', 'G', 'x']).evaluate().print();
// ➔ -cos(x)
ce.box(['Integrate', 'G', ['Limits', 'x', 0, 'Pi']]).evaluate().print();
// ➔ 2
```

When the operand is a function, the engine calls it at the variables
you name, in order. For a function `f`, `D(f, x)` means `D(f(x), x)`.
To get the derivative as a function you can use at several points,
write `D(f)`.

The index of a sum is separate from the names of a stored formula and of an
argument. In this example, both `p` and `a` give an `x` that is not the index.

```js
ce.assign('a', ce.symbol('x'));
ce.assign('g', ce.box(['Function',
  ['D', ['Sum', ['Multiply', 't', ['Evaluate', ['Add', 'p', 'a']]],
    ['Tuple', 'x', 1, 2]], 't'],
  'p'
]));
ce.box(['g', 'x']).evaluate().print();
// ➔ 4x
```

When a function returns an integral or a derivative that stays symbolic,
the values of its parameters replace their names in the result.

```js
ce.assign('f', ce.parse('a \\mapsto \\int_0^1 \\max(a, \\sin(w x)) dx'));
ce.box(['f', 2]).evaluate().print();
// ➔ int_(0)^(1)(max(2, sin(w * x)) dx)
```

The same applies to an equation that `Solve` or `NSolve` cannot solve.

```js
ce.assign('s', ce.box(['Function',
  ['Solve', ['Equal', ['Cos', 'x'], ['Multiply', 'a', 'x']], 'x'],
  'a'
]));
ce.box(['s', 2]).evaluate().print();
// ➔ Solve(cos(x) == 2x, x)
```

When you omit the variable, a stored formula is a type error: `['D', 'G']` expects a
function in `G`. Evaluating a stored formula does not introduce a
parameter. Name the variable as in the examples above.

`Limit` and `Series` use the same rule. The limit point, direction, expansion point and series order are
values. In a fresh engine, try the same stored sine formula.

```js
ce.assign('G', ce.parse('\\sin(x)'));
ce.box(['Limit', 'G', 'x', 0]).evaluate().print();
// ➔ 0
ce.box(['Limit', ['Evaluate', 'G'], 'x', 0]).evaluate().print();
// ➔ 0
ce.box(['Series', 'G', 'x', 0, 3]).evaluate().print();
// ➔ x - 1/6 * x^3 + BigO(x^5)
ce.box(['Series', ['Evaluate', 'G'], 'x', 0, 3]).evaluate().print();
// ➔ x - 1/6 * x^3 + BigO(x^5)
```

The coefficients of a limit have their values.

```js
ce.assign('a', 2);
ce.box(['Limit', ['Divide', ['Sin', ['Multiply', 'a', 't']], 't'], 't', 1])
  .evaluate()
  .print();
// ➔ sin(2)
ce.box(['Limit', ['Power', ['Add', 1, ['Divide', 'a', 't']], 't'], 't', 'PositiveInfinity'])
  .evaluate()
  .print();
// ➔ e^2
```

The limit at infinity of a rational function is the ratio of its leading
terms, also when its coefficients are symbols. The result is the one for
generic values of these symbols.

```js
ce.box(['Limit', ['Divide', ['Add', ['Multiply', 'b', 't'], 1], 't'], 't', 'PositiveInfinity'])
  .evaluate()
  .print();
// ➔ b
```

The numerical operators `ND`, `NIntegrate` and `NLimit` follow the same rule. With
`G` defined as above, name the variable:

```js
ce.assign('G', ce.parse('\\sin(x)'));
ce.box(['ND', 'G', 'x', 1]).evaluate().print();
// ➔ 0.5403023058595877
ce.box(['NIntegrate', 'G', ['Tuple', 'x', 0, 1]]).evaluate().print();
// ➔ 0.45969769413186035
```

`['ND', 'G', 1]` is a type error, because `G` is not a function. In
`['ND', ['Function', 'G', 'x'], 1]`, the parameter is not the `x` of `G`.

A function that the formula calls runs as usual, and a symbol with no value that is
left in its result is a symbol of the formula. With `x := 5`, `g(2)` below is `50`, and
its derivative is 0. The `solve()` method of an expression reads the `x` of the body as
the unknown, also when `x` has a value. The index of `Sum`, `Product` and the other operators that iterate is not a symbol of the body.

```js
ce.parse('\\operatorname{g}(a) \\coloneq a x^2').evaluate();

ce.parse('\\frac{d}{dx} \\operatorname{g}(2)').evaluate().print();
// ➔ 4x

ce.parse('\\int_0^1 \\operatorname{g}(2) \\,dx').evaluate().print();
// ➔ 2/3

ce.parse('\\lim_{x \\to 3} \\operatorname{g}(2)').evaluate().print();
// ➔ 18

ce.box(['Solve', ['Equal', ['g', 2], 8], 'x']).evaluate().print();
// ➔ [2,-2]

ce.parse('\\sum_{x=1}^{3} \\operatorname{g}(2)').evaluate().print();
// ➔ 6x^2
```

A formula that a function receives as an argument is read in the same way: a symbol in
it with the name of the variable is the variable. To keep the variable of your function
separate from the symbols of the caller, use a function literal, which has a parameter
of its own:

```js
ce.assign('F', ce.box(['Function', ['Integrate', ['Multiply', 't', 'x'], ['Limits', 't', 0, 1]], 'x']));
ce.box(['F', 't']).evaluate().print();
// ➔ 1/3

ce.assign('H', ce.box(['Function', ['Integrate', ['Function', ['Multiply', 't', 'x'], 't'], 0, 1], 'x']));
ce.box(['H', 't']).evaluate().print();
// ➔ 1/2 * t
```

`DSolve` keeps its independent variable symbolic even when the variable has
an assigned value. That assignment still applies after the solver returns.
If a host function returns an error while `Solve` reduces a coefficient,
the `Solve` call stays unevaluated and the `solve()` method returns `null`.
An empty list would claim that there are no solutions.

A derivative can also stay unevaluated if a protocol method may read the
variable or if replacing a parameter would change which variable an inner
derivative uses. A limit follows a function named by a local alias when
checking whether the expression depends on the limit variable.

The body can have several statements, and the function can call itself:

```js
import { executeEpsil } from '@cortex-js/compute-engine/epsil';

const program = `function h(a) {
  let b = a + 1
  b * x - 2
}
`;
executeEpsil(ce, program + 'integrate(h(1), x, 0, 1)').value.print();
// ➔ -1
```

To use an assumption instead of a value (which *does* inform simplification and
solving), use `ce.assume()` rather than `ce.assign()`.

### Temporary Values

`ce.withValues(values, fn)` gives symbols a value only while `fn` runs. When
`fn` returns or throws, each symbol gets back its earlier value and type.
While `fn` runs, every expression reads the values: an expression created
before the call, an expression created inside `fn`, and the body of a stored
function.

```js
ce.declare('a', 'real');
const expr = ce.parse('a + 1');
ce.withValues({ a: 3 }, () => expr.evaluate()).print();
// ➔ 4
expr.evaluate().print();
// ➔ a + 1

ce.parse('f(x) := x + a').evaluate();
ce.withValues({ a: 1 }, () => ce.parse('f(2)').evaluate()).print();
// ➔ 3
```

`ce.withValues()` checks each value as `ce.assign()` does and throws if a
value is incompatible. The value `undefined` gives the symbol no
value while `fn` runs, but a value that an assumption gives
(`ce.assume(ce.parse('a = 3'))`) still applies. A constant, a symbol bound to a
function definition, a value that is a function, and a value that `ce.assign()`
refuses throw before any symbol gets a value.

`ce.withValues()` can be called during an evaluation, for example in the
`evaluate` handler of an operator.
`fn` must be synchronous: the earlier values are put back when `fn` returns,
before a promise that it returns settles.

When putting back an earlier value fails, the error is thrown after every
other value is put back. If `fn` threw too, `ce.withValues()` throws an
`AggregateError`: its `errors` are the error of `fn` and the error of the
restore, in this order, and its `cause` is the error of `fn`.

### Function Calls Are Bound Lexically

A function call resolves its head (`f` in `f(3)`) through the binding the name
had where the call was created, in the same way a symbol is bound to its
definition during canonicalization. Declaring another function of the same
name in a scope that is current when the call is evaluated does not redirect
the call. Assigning a new function to the **original** binding does: a call
reads the function that its binding holds when it runs.

```js
ce.assign('f', ce.parse('x \\mapsto 2x'));
const call = ce.parse('f(3)');

ce.pushScope();
ce.declare('f', 'function');
ce.assign('f', ce.parse('x \\mapsto 100x'));
call.evaluate().print();
// ➔ 6      (the call keeps the binding it was created with)
ce.popScope();

ce.assign('f', ce.parse('x \\mapsto 3x'));
call.evaluate().print();
// ➔ 9      (the original binding now holds another function)
```

A call written before its function is defined is a **forward reference**. It
waits for a definition of the name in its own scope chain: evaluated while
the name has no value, it stays symbolic; evaluated after the definition, it
applies the function.

The scope chain is the scope the call was written in and the scopes around
it. A function of the same name that a scope pushed later declares is not
called. To call it, parse the expression in that scope:

```js
const call = ce.parse('h(2) + 1');
call.evaluate().print();
// ➔ 1 + h(2)   ("h" has no definition yet)

ce.assign('h', ce.parse('t \\mapsto 10t'));
call.evaluate().print();
// ➔ 21

ce.pushScope();
ce.declare('h', 'function');
ce.assign('h', ce.parse('t \\mapsto t + 1000'));
call.evaluate().print();
// ➔ 21         (the call reads the scope it was written in)
ce.parse('h(2) + 1').evaluate().print();
// ➔ 1003       (written in the pushed scope)
ce.popScope();
```

Compiled code calls the same function as the evaluation.

A function passed by name as a callback follows the same rule: written
before the function is defined, it reads the definition of the scope it was
written in, and with no definition there it stays symbolic.

```js
const squares = ce.parse('\\operatorname{Map}(h, [1, 2])');
ce.function('ListFrom', [squares]).evaluate().print();
// ➔ [h(1),h(2)]

ce.assign('h', ce.parse('t \\mapsto t^2'));
ce.function('ListFrom', [squares]).evaluate().print();
// ➔ [1,4]

ce.pushScope();
ce.declare('h', 'function');
ce.assign('h', ce.parse('t \\mapsto 100'));
ce.function('ListFrom', [squares]).evaluate().print();
// ➔ [1,4]      (the callback reads the scope it was written in)
ce.popScope();
```

A function whose body calls a function that is not defined yet gets its
result type and its effects again when that function is defined: with
`honest := () ↦ later()` and then `later := () ↦ Random()`, `honest` is
typed `() random -> real`.

Within one evaluation, the symbolic result of such a call is a value: it is
not resolved again when the name is assigned later in the same evaluation.
So with `h` declared by `ce.declare('h', 'function')` (an assignment in a
branch of an `If` to a name that no scope declares is the error
`assignment-to-undeclared-variable`),
`Sum(Block(If(k = 2, h := z ↦ 2z), h(k)), k, 1, 3)` is `10 + h(1)`: the
term `h(1)` was computed while `h` had no value, and the assignment at
`k = 2` does not reach it. A later evaluation resolves the stored result
again:

```js
const call = ce.parse('g(3)');
const result = call.evaluate();
// ➔ g(3)   ("g" has no definition yet)

ce.assign('g', ce.parse('x \\mapsto x^2'));
call.evaluate().print();
// ➔ 9
result.evaluate().print();
// ➔ 9      (a later evaluation resolves the stored result)
```

In a `Block`, a `DefineFunction` statement (the Epsil `function g(k) { … }`)
declares a local variable that holds the function. A call before the
statement is the error `read-before-declaration`. An `Assign` of a function
literal takes effect when it runs. A `Block`
evaluated directly by the host is a program: each of its statements is an
evaluation of its own, so a result stored by one statement is resolved again
when a later statement reads it.

### Default Scopes

The Compute Engine has a set of default scopes that are used to look up
symbols. These scopes are created automatically when the Compute Engine
is initialized. The default scopes include the **system** scope, and the **global** scope.

The **system** scope contains the definitions of all the built-in functions and
operators. The **global** scope is initially empty, but can be used to
store user-defined functions and symbols.

The **global** scope is the default scope used when the Compute Engine is
initialized.

Additional scopes can be created using the `ce.pushScope()` method.


### Creating New Scopes

**To add a new scope** use `ce.pushScope()`.

```ts
ce.assign('x', 100); // "x" is defined in the current scope
ce.pushScope();
ce.declare('x', 'integer'); // "x" is defined in the new scope
ce.assign('x', 500);
console.log(ce.expr('x').evaluate()); // 500
ce.popScope();
console.log(ce.expr('x').evaluate()); // 100
```

Without the `ce.declare()`, `ce.assign('x', 500)` in the new scope writes the
`x` of the outer scope, and `x` is `500` after the `ce.popScope()` too.

**To exit a scope** use `ce.popScope()`.

The names of an expression boxed after the `ce.popScope()` resolve in the
scopes that remain. An expression boxed while the scope was current keeps the
definitions of that scope.

### An Expression Reads the Scope It Was Boxed In

An expression resolves each name from the scope it was boxed in, for its type
and for its value. The scope that is current when the expression is evaluated
plays no part. A declaration made later in the scope the expression was boxed
in, or in one of its parents, is read; a declaration in a scope pushed after
the expression was boxed is not. To read the current scope, bind the
expression again with `ce.rebind()`:

```ts
ce.assign('x', 100);
const e = ce.expr(['Add', 'x', 1]);
ce.pushScope();
ce.declare('x', 'integer');
ce.assign('x', 500);
console.log(e.evaluate()); // 101
console.log(ce.rebind(e).evaluate()); // 501
const inner = ce.expr(['Add', 'x', 1]);
ce.popScope();
console.log(inner.evaluate()); // 501: it keeps the definitions of the popped scope
console.log(e.evaluate()); // 101
```

### Declarations in an Epsil Session

Each top-level `let`, `const` or function declaration in a later Epsil program
creates a fresh binding. Previously boxed expressions and functions keep
the program bindings they already read. Use assignment to change the value
seen by existing callers of a writable binding. To change which declaration
they use, rerun the dependent definitions. The engine never reruns cells
automatically.

Put all overloads of a function in the same program. Declaring the function
in another cell starts a new family with only that cell's clauses.

### Importing a Definition from Another Scope

**To make a definition of one scope visible in another scope** use
`ce.bindImport(name, { scope, name }, target)`. It binds `name` in `target`
(by default, the current scope) to the definition that `scope` holds under
the given name (by default, `name`). The two scopes share the definition, so
it is a view, not a copy: a read gives the current value, and a function
runs in the scope where it was defined. A notebook uses it to let one cell
read the names that another cell defines.

The view is read-only. `ce.assign()`, `ce.undeclare()` and the `value`
setter of the name in `target` throw a `ReadOnlyImportError`, and an `Assign`
or a `Declare` of the name evaluated there is the error `read-only-import`.
The scope that owns the definition still writes it. A declaration in a
nested scope hides the view, as it hides any outer name.

```ts
const settings = ce.createScope({});
ce.pushScope(settings);
ce.declare('k', { type: 'real', value: 2 });
ce.declare('scale', 'function');
ce.assign('scale', ce.parse('x \\mapsto kx'));
ce.popScope();

const sheet = ce.createScope({});
ce.bindImport('k', { scope: settings }, sheet);
ce.bindImport('scale', { scope: settings }, sheet);

ce.pushScope(sheet);
const e = ce.parse('\\operatorname{scale}(3) + k');
e.evaluate().print();
// ➔ 8
// ce.assign('k', 5) here throws a ReadOnlyImportError
ce.popScope();

ce.pushScope(settings);
ce.assign('k', 10);
ce.popScope();
e.evaluate().print();
// ➔ 40     (the view reads the current value)
```

A name binds every meaning that `scope` gives it: the definition, and the
type or the protocol of that name that `scope` declares. A type comes with
its constructor, and a value that the constructor makes has the type that
`target` reads under the name, one type, also when the view has another
name:

```js
const shapes = ce.createScope({});
ce.pushScope(shapes);
ce.declareType('Point', 'tuple<x: real, y: real>');
ce.popScope();

ce.bindImport('P', { scope: shapes, name: 'Point' }, sheet);
```

`ce.bindImport()` throws when `scope` has no binding of the name of its own
(a definition, a type or a protocol), and when `target` already declares
`name` (a view can be bound again).

**To remove a view** use `ce.unbindImport(name, target)`. The definition of
the owner is unchanged. It returns `false` when `target` holds no view of
that name.

An `["Import", source, name, …]` statement of a `Program` asks
`ce.importResolver` for each name: the function receives
`{ specifier, name }` (no `specifier` when `source` is `Nothing`) and returns
`{ scope, name }`, or `undefined` when the name does not resolve. An item
`["Tuple", "default", local, "Whole"]` (the Epsil `import "…" as local`,
which takes a source as a whole) asks for `{ specifier, name: "default",
whole: true }`, and needs a string `source`. The import
then calls `ce.bindImport()`. With no answer, or with no resolver, the
`Program` runs none of its statements, and its value is the error
`unresolved-import` (`unsupported-specifier` when `source` is a string and no
resolver is set). The Epsil `import` statement lowers to this operator.

```ts
ce.importResolver = ({ name }) =>
  name === 'k' ? { scope: settings } : undefined;

ce.pushScope(ce.createScope({}));
ce.box(['Program', ['Import', 'Nothing', 'k'], ['Multiply', 'k', 3]])
  .evaluate()
  .print();
// ➔ 30
ce.box(['Program', ['Import', 'Nothing', 'w'], 1]).evaluate().print();
// ➔ Error(ErrorCode("unresolved-import", "w"))
ce.popScope();
```

The item `All` (the Epsil `from "…" import all`) needs a string `source`.
It asks for `{ specifier, name: "*", all: true }`, and the resolver returns
`{ names }`, the names that the source exports. The import then asks for
each of these names, as for a list of items, and binds each one under its
own name. A resolver that returns anything else for that request gives the
error `unsupported-import-all`.

```ts
ce.importResolver = (request) =>
  request.all
    ? { names: ['k', 'scale'] }
    : ['k', 'scale'].includes(request.name)
      ? { scope: settings }
      : undefined;

ce.pushScope(ce.createScope({}));
ce.box(['Program', ['Import', "'settings'", 'All'], ['Add', ['scale', 3], 'k']])
  .evaluate()
  .print();
// ➔ 40
ce.popScope();
```

An Epsil program imports from `.epsil` files through
`createEpsilModuleSession()` (Epsil entry point), which supplies the resolver.


## Evaluation Loop

:::info

This is an advanced topic. You don't need to know the details of how the
evaluation loop works, unless you're interested in extending the standard
library and providing your own function definitions.

:::

Each symbol is **bound** to a definition within a **lexical scope** during 
canonicalization. This usually happens when calling `ce.expr()` or `ce.parse()`, 
or if accessing the `.canonical` property of a
non-canonical expression.

When a function is evaluated, the following steps are followed:

```mermaid
flowchart TD
  start["evaluate f(a, b, …)"] --> canon{"canonical?"}
  canon -- no --> err["error: canonicalize first"]
  canon -- yes --> lazy{"f is lazy?"}
  lazy -- yes --> assoc
  lazy -- no --> args["evaluate each argument, left to right<br/>a quotation runs only its escapes<br/>a Sequence result is spliced in; an empty one is dropped"]
  args --> assoc{"f is associative?"}
  assoc -- yes --> flat["flatten: f(f(a, b), c) → f(a, b, c)"]
  assoc -- no --> apply
  flat --> apply["apply f to the arguments"]
  apply --> result["return the result in canonical form"]
```

1. If the expression is not canonical, it cannot be evaluated and an error is
   thrown. The expression must be canonicalized first.

2. Each argument of the function are evaluated, left to right, unless the 
   function has a `lazy` flag. If the function is lazy, the arguments are not
   evaluated.

   1. An argument can be **held**, in which case it is not evaluated. Held
      arguments can be useful when you need to pass a symbolic expression to a
      function. If it wasn't held, the result of evaluating the expression would
      be used, not the symbolic expression.

      `Hold` quotes its argument. Active escapes run once, in written
      order, when the quotation is constructed. A nested quotation keeps
      its own escapes for later. `Evaluate` inserts the computed value.
      For example, `["Hold", ["Add", 1, ["Evaluate", ["Add", 2, 3]]]]`
      gives `["Hold", ["Add", 1, 5]]`. A call to `ReleaseHold` inside
      that syntax inserts the contents of a quotation without running
      them. The same rules apply inside either argument of `IsSame`.

      Assignment and function return preserve the names in a quotation.
      With `x` assigned 3, `["Hold", ["List", "x", ["Evaluate", "x"]]]`
      gives `["Hold", ["List", "x", 3]]`. On release, the first element
      uses the binding of `x` in the releasing scope.

      The free variables of a quotation are the names read by its
      active escapes. For example, `["Hold", ["Add", "x", ["Evaluate",
      "y"]]]` has the free variable `y` when both names are unassigned.
      Use `.symbols` to inspect all names. Explicit `.subs()` can also
      replace a name in quoted syntax.

      In a value argument, `ReleaseHold` releases one layer and evaluates
      the contents. For example, `["Tuple", 0, ["ReleaseHold", ["Hold",
      ["Add", 2, 3]]]]` evaluates to `["Tuple", 0, 5]`.
      `Same` evaluates each argument once and compares the resulting values.

      Another lazy function, such as `Block` or `Sum`, evaluates such an
      argument itself, when it evaluates its other arguments: after the
      statements before it, or for each value of the index.

   2. If an argument is a `["Sequence"]` expression, treat each argument of the
      sequence expression as if it was an argument of the function. If the
      sequence is empty, ignore the argument.

3. If the function is associative, flatten its arguments as necessary. \\[
   f(f(a, b), c) \to f(a, b, c) \\]

4. Apply the function to the arguments

5. Return the result in canonical form.
