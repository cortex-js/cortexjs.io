---
title: MathJSON Standard Library
description: Find the MathJSON names and definitions of standard symbols and functions, or extend the library with your own.
slug: /compute-engine/standard-library/
hide_table_of_contents: true
---


<Intro>
The **MathJSON standard library** defines the symbols and functions in
a mathematical expression. For example, `Pi` names a constant and `Add`
takes a sum of any number of terms.
</Intro>

Different inputs can refer to the same definition. The LaTeX parser reads
`x+1` as a sum. You can also build the sum directly with `Add`.

```live
const sum = ce.expr(["Add", "x", 1]);
console.log(sum.isSame(ce.parse("x+1"))); // true
console.log(sum.subs({ x: 2 }).evaluate().toString()); // 3
```

## Topics

Browse the [library reference](/library/) by topic. Each entry lists the
Epsil spelling. Expand its MathJSON section, when available, for the
MathJSON form and associated LaTeX commands.

<div className="symbols-table" style={{"--first-col-width":"21ch"}}>

| Topic | Example MathJSON names |
| :------------------------------------------------------------------ | :--------------------------------------------------------------------- |
| [Arithmetic](/reference/arithmetic/) | `Add` `Multiply` `Power` `Exp` `Log` `ExponentialE` `ImaginaryUnit` |
| [Calculus](/reference/calculus/) | `D` `Derivative` `Integrate` |
| [Collections](/reference/collections/) | `List` `Reverse` `Filter` |
| [Colors](/reference/colors/) | `Color` `ColorMix` `ColorContrast` |
| [Combinatorics](/reference/combinatorics/) | `Binomial` `Fibonacci` |
| [Complex](/reference/arithmetic/#complex-numbers) | `Real` `Conjugate` `ComplexRoots` |
| [Control Structures](/reference/control-structures/) | `If` `Loop` |
| [Core](/reference/core/) | `Declare` `Assign` `Error` |
| [Functions](/reference/core/#functions) | `Function` `Apply` |
| [Linear Algebra](/reference/linear-algebra/) | `Matrix` `Determinant` `Transpose` |
| [Logic](/reference/logic/) | `And` `Or` `Not` `True` `False` `ForAll` |
| [Number Theory](/reference/number-theory/) | `NextPrime` `PrimeFactors` |
| [Polynomials](/reference/polynomials/) | `PolynomialDegree` `CoefficientList` |
| [Sets](/compute-engine/reference/sets/) | `Union` `Intersection` `EmptySet` `RealNumbers` `Integers` |
| [Special Functions](/reference/special-functions/) | `BarnesG` `ChebyshevT` `EllipticE` |
| [Statistics](/reference/statistics/) | `StandardDeviation` `Mean` `Median` |
| [Strings and Text](/reference/core/#working-with-strings) | `Characters` `StringJoin` `StringReplace` `ToUpperCase` |
| [Trigonometry](/reference/trigonometry/) | `Pi` `Cos` `Sin` `Tan` |
| [Units](/reference/units/) | `Quantity` `UnitConvert` |

</div>




## Extending the MathJSON Standard Library

The MathJSON Standard Library can be extended by defining new functions:

```js
// Declare that the symbol "f" is a function, 
// but without giving it a definition
ce.declare("f", "function");

// Define a new function `double` that returns twice its input
ce.assign("double(x)", ["Multiply", "x", 2]);

// LaTeX can be used for the definition as well...
ce.assign("half(x)", ce.parse("\\frac{x}{2}"));
```

A set of definitions can also be packaged as a **library** and given to the
engine with the `libraries` constructor option or with `ce.loadLibrary()`;
see [Loading a Library](/compute-engine/guides/augmenting/#loading-a-library).



<ReadMore path="/compute-engine/guides/augmenting/" >
Read more about <strong>Augmenting the Standard Library</strong><Icon name="chevron-right-bold" />
</ReadMore>


You can also customize the LaTeX syntax, that is how to parse and serialize 
LaTeX to MathJSON.

<ReadMore path="/compute-engine/guides/latex-syntax/" >
Read more about <strong>Parsing and Serializing LaTeX</strong><Icon name="chevron-right-bold" />
</ReadMore>
