---
title: Extended Rules — Symbolic Integration
slug: /compute-engine/guides/integration-rules/
---

The **Integration Rules** library is an optional add-on that extends the
Compute Engine's symbolic integration with a large rule set ported from
[Rubi](https://rulebasedintegration.org/), the Rule-Based Integration project.
The bundle includes 6,579 rules for algebraic, exponential, logarithmic,
trigonometric, hyperbolic and selected special functions.

It is an opt-in module: if you don't import it, it adds **zero bytes** to your
bundle and the engine's integration behavior is unchanged.

```js
import { ComputeEngine } from "@cortex-js/compute-engine";
import { loadIntegrationRules } from "@cortex-js/compute-engine/integration-rules";

const ce = new ComputeEngine();
loadIntegrationRules(ce);

console.log(ce.parse("\\int \\frac{1}{\\sqrt{x}(1+x)}\\,dx").evaluate().latex);
// ➔ "2\arctan(\sqrt{x})"
```

Without the library, the same integral is returned unevaluated. The built-in
antiderivative handles many common integrands on its own; the rule set
broadens coverage to the harder algebraic cases.

## What's Included

The rules close algebraic integrands that the built-in antiderivative leaves
unevaluated, including ones with **symbolic parameters**:

```js
ce.parse("\\int \\frac{x^2}{\\sqrt{a+b x^3}}\\,dx").evaluate().latex;
// ➔ "\frac{2\sqrt{bx^3+a}}{3b}"

ce.parse("\\int \\frac{\\sqrt{1+x}}{x}\\,dx").evaluate().latex;
// ➔ "2\sqrt{x+1}-2\operatorname{artanh}(\sqrt{x+1})"
```

The bundle includes Chapters 1–3 and 5–7, the sine, tangent and secant
sections of Chapter 4, and selected error function and polylogarithm rules
from Chapter 8. The integrator also reduces some polynomial multiples of
trigonometric and hyperbolic ratios with a common linear argument.

The quotients `Erf(b x)/x` and `Erfi(b x)/x` give antiderivatives in terms of
`HypergeometricPFQ(upper, lower, z)`. The parameters are two lists. Numeric
evaluation uses the real series with positive lower parameters. When the
upper list has one more element than the lower list, the nonterminating
series requires `|z| < 1`. Unsupported and slowly converging cases can stay
symbolic.

## How It Works

`loadIntegrationRules(ce)` registers the rule set as the engine's symbolic
**integration provider**. When you evaluate an `Integrate` expression, the
provider is **consulted first**; if it cannot close the integrand (it returns
an unevaluated integral) the engine **falls back** to its built-in
antiderivative. With no provider registered — the default — behavior is
exactly as before.

This applies to both indefinite and definite integrals, since a definite
integral is evaluated from its antiderivative.

```js
ce.parse("\\int_0^1 \\frac{x^2}{\\sqrt{1+x^3}}\\,dx").evaluate();
```

### Powers Next to a Gamma or Hypergeometric Function

Some antiderivatives use the incomplete gamma function or a hypergeometric
function. In such an answer, a power of the second argument of `Gamma`, or of
one minus the last argument of `Hypergeometric2F1` or `AppellF1`, is written
as an exponential of a logarithm:

```js
ce.parse("\\int x^m e^x\\,dx").evaluate().latex;
// ➔ "\frac{\Gamma(m+1, -x)x^{m}}{\exponentialE^{m\ln(-x)}}"

ce.parse("\\int \\sqrt[3]{x} e^x\\,dx").evaluate().latex;
// ➔ "\frac{\Gamma(\frac{4}{3}, -x)\sqrt[3]{x}}{\exponentialE^{\frac{\ln(-x)}{3}}}"
```

$\exp(m\ln(-x))$ is the principal value of $(-x)^m$. The engine evaluates
$(-x)^m$ as the real root when $-x$ is negative and $m$ is a fraction with an
odd denominator ($(-8)^{1/3}$ is $-2$), and the antiderivative needs the
principal value there, because the gamma function is a principal value. The
other powers of the answer keep their form.

### Roots of Negative Bases

The rules compute an antiderivative for the principal value of each power of
the integrand. The engine evaluates a power whose exponent is a fraction with
an odd denominator, such as $\sqrt[3]{1-x}$, as the real root when its base is
negative. These two readings agree only where the base is nonnegative.

Thus an answer that holds an incomplete gamma function, a hypergeometric
function, an elliptic integral or a root of even index of such a base is an
antiderivative of the integrand only where each base of the integrand that
has an exponent with an odd denominator is nonnegative:

```js
ce.parse("\\int (1-x)^{1/3}\\sqrt{x}\\,dx").evaluate().latex;
// ➔ "\frac{1}{3}\times2\mathrm{Hypergeometric2F1}(-\frac{1}{3}, \frac{3}{2}, \frac{5}{2}, x)\sqrt{x}^{3}"
```

For $0 \le x \le 1$, the derivative of this answer is the integrand. For
$x > 1$, $1-x$ is negative: at $x = 1.4$ the integrand is $-0.8718$, and the
derivative of the answer is $0.4359 + 0.7550i$, the integrand multiplied by
$e^{-2i\pi/3}$. A definite integral over an interval where such a base is
negative has the same limit:

```js
ce.parse("\\int_1^2 (1-x)^{1/3}\\sqrt{x}\\,dx").evaluate().N().toString();
// ➔ "(0.468267042058258413582 + 0.811062308354896025586i)"
```

The value of this integral with the real root is $-0.9365$.

## Simplifying antiderivatives with Fungrim

Pass `simplifyAntiderivative` as the `postprocess` option to reduce
special values and guarded compositions in each closed Rubi primitive.
This leaves the engine’s general simplification rules unchanged.

```js
import { ComputeEngine } from "@cortex-js/compute-engine";
import { loadIntegrationRules } from "@cortex-js/compute-engine/integration-rules";
import { simplifyAntiderivative } from "@cortex-js/compute-engine/identities";

const ce = new ComputeEngine();
loadIntegrationRules(ce, { postprocess: simplifyAntiderivative });

const integral = ce.expr(["Integrate", ["Gamma", ["Rational", 1, 2]], "x"]);
console.log(integral.evaluate().toString()); // x * sqrt(pi)

const f = ["Divide", ["Ln", ["Subtract", 1, "x"]], "x"];
const primitive = ce.expr(["Integrate", f, "x"]).evaluate();
const value = simplifyAntiderivative(primitive.subs({ x: ce.I }));
```

The second primitive is −PolyLog(2, x). Substituting the imaginary unit
makes [Fungrim entry 208da7](https://fungrim.org/entry/208da7/) applicable.
Calling the helper on that value gives π²/48 − i G, where G is Catalan’s
constant. Later substitutions do not invoke the callback automatically.

The callback runs after Rubi closes an integral, before the engine applies
any bounds. The built-in fallback skips this step. Calling
`loadIntegrationRules(ce)` again without the option removes the callback.
A custom callback must return an equivalent expression from the same
engine and preserve the original domain and branch.

The substitution evaluates the chosen primitive at one point. A definite
integral also requires checking the path, singularities and branches.

## Step-by-Step Explanations

With the rules loaded, `expr.explain('Integrate')` traces the integration
as textbook steps — term-by-term splits, constant factors moved out, and
each corpus rule application — each step a whole-expression state with a
stable machine id and an English description:

```js
const expr = ce.parse("\\int x\\sqrt{1+x}\\,dx");
for (const step of expr.explain("Integrate").steps)
  console.log(step.value.latex, "—", step.description);
// ➔ \int\!\sqrt{x+1}^{3}-\sqrt{x+1}\, \differentialD x — Apply integration rule 1.1.1.2#19 (Rubi)
// ➔ … — Integrate term by term: ∫(u+v) dx = ∫u dx + ∫v dx
// ➔ … — Move the constant factor out of the integral
// ➔ \frac{1}{5}(2\sqrt{x+1}^{5})-\frac{1}{3}(2\sqrt{x+1}^{3}) — Apply integration rule 1.1.1.1#17 (Rubi)
```

The explanation's `result` is the same value evaluating the integral
returns. A definite integral is presented via the Fundamental Theorem of
Calculus (antiderivative, then the bracket $F\big|_a^b$ and the bounds).
Without the rules loaded, or when the rules cannot close the integral,
`explain('Integrate')` throws a precise error.

<ReadMore path="/compute-engine/guides/simplify/" > See
<strong>Step-by-Step Explanations</strong> in the Simplify guide for the
full <code>Explanation</code> API <Icon name="chevron-right-bold" /></ReadMore>

## Options and the Load Report

`loadIntegrationRules()` returns a report and accepts two limits for each
integral: a step budget and a wall-clock limit.

```js
const report = loadIntegrationRules(ce, {
  stepBudget: 300000, // steps of the rule driver per integral (default 300000)
  timeLimitMs: 120000, // wall-clock guard per integral (default 120000)
});

console.log(report.ruleCount); // number of compiled rules registered (~2600)
console.log(report.skipped);   // corpus rules skipped at compile time
```

The **step budget** decides when the rule driver gives up on an integrand.
Because it counts steps and not time, the same integral gives the same answer
on a fast machine, a slow one and a loaded one: an integral that needs more
steps stays unevaluated everywhere, and the built-in antiderivative is used
instead. The built-in antiderivative has its own fixed budget of 100,000
steps, which does not depend on `stepBudget`; when it is spent too, the
result is the unevaluated `Integrate` expression.

The **wall-clock limit** is only a guard against a hang in code that does not
count steps. The default (120 s) is about 8 times what the step budget allows
on an idle machine, so on a machine up to about 8 times slower the step budget,
not the clock, decides the result. On a slower or more loaded machine, raise
`timeLimitMs`: when the clock stops a search that the step budget allows, the
integral can stay unevaluated on that machine and close on a faster one.

## Performance

Compiling the rule set costs roughly 300ms on the first call; the compiled
rules are cached per engine, so `loadIntegrationRules()` is **idempotent** —
calling it again re-registers the provider without recompiling and does not
duplicate rules. The library only participates in `Integrate`; it has no effect
on `simplify()`, `evaluate()` of non-integral expressions, or parsing.

## Attribution

The rules are derived from [Rubi](https://rulebasedintegration.org/), the
Rule-Based Integration project created by Albert D. Rich, used under the MIT
license (© 2018 Rule-based Integration Organization). The corpus is ported
from Rubi release 4.17.3.0.
