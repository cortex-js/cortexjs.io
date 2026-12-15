---
title: Fungrim Identities — Zeta and L-functions
slug: /compute-engine/reference/fungrim-zeta/
---

# Zeta and L-functions

Part of the [Fungrim Identities](/compute-engine/reference/fungrim/) reference — **77 identities** for zeta and l-functions.

:::info[Generated reference]
This page is generated from the compiled Fungrim artifact by `scripts/fungrim/gen-reference-doc.ts` (upstream snapshot `6d46503fddb5`, translator `grim2mathjson 0.1.0`). Do not edit it by hand. The corpus is MIT-licensed; see `data/fungrim/LICENSE`.
:::

## Contents

- [Dirichlet characters](#dirichlet-characters) (8)
- [Hurwitz zeta function](#hurwitz-zeta-function) (45)
- [Multiple zeta values](#multiple-zeta-values) (7)
- [Riemann zeta function](#riemann-zeta-function) (17)

## Dirichlet characters

$$\operatorname{DirichletCharacter}(p^{e_{\mathrm{var}}}, \ell, n)=\exponentialE^{\frac{2\pi\imaginaryI\operatorname{DiscreteLog}(\ell, \operatorname{ConreyGenerator}(p), p^{e_{\mathrm{var}}})\operatorname{DiscreteLog}(n, \operatorname{ConreyGenerator}(p), p^{e_{\mathrm{var}}})}{\operatorname{Totient}(p^{e_{\mathrm{var}}})}}$$

**Holds when** $p\in\mathbb{P}\land p\ge3\land e_{\mathrm{var}}\in\mathbb{N}^*\land\ell\in1..(p^{e_{\mathrm{var}}}-1)\land n\in\mathbb{Z}\land\gcd(\ell, p^{e_{\mathrm{var}}})=\gcd(n, p^{e_{\mathrm{var}}})=1$.
**Symbols:** **ConreyGenerator** — Conrey generator; **DirichletCharacter** — Dirichlet character; **DiscreteLog** — Discrete logarithm.
Used by the Compute Engine for simplification.
[`4cf4e4` · Fungrim entry ↗](https://fungrim.org/entry/4cf4e4)

---

$$\operatorname{ConreyGenerator}(p)=\begin{cases}10&p=40\,487\\7&p=6\,692\,367\,337\\\min(\operatorname{Filter}(\mathbb{N}^*, a\mapsto\left|\operatorname{Map}(k\mapsto a^{k}\bmod p, \mathbb{N})\right|=p-1))&\top\end{cases}$$

**Holds when** $p\in\mathbb{P}\land p\ge3\land p\lt10^{12}$.
**Symbols:** **ConreyGenerator** — Conrey generator.
Used by the Compute Engine for simplification.
[`540931` · Fungrim entry ↗](https://fungrim.org/entry/540931)

---

$$\left|\operatorname{DirichletGroup}(q)\right|=\operatorname{Totient}(q)$$

**Holds when** $q\in\mathbb{N}^*$.
**Symbols:** **DirichletGroup** — Dirichlet characters with given modulus.
Used by the Compute Engine for simplification.
[`62f7d5` · Fungrim entry ↗](https://fungrim.org/entry/62f7d5)

---

$$\operatorname{ConreyGenerator}(p)=\min(\operatorname{Filter}(\mathbb{N}^*, a\mapsto\left|\operatorname{Map}(k\mapsto a^{k}\bmod p, \mathbb{N})\right|=p-1\land\left|\operatorname{Map}(k\mapsto a^{k}\bmod p^2, \mathbb{N})\right|=p\times(p-1)))$$

**Holds when** $p\in\mathbb{P}\land p\ge3$.
**Symbols:** **ConreyGenerator** — Conrey generator.
Used by the Compute Engine for simplification.
[`75231e` · Fungrim entry ↗](https://fungrim.org/entry/75231e)

---

$$\left|\operatorname{GaussSum}(q, \chi)\right|=\sqrt{q}$$

**Holds when** $q\in\mathbb{N}^*\land\chi\in\operatorname{PrimitiveDirichletCharacters}(q)$.
**Symbols:** **GaussSum** — Gauss sum.
Used by the Compute Engine for simplification.
[`b78a50` · Fungrim entry ↗](https://fungrim.org/entry/b78a50)

---

$$\operatorname{DirichletCharacter}(q, 1, n)=\begin{cases}1&\gcd(n, q)=1\\0&\top\end{cases}$$

**Holds when** $q\in\mathbb{N}^*\land n\in\mathbb{Z}$.
**Symbols:** **DirichletCharacter** — Dirichlet character.
Used by the Compute Engine for simplification.
[`d8c6d1` · Fungrim entry ↗](https://fungrim.org/entry/d8c6d1)

---

$$\operatorname{PrimitiveDirichletCharacters}(q)=\operatorname{Filter}(\operatorname{DirichletGroup}(q), \chi\mapsto\forall d\in1..(q-1), ((d\mid q)\implies(\exists a\in0..(q-1), (\operatorname{CongruentMod}(a, 1, d)\land\gcd(a, q)=1\land\chi(a)\ne1))))$$

**Holds when** $q\in\mathbb{N}^*$.
**Symbols:** **DirichletGroup** — Dirichlet characters with given modulus; **PrimitiveDirichletCharacters** — Primitive Dirichlet characters with given modulus.
Used by the Compute Engine for simplification.
**Reference:** T. Apostol (1976), Introduction to Analytic Number Theory, Springer. Chapter 8.7.
[`ed65c8` · Fungrim entry ↗](https://fungrim.org/entry/ed65c8)

---

$$\operatorname{DirichletCharacter}(4, 3, n)=\begin{cases}1&\operatorname{CongruentMod}(n, 1, 4)\\-1&\operatorname{CongruentMod}(n, 3, 4)\\0&\top\end{cases}$$

**Holds when** $n\in\mathbb{Z}$.
**Symbols:** **DirichletCharacter** — Dirichlet character.
Used by the Compute Engine for simplification.
[`fc4f6a` · Fungrim entry ↗](https://fungrim.org/entry/fc4f6a)

---

## Hurwitz zeta function

$$\operatorname{HurwitzZeta}(0, 0)=\frac{1}{2}$$

**Symbols:** **HurwitzZeta** — Hurwitz zeta function.
Used by the Compute Engine for simplification.
[`150b3e` · Fungrim entry ↗](https://fungrim.org/entry/150b3e)

---

$$\operatorname{HurwitzZeta}(4, 1)=\frac{\pi^4}{90}$$

**Symbols:** **HurwitzZeta** — Hurwitz zeta function.
Used by the Compute Engine for simplification.
[`2d4828` · Fungrim entry ↗](https://fungrim.org/entry/2d4828)

---

$$\operatorname{HurwitzZeta}(3, \frac{1}{6})=91\zeta(3)+2\sqrt{3}\pi^3$$

**Symbols:** **HurwitzZeta** — Hurwitz zeta function.
Used by the Compute Engine for simplification.
[`2fabeb` · Fungrim entry ↗](https://fungrim.org/entry/2fabeb)

---

$$\operatorname{HurwitzZeta}(4, 2)=\frac{\pi^4}{90}-1$$

**Symbols:** **HurwitzZeta** — Hurwitz zeta function.
Used by the Compute Engine for simplification.
[`33690e` · Fungrim entry ↗](https://fungrim.org/entry/33690e)

---

$$(s\mapsto\operatorname{HurwitzZeta}(s, a))^{\prime}(s)=\operatorname{HurwitzZeta}(s, a, 1)$$

**Holds when** $s\in\mathbb{C}\land s\ne1\land a\in\mathbb{C}\land\Re(a)\gt0$.
**Symbols:** **HurwitzZeta** — Hurwitz zeta function.
Used by the Compute Engine for simplification.
[`3ba544` · Fungrim entry ↗](https://fungrim.org/entry/3ba544)

---

$$\operatorname{HurwitzZeta}(0, \frac{1}{2})=0$$

**Symbols:** **HurwitzZeta** — Hurwitz zeta function.
Used by the Compute Engine for simplification.
[`3db90c` · Fungrim entry ↗](https://fungrim.org/entry/3db90c)

---

$$\operatorname{HurwitzZeta}(2, \frac{1}{4})=\pi^2+8\operatorname{G}$$

**Symbols:** **HurwitzZeta** — Hurwitz zeta function.
Used by the Compute Engine for simplification.
[`3e82c3` · Fungrim entry ↗](https://fungrim.org/entry/3e82c3)

---

$$\operatorname{HurwitzZeta}(4, \frac{1}{2})=\frac{\pi^4}{6}$$

**Symbols:** **HurwitzZeta** — Hurwitz zeta function.
Used by the Compute Engine for simplification.
[`4064f5` · Fungrim entry ↗](https://fungrim.org/entry/4064f5)

---

$$\operatorname{Apply}(\operatorname{Derivative}(a\mapsto\operatorname{HurwitzZeta}(s, a), r), a)=\operatorname{RisingFactorial}(1-s-r, r)\operatorname{HurwitzZeta}(s+r, a)$$

**Holds when** $s\in\mathbb{C}\land s\ne1\land s+r\ne1\land a\in\mathbb{C}\land\Re(a)\gt0\land r\in\mathbb{N}$.
**Symbols:** **HurwitzZeta** — Hurwitz zeta function; **RisingFactorial** — Rising factorial.
Used by the Compute Engine for simplification.
[`40c3e2` · Fungrim entry ↗](https://fungrim.org/entry/40c3e2)

---

$$\operatorname{BernoulliPolynomial}(n, z)=-(n\operatorname{HurwitzZeta}(1-n, z))$$

**Holds when** $n\in\mathbb{N}^*\land z\in\mathbb{C}$.
**Symbols:** **BernoulliPolynomial** — Bernoulli polynomial; **HurwitzZeta** — Hurwitz zeta function.
Used by the Compute Engine for simplification.
[`4228cd` · Fungrim entry ↗](https://fungrim.org/entry/4228cd)

---

$$\operatorname{HurwitzZeta}(s, \frac{1}{6})+\operatorname{HurwitzZeta}(s, \frac{5}{6})=(2^{s}-1)(3^{s}-1)\zeta(s)$$

**Holds when** $s\in\mathbb{C}\land s\ne1$.
**Symbols:** **HurwitzZeta** — Hurwitz zeta function.
Used by the Compute Engine for expansion.
[`4d1f6b` · Fungrim entry ↗](https://fungrim.org/entry/4d1f6b)

---

$$\operatorname{HurwitzZeta}(3, 2)=\zeta(3)-1$$

**Symbols:** **HurwitzZeta** — Hurwitz zeta function.
Used by the Compute Engine for simplification.
[`4dd87c` · Fungrim entry ↗](https://fungrim.org/entry/4dd87c)

---

$$\operatorname{Li}_{s}(z)=\frac{\Gamma(1-s)}{(2\pi)^{1-s}}(\imaginaryI^{1-s}\operatorname{HurwitzZeta}(1-s, \frac{1}{2}+\frac{\ln(-z)}{2\pi\imaginaryI})+\imaginaryI^{s-1}\operatorname{HurwitzZeta}(1-s, \frac{1}{2}-\frac{\ln(-z)}{2\pi\imaginaryI}))$$

**Holds when** $s\in\mathbb{C}\land z\in\mathbb{C}\land z\notin\lbrace0, 1\rbrace\land s\notin\mathbb{N}$.
**Symbols:** **HurwitzZeta** — Hurwitz zeta function.
Used by the Compute Engine for simplification.
[`52ea5f` · Fungrim entry ↗](https://fungrim.org/entry/52ea5f)

---

$$\Gamma(z)=\sqrt{2\pi}\exponentialE^{\operatorname{HurwitzZeta}(0, z, 1)}$$

**Holds when** $z\in\mathbb{C}\setminus\mathbb{Z}_{\le0}$.
**Symbols:** **HurwitzZeta** — Hurwitz zeta function.
Used by the Compute Engine for simplification.
[`53026a` · Fungrim entry ↗](https://fungrim.org/entry/53026a)

---

$$\operatorname{HurwitzZeta}(1, a)=\tilde\infty$$

**Holds when** $a\in\mathbb{C}\setminus\mathbb{Z}_{\le0}$.
**Symbols:** **HurwitzZeta** — Hurwitz zeta function.
Used by the Compute Engine for simplification.
[`532f31` · Fungrim entry ↗](https://fungrim.org/entry/532f31)

---

$$\operatorname{HurwitzZeta}(2, 1)=\frac{\pi^2}{6}$$

**Symbols:** **HurwitzZeta** — Hurwitz zeta function.
Used by the Compute Engine for simplification.
[`575b8f` · Fungrim entry ↗](https://fungrim.org/entry/575b8f)

---

$$\operatorname{HurwitzZeta}(-n, a)=-\frac{\operatorname{BernoulliPolynomial}(n+1, a)}{n+1}$$

**Holds when** $n\in\mathbb{N}\land a\in\mathbb{C}$.
**Symbols:** **BernoulliPolynomial** — Bernoulli polynomial; **HurwitzZeta** — Hurwitz zeta function.
Used by the Compute Engine for simplification.
[`5bdba2` · Fungrim entry ↗](https://fungrim.org/entry/5bdba2)

---

$$\operatorname{HurwitzZeta}(2, a)=\operatorname{Hypergeometric3F2}(1, a, a, a+1, a+1, 1)/a^2$$

**Holds when** $a\in\mathbb{C}\setminus\mathbb{Z}_{\le0}$.
**Symbols:** **HurwitzZeta** — Hurwitz zeta function.
Used by the Compute Engine for simplification.
[`6419ac` · Fungrim entry ↗](https://fungrim.org/entry/6419ac)

---

$$\operatorname{HurwitzZeta}(s, \frac{1}{2}+n)=(2^{s}-1)\zeta(s)-2^{s}(\sum_{k=0}^{n-1}\frac{1}{(2k+1)^{s}})$$

**Holds when** $s\in\mathbb{C}\land n\in\mathbb{N}$.
**Symbols:** **HurwitzZeta** — Hurwitz zeta function.
Used by the Compute Engine for simplification.
[`6c3523` · Fungrim entry ↗](https://fungrim.org/entry/6c3523)

---

$$\operatorname{HurwitzZeta}(s, n)=\zeta(s)-(\sum_{k=1}^{n-1}\frac{1}{k^{s}})$$

**Holds when** $s\in\mathbb{C}\land n\in\mathbb{N}^*$.
**Symbols:** **HurwitzZeta** — Hurwitz zeta function.
Used by the Compute Engine for simplification.
[`6e69fc` · Fungrim entry ↗](https://fungrim.org/entry/6e69fc)

---

$$\operatorname{HurwitzZeta}(-n, 0)=-\frac{\operatorname{BernoulliB}(n+1)}{n+1}$$

**Holds when** $n\in\mathbb{N}$.
**Symbols:** **HurwitzZeta** — Hurwitz zeta function.
Used by the Compute Engine for simplification.
[`7dab87` · Fungrim entry ↗](https://fungrim.org/entry/7dab87)

---

$$(a\mapsto\operatorname{HurwitzZeta}(s, a))^{\prime}(a)=-(s\operatorname{HurwitzZeta}(s+1, a))$$

**Holds when** $s\in\mathbb{C}\land s\notin\lbrace0, 1\rbrace\land a\in\mathbb{C}\land\Re(a)\gt0$.
**Symbols:** **HurwitzZeta** — Hurwitz zeta function.
Used by the Compute Engine for simplification.
[`83065e` · Fungrim entry ↗](https://fungrim.org/entry/83065e)

---

$$\operatorname{HurwitzZeta}(n, a)=\frac{(-1)^{n}}{(n-1)!}\operatorname{PolyGamma}(n-1, a)$$

**Holds when** $n\in2..\infty\land a\in\mathbb{C}$.
**Symbols:** **HurwitzZeta** — Hurwitz zeta function.
Used by the Compute Engine for simplification.
[`84196a` · Fungrim entry ↗](https://fungrim.org/entry/84196a)

---

$$\operatorname{HurwitzZeta}(2, \frac{1}{2})=\frac{\pi^2}{2}$$

**Symbols:** **HurwitzZeta** — Hurwitz zeta function.
Used by the Compute Engine for simplification.
[`868061` · Fungrim entry ↗](https://fungrim.org/entry/868061)

---

$$\operatorname{HurwitzZeta}(s, \frac{1}{4})+\operatorname{HurwitzZeta}(s, \frac{3}{4})=2^{s}(2^{s}-1)\zeta(s)$$

**Holds when** $s\in\mathbb{C}\land s\ne1$.
**Symbols:** **HurwitzZeta** — Hurwitz zeta function.
Used by the Compute Engine for simplification.
[`8bbb6f` · Fungrim entry ↗](https://fungrim.org/entry/8bbb6f)

---

$$\operatorname{HurwitzZeta}(3, \frac{1}{2})=7\zeta(3)$$

**Symbols:** **HurwitzZeta** — Hurwitz zeta function.
Used by the Compute Engine for simplification.
[`9417f4` · Fungrim entry ↗](https://fungrim.org/entry/9417f4)

---

$$\operatorname{HurwitzZeta}(2, \frac{3}{4})=\pi^2-8\operatorname{G}$$

**Symbols:** **HurwitzZeta** — Hurwitz zeta function.
Used by the Compute Engine for simplification.
[`951f86` · Fungrim entry ↗](https://fungrim.org/entry/951f86)

---

$$\operatorname{HurwitzZeta}(s, a+N_{\mathrm{var}}, r)=\operatorname{HurwitzZeta}(s, a, r)+(-1)^{r+1}(\sum_{k=0}^{N_{\mathrm{var}}-1}\frac{\ln(a+k)^{r}}{(a+k)^{s}})$$

**Holds when** $s\in\mathbb{C}\land a\in\mathbb{C}\land s\ne1\land(a\notin\mathbb{Z}_{\le0}\lor\Re(s)\lt0)\land N_{\mathrm{var}}\in\mathbb{N}^*\land r\in\mathbb{N}$.
**Symbols:** **HurwitzZeta** — Hurwitz zeta function.
Used by the Compute Engine for simplification.
[`95e270` · Fungrim entry ↗](https://fungrim.org/entry/95e270)

---

$$\operatorname{HurwitzZeta}(2, 2)=\frac{\pi^2}{6}-1$$

**Symbols:** **HurwitzZeta** — Hurwitz zeta function.
Used by the Compute Engine for simplification.
[`ac8d3c` · Fungrim entry ↗](https://fungrim.org/entry/ac8d3c)

---

$$\operatorname{HurwitzZeta}(s, 1)=\zeta(s)$$

**Holds when** $s\in\mathbb{C}$.
**Symbols:** **HurwitzZeta** — Hurwitz zeta function.
Used by the Compute Engine for simplification.
[`af23f7` · Fungrim entry ↗](https://fungrim.org/entry/af23f7)

---

$$\operatorname{HurwitzZeta}(s, \frac{1}{2})=(2^{s}-1)\zeta(s)$$

**Holds when** $s\in\mathbb{C}$.
**Symbols:** **HurwitzZeta** — Hurwitz zeta function.
Used by the Compute Engine for simplification.
[`af7d3d` · Fungrim entry ↗](https://fungrim.org/entry/af7d3d)

---

$$\operatorname{HurwitzZeta}(3, \frac{3}{4})=28\zeta(3)-\pi^3$$

**Symbols:** **HurwitzZeta** — Hurwitz zeta function.
Used by the Compute Engine for simplification.
[`b347d3` · Fungrim entry ↗](https://fungrim.org/entry/b347d3)

---

$$\operatorname{HurwitzZeta}(3, 1)=\zeta(3)$$

**Symbols:** **HurwitzZeta** — Hurwitz zeta function.
Used by the Compute Engine for simplification.
[`b4ed44` · Fungrim entry ↗](https://fungrim.org/entry/b4ed44)

---

$$\operatorname{HurwitzZeta}(s, 2)=\zeta(s)-1$$

**Holds when** $s\in\mathbb{C}$.
**Symbols:** **HurwitzZeta** — Hurwitz zeta function.
Used by the Compute Engine for simplification.
[`b721b4` · Fungrim entry ↗](https://fungrim.org/entry/b721b4)

---

$$\operatorname{HurwitzZeta}(s, a+N_{\mathrm{var}})=\operatorname{HurwitzZeta}(s, a)-(\sum_{n=0}^{N_{\mathrm{var}}-1}\frac{1}{(n+a)^{s}})$$

**Holds when** $s\in\mathbb{C}\land a\in\mathbb{C}\land s\ne1\land(a\notin\mathbb{Z}_{\le0}\lor\Re(s)\lt0\lor s=0)\land N_{\mathrm{var}}\in\mathbb{N}^*$.
**Symbols:** **HurwitzZeta** — Hurwitz zeta function.
Used by the Compute Engine for simplification.
[`bed7ee` · Fungrim entry ↗](https://fungrim.org/entry/bed7ee)

---

$$\operatorname{HurwitzZeta}(s, \frac{3}{2})=(2^{s}-1)\zeta(s)-2^{s}$$

**Holds when** $s\in\mathbb{C}$.
**Symbols:** **HurwitzZeta** — Hurwitz zeta function.
Used by the Compute Engine for simplification.
[`c6d6e2` · Fungrim entry ↗](https://fungrim.org/entry/c6d6e2)

---

$$\operatorname{Apply}(\operatorname{Derivative}(s\mapsto\operatorname{HurwitzZeta}(s, a), r), s)=\operatorname{HurwitzZeta}(s, a, r)$$

**Holds when** $s\in\mathbb{C}\land s\ne1\land a\in\mathbb{C}\land\Re(a)\gt0\land r\in\mathbb{N}$.
**Symbols:** **HurwitzZeta** — Hurwitz zeta function.
Used by the Compute Engine for simplification.
[`d0d03b` · Fungrim entry ↗](https://fungrim.org/entry/d0d03b)

---

$$\operatorname{HurwitzZeta}(s, a)=(\sum_{k=0}^{N_{\mathrm{var}}-1}\frac{1}{(a+k)^{s}}+\frac{(a+N_{\mathrm{var}})^{1-s}}{s-1}+\frac{\frac{1}{2}+\sum_{k=1}^{M}(\operatorname{BernoulliB}(2k)/(2k)!)(\operatorname{RisingFactorial}(s, 2k-1)/(a+N_{\mathrm{var}})^{2k-1})}{(a+N_{\mathrm{var}})^{s}})-\int_{N_{\mathrm{var}}}^{\infty}\!\frac{\operatorname{BernoulliPolynomial}(2M, t-\lfloor t\rfloor)}{(2M)!}\frac{\operatorname{RisingFactorial}(s, 2M)}{(a+t)^{s+2M}}\, \differentialD t$$

**Holds when** $s\in\mathbb{C}\land s\ne1\land a\in\mathbb{C}\land N_{\mathrm{var}}\in\mathbb{N}^*\land M\in\mathbb{N}^*\land\Re(a+N_{\mathrm{var}})\gt0\land\Re((s+2M)-1)\gt0\land(a\notin\mathbb{Z}_{\le0}\lor\Re(s)\lt0\lor s=0)$.
**Symbols:** **BernoulliPolynomial** — Bernoulli polynomial; **HurwitzZeta** — Hurwitz zeta function; **RisingFactorial** — Rising factorial.
Used by the Compute Engine for simplification.
**Reference:** [dx.doi.org](http://dx.doi.org/10.1007/s11075-014-9893-1)
[`d25d10` · Fungrim entry ↗](https://fungrim.org/entry/d25d10)

---

$$\operatorname{HurwitzZeta}(0, a)=\frac{1}{2}-a$$

**Holds when** $a\in\mathbb{C}$.
**Symbols:** **HurwitzZeta** — Hurwitz zeta function.
Used by the Compute Engine for simplification.
[`d99808` · Fungrim entry ↗](https://fungrim.org/entry/d99808)

---

$$\operatorname{HurwitzZeta}(s, a)=\frac{\operatorname{HurwitzZeta}(s, \frac{a}{2})+\operatorname{HurwitzZeta}(s, \frac{a+1}{2})}{2^{s}}$$

**Holds when** $s\in\mathbb{C}\land a\in\mathbb{C}\land s\ne1\land\Re(a)\gt0$.
**Symbols:** **HurwitzZeta** — Hurwitz zeta function.
Used by the Compute Engine for simplification.
[`ebc49c` · Fungrim entry ↗](https://fungrim.org/entry/ebc49c)

---

$$\operatorname{HurwitzZeta}(s, a+1)=\operatorname{HurwitzZeta}(s, a)-\frac{1}{a^{s}}$$

**Holds when** $s\in\mathbb{C}\land a\in\mathbb{C}\land s\ne1\land(a\notin\mathbb{Z}_{\le0}\lor\Re(s)\lt0\lor s=0)$.
**Symbols:** **HurwitzZeta** — Hurwitz zeta function.
Used by the Compute Engine for simplification.
[`ed4f6f` · Fungrim entry ↗](https://fungrim.org/entry/ed4f6f)

---

$$\operatorname{HurwitzZeta}(3, \frac{1}{4})=28\zeta(3)+\pi^3$$

**Symbols:** **HurwitzZeta** — Hurwitz zeta function.
Used by the Compute Engine for simplification.
[`eda0f3` · Fungrim entry ↗](https://fungrim.org/entry/eda0f3)

---

$$\operatorname{HurwitzZeta}(3, \frac{5}{6})=91\zeta(3)-2\sqrt{3}\pi^3$$

**Symbols:** **HurwitzZeta** — Hurwitz zeta function.
Used by the Compute Engine for simplification.
[`edad97` · Fungrim entry ↗](https://fungrim.org/entry/edad97)

---

$$\operatorname{GammaLn}(z)=\operatorname{HurwitzZeta}(0, z, 1)+\frac{\ln(2\pi)}{2}$$

**Holds when** $z\in\mathbb{C}\setminus\mathbb{Z}_{\le0}$.
**Symbols:** **HurwitzZeta** — Hurwitz zeta function.
Used by the Compute Engine for simplification.
[`f3b870` · Fungrim entry ↗](https://fungrim.org/entry/f3b870)

---

$$\operatorname{HurwitzZeta}(s, 3)=\zeta(s)-1-\frac{1}{2^{s}}$$

**Holds when** $s\in\mathbb{C}$.
**Symbols:** **HurwitzZeta** — Hurwitz zeta function.
Used by the Compute Engine for simplification.
[`fc6fe0` · Fungrim entry ↗](https://fungrim.org/entry/fc6fe0)

---

## Multiple zeta values

$$\operatorname{MultiZetaValue}(3, 3)=\frac{1}{2}(\zeta(3)^2-\zeta(6))$$

**Symbols:** **MultiZetaValue** — Multiple zeta value (MZV).
Used by the Compute Engine for simplification.
[`3a5167` · Fungrim entry ↗](https://fungrim.org/entry/3a5167)

---

$$\operatorname{MultiZetaValue}(2, 2)=\frac{3}{4}\zeta(4)$$

**Symbols:** **MultiZetaValue** — Multiple zeta value (MZV).
Used by the Compute Engine for simplification.
[`62de01` · Fungrim entry ↗](https://fungrim.org/entry/62de01)

---

$$\operatorname{MultiZetaValue}(2, 3)=\frac{9}{2}\zeta(5)-2\zeta(2)\zeta(3)$$

**Symbols:** **MultiZetaValue** — Multiple zeta value (MZV).
Used by the Compute Engine for simplification.
[`856317` · Fungrim entry ↗](https://fungrim.org/entry/856317)

---

$$\operatorname{MultiZetaValue}(3, 2)=3\zeta(2)\zeta(3)-\frac{11}{2}\zeta(5)$$

**Symbols:** **MultiZetaValue** — Multiple zeta value (MZV).
Used by the Compute Engine for simplification.
[`a5e52e` · Fungrim entry ↗](https://fungrim.org/entry/a5e52e)

---

$$\operatorname{MultiZetaValue}(a, b)+\operatorname{MultiZetaValue}(b, a)=\zeta(a)\zeta(b)-\zeta(a+b)$$

**Holds when** $a\in2..\infty\land b\in2..\infty$.
**Symbols:** **MultiZetaValue** — Multiple zeta value (MZV).
Used by the Compute Engine for simplification.
[`da71d3` · Fungrim entry ↗](https://fungrim.org/entry/da71d3)

---

$$\operatorname{MultiZetaValue}(4, 2)=\zeta(3)^2-\frac{4}{3}\zeta(6)$$

**Symbols:** **MultiZetaValue** — Multiple zeta value (MZV).
Used by the Compute Engine for simplification.
[`ef2c71` · Fungrim entry ↗](https://fungrim.org/entry/ef2c71)

---

$$\operatorname{MultiZetaValue}(s, s)=\frac{1}{2}(\zeta(s)^2-\zeta(2s))$$

**Holds when** $s\in2..\infty$.
**Symbols:** **MultiZetaValue** — Multiple zeta value (MZV).
Used by the Compute Engine for simplification.
[`ef8b17` · Fungrim entry ↗](https://fungrim.org/entry/ef8b17)

---

## Riemann zeta function

$$\operatorname{KeiperLiLambda}(0)=0$$

**Symbols:** **KeiperLiLambda** — Keiper-Li coefficient.
Used by the Compute Engine for simplification.
[`081205` · Fungrim entry ↗](https://fungrim.org/entry/081205)

---

$$\operatorname{StieltjesGamma}(n, 1)=\operatorname{StieltjesGamma}(n)$$

**Holds when** $n\in\mathbb{N}$.
**Symbols:** **StieltjesGamma** — Stieltjes constant.
Used by the Compute Engine for simplification.
[`51206a` · Fungrim entry ↗](https://fungrim.org/entry/51206a)

---

$$\zeta(-n)=\frac{(-1)^{n}\operatorname{BernoulliB}(n+1)}{n+1}$$

**Holds when** $n\in\mathbb{Z}\land n\ge0$.
Used by the Compute Engine for simplification.
[`51fd98` · Fungrim entry ↗](https://fungrim.org/entry/51fd98)

---

$$\operatorname{RiemannZetaZero}(-n)=\overline{\operatorname{RiemannZetaZero}(n)}$$

**Holds when** $n\in\mathbb{Z}\land n\ne0$.
**Symbols:** **RiemannZetaZero** — Nontrivial zero of the Riemann zeta function.
Used by the Compute Engine for simplification.
[`60c2ec` · Fungrim entry ↗](https://fungrim.org/entry/60c2ec)

---

$$\operatorname{HurwitzZeta}(s, a)=\frac{1}{s-1}+\sum_{n=0}^{\infty}\frac{(-1)^{n}}{n!}\operatorname{StieltjesGamma}(n, a)(s-1)^{n}$$

**Holds when** $s\in\mathbb{C}\land a\in\mathbb{C}\land a\notin\mathbb{Z}_{\le0}$.
**Symbols:** **HurwitzZeta** — Hurwitz zeta function; **StieltjesGamma** — Stieltjes constant.
Used by the Compute Engine for simplification.
[`60c6da` · Fungrim entry ↗](https://fungrim.org/entry/60c6da)

---

$$\operatorname{StieltjesGamma}(n, a+1)=\operatorname{StieltjesGamma}(n, a)-\frac{\ln(a)^{n}}{a}$$

**Holds when** $n\in\mathbb{N}\land a\in\mathbb{C}\land a\notin\mathbb{Z}_{\le0}$.
**Symbols:** **StieltjesGamma** — Stieltjes constant.
Used by the Compute Engine for simplification.
[`687b4d` · Fungrim entry ↗](https://fungrim.org/entry/687b4d)

---

$$\zeta(\overline{s})=\overline{\zeta(s)}$$

**Holds when** $s\in\mathbb{C}\land s\ne1$.
Used by the Compute Engine for expansion.
[`69348a` · Fungrim entry ↗](https://fungrim.org/entry/69348a)

---

$$\operatorname{StieltjesGamma}(1, \frac{1}{2})=\operatorname{StieltjesGamma}(1)-2\operatorname{EulerGamma}\ln(2)-\ln(2)^2$$

**Symbols:** **StieltjesGamma** — Stieltjes constant.
Used by the Compute Engine for simplification.
[`70a705` · Fungrim entry ↗](https://fungrim.org/entry/70a705)

---

$$\zeta(2n)=\frac{(-1)^{n+1}\operatorname{BernoulliB}(2n)(2\pi)^{2n}}{2(2n)!}$$

**Holds when** $n\in\mathbb{Z}\land n\ge1$.
Used by the Compute Engine for simplification.
[`72ccda` · Fungrim entry ↗](https://fungrim.org/entry/72ccda)

---

$$\zeta(s)=(\sum_{k=1}^{N_{\mathrm{var}}-1}\frac{1}{k^{s}}+\frac{N_{\mathrm{var}}^{1-s}}{s-1}+\frac{\frac{1}{2}+\sum_{k=1}^{M}(\operatorname{BernoulliB}(2k)/(2k)!)(\operatorname{RisingFactorial}(s, 2k-1)/N_{\mathrm{var}}^{2k-1})}{N_{\mathrm{var}}^{s}})-\int_{N_{\mathrm{var}}}^{\infty}\!\frac{\operatorname{BernoulliPolynomial}(2M, t-\lfloor t\rfloor)}{(2M)!}\frac{\operatorname{RisingFactorial}(s, 2M)}{t^{s+2M}}\, \differentialD t$$

**Holds when** $s\in\mathbb{C}\land s\ne1\land N_{\mathrm{var}}\in\mathbb{Z}\land M\in\mathbb{Z}\land\Re((s+2M)-1)\gt0\land N_{\mathrm{var}}\ge1\land M\ge1$.
**Symbols:** **BernoulliPolynomial** — Bernoulli polynomial; **RisingFactorial** — Rising factorial.
Used by the Compute Engine for simplification.
**References:**
- F. Johansson (2015), Rigorous high-precision computation of the Hurwitz zeta function and its derivatives, Numerical Algorithms 69:253, DOI: 10.1007/s11075-014-9893-1
- F. W. J. Olver, Asymptotics and Special Functions, AK Peters, 1997. Chapter 8.
[`792f7b` · Fungrim entry ↗](https://fungrim.org/entry/792f7b)

---

$$\operatorname{StieltjesGamma}(0, 1)=\operatorname{StieltjesGamma}(0)=\operatorname{EulerGamma}$$

**Symbols:** **StieltjesGamma** — Stieltjes constant.
Used by the Compute Engine for simplification.
[`8ae153` · Fungrim entry ↗](https://fungrim.org/entry/8ae153)

---

$$\zeta(2)=\frac{\pi^2}{6}$$

Used by the Compute Engine for simplification.
[`a01b6e` · Fungrim entry ↗](https://fungrim.org/entry/a01b6e)

---

$$\zeta(s)=\frac{1}{s-1}+\sum_{n=0}^{\infty}\frac{(-1)^{n}}{n!}\operatorname{StieltjesGamma}(n)(s-1)^{n}$$

**Holds when** $s\in\mathbb{C}$.
**Symbols:** **StieltjesGamma** — Stieltjes constant.
Used by the Compute Engine for simplification.
[`b1a2e1` · Fungrim entry ↗](https://fungrim.org/entry/b1a2e1)

---

$$\operatorname{StieltjesGamma}(0, a)=-\operatorname{Digamma}(a)$$

**Holds when** $a\in\mathbb{C}\land a\notin\mathbb{Z}_{\le0}$.
**Symbols:** **StieltjesGamma** — Stieltjes constant.
Used by the Compute Engine for expansion.
[`b6808d` · Fungrim entry ↗](https://fungrim.org/entry/b6808d)

---

$$\operatorname{KeiperLiLambda}(1)=(\frac{\operatorname{EulerGamma}}{2}+1)-\frac{\ln(4\pi)}{2}$$

**Symbols:** **KeiperLiLambda** — Keiper-Li coefficient.
Used by the Compute Engine for simplification.
[`d8d820` · Fungrim entry ↗](https://fungrim.org/entry/d8d820)

---

$$\operatorname{KeiperLiLambda}(n)=\frac{1}{n!}\operatorname{Apply}(\operatorname{Derivative}(s\mapsto\ln(2\operatorname{RiemannXi}(s/(s-1))), n), 0)$$

**Holds when** $n\in\mathbb{N}$.
**Symbols:** **KeiperLiLambda** — Keiper-Li coefficient.
Used by the Compute Engine for simplification.
[`fcab61` · Fungrim entry ↗](https://fungrim.org/entry/fcab61)

---

$$\zeta(-2n)=0$$

**Holds when** $n\in\mathbb{N}^*$.
Used by the Compute Engine for simplification.
`zeta-trivial-zeros` · _curated identity (not in the upstream Fungrim corpus)_

---
