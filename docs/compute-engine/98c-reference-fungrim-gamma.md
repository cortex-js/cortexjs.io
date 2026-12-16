---
title: Fungrim Identities — Gamma and related functions
slug: /compute-engine/reference/fungrim-gamma/
---

# Gamma and related functions

Part of the [Fungrim Identities](/compute-engine/reference/fungrim/) reference — **163 identities** for gamma and related functions.

:::info[Generated reference]
This page is generated from the compiled Fungrim artifact by `scripts/fungrim/gen-reference-doc.ts` (upstream snapshot `6d46503fddb5`, translator `grim2mathjson 0.1.0`). Do not edit it by hand. The corpus is MIT-licensed; see `data/fungrim/LICENSE`.
:::

## Contents

- [Barnes G-function](#barnes-g-function) (27)
- [Beta function](#beta-function) (14)
- [Digamma function](#digamma-function) (66)
- [Factorials and binomial coefficients](#factorials-and-binomial-coefficients) (32)
- [Gamma function](#gamma-function) (24)

## Barnes G-function

$$\operatorname{LogBarnesG}(1+z)=(\frac{1}{2}(\ln(2\pi)-1))z-\frac{1+\operatorname{EulerGamma}}{2}z^2+\sum_{n=3}^{\infty}(\frac{1}{n}(-1)^{n+1}\zeta(n-1))z^{n}$$

**Holds when** $z\in\mathbb{C}\land\left|z\right|\lt1$.
**Symbols:** **LogBarnesG** — Logarithmic Barnes G-function.
Used by the Compute Engine for simplification.
[`0ad263` · Fungrim entry ↗](https://fungrim.org/entry/0ad263)

---

$$\operatorname{BarnesG}(\overline{z})=\overline{\operatorname{BarnesG}(z)}$$

**Holds when** $z\in\mathbb{C}$.
**Symbols:** **BarnesG** — Barnes G-function.
Used by the Compute Engine for expansion.
[`147db6` · Fungrim entry ↗](https://fungrim.org/entry/147db6)

---

$$\operatorname{LogBarnesG}(1-z)=\operatorname{LogBarnesG}(1+z)-\ln(2\pi)z+\begin{cases}\int_{0}^{\imaginaryI}\!\pi x\cot(\pi x)\, \differentialD x+\int_{\imaginaryI}^{z}\!\pi x\cot(\pi x)\, \differentialD x&-1\lt\Re(z)\lt1\lor\Im(z)\gt0\lor\Im(z)=0\land\Re(z)\lt1\\\int_{0}^{-\imaginaryI}\!\pi x\cot(\pi x)\, \differentialD x+\int_{-\imaginaryI}^{z}\!\pi x\cot(\pi x)\, \differentialD x&-1\lt\Re(z)\lt1\lor\Im(z)\lt0\lor\Im(z)=0\land\Re(z)\gt-1\end{cases}$$

**Holds when** $z\in\mathbb{C}\land z\notin\mathbb{Z}$.
**Symbols:** **LogBarnesG** — Logarithmic Barnes G-function.
Used by the Compute Engine for simplification.
[`23ed69` · Fungrim entry ↗](https://fungrim.org/entry/23ed69)

---

$$\operatorname{BarnesG}(n)=\begin{cases}\prod_{k=1}^{n-2}k!&n\ge1\\0&n\le0\end{cases}$$

**Holds when** $n\in\mathbb{Z}$.
**Symbols:** **BarnesG** — Barnes G-function.
Used by the Compute Engine for simplification.
[`33f13a` · Fungrim entry ↗](https://fungrim.org/entry/33f13a)

---

$$\operatorname{LogBarnesG}(z+1)=\operatorname{GammaLn}(z)+\operatorname{LogBarnesG}(z)$$

**Holds when** $z\in\mathbb{C}\land z\notin\mathbb{Z}_{\le0}$.
**Symbols:** **LogBarnesG** — Logarithmic Barnes G-function.
Used by the Compute Engine for simplification.
[`5261e3` · Fungrim entry ↗](https://fungrim.org/entry/5261e3)

---

$$\operatorname{BarnesG}(1-x)=(-1)^{\lfloor\frac{x-1}{2}\rfloor+1}\operatorname{BarnesG}(1+x)(\frac{\left|\sin(\pi x)\right|}{\pi})^{x}\exponentialE^{\frac{\Im(\operatorname{Li}_{2}(\exponentialE^{2\pi\imaginaryI x}))}{2\pi}}$$

**Holds when** $x\in\mathbb{R}\land x\notin-\infty..(-1)$.
**Symbols:** **BarnesG** — Barnes G-function.
Used by the Compute Engine for simplification.
**Reference:** [doi.org](https://doi.org/10.1145/384101.384104)
[`541e2e` · Fungrim entry ↗](https://fungrim.org/entry/541e2e)

---

$$\operatorname{LogBarnesG}(x)=\begin{cases}\ln(\operatorname{BarnesG}(x))&x\gt0\\\ln(\left|\operatorname{BarnesG}(x)\right|)+\frac{\lfloor x\rfloor}{2}(\lfloor x\rfloor-1)\pi\imaginaryI&\top\end{cases}$$

**Holds when** $x\in\mathbb{R}\land x\notin\mathbb{Z}_{\le0}$.
**Symbols:** **BarnesG** — Barnes G-function; **LogBarnesG** — Logarithmic Barnes G-function.
Used by the Compute Engine for simplification.
[`5a11eb` · Fungrim entry ↗](https://fungrim.org/entry/5a11eb)

---

$$(z\mapsto\operatorname{BarnesG}(z))^{\prime}(z)=\operatorname{BarnesG}(z)((z-1)\operatorname{Digamma}(z)-z+\frac{1}{2}(\ln(2\pi)+1))$$

**Holds when** $z\in\mathbb{C}\land z\notin\mathbb{Z}_{\le0}$.
**Symbols:** **BarnesG** — Barnes G-function.
Used by the Compute Engine for simplification.
[`5babc2` · Fungrim entry ↗](https://fungrim.org/entry/5babc2)

---

$$\operatorname{LogBarnesG}(z+1)=(z\operatorname{GammaLn}(z)+z^2/4)-(\ln(z)/2)\operatorname{BernoulliPolynomial}(2, z)-\ln(\mathrm{ConstGlaisher})-\int_{0}^{\infty}\!\frac{\exponentialE^{-zx}}{x^2}(1/(1-\exponentialE^{-x})-1/x-1/2-x/12)\, \differentialD x$$

**Holds when** $z\in\mathbb{C}\land\Re(z)\gt0$.
**Symbols:** **BernoulliPolynomial** — Bernoulli polynomial; **LogBarnesG** — Logarithmic Barnes G-function.
Used by the Compute Engine for simplification.
**Reference:** [arxiv.org](https://arxiv.org/abs/math/0308086)
[`6395ee` · Fungrim entry ↗](https://fungrim.org/entry/6395ee)

---

$$\operatorname{LogBarnesG}(\overline{z})=\begin{cases}\operatorname{LogBarnesG}(z)&z\in\lparen-\infty, 0\rbrack\\\overline{\operatorname{LogBarnesG}(z)}&\top\end{cases}$$

**Holds when** $z\in\mathbb{C}$.
**Symbols:** **LogBarnesG** — Logarithmic Barnes G-function.
Used by the Compute Engine for simplification.
[`6c6d3e` · Fungrim entry ↗](https://fungrim.org/entry/6c6d3e)

---

$$\operatorname{LogBarnesG}(z+1)=(\frac{z^2}{4}+z\operatorname{GammaLn}(z+1))-(\frac{z\times(z+1)}{2}+\frac{1}{12})\ln(z)-\ln(\mathrm{ConstGlaisher})+\sum_{n=1}^{N_{\mathrm{var}}-1}\frac{\operatorname{BernoulliB}(2n+2)}{2n\times(2n+1)(2n+2)z^{2n}}+\operatorname{LogBarnesGRemainder}(N_{\mathrm{var}}, z)$$

**Holds when** $z\in\mathbb{C}\land z\notin\lparen-\infty, 0\rbrack\land N_{\mathrm{var}}\in\mathbb{N}^*$.
**Symbols:** **LogBarnesG** — Logarithmic Barnes G-function; **LogBarnesGRemainder** — Remainder term in asymptotic expansion of logarithmic Barnes G-function.
Used by the Compute Engine for simplification.
**Reference:** [dx.doi.org](https://dx.doi.org/10.1098/rspa.2014.0534)
[`6f8e14` · Fungrim entry ↗](https://fungrim.org/entry/6f8e14)

---

$$\operatorname{LogBarnesG}(1-z)=\operatorname{LogBarnesG}(1+z)+\begin{cases}((\pi\imaginaryI)/2)(z^2-z+1/6)-z\times(\operatorname{GammaLn}(z)+\operatorname{GammaLn}(1-z))-\frac{\imaginaryI}{2\pi}\operatorname{Li}_{2}(\exponentialE^{2\pi\imaginaryI z})&0\lt\Re(z)\lt1\lor\Im(z)\gt0\lor\Im(z)=0\land\Re(z)\lt1\\-(((\pi\imaginaryI)/2)((-z)^2-(-z)+1/6)-(-z\times(\operatorname{GammaLn}(-z)+\operatorname{GammaLn}(1-(-z))))-(\imaginaryI/(2\pi))\operatorname{Li}_{2}(\exponentialE^{-2\pi\imaginaryI z}))&-1\lt\Re(z)\lt0\lor\Im(z)\lt0\lor\Im(z)=0\land\Re(z)\gt-1\end{cases}$$

**Holds when** $z\in\mathbb{C}\land z\notin\mathbb{Z}$.
**Symbols:** **LogBarnesG** — Logarithmic Barnes G-function.
Used by the Compute Engine for simplification.
[`82b410` · Fungrim entry ↗](https://fungrim.org/entry/82b410)

---

$$\operatorname{BarnesG}(z+1)=\Gamma(z)\operatorname{BarnesG}(z)$$

**Holds when** $z\in\mathbb{C}\land z\notin\mathbb{Z}_{\le0}$.
**Symbols:** **BarnesG** — Barnes G-function.
Used by the Compute Engine for simplification.
[`86b3ec` · Fungrim entry ↗](https://fungrim.org/entry/86b3ec)

---

$$\operatorname{BarnesG}(\frac{1}{2})=\frac{\sqrt[24]{2}\exponentialE^{\frac{1}{8}}}{\sqrt[4]{\pi}\sqrt{\mathrm{ConstGlaisher}}^{3}}$$

**Symbols:** **BarnesG** — Barnes G-function.
Used by the Compute Engine for simplification.
[`8b7991` · Fungrim entry ↗](https://fungrim.org/entry/8b7991)

---

$$\operatorname{LogBarnesG}(z+1)=(\frac{z\times(1-z)}{2}+\frac{z}{2}\ln(2\pi)+z\operatorname{GammaLn}(z))-\int_{0}^{z}\!\operatorname{GammaLn}(x)\, \differentialD x$$

**Holds when** $z\in\mathbb{C}\land z\notin\lparen-\infty, -1\rbrack$.
**Symbols:** **LogBarnesG** — Logarithmic Barnes G-function.
Used by the Compute Engine for simplification.
**Reference:** [arxiv.org](https://arxiv.org/abs/math/0308086)
[`8c96a5` · Fungrim entry ↗](https://fungrim.org/entry/8c96a5)

---

$$\operatorname{LogBarnesG}(z+1)=\frac{z\times(1-z)}{2}+\frac{z}{2}\ln(2\pi)+\int_{0}^{z}\!x\operatorname{Digamma}(x)\, \differentialD x$$

**Holds when** $z\in\mathbb{C}\land z\notin\lparen-\infty, -1\rbrack$.
**Symbols:** **LogBarnesG** — Logarithmic Barnes G-function.
Used by the Compute Engine for simplification.
**Reference:** [arxiv.org](https://arxiv.org/abs/math/0308086)
[`95f771` · Fungrim entry ↗](https://fungrim.org/entry/95f771)

---

$$\Im(\operatorname{LogBarnesG}(x))=(\frac{1}{2}\lfloor x\rfloor(\lfloor x\rfloor-1))\pi$$

**Holds when** $x\in\mathbb{R}\land x\lt0\land x\notin\mathbb{Z}$.
**Symbols:** **LogBarnesG** — Logarithmic Barnes G-function.
Used by the Compute Engine for simplification.
[`a044e1` · Fungrim entry ↗](https://fungrim.org/entry/a044e1)

---

$$(z\mapsto\operatorname{LogBarnesG}(z))^{\prime}(z)=(z-1)\operatorname{Digamma}(z)-z+\frac{1}{2}(\ln(2\pi)+1)$$

**Holds when** $z\in\mathbb{C}\land z\notin\mathbb{Z}_{\le0}$.
**Symbols:** **LogBarnesG** — Logarithmic Barnes G-function.
Used by the Compute Engine for simplification.
[`af31ae` · Fungrim entry ↗](https://fungrim.org/entry/af31ae)

---

$$\operatorname{BarnesG}(z)=\exponentialE^{\operatorname{LogBarnesG}(z)}$$

**Holds when** $z\in\mathbb{C}$.
**Symbols:** **BarnesG** — Barnes G-function; **LogBarnesG** — Logarithmic Barnes G-function.
Used by the Compute Engine for expansion.
[`b4355e` · Fungrim entry ↗](https://fungrim.org/entry/b4355e)

---

$$\operatorname{LogBarnesG}(1-z)=\operatorname{LogBarnesG}(1+z)-\ln(2\pi)z+\int_{0}^{z}\!\pi x\cot(\pi x)\, \differentialD x$$

**Holds when** $z\in\mathbb{C}\land z\notin\lparen-\infty, -1\rbrack\cup\lbrack1, \infty\rparen$.
**Symbols:** **LogBarnesG** — Logarithmic Barnes G-function.
Used by the Compute Engine for simplification.
[`b6017f` · Fungrim entry ↗](https://fungrim.org/entry/b6017f)

---

$$\operatorname{LogBarnesG}(z+1)=(\frac{z^2}{4}(2\ln(z)-3)+\frac{1}{2}z\ln(2\pi)+\frac{1}{12})-\ln(\mathrm{ConstGlaisher})-\int_{0}^{\infty}\!\frac{x\ln(x^2+z^2)}{\exponentialE^{2\pi x}-1}\, \differentialD x$$

**Holds when** $z\in\mathbb{C}\land\Re(z)\gt0$.
**Symbols:** **LogBarnesG** — Logarithmic Barnes G-function.
Used by the Compute Engine for simplification.
**Reference:** [arxiv.org](https://arxiv.org/abs/math/0308086)
[`b64782` · Fungrim entry ↗](https://fungrim.org/entry/b64782)

---

$$\operatorname{BarnesG}(\frac{1}{4})=\frac{\exponentialE^{3/32-\operatorname{G}/(4\pi)}}{\mathrm{ConstGlaisher}^{\frac{9}{8}}\Gamma(1/4)^{\frac{3}{4}}}$$

**Symbols:** **BarnesG** — Barnes G-function.
Used by the Compute Engine for simplification.
[`ce66a9` · Fungrim entry ↗](https://fungrim.org/entry/ce66a9)

---

$$\operatorname{LogBarnesG}(1-x)=\operatorname{LogBarnesG}(1+x)+x\ln(\frac{\left|\sin(\pi x)\right|}{\pi})+\frac{\Im(\operatorname{Li}_{2}(\exponentialE^{2\pi\imaginaryI x}))}{2\pi}+\operatorname{sgn}(x)\lfloor x\rfloor(\lfloor x\rfloor+1)\frac{\pi\imaginaryI}{2}$$

**Holds when** $x\in\mathbb{R}\land x\notin\mathbb{Z}$.
**Symbols:** **LogBarnesG** — Logarithmic Barnes G-function.
Used by the Compute Engine for simplification.
[`d1a0ec` · Fungrim entry ↗](https://fungrim.org/entry/d1a0ec)

---

$$\operatorname{LogBarnesG}(n)=\begin{cases}\ln(\operatorname{BarnesG}(n))&n\ge1\\-\infty&n\le0\end{cases}$$

**Holds when** $n\in\mathbb{Z}$.
**Symbols:** **BarnesG** — Barnes G-function; **LogBarnesG** — Logarithmic Barnes G-function.
Used by the Compute Engine for simplification.
[`daef08` · Fungrim entry ↗](https://fungrim.org/entry/daef08)

---

$$\operatorname{BarnesG}(\frac{3}{4})=\frac{\exponentialE^{\frac{3}{32}+\frac{\operatorname{G}}{4\pi}}\sqrt[4]{\Gamma(\frac{1}{4})}}{\sqrt[8]{2}\sqrt[4]{\pi}\mathrm{ConstGlaisher}^{\frac{9}{8}}}$$

**Symbols:** **BarnesG** — Barnes G-function.
Used by the Compute Engine for simplification.
[`dc507f` · Fungrim entry ↗](https://fungrim.org/entry/dc507f)

---

$$\operatorname{LogBarnesG}(z)=(z-1)\operatorname{GammaLn}(z)-\operatorname{HurwitzZeta}(-1, z, 1)+(s\mapsto\zeta(s))^{\prime}(-1)$$

**Holds when** $z\in\mathbb{C}\land z\notin\mathbb{Z}_{\le0}$.
**Symbols:** **HurwitzZeta** — Hurwitz zeta function; **LogBarnesG** — Logarithmic Barnes G-function.
Used by the Compute Engine for simplification.
[`e05807` · Fungrim entry ↗](https://fungrim.org/entry/e05807)

---

$$(z\mapsto\operatorname{BarnesG}(z))^{\prime}(n)=\begin{cases}0&n\lt0\\1&n=0\\\frac{1}{2}(\ln(2\pi)-1)&n=1\\\operatorname{BarnesG}(n)(\frac{\ln(2\pi)}{2}+(n-1)(\operatorname{HarmonicNumber}(n-2)-\operatorname{EulerGamma}-1)+\frac{1}{2})&n\ge2\end{cases}$$

**Holds when** $n\in\mathbb{Z}$.
**Symbols:** **BarnesG** — Barnes G-function.
Used by the Compute Engine for simplification.
[`f50c74` · Fungrim entry ↗](https://fungrim.org/entry/f50c74)

---

## Beta function

$$\mathrm{B}(m, n)=\frac{(m-1)!(n-1)!}{((m+n)-1)!}$$

**Holds when** $m\in\mathbb{N}^*\land n\in\mathbb{N}^*$.
Used by the Compute Engine for simplification.
[`082a69` · Fungrim entry ↗](https://fungrim.org/entry/082a69)

---

$$\operatorname{IncompleteBeta}(1, a, b)=\mathrm{B}(a, b)$$

**Holds when** $a\in\mathbb{C}\setminus\mathbb{Z}_{\le0}\land b\in\mathbb{C}\setminus\mathbb{Z}_{\le0}$.
**Symbols:** **IncompleteBeta** — Incomplete beta function.
Used by the Compute Engine for simplification.
[`3141e4` · Fungrim entry ↗](https://fungrim.org/entry/3141e4)

---

$$\operatorname{IncompleteBetaRegularized}(x, a, b)=1-\operatorname{IncompleteBetaRegularized}(1-x, b, a)$$

**Holds when** $x\in\mathbb{C}\land a\in\mathbb{C}\setminus\mathbb{Z}_{\le0}\land b\in\mathbb{C}\setminus\mathbb{Z}_{\le0}\land a+b\notin\mathbb{Z}_{\le0}$.
**Symbols:** **IncompleteBetaRegularized** — Regularized incomplete beta function.
Used by the Compute Engine for simplification.
[`315b3d` · Fungrim entry ↗](https://fungrim.org/entry/315b3d)

---

$$\operatorname{IncompleteBeta}(x, a, b)=\frac{x^{a}}{a}\operatorname{Hypergeometric2F1}(a, 1-b, a+1, x)$$

**Holds when** $a\in\mathbb{C}\setminus\mathbb{Z}_{\le0}\land b\in\mathbb{C}\land x\in\mathbb{C}\setminus\lbrace1\rbrace\land(x\ne0\lor\Re(a)\gt0)$.
**Symbols:** **IncompleteBeta** — Incomplete beta function.
Used by the Compute Engine for simplification.
[`5ec9c0` · Fungrim entry ↗](https://fungrim.org/entry/5ec9c0)

---

$$\mathrm{B}(n, b)=\begin{cases}\tilde\infty&-b\in0..(n-1)\\\frac{1}{n\binom{(n+b)-1}{n}}&\top\end{cases}$$

**Holds when** $n\in\mathbb{N}^*\land b\in\mathbb{C}$.
Used by the Compute Engine for simplification.
[`72db94` · Fungrim entry ↗](https://fungrim.org/entry/72db94)

---

$$\mathrm{B}(a, b)=\frac{\Gamma(a)\Gamma(b)}{\Gamma(a+b)}$$

**Holds when** $a\in\mathbb{C}\setminus\mathbb{Z}_{\le0}\land b\in\mathbb{C}\setminus\mathbb{Z}_{\le0}$.
Used by the Compute Engine for simplification.
[`888581` · Fungrim entry ↗](https://fungrim.org/entry/888581)

---

$$\mathrm{B}(-n, b)=\begin{cases}\frac{(-1)^{b}}{b\binom{n}{b}}&b\in1..n\\\tilde\infty&\top\end{cases}$$

**Holds when** $n\in\mathbb{N}\land b\in\mathbb{C}$.
Used by the Compute Engine for simplification.
[`a7dbf6` · Fungrim entry ↗](https://fungrim.org/entry/a7dbf6)

---

$$\operatorname{IncompleteBeta}(0, a, b)=0$$

**Holds when** $a\in\mathbb{C}\setminus\mathbb{Z}_{\le0}\land b\in\mathbb{C}\setminus\mathbb{Z}_{\le0}$.
**Symbols:** **IncompleteBeta** — Incomplete beta function.
Used by the Compute Engine for simplification.
[`ba7baf` · Fungrim entry ↗](https://fungrim.org/entry/ba7baf)

---

$$\mathrm{B}(m, n)=\frac{1}{m\binom{(m+n)-1}{m}}$$

**Holds when** $m\in\mathbb{N}^*\land n\in\mathbb{N}^*$.
Used by the Compute Engine for simplification.
[`bb4f41` · Fungrim entry ↗](https://fungrim.org/entry/bb4f41)

---

$$(a+b)\mathrm{B}(a+1, b)=a\mathrm{B}(a, b)$$

**Holds when** $a\in\mathbb{C}\setminus\mathbb{Z}_{\le0}\land b\in\mathbb{C}\setminus\mathbb{Z}_{\le0}$.
Used by the Compute Engine for simplification.
[`bdea17` · Fungrim entry ↗](https://fungrim.org/entry/bdea17)

---

$$\operatorname{IncompleteBetaRegularized}(x, a, b)=\frac{\operatorname{IncompleteBeta}(x, a, b)}{\mathrm{B}(a, b)}$$

**Holds when** $x\in\mathbb{C}\land a\in\mathbb{C}\setminus\mathbb{Z}_{\le0}\land b\in\mathbb{C}\setminus\mathbb{Z}_{\le0}\land a+b\notin\mathbb{Z}_{\le0}$.
**Symbols:** **IncompleteBeta** — Incomplete beta function; **IncompleteBetaRegularized** — Regularized incomplete beta function.
Used by the Compute Engine for simplification.
[`c92da4` · Fungrim entry ↗](https://fungrim.org/entry/c92da4)

---

$$\mathrm{B}(a, b)=\mathrm{B}(b, a)$$

**Holds when** $a\in\mathbb{C}\setminus\mathbb{Z}_{\le0}\land b\in\mathbb{C}\setminus\mathbb{Z}_{\le0}$.
Used by the Compute Engine for expansion.
[`cc2ebb` · Fungrim entry ↗](https://fungrim.org/entry/cc2ebb)

---

$$\mathrm{B}(a, b)=\mathrm{B}(a+1, b)+\mathrm{B}(a, b+1)$$

**Holds when** $a\in\mathbb{C}\setminus\mathbb{Z}_{\le0}\land b\in\mathbb{C}\setminus\mathbb{Z}_{\le0}$.
Used by the Compute Engine for simplification.
[`e9f966` · Fungrim entry ↗](https://fungrim.org/entry/e9f966)

---

$$\mathrm{B}(a, b)\mathrm{B}(a+b, c)=\mathrm{B}(b, c)\mathrm{B}(a, b+c)$$

**Holds when** $a\in\mathbb{C}\setminus\mathbb{Z}_{\le0}\land b\in\mathbb{C}\setminus\mathbb{Z}_{\le0}\land c\in\mathbb{C}\setminus\mathbb{Z}_{\le0}\land a+b\notin\mathbb{Z}_{\le0}\land b+c\notin\mathbb{Z}_{\le0}$.
Used by the Compute Engine for expansion.
[`fd0e48` · Fungrim entry ↗](https://fungrim.org/entry/fd0e48)

---

## Digamma function

$$\operatorname{Digamma}(n)=\operatorname{HarmonicNumber}(n-1)-\operatorname{EulerGamma}$$

**Holds when** $n\in\mathbb{N}^*$.
Used by the Compute Engine for simplification.
[`00c02a` · Fungrim entry ↗](https://fungrim.org/entry/00c02a)

---

$$\operatorname{PolyGamma}(m, z+1)=\operatorname{PolyGamma}(m, z)+\frac{(-1)^{m}m!}{z^{m+1}}$$

**Holds when** $m\in\mathbb{N}\land z\in\mathbb{C}\land z\notin\mathbb{Z}_{\le0}$.
Used by the Compute Engine for simplification.
[`039051` · Fungrim entry ↗](https://fungrim.org/entry/039051)

---

$$\operatorname{PolyGamma}(2, \frac{1}{4})=-(2\pi^3)-56\zeta(3)$$

Used by the Compute Engine for simplification.
[`03aca0` · Fungrim entry ↗](https://fungrim.org/entry/03aca0)

---

$$\Im(\operatorname{Digamma}(\imaginaryI y))=\frac{\pi}{2}\coth(\pi y)+\frac{1}{2y}$$

**Holds when** $y\in\mathbb{R}\land y\ne0$.
Used by the Compute Engine for simplification.
[`03e2a6` · Fungrim entry ↗](https://fungrim.org/entry/03e2a6)

---

$$\operatorname{Digamma}(z+1)=\operatorname{Digamma}(z)+\frac{1}{z}$$

**Holds when** $z\in\mathbb{C}\land z\notin\mathbb{Z}_{\le0}$.
Used by the Compute Engine for simplification.
[`11dfd2` · Fungrim entry ↗](https://fungrim.org/entry/11dfd2)

---

$$\operatorname{Digamma}(\frac{1}{6})=-(\sqrt{3}\pi)/2-\operatorname{EulerGamma}-2\ln(2)-\frac{3\ln(3)}{2}$$

[`177de7` · Fungrim entry ↗](https://fungrim.org/entry/177de7)

---

$$\operatorname{Apply}(\operatorname{Derivative}(z\mapsto\operatorname{PolyGamma}(m, z), n), z)=\operatorname{PolyGamma}(m+n, z)$$

**Holds when** $n\in\mathbb{N}\land m\in\mathbb{N}\land z\in\mathbb{C}\land z\notin\mathbb{Z}_{\le0}$.
Used by the Compute Engine for simplification.
[`21f4f9` · Fungrim entry ↗](https://fungrim.org/entry/21f4f9)

---

$$\operatorname{PolyGamma}(3, \frac{1}{2})=\pi^4$$

Used by the Compute Engine for simplification.
[`2251c6` · Fungrim entry ↗](https://fungrim.org/entry/2251c6)

---

$$\Im(\operatorname{Digamma}(1+\imaginaryI y))=\frac{\pi}{2}\coth(\pi y)-\frac{1}{2y}$$

**Holds when** $y\in\mathbb{R}\land y\ne0$.
Used by the Compute Engine for simplification.
[`22a9cd` · Fungrim entry ↗](https://fungrim.org/entry/22a9cd)

---

$$\operatorname{DigammaFunctionZero}(n)=\operatorname{UniqueZero}(x\mapsto\operatorname{Digamma}(x), \begin{cases}\rbrack0, \infty\lbrack&n=0\\\rbrack-n, 1-n\lbrack&n\lt0\end{cases})$$

**Holds when** $n\in\mathbb{N}$.
**Symbols:** **DigammaFunctionZero** — Zero of the digamma function; **UniqueZero** — Unique zero (root) of function.
Used by the Compute Engine for simplification.
[`233814` · Fungrim entry ↗](https://fungrim.org/entry/233814)

---

$$\operatorname{PolyGamma}(m, z)=\frac{(-1)^{m+1}}{m!}(\frac{1}{mz^{m}}+\frac{1}{2z^{m+1}}+\sum_{n=1}^{N_{\mathrm{var}}-1}\frac{\operatorname{RisingFactorial}(m+1, 2n-1)}{(2n)!}\frac{\operatorname{BernoulliB}(2n)}{z^{m+2n}})+\operatorname{Apply}(\operatorname{Derivative}(z\mapsto\operatorname{StirlingSeriesRemainder}(N_{\mathrm{var}}, z), m+1), z)$$

**Holds when** $m\in\mathbb{N}^*\land z\in\mathbb{C}\setminus\lparen-\infty, 0\rbrack\land N_{\mathrm{var}}\in\mathbb{N}$.
**Symbols:** **RisingFactorial** — Rising factorial; **StirlingSeriesRemainder** — Remainder term in the Stirling series for the logarithmic gamma function.
Used by the Compute Engine for simplification.
[`24c9e9` · Fungrim entry ↗](https://fungrim.org/entry/24c9e9)

---

$$\operatorname{PolyGamma}(m, z+n)=\operatorname{PolyGamma}(m, z)+(-1)^{m}m!(\sum_{k=0}^{n-1}\frac{1}{(z+k)^{m+1}})$$

**Holds when** $m\in\mathbb{N}\land z\in\mathbb{C}\land z\notin\mathbb{Z}_{\le0}\land n\in\mathbb{N}$.
Used by the Compute Engine for simplification.
[`34fafa` · Fungrim entry ↗](https://fungrim.org/entry/34fafa)

---

$$\operatorname{PolyGamma}(m, 1-z)=(-1)^{m}(\operatorname{PolyGamma}(m, z)+\pi\operatorname{Apply}(\operatorname{Derivative}(z\mapsto\cot(\pi z), m), z))$$

**Holds when** $m\in\mathbb{N}\land z\in\mathbb{C}\land z\notin\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`361f61` · Fungrim entry ↗](https://fungrim.org/entry/361f61)

---

$$\operatorname{Digamma}(\operatorname{DigammaFunctionZero}(n))=0$$

**Holds when** $n\in\mathbb{N}$.
**Symbols:** **DigammaFunctionZero** — Zero of the digamma function.
Used by the Compute Engine for simplification.
[`3f15eb` · Fungrim entry ↗](https://fungrim.org/entry/3f15eb)

---

$$\operatorname{Digamma}(\frac{p}{q})=-\operatorname{EulerGamma}-\ln(2q)-\frac{\pi}{2}\cot(\frac{\pi p}{q})+2(\sum_{k=1}^{\lfloor\frac{q-1}{2}\rfloor}\cos(\frac{1}{q}\times2\pi kp)\ln(\sin((\pi k)/q)))$$

**Holds when** $q\in2..\infty\land p\in1..(q-1)$.
Used by the Compute Engine for simplification.
[`3fe553` · Fungrim entry ↗](https://fungrim.org/entry/3fe553)

---

$$\operatorname{Digamma}(-n)=\tilde\infty$$

**Holds when** $n\in\mathbb{N}$.
Used by the Compute Engine for simplification.
[`42c1f5` · Fungrim entry ↗](https://fungrim.org/entry/42c1f5)

---

$$\operatorname{Digamma}(\frac{2}{3})=\frac{\sqrt{3}\pi}{6}-\operatorname{EulerGamma}-\frac{3\ln(3)}{2}$$

[`45a969` · Fungrim entry ↗](https://fungrim.org/entry/45a969)

---

$$\operatorname{PolyGamma}(2, 1)=-(2\zeta(3))$$

Used by the Compute Engine for simplification.
[`4a30f1` · Fungrim entry ↗](https://fungrim.org/entry/4a30f1)

---

$$\operatorname{Digamma}(z)=(z\mapsto\operatorname{GammaLn}(z))^{\prime}(z)$$

**Holds when** $z\in\mathbb{C}\land z\notin\mathbb{Z}_{\le0}$.
Used by the Compute Engine for simplification.
[`4b6ccb` · Fungrim entry ↗](https://fungrim.org/entry/4b6ccb)

---

$$\operatorname{Digamma}(z)=\ln(z)-\frac{1}{2z}-\int_{0}^{\infty}\!\exponentialE^{-(zt)}(1/2-1/t+\frac{1}{\exponentialE^{t}-1})\, \differentialD t$$

**Holds when** $z\in\mathbb{C}\land\Re(z)\gt0$.
Used by the Compute Engine for simplification.
[`4f5575` · Fungrim entry ↗](https://fungrim.org/entry/4f5575)

---

$$\operatorname{Digamma}(z-n)=\operatorname{Digamma}(z)-(\sum_{k=1}^{n}\frac{1}{z-k})$$

**Holds when** $z\in\mathbb{C}\land n\in\mathbb{N}\land z-n\notin\mathbb{Z}_{\le0}$.
Used by the Compute Engine for simplification.
[`554ac2` · Fungrim entry ↗](https://fungrim.org/entry/554ac2)

---

$$\operatorname{PolyGamma}(1, \frac{1}{2})=\frac{\pi^2}{2}$$

Used by the Compute Engine for simplification.
[`595f46` · Fungrim entry ↗](https://fungrim.org/entry/595f46)

---

$$\operatorname{PolyGamma}(m, \frac{1}{2})=(-1)^{m+1}(2^{m+1}-1)m!\zeta(m+1)$$

**Holds when** $m\in\mathbb{N}^*$.
Used by the Compute Engine for simplification.
[`5ce30b` · Fungrim entry ↗](https://fungrim.org/entry/5ce30b)

---

$$\operatorname{PolyGamma}(m, \overline{z})=\overline{\operatorname{PolyGamma}(m, z)}$$

**Holds when** $m\in\mathbb{N}\land z\in\mathbb{C}$.
Used by the Compute Engine for expansion.
[`5db5f2` · Fungrim entry ↗](https://fungrim.org/entry/5db5f2)

---

$$\operatorname{Digamma}(z)=(\sum_{n=0}^{\infty}(1/(n+1)-1/(n+z)))-\operatorname{EulerGamma}$$

**Holds when** $z\in\mathbb{C}\land z\notin\mathbb{Z}_{\le0}$.
Used by the Compute Engine for simplification.
[`686524` · Fungrim entry ↗](https://fungrim.org/entry/686524)

---

$$\operatorname{Apply}(\operatorname{Derivative}(z\mapsto\operatorname{Digamma}(z), n), z)=\operatorname{PolyGamma}(n, z)$$

**Holds when** $n\in\mathbb{N}\land z\in\mathbb{C}\land z\notin\mathbb{Z}_{\le0}$.
Used by the Compute Engine for simplification.
[`6db9fc` · Fungrim entry ↗](https://fungrim.org/entry/6db9fc)

---

$$\Im(\operatorname{Digamma}(\frac{1}{2}+\imaginaryI y))=\frac{\pi}{2}\tanh(\pi y)$$

**Holds when** $y\in\mathbb{R}\land y\ne0$.
Used by the Compute Engine for simplification.
[`6f3fec` · Fungrim entry ↗](https://fungrim.org/entry/6f3fec)

---

$$\operatorname{Digamma}(3)=\frac{3}{2}-\operatorname{EulerGamma}$$

Used by the Compute Engine for simplification.
[`75f9bf` · Fungrim entry ↗](https://fungrim.org/entry/75f9bf)

---

$$\operatorname{PolyGamma}(m, -n)=\tilde\infty$$

**Holds when** $n\in\mathbb{N}\land m\in\mathbb{N}$.
Used by the Compute Engine for simplification.
[`78c19c` · Fungrim entry ↗](https://fungrim.org/entry/78c19c)

---

$$\operatorname{Digamma}(\frac{1}{4})=-\pi/2-\operatorname{EulerGamma}-3\ln(2)$$

[`7ec4f0` · Fungrim entry ↗](https://fungrim.org/entry/7ec4f0)

---

$$\operatorname{PolyGamma}(1, \frac{1}{4})=\pi^2+8\operatorname{G}$$

Used by the Compute Engine for simplification.
[`807c7d` · Fungrim entry ↗](https://fungrim.org/entry/807c7d)

---

$$\operatorname{Digamma}(z)=\frac{1}{\Gamma(z)}(z\mapsto\Gamma(z))^{\prime}(z)$$

**Holds when** $z\in\mathbb{C}\land z\notin\mathbb{Z}_{\le0}$.
Used by the Compute Engine for simplification.
[`8415c7` · Fungrim entry ↗](https://fungrim.org/entry/8415c7)

---

$$\operatorname{Digamma}(\frac{1}{2})=-(2\ln(2))-\operatorname{EulerGamma}$$

[`89bed3` · Fungrim entry ↗](https://fungrim.org/entry/89bed3)

---

$$\operatorname{Digamma}(\frac{1}{8})=-((\pi/2)(\sqrt{2}+1))-\operatorname{EulerGamma}-4\ln(2)-(\ln(2+\sqrt{2})-\ln(2-\sqrt{2}))/\sqrt{2}$$

[`8c368f` · Fungrim entry ↗](https://fungrim.org/entry/8c368f)

---

$$\operatorname{PolyGamma}(m, n)=(-1)^{m+1}m!\operatorname{HurwitzZeta}(m+1, n)$$

**Holds when** $n\in\mathbb{N}^*\land m\in\mathbb{N}^*$.
**Symbols:** **HurwitzZeta** — Hurwitz zeta function.
Used by the Compute Engine for simplification.
[`90b26f` · Fungrim entry ↗](https://fungrim.org/entry/90b26f)

---

$$\operatorname{PolyGamma}(2, \frac{5}{6})=4\sqrt{3}\pi^3-182\zeta(3)$$

Used by the Compute Engine for simplification.
[`921d61` · Fungrim entry ↗](https://fungrim.org/entry/921d61)

---

$$\operatorname{Digamma}(\frac{5}{6})=(\sqrt{3}\pi)/2-\operatorname{EulerGamma}-2\ln(2)-\frac{3\ln(3)}{2}$$

[`967bbb` · Fungrim entry ↗](https://fungrim.org/entry/967bbb)

---

$$\operatorname{Digamma}(\frac{1}{3})=-(\sqrt{3}\pi)/6-\operatorname{EulerGamma}-\frac{3\ln(3)}{2}$$

[`98f642` · Fungrim entry ↗](https://fungrim.org/entry/98f642)

---

$$\operatorname{Digamma}(z+n)=\operatorname{Digamma}(z)+\sum_{k=0}^{n-1}\frac{1}{z+k}$$

**Holds when** $z\in\mathbb{C}\land z\notin\mathbb{Z}_{\le0}\land n\in\mathbb{N}$.
Used by the Compute Engine for simplification.
[`9f32fe` · Fungrim entry ↗](https://fungrim.org/entry/9f32fe)

---

$$\operatorname{Digamma}(z)=-\frac{1}{z}-\operatorname{EulerGamma}+\sum_{n=1}^{\infty}(-1)^{n+1}\zeta(n+1)z^{n}$$

**Holds when** $z\in\mathbb{C}\land\left|z\right|\lt1$.
Used by the Compute Engine for simplification.
[`a2675b` · Fungrim entry ↗](https://fungrim.org/entry/a2675b)

---

$$\operatorname{Digamma}(z)=\int_{0}^{1}\!\frac{1-t^{z-1}}{1-t}\, \differentialD t-\operatorname{EulerGamma}$$

**Holds when** $z\in\mathbb{C}\land\Re(z)\gt0$.
Used by the Compute Engine for simplification.
[`a4cc3b` · Fungrim entry ↗](https://fungrim.org/entry/a4cc3b)

---

$$\operatorname{PolyGamma}(m, 1)=(-1)^{m+1}m!\zeta(m+1)$$

**Holds when** $m\in\mathbb{N}^*$.
Used by the Compute Engine for simplification.
[`a62320` · Fungrim entry ↗](https://fungrim.org/entry/a62320)

---

$$\operatorname{Digamma}(z)=-\operatorname{StieltjesGamma}(0, z)$$

**Holds when** $z\in\mathbb{C}\land z\notin\mathbb{Z}_{\le0}$.
**Symbols:** **StieltjesGamma** — Stieltjes constant.
Used by the Compute Engine for simplification.
[`a6bdf5` · Fungrim entry ↗](https://fungrim.org/entry/a6bdf5)

---

$$\operatorname{Digamma}(\overline{z})=\overline{\operatorname{Digamma}(z)}$$

**Holds when** $z\in\mathbb{C}$.
Used by the Compute Engine for expansion.
[`aa47cd` · Fungrim entry ↗](https://fungrim.org/entry/aa47cd)

---

$$\operatorname{Digamma}(2)=1-\operatorname{EulerGamma}$$

Used by the Compute Engine for simplification.
[`ada157` · Fungrim entry ↗](https://fungrim.org/entry/ada157)

---

$$\operatorname{Digamma}(1-z)=\operatorname{Digamma}(z)+\pi\cot(\pi z)$$

**Holds when** $z\in\mathbb{C}\land z\notin\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`adf5e2` · Fungrim entry ↗](https://fungrim.org/entry/adf5e2)

---

$$\operatorname{PolyGamma}(2, \frac{1}{2})=-(14\zeta(3))$$

Used by the Compute Engine for simplification.
[`b31fd2` · Fungrim entry ↗](https://fungrim.org/entry/b31fd2)

---

$$\operatorname{Digamma}(z-n)=\operatorname{Digamma}(n+1)-\frac{1}{z}+\sum_{k=1}^{\infty}((-1)^{k+1}\zeta(k+1)+\sum_{j=1}^{n}\frac{1}{j^{k+1}})z^{k}$$

**Holds when** $n\in\mathbb{N}\land z\in\mathbb{C}\land\left|z\right|\lt1$.
Used by the Compute Engine for simplification.
[`b4825b` · Fungrim entry ↗](https://fungrim.org/entry/b4825b)

---

$$\operatorname{PolyGamma}(1, 1)=\frac{\pi^2}{6}$$

Used by the Compute Engine for simplification.
[`babd3c` · Fungrim entry ↗](https://fungrim.org/entry/babd3c)

---

$$\operatorname{PolyGamma}(2, \frac{1}{6})=-(182\zeta(3))-4\sqrt{3}\pi^3$$

Used by the Compute Engine for simplification.
[`bb88c8` · Fungrim entry ↗](https://fungrim.org/entry/bb88c8)

---

$$\operatorname{PolyGamma}(m, z-n)=\operatorname{PolyGamma}(m, z)-(-1)^{m}m!(\sum_{k=1}^{n}\frac{1}{(z-k)^{m+1}})$$

**Holds when** $m\in\mathbb{N}\land z\in\mathbb{C}\land n\in\mathbb{N}\land z-n\notin\mathbb{Z}_{\le0}$.
Used by the Compute Engine for simplification.
[`c687d6` · Fungrim entry ↗](https://fungrim.org/entry/c687d6)

---

$$\operatorname{Digamma}(1+z)=(\sum_{n=1}^{\infty}(-1)^{n+1}\zeta(n+1)z^{n})-\operatorname{EulerGamma}$$

**Holds when** $z\in\mathbb{C}\land\left|z\right|\lt1$.
Used by the Compute Engine for simplification.
[`c76eaf` · Fungrim entry ↗](https://fungrim.org/entry/c76eaf)

---

$$\operatorname{Digamma}(z)=\ln(z)-\frac{1}{2z}-(\sum_{n=1}^{N_{\mathrm{var}}-1}\frac{\operatorname{BernoulliB}(2n)}{2nz^{2n}})+(z\mapsto\operatorname{StirlingSeriesRemainder}(N_{\mathrm{var}}, z))^{\prime}(z)$$

**Holds when** $z\in\mathbb{C}\setminus\lparen-\infty, 0\rbrack\land N_{\mathrm{var}}\in\mathbb{N}$.
**Symbols:** **StirlingSeriesRemainder** — Remainder term in the Stirling series for the logarithmic gamma function.
Used by the Compute Engine for simplification.
[`cf5355` · Fungrim entry ↗](https://fungrim.org/entry/cf5355)

---

$$\operatorname{Digamma}(z)=\ln(z)+\int_{0}^{\infty}\!\exponentialE^{-(zt)}(\frac{1}{t}-\frac{1}{1-\exponentialE^{-t}})\, \differentialD t$$

**Holds when** $z\in\mathbb{C}\land\Re(z)\gt0$.
Used by the Compute Engine for simplification.
[`cfb999` · Fungrim entry ↗](https://fungrim.org/entry/cfb999)

---

$$\operatorname{PolyGamma}(1, \frac{3}{4})=\pi^2-8\operatorname{G}$$

Used by the Compute Engine for simplification.
[`d2f9fb` · Fungrim entry ↗](https://fungrim.org/entry/d2f9fb)

---

$$\operatorname{PolyGamma}(m, z)=(-1)^{m+1}m!\operatorname{LerchPhi}(1, m+1, z)$$

**Holds when** $m\in\mathbb{N}^*\land z\in\mathbb{C}\land z\notin\mathbb{Z}_{\le0}$.
Used by the Compute Engine for simplification.
[`d6fbc8` · Fungrim entry ↗](https://fungrim.org/entry/d6fbc8)

---

$$\operatorname{Digamma}(z)=\ln(z)-\frac{1}{2z}-2\int_{0}^{\infty}\!\frac{t}{(t^2+z^2)(\exponentialE^{2\pi t}-1)}\, \differentialD t$$

**Holds when** $z\in\mathbb{C}\land\Re(z)\gt0$.
Used by the Compute Engine for simplification.
[`d9c818` · Fungrim entry ↗](https://fungrim.org/entry/d9c818)

---

$$\operatorname{PolyGamma}(m, z-n)=\frac{(-1)^{m+1}m!}{z^{m+1}}+\sum_{k=0}^{\infty}\operatorname{RisingFactorial}(k+1, m)((-1)^{m+k+1}\zeta(m+k+1)+\sum_{j=1}^{n}\frac{1}{j^{k+m+1}})z^{k}$$

**Holds when** $n\in\mathbb{N}\land m\in\mathbb{N}^*\land z\in\mathbb{C}\land\left|z\right|\lt1$.
**Symbols:** **RisingFactorial** — Rising factorial.
Used by the Compute Engine for simplification.
[`ddc7e1` · Fungrim entry ↗](https://fungrim.org/entry/ddc7e1)

---

$$\operatorname{PolyGamma}(2, \frac{3}{4})=2\pi^3-56\zeta(3)$$

Used by the Compute Engine for simplification.
[`e83059` · Fungrim entry ↗](https://fungrim.org/entry/e83059)

---

$$\operatorname{Digamma}(1)=-\operatorname{EulerGamma}$$

Used by the Compute Engine for simplification.
[`ea2482` · Fungrim entry ↗](https://fungrim.org/entry/ea2482)

---

$$\operatorname{Digamma}(z)=(z-1)\operatorname{Hypergeometric3F2}(1, 1, 2-z, 2, 2, 1)-\operatorname{EulerGamma}$$

**Holds when** $z\in\mathbb{C}\land\Re(z)\gt0$.
Used by the Compute Engine for simplification.
**Reference:** [functions.wolfram.com](http://functions.wolfram.com/GammaBetaErf/PolyGamma/26/01/01/0001/)
[`ee3dc5` · Fungrim entry ↗](https://fungrim.org/entry/ee3dc5)

---

$$\operatorname{Digamma}(nz)=\ln(n)+\frac{1}{n}(\sum_{k=0}^{n-1}\operatorname{Digamma}(z+k/n))$$

**Holds when** $n\in\mathbb{N}^*\land z\in\mathbb{C}\land nz\notin\mathbb{Z}_{\le0}$.
Used by the Compute Engine for simplification.
[`eec21a` · Fungrim entry ↗](https://fungrim.org/entry/eec21a)

---

$$\operatorname{PolyGamma}(m, z)=\operatorname{Apply}(\operatorname{Derivative}(z\mapsto\operatorname{GammaLn}(z), m+1), z)$$

**Holds when** $m\in\mathbb{N}\land z\in\mathbb{C}\land z\notin\mathbb{Z}_{\le0}$.
Used by the Compute Engine for simplification.
[`f1e02b` · Fungrim entry ↗](https://fungrim.org/entry/f1e02b)

---

$$\operatorname{Digamma}(\frac{3}{4})=\frac{\pi}{2}-\operatorname{EulerGamma}-3\ln(2)$$

[`f93bae` · Fungrim entry ↗](https://fungrim.org/entry/f93bae)

---

$$\operatorname{Digamma}(z)=\int_{0}^{\infty}\!\frac{\exponentialE^{-t}-\exponentialE^{-(zt)}}{1-\exponentialE^{-t}}\, \differentialD t-\operatorname{EulerGamma}$$

**Holds when** $z\in\mathbb{C}\land\Re(z)\gt0$.
Used by the Compute Engine for simplification.
[`f946a5` · Fungrim entry ↗](https://fungrim.org/entry/f946a5)

---

$$\operatorname{PolyGamma}(1, 2)=\frac{\pi^2}{6}-1$$

Used by the Compute Engine for simplification.
[`fa0292` · Fungrim entry ↗](https://fungrim.org/entry/fa0292)

---

## Factorials and binomial coefficients

$$\operatorname{RisingFactorial}(z, k+m)=\operatorname{RisingFactorial}(z, k)\operatorname{RisingFactorial}(z+k, m)$$

**Holds when** $z\in\mathbb{C}\land k\in\mathbb{N}\land m\in\mathbb{N}$.
**Symbols:** **RisingFactorial** — Rising factorial.
Used by the Compute Engine for simplification.
[`02ee06` · Fungrim entry ↗](https://fungrim.org/entry/02ee06)

---

$$\binom{z+1}{k+1}=\binom{z}{k}+\binom{z}{k+1}$$

**Holds when** $z\in\mathbb{C}\land k\in\mathbb{N}$.
Used by the Compute Engine for simplification.
[`081188` · Fungrim entry ↗](https://fungrim.org/entry/081188)

---

$$\binom{2n}{n}=\frac{(2n)!}{(n!)^2}$$

**Holds when** $n\in\mathbb{N}$.
Used by the Compute Engine for simplification.
[`0d92f6` · Fungrim entry ↗](https://fungrim.org/entry/0d92f6)

---

$$\operatorname{RisingFactorial}(1, k)=k!$$

**Holds when** $k\in\mathbb{N}$.
**Symbols:** **RisingFactorial** — Rising factorial.
Used by the Compute Engine for simplification.
[`0feb19` · Fungrim entry ↗](https://fungrim.org/entry/0feb19)

---

$$\binom{z}{k}=\frac{\operatorname{FallingFactorial}(z, k)}{k!}$$

**Holds when** $z\in\mathbb{C}\land k\in\mathbb{N}$.
**Symbols:** **FallingFactorial** — Falling factorial.
Used by the Compute Engine for simplification.
[`1d5e92` · Fungrim entry ↗](https://fungrim.org/entry/1d5e92)

---

$$\binom{z}{2}=\frac{z\times(z-1)}{2}$$

**Holds when** $z\in\mathbb{C}$.
Used by the Compute Engine for simplification.
[`1df686` · Fungrim entry ↗](https://fungrim.org/entry/1df686)

---

$$\binom{z}{k+1}=\frac{z-k}{k+1}\binom{z}{k}$$

**Holds when** $z\in\mathbb{C}\land k\in\mathbb{N}$.
Used by the Compute Engine for simplification.
[`209fc8` · Fungrim entry ↗](https://fungrim.org/entry/209fc8)

---

$$\binom{z}{k}=\frac{1}{k!}\operatorname{RisingFactorial}(z-k+1, k)$$

**Holds when** $z\in\mathbb{C}\land k\in\mathbb{N}$.
**Symbols:** **RisingFactorial** — Rising factorial.
Used by the Compute Engine for simplification.
[`22ee07` · Fungrim entry ↗](https://fungrim.org/entry/22ee07)

---

$$\binom{n}{k}=\binom{n}{n-k}$$

**Holds when** $n\in\mathbb{N}\land k\in0..n$.
Used by the Compute Engine for simplification.
[`2362af` · Fungrim entry ↗](https://fungrim.org/entry/2362af)

---

$$\operatorname{RisingFactorial}(n, k)=\frac{((n+k)-1)!}{(n-1)!}$$

**Holds when** $n\in\mathbb{N}^*\land k\in\mathbb{N}$.
**Symbols:** **RisingFactorial** — Rising factorial.
Used by the Compute Engine for simplification.
[`30652c` · Fungrim entry ↗](https://fungrim.org/entry/30652c)

---

$$\binom{n}{k}=\frac{n!}{k!(n-k)!}$$

**Holds when** $n\in\mathbb{N}\land k\in\mathbb{N}$.
Used by the Compute Engine for simplification.
[`332721` · Fungrim entry ↗](https://fungrim.org/entry/332721)

---

$$\operatorname{FallingFactorial}(k, k)=k!$$

**Holds when** $k\in\mathbb{N}$.
**Symbols:** **FallingFactorial** — Falling factorial.
Used by the Compute Engine for simplification.
[`355c22` · Fungrim entry ↗](https://fungrim.org/entry/355c22)

---

$$\operatorname{RisingFactorial}(z+1, k)=\frac{z+k}{z}\operatorname{RisingFactorial}(z, k)$$

**Holds when** $z\in\mathbb{C}\setminus\lbrace0\rbrace\land k\in\mathbb{N}$.
**Symbols:** **RisingFactorial** — Rising factorial.
Used by the Compute Engine for simplification.
[`41f950` · Fungrim entry ↗](https://fungrim.org/entry/41f950)

---

$$\binom{n}{n+m}=0$$

**Holds when** $n\in\mathbb{N}\land m\in\mathbb{N}^*$.
Used by the Compute Engine for simplification.
[`471485` · Fungrim entry ↗](https://fungrim.org/entry/471485)

---

$$n! =n\times(n-1)!$$

**Holds when** $n\in\mathbb{N}^*$.
Used by the Compute Engine for simplification.
[`4f20ff` · Fungrim entry ↗](https://fungrim.org/entry/4f20ff)

---

$$\binom{z}{k}=(-1)^{k}\binom{k-z-1}{k}$$

**Holds when** $z\in\mathbb{C}\land k\in\mathbb{N}$.
Used by the Compute Engine for simplification.
[`56d4ff` · Fungrim entry ↗](https://fungrim.org/entry/56d4ff)

---

$$\operatorname{FallingFactorial}(z, 0)=1$$

**Holds when** $z\in\mathbb{C}$.
**Symbols:** **FallingFactorial** — Falling factorial.
Used by the Compute Engine for simplification.
[`5b414d` · Fungrim entry ↗](https://fungrim.org/entry/5b414d)

---

$$\binom{z}{1}=z$$

**Holds when** $z\in\mathbb{C}$.
Used by the Compute Engine for simplification.
[`5b85bf` · Fungrim entry ↗](https://fungrim.org/entry/5b85bf)

---

$$n! =\Gamma(n+1)$$

**Holds when** $n\in\mathbb{N}$.
Used by the Compute Engine for simplification.
[`62c6c9` · Fungrim entry ↗](https://fungrim.org/entry/62c6c9)

---

$$\binom{z+1}{k+1}=\frac{z+1}{k+1}\binom{z}{k}$$

**Holds when** $z\in\mathbb{C}\land k\in\mathbb{N}$.
Used by the Compute Engine for simplification.
[`6e1f13` · Fungrim entry ↗](https://fungrim.org/entry/6e1f13)

---

$$\binom{n}{n}=1$$

**Holds when** $n\in\mathbb{N}$.
Used by the Compute Engine for simplification.
[`8c21f5` · Fungrim entry ↗](https://fungrim.org/entry/8c21f5)

---

$$\operatorname{RisingFactorial}(z, 1)=z$$

**Holds when** $z\in\mathbb{C}$.
**Symbols:** **RisingFactorial** — Rising factorial.
Used by the Compute Engine for simplification.
[`973b2c` · Fungrim entry ↗](https://fungrim.org/entry/973b2c)

---

$$\binom{n}{0}=1$$

**Holds when** $n\in\mathbb{C}$.
Used by the Compute Engine for simplification.
[`988310` · Fungrim entry ↗](https://fungrim.org/entry/988310)

---

$$\operatorname{FallingFactorial}(z, 1)=z$$

**Holds when** $z\in\mathbb{C}$.
**Symbols:** **FallingFactorial** — Falling factorial.
Used by the Compute Engine for simplification.
[`a7b330` · Fungrim entry ↗](https://fungrim.org/entry/a7b330)

---

$$\operatorname{RisingFactorial}(-z, k)=(-1)^{k}\operatorname{RisingFactorial}(z-k+1, k)$$

**Holds when** $z\in\mathbb{C}\land k\in\mathbb{N}$.
**Symbols:** **RisingFactorial** — Rising factorial.
Used by the Compute Engine for simplification.
[`c640bf` · Fungrim entry ↗](https://fungrim.org/entry/c640bf)

---

$$\operatorname{RisingFactorial}(z, k)=\frac{\Gamma(z+k)}{\Gamma(z)}$$

**Holds when** $z\in\mathbb{C}\land k\in\mathbb{N}\land z+k\notin\mathbb{Z}_{\le0}$.
**Symbols:** **RisingFactorial** — Rising factorial.
Used by the Compute Engine for simplification.
[`c733f7` · Fungrim entry ↗](https://fungrim.org/entry/c733f7)

---

$$\operatorname{RisingFactorial}(z, 2k)=4^{k}\operatorname{RisingFactorial}(\frac{z}{2}, k)\operatorname{RisingFactorial}(\frac{z+1}{2}, k)$$

**Holds when** $z\in\mathbb{C}\land k\in\mathbb{N}$.
**Symbols:** **RisingFactorial** — Rising factorial.
Used by the Compute Engine for simplification.
[`d651d1` · Fungrim entry ↗](https://fungrim.org/entry/d651d1)

---

$$0! =1$$

Used by the Compute Engine for simplification.
[`d8c274` · Fungrim entry ↗](https://fungrim.org/entry/d8c274)

---

$$\operatorname{RisingFactorial}(z, 0)=1$$

**Holds when** $z\in\mathbb{C}$.
**Symbols:** **RisingFactorial** — Rising factorial.
Used by the Compute Engine for simplification.
[`e78084` · Fungrim entry ↗](https://fungrim.org/entry/e78084)

---

$$\operatorname{RisingFactorial}(z, k)=\operatorname{FallingFactorial}((z+k)-1, k)$$

**Holds when** $z\in\mathbb{C}\land k\in\mathbb{N}$.
**Symbols:** **FallingFactorial** — Falling factorial; **RisingFactorial** — Rising factorial.
Used by the Compute Engine for simplification.
[`e78989` · Fungrim entry ↗](https://fungrim.org/entry/e78989)

---

$$\binom{z}{k}=\frac{\Gamma(z+1)}{\Gamma(k+1)\Gamma(z-k+1)}$$

**Holds when** $z\in\mathbb{C}\land k\in\mathbb{N}\land z-k\notin-\infty..(-1)$.
Used by the Compute Engine for simplification.
[`e87c43` · Fungrim entry ↗](https://fungrim.org/entry/e87c43)

---

$$\operatorname{RisingFactorial}(z, k+1)=(z+k)\operatorname{RisingFactorial}(z, k)$$

**Holds when** $z\in\mathbb{C}\land k\in\mathbb{N}$.
**Symbols:** **RisingFactorial** — Rising factorial.
Used by the Compute Engine for simplification.
[`fe9fb7` · Fungrim entry ↗](https://fungrim.org/entry/fe9fb7)

---

## Gamma function

$$\Gamma(z-1)=\frac{\Gamma(z)}{z-1}$$

**Holds when** $z\in\mathbb{C}\setminus(-\infty..1)$.
Used by the Compute Engine for simplification.
[`14af98` · Fungrim entry ↗](https://fungrim.org/entry/14af98)

---

$$\left|\Gamma(y\imaginaryI)\right|=\sqrt{\frac{\pi}{y\sinh(\pi y)}}$$

**Holds when** $y\in\mathbb{R}\setminus\lbrace0\rbrace$.
Used by the Compute Engine for simplification.
[`1976db` · Fungrim entry ↗](https://fungrim.org/entry/1976db)

---

$$\Gamma(2)=1$$

Used by the Compute Engine for simplification.
[`19d480` · Fungrim entry ↗](https://fungrim.org/entry/19d480)

---

$$\operatorname{GammaLn}(z)=(z-\frac{1}{2})\ln(z)-z+\frac{\ln(2\pi)}{2}+\sum_{k=1}^{n-1}\frac{\operatorname{BernoulliB}(2k)}{2k\times(2k-1)z^{2k-1}}+\operatorname{StirlingSeriesRemainder}(n, z)$$

**Holds when** $z\in\mathbb{C}\land z\notin\lparen-\infty, 0\rbrack\land n\in\mathbb{N}^*$.
**Symbols:** **StirlingSeriesRemainder** — Remainder term in the Stirling series for the logarithmic gamma function.
Used by the Compute Engine for simplification.
[`37a95a` · Fungrim entry ↗](https://fungrim.org/entry/37a95a)

---

$$\Gamma(\frac{3}{2})=\frac{\sqrt{\pi}}{2}$$

Used by the Compute Engine for simplification.
[`48ac55` · Fungrim entry ↗](https://fungrim.org/entry/48ac55)

---

$$\Gamma(z+n)=\operatorname{RisingFactorial}(z, n)\Gamma(z)$$

**Holds when** $z\in\mathbb{C}\setminus\mathbb{Z}_{\le0}\land n\in\mathbb{N}$.
**Symbols:** **RisingFactorial** — Rising factorial.
Used by the Compute Engine for simplification.
[`56d710` · Fungrim entry ↗](https://fungrim.org/entry/56d710)

---

$$\Gamma(z)=(z-1)\Gamma(z-1)$$

**Holds when** $z\in\mathbb{C}\setminus(-\infty..1)$.
Used by the Compute Engine for simplification.
[`639d91` · Fungrim entry ↗](https://fungrim.org/entry/639d91)

---

$$\exponentialE^{\pi z}=\pi(\frac{1}{\Gamma(\frac{1}{2}+\imaginaryI z)\Gamma(1/2-\imaginaryI z)}+\frac{z}{\Gamma(1+\imaginaryI z)\Gamma(1-\imaginaryI z)})$$

**Holds when** $z\in\mathbb{C}$.
Used by the Compute Engine for simplification.
[`6430cc` · Fungrim entry ↗](https://fungrim.org/entry/6430cc)

---

$$\operatorname{GammaLn}(1+z)=(\sum_{k=2}^{\infty}\frac{\zeta(k)}{k}(-z)^{k})-\operatorname{EulerGamma}z$$

**Holds when** $z\in\mathbb{C}\land\left|z\right|\lt1$.
Used by the Compute Engine for simplification.
[`661054` · Fungrim entry ↗](https://fungrim.org/entry/661054)

---

$$\Gamma(z)=\sqrt{2\pi}z^{z-\frac{1}{2}}\exponentialE^{-z}\exponentialE^{\sum_{n=1}^{\infty}(((z+n)-1/2)\ln((z+n)/((z+n)-1))-1)}$$

**Holds when** $z\in\mathbb{C}\land z\notin\lparen-\infty, 0\rbrack$.
Used by the Compute Engine for simplification.
**Reference:** B. C. Carlson (1977), Special functions of applied mathematics, Academic Press. Proposition 3.8-1.
[`6d0a95` · Fungrim entry ↗](https://fungrim.org/entry/6d0a95)

---

$$\operatorname{GammaLn}(z+1)=\operatorname{GammaLn}(z)+\ln(z)$$

**Holds when** $z\in\mathbb{C}\setminus\mathbb{Z}_{\le0}$.
Used by the Compute Engine for simplification.
[`774d37` · Fungrim entry ↗](https://fungrim.org/entry/774d37)

---

$$\Gamma(z+1)=z\Gamma(z)$$

**Holds when** $z\in\mathbb{C}\setminus\mathbb{Z}_{\le0}$.
Used by the Compute Engine for simplification.
[`78f1f4` · Fungrim entry ↗](https://fungrim.org/entry/78f1f4)

---

$$\left|\Gamma(1+y\imaginaryI)\right|=\sqrt{\frac{\pi y}{\sinh(\pi y)}}$$

**Holds when** $y\in\mathbb{R}\setminus\lbrace0\rbrace$.
Used by the Compute Engine for simplification.
[`94db60` · Fungrim entry ↗](https://fungrim.org/entry/94db60)

---

$$\Gamma(z)=\exponentialE^{\operatorname{GammaLn}(z)}$$

**Holds when** $z\in\mathbb{C}\setminus\mathbb{Z}_{\le0}$.
Used by the Compute Engine for expansion.
[`a26ac7` · Fungrim entry ↗](https://fungrim.org/entry/a26ac7)

---

$$\Gamma(z)\Gamma(z+\frac{1}{2})=2^{1-2z}\sqrt{\pi}\Gamma(2z)$$

**Holds when** $z\in\mathbb{C}\land2z\notin\mathbb{Z}_{\le0}$.
Used by the Compute Engine for expansion.
[`a787eb` · Fungrim entry ↗](https://fungrim.org/entry/a787eb)

---

$$\Gamma(z)=\frac{\pi}{\sin(\pi z)\Gamma(1-z)}$$

**Holds when** $z\in\mathbb{C}\setminus\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`b510b6` · Fungrim entry ↗](https://fungrim.org/entry/b510b6)

---

$$\cos(\pi z)=\frac{\pi}{\Gamma(\frac{1}{2}+z)\Gamma(1/2-z)}$$

**Holds when** $z\in\mathbb{C}$.
Used by the Compute Engine for simplification.
[`b7a578` · Fungrim entry ↗](https://fungrim.org/entry/b7a578)

---

$$\left|\Gamma(\frac{1}{2}+y\imaginaryI)\right|=\sqrt{\frac{\pi}{\cosh(\pi y)}}$$

**Holds when** $y\in\mathbb{R}$.
Used by the Compute Engine for expansion.
[`c7b921` · Fungrim entry ↗](https://fungrim.org/entry/c7b921)

---

$$\operatorname{sinc}(\pi z)=\frac{1}{\Gamma(1+z)\Gamma(1-z)}$$

**Holds when** $z\in\mathbb{C}$.
Used by the Compute Engine for simplification.
[`d16cb4` · Fungrim entry ↗](https://fungrim.org/entry/d16cb4)

---

$$\Gamma(\overline{z})=\overline{\Gamma(z)}$$

**Holds when** $z\in\mathbb{C}\setminus\mathbb{Z}_{\le0}$.
Used by the Compute Engine for expansion.
[`d7d2a0` · Fungrim entry ↗](https://fungrim.org/entry/d7d2a0)

---

$$\Gamma(1)=1$$

Used by the Compute Engine for simplification.
[`e68d11` · Fungrim entry ↗](https://fungrim.org/entry/e68d11)

---

$$\tan(\pi z)=\frac{\Gamma(\frac{1}{2}+z)\Gamma(1/2-z)}{\Gamma(z)\Gamma(1-z)}$$

**Holds when** $z\in\mathbb{C}$.
Used by the Compute Engine for simplification.
[`ee56b9` · Fungrim entry ↗](https://fungrim.org/entry/ee56b9)

---

$$\Gamma(n)=(n-1)!$$

**Holds when** $n\in\mathbb{C}\setminus\mathbb{Z}_{\le0}$.
Used by the Compute Engine for simplification.
[`f1d31a` · Fungrim entry ↗](https://fungrim.org/entry/f1d31a)

---

$$\Gamma(\frac{1}{2})=\sqrt{\pi}$$

Used by the Compute Engine for simplification.
[`f826a6` · Fungrim entry ↗](https://fungrim.org/entry/f826a6)

---
