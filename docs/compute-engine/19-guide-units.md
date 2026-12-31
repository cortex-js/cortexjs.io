---
title: Units and Quantities
description: Create quantities with physical units, parse measurements from LaTeX and convert between compatible units.
slug: /compute-engine/guides/units/
date: Last Modified
---

<Intro>
The Compute Engine supports physical units and quantities. You can parse LaTeX
expressions with units, perform arithmetic on quantities, convert between units,
and check dimensional compatibility.
</Intro>

## Quick Start

```live
// import { parse, evaluate } from '@cortex-js/compute-engine';

// Parse LaTeX with units
console.log(parse('12\\,\\mathrm{cm}'));

// Arithmetic: add compatible quantities (largest-scale-unit wins)
console.log(evaluate('12\\,\\mathrm{cm} + 1\\,\\mathrm{m}'));

// Convert units
console.log(evaluate(['UnitConvert', ['Quantity', 1500, 'm'], 'km']));
```

## Creating Quantities

A quantity pairs a numeric value with a unit. Use the `Quantity` function in
MathJSON:

```json example
["Quantity", 3.5, "m"]
["Quantity", 100, "km"]
["Quantity", 9.8, ["Divide", "m", ["Power", "s", 2]]]
```

### Simple Units

Simple units use standard SI abbreviations as strings:

```json example
"m", "kg", "s", "A", "K", "mol", "cd"
```

Prefixed units are also single strings:

```json example
"km", "mg", "ns", "GHz", "kN"
```

### Compound Units

Compound units are built with `Multiply`, `Divide`, and `Power`:

```json example
["Divide", "m", "s"]                         // velocity (m/s)
["Divide", "m", ["Power", "s", 2]]           // acceleration (m/s^2)
["Multiply", "kg", "m", ["Power", "s", -2]]  // force (N)
```

### DSL String Shorthand

For convenience, compound units can also be written as strings using a simple
DSL syntax. The string is automatically parsed into the structured form during
canonicalization:

```json example
["Quantity", 9.8, "m/s^2"]
// canonicalizes to:
["Quantity", 9.8, ["Divide", "m", ["Power", "s", 2]]]
```

The DSL supports:
- `/` for division: `m/s`
- `^` for exponents: `s^-2`
- `*` for multiplication: `kg*m`
- `(...)` for grouping: `kg/(m*s^2)`
- SI prefixes: `km/h`

:::info[Note]
`"ms"` is always parsed as the prefixed unit millisecond, not meter times
second. Use `"m*s"` for the product.
:::

The target unit of `UnitConvert` and the unit operands of `IsCompatibleUnit`
and `UnitDimension` accept a string too:

```json example
["UnitConvert", ["Quantity", 2, "h"], "'min'"]
// evaluates to:
["Quantity", 120, "min"]
```

In all four operators a unit name is literal, even if a variable has the
same name. Use `Evaluate` to read a unit from a variable. Here the value of
`u` supplies the target unit.

```json example
["Block",
  ["Declare", "u", "'string'"],
  ["Assign", "u", "'m'"],
  ["UnitConvert", ["Quantity", 2, "km"], ["Evaluate", "u"]]]
// evaluates to:
["Quantity", 2000, "m"]
```

The exponent of a unit is a number, and does not read a variable either. When
`n` is 2, `["Quantity", 3, ["Evaluate", ["Power", "m", "n"]]]` is `3 m^2`.

A function expression in a unit operand needs `Evaluate` too:

```json example
["UnitDimension", ["Evaluate", ["QuantityUnit", ["Quantity", 6, "J"]]]]
// evaluates to:
["List", 2, 1, -2, 0, 0, 0, 0, 0, 0]
```

Without `Evaluate`, the result is an `unknown-unit` error that contains the
request to write, `Evaluate(QuantityUnit(6 J))`. `IsCompatibleUnit` and
`UnitDimension` also give this error for a name that is not a unit.

In [Epsil](/literals/#quantities), put a space between a number and
its unit. Keep a compound unit together. For example,
`unitConvert(36 km/h, "m/s")` gives `10 m/s`. The expression `2 m` means
two metres, while `2m` multiplies by the variable `m`. For inches, write
`2 inches` or `quantity(2, "in")`. The word `in` still tests membership.

Epsil recognizes [unit names and abbreviations](/reference/units/#unit-names-and-abbreviations)
in literals and unit arguments. For example, `unitConvert(1 mile, feet)`
gives `5280 ft` and `unitConvert(1 rpm, "deg/s")` gives `6 deg/s`.
Use canonical symbols in MathJSON. The Epsil input `60 mph` represents
`["Quantity", 60, ["Divide", "mi", "h"]]` after evaluation.

In Epsil, a name in a unit operand is the unit also when it is the name of a
function, such as `min` (minute) or `lb` (pound):
`unitConvert(quantity(2, h), min)` gives `120 min`. In another place, a bare
`min` is the function `Min`. After a pipe, write such a unit as a string:
`2 h |> "min"` gives `120 min`, where `2 h |> min` gives `2 h`.


## Parsing LaTeX with Units

The engine recognizes units inside `\mathrm{...}` and `\text{...}` when they
appear next to a number:

```live
console.log(parse('5\\,\\mathrm{m}'));

console.log(parse('9.8\\,\\mathrm{m/s^{2}}'));

console.log(parse('3\\,\\text{kg}'));
```

A compound unit can also be written in these forms, which give the same
quantity:

- a spacing command (`\,`, `\:`, `\;`) between two units in one `\mathrm{...}`:
  `9.8\,\mathrm{m\,s^{-2}}`;
- a run of units: `9.8\,\mathrm{m}\,\mathrm{s}^{-2}`;
- a fraction of units: `15.9\,\frac{\mathrm{N}}{\mathrm{m}}`, or
  `15.9\,\frac{\mathrm N}{\mathrm m}`, where `\mathrm` applies to one letter.

```js example
ce.parse('9.8\\,\\mathrm{m}\\,\\mathrm{s}^{-2}').json;
// ➔ ["Quantity", 9.8, ["Divide", "m", ["Power", "s", 2]]]

ce.parse('15.9\\,\\frac{\\mathrm N}{\\mathrm m}').json;
// ➔ ["Quantity", 15.9, ["Divide", "N", "m"]]
```

A plain space in `\mathrm{...}` is not a product: TeX does not show it, so
`\mathrm{m s}` is `\mathrm{ms}`, the millisecond.

A `\text{...}` is a unit only after a number, or as an operand of a product, a
quotient, a power or a root, as in `2\text{ USD}/\text{lb}` or
`\text{V}/\sqrt{\text{Hz}}`. Everywhere else it is a string, even when it names
a unit. To write a unit by itself, use `\mathrm{...}`:

```js example
ce.parse('\\{\\text{A}, \\text{B}, \\text{C}\\}').json;
// ➔ ["Set", "'C'", "'B'", "'A'"]

ce.parse('m = \\text{A}').json;
// ➔ ["Equal", "m", "'A'"]

ce.parse('\\mathrm{m}').json;
// ➔ "m"
```

So `\operatorname{QuantityUnit}(5\,\text{m}) = \mathrm{m}` is true, while
`\operatorname{QuantityUnit}(5\,\text{m}) = \text{m}` compares the unit with
the string `"m"`.

### siunitx Commands

The `siunitx` LaTeX package commands are also supported:

```live
// Modern siunitx
console.log(parse('\\qty{12}{cm}'));
console.log(parse('\\unit{m/s}'));

// Legacy siunitx
console.log(parse('\\SI{5}{kg}'));
console.log(parse('\\si{MHz}'));
```

### English Unit Words

The LaTeX and Epsil parsers share the same single-word aliases. For
example, `2\mathrm{rpm}` gives `["Quantity", 2, ["Divide", "turn", "min"]]`.
The spellings `l` and `ml` give `L` and `mL`. In LaTeX text, `per` can
also separate the numerator and denominator of a unit.

Common measurement words spelled out in `\text{...}` — singular or plural, such
as inches, feet, miles, gallons, pounds, minutes, hours, meters, liters, degrees
— are normalized to their canonical unit symbols at the parse boundary,
including inside compound units:

```live
console.log(parse('18 \\text{ inches}'));
// → ["Quantity", 18, "in"]

console.log(parse('7.5 \\text{ gallons/ft}^3'));
// → ["Quantity", 7.5, ["Divide", "gal", ["Power", "ft", 3]]]
```

An exponent *outside* the text binds to the trailing unit factor, so
`7.5 \text{ gallons/ft}^3` is gallons per **cubic** foot, not `(gal/ft)³`.

Parsing is strictly gated: the whole text must resolve as a unit, so prose like
`9\text{ to }80` is left untouched. There is no `ton(s)` alias — a US short ton
is not the metric tonne `t`, and mapping it would be a silent ~10% error.

### Serialization

Quantities serialize back to LaTeX with a thin space and upright unit:

```live
console.info(parse('5\\,\\mathrm{m}').latex);
// → "5\,\mathrm{m}"

console.info(parse('9.8\\,\\mathrm{m/s^{2}}').latex);
// → "9.8\,\mathrm{m/s^{2}}"
```


## Arithmetic on Quantities

### Addition and Subtraction

Operands must have compatible dimensions. Except for
[temperatures](#temperature-conversion), the result uses the unit with
the largest scale factor.

```live
console.log(evaluate(['Add', ['Quantity', 12, 'cm'], ['Quantity', 1, 'm']]));
// → ["Quantity", 1.12, "m"]
```

A sum of quantities with incompatible dimensions (e.g., meters + seconds) is an
`incompatible-type` error that names the two units:

```live
console.log(evaluate(['Add', ['Quantity', 5, 'm'], ['Quantity', 3, 's']]));
// → ["Error", ["ErrorCode", "'incompatible-type'", "'m'", "'s'"]]
```

The sum stays unevaluated when one of its operands is not a quantity, because
that operand can hold a value that makes the sum valid: `x + 2 m + 3 s` and
`2 m + 3` stay as they are.

### Multiplication and Division

Units combine when multiplying or dividing quantities:

```live
console.log(evaluate(['Multiply', ['Quantity', 5, 'm'], ['Quantity', 3, 's']]));
// → ["Quantity", 15, ["Multiply", "m", "s"]]

console.log(evaluate(['Divide', ['Quantity', 100, 'm'], ['Quantity', 10, 's']]));
// → ["Quantity", 10, ["Divide", "m", "s"]]
```

Compound units **cancel** structurally rather than accumulating. A repeated unit
symbol cancels exactly, with no conversion factor introduced:

```live
console.log(evaluate(['Divide', ['Quantity', 18, 'in'], ['Quantity', 12, ['Divide', 'in', 'ft']]]));
// → ["Quantity", ["Rational", 3, 2], "ft"]

console.log(evaluate(['Divide', ['Quantity', 6, 'm'], ['Quantity', 2, 'm']]));
// → 3   (dimensionless)
```

Different units of the same dimension on opposite sides of a fraction bar are
converted and folded into the magnitude, while products of same-dimension units
are left as written:

```live
console.log(evaluate(['Divide',
  ['Multiply', ['Quantity', 10, 'm'], ['Quantity', 1, 's']],
  ['Quantity', 5, 'in']
]));
// → ["Quantity", 78.7401574803149606299, "s"]

console.log(evaluate(['Multiply', ['Quantity', 2, 'in'], ['Quantity', 3, 'ft']]));
// → ["Quantity", 6, ["Multiply", "ft", "in"]]
```

Simplification to a named derived SI unit still applies afterwards
(`2 N · 3 m` → `["Quantity", 6, "J"]`). Cancellation works with
uncertainty-carrying (measurement) magnitudes as well.

Scalar multiplication works naturally:

```live
console.log(evaluate(['Multiply', 2, ['Quantity', 5, 'kg']]));
// → ["Quantity", 10, "kg"]
```

### Exponentiation

The unit is raised to the power:

```live
console.log(evaluate(['Power', ['Quantity', 3, 'm'], 2]));
// → ["Quantity", 9, ["Power", "m", 2]]
```

## Unit Conversion

With one argument, `UnitConvert` chooses a preferred metric unit based on
the source unit. Miles always convert to kilometres, even for a symbolic
distance. In a speed such as miles per hour, the hour stays the same.

```live
console.log(evaluate(['UnitConvert', ['Quantity', 5, 'mi']]));
// → ["Quantity", 8.04672, "km"]

console.log(evaluate(['UnitConvert', ['Quantity', 60, ['Divide', 'mi', 'h']]]));
// → ["Quantity", 96.56064, ["Divide", "km", "h"]]
```

Units such as metres and kilometres keep their original scale. Currency,
unknown units, compound units containing Fahrenheit or knots, and ratios
such as `ft/yd` whose converted factors cancel require a target. See the
[default conversion table](/reference/units/#choosing-a-conversion-target).

Give a compatible second argument to choose the target yourself.

```live
console.log(evaluate(['UnitConvert', ['Quantity', 1500, 'm'], 'km']));
// → ["Quantity", 1.5, "km"]

console.log(evaluate(['UnitConvert', ['Quantity', 180, 'deg'], 'rad']));
// → ["Quantity", "Pi", "rad"]
```

An exact magnitude stays exact when one unit is a whole multiple of the other,
such as an hour and a minute, and between radians and another angle unit, where
the result can hold π. Use `N()` to get a decimal number.

```live
console.log(evaluate(['UnitConvert', ['Quantity', 185, 'min'], 'h']));
// → ["Quantity", ["Rational", 37, 12], "h"]
```

Another conversion gives a decimal number with the digits of the working
precision (21 by default), so a quantity is equal to its converted value.

```live
console.log(evaluate(['UnitConvert', ['Quantity', 1.1, 'm'], 'ft']));
// → ["Quantity", 3.60892388451443569554, "ft"]
```

Compound unit conversion is also supported:

```live
console.log(evaluate(['UnitConvert',
  ['Quantity', 36, ['Divide', 'km', 'h']],
  ['Divide', 'm', 's']
]));
// → ["Quantity", 10, ["Divide", "m", "s"]]
```

### Temperature Conversion

Temperature units (`degC`, `degF`, `K`) use affine conversions that correctly
handle the offset between scales:

```live
console.log(evaluate(['UnitConvert', ['Quantity', 100, 'degC'], 'degF']));
// → ["Quantity", 212, "degF"]

console.log(evaluate(['UnitConvert', ['Quantity', 32, 'degF'], 'degC']));
// → ["Quantity", 0, "degC"]

console.log(evaluate(['UnitConvert', ['Quantity', 0, 'K'], 'degC']));
// → ["Quantity", -273.15, "degC"]
```

A temperature difference uses `deltaK` or `deltaF`. A rise of one degree
Celsius is one kelvin, so `deltaC` and `deltaT` both resolve to `deltaK`.
A difference has no offset. Subtracting readings gives a difference on
the first scale. Adding a difference keeps the reading's scale.

```live
console.log(evaluate(['Subtract', ['Quantity', 68, 'degF'], ['Quantity', 10, 'degC']]));
// → ["Quantity", 18, "deltaF"]

console.log(evaluate(['Add', ['Quantity', 20, 'degC'], ['Quantity', 18, 'deltaF']]));
// → ["Quantity", 30, "degC"]
```

The sum of two readings involving `degC` or `degF` is still expressed in
kelvin. The unit `K` can represent a reading or a difference in conversions.
Use `deltaK` to preserve the distinction. Direct conversion between a
difference and a reading in `degC` or `degF` gives an error.

A reading in `degC` or `degF` that is multiplied, divided, negated or raised
to a power is read in kelvin, also when the other operand is a plain number.
A formula with a temperature gives the same value for a reading on any scale.
To attach a unit to a number `x`, write `["Quantity", "x", "degC"]`: the
product of `x` and `1 degC` is `x` times 274.15 K.

```live
console.log(evaluate(['Multiply', ['Quantity', 2, ['Divide', 'J', 'K']], ['Quantity', 100, 'degC']]));
// → ["Quantity", ["Rational", 7463, 10], "J"]

console.log(evaluate(['Power', ['Quantity', 100, 'degC'], 2]));
// → ["Quantity", ["Rational", 55696369, 400], ["Power", "K", 2]]

console.log(evaluate(['Multiply', 2, ['Quantity', 100, 'degC']]));
// → ["Quantity", ["Rational", 7463, 10], "K"]
```

In a compound unit, `degC` and `degF` mean the size of a degree. A product
that leaves a degree alone gives a difference:

```live
console.log(evaluate(['Multiply', ['Quantity', 3, ['Divide', 'degC', 'm']], ['Quantity', 2, 'm']]));
// → ["Quantity", 6, "deltaK"]
```

A compound unit with the dimension of a temperature is a difference when it
holds `deltaK` or `deltaF`, and a reading in kelvin otherwise. A temperature
change computed with a heat capacity in `J/(kg*deltaK)` is a difference, and
`UnitSimplify` gives it in `deltaK`.

```live
const dT = ['Quantity', 84000, ['Divide', ['Multiply', 'deltaK', 'ms'], 's']];
console.log(evaluate(['Subtract', ['Quantity', 150, 'degC'], dT]));
// → ["Quantity", 66, "degC"]
```

### Information and Data Rates

One byte (`B`) equals eight bits (`bit`). Both units take decimal prefixes
such as `k`, `M` and `G`, and binary prefixes such as `Ki`, `Mi` and `Gi`.
A megabyte is 1000² bytes and a mebibyte is 1024² bytes.

```live
console.log(evaluate(['UnitConvert', ['Quantity', 1, 'MiB'], 'B']));
// → ["Quantity", 1048576, "B"]

console.log(evaluate(['UnitConvert', ['Quantity', 1, 'MiB'], 'MB']));
// → ["Quantity", 1.048576, "MB"]
```

Information has its own dimension, so `Mbit/s` converts to `MB/s` and
cannot convert to `Hz`.

### Logarithmic Units

The decibel (`dB`) and the neper (`Np`) are units of a level, the logarithm
of a ratio. They convert into each other with 1 dB = ln(10)/20 Np ≈ 0.1151 Np
(ISO 80000-3). This factor is the same for a field level and for a power
level.

```live
console.log(evaluate(['UnitConvert', ['Quantity', 10, 'dB'], 'Np']));
// → ["Quantity", 1.151292546497023, "Np"]
```

A level is not a ratio: a quantity in `dB` or `Np` does not convert to
`percent`, `ppm`, `rad` or a plain number, and `IsCompatibleUnit` of `dB` and
`percent` is `False`.

Converting incompatible units returns an `incompatible-type` error, which
names the target unit and the unit of the quantity:

```live
console.log(evaluate(['UnitConvert', ['Quantity', 5, 'm'], 's']));
// → ["Error", ["ErrorCode", "'incompatible-type'", "'s'", "'m'"]]
```

## Unit Simplification

`UnitSimplify` reduces a compound unit to a named derived unit when one exists:

```live
console.log(evaluate(['UnitSimplify',
  ['Quantity', 100, ['Multiply', 'kg', 'm', ['Power', 's', -2]]]
]));
// → ["Quantity", 100, "N"]
```

If no simpler named form exists, the quantity is returned unchanged.


## Dimensional Analysis

### Checking Compatibility

Use `IsCompatibleUnit` to test whether two units have the same dimension.
Both simple and compound unit expressions are supported:

```live
console.log(evaluate(['IsCompatibleUnit', 'm', 'km']));
// → True

console.log(evaluate(['IsCompatibleUnit', 'm', 's']));
// → False

console.log(evaluate(['IsCompatibleUnit',
  ['Divide', 'm', 's'],
  ['Divide', 'km', 'h']
]));
// → True
```

### Dimension Vectors

`UnitDimension` returns nine exponents. The first seven give the SI base
dimensions in order of length, mass, time, electric current, temperature,
amount of substance and luminous intensity. The eighth represents currency
and the ninth represents information.

For example, acceleration is length divided by time squared, so its length
exponent is 1 and its time exponent is −2. A US dollar has only the currency
exponent set to 1.

```live
console.log(evaluate(['UnitDimension', 'm']));
// → [1, 0, 0, 0, 0, 0, 0, 0, 0]

console.log(evaluate(['UnitDimension', ['Divide', 'm', ['Power', 's', 2]]]));
// → [1, 0, -2, 0, 0, 0, 0, 0, 0]

console.log(evaluate(['UnitDimension', 'USD']));
// → [0, 0, 0, 0, 0, 0, 0, 1, 0]
```

## Angular Units and Trigonometry

Trigonometric functions accept `Quantity` arguments with angular units. The
angle is automatically converted to radians before evaluation:

```live
console.log(evaluate(['Sin', ['Quantity', 90, 'deg']]));
// → 1

console.log(evaluate(['Cos', ['Quantity', 200, 'grad']]));
// → -1
```

Trigonometric functions accept `deg`, `rad`, `grad`, `turn`, `arcmin`, `arcsec`
and radians with SI prefixes. For example, `1 mrad` is `0.001 rad`.

### Degrees-Minutes-Seconds (DMS) Notation

Geographic coordinates and angular measurements are often written in
degrees-minutes-seconds notation. The engine parses DMS notation when
arc-minute (`'`) and arc-second (`"`) symbols appear after a degree symbol:

```live
console.log(parse("9°30'15\""));
// → Add(Quantity(9, deg), Quantity(30, arcmin), Quantity(15, arcsec))

console.log(parse("9°30'"));
// → Add(Quantity(9, deg), Quantity(30, arcmin))
```

The `'` and `"` symbols are only interpreted as arc-minutes and arc-seconds
when they immediately follow a degree value. In other contexts, they retain
their usual meaning (e.g., prime/derivative notation).

DMS expressions canonicalize to a single angle value, so arithmetic works
naturally:

```live
console.log(evaluate("45°30' + 44°30'"));
// → 90°
```


## Physics Constants

The `physics` library (loaded by default) provides physical constants as
`Quantity` expressions:

```live
console.log(evaluate('SpeedOfLight'));
// → ["Quantity", 299792458, ["Divide", "m", "s"]]

console.log(evaluate('PlanckConstant'));
// → ["Quantity", 6.62607015e-34, ["Multiply", "J", "s"]]

console.log(evaluate('StandardGravity'));
// → ["Quantity", 9.80665, ["Divide", "m", ["Power", "s", 2]]]
```

| Symbol              | Value            | Unit   |
| :------------------ | :--------------- | :----- |
| `SpeedOfLight`      | 299792458        | m/s    |
| `PlanckConstant`    | 6.62607015e-34   | J s    |
| `Mu0` (Vacuum permeability) | 1.25663706212e-6 | N/A^2  |
| `StandardGravity`   | 9.80665          | m/s^2  |
| `ElementaryCharge` | 1.602176634e-19  | C      |
| `BoltzmannConstant` | 1.380649e-23   | J/K    |
| `AvogadroConstant` | 6.02214076e23    | mol^-1 |
| `VacuumPermittivity` | 8.8541878128e-12 | F/m |
| `GravitationalConstant` | 6.67430e-11 | m^3/(kg s^2) |
| `StefanBoltzmannConstant` | 5.670374419e-8 | W/(m^2 K^4) |
| `GasConstant`       | 8.314462618      | J/(mol K) |


## Measurements and Uncertainty

A **measurement** is a value with an associated uncertainty (error bar),
written with `\pm`. It parses to a `Measurement` expression:

```live
console.log(ce.parse("5.1 \\pm 0.2").json);
// ➔ ["Measurement", 5.1, 0.2]
```

To read `\pm` as two values instead, as in the quadratic formula, parse with
the option `plusMinus: "branches"`. Then `p \pm q` is `["PlusMinus", p, q]`,
which evaluates to the list `[p - q, p + q]`:

```live
console.log(ce.parse("3 \\pm 2", { plusMinus: "branches" }).evaluate().toString());
// ➔ [1,5]
```

The uncertainty **propagates through arithmetic** using standard independent,
first-order (quadrature) error propagation:

```live
console.log(ce.parse("(5 \\pm 0.2)(3 \\pm 0.1)").N().toLatex());
// ➔ 15.00 ± 0.78

console.log(ce.parse("\\sqrt{4 \\pm 0.2}").N().toLatex());
// ➔ 2.000 ± 0.050
```

Elementary functions propagate the error too (trigonometric functions respect
the engine's [angular unit](#angular-units-and-trigonometry)):

```live
console.log(ce.parse("\\sin(1 \\pm 0.1)").N().toLatex());
// ➔ 0.841 ± 0.054
```

The inverse trigonometric and hyperbolic functions, `Gamma`, `LogGamma`,
`Erf`, `Erfc` and `Factorial` propagate the uncertainty the same way, with
the derivative of the function: $|f'(a)|\,\sigma$. So do `Mean`, `Median`,
`Variance` and `StandardDeviation` over a list that contains a measurement:

```live
console.log(ce.parse("\\operatorname{mean}([0.7468 \\pm 0.001, 0.5, 0.9])").N().toLatex());
// ➔ 0.71560 ± 0.00033
```

A comparison decides by the nominal value: `0.7468 \pm 0.001 < 1` is `True`.
The extremum operators (`Min`, `Max`, `Clamp`, `Sort`) also order a
measurement by its nominal value, and return the chosen operand as it is,
uncertainty included:

```live
console.log(ce.parse("\\min(0.1, 0.7468 \\pm 0.001)").N().toLatex());
// ➔ 0.1

console.log(ce.parse("\\max(0.1, 0.7468 \\pm 0.001)").N().toLatex());
// ➔ 0.7468 ± 0.0010
```

A step function (`Floor`, `Ceil`, `Round`, `Mod`, `Truncate`) returns the
bare value of the nominal, because its slope is zero almost everywhere:
`\lfloor 0.7468 \pm 0.001 \rfloor` is `0`. At a point where the derivative is
not finite, such as `\arcsin(1 \pm 0.01)`, the bare nominal is returned and
the error bar is dropped. An exact nominal stays exact under `evaluate()`:
`(\sqrt2 \pm 1/10) + 1` evaluates to `1 + \sqrt2 \pm 1/10`.

### Measured Quantities

A measurement can carry a unit. The parenthesized and bare forms are
equivalent — a unit written on either operand of `\pm` scopes over the whole
measurement:

```live
console.log(ce.parse("(5.1 \\pm 0.2)\\,\\mathrm{cm}").json);
// ➔ ["Quantity", ["Measurement", 5.1, 0.2], "cm"]

console.log(ce.parse("5.1 \\pm 0.2\\,\\mathrm{cm}").json);
// ➔ ["Quantity", ["Measurement", 5.1, 0.2], "cm"]
```

To give the value and the error *different* units, write both explicitly
(`5.1\,\mathrm{cm} \pm 2\,\mathrm{mm}`) — that form is kept as written and
the error is converted during propagation.

The uncertainty is carried through quantity arithmetic and unit conversion —
including the unit scaling, so converting `cm` to `m` scales the error as well:

```live
console.log(ce.parse("(5 \\pm 0.2)\\,\\mathrm{cm} + (3 \\pm 0.1)\\,\\mathrm{cm}").N().toLatex());
// ➔ (8.00 ± 0.22) cm

console.log(
  ce.box(["UnitConvert", ce.parse("(5.1 \\pm 0.2)\\,\\mathrm{cm}"), ce.parse("\\mathrm{m}")]).N().toLatex()
);
// ➔ (0.0510 ± 0.0020) m
```

:::info[Note]
Bare `5.1 \pm 0.2\,\mathrm{cm}` (without parentheses) does **not** attach the
unit to the whole measurement — `\pm` binds looser than unit juxtaposition, so
it parses as `Measurement(5.1, 0.2\,\mathrm{cm})`. Use parentheses:
`(5.1 \pm 0.2)\,\mathrm{cm}`.
:::

### Displaying Measurements

By convention the uncertainty is shown to **two significant figures** and the
value is rounded to the same decimal place, so the two are quoted at matching
precision:

```live
console.log(ce.parse("5.134 \\pm 0.021").toLatex());
// ➔ 5.134 ± 0.021

console.log(ce.parse("8 \\pm 0.2236").toLatex());
// ➔ 8.00 ± 0.22
```

Use the `digits` serialization option to change this — `{ significant: n }`
sets the number of significant figures on the uncertainty, `{ fractional: n }`
fixes the number of decimal places, and `"max"` shows the stored value in full.
`.toMathJson()` is always lossless.

```live
console.log(ce.parse("5.134 \\pm 0.021").toLatex({ digits: { significant: 1 } }));
// ➔ 5.13 ± 0.02
```

### Correctness and Limitations

Error propagation is **independent** — it assumes the measurements being
combined are uncorrelated. This is exact when each measured quantity appears
**once** in an expression:

- Combining **distinct** measurements — `A = L·W`, `F = m·a`, `\rho = m/V` — is
  correct.
- A single operation on one measurement — `x^2`, `\sqrt{x}` — is correct.

It **over- or under-estimates** when the *same* measured variable is reused
across an expression (`x·x` written out, `x - x`, `x/(x+1)`), because each
occurrence is treated as independent. For the cases that reduce to a single
occurrence, simplifying first recovers the correct result:

```live
ce.assign("x", ce.parse("5 \\pm 0.2"));
console.log(ce.parse("x + x").simplify().N().toLatex());  // 2x  ➔ 10.00 ± 0.40
```

This is not a general fix (it cannot help `x/(x+1)`, and it is deliberately not
applied automatically). Correlation-aware propagation is a planned future
enhancement.

## Supported Units

### SI Base Units

`m`, `kg`, `s`, `A`, `K`, `mol`, `cd`

### Named Derived SI Units

`Hz`, `N`, `Pa`, `J`, `W`, `C`, `V`, `F`, `ohm`, `S`, `Wb`, `T`, `H`, `lm`,
`lx`, `Bq`, `Gy`, `Sv`, `kat`

### SI Prefixes

All SI prefixes from quetta (10^30) to quecto (10^-30) are supported on base
and named derived units. For example: `km`, `mg`, `GHz`, `kN`, `nA`.

SI prefixes also apply to radians (`rad`), daltons (`Da`), watt-hours (`Wh`)
and ampere-hours (`Ah`). For example, `1 kDa` is `1000 Da`.
One watt-hour is 3600 joules and one ampere-hour is 3600 coulombs.
For example, `1 mAh` is `3.6 C`. To convert charge to energy at a constant
voltage, multiply the charge by the voltage.

### Non-SI Units

Time: `min`, `h`, `d`, `wk`, `yr` (Julian year) |
Length: `in`, `ft`, `yd`, `mi`, `nmi`, `au`, `ly`, `Å` |
Mass: `t`, `lb`, `oz`, `Da` | Force: `lbf`, `kgf` |
Volume: `L`, `galImp` (imperial), `gal`, `qt`, `pt`, `cup`, `flOzUS`, `tbsp`, `tsp` (US) |
Speed: `kn` | Power: `hp` |
Energy: `eV`, `cal`, `kcal`, `Wh`, `kWh` | Electric charge: `Ah`, `mAh` |
Pressure: `atm`, `bar`, `psi`, `mmHg` |
Area: `ha`, `acre` | Temperature: `degC`, `degF`, `deltaK`, `deltaF` |
Angle: `deg`, `rad`, `grad`, `turn`, `arcmin`, `arcsec` |
Other: `percent`, `ppm`, `dB`, `Np`

A US liquid gallon (`gal`) holds 128 US fluid ounces (`flOzUS`), or
3.785411784 L. An imperial gallon (`galImp`) holds 4.54609 L.
Use `oz` for an ounce of mass.

Pound-force (`lbf`) and kilogram-force (`kgf`) measure the weight of a pound
and a kilogram under standard gravity. One pound-force is exactly
4.4482216152605 N and one kilogram-force is exactly 9.80665 N. The mass
units `lb` and `kg` cannot be converted directly to newtons.


<ReadMore path="/compute-engine/reference/units/" >
See the **Units Reference** for the complete list of functions<Icon name="chevron-right-bold" />
</ReadMore>
