---
title: Units Reference
sidebar_label: Units
slug: /reference/units/
description: "The units library of Epsil: every definition with its Epsil spelling, MathJSON name, signature, and full description."
hide_title: true
date: Last Modified
# GENERATED FILE — do not edit. The entries come from the library
# definitions (src/compute-engine/library/) as `epsil doc` describes them;
# the introduction comes from units.intro.md when that file exists.
# Regenerate with `npm run doc` (scripts/build-library-reference.ts).
---
# Units

The **units** library holds quantities (a value with a physical unit) and
the functions that convert, compare and inspect units. This introduction
gives the concepts you need before you read the entries.

## Writing a unit

Separate a number from its unit with a space. The unit keeps its meaning
even if a variable has the same name. With no space, `2m` multiplies by
the variable `m`, as does `2 * m`.

```epsil
2 m + 30 cm
// ➔ 2.3 m
```

Keep the factors of a compound unit together. In `3 kg*m/s^2` all three
names are units. In `36 km / h` the divisor is a variable. Use one factor
after the slash, with an integer power if needed, or a group of units in
parentheses. Write `9.81 m/s^2` or `9.81 m/s²` for acceleration, and
`8.314 J/(mol*K)` for a molar heat capacity. In `2 m^2` the power applies to the unit.
To square the quantity, write `(2 m)^2`. To convert a quantity, pipe it
into the target unit.

```epsil
36 km/h |> m/s
// ➔ 10 m/s
```

A printed value has a dot between the factors of a unit. You can also write
this dot (U+22C5) after a number, in a unit string and in the unit operand of
a function, between two units with no space: `6 N⋅m` is `6 N*m`. After a pipe,
write the unit as a string.

```epsil
[3 N * 2 m, 6 N⋅m == 6 N*m, quantity(3/2, N⋅m/K), 6 J |> "N⋅m"]
// ➔ [6 N⋅m, true, quantity(3/2, N⋅m/K), 6 N⋅m]
```

A unit with integer powers and no numerator is printed with negative powers.
A power after a number is an integer, so a quantity whose unit has a root or a
fractional power is printed with `quantity()`. So is a quantity whose magnitude
is not a decimal number, such as a fraction, a root or a name. A measurement
keeps the form `(5.10 ± 0.20) cm`.

```epsil
[0.5 / (2 m * 1 s), sqrt(9 Hz), quantity(pi, m)]
// ➔ [0.25 m^-1⋅s^-1, quantity(3, sqrt(Hz)), quantity(pi, m)]
```

## Exact results

A conversion between two units of which one is a whole multiple of the
other, such as `h` and `min` or `ft` and `inch`, keeps an exact value exact.
The result can be a fraction. This also applies to a sum and to a ratio.
Use `N()` to get a decimal number.

```epsil
let t = 2 h + 5 min
[t, t |> "min", (165 min) / (1 h), N(t)]
// ➔ [quantity(25/12, h), 125 min, 11/4, 2.08333333333333333333 h]
```

When the factor has a finite decimal form, as from `cm` to `m`, or when
neither unit is a whole multiple of the other, as from `mi` to `km`, the
result is a decimal number: `2 m + 30 cm` is `2.3 m`. A temperature
difference always converts exactly.

A conversion between radians and another angle unit is also exact, and the
result can hold `pi`. A measured value, or a value with a decimal point,
gives a decimal number.

```epsil
[180 deg |> rad, quantity(pi / 4, rad) |> deg, 1 rad |> deg, 0.5 rad |> deg]
// ➔ [quantity(pi, rad), 45 deg, quantity(180 / pi, deg), 28.6478897565411604384 deg]
```

## Unit names and abbreviations

Use `inch` or `inches` after a number. The word `in` in `2 in [1, 2]`
still tests membership. You can also use an alias as a target unit.

```epsil
2 feet |> inches
// ➔ 24 in
```

```epsil
60 mph |> km/h
// ➔ 96.56064 km/h
```

```epsil
1 rpm |> deg/s
// ➔ 6 deg/s
```

| Input spelling | Canonical unit |
| --- | --- |
| `inch` or `inches`, `foot` or `feet`, `yard`, `mile` | `in`, `ft`, `yd`, `mi` |
| `meter`, `metre`, `centimeter`, `centimetre`, `kilometer`, `kilometre` | `m`, `cm`, `km` |
| `liter`, `litre`, `l`, `ml` | `L` for litres and `mL` for millilitres |
| `gallon`, `quart`, `pint`, `cups` | `gal`, `qt`, `pt`, `cup` (US volume) |
| `ounce`, `pound`, `gram`, `kilogram` | `oz`, `lb`, `g`, `kg` |
| `second`, `minute`, `hour`, `day`, `week` | `s`, `min`, `h`, `d`, `wk` |
| `degree`, `dollar`, `cents` | `deg`, `USD`, `cent` |
| `mph`, `rpm` | `mi/h`, `turn/min` |

The English names accept singular and plural forms. Spellings are
case-sensitive. Write `miles/hour` or `mph` for miles per hour. A power
on `mph` or `rpm` applies to the entire rate. The formatter preserves
your spelling and the result uses canonical symbols.

## Temperature differences

Use `degC`, `degF` or `K` for a temperature reading. Use `deltaK` or
`deltaF` for a change in temperature. The spellings `deltaC`, `deltaT`,
`Δ°C` and `ΔK` mean `deltaK`. The spelling `Δ°F` means `deltaF`.

Subtracting two readings gives a difference on the first reading's
scale. Adding or subtracting a difference keeps the reading's unit.
Only the size of a degree matters for a difference.

```epsil
68 degF - 10 degC
// ➔ 18 deltaF
```

```epsil
20 degC + 5 deltaF
// ➔ quantity(205/9, degC)
```

A quantity whose magnitude is a fraction is written with `quantity()`,
because `205/9 degC` is 205 divided by `9 degC`.

```epsil
10 deltaC |> deltaF
// ➔ 18 deltaF
```

Adding readings on offset scales still gives a sum in kelvin.
For conversion, `K` can describe a reading or a difference. Use
`deltaK` to keep a difference explicit. Converting it directly to
`degC` or `degF` gives an error.

A reading in `degC` or `degF` is read in kelvin when it is multiplied,
divided, negated or raised to a power, also by a plain number. Its absolute
value is in kelvin too. A formula with a temperature gives the same value for
a reading on any scale.

```epsil
2 J/K * 100 degC
// ➔ quantity(7463/10, J)
```

```epsil
N(1 - (20 degC) / (300 degC))
// ➔ 0.488528308470731920091
```

```epsil
[1/2 * 20 degC + 1/2 * 30 degC, 1/2 * 68 degF + 1/2 * 86 degF]
// ➔ [quantity(5963/20, K), quantity(5963/20, K)]
```

Convert the result to read it on another scale. To scale the number of
degrees, use `quantityMagnitude()`.

```epsil
let t = 100 degC
[2 * t |> degC, quantity(2 * quantityMagnitude(t), degC)]
// ➔ [473.15 degC, 200 degC]
```

The literal `-5 degC` is a reading below zero. A reading with a minus sign
in front of it is the negated temperature, in kelvin.

```epsil
let t = 5 degC
[(-5 degC) * 2 J/K, -t, -t * 2 J/K]
// ➔ [quantity(5363/10, J), quantity(-5563/20, K), quantity(-5563/10, J)]
```

No temperature is below 0 K, so in a sum a negative number of kelvins is a
subtracted temperature: with `u = -t`, `20 degC + u` is the difference
`20 degC - t`. A weighted sum with a negative weight is a difference too. To
extrapolate from two readings, write `t1 + w * (t2 - t1)`, which is a reading
for every `w`.

```epsil
let t1 = 20 degC
let t2 = 30 degC
t1 + 1.5 * (t2 - t1)
// ➔ 35 degC
```

Attach `degC` to a number with `quantity(x, degC)`. The product `x * 1 degC`
is `x * 274.15 K`, and the quotient `t / 1 degC` is a ratio of two
temperatures in kelvin.

In a compound unit, `degC` and `degF` mean the size of a degree:
`4200 J/(kg*degC)` is `4200 J/(kg*K)`. A product that leaves a degree
alone gives a difference.

```epsil
3 degC/m * 2 m
// ➔ 6 deltaK
```

## Information and data rates

One byte (`B`) is eight bits (`bit`). You can also write `byte`,
`bytes` and `bits`. Case matters. `Mb` means `Mbit`, while `MB`
means a million bytes. Decimal multiples start at `k` (1000) and
binary multiples start at `Ki` (1024). Use `MiB` for 1024² bytes.

```epsil
1 MiB |> MB
// ➔ 1.048576 MB
```

```epsil
100 Mbit/s |> MB/s
// ➔ 12.5 MB/s
```

```epsil
1 GiB / (128 MiB/s)
// ➔ 8 s
```

Information is the ninth exponent of every dimension vector, after
currency. A data rate therefore has a different dimension from frequency.

```epsil
unitDimension("MiB/s")
// ➔ [0,0,-1,0,0,0,0,0,1]
```

## Radians and daltons

Radians (`rad`) and daltons (`Da`) accept SI prefixes. Case matters.
For example, `mrad` means milliradians and `Mrad` means megaradians.

```epsil
1000 mrad |> rad
// ➔ 1 rad
```

Trigonometric functions scale prefixed angles to radians. Here the angle
is exactly π/2 radians.

```epsil
sin(quantity(500 * pi, mrad))
// ➔ 1
```

Use `kDa` for kilodaltons, a unit of mass.

```epsil
1 kDa |> Da
// ➔ 1000 Da
```

## US and imperial volume

Use `flOzUS` for a US fluid ounce. The symbol `oz` measures mass.
The names `gal` and `gallon` mean the US liquid gallon. Use `galImp`
for the imperial gallon.

```epsil
128 flOzUS |> gal
// ➔ 1 gal
```

```epsil
1 galImp |> L
// ➔ 4.54609 L
```

## Force and mass

Use `lbf` (pound-force) and `kgf` (kilogram-force) for the weight of one
pound or one kilogram under standard gravity. Use `lb` and `kg` for mass.

Quote `"N"` for newtons. A bare `N` after a pipe calls the function
that gives a numerical approximation.

```epsil
1 lbf |> "N"
// ➔ 4.4482216152605 N
```

```epsil
1 kgf |> "N"
// ➔ 9.80665 N
```

For pounds-force per square inch, use `inch` in a literal because `in`
tests membership.

```epsil
1 lbf/inch^2 |> psi
// ➔ 1 psi
```

## Energy and electric charge

A watt-hour (`Wh`) measures energy. An ampere-hour (`Ah`) measures electric
charge. Both take SI prefixes, and case matters. A milliwatt-hour is
`mWh`, while a megawatt-hour is `MWh`.

```epsil
1 MWh |> kWh
// ➔ 1000 kWh
```

```epsil
2500 mAh |> Ah
// ➔ 2.5 Ah
```

To compute energy from charge at a constant voltage, multiply by the
voltage before converting to watt-hours.

```epsil
2500 mAh * 4 V |> Wh
// ➔ 10 Wh
```

## Choosing a conversion target

Omit the second argument of `unitConvert` to use the preferred metric
unit. The source unit determines the target, so a distance in miles
always converts to kilometres, even for a symbolic distance.

```epsil
unitConvert(5 mi)
// ➔ 8.04672 km
```

```epsil
unitConvert(60 mph)
// ➔ 96.56064 km/h
```

Give a target to override the default.

```epsil
unitConvert(5 mi, m)
// ➔ 8046.72 m
```

| Source unit | Default target |
| --- | --- |
| `in` (inch) | `cm` |
| `ft`, `yd` | `m` |
| `mi`, `nmi` | `km` |
| `kn`, `mi/h` (mph) | `km/h` |
| `acre` | `ha` |
| `oz` | `g` |
| `lb` | `kg` |
| `gal`, `galImp`, `qt` | `L` |
| `pt`, `cup`, `flOzUS`, `tbsp`, `tsp` | `mL` |
| `lbf`, `kgf` | `N` |
| `psi`, `atm`, `mmHg` | `kPa` |
| `hp` | `kW` |
| `cal`, `kcal` | `J`, `kJ` respectively |
| `degF` | `degC` |
| `deltaF` | `deltaK` |

In a product, quotient or power, each factor keeps its exponent.
For example, `ft/s` becomes `m/s` and `ft^2` becomes `m^2`.
Other registered units keep their spelling, including `km` and `h`.
Supply a target for currency, compound units containing `degF` or `kn`,
and ratios whose target factors would cancel completely, such as `ft/yd`.
An unknown unit has no default.

## Unit arguments

Use `quantity` for a computed magnitude. In `quantity`, `unitConvert`,
`isCompatibleUnit` and `unitDimension`, a unit name or alias keeps its
meaning even if a variable has the same name. With `let t = "m"`,
`quantity(2, t)` means two tonnes. Write `quantity(2, Evaluate(t))`
for two metres. A function can read a unit from its caller the same way.

```epsil
function inUnit(q, target: string) { unitConvert(q, Evaluate(target)) }
inUnit(2 km, "m")
// ➔ 2000 m
```

The exponent of a unit is a number, and does not read a variable either: with
`let n = 2`, write `quantity(3, Evaluate(m^n))` for `3 m^2`.

A call in a unit operand does not run either. Write `Evaluate` around it
to compute the unit, for example to ask if a quantity is an energy:

```epsil
let work = 3 kN * 2 m
isCompatibleUnit(Evaluate(quantityUnit(work)), "J")
// ➔ true
```

Without `Evaluate`, a call gives an `unknown-unit` error, and the message
says what to write. In `isCompatibleUnit` and `unitDimension`, a name that
is not a unit gives this error too: `unitDimension(work)`.

A unit is a name such as `m`, `km` or `h`, or a product, quotient or power
of names. Each unit operand of `quantity`, `unitConvert`, `isCompatibleUnit`
and `unitDimension` also accepts a string, which is read as a unit:
`"km/h"`, `"m/s^2"`, `"kg*m"`.

In a unit operand, a name is the unit also when it is the name of a
function, such as `min` (minute) or `lb` (pound). In another place, a bare
`min` is the function `min`.

```epsil
unitConvert(quantity(2, h), min)
// ➔ 120 min
```

After a pipe, a name of a function is the function: `2 h |> min` gives
`2 h`. Write the unit as a string there.

```epsil
2 h |> "min"
// ➔ 120 min
```

## Supported units

Write a number and its unit with a space between them, as in `3 m` or
`9.8 m/s^2`. A unit can be a single symbol, a product, a quotient or a
power. For a computed magnitude, use `quantity` with the unit as a name
or string, as in `quantity(distance / time, "m/s")`.

The unit arguments of `unitConvert`, `isCompatibleUnit` and
`unitDimension` are names or strings too. In a unit argument, a name is the
unit, also when it is the name of a library function, such as `min`, `lb` or
`arcsec`. The unit `in` cannot be written as a name, because `in` is a
reserved word. Write it as a string, `"in"`:

```epsil
unitConvert(2 h, min)
// ➔ 120 min
[isCompatibleUnit(min, s), unitConvert(1 lb, oz)]
// ➔ [true,16 oz]
quantity(1, lb)
// ➔ 1 lb
```

Every `unitDimension` vector has nine exponents. The first seven follow
the SI base units below. Currency comes eighth and information ninth.

### SI base units

<div className="symbols-table first-column-header" style={{"--first-col-width":"8ch"}}>

| Symbol | Quantity            | Name     |
| :----- | :------------------ | :------- |
| `m`    | Length              | meter    |
| `kg`   | Mass                | kilogram |
| `s`    | Time                | second   |
| `A`    | Electric current    | ampere   |
| `K`    | Temperature         | kelvin   |
| `mol`  | Amount of substance | mole     |
| `cd`   | Luminous intensity  | candela  |

</div>

### Named derived SI units

<div className="symbols-table first-column-header" style={{"--first-col-width":"8ch"}}>

| Symbol | Quantity               | Name      | In base units          |
| :----- | :--------------------- | :-------- | :--------------------- |
| `Hz`   | Frequency              | hertz     | s^-1                   |
| `N`    | Force                  | newton    | kg m s^-2              |
| `Pa`   | Pressure               | pascal    | kg m^-1 s^-2           |
| `J`    | Energy                 | joule     | kg m^2 s^-2            |
| `W`    | Power                  | watt      | kg m^2 s^-3            |
| `C`    | Electric charge        | coulomb   | A s                    |
| `V`    | Voltage                | volt      | kg m^2 s^-3 A^-1       |
| `F`    | Capacitance            | farad     | kg^-1 m^-2 s^4 A^2     |
| `ohm`  | Resistance             | ohm       | kg m^2 s^-3 A^-2       |
| `S`    | Conductance            | siemens   | kg^-1 m^-2 s^3 A^2     |
| `Wb`   | Magnetic flux          | weber     | kg m^2 s^-2 A^-1       |
| `T`    | Magnetic flux density  | tesla     | kg s^-2 A^-1           |
| `H`    | Inductance             | henry     | kg m^2 s^-2 A^-2       |
| `lm`   | Luminous flux          | lumen     | cd                     |
| `lx`   | Illuminance            | lux       | cd m^-2                |
| `Bq`   | Radioactivity          | becquerel | s^-1                   |
| `Gy`   | Absorbed dose          | gray      | m^2 s^-2               |
| `Sv`   | Equivalent dose        | sievert   | m^2 s^-2               |
| `kat`  | Catalytic activity     | katal     | mol s^-1               |

</div>

`Ω` is the same unit as `ohm`.

### SI prefixes

An SI prefix applies to the SI base units, to the named derived SI units,
and to `eV`, `L` and `bar`:

<div className='equal-width-columns'>

| Prefix | Symbol | Factor  |
| :----- | :----- | :------ |
| quetta | Q      | 10^30   |
| ronna  | R      | 10^27   |
| yotta  | Y      | 10^24   |
| zetta  | Z      | 10^21   |
| exa    | E      | 10^18   |
| peta   | P      | 10^15   |
| tera   | T      | 10^12   |
| giga   | G      | 10^9    |
| mega   | M      | 10^6    |
| kilo   | k      | 10^3    |
| hecto  | h      | 10^2    |
| deca   | da     | 10^1    |

| Prefix | Symbol | Factor  |
| :----- | :----- | :------ |
| deci   | d      | 10^-1   |
| centi  | c      | 10^-2   |
| milli  | m      | 10^-3   |
| micro  | µ, μ   | 10^-6   |
| nano   | n      | 10^-9   |
| pico   | p      | 10^-12  |
| femto  | f      | 10^-15  |
| atto   | a      | 10^-18  |
| zepto  | z      | 10^-21  |
| yocto  | y      | 10^-24  |
| ronto  | r      | 10^-27  |
| quecto | q      | 10^-30  |

</div>

The prefix of mass is put on `g`, not on `kg`: `mg`, `µg`. The micro
prefix is the micro sign `µ` or the Greek letter `μ`; `u` is not a prefix,
and `ug` is not a known unit, so it converts to nothing.

```epsil
2 µg |> mg
// ➔ 0.002 mg
1 keV |> eV
// ➔ 1000 eV
isError(unitConvert(quantity(2, ug), g))
// ➔ true
```

### Non-SI units

<div className="symbols-table first-column-header" style={{"--first-col-width":"8ch"}}>

| Symbol    | Quantity    | SI equivalent        |
| :-------- | :---------- | :------------------- |
| `min`     | Time        | 60 s                 |
| `h`       | Time        | 3600 s               |
| `d`       | Time        | 86400 s              |
| `wk`      | Time        | 604800 s             |
| `ha`      | Area        | 10^4 m^2             |
| `L`       | Volume      | 10^-3 m^3            |
| `t`       | Mass        | 10^3 kg              |
| `eV`      | Energy      | 1.602176634e-19 J    |
| `Da`      | Mass        | 1.6605390666e-27 kg  |
| `au`      | Length      | 1.495978707e11 m     |
| `Å`       | Length      | 10^-10 m             |
| `in`      | Length      | 0.0254 m             |
| `ft`      | Length      | 0.3048 m             |
| `yd`      | Length      | 0.9144 m             |
| `mi`      | Length      | 1609.344 m           |
| `lb`      | Mass        | 0.45359237 kg        |
| `oz`      | Mass        | 0.028349523125 kg    |
| `gal`     | Volume      | 3.785411784e-3 m^3   |
| `qt`      | Volume      | 9.46352946e-4 m^3    |
| `pt`      | Volume      | 4.73176473e-4 m^3    |
| `cup`     | Volume      | 2.365882365e-4 m^3   |
| `atm`     | Pressure    | 101325 Pa            |
| `bar`     | Pressure    | 10^5 Pa              |
| `cal`     | Energy      | 4.184 J              |
| `kWh`     | Energy      | 3.6e6 J              |
| `degC`    | Temperature | (x + 273.15) K       |
| `degF`    | Temperature | (x + 459.67) × 5/9 K |
| `deltaK`  | Temperature difference | 1 K |
| `deltaF`  | Temperature difference | 5/9 K |
| `bit`     | Information | Base unit of information |
| `B`       | Information | 8 bit |
| `USD`     | Currency    | (currency dimension) |
| `cent`    | Currency    | 0.01 USD             |

</div>

`gal`, `qt`, `pt` and `cup` are the US liquid measures. `USD` and `cent` are
the only units of the currency dimension.

In the temperature formulas, *x* is the reading in `degC` or `degF`.
Converting a reading to kelvin accounts for the zero of its scale.

```epsil
[100 degC |> K, 212 degF |> degC]
// ➔ [373.15 K,100 degC]
```

A difference uses only the size of a degree. The aliases `deltaC`,
`deltaT`, `Δ°C` and `ΔK` all resolve to `deltaK`. Use `deltaF` or `Δ°F`
for a difference in Fahrenheit degrees.

### Bits, bytes and transfer rates

Write `bit` or `bits` for bits and `B`, `byte` or `bytes` for bytes.
Case matters. `Mb` is short for `Mbit` (megabit), while `MB` means
megabyte. Decimal multiples start at `k` and increase by factors of
1000. Binary multiples start at `Ki` and increase by factors of 1024.

```epsil
[1 MB |> B, 1 MiB |> B]
// ➔ [1000000 B,1048576 B]
100 Mbit/s |> MB/s
// ➔ 12.5 MB/s
1 GiB / (128 MiB/s)
// ➔ 8 s
```

### Angular units

<div className="symbols-table first-column-header" style={{"--first-col-width":"10ch"}}>

| Symbol   | Name      | In radians         |
| :------- | :-------- | :----------------- |
| `rad`    | radian    | 1                  |
| `deg`    | degree    | pi/180             |
| `grad`   | gradian   | pi/200             |
| `turn`   | turn      | 2 pi               |
| `arcmin` | arcminute | pi/10800           |
| `arcsec` | arcsecond | pi/648000          |

</div>

Angular units are dimensionless. The trigonometric functions (`sin`,
`cos`, `tan`, …) convert a quantity with an angular unit to radians:

```epsil
[sin(30 deg), cos(100 grad), cos(1 turn)]
// ➔ [1/2,0,1]
```

### Dimensionless units

<div className="symbols-table first-column-header" style={{"--first-col-width":"10ch"}}>

| Symbol    | Scale factor |
| :-------- | :----------- |
| `percent` | 0.01         |
| `ppm`     | 10^-6        |
| `Np`      | 1            |
| `dB`      | ln(10)/20 Np |

</div>

```epsil
25 percent |> ppm
// ➔ 250000 ppm
```

The logarithmic units `dB` and `Np` convert to each other: 1 dB is
ln(10)/20 Np, about 0.1151 Np. A level does not convert to a linear unit
such as `percent`:

```epsil
[10 dB |> Np, 20 dB |> Np]
// ➔ [1.151292546497023 Np,2.302585092994046 Np]
unitConvert(10 dB, percent)
// ➔ error: Expected `percent`, got `dB`
```

## Physics constants

The [physics](/reference/physics/) library defines physical constants as
quantities, with the [2018 CODATA](https://physics.nist.gov/cuu/Constants/)
recommended values. They take part in quantity arithmetic like any other
quantity.

<div className="symbols-table first-column-header" style={{"--first-col-width":"26ch"}}>

| Symbol                    | Value                 | Unit                 | Description |
| :------------------------ | :-------------------- | :------------------- | :---------- |
| `speedOfLight`            | 299792458             | m/s                  | [Speed of light in vacuum](https://www.wikidata.org/wiki/Q2111) |
| `planckConstant`          | 6.62607015e-34        | J s                  | [Planck constant](https://www.wikidata.org/wiki/Q524) |
| `mu0`                     | 1.25663706212e-6      | N/A^2                | [Vacuum permeability](https://www.wikidata.org/wiki/Q1515261) |
| `standardGravity`         | 9.80665               | m/s^2                | [Standard acceleration due to gravity](https://www.wikidata.org/wiki/Q30006) |
| `elementaryCharge`        | 1.602176634e-19       | C                    | [Elementary charge](https://www.wikidata.org/wiki/Q2101) |
| `boltzmannConstant`       | 1.380649e-23          | J/K                  | [Boltzmann constant](https://www.wikidata.org/wiki/Q131536) |
| `avogadroConstant`        | 6.02214076e23         | mol^-1               | [Avogadro constant](https://www.wikidata.org/wiki/Q47574) |
| `vacuumPermittivity`      | 8.8541878128e-12      | F/m                  | [Vacuum permittivity](https://www.wikidata.org/wiki/Q176908) |
| `gravitationalConstant`   | 6.67430e-11           | m^3/(kg s^2)         | [Gravitational constant](https://www.wikidata.org/wiki/Q30022) |
| `stefanBoltzmannConstant` | 5.670374419e-8        | W/(m^2 K^4)          | [Stefan-Boltzmann constant](https://www.wikidata.org/wiki/Q196898) |
| `gasConstant`             | 8.314462618           | J/(mol K)            | [Molar gas constant](https://www.wikidata.org/wiki/Q39600) |

</div>

```epsil
2 kg * standardGravity |> unitSimplify
// ➔ 19.6133 N
speedOfLight |> km/s
// ➔ 299792.458 km/s
```

In LaTeX, `\mu_0` is `mu0` and `\varepsilon_0` is `vacuumPermittivity`:

```epsil
$\varepsilon_0$
// ➔ 8.8541878128e-12 F/m
```

## LaTeX parsing

A quantity written in LaTeX, in a `$…$` island of an Epsil program or in a
mathfield, is read as a `quantity`.

### Supported input forms

<div className="symbols-table">

| LaTeX | Epsil |
| :---- | :---- |
| `5\,\mathrm{m}` | `quantity(5, m)` |
| `3\,\text{kg}` | `quantity(3, kg)` |
| `9.8\,\mathrm{m/s^{2}}` | `quantity(9.8, m/s^2)` |
| `\qty{12}{cm}` | `quantity(12, cm)` |
| `\SI{5}{kg}` | `quantity(5, kg)` |
| `\unit{m/s}` | the unit `m/s` |
| `\si{MHz}` | the unit `MHz` |

</div>

```epsil
$12\,\mathrm{cm} + 1\,\mathrm{m}$
// ➔ 1.12 m
unitConvert($30\,\mathrm{km/h}$, $\mathrm{m/s}$)
// ➔ 8.33333333333333333333 m/s
```

An angle written with the degree, minute and second signs, `9°30'15"`, is
an angle in degrees, not a quantity. Its value is a number of radians:

```epsil
$9°30'15"$
// ➔ 2281/43200 * pi
```

### Unit parsing rules

In `\mathrm{…}` and `\text{…}`:

- `/` is a division;
- `^` and `^{…}` are exponents;
- `\cdot` is a multiplication;
- a run of letters is one unit symbol, which can have a prefix (`km`,
  `MHz`).

A space between two unit symbols is not a multiplication: `\mathrm{kg m}`
is the unknown unit `kgm`. Write `\mathrm{kg\cdot m}`.

```epsil
$5\,\mathrm{kg\cdot m}$
// ➔ 5 kg⋅m
```

## Definitions

Each definition is listed under its Epsil spelling (the MathJSON name when
it has none), with its signature in the engine's type syntax. The
[Standard Library](/library/) page is the one-page index of every
category.

### isCompatibleUnit

`(value, value) -> value`

- argument 1 — A unit, a unit name or a string such as `"km/h"`. Sample: `"km"`.
- argument 2 — A unit, a unit name or a string such as `"km/h"`. Sample: `"mi"`.

Check if two units have the same dimension and convert into each other (`dB` and `Np` do, `dB` and `percent` do not)

```epsil
isCompatibleUnit(km, mi)
// ➔ true
```

```epsil
isCompatibleUnit("km", "s")
// ➔ false
```

Two units are compatible if they can be converted to one another.
They must have the same [dimension vector](#unitdimension). A data rate
and a frequency differ in the information exponent. Even with equal
dimensions, a temperature difference cannot convert directly to a
Celsius or Fahrenheit reading, and a logarithmic level cannot convert
to a percentage.

```epsil
[isCompatibleUnit(m, km), isCompatibleUnit(m, s), isCompatibleUnit(J, eV)]
// ➔ [true,false,true]
isCompatibleUnit(m/s, km/h)
// ➔ true
isCompatibleUnit("Mbit/s", Hz)
// ➔ false
[isCompatibleUnit(deltaK, deltaF), isCompatibleUnit(deltaK, degF)]
// ➔ [true,false]
[isCompatibleUnit(K, degC), isCompatibleUnit(K, deltaK)]
// ➔ [true,true]
```

<MathJson name="IsCompatibleUnit">

`["IsCompatibleUnit", unit1, unit2]`. The units are not evaluated.

```json example
["IsCompatibleUnit", "J", "eV"]
// ➔ "True"
["IsCompatibleUnit", ["Divide", "m", "s"], ["Divide", "km", "h"]]
// ➔ "True"
```

</MathJson>

### quantity

`(magnitude: value, unit: value) -> quantity`

- `magnitude` — The numeric value, in the unit that follows. Sample: `3`.
- `unit` — The unit, a unit name or a string such as `"km/h"`; a compound unit whose factors cancel gives a plain number. Sample: `"m"`.

A value paired with a physical unit

```epsil
quantity(3, m) + quantity(50, cm)
// ➔ 3.5 m
```

```epsil
quantity(30, "km/h")
// ➔ 30 km/h
```

The unit is a unit symbol or a compound unit: a product, quotient or power
of unit symbols (see [Supported units](#supported-units)). A compound unit
written as a string is read as a unit expression.

```epsil
quantity(1, "kg/(m*s^2)")
// ➔ 1 kg/(m⋅s^2)
```

#### Arithmetic on quantities

Except for temperature readings, a sum or difference uses the unit with
the largest scale factor. A sum or a difference of quantities
of different dimensions is an `incompatible-type` error.

```epsil
12 cm + 1 m
// ➔ 1.12 m
1 km - 1 m
// ➔ 0.999 km
5 m + 3 s
// ➔ error: Expected `m`, got `s`
```

Subtracting two temperature readings gives `deltaF` when the first
reading is in `degF` and `deltaK` for Celsius or kelvin. Adding or
subtracting a difference keeps the reading's scale. Adding two readings
involving `degC` or `degF` gives their sum in kelvin.

```epsil
30 degC - 20 degC
// ➔ 10 deltaK
68 degF - 10 degC
// ➔ 18 deltaF
20 degC + 5 deltaF
// ➔ quantity(205/9, degC)
```

A product or a quotient combines the units. A unit symbol that appears in
both cancels exactly, with no conversion factor, and a quotient whose units
all cancel is a number:

```epsil
5 m * 3 s
// ➔ 15 m⋅s
18 inches / (12 inch/ft)
// ➔ quantity(3/2, ft)
6 m / (2 m)
// ➔ 3
```

Use parentheses to square the whole quantity. `(3 m)^2` is nine
square metres, while `3 m^2` is three square metres.

```epsil
[(3 m)^2, 2(3 m), sqrt(9 m^2)]
// ➔ [9 m^2,6 m,3 m]
```

Quantities with compatible units compare by their values in a common unit.

```epsil
[100 cm == 1 m, 10 m > 5 ft]
// ➔ [true,true]
```

<MathJson name="Quantity">

`["Quantity", magnitude, unit]`. The magnitude is any numeric expression.
The unit is a unit symbol (`"m"`) or a compound unit built with `Multiply`,
`Divide` and `Power`.

```json example
["Quantity", 3.5, "m"]
["Quantity", 9.8, ["Divide", "m", ["Power", "s", 2]]]
["Quantity", 100, "km"]
```

A unit written in the string notation is canonicalized to the structured
form:

```json example
["Quantity", 9.8, "m/s^2"]
// ➔ ["Quantity", 9.8, ["Divide", "m", ["Power", "s", 2]]]
["Quantity", 1, "kg/(m*s^2)"]
// ➔ ["Quantity", 1, ["Divide", "kg", ["Multiply", "m", ["Power", "s", 2]]]]
```

`Add`, `Subtract`, `Multiply`, `Divide` and `Power` apply to quantities:

```json example
["Add", ["Quantity", 12, "cm"], ["Quantity", 1, "m"]]
// ➔ ["Quantity", 1.12, "m"]
["Multiply", ["Quantity", 5, "m"], ["Quantity", 3, "s"]]
// ➔ ["Quantity", 15, ["Multiply", "m", "s"]]
["Divide", ["Quantity", 18, "in"], ["Quantity", 12, ["Divide", "in", "ft"]]]
// ➔ ["Quantity", ["Rational", 3, 2], "ft"]
["Power", ["Quantity", 3, "m"], 2]
// ➔ ["Quantity", 9, ["Power", "m", 2]]
```

In LaTeX, a number followed by a unit in `\mathrm{…}` or `\text{…}`, or
the `\qty` and `\SI` commands of `siunitx`: `9.8\,\mathrm{m/s^{2}}`. See
[LaTeX parsing](#latex-parsing).

</MathJson>

### quantityMagnitude

`(value) -> value`

- argument 1 — The quantity; a value that is not a quantity leaves the call unevaluated. Sample: `quantity(3, m)`.

Extract the numeric value from a quantity

```epsil
quantityMagnitude(quantity(3, m))
// ➔ 3
```

```epsil
[quantityMagnitude(3.5 m), quantityMagnitude(speedOfLight)]
// ➔ [3.5,299792458]
```

<MathJson name="QuantityMagnitude">

`["QuantityMagnitude", quantity]`.

```json example
["QuantityMagnitude", ["Quantity", 3.5, "m"]]
// ➔ 3.5
```

</MathJson>

### quantityUnit

`(value) -> value`

- argument 1 — The quantity; a value that is not a quantity leaves the call unevaluated. Sample: `quantity(3, m)`.

Extract the unit from a quantity

```epsil
quantityUnit(quantity(3, m))
// ➔ m
```

The unit is a unit symbol or a compound unit expression.

```epsil
quantityUnit(3.5 m)
// ➔ m
quantityUnit(9.8 m/s^2)
// ➔ m / s^2
```

<MathJson name="QuantityUnit">

`["QuantityUnit", quantity]`.

```json example
["QuantityUnit", ["Quantity", 3.5, "m"]]
// ➔ "m"
["QuantityUnit", ["Quantity", 9.8, ["Divide", "m", ["Power", "s", 2]]]]
// ➔ ["Divide", "m", ["Power", "s", 2]]
```

</MathJson>

### unitConvert

`(quantity: value, unit: value?) -> value`

- `quantity` — The quantity to convert. Sample: `quantity(5, km)`.
- `unit` — A compatible target unit such as `m` or `"km/h"`. Omit it to use the preferred metric unit for the source, for example `km` for `mi`. Sample: `"m"`.

Convert a quantity to a specified unit or its preferred metric unit

```epsil
unitConvert(quantity(5, mi))
// ➔ 8.04672 km
```

```epsil
unitConvert(quantity(5, km), m)
// ➔ 5000 m
```

```epsil
unitConvert(quantity(1, h), "min")
// ➔ 60 min
```

Omit the target to use the [preferred metric unit](#choosing-a-conversion-target).
The source unit determines the result unit, even when the magnitude is
symbolic. In a compound unit, each factor converts separately.

```epsil
unitConvert(quantity(x, mi))
// ➔ quantity(1.609344 * x, km)
unitConvert(60 mph)
// ➔ 96.56064 km/h
```

An explicit target is a unit symbol or a compound unit, written as a name or
as a string (see [Supported units](#supported-units)). A conversion to a unit of
another dimension is an `incompatible-type` error. A conversion between a temperature
difference and a reading in `degC` or `degF` also gives this error.
Kelvin (`K`) can represent either a reading or a difference. Use
`deltaK` to keep a difference explicit. It is the default target for
`deltaF`.

```epsil
unitConvert(1500 m, km)
// ➔ 1.5 km
unitConvert(36 km/h, m/s)
// ➔ 10 m/s
unitConvert(100 degC, degF)
// ➔ 212 degF
unitConvert(18 deltaF)
// ➔ 10 deltaK
unitConvert(1 deltaF, deltaK)
// ➔ quantity(5/9, deltaK)
isError(unitConvert(5 m, s))
// ➔ true
```

Conversions can preserve exact values. For example, converting half a turn
from degrees to radians gives `pi`. The CLI prints `quantity(magnitude, unit)`
when the magnitude is an expression, such as a fraction or a multiple of
`pi`. A complex magnitude keeps its imaginary part.

```epsil
unitConvert(quantity(pi, m), cm)
// ➔ quantity(100pi, cm)
unitConvert(180 deg, rad)
// ➔ quantity(pi, rad)
[unitConvert(quantity(12, "in"), ft), unitConvert(quantity(3 + 4i, m), cm)]
// ➔ [1 ft,quantity((300 + 400i), cm)]
```

<MathJson name="UnitConvert">

Use `["UnitConvert", quantity]` for the preferred metric unit or
`["UnitConvert", quantity, unit]` to specify a target. Only the quantity
is evaluated.

```json example
["UnitConvert", ["Quantity", 5, "mi"]]
// ➔ ["Quantity", 8.04672, "km"]
["UnitConvert", ["Quantity", 1500, "m"], "km"]
// ➔ ["Quantity", 1.5, "km"]
["UnitConvert", ["Quantity", 36, ["Divide", "km", "h"]], ["Divide", "m", "s"]]
// ➔ ["Quantity", {"num": "10.0"}, ["Divide", "m", "s"]]
["UnitConvert", ["Quantity", 5, "m"], "s"]
// ➔ ["Error", ["ErrorCode", "'incompatible-type'", "'s'", "'m'"]]
```

</MathJson>

### unitDimension

`(value) -> value`

- argument 1 — The unit, a unit name or a string such as `"km/h"`; the result lists its exponents of length, mass, time, current, temperature, amount, luminous intensity, currency and information. Sample: `"N"`.

Return the dimension vector of a unit

```epsil
unitDimension(N)
// ➔ [1,1,-2,0,0,0,0,0,0]
```

```epsil
unitDimension("km/h")
// ➔ [1,0,-1,0,0,0,0,0,0]
```

The nine exponents always appear in this order.

`[length, mass, time, current, temperature, amount, luminosity, currency, information]`

The first seven are the SI base dimensions. The unit is a unit symbol or a
compound unit, written as a name or as a string.

```epsil
[unitDimension(m), unitDimension(N), unitDimension(V)]
// ➔ [[1,0,0,0,0,0,0,0,0],[1,1,-2,0,0,0,0,0,0],[2,1,-3,-1,0,0,0,0,0]]
[unitDimension(m/s^2), unitDimension(rad), unitDimension(USD)]
// ➔ [[1,0,-2,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,1,0]]
unitDimension("MiB/s")
// ➔ [0,0,-1,0,0,0,0,0,1]
```

<MathJson name="UnitDimension">

`["UnitDimension", unit]`. The unit is not evaluated.

```json example
["UnitDimension", "V"]
// ➔ ["List", 2, 1, -3, -1, 0, 0, 0, 0, 0]
```

</MathJson>

### unitSimplify

`(value) -> value`

- argument 1 — The quantity; it is returned unchanged when no named unit has its dimension, or when it is not a quantity. Sample: `quantity(1, kg * m / s^2)`.

Simplify a quantity unit to a named derived unit if possible

```epsil
unitSimplify(quantity(1, kg * m / s^2))
// ➔ 1 N
```

The result is a named derived SI unit when one has the dimension of the
unit and the scale factor 1. When there is none, the quantity is returned
unchanged.

```epsil
unitSimplify(100 kg*m/s^2)
// ➔ 100 N
unitSimplify(5 kg*m^2/s^2)
// ➔ 5 J
unitSimplify(3 m)
// ➔ 3 m
```

<MathJson name="UnitSimplify">

`["UnitSimplify", quantity]`.

```json example
["UnitSimplify", ["Quantity", 100, ["Multiply", "kg", "m", ["Power", "s", -2]]]]
// ➔ ["Quantity", 100, "N"]
```

</MathJson>
