---
title: Polynomials Reference
sidebar_label: Polynomials
slug: /reference/polynomials/
description: "The polynomials library of Epsil: every definition with its Epsil spelling, MathJSON name, signature, and full description."
hide_title: true
date: Last Modified
# GENERATED FILE — do not edit. The entries come from the library
# definitions (src/compute-engine/library/) as `epsil doc` describes them;
# the introduction comes from polynomials.intro.md when that file exists.
# Regenerate with `npm run doc` (scripts/build-library-reference.ts).
---
# Polynomials

The 24 definitions of the polynomials library, each with its Epsil spelling, its MathJSON name, its signature and its full description.

## The variable of a polynomial

Most polynomial functions take an optional variable as their last argument.
When it is omitted, it is the single free variable of the arguments, or `x`
when there are several free variables and one of them is `x`. So a pipeline
works without naming the variable:

```epsil
1/((x + 1) * (x + 2)) |> apart
// ➔ -1 / (x + 2) + 1 / (x + 1)
```

The polynomial functions receive their arguments unevaluated. A symbol that
holds a polynomial is replaced by its value, and the default variable is read
from that value:

```epsil
let p = x^3 - 2x^2 - 4
let q = x - 3
[polynomialQuotient(p, q, x), polynomialRemainder(p, q, x)]
// ➔ [x^2 + x + 3,5]
```

The variable named in the call is never replaced, even when it has a value:

```epsil
let x = 5
polynomialDegree(x^2 + 1, x)
// ➔ 2
```

In Epsil, a product of two parenthesized factors needs a `*`:
`(x + 1)(x + 2)` is a call of the function `x + 1`.

## Definitions

Each definition is listed under its Epsil spelling (the MathJSON name when
it has none), with its signature in the engine's type syntax. The
[Standard Library](/library/) page is the one-page index of every
category.

### algebraicGenerator

`(list<number>) -> number`

- argument 1 — The rational coefficients of an irreducible polynomial, from the constant term to the leading coefficient; a reducible polynomial is an error. Sample: `[-2, 0, 1]`.

Deprecated: `AlgebraicGenerator(List(c₀, …, cₙ))` is `PolynomialRoot(c₀ + c₁t + … + cₙtⁿ, t)`, the abstract root of an irreducible polynomial with no complex embedding selected.

```epsil
algebraicGenerator([-2, 0, 1])
// ➔ PolynomialRoot(t^2 - 2, t)
```

`algebraicGenerator(coefficients)` is deprecated: it is
`polynomialRoot(c0 + c1 t + … + cn t^n, t)`, the abstract root of the
polynomial whose coefficients `coefficients` lists in **ascending** order of
degree, and it is replaced by that root at once (see
[`polynomialRoot`](/reference/number-theory/#polynomialroot)). Use the root
as the third argument of `factor` to factor over a field that a single
radical does not describe, such as the rationals extended by
`sqrt(2) + sqrt(3)`, a root of `t^4 - 10t^2 + 1`.

The coefficients must be exact rational numbers, and the polynomial must be
irreducible over the rationals, of degree 1 to 128. Otherwise the result is
an `invalid-algebraic-generator` error.

```epsil
algebraicGenerator([-1, 0, 1])
// ➔ error: Invalid algebraic generator
algebraicGenerator([-2, 0, 1])
// ➔ PolynomialRoot(t^2 - 2, t)
factor(x^2 - 2, x, algebraicGenerator([-2, 0, 1]))
// ➔ (x - PolynomialRoot(t^2 - 2, t)) * (x + PolynomialRoot(t^2 - 2, t))
```

The abstract root does not select **which** root of the polynomial it is:
`t^2 - 2` has two roots, `sqrt(2)` and `-sqrt(2)`, and
`polynomialRoot(t^2 - 2, t)` is one of them. Every root gives the same
field, so the factors that `factor` finds have the same degrees and
multiplicities for each choice. For the same reason, an abstract root has no
numeric value: `N` leaves it unchanged, and it cannot be compiled. To work
with a specific value, such as the positive square root of 2, use `sqrt(2)`
or the numbered root `polynomialRoot(t^2 - 2, t, 2)`.

A power `α^k`, with `n ≤ k ≤ 128` where `n` is the degree of the polynomial,
is reduced modulo the polynomial, as `sqrt(2)^2` is `2`. This holds for every
root, so it does not choose one. A negative power is not reduced.

```epsil
algebraicGenerator([-2, 0, 1])^2
// ➔ 2
algebraicGenerator([-1, -1, 0, 1])^3
// ➔ PolynomialRoot(t^3 - t - 1, t) + 1
N(algebraicGenerator([-2, 0, 1]))
// ➔ PolynomialRoot(t^2 - 2, t)
```

<MathJson name="AlgebraicGenerator">

`["AlgebraicGenerator", ["List", c0, c1, ...]]`, which canonicalizes to
`["PolynomialRoot", p, "t"]`.

```json example
["Factor",
  ["Add", ["Power", "x", 4], ["Multiply", -10, ["Power", "x", 2]], 1],
  "x",
  ["AlgebraicGenerator", ["List", 1, 0, -10, 0, 1]]]
// ➔ four linear factors in α = PolynomialRoot(t^4 - 10t^2 + 1, t)
["Power", ["AlgebraicGenerator", ["List", -2, 0, 1]], 2]
// ➔ 2
```

</MathJson>

### apart

MathJSON `Apart` · `(expr: value, variable: symbol?) -> value`

- `expr` — The rational expression. Sample: `1 / ((x + 1) * (x + 2))`.
- `variable` — The variable of the polynomials; without it, the variable is the only unknown, or `x` among several. Sample: `x`.

Alias for PartialFraction. Decompose a rational expression into partial fractions.

```epsil
apart((x + 3) / ((x + 1) * (x + 2)), x)
// ➔ -1 / (x + 2) + 2 / (x + 1)
```

### cancel

`(expr: value, variable: symbol?) -> value`

- `expr` — The rational expression. Sample: `(x^2 - 1) / (x - 1)`.
- `variable` — The variable of the polynomials; without it, the variable is the only unknown, or `x` among several. Sample: `x`.

Cancel common polynomial factors in the numerator and denominator of a rational expression.

```epsil
cancel((x^2 - 1) / (x - 1), x)
// ➔ x + 1
```

The like terms of the result are collected. With no variable and no single
free variable, nothing is canceled, but the like terms are still collected.

```epsil
[cancel((x^2 - 1)/(x - 1)), cancel(a + a)]
// ➔ [x + 1,2a]
```

<MathJson name="Cancel">

`["Cancel", expr]`, `["Cancel", expr, var]`.

```json example
["Cancel", ["Divide", ["Subtract", ["Power", "x", 2], 1], ["Subtract", "x", 1]], "x"]
// ➔ ["Add", "x", 1]
```

</MathJson>

### coefficientList

`(polynomial: value, variable: symbol?) -> list<value>`

- `polynomial` — The polynomial. Sample: `x^3 + 2x + 1`.
- `variable` — The variable of the polynomial; without it, the variable is the only unknown, or `x` among several. Sample: `x`.

Return the list of coefficients of a polynomial, from highest to lowest degree. A missing power has the coefficient 0, and the other unknowns go into the coefficients.

```epsil
coefficientList(x^3 + 2x + 1, x)
// ➔ [1,0,2,1]
```

```epsil
coefficientList(x^2 * y + y, y)
// ➔ [x^2 + 1,0]
```

The first element is the leading coefficient, and the last is the constant
term. `polynomial` is the inverse: `polynomial(coefficientList(p, x), x)` is
`p`.

```epsil
[coefficientList(x^3 + 2x + 1), polynomial([1, 0, 2, 1], x)]
// ➔ [[1,0,2,1],x^3 + 2x + 1]
```

In JavaScript, the methods
[`polynomialCoefficients()`](/compute-engine/api/#polynomialcoefficients) and
[`polynomialRoots()`](/compute-engine/api/#polynomialroots) of an expression
give the coefficients and the roots.

<MathJson name="CoefficientList">

`["CoefficientList", poly]`, `["CoefficientList", poly, var]`.

```json example
["CoefficientList", ["Add", ["Power", "x", 3], ["Multiply", 2, "x"], 1], "x"]
// ➔ ["List", 1, 0, 2, 1]
```

</MathJson>

### discriminant

`(polynomial: value, variable: symbol?) -> value`

- `polynomial` — The polynomial. Sample: `x^2 - 5x + 6`.
- `variable` — The variable of the polynomial; without it, the variable is the only unknown, or `x` among several. Sample: `x`.

Return the discriminant of a polynomial of degree 2, 3 or 4; another degree stays unevaluated.

```epsil
discriminant(x^2 - 5x + 6, x)
// ➔ 1
```

```epsil
discriminant(a * x^2 + b * x + c, x)
// ➔ b^2 - 4a * c
```

`discriminant` handles polynomials of degree 2, 3 and 4, also with symbolic
coefficients. For `a x^2 + b x + c` it is `b^2 - 4ac`. A discriminant of `0`
means a repeated root, and for a quadratic with real coefficients, a negative
discriminant means no real root.

```epsil
[discriminant(x^2 - 5x + 6), discriminant(x^2 + 1)]
// ➔ [1,-4]
discriminant(a * x^2 + b * x + c, x)
// ➔ b^2 - 4a * c
discriminant(a * x^3 + b * x^2 + c * x + d, x)
// ➔ -4d * b^3 - 4a * c^3 + b^2 * c^2 - 27a^2 * d^2 + 18a * b * c * d
```

<MathJson name="Discriminant">

`["Discriminant", poly]`, `["Discriminant", poly, var]`.

```json example
["Discriminant", ["Add", ["Power", "x", 2], ["Multiply", -5, "x"], 6], "x"]
// ➔ 1
```

</MathJson>

### distribute

`(value) -> value`

- argument 1 — The product to distribute. Sample: `x * (y + z)`.

Distribute multiplication over addition.

Powers of sums are not expanded: `expand` does that.

```epsil
distribute((a + b) * (c + d))
// ➔ a * c + b * c + a * d + b * d
```

```epsil
distribute(a * (b + c))
// ➔ a * b + a * c
```

<MathJson name="Distribute">

`["Distribute", expr]`.

```json example
["Distribute", ["Multiply", "a", ["Add", "b", "c"]]]
// ➔ ["Add", ["Multiply", "a", "b"], ["Multiply", "a", "c"]]
```

</MathJson>

### expand

`(value) -> value`

- argument 1 — The expression to expand. Sample: `(x + 1)^2`.

Expand out products and positive integer powers.

The arguments of other functions are left as they are: `expandAll` expands them too.

```epsil
expand((x + 1) * (x - 2))
// ➔ x^2 - x - 2
```

```epsil
expand((a + b)^3)
// ➔ a^3 + b^3 + 3b * a^2 + 3a * b^2
```

`expand` multiplies out the products and positive integer powers at the top
level of an expression; `expandAll` does it in every subexpression too.

```epsil
[expand((x + 1)^2), expand(sin((x + 1)^2)), expandAll(sin((x + 1)^2))]
// ➔ [x^2 + 2x + 1,sin((x + 1)^2),sin(x^2 + 2x + 1)]
```

A fraction is expanded into a sum of fractions:

```epsil
[expand((x + 1)^2 / y), expandAll(((x + 1) * 3)^2)]
// ➔ [x^2 / y + (2x) / y + 1 / y,9x^2 + 18x + 9]
```

<MathJson name="Expand">

`["Expand", expr]`.

```json example
["Expand", ["Power", ["Add", "x", 1], 2]]
// ➔ ["Add", ["Power", "x", 2], ["Multiply", 2, "x"], 1]
```

</MathJson>

### expandAll

`(value) -> value`

- argument 1 — The expression to expand. Sample: `sin((x + 1)^2)`.

Recursively expand out products and positive integer powers, including those in the arguments of other functions.

```epsil
expandAll(sin((x + 1)^2))
// ➔ sin(x^2 + 2x + 1)
```

<MathJson name="ExpandAll">

`["ExpandAll", expr]`.

</MathJson>

### factor

`(expr: value, variable: symbol?, generator: value?) -> value`

- `expr` — The expression to factor. Sample: `x^2 + 5x + 6`.
- `variable` — The variable of the polynomial; without it, the expression is factored in all its unknowns. Sample: `x`.
- `generator` — An algebraic number whose field the factors may use, such as `sqrt(2)` or `i`; it requires a variable, and without it the factors are over the rationals. Sample: `sqrt(2)`.

Factor a polynomial expression into a product of irreducible factors. Uses exact modular factorization for univariate rational polynomials within its work limits, with structural methods for other expressions. A rational polynomial in several unknowns is split into its content in each unknown and its square-free factors, and each square-free factor into irreducible factors by a Kronecker substitution: x^2y + 2xy + x + 2 gives (x + 2)(xy + 1), and x^2 + 2xy + y^2 + 3x + 3y + 2 gives (x + y + 1)(x + y + 2). A square-free factor whose substitution has a degree over 512, or needs more than the work limit, is kept as it is: the expanded form of (x^6 + y^6 + z^6 + xyz)(x^4y^4 - z^4 + 3) stays expanded. Without a variable, a factor common to every term of a sum is taken out, a term that is not a polynomial (such as sin(t)) is treated as a variable, and like terms are collected. An optional third argument selects the generator of an exact number field.

```epsil
factor(x^2 + 5x + 6)
// ➔ (x + 2) * (x + 3)
```

```epsil
factor(x^4 - 1, x)
// ➔ (x - 1) * (x + 1) * (x^2 + 1)
```

```epsil
factor(x^2 - 2, x, sqrt(2))
// ➔ (x - sqrt(2)) * (x + sqrt(2))
```

`factor(expr)`, `factor(expr, var)` or `factor(expr, var, generator)`
writes a polynomial as a product of irreducible factors.

- **A polynomial in one variable with rational coefficients** is factored
  completely over the rationals, within the work limits of the engine, also
  when no root is rational.
- **The content**, the GCD of the integer coefficients, is taken out first,
  and so is a factor common to every term.
- **Other expressions** are factored by structure: perfect squares and
  differences of squares.

```epsil
[factor(x^4 + 4), factor(6x^2 + 12x + 6), factor(4x^2 + 12x + 9)]
// ➔ [(x^2 - 2x + 2) * (x^2 + 2x + 2),6(x + 1)^2,(2x + 3)^2]
[factor(x^2 - 4), factor(x^3 - 6x^2 + 11x - 6)]
// ➔ [(x - 2) * (x + 2),(x - 3) * (x - 2) * (x - 1)]
```

A difference of squares is factored again until its factors are
irreducible, so `x^6 - 1` gives its cyclotomic factors:

```epsil
factor(x^6 - 1)
// ➔ (x^2 + x + 1) * (x^2 - x + 1) * (x - 1) * (x + 1)
```

The factors are polynomials in the variable: `factor` never introduces a
square root or an absolute value of the variable, so `x^3 - 1` is
`(x - 1)(x^2 + x + 1)`, not `(x sqrt(x) - 1)(x sqrt(x) + 1)`. Without a
generator, the coefficients of the factors are rational.

**Several variables, and terms that are not polynomials.** Without a
variable, `factor` takes out a factor common to every term of a sum, and it
treats a term that is not a polynomial, such as `sin(t)`, as a variable of
its own. The like terms of the result are collected. A call of a function
that is not declared, such as `f(t)`, is not taken out as a common factor,
because its value could be a matrix.

```epsil
[factor(a * x + a * y), factor(sin(t) + sin(t))]
// ➔ [a * (x + y),2sin(t)]
factor(x * sin(t) + y * sin(t))
// ➔ (x + y) * sin(t)
```

`simplify` uses factoring: `simplify(sqrt(x^2 + 2x + 1))` is `|x + 1|`.
Evaluation alone leaves the square root as it is.

```epsil
[simplify(sqrt(x^2 + 2x + 1)), sqrt(x^2 + 2x + 1)]
// ➔ [abs(x + 1),sqrt(x^2 + 2x + 1)]
```

#### Factoring over a number field

With a third argument, `factor(expr, var, generator)` factors over the
rationals extended by the algebraic number that the generator selects. A
polynomial that is irreducible over the rationals can split over such a
field. The generator can be:

- an exact root of a rational number, such as `sqrt(2)`, `sqrt(-3)` or
  `root(2, 3)`;
- `i`;
- an `algebraicGenerator`, for any other algebraic number, given by its
  defining polynomial.

```epsil
[factor(x^2 - 2, x, sqrt(2)), factor(x^2 + 1, x, i)]
// ➔ [(x - sqrt(2)) * (x + sqrt(2)),(x - i) * (x + i)]
factor(x^4 + 1, x, sqrt(2))
// ➔ (x^2 - sqrt(2) * x + 1) * (x^2 + sqrt(2) * x + 1)
```

The result is exact, also with `N`. The coefficients of the expression must
be exact rational numbers, the generator, and sums and products of these. The
variable must be a symbol.

A request stays unevaluated when the engine cannot answer it: a coefficient
it cannot read (another symbol, a float, an unrelated radical), a generator
that is not supported, or a request too large for the work limits. The engine
never factors over the rationals instead, and **an unevaluated result is not
a proof that the polynomial is irreducible**. A polynomial that is
irreducible over the field is returned unchanged.

```epsil
[factor(x^2 - y, x, sqrt(2)), factor(x^2 - 3, x, sqrt(2))]
// ➔ [Factor(x^2 - y, x, sqrt(2)),x^2 - 3]
```

<MathJson name="Factor">

`["Factor", expr]`, `["Factor", expr, var]`, `["Factor", expr, var, generator]`.

```json example
["Factor", ["Add", ["Power", "x", 2], ["Multiply", 5, "x"], 6]]
// ➔ ["Multiply", ["Add", "x", 2], ["Add", "x", 3]]
["Factor", ["Subtract", ["Power", "x", 2], 2], "x", ["Sqrt", 2]]
// ➔ (x-√2)(x+√2)
["Factor", ["Add", ["Power", "x", 2], 1], "x", "ImaginaryUnit"]
// ➔ (x-i)(x+i)
```

In LaTeX: `\operatorname{Factor}(x^2-2, x, \sqrt{2})`.

</MathJson>

### groebnerBasis

`(polynomials: value, variables: value, options: value?) -> list`

- `polynomials` — The generators of the ideal. Sample: `[x^2 + y^2 - 1, x - y]`.
- `variables` — The variables of the polynomials, from the largest to the smallest in the monomial order; any other symbol makes the expression stay unevaluated. Sample: `[x, y]`.
- `options` — A dictionary with the keys `order`, the monomial order `"grevlex"` (graded reverse lexicographic, the default) or `"lex"` (lexicographic), and `modulus`, `0` for the rationals (the default) or a prime `p` for the integers modulo `p`. Sample: `{order: "lex"}`.

Return the reduced Gröbner basis of the ideal generated by a list of polynomials, as a list of polynomials sorted by decreasing leading monomial.

Over the rationals each element is a polynomial with integer coefficients and a positive leading coefficient whose coefficients have no common factor; over the integers modulo a prime each element has leading coefficient 1 and coefficients from 0 to the prime minus 1.

The basis of an inconsistent system is `[1]`, and the basis of the zero ideal is `[]`.

The expression stays unevaluated when a polynomial is not a polynomial in the variables with rational coefficients, when an option is not valid, or when the computation exceeds its work limit.

```epsil
groebnerBasis([x^2 + y^2 - 1, x - y], [x, y])
// ➔ [2y^2 - 1,x - y]
```

```epsil
groebnerBasis([x^2 + y + z - 1, x + y^2 + z - 1, x + y + z^2 - 1], [x, y, z], {order: "lex"})
// ➔ [z^2 + x + y - 1,y^2 - z^2 - y + z,z^4 + 2y * z^2 - z^2,z^6 - 4z^4 + 4z^3 - z^2]
```

```epsil
groebnerBasis([x^2 + 1, x*y - 1], [x, y], {modulus: 5})
// ➔ [y^2 + 1,x + y]
```

The first variable of the list is the largest in the monomial order. In the
lexicographic order (`{order: "lex"}`) the last elements of the basis
eliminate the first variables: here the last element is a polynomial in `y`
alone.

```epsil
groebnerBasis([x^2 + y^2 - 1, x - y], [x, y], {order: "lex"})
// ➔ [x - y,2y^2 - 1]
groebnerBasis([x^3 - 2x*y, x^2*y - 2y^2 + x], [x, y])
// ➔ [x^2,x * y,2y^2 - x]
```

With `{modulus: p}` the coefficients are integers modulo the prime `p`.
A system with no solution has the basis `[1]`, and a polynomial with a
symbol that is not in the list of variables leaves the call unevaluated:

```epsil
groebnerBasis([x*y - 1, x^2 + y], [x, y], {order: "lex", modulus: 7})
// ➔ [y^2 + x,y^3 + 1]
groebnerBasis([x + y - 1, x + y - 2], [x, y])
// ➔ [1]
groebnerBasis([a*x - 1], [x])
// ➔ GroebnerBasis([a * x - 1], [x])
```

The lexicographic order can take much longer than the default order, in
particular with rational coefficients. A call that exceeds the work limit
stays unevaluated.

<MathJson name="GroebnerBasis">

`["GroebnerBasis", polys, vars]`, `["GroebnerBasis", polys, vars, options]`,
where `polys` and `vars` are `List` expressions and `options` is a
`Dictionary` with the keys `order` (`"grevlex"` or `"lex"`) and `modulus`.

```json example
["GroebnerBasis", ["List", ["Subtract", ["Multiply", "x", "y"], 1], ["Subtract", "x", "y"]], ["List", "x", "y"]]
// ➔ ["List", ["Add", ["Power", "y", 2], -1], ["Add", "x", ["Negate", "y"]]]
```

</MathJson>

### isCollected

MathJSON `IsCollected` · `(any) -> boolean`

- argument 1 — The expression to test, usually in a `Hold`. Sample: `Hold(2/4)`.

True if the expression, as written, has no like terms to collect: no two terms of a sum with the same monomial part (`2x + 3x`, `ab + ba`), no term that repeats a factor (`x·x`) or has two number factors (`2·3x`), and no term `0`, factor `1` or exponent `1`.

Wrap the expression in `Hold` to read it as written: any other operand is read in its canonical form, which already reduces `2/4` to `1/2`.

```epsil
isCollected(Hold(2x + 3x))
// ➔ false
```

```epsil
isCollected(Hold(5x + y))
// ➔ true
```

### isExpanded

MathJSON `IsExpanded` · `(any) -> boolean`

- argument 1 — The expression to test, usually in a `Hold`. Sample: `Hold(2/4)`.

True if the expression, as written, is a collected sum in which no product has a sum as a factor and no sum is raised to an integer power other than -1: `a^2 + 2ab + b^2`, not `(a + b)^2` or `2(x + 1)`.

Wrap the expression in `Hold` to read it as written: any other operand is read in its canonical form, which already reduces `2/4` to `1/2`.

```epsil
isExpanded(Hold((a + b)^2))
// ➔ false
```

```epsil
isExpanded(Hold(a^2 + 2a*b + b^2))
// ➔ true
```

### isFactored

MathJSON `IsFactored` · `(any) -> boolean`

- argument 1 — The expression to test, usually in a `Hold`. Sample: `Hold(2/4)`.

True if the expression, as written, is a product of factors irreducible over the rationals, with no integer content left in a factor and like factors written as one power: `(x - 1)(x + 1)` and `2(3x + 2)`, not `x^2 - 1`, `6x + 4` or `(x + 1)(x + 1)`.

Wrap the expression in `Hold` to read it as written: any other operand is read in its canonical form, which already reduces `2/4` to `1/2`.

```epsil
isFactored(Hold((x - 1)(x + 1)))
// ➔ true
```

```epsil
isFactored(Hold(x^2 - 1))
// ➔ false
```

### isLowestTerms

MathJSON `IsLowestTerms` · `(any) -> boolean`

- argument 1 — The expression to test, usually in a `Hold`. Sample: `Hold(2/4)`.

True if no fraction in the expression, as written, has a numerator and a denominator whose integer coefficients have a common factor: `2/4` and `2x/4` are not in lowest terms. A common factor that is not a number is not looked for.

Wrap the expression in `Hold` to read it as written: any other operand is read in its canonical form, which already reduces `2/4` to `1/2`.

```epsil
isLowestTerms(Hold(2/4))
// ➔ false
```

```epsil
isLowestTerms(Hold(x/2))
// ➔ true
```

### partialFraction

`(expr: value, variable: symbol?) -> value`

- `expr` — The rational expression. Sample: `1 / ((x + 1) * (x + 2))`.
- `variable` — The variable of the polynomials; without it, the variable is the only unknown, or `x` among several. Sample: `x`.

Decompose a rational expression into partial fractions. A denominator that does not factor over the rationals stays as it is.

```epsil
partialFraction(1 / ((x + 1) * (x + 2)), x)
// ➔ -1 / (x + 2) + 1 / (x + 1)
```

```epsil
partialFraction((x^3 + 1) / (x^2 - 1), x)
// ➔ x + 1 / (x - 1)
```

`partialFraction` handles distinct linear factors, repeated linear factors
and irreducible quadratic factors of the denominator. A fraction whose
numerator has the higher degree is divided first, and the proper remainder is
decomposed. An expression that is not a rational function of the variable, or
whose denominator cannot be factored, is returned unchanged.

```epsil
[partialFraction((3x + 5)/(x + 1)^2), partialFraction((x^3 + 1)/(x^2 - 1))]
// ➔ [2 / (x + 1)^2 + 3 / (x + 1),x + 1 / (x - 1)]
partialFraction(1/((x + 1) * (x^2 + 1)))
// ➔ (1 - x) / (2(x^2 + 1)) + 1 / (2(x + 1))
partialFraction(sin(x)/(x + 1))
// ➔ sin(x) / (x + 1)
```

<MathJson name="PartialFraction">

`["PartialFraction", expr]`, `["PartialFraction", expr, var]`. `Apart` is
the same function.

```json example
["PartialFraction", ["Divide", 1, ["Multiply", ["Add", "x", 1], ["Add", "x", 2]]], "x"]
// ➔ ["Add", ["Divide", 1, ["Add", "x", 1]], ["Divide", -1, ["Add", "x", 2]]]
```

</MathJson>

### piecewiseExpand

MathJSON `PiecewiseExpand` · `(value) -> value`

- argument 1 — The expression whose absolute values, signs, minimums, maximums and Heaviside steps are rewritten. Sample: `max(x, 0)`.

`piecewiseExpand(expr)` rewrites `abs`, `sign`, `min`, `max` and `heaviside`, wherever they occur in `expr`, into a conditional value `Which(c1, v1, …, True, vd)`. `abs` and `sign` split only for an argument known to be real. Nested occurrences combine their conditions, and the assumptions set by `ce.assume()` decide what they can: with `x > 0` assumed, `abs(x)` is `x`. An expression with none of these functions is returned unchanged.

```epsil
piecewiseExpand(max(x, y))
// ➔ Which(0 <= x - y, x, true, y)
```

```epsil
piecewiseExpand(heaviside(x) + max(x, 1))
// ➔ Which(0 <= x - 1 and x < 0, x, 0 <= x - 1 and 0 < x, x + 1, 0 <= x - 1, x + 1/2, x < 0, 1, 0 < x, 2, true, 3/2)
```

### polynomial

`(coefficients: list<value>, variable: symbol) -> value`

- `coefficients` — The coefficients, from the highest degree to the constant term; an empty list leaves the call unevaluated. Sample: `[1, 0, 2, 1]`.
- `variable` — The variable of the polynomial. Sample: `x`.

Construct a polynomial from a list of coefficients (highest to lowest degree) and a variable.

```epsil
polynomial([1, 0, 2, 1], x)
// ➔ x^3 + 2x + 1
```

```epsil
polynomial([a, b, c], t)
// ➔ a * t^2 + b * t + c
```

<MathJson name="Polynomial">

`["Polynomial", coefficients, var]`, with the coefficients from the highest
degree to the lowest.

```json example
["Polynomial", ["List", 1, 0, 2, 1], "x"]
// ➔ ["Add", ["Power", "x", 3], ["Multiply", 2, "x"], 1]
```

</MathJson>

### polynomialDegree

`(polynomial: value, variable: symbol?) -> integer`

- `polynomial` — The polynomial. Sample: `x^3 + 2x + 1`.
- `variable` — The variable of the polynomial; without it, the variable is the only unknown, or `x` among several. Sample: `x`.

Return the degree of a polynomial with respect to a variable. A constant, `0` included, has degree 0; an expression that is not a polynomial in the variable stays unevaluated.

```epsil
polynomialDegree(x^3 + 2x + 1, x)
// ➔ 3
```

```epsil
polynomialDegree(x^2 * y^3, y)
// ➔ 3
```

<MathJson name="PolynomialDegree">

`["PolynomialDegree", poly]`, `["PolynomialDegree", poly, var]`.

```json example
["PolynomialDegree", ["Add", ["Power", "x", 3], ["Multiply", 2, "x"], 1], "x"]
// ➔ 3
```

</MathJson>

### polynomialGCD

`(a: value, b: value, variable: symbol?) -> value`

- `a` — The first polynomial. Sample: `x^2 - 1`.
- `b` — The second polynomial. Sample: `x^2 + 2x + 1`.
- `variable` — The variable of the polynomials; without it, the variable is the only unknown, or `x` among several. Sample: `x`.

Return the greatest common divisor of two polynomials, with leading coefficient 1. The call stays unevaluated when an operand is not a polynomial in the variable.

```epsil
polynomialGCD(x^2 - 1, x^2 + 2x + 1, x)
// ➔ x + 1
```

Unlike `gcd`, `polynomialGCD` gives `1` for coprime polynomials.

```epsil
polynomialGCD(x^2 - 1, x - 1)
// ➔ x - 1
```

<MathJson name="PolynomialGCD">

`["PolynomialGCD", a, b]`, `["PolynomialGCD", a, b, var]`.

```json example
["PolynomialGCD", ["Subtract", ["Power", "x", 2], 1], ["Subtract", "x", 1], "x"]
// ➔ ["Subtract", "x", 1]
```

</MathJson>

### polynomialQuotient

`(dividend: value, divisor: value, variable: symbol?) -> value`

- `dividend` — The polynomial to divide. Sample: `x^3 - 1`.
- `divisor` — The polynomial to divide by; a zero divisor leaves the call unevaluated. Sample: `x - 1`.
- `variable` — The variable of the polynomials; without it, the variable is the only unknown, or `x` among several. Sample: `x`.

Return the quotient of polynomial division of dividend by divisor.

```epsil
polynomialQuotient(x^3 - 1, x - 1, x)
// ➔ x^2 + x + 1
```

<MathJson name="PolynomialQuotient">

`["PolynomialQuotient", dividend, divisor]`,
`["PolynomialQuotient", dividend, divisor, var]`.

```json example
["PolynomialQuotient", ["Subtract", ["Power", "x", 3], 1], ["Subtract", "x", 1], "x"]
// ➔ ["Add", ["Power", "x", 2], "x", 1]
```

</MathJson>

### polynomialRemainder

`(dividend: value, divisor: value, variable: symbol?) -> value`

- `dividend` — The polynomial to divide. Sample: `x^3 + 2x + 1`.
- `divisor` — The polynomial to divide by; a zero divisor leaves the call unevaluated. Sample: `x + 1`.
- `variable` — The variable of the polynomials; without it, the variable is the only unknown, or `x` among several. Sample: `x`.

Return the remainder of polynomial division of dividend by divisor.

```epsil
polynomialRemainder(x^3 + 2x + 1, x + 1, x)
// ➔ -2
```

<MathJson name="PolynomialRemainder">

`["PolynomialRemainder", dividend, divisor]`,
`["PolynomialRemainder", dividend, divisor, var]`.

```json example
["PolynomialRemainder", ["Add", ["Power", "x", 3], ["Multiply", 2, "x"], 1], ["Add", "x", 1], "x"]
// ➔ -2
```

</MathJson>

### polynomialRoots

`(polynomial: value, variable: symbol?) -> set<value>`

- `polynomial` — The polynomial. Sample: `x^2 - 5x + 6`.
- `variable` — The variable of the polynomial; without it, the variable is the only unknown, or `x` among several. Sample: `x`.

Return the set of the roots of a polynomial expression. A repeated root appears once, a root with no exact form found is a numeric approximation, and a polynomial with no root stays unevaluated.

```epsil
polynomialRoots(x^2 - 5x + 6, x)
// ➔ Set(2, 3)
```

```epsil
polynomialRoots(x^2 + 1, x)
// ➔ Set(-i, i)
```

The result is a set. Roots are found exactly for polynomials of degree up to
4 with rational roots, and of degree 2 with irrational or complex roots. An
expression that is not a polynomial stays unevaluated.

```epsil
[polynomialRoots(x^2 - 5x + 6), polynomialRoots(x^2 - 2)]
// ➔ [Set(2, 3),Set(-sqrt(2), sqrt(2))]
polynomialRoots(x^2 + 1)
// ➔ Set(-i, i)
polynomialRoots(sin(x))
// ➔ PolynomialRoots(sin(x))
```

<MathJson name="PolynomialRoots">

`["PolynomialRoots", poly]`, `["PolynomialRoots", poly, var]`.

```json example
["PolynomialRoots", ["Add", ["Power", "x", 2], ["Multiply", -5, "x"], 6], "x"]
// ➔ ["Set", 2, 3]
```

</MathJson>

### resultant

MathJSON `Resultant` · `(a: value, b: value, variable: symbol?) -> value`

- `a` — The first polynomial. Sample: `x^2 - 1`.
- `b` — The second polynomial. Sample: `x - 2`.
- `variable` — The variable of the polynomials; without it, the variable is the only unknown, or `x` among several. Sample: `x`.

Return the resultant of two polynomials with respect to a variable. It is zero iff the polynomials share a common factor.

```epsil
resultant(x^2 - 1, x - 1, x)
// ➔ 0
```

```epsil
resultant(x^2 + y, x - y, x)
// ➔ y^2 + y
```

### together

`(value) -> value`

- argument 1 — The sum of fractions to combine. Sample: `1 / x + 1 / y`.

Combine rational expressions into a single fraction over a common denominator.

```epsil
together(1 / x + 1 / (x + 1))
// ➔ (2x + 1) / (x * (x + 1))
```

The like terms of the result are collected, also when there is nothing to
combine:

```epsil
[together(1/x + 1/y), together(a + a)]
// ➔ [(x + y) / (x * y),2a]
```

<MathJson name="Together">

`["Together", expr]`.

```json example
["Together", ["Add", ["Divide", 1, "x"], ["Divide", 1, "y"]]]
// ➔ ["Divide", ["Add", "x", "y"], ["Multiply", "x", "y"]]
```

</MathJson>
