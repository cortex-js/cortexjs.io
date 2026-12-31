<!-- The detail of the entries of /reference/special-functions/. Format: README.md. -->

## Section: Infinite and NaN arguments

The special functions take a `complex | infinity` argument, a type that
includes `+oo`, `-oo` and `NaN` alongside the finite numbers. They are not
restricted to finite input the way the
[number theory](/reference/number-theory/) functions are.

An infinite argument is accepted. Where the function has a limit there, that
limit is the value. Where it has none, the result is `NaN` or the call stays
symbolic:

```epsil
[erf(+oo), erfc(+oo), erf(-oo), gamma(+oo), airyAi(-oo)]
// ➔ [1,0,-1,+oo,0]
[gamma(-oo), zeta(-oo), polyLog(2, +oo)]
// ➔ [NaN,NaN,PolyLog(2, +oo)]
```

A `NaN` argument gives `NaN`, also without `N`: `NaN` is not an exact
value, so there is nothing to hold symbolically.

```epsil
[erf(NaN), gamma(NaN), besselJ(0, NaN), lambertW(NaN)]
// ➔ [NaN,NaN,NaN,NaN]
```

A function can still be infinite at a finite point, such as $K(1) = \infty$.
The result is then `+oo`, or `~oo` (complex infinity) at a pole of a
function of a complex variable:

```epsil
[ellipticK(1), logGamma(0), gamma(0), zeta(1)]
// ➔ [+oo,+oo,~oo,~oo]
```

## Section: Elliptic integrals

The complete elliptic integrals arise in computing the arc length of an
ellipse, the period of a pendulum, and throughout number theory.

These functions use the **parameter** $m = k^2$, where $k$ is the modulus.
This is the convention of Mathematica, mpmath and
[Fungrim](https://fungrim.org). To evaluate in terms of the modulus $k$,
pass $k^2$.

## LogGamma

`logGamma(z)` is the `LogGamma` of Mathematica and the `loggamma` of
mpmath. It is exact where `gamma` is exact, and its poles at the
non-positive integers are `+oo`. A real argument is computed to the engine
precision, a complex argument in double precision.

```epsil
[logGamma(1/2), logGamma(0), logGamma(-2)]
// ➔ [1/2 * ln(pi),+oo,+oo]
N(logGamma(1 + i))
// ➔ (-0.6509231993018556 - 0.30164032046753286i)
```

For a positive real argument `logGamma` and
[`gammaLn`](/reference/arithmetic/#gammaln) agree. Elsewhere they differ by
a multiple of $2\pi i$:

```epsil
N(gammaLn(-1.5))
// ➔ 0.860047015376481014511
N(logGamma(-1.5))
// ➔ (0.860047015376481014511 - 6.28318530717958647693i)
```

`polyGamma(-1, z)` is `logGamma(z)`:

```epsil
polyGamma(-1, z)
// ➔ LogGamma(z)
```

### MathJSON

`["LogGamma", z]`.

```json example
["LogGamma", 5]
// ➔ 3ln(2) + ln(3)

["LogGamma", ["Rational", 1, 2]]
// ➔ 1/2 * ln(pi)

["N", ["LogGamma", ["Complex", -2.5, 1.5]]]
// ➔ -3.7175134511917927 - 7.713065525834192i
```

## BarnesG

At a positive integer `n`, `barnesG(n)` is the superfactorial
$\prod_{k=0}^{n-2} k!$, an exact integer. A real argument is computed to
the engine precision, a complex argument in double precision.

```epsil
[barnesG(10), barnesG(0), barnesG(-2)]
// ➔ [5056584744960000,0,0]
N(barnesG(1 + i))
// ➔ (1.8038767269253262 + 0.006717570579723474i)
```

### MathJSON

`["BarnesG", z]`.

```json example
["BarnesG", 5]
// ➔ 12

["N", ["BarnesG", ["Rational", 1, 2]]]
// ➔ 0.603244281209446206191
```

## LogBarnesG

The continuation with `logGamma` is the one of Mathematica.
`logBarnesG(0)` is `-oo`:

```epsil
[logBarnesG(1), logBarnesG(0)]
// ➔ [0,-oo]
N(logBarnesG(-2.5))
// ➔ (-2.574748476853131 + 18.84955592153876i)
```

### MathJSON

`["LogBarnesG", z]`.

```json example
["N", ["LogBarnesG", -2.5]]
// ➔ -2.574748476853131 + 18.84955592153876i
```

## StieltjesGamma

`stieltjesGamma(n)` is $\gamma_n(1)$, the Stieltjes constant of the Riemann
zeta function. `stieltjesGamma(0, a)` is `-polyGamma(0, a)`.

```epsil
stieltjesGamma(0, a)
// ➔ -PolyGamma(0, a)
```

A non-positive integer `a` is a pole. A real `a > 0` is computed to the
engine precision. A complex `a`, or a negative non-integer `a`, is computed
in double precision. An order above 30 stays unevaluated.

```epsil
[stieltjesGamma(1, 0), stieltjesGamma(31)]
// ➔ [~oo,StieltjesGamma(31)]
N(stieltjesGamma(1, 1 + i))
// ➔ (0.5610186810578666 - 0.13447351896987797i)
```

### MathJSON

`["StieltjesGamma", n]` and `["StieltjesGamma", n, a]`. In LaTeX:
`\gamma_n(a)`.

```json example
["StieltjesGamma", 0]
// ➔ EulerGamma

["N", ["StieltjesGamma", 1]]
// ➔ -0.0728158454836767248606

["StieltjesGamma", 0, "a"]
// ➔ -PolyGamma(0, a)
```

## ClausenCl

The Clausen functions are the `clsin` and `clcos` functions of mpmath:

$$
\operatorname{Cl}_n(\theta) = \sum_{k=1}^{\infty} \frac{\sin(k\theta)}{k^n}
\text{ for even } n, \qquad
\operatorname{Cl}_n(\theta) = \sum_{k=1}^{\infty} \frac{\cos(k\theta)}{k^n}
\text{ for odd } n
$$

Some values at special points are exact:

```epsil
[clausenCl(2, pi/2), clausenCl(2, pi), clausenCl(4, pi/2)]
// ➔ [catalanConstant,0,DirichletBeta(4)]
[clausenCl(1, pi/2), clausenCl(1, pi), clausenCl(3, pi)]
// ➔ [-1/2 * ln(2),-ln(2),-3/4 * Zeta(3)]
```

A real θ is computed to the engine precision for an order up to 40. An
order above 40, an order of 0 or less, and a symbolic θ stay unevaluated. A
non-integer order is a type error.

```epsil
[clausenCl(41, 1), clausenCl(0, 1), clausenCl(2, x)]
// ➔ [ClausenCl(41, 1),ClausenCl(0, 1),ClausenCl(2, x)]
clausenCl(1/2, 1)
// ➔ error: Expected `integer`, got `rational<0.5..0.5>`
```

At the zeros θ = π/3 and θ = 5π/3 of `clausenCl(1, θ)`, the value is an
exact 0, also with `N`. A numeric value is given only when all its digits
reach the engine precision. At a float that is a zero to machine precision,
they cannot, and the call stays unevaluated. Close to a zero, the value is
given:

```epsil
[clausenCl(1, pi/3), clausenCl(1, 5pi/3), N(clausenCl(1, pi/3))]
// ➔ [0,0,0]
[clausenCl(1, 1.05), clausenCl(1, 1.0471975511965976)]
// ➔ [-0.00242307133771859470069,ClausenCl(1, 1.0471975511965976)]
```

### MathJSON

`["ClausenCl", n, theta]`. In LaTeX: `\operatorname{Cl}_n(\theta)`.

```json example
["ClausenCl", 2, ["Divide", "Pi", 2]]
// ➔ CatalanConstant

["ClausenCl", 3, 0]
// ➔ Zeta(3)

["N", ["ClausenCl", 2, 1]]
// ➔ 1.01395913236076850429
```

## EllipticK

$$
K(m) = \int_0^{\pi/2} \frac{d\theta}{\sqrt{1 - m \sin^2\theta}}
$$

It is computed with the arithmetic-geometric mean:
$K(m) = \dfrac{\pi}{2\operatorname{agm}(1, \sqrt{1-m})}$.

```epsil
[N(ellipticK(0.5)), N(pi / (2 * agm(1, sqrt(1 - 0.5))))]
// ➔ [1.85407467730137191843,1.85407467730137191843]
```

$K(0) = \pi/2$ and $K(1) = \infty$. For $m > 1$ the value is complex.

```epsil
[ellipticK(0), ellipticK(1)]
// ➔ [1/2 * pi,+oo]
N(ellipticK(2))
// ➔ (1.3110287771460598 - 1.3110287771460598i)
```

See also: [Complete elliptic integral of the first kind](https://en.wikipedia.org/wiki/Elliptic_integral#Complete_elliptic_integral_of_the_first_kind),
[DLMF 19.2](http://dlmf.nist.gov/19.2).

### MathJSON

`["EllipticK", m]`. In LaTeX: `K(m)`.

```json example
["N", ["EllipticK", 0.5]]
// ➔ 1.85407467730137191843
```

## EllipticE

The complete integral is

$$
E(m) = \int_0^{\pi/2} \sqrt{1 - m \sin^2\theta} \, d\theta
$$

The perimeter of an ellipse with semi-major axis $a$ and eccentricity $e$
is $4aE(e^2)$. For $a = 1$ and $e = 3/5$, keep the eccentricity exact
until the final numerical approximation.

```epsil
4 * ellipticE((3/5)^2) |> N
// ➔ 5.67233357779489692628
```

$E(0) = \pi/2$ and $E(1) = 1$. For $m > 1$ the value is complex.

```epsil
[ellipticE(0), ellipticE(1)]
// ➔ [1/2 * pi,1]
N(ellipticE(2))
// ➔ (0.5990701173677957 + 0.5990701173677964i)
```

See also: [Complete elliptic integral of the second kind](https://en.wikipedia.org/wiki/Elliptic_integral#Complete_elliptic_integral_of_the_second_kind),
[DLMF 19.2](http://dlmf.nist.gov/19.2).

### MathJSON

`["EllipticE", m]` and `["EllipticE", phi, m]`. In LaTeX: `E(m)`.

```json example
["N", ["EllipticE", 0.5]]
// ➔ 1.35064388104767550252
```

## AGM

The arithmetic-geometric mean of `a` and `b` is the common limit of the
sequences $a_{n+1} = \frac{a_n + b_n}{2}$ and $b_{n+1} = \sqrt{a_n b_n}$.
`agm(z)` is `agm(1, z)`. The value is exact when the two arguments are equal,
$\operatorname{agm}(a, a) = a$, or one of them is 0,
$\operatorname{agm}(a, 0) = 0$. Otherwise it is numeric: use `N`.

```epsil
[agm(a, a), agm(a, 0), agm(1)]
// ➔ [a,0,1]
[agm(2), N(agm(2)), N(agm(1, 2))]
// ➔ [AGM(2),1.45679103104690686918,1.45679103104690686918]
N(agm(1, i))
// ➔ (0.5990701173677961 + 0.5990701173677961i)
```

See also: [Arithmetic–geometric mean](https://en.wikipedia.org/wiki/Arithmetic%E2%80%93geometric_mean),
[DLMF 19.8](http://dlmf.nist.gov/19.8).

### MathJSON

`["AGM", a, b]` and `["AGM", z]`. In LaTeX: `\operatorname{agm}(a, b)`.

```json example
["N", ["AGM", 1, 2]]
// ➔ 1.45679103104690686918
```

## Hypergeometric2F1

For $|z| < 1$ the function is the series

$$
{}_2F_1(a, b; c; z) = \sum_{n=0}^{\infty} \frac{(a)_n (b)_n}{(c)_n}
\frac{z^n}{n!}
$$

where $(q)_n$ is the Pochhammer symbol (rising factorial). Elsewhere it is
continued analytically.

Many elementary and special functions are particular cases, such as
$\ln(1+z) = z \cdot {}_2F_1(1, 1; 2; -z)$ and
$K(m) = \frac{\pi}{2} \, {}_2F_1\big(\frac12, \frac12; 1; m\big)$:

```epsil
[N(hypergeometric2F1(1, 1, 2, 1/2)), N(2 * ln(2))]
// ➔ [1.38629436111989061883,1.38629436111989061883]
N(pi/2 * hypergeometric2F1(1/2, 1/2, 1, 1/2))
// ➔ 1.85407467730137191844
```

With `z = 0` the value is 1, and with a repeated parameter,
`hypergeometric2F1(a, b, b, z)` is $(1 - z)^{-a}$:

```epsil
[hypergeometric2F1(a, b, c, 0), hypergeometric2F1(a, b, b, z)]
// ➔ [1,(1 - z)^(-a)]
```

When `a` or `b` is a non-positive integer, the series ends and the function
is a polynomial in `z`: `N` evaluates it at any `z`. Otherwise `N` evaluates
it for a real `z` and for a complex `z` in the unit disk and the region of
the Pfaff transformation. At `z = 1` it can diverge.

```epsil
[N(hypergeometric2F1(-2, 1, 1, 5)), N(hypergeometric2F1(1, 1, 2, 1))]
// ➔ [16,+oo]
N(hypergeometric2F1(1, 1, 2, 0.9i))
// ➔ (0.8142390019850076 + 0.32962602515429684i)
```

See also: [Hypergeometric function](https://en.wikipedia.org/wiki/Hypergeometric_function),
[DLMF 15.2](http://dlmf.nist.gov/15.2).

### MathJSON

`["Hypergeometric2F1", a, b, c, z]`. In LaTeX: `{}_2F_1(a, b; c; z)`.

```json example
["N", ["Hypergeometric2F1", 1, 1, 2, 0.5]]
// ➔ 1.38629436111989061883
```

## Hypergeometric1F1

$M(a, b, z)$ is another notation for this function:

$$
{}_1F_1(a; b; z) = \sum_{n=0}^{\infty} \frac{(a)_n}{(b)_n} \frac{z^n}{n!}
$$

It is an entire function of `z`, and `N` evaluates it at any real or
complex `z`. With a repeated parameter, `hypergeometric1F1(a, a, z)` is
$e^z$.

```epsil
hypergeometric1F1(a, a, z)
// ➔ e^z
[N(hypergeometric1F1(1, 2, 2)), N((e^2 - 1)/2)]
// ➔ [3.19452804946532511362,3.19452804946532511362]
N(hypergeometric1F1(1, 2, 3 + 4i))
// ➔ (-4.127579483866333 + 0.43651115746579056i)
```

See also: [Confluent hypergeometric function](https://en.wikipedia.org/wiki/Confluent_hypergeometric_function),
[DLMF 13.2](http://dlmf.nist.gov/13.2).

### MathJSON

`["Hypergeometric1F1", a, b, z]`. In LaTeX: `{}_1F_1(a; b; z)`.

```json example
["N", ["Hypergeometric1F1", 1, 2, 2]]
// ➔ 3.19452804946532511362
```

## ChebyshevT

The degree `n` is an integer. With a literal degree, a symbolic `x` gives
the polynomial, an exact rational `x` gives an exact value, and a float `x`
or `N` gives the value of the recurrence $T_{n+1} = 2x T_n - T_{n-1}$. A
negative degree gives $T_{-n} = T_n$. A degree that is not a literal stays
unevaluated.

```epsil
chebyshevT(3, x)
// ➔ 4x^3 - 3x
chebyshevT(3, 1/2)
// ➔ -1
N(chebyshevT(50, 0.3))
// ➔ 0.890054977850745358766
chebyshevT(n, x)
// ➔ ChebyshevT(n, x)
```

`chebyshevT` compiles to JavaScript and GLSL for an integer degree and a
real `x`.

See also: [Chebyshev polynomials](https://en.wikipedia.org/wiki/Chebyshev_polynomials),
[DLMF 18.3](http://dlmf.nist.gov/18.3).

### MathJSON

`["ChebyshevT", n, x]`. In LaTeX: `\operatorname{ChebyshevT}(n, x)`.

```json example
["N", ["ChebyshevT", 3, ["Rational", 1, 2]]]
// ➔ -1
```

## ChebyshevU

The Chebyshev polynomial of the second kind, with the same rules as
`chebyshevT`. A negative degree gives $U_{-1} = 0$ and
$U_{-n} = -U_{n-2}$.

```epsil
chebyshevU(3, x)
// ➔ 8x^3 - 4x
chebyshevU(-1, x)
// ➔ 0
```

### MathJSON

`["ChebyshevU", n, x]`. In LaTeX: `\operatorname{ChebyshevU}(n, x)`.

```json example
["ChebyshevU", 3, "x"]
// ➔ ["Add", ["Multiply", 8, ["Power", "x", 3]], ["Multiply", -4, "x"]]
```

## LegendreP

The Legendre polynomial, with the same rules as `chebyshevT`. A negative
degree gives $P_{-n} = P_{n-1}$.

```epsil
legendreP(3, x)
// ➔ 5/2 * x^3 - 3/2 * x
legendreP(3, 1/3)
// ➔ -11/27
N(legendreP(2, x))
// ➔ 1.5 * x^2 - 0.5
```

#### Associated Legendre functions

With three arguments, `legendreP(n, m, x)` is the associated Legendre
function $P_n^m(x) = (-1)^m (1 - x^2)^{m/2} \frac{d^m}{dx^m} P_n(x)$ of an
integer order `m`, with the Condon–Shortley phase $(-1)^m$ and the argument
order of Mathematica's `LegendreP[n, m, x]`.

- `legendreP(n, 0, x)` is `legendreP(n, x)`.
- A negative order gives $P_n^{-m} = (-1)^m \frac{(n-m)!}{(n+m)!} P_n^m$.
- An order $m > n$ gives 0. An order $m < -n$, and an order or a degree
  that is not an integer, stay unevaluated.
- With a literal degree and order, a symbolic `x` gives a polynomial in `x`
  times a power of $\sqrt{1 - x^2}$, and an exact `x` gives an exact value.
  A float `x` or `N` gives the value of the recurrence in the degree from
  $P_m^m$.
- $(1 - x^2)^{m/2}$ takes the principal square root, so a real `x` outside
  $[-1, 1]$ of an odd order gives an imaginary value, as in Mathematica.

```epsil
legendreP(2, 1, x)
// ➔ -3x * sqrt(1 - x^2)
legendreP(2, 1, 0.5)
// ➔ -1.29903810567665797015
legendreP(3, -2, x)
// ➔ 1/8 * x * (1 - x^2)
legendreP(1, 1, 2)
// ➔ -sqrt(3) * i
```

`legendreP(n, m, x)` compiles to JavaScript and GLSL for a real `x`. The
compiled value is `NaN` where the value is not real.

See also: [Legendre polynomials](https://en.wikipedia.org/wiki/Legendre_polynomials),
[DLMF 18.3](http://dlmf.nist.gov/18.3),
[associated Legendre functions](https://en.wikipedia.org/wiki/Associated_Legendre_polynomials),
[DLMF 14.6](http://dlmf.nist.gov/14.6).

### MathJSON

`["LegendreP", n, x]` and `["LegendreP", n, m, x]`. In LaTeX:
`\operatorname{LegendreP}(n, x)` and `\operatorname{LegendreP}(n, m, x)`.

```json example
["LegendreP", 3, "x"]
// ➔ ["Add", ["Multiply", ["Rational", 5, 2], ["Power", "x", 3]], ["Multiply", ["Rational", -3, 2], "x"]]
["LegendreP", 2, 1, "x"]
// ➔ ["Multiply", -3, "x", ["Sqrt", ["Add", ["Negate", ["Power", "x", 2]], 1]]]
```

## SphericalHarmonicY

The spherical harmonic
$Y_l^m(\theta, \varphi) = \sqrt{\frac{2l+1}{4\pi} \frac{(l-m)!}{(l+m)!}}\, P_l^m(\cos\theta)\, e^{im\varphi}$,
with $\theta$ the polar angle and $\varphi$ the azimuth, the argument order of
Mathematica's `SphericalHarmonicY[l, m, θ, φ]`, and the Condon–Shortley phase
of `legendreP(l, m, x)`. The value is complex in general. θ and φ are in
radians in every angular unit.

- The degree `l` is an integer at least 0, the order `m` an integer. An
  order $|m| > l$ gives 0. A negative degree, and a degree or an order that
  is not an integer, stay unevaluated.
- With a literal degree and order, symbolic angles give the explicit
  expression in $\cos\theta$, $\sin\theta$ and $e^{im\varphi}$, and exact
  angles give an exact value. Float angles or `N` give the value of the
  normalized recurrence in the degree.

```epsil
sphericalHarmonicY(1, 0, theta, phi)
// ➔ (sqrt(3) * cos(theta)) / (2sqrt(pi))
sphericalHarmonicY(2, 1, theta, phi)
// ➔ (-sqrt(30) * sin(theta) * cos(theta) * e^(i * phi)) / (4sqrt(pi))
sphericalHarmonicY(1, 0, 0.5, 0)
// ➔ 0.428789044141835793788
N(sphericalHarmonicY(2, 1, 0.7, 0.3))
// ➔ (-0.363652472588464597855 - 0.11249089203178195541i)
abs(sphericalHarmonicY(2, 1, 0.7, 0.3))^2
// ➔ 0.144897321609810020763
```

`sphericalHarmonicY` compiles to JavaScript and GLSL for real angles, with a
complex result, so that a probability density such as
`abs(sphericalHarmonicY(2, 1, theta, phi))^2` or a real part such as
`re(sphericalHarmonicY(2, 1, theta, phi))` can be plotted.

See also: [Spherical harmonics](https://en.wikipedia.org/wiki/Spherical_harmonics),
[DLMF 14.30](http://dlmf.nist.gov/14.30).

### MathJSON

`["SphericalHarmonicY", l, m, theta, phi]`. In LaTeX:
`\operatorname{SphericalHarmonicY}(l, m, \theta, \phi)`.

```json example
["SphericalHarmonicY", 1, 0, "theta", "phi"]
// ➔ ["Multiply", ["Cos", "theta"], ["Sqrt", ["Divide", 3, ["Multiply", 4, "Pi"]]]]
```

## HermiteH

The Hermite polynomial of the physicists' convention, $H_1 = 2x$, with the
same rules as `chebyshevT`. A negative degree stays unevaluated.

```epsil
hermiteH(4, x)
// ➔ 16x^4 - 48x^2 + 12
hermiteH(-1, x)
// ➔ HermiteH(-1, x)
```

See also: [Hermite polynomials](https://en.wikipedia.org/wiki/Hermite_polynomials),
[DLMF 18.3](http://dlmf.nist.gov/18.3).

### MathJSON

`["HermiteH", n, x]`. In LaTeX: `\operatorname{HermiteH}(n, x)`.

```json example
["HermiteH", 4, "x"]
// ➔ ["Add", ["Multiply", 16, ["Power", "x", 4]], ["Multiply", -48, ["Power", "x", 2]], 12]
```

## LaguerreL

The Laguerre polynomial $L_n(x) = \sum_{k=0}^{n} (-1)^k \binom{n}{k} x^k/k!$,
with the same rules as `chebyshevT`. A negative degree stays unevaluated.

```epsil
laguerreL(3, x)
// ➔ -1/6 * x^3 + 3/2 * x^2 - 3x + 1
laguerreL(3, 2)
// ➔ -1/3
```

See also: [Laguerre polynomials](https://en.wikipedia.org/wiki/Laguerre_polynomials),
[DLMF 18.3](http://dlmf.nist.gov/18.3).

### MathJSON

`["LaguerreL", n, x]`. In LaTeX: `\operatorname{LaguerreL}(n, x)`.

```json example
["LaguerreL", 3, "x"]
// ➔ ["Add", ["Multiply", ["Rational", -1, 6], ["Power", "x", 3]], ["Multiply", ["Rational", 3, 2], ["Power", "x", 2]], ["Multiply", -3, "x"], 1]
```

## JacobiTheta

For $\operatorname{Im}(\tau) > 0$,

$$
\theta_3(z, \tau) = 1 + 2\sum_{n=1}^{\infty} q^{n^2} \cos(2n\pi z)
$$

and similarly for $\theta_1$, $\theta_2$ and $\theta_4$.

The trigonometric argument is a multiple of $\pi z$, so the functions have
period 1 in `z`. This is the convention of [Fungrim](https://fungrim.org)
and mpmath, not the classical convention with period $\pi$.

`N` computes the value to the engine precision. At `τ = i`, $\theta_3(0, i)$
is $\pi^{1/4}/\Gamma(3/4)$:

```epsil
[N(jacobiTheta(3, 0, i)), N(pi^(1/4) / gamma(3/4))]
// ➔ [1.08643481121330801458,1.08643481121330801458]
```

The optional fourth argument is the order of differentiation with respect
to `z`. Only order 0 evaluates numerically. A `τ` with
$\operatorname{Im}(\tau) \le 0$, or an index other than 1 to 4, stays
unevaluated.

```epsil
[N(jacobiTheta(3, 0, i, 1)), N(jacobiTheta(3, 0, -i))]
// ➔ [JacobiTheta(3, 0, i, 1),JacobiTheta(3, 0, -i)]
```

See also: [Theta function](https://en.wikipedia.org/wiki/Theta_function),
[DLMF 20.2](http://dlmf.nist.gov/20.2).

### MathJSON

`["JacobiTheta", j, z, tau]` and `["JacobiTheta", j, z, tau, order]`. In
LaTeX: `\theta_j(z, \tau)`.

```json example
["N", ["JacobiTheta", 3, 0, "ImaginaryUnit"]]
// ➔ 1.086434811213308
```

## DedekindEta

On the upper half-plane, $\operatorname{Im}(\tau) > 0$:

$$
\eta(\tau) = e^{i\pi\tau/12} \prod_{k=1}^{\infty} \left(1 - e^{2\pi i k
\tau}\right)
$$

It is a modular form of weight $\frac12$, central to the theory of modular
functions and of integer partitions.

`N` computes a `τ` with $\operatorname{Im}(\tau) \ge 0.001$ to the engine
precision. $\eta(i)$ is $\Gamma(1/4)/(2\pi^{3/4})$:

```epsil
[N(dedekindEta(i)), N(gamma(1/4) / (2 * pi^(3/4)))]
// ➔ [0.768225422326056659003,0.768225422326056659002]
N(dedekindEta(1/2 + i))
// ➔ (0.764503166797142301409 + 0.100648751322317266587i)
```

Above machine precision, a `τ` closer to the real axis stays unevaluated,
and so does a `τ` in the lower half-plane:

```epsil
[N(dedekindEta(0.0009i)), N(dedekindEta(-i))]
// ➔ [DedekindEta(0.0009i),DedekindEta(-i)]
```

See also: [Dedekind eta function](https://en.wikipedia.org/wiki/Dedekind_eta_function),
[DLMF 23.15](http://dlmf.nist.gov/23.15).

### MathJSON

`["DedekindEta", tau]`. In LaTeX: `\eta(\tau)`.

```json example
["N", ["DedekindEta", "ImaginaryUnit"]]
// ➔ 0.768225422326056659003
```
