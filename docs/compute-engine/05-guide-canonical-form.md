---
title: Canonical Form
description: See how the Compute Engine rewrites equivalent expressions into a common form and choose which transformations to apply.
slug: /compute-engine/guides/canonical-form/
layout: single
date: Last Modified
sidebar:
  - nav: "universal"
toc: true
render_math_in_document: true
---

<Intro>
Many mathematical objects can be represented by several equivalent expressions.
A **canonical form** is a unique representation of an object that is chosen as the
standard representation.
</Intro>

For example, the expressions in each row below represent the same mathematical
object:

<div className="equal-width-columns">

|              |                              |                         |
| :----------: | :--------------------------: | :---------------------: |
| \\(215.3465\\) | \\(2.15346\operatorname\{e\}2\\) | \\(2.15346 \times 10^2\\) |
|  \\(1 - x\\)   |          \\(-x + 1\\)          |      \\(1 + (-x)\\)       |
| \\(-2x^\{-1\}\\) |       \\(-\frac\{2\}\{x\}\\)       |    \\(\frac\{-2\}\{x\}\\)     |

</div>

The Compute Engine stores expressions internally in a canonical form to make
it easier to work with symbolic expressions.

The canonical form is intended to be “stable”, that is it does not depend on 
the values of non-constant symbols or on assumptions about a symbol or 
expression.

The type of symbols *can* be used during canonicalization of expressions 
referencing the symbol, as the type can only be narrowed later and thus would 
not change the result of the canonicalization. The value of variables 
(non-constant symbols) is never used during canonicalization as 
it could be changed later.

```js
ce.assign("x", -2);
console.info(ce.parse("\\frac{10}{x}").json);
// ➔ ["Rational", 10, "x"]
// and not `["Rational", -10, ["Negate", "x"]]` or `5`
```

Future versions of the Compute Engine could have different canonical forms, 
however a given version of the Compute Engine will always produce the same
canonical form for a given expression, given the same type information about 
symbols and the same dictionary.

**To check if an expression is canonical** use `expr.isCanonical`.

**To obtain the canonical representation of a non-canonical expression**, use
the `expr.canonical` property.

If the expression is already canonical, `expr.canonical` immediately returns
`expr`.

The return value of `expr.simplify()`, `expr.evaluate()` and `expr.N()` are 
canonical expressions.

The `ce.expr()` and `ce.parse()` functions return a canonical expression by
default, which is the desirable behavior in most cases.

**To get a non-canonical version of an expression** use
of `ce.parse(s, {form: 'raw'})` or `ce.expr(expr, {form: 'raw'})`.

You can further customize the canonical form of an expression by using the
[`["CanonicalForm"]`](/compute-engine/reference/core/#canonicalform) function 
or by specifying the form you want to use. See [below](#custom-canonical-forms) for more details.

The non-canonical version will be closer to the literal LaTeX input, which may
be desirable to compare a "raw" user input with an expected answer.

```js
console.info(ce.parse('\\frac{30}{-50}').json);
// ➔ ["Rational", -3, 5]
// The canonical version moves the sign to the numerator 
// and reduces the numerator and denominator

console.info(ce.parse('\\frac{30}{-50}', { form: 'raw' }).json);
// ➔ ["Divide", 30, -50]
// The non-canonical version does not change the arguments,
// so this is interpreted as a regular fraction ("Divide"), 
// not as a rational number.
```

The value of `expr.json` (the plain JSON representation of an expression) may 
not be in canonical form: some "sugaring" is applied to the internal 
representation before being returned, for example `["Power", "x", 2]` is
returned as `["Square", "x"]`.

**To customize how an expression is serialized to plain JSON** use
`expr.toMathJson()`.

```js
const expr = ce.parse("\\frac{3}{5}");
console.log(expr.toMathJson());
// ➔ ["Rational", 3, 5]

console.log(expr.toMathJson({ exclude: ["Rational"] }));
// ➔ ["Divide", 3, 5]
// We have excluded `["Rational"]` expressions, so it 
// is interpreted as a division instead.
```


```js
const expr = ce.parse("\\frac{10}{30}", { form: 'raw' });
console.log(expr.json);
// ➔ ["Divide", 10, 30]

console.log(expr.isCanonical);
// ➔ false

console.log(expr.canonical.json);
// ➔ ["Rational", 1, 3]
```

## Canonical Form and Validity

The canonical form of an expression may not be **valid**. A canonical expression
may include `["Error"]` expressions, for example, indicating missing arguments,
excess arguments, or arguments of the wrong type.

For example the canonical form of `["Ln"]` is `["Ln", ["Error", "'missing'"]]`
and it is not a valid expression.

**To check if an expression is valid** use `expr.isValid`.

**To get a list of errors in an expression** use `expr.errors`.

```js
const expr = ce.parse("Ln");
console.log(expr.json);
// ➔ ["Ln", ["Error", "'missing'"]]
// The canonical form of `Ln` is not valid

console.log(expr.isCanonical);
// ➔ true

console.log(expr.isValid);
// ➔ false

console.log(expr.errors);
// ➔ [["Error", "'missing'"]]
```

## Canonical Form Transformations

The canonical form used by the Compute Engine follows common conventions. 
However, it is not always "the simplest" way to represent an expression.

Calculating the canonical form of an expression involves applying some 
rewriting rules to an expression to put sums, products, numbers, roots, 
etc... in canonical form. In that sense, it is similar to simplifying an 
expression with `expr.simplify()`, but it is more conservative in the 
transformations it applies.

Below is a list of some of the transformations applied to obtain the canonical
form:

- **Literal Numbers**
  - Rationals are reduced, e.g. $ \frac{6}{4} \to \frac{3}{2}$
  - The denominator of rationals is made positive, e.g. $\frac{5}{-11} \to \frac{-5}{11}$
  - A rational with a denominator of 1 is replaced with the numerator, e.g.
    $\frac{19}{1} \to 19$
  - Complex numbers with no imaginary component are replaced with the real component
- `Add`
  - Literal 0 is removed
  - Exact numeric operands are folded: integers, rationals, and radicals are
    summed together, e.g. \\(2 + x + 5 \to x + 7\\), 
    $\frac{1}{3} + x + \frac{2}{3} \to x + 1$, 
    $\sqrt{2} + x + \sqrt{2} \to x + 2\sqrt{2}$.
    Machine floats (e.g. $1.5$) are not folded.
  - Sum of a literal and the product of a literal with the imaginary unit are
    replaced with a complex number.
  - Associativity is applied
  - Arguments are sorted
- `Multiply`
  - Literal $1$ is removed
  - Exact numeric operands are folded: integers, rationals, and radicals are
    multiplied together, e.g. \\(2 \times x \times 5 \to 10x\\), $\frac{1}{2} \times x \times 2 \to x$. 
    Machine floats (e.g. $1.5$) are not folded.
  - Product of a literal and the imaginary unit are replaced with a complex
    number.
  - Literal -1 multiplied by an expression is replaced with the negation of the
    expression.
  - Signs are simplified: $(-x)(-y)$ -> $xy$
  - Associativity is applied
  - Arguments are sorted
- `Negate`
  - Literal numbers are negated
  - Negate of a negation is removed
- `Power`
  - \\((x^n)^m \to x^\{nm\}\\)
  - \\(x^\{\tilde\infty\} \to \operatorname\{NaN\}\\)
  - \\(x^0 \to 1\\)
  - \\(x^1 \to x\\)
  - \\((-1)^\{-1\} \to -1\\) (and \\(1^\{-1\} \to 1\\))
  - \\((\pm\infty)^\{-1\} \to 0\\)
  - \\(0^\{\infty\} \to 0\\)
  - \\((\pm 1)^\{\pm \infty\} \to \operatorname\{NaN\}\\)
  - \\(\infty^\{\infty\} \to \tilde\infty\\)
  - \\(\infty^\{-\infty\} \to 0\\)
  - \\((-\infty)^\{\infty\} \to \tilde\infty\\)
  - \\((-\infty)^\{-\infty\} \to 0\\)
- `Square`: `["Power", "x", 2]` \\(\to\\) `["Square", "x"]`
- `Sqrt`: `["Sqrt", "x"]` \\(\to\\)`["Power", "x", "Half"]`
- `Root`:  `["Root", "x", 3]` \\(\to\\) `["Power", "x", ["Rational", 1, 3]]`
- `Subtract`
  - Replaced with addition, e.g. `["Subtract", "a", "b"]` \\(\to\\) `["Add", ["Negate", "b"], "a"]`
- Other functions:
  - Simplified if idempotent: \\( f(f(x)) \to f(x) \\)
  - Simplified if an involution: \\( f(f(x)) \to x \\)
  - Simplified if associative: \\( f(a, f(b, c)) \to f(a, b, c) \\)


## Custom Canonical Forms

The full canonical form of an expression is not always the most convenient
representation for a given application. For example, if you want to check
the answers from a quiz, you may want to compare the user input with a
canonical form that is closer to the user input.

**To get the non-canonical form**, use `ce.expr(expr, { form: 'raw' })` or
`ce.parse(s, { form: 'raw' })`.

```live
console.log(ce.parse("2(0+x\\times x-1)", {form: 'raw'}).json);
```

**To get the full canonical form**, use `ce.expr(expr, { form: 'canonical' })` or
`ce.parse(s, { form: 'canonical' })`. The `form` option can be omitted
as it defaults to `'canonical'`.

```live
console.log(ce.parse("2(0+x\\times x-1)", {form: 'canonical'}).json);

console.log(ce.parse("2(0+x\\times x-1)").json);
```

**To get a custom canonical form of an expression**, use the
[`["CanonicalForm"]`](/compute-engine/reference/core/#canonicalform) function 
or specify the form you want to use with the `form` option of `ce.expr()`
and `ce.parse()`.



**To order the arguments in a canonical order**, use `ce.expr(expr, { form: "Order" })` or `ce.parse(s, { form: "Order" })`.

```live
console.log(ce.parse("0+1+x+2+\\sqrt{5}", 
  {form: "Order"}
));
```

Note in particular that the `0` is preserved in the expression, which is not
the case in the full canonical form.

There are other forms that can be used to customize the canonical form of an
expression. See the documentation of
[`["CanonicalForm"]`](/compute-engine/reference/core/#canonicalform) for more details.

For example:

```live
const latex = "3(2+x)";
console.log(ce.parse(latex, {form: 'raw'}));

console.log(ce.parse(latex, {form: ["InvisibleOperator"]}));

console.log(ce.parse(latex,
  {form: ["InvisibleOperator", "Add", "Order", ]}
));
```

## Canonical Form Pipeline

When you specify a list of canonical forms (e.g., `["Number", "Power", "Divide"]`),
the forms are applied in the specified order. Each form recursively transforms
sub-expressions that match its type.

Some forms have dependencies on other forms:

- The **Divide** form internally applies the **Power** form to its operands
  before calling `canonicalDivide`. This is because division canonicalization
  benefits from having power expressions already normalized.

- All forms apply **symbol canonicalization** first (constant symbols with
  `holdUntil: 'never'` are substituted with their values).

The result of partial canonicalization is a **structural** expression, not a
fully canonical one. This means:

- `expr.isCanonical` returns `false`
- `expr.isStructural` returns `true`
- Calling `expr.canonical` will perform full canonicalization
- The expression can be used in arithmetic operations (`.add()`, `.mul()`, etc.)

The order in which forms are specified matters. For example, applying `"Number"`
before `"Power"` ensures that numeric literals are resolved before power
simplifications are attempted.

## Comparing Expressions Structurally

In some applications — for example checking that a student used the right
*method* to solve a problem — you want to compare expressions by structure
rather than by value. The expression \\(3 \times 2 + 1\\) should be equivalent
to \\(1 + 2 \times 3\\) (same operations, different order), but **not** to
\\(7\\) (the numeric result) or \\(6 + 1\\) (different operations).

Use `form: ['Flatten', 'Order']` with `isSame()` for this:

```live
const a = ce.parse('3\\times2+1', { form: ['Flatten', 'Order'] });
const b = ce.parse('1+2\\times3', { form: ['Flatten', 'Order'] });
const c = ce.parse('1+(3\\times2)', { form: ['Flatten', 'Order'] });
const d = ce.parse('7', { form: ['Flatten', 'Order'] });

console.log(a.isSame(b)); // ➔ true  (commutativity)
console.log(a.isSame(c)); // ➔ true  (parentheses ignored)
console.log(a.isSame(d)); // ➔ false (different structure)
```

This partial canonicalization:

- **`Flatten`**: removes parentheses (Delimiters) and flattens associative
  operations like \\(a + (b + c) \to a + b + c\\)
- **`Order`**: sorts commutative operands into a consistent order so that
  \\(a + b\\) and \\(b + a\\) have the same structure

Unlike the full canonical form, it does **not** evaluate numeric expressions:
\\(3 \times 2\\) stays as `["Multiply", 2, 3]` rather than being folded to `6`.

You can combine this with `checkIdentity()` to give differentiated
feedback:

```js
const goodAnswer = ce.parse(answerLatex, { form: ['Flatten', 'Order'] });
const input = ce.parse(inputLatex, { form: ['Flatten', 'Order'] });

const check = goodAnswer.checkIdentity(input);
if (goodAnswer.isSame(input)) {
  // Correct method — structurally equivalent
} else if (check.result === 'identical') {
  // Right answer but wrong method
} else if (check.result === 'different') {
  // Incorrect: `check.at`, when present, is a point where the values differ
} else {
  // Could not be decided
}
```

Use `isIdenticallyEqual()` rather than `isEqual()` when the answer may contain
unknowns: `isEqual()` compares values and returns `undefined` for a symbolic
identity such as \\( (x+1)^2 \\) versus \\( x^2 + 2x + 1 \\), while
`isIdenticallyEqual()` establishes it. See
[Comparing Expressions](/compute-engine/guides/symbolic-computing/#comparing-expressions).

If you only need binding (so that operator definitions are available and
arithmetic methods like `.add()` and `.mul()` work) without any normalization,
use `form: 'structural'`. This preserves the original operand order and
structure.

## Custom Transformations

You can define your own transformations to apply to an expression to
obtain a custom form. The `expr.map()` method visits every sub-expression,
which is useful for structural transforms:

```js
import { isFunction } from '@cortex-js/compute-engine';

// Remove all Delimiter wrappers (parentheses)
const deparenthesize = (expr) =>
  expr.map((e) => (isFunction(e, 'Delimiter') ? e.op1 : e));

const expr1 = ce.parse('3+4\\times2', { form: 'raw' });
const expr2 = ce.parse('3+(4\\times(2))', { form: 'raw' });
console.log(deparenthesize(expr1).isSame(deparenthesize(expr2)));
// ➔ true
```
