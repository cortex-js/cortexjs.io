---
title: Fungrim Identities — Orthogonal polynomials
slug: /compute-engine/reference/fungrim-orthogonal-polynomials/
---

# Orthogonal polynomials

Part of the [Fungrim Identities](/compute-engine/reference/fungrim/) reference — **78 identities** for orthogonal polynomials.

:::info[Generated reference]
This page is generated from the compiled Fungrim artifact by `scripts/fungrim/gen-reference-doc.ts` (upstream snapshot `6d46503fddb5`, translator `grim2mathjson 0.1.0`). Do not edit it by hand. The corpus is MIT-licensed; see `data/fungrim/LICENSE`.
:::

## Contents

- [Chebyshev polynomials](#chebyshev-polynomials) (55)
- [Gaussian quadrature](#gaussian-quadrature) (1)
- [Legendre polynomials](#legendre-polynomials) (22)

## Chebyshev polynomials

$$(x\mapsto\operatorname{ChebyshevT}(n, x))^{\doubleprime}(x)=\frac{n\times(n\operatorname{ChebyshevT}(n, x)-x\operatorname{ChebyshevU}(n-1, x))}{x^2-1}$$

**Holds when** $n\in\mathbb{Z}\land x\in\mathbb{C}\setminus\lbrace-1, 1\rbrace$.
**Symbols:** **ChebyshevT** — Chebyshev polynomial of the first kind; **ChebyshevU** — Chebyshev polynomial of the second kind.
Used by the Compute Engine for simplification.
[`05fe07` · Fungrim entry ↗](https://fungrim.org/entry/05fe07)

---

$$\operatorname{ChebyshevT}(n, x)=\frac{1}{2}(\operatorname{ChebyshevU}(n, x)-\operatorname{ChebyshevU}(n-2, x))$$

**Holds when** $n\in\mathbb{Z}\land x\in\mathbb{C}$.
**Symbols:** **ChebyshevT** — Chebyshev polynomial of the first kind; **ChebyshevU** — Chebyshev polynomial of the second kind.
Used by the Compute Engine for simplification.
[`0649c9` · Fungrim entry ↗](https://fungrim.org/entry/0649c9)

---

$$\operatorname{ChebyshevT}(n, x)=\frac{1}{2}((x+\sqrt{x^2-1})^{n}+(x-\sqrt{x^2-1})^{n})$$

**Holds when** $n\in\mathbb{Z}\land x\in\mathbb{C}$.
**Symbols:** **ChebyshevT** — Chebyshev polynomial of the first kind.
Used by the Compute Engine for simplification.
[`0cbe75` · Fungrim entry ↗](https://fungrim.org/entry/0cbe75)

---

$$(1-x^2)(x\mapsto c_1\operatorname{ChebyshevT}(n, x)+c_2\operatorname{ChebyshevU}(n-1, x)\sqrt{1-x^2})^{\doubleprime}(x)-x\times(x\mapsto c_1\operatorname{ChebyshevT}(n, x)+c_2\operatorname{ChebyshevU}(n-1, x)\sqrt{1-x^2})^{\prime}(x)+n^2(c_1\operatorname{ChebyshevT}(n, x)+c_2\operatorname{ChebyshevU}(n-1, x)\sqrt{1-x^2})=0$$

**Holds when** $n\in\mathbb{Z}\land x\in\mathbb{C}\land c_1\in\mathbb{C}\land c_2\in\mathbb{C}\land(c_2=0\lor x\notin\lparen-\infty, 1\rbrack\cup\lbrack1, \infty\rparen)$.
**Symbols:** **ChebyshevT** — Chebyshev polynomial of the first kind; **ChebyshevU** — Chebyshev polynomial of the second kind.
Used by the Compute Engine for simplification.
[`0ed026` · Fungrim entry ↗](https://fungrim.org/entry/0ed026)

---

$$\operatorname{Apply}(\operatorname{Derivative}(x\mapsto\operatorname{ChebyshevT}(n, x), r), x)=\frac{\operatorname{RisingFactorial}(n, r)\operatorname{RisingFactorial}(n-r+1, r)}{(2r-1)!!}\operatorname{Hypergeometric2F1}(r+n, r-n, \frac{1}{2}+r, \frac{1-x}{2})$$

**Holds when** $n\in\mathbb{Z}\land r\in\mathbb{N}\land x\in\mathbb{C}\land(r\le n\lor x\ne-1)$.
**Symbols:** **ChebyshevT** — Chebyshev polynomial of the first kind; **RisingFactorial** — Rising factorial.
Used by the Compute Engine for simplification.
[`12ce84` · Fungrim entry ↗](https://fungrim.org/entry/12ce84)

---

$$(x\mapsto\operatorname{ChebyshevT}(n, x))^{\prime}(x)=n\operatorname{ChebyshevU}(n-1, x)$$

**Holds when** $n\in\mathbb{Z}\land x\in\mathbb{C}$.
**Symbols:** **ChebyshevT** — Chebyshev polynomial of the first kind; **ChebyshevU** — Chebyshev polynomial of the second kind.
Used by the Compute Engine for simplification.
[`1a0d11` · Fungrim entry ↗](https://fungrim.org/entry/1a0d11)

---

$$\operatorname{ChebyshevT}(n, -1)=(-1)^{n}$$

**Holds when** $n\in\mathbb{Z}$.
**Symbols:** **ChebyshevT** — Chebyshev polynomial of the first kind.
Used by the Compute Engine for simplification.
[`2760e7` · Fungrim entry ↗](https://fungrim.org/entry/2760e7)

---

$$\operatorname{ChebyshevU}(2n, 0)=(-1)^{n}$$

**Holds when** $n\in\mathbb{Z}$.
**Symbols:** **ChebyshevU** — Chebyshev polynomial of the second kind.
Used by the Compute Engine for simplification.
[`2a5337` · Fungrim entry ↗](https://fungrim.org/entry/2a5337)

---

$$\operatorname{ChebyshevT}(n, x)=\cosh(n\mathrm{arcosh}(x))$$

**Holds when** $n\in\mathbb{Z}\land x\in\mathbb{C}$.
**Symbols:** **ChebyshevT** — Chebyshev polynomial of the first kind.
Used by the Compute Engine for simplification.
[`2fc479` · Fungrim entry ↗](https://fungrim.org/entry/2fc479)

---

$$\operatorname{ChebyshevU}(n, x)=2x\operatorname{ChebyshevU}(n+1, x)-\operatorname{ChebyshevU}(n+2, x)$$

**Holds when** $n\in\mathbb{Z}\land x\in\mathbb{C}$.
**Symbols:** **ChebyshevU** — Chebyshev polynomial of the second kind.
Used by the Compute Engine for simplification.
[`303204` · Fungrim entry ↗](https://fungrim.org/entry/303204)

---

$$(1-x^2)(x\mapsto c_1\operatorname{ChebyshevU}(n, x)+c_2\times(\operatorname{ChebyshevT}(n+1, x)/(1-x^2)^{1/2}))^{\doubleprime}(x)-3x\times(x\mapsto c_1\operatorname{ChebyshevU}(n, x)+c_2\times(\operatorname{ChebyshevT}(n+1, x)/(1-x^2)^{1/2}))^{\prime}(x)+n\times(n+2)(c_1\operatorname{ChebyshevU}(n, x)+c_2\frac{\operatorname{ChebyshevT}(n+1, x)}{\sqrt{1-x^2}})=0$$

**Holds when** $n\in\mathbb{Z}\land x\in\mathbb{C}\land c_1\in\mathbb{C}\land c_2\in\mathbb{C}\land(c_2=0\lor x\notin\lparen-\infty, 1\rbrack\cup\lbrack1, \infty\rparen)\land x\notin\lbrace-1, 1\rbrace$.
**Symbols:** **ChebyshevT** — Chebyshev polynomial of the first kind; **ChebyshevU** — Chebyshev polynomial of the second kind.
Used by the Compute Engine for simplification.
[`30b67b` · Fungrim entry ↗](https://fungrim.org/entry/30b67b)

---

$$(x\mapsto\operatorname{ChebyshevU}(n, x))^{\prime}(x)=\frac{(n+1)\operatorname{ChebyshevT}(n+1, x)-x\operatorname{ChebyshevU}(n, x)}{x^2-1}$$

**Holds when** $n\in\mathbb{Z}\land x\in\mathbb{C}\setminus\lbrace-1, 1\rbrace$.
**Symbols:** **ChebyshevT** — Chebyshev polynomial of the first kind; **ChebyshevU** — Chebyshev polynomial of the second kind.
Used by the Compute Engine for simplification.
[`35e13b` · Fungrim entry ↗](https://fungrim.org/entry/35e13b)

---

$$\operatorname{ChebyshevT}(n, x)=\operatorname{Hypergeometric2F1}(-n, n, \frac{1}{2}, \frac{1-x}{2})$$

**Holds when** $n\in\mathbb{Z}\land x\in\mathbb{C}$.
**Symbols:** **ChebyshevT** — Chebyshev polynomial of the first kind.
Used by the Compute Engine for simplification.
[`382679` · Fungrim entry ↗](https://fungrim.org/entry/382679)

---

$$\operatorname{ChebyshevT}(2n+1, 0)=0$$

**Holds when** $n\in\mathbb{Z}$.
**Symbols:** **ChebyshevT** — Chebyshev polynomial of the first kind.
Used by the Compute Engine for simplification.
[`42102c` · Fungrim entry ↗](https://fungrim.org/entry/42102c)

---

$$\operatorname{ChebyshevT}(n, x)^2-(x^2-1)\operatorname{ChebyshevU}(n-1, x)^2=1$$

**Holds when** $n\in\mathbb{Z}\land x\in\mathbb{C}$.
**Symbols:** **ChebyshevT** — Chebyshev polynomial of the first kind; **ChebyshevU** — Chebyshev polynomial of the second kind.
Used by the Compute Engine for simplification.
[`42eb01` · Fungrim entry ↗](https://fungrim.org/entry/42eb01)

---

$$\operatorname{ChebyshevU}(0, x)=1$$

**Holds when** $x\in\mathbb{C}$.
**Symbols:** **ChebyshevU** — Chebyshev polynomial of the second kind.
Used by the Compute Engine for simplification.
[`48765b` · Fungrim entry ↗](https://fungrim.org/entry/48765b)

---

$$\operatorname{ChebyshevT}(2n, x)=2\operatorname{ChebyshevT}(n, x)^2-1$$

**Holds when** $n\in\mathbb{Z}\land x\in\mathbb{C}$.
**Symbols:** **ChebyshevT** — Chebyshev polynomial of the first kind.
Used by the Compute Engine for simplification.
[`4b83c6` · Fungrim entry ↗](https://fungrim.org/entry/4b83c6)

---

$$\operatorname{ChebyshevU}(n-1, \cos(x))\sin(x)=\sin(nx)$$

**Holds when** $n\in\mathbb{Z}\land x\in\mathbb{C}$.
**Symbols:** **ChebyshevU** — Chebyshev polynomial of the second kind.
Used by the Compute Engine for simplification.
[`4c7aeb` · Fungrim entry ↗](https://fungrim.org/entry/4c7aeb)

---

$$\operatorname{ChebyshevT}(n, \frac{x+\frac{1}{x}}{2})=\frac{1}{2}(x^{n}+x^{-n})$$

**Holds when** $n\in\mathbb{Z}\land x\in\mathbb{C}\setminus\lbrace0\rbrace$.
**Symbols:** **ChebyshevT** — Chebyshev polynomial of the first kind.
Used by the Compute Engine for expansion.
[`5bd0ec` · Fungrim entry ↗](https://fungrim.org/entry/5bd0ec)

---

$$\operatorname{ChebyshevU}(2n, x)=\operatorname{ChebyshevU}(n, 2x^2-1)+\operatorname{ChebyshevU}(n-1, 2x^2-1)$$

**Holds when** $n\in\mathbb{Z}\land x\in\mathbb{C}$.
**Symbols:** **ChebyshevU** — Chebyshev polynomial of the second kind.
Used by the Compute Engine for simplification.
[`5f09f4` · Fungrim entry ↗](https://fungrim.org/entry/5f09f4)

---

$$\operatorname{ChebyshevU}(n-1, x)\sqrt{x^2-1}=\frac{1}{2}((x+\sqrt{x^2-1})^{n}-(x-\sqrt{x^2-1})^{n})$$

**Holds when** $n\in\mathbb{Z}\land x\in\mathbb{C}$.
**Symbols:** **ChebyshevU** — Chebyshev polynomial of the second kind.
Used by the Compute Engine for simplification.
[`61375f` · Fungrim entry ↗](https://fungrim.org/entry/61375f)

---

$$\operatorname{Apply}(\operatorname{Derivative}(x\mapsto\operatorname{ChebyshevT}(n, x), r), x)=\frac{\sqrt{\pi}}{(x-1)^{r}}\operatorname{Hypergeometric3F2Regularized}(1, -n, n, \frac{1}{2}, 1-r, \frac{1-x}{2})$$

**Holds when** $n\in\mathbb{Z}\land r\in\mathbb{N}\land x\in\mathbb{C}\setminus\lbrace-1, 1\rbrace$.
**Symbols:** **ChebyshevT** — Chebyshev polynomial of the first kind.
Used by the Compute Engine for expansion.
**Reference:** [functions.wolfram.com](http://functions.wolfram.com/Polynomials/ChebyshevT/20/02/01/0002/)
[`6582c4` · Fungrim entry ↗](https://fungrim.org/entry/6582c4)

---

$$\operatorname{ChebyshevT}(n, -x)=(-1)^{n}\operatorname{ChebyshevT}(n, x)$$

**Holds when** $n\in\mathbb{Z}\land x\in\mathbb{C}$.
**Symbols:** **ChebyshevT** — Chebyshev polynomial of the first kind.
Used by the Compute Engine for simplification.
[`6a24ab` · Fungrim entry ↗](https://fungrim.org/entry/6a24ab)

---

$$\operatorname{ChebyshevU}(1, x)=2x$$

**Holds when** $x\in\mathbb{C}$.
**Symbols:** **ChebyshevU** — Chebyshev polynomial of the second kind.
Used by the Compute Engine for simplification.
[`75eacb` · Fungrim entry ↗](https://fungrim.org/entry/75eacb)

---

$$\operatorname{ChebyshevU}(-n, x)=-\operatorname{ChebyshevU}(n-2, x)$$

**Holds when** $n\in\mathbb{Z}\land x\in\mathbb{C}$.
**Symbols:** **ChebyshevU** — Chebyshev polynomial of the second kind.
Used by the Compute Engine for simplification.
[`78f5bb` · Fungrim entry ↗](https://fungrim.org/entry/78f5bb)

---

$$\operatorname{ChebyshevT}(n, x)=x\operatorname{ChebyshevT}(n-1, x)-(1-x^2)\operatorname{ChebyshevU}(n-2, x)$$

**Holds when** $n\in\mathbb{Z}\land x\in\mathbb{C}$.
**Symbols:** **ChebyshevT** — Chebyshev polynomial of the first kind; **ChebyshevU** — Chebyshev polynomial of the second kind.
Used by the Compute Engine for simplification.
[`7b2c26` · Fungrim entry ↗](https://fungrim.org/entry/7b2c26)

---

$$\operatorname{ChebyshevU}(2n+1, 0)=0$$

**Holds when** $n\in\mathbb{Z}$.
**Symbols:** **ChebyshevU** — Chebyshev polynomial of the second kind.
Used by the Compute Engine for simplification.
[`7d111e` · Fungrim entry ↗](https://fungrim.org/entry/7d111e)

---

$$\operatorname{ChebyshevT}(m, \operatorname{ChebyshevT}(n, x))=\operatorname{ChebyshevT}(mn, x)$$

**Holds when** $m\in\mathbb{Z}\land n\in\mathbb{Z}\land x\in\mathbb{C}$.
**Symbols:** **ChebyshevT** — Chebyshev polynomial of the first kind.
Used by the Compute Engine for simplification.
[`7e882c` · Fungrim entry ↗](https://fungrim.org/entry/7e882c)

---

$$\operatorname{ChebyshevT}(2n, x)=\operatorname{ChebyshevT}(n, 2x^2-1)$$

**Holds when** $n\in\mathbb{Z}\land x\in\mathbb{C}$.
**Symbols:** **ChebyshevT** — Chebyshev polynomial of the first kind.
Used by the Compute Engine for simplification.
[`82288c` · Fungrim entry ↗](https://fungrim.org/entry/82288c)

---

$$\operatorname{ChebyshevT}(n, x)=\operatorname{ChebyshevU}(n, x)-x\operatorname{ChebyshevU}(n-1, x)$$

**Holds when** $n\in\mathbb{Z}\land x\in\mathbb{C}$.
**Symbols:** **ChebyshevT** — Chebyshev polynomial of the first kind; **ChebyshevU** — Chebyshev polynomial of the second kind.
Used by the Compute Engine for simplification.
[`844561` · Fungrim entry ↗](https://fungrim.org/entry/844561)

---

$$\operatorname{ChebyshevU}(n, -x)=(-1)^{n}\operatorname{ChebyshevU}(n, x)$$

**Holds when** $n\in\mathbb{Z}\land x\in\mathbb{C}$.
**Symbols:** **ChebyshevU** — Chebyshev polynomial of the second kind.
Used by the Compute Engine for simplification.
[`88aeb6` · Fungrim entry ↗](https://fungrim.org/entry/88aeb6)

---

$$\operatorname{ChebyshevT}(n, x)=2x\operatorname{ChebyshevT}(n+1, x)-\operatorname{ChebyshevT}(n+2, x)$$

**Holds when** $n\in\mathbb{Z}\land x\in\mathbb{C}$.
**Symbols:** **ChebyshevT** — Chebyshev polynomial of the first kind.
Used by the Compute Engine for simplification.
[`8a785a` · Fungrim entry ↗](https://fungrim.org/entry/8a785a)

---

$$\operatorname{ChebyshevU}(-1, x)=0$$

**Holds when** $x\in\mathbb{C}$.
**Symbols:** **ChebyshevU** — Chebyshev polynomial of the second kind.
Used by the Compute Engine for simplification.
[`9001e6` · Fungrim entry ↗](https://fungrim.org/entry/9001e6)

---

$$\operatorname{ChebyshevT}(-n, x)=\operatorname{ChebyshevT}(n, x)$$

**Holds when** $n\in\mathbb{Z}\land x\in\mathbb{C}$.
**Symbols:** **ChebyshevT** — Chebyshev polynomial of the first kind.
Used by the Compute Engine for simplification.
[`9093a3` · Fungrim entry ↗](https://fungrim.org/entry/9093a3)

---

$$\operatorname{ChebyshevT}(2n+1, \sin(x))=(-1)^{n}\sin((2n+1)x)$$

**Holds when** $n\in\mathbb{Z}\land x\in\mathbb{C}$.
**Symbols:** **ChebyshevT** — Chebyshev polynomial of the first kind.
Used by the Compute Engine for simplification.
[`9789ee` · Fungrim entry ↗](https://fungrim.org/entry/9789ee)

---

$$\operatorname{Apply}(\operatorname{Derivative}(x\mapsto\operatorname{ChebyshevU}(n, x), r), x)=\frac{\operatorname{RisingFactorial}(n+1, r+1)\operatorname{RisingFactorial}(n-r+1, r)}{(2r+1)!!}\operatorname{Hypergeometric2F1}(r+n+2, r-n, \frac{3}{2}+r, \frac{1-x}{2})$$

**Holds when** $n\in\mathbb{Z}\land r\in\mathbb{N}\land x\in\mathbb{C}\land(r\le n\lor x\ne-1)$.
**Symbols:** **ChebyshevU** — Chebyshev polynomial of the second kind; **RisingFactorial** — Rising factorial.
Used by the Compute Engine for simplification.
[`9d66de` · Fungrim entry ↗](https://fungrim.org/entry/9d66de)

---

$$\operatorname{ChebyshevT}(2n, 0)=(-1)^{n}$$

**Holds when** $n\in\mathbb{Z}$.
**Symbols:** **ChebyshevT** — Chebyshev polynomial of the first kind.
Used by the Compute Engine for simplification.
[`a46d91` · Fungrim entry ↗](https://fungrim.org/entry/a46d91)

---

$$\operatorname{Apply}(\operatorname{Derivative}(x\mapsto\operatorname{ChebyshevT}(n, x), r), 1)=\frac{\operatorname{RisingFactorial}(n, r)\operatorname{RisingFactorial}(n-r+1, r)}{(2r-1)!!}$$

**Holds when** $n\in\mathbb{Z}\land r\in\mathbb{N}$.
**Symbols:** **ChebyshevT** — Chebyshev polynomial of the first kind; **RisingFactorial** — Rising factorial.
Used by the Compute Engine for simplification.
[`a68f0e` · Fungrim entry ↗](https://fungrim.org/entry/a68f0e)

---

$$\operatorname{Apply}(\operatorname{Derivative}(x\mapsto\operatorname{ChebyshevU}(n, x), r), 1)=\frac{\operatorname{RisingFactorial}(n+1, r+1)\operatorname{RisingFactorial}(n-r+1, r)}{(2r+1)!!}$$

**Holds when** $n\in\mathbb{Z}\land r\in\mathbb{N}$.
**Symbols:** **ChebyshevU** — Chebyshev polynomial of the second kind; **RisingFactorial** — Rising factorial.
Used by the Compute Engine for simplification.
[`b6b014` · Fungrim entry ↗](https://fungrim.org/entry/b6b014)

---

$$\operatorname{ChebyshevU}(n-1, x)\sqrt{1-x^2}=\sin(n\arccos(x))$$

**Holds when** $n\in\mathbb{Z}\land x\in\mathbb{C}$.
**Symbols:** **ChebyshevU** — Chebyshev polynomial of the second kind.
Used by the Compute Engine for simplification.
[`b8fdcd` · Fungrim entry ↗](https://fungrim.org/entry/b8fdcd)

---

$$\operatorname{ChebyshevT}(1, x)=x$$

**Holds when** $x\in\mathbb{C}$.
**Symbols:** **ChebyshevT** — Chebyshev polynomial of the first kind.
Used by the Compute Engine for simplification.
[`be5652` · Fungrim entry ↗](https://fungrim.org/entry/be5652)

---

$$\operatorname{ChebyshevU}(n, -1)=(-1)^{n}(n+1)$$

**Holds when** $n\in\mathbb{Z}$.
**Symbols:** **ChebyshevU** — Chebyshev polynomial of the second kind.
Used by the Compute Engine for expansion.
[`be9a45` · Fungrim entry ↗](https://fungrim.org/entry/be9a45)

---

$$\operatorname{ChebyshevT}(0, x)=1$$

**Holds when** $x\in\mathbb{C}$.
**Symbols:** **ChebyshevT** — Chebyshev polynomial of the first kind.
Used by the Compute Engine for simplification.
[`c76e72` · Fungrim entry ↗](https://fungrim.org/entry/c76e72)

---

$$\operatorname{ChebyshevU}(n, x)=x\operatorname{ChebyshevU}(n-1, x)+\operatorname{ChebyshevT}(n, x)$$

**Holds when** $n\in\mathbb{Z}\land x\in\mathbb{C}$.
**Symbols:** **ChebyshevT** — Chebyshev polynomial of the first kind; **ChebyshevU** — Chebyshev polynomial of the second kind.
Used by the Compute Engine for simplification.
[`ce5e03` · Fungrim entry ↗](https://fungrim.org/entry/ce5e03)

---

$$\operatorname{ChebyshevU}(n, x)=(n+1)\operatorname{Hypergeometric2F1}(-n, n+2, \frac{3}{2}, \frac{1-x}{2})$$

**Holds when** $n\in\mathbb{Z}\land x\in\mathbb{C}$.
**Symbols:** **ChebyshevU** — Chebyshev polynomial of the second kind.
Used by the Compute Engine for simplification.
[`ce9a39` · Fungrim entry ↗](https://fungrim.org/entry/ce9a39)

---

$$\operatorname{ChebyshevU}(n, x)=2x\operatorname{ChebyshevU}(n-1, x)-\operatorname{ChebyshevU}(n-2, x)$$

**Holds when** $n\in\mathbb{Z}\land x\in\mathbb{C}$.
**Symbols:** **ChebyshevU** — Chebyshev polynomial of the second kind.
Used by the Compute Engine for simplification.
[`d1ef91` · Fungrim entry ↗](https://fungrim.org/entry/d1ef91)

---

$$\operatorname{ChebyshevT}(2n+1, x)=2\operatorname{ChebyshevT}(n+1, x)\operatorname{ChebyshevT}(n, x)-x$$

**Holds when** $n\in\mathbb{Z}\land x\in\mathbb{C}$.
**Symbols:** **ChebyshevT** — Chebyshev polynomial of the first kind.
Used by the Compute Engine for simplification.
[`de0968` · Fungrim entry ↗](https://fungrim.org/entry/de0968)

---

$$\operatorname{ChebyshevU}(n, 1)=n+1$$

**Holds when** $n\in\mathbb{Z}$.
**Symbols:** **ChebyshevU** — Chebyshev polynomial of the second kind.
Used by the Compute Engine for simplification.
[`e03fa4` · Fungrim entry ↗](https://fungrim.org/entry/e03fa4)

---

$$\operatorname{Apply}(\operatorname{Derivative}(x\mapsto\operatorname{ChebyshevU}(n, x), r), x)=\frac{\sqrt{\pi}(n+1)}{2(x-1)^{r}}\operatorname{Hypergeometric3F2Regularized}(1, -n, n+2, \frac{3}{2}, 1-r, \frac{1-x}{2})$$

**Holds when** $n\in\mathbb{Z}\land r\in\mathbb{N}\land x\in\mathbb{C}\setminus\lbrace-1, 1\rbrace$.
**Symbols:** **ChebyshevU** — Chebyshev polynomial of the second kind.
Used by the Compute Engine for simplification.
**Reference:** [functions.wolfram.com](http://functions.wolfram.com/Polynomials/ChebyshevU/20/02/01/0002/)
[`e1797b` · Fungrim entry ↗](https://fungrim.org/entry/e1797b)

---

$$\operatorname{ChebyshevT}(m, x)\operatorname{ChebyshevT}(n, x)=\frac{1}{2}(\operatorname{ChebyshevT}(m+n, x)+\operatorname{ChebyshevT}(\left|m-n\right|, x))$$

**Holds when** $m\in\mathbb{Z}\land n\in\mathbb{Z}\land x\in\mathbb{C}$.
**Symbols:** **ChebyshevT** — Chebyshev polynomial of the first kind.
Used by the Compute Engine for simplification.
[`ed5222` · Fungrim entry ↗](https://fungrim.org/entry/ed5222)

---

$$\operatorname{ChebyshevT}(n, \cos(x))=\cos(nx)$$

**Holds when** $n\in\mathbb{Z}\land x\in\mathbb{C}$.
**Symbols:** **ChebyshevT** — Chebyshev polynomial of the first kind.
Used by the Compute Engine for simplification.
[`f4b3fa` · Fungrim entry ↗](https://fungrim.org/entry/f4b3fa)

---

$$\operatorname{ChebyshevT}(n, x)=2x\operatorname{ChebyshevT}(n-1, x)-\operatorname{ChebyshevT}(n-2, x)$$

**Holds when** $n\in\mathbb{Z}\land x\in\mathbb{C}$.
**Symbols:** **ChebyshevT** — Chebyshev polynomial of the first kind.
Used by the Compute Engine for simplification.
[`faeed9` · Fungrim entry ↗](https://fungrim.org/entry/faeed9)

---

$$\operatorname{ChebyshevT}(n, 1)=1$$

**Holds when** $n\in\mathbb{Z}$.
**Symbols:** **ChebyshevT** — Chebyshev polynomial of the first kind.
Used by the Compute Engine for simplification.
[`fc5d42` · Fungrim entry ↗](https://fungrim.org/entry/fc5d42)

---

$$\operatorname{ChebyshevT}(n, x)=\cos(n\arccos(x))$$

**Holds when** $n\in\mathbb{Z}\land x\in\mathbb{C}$.
**Symbols:** **ChebyshevT** — Chebyshev polynomial of the first kind.
Used by the Compute Engine for simplification.
[`fda800` · Fungrim entry ↗](https://fungrim.org/entry/fda800)

---

$$\operatorname{ChebyshevT}(n, x)+\operatorname{ChebyshevU}(n-1, x)\sqrt{x^2-1}=(x+\sqrt{x^2-1})^{n}$$

**Holds when** $n\in\mathbb{Z}\land x\in\mathbb{C}$.
**Symbols:** **ChebyshevT** — Chebyshev polynomial of the first kind; **ChebyshevU** — Chebyshev polynomial of the second kind.
Used by the Compute Engine for simplification.
[`fdf80d` · Fungrim entry ↗](https://fungrim.org/entry/fdf80d)

---

## Gaussian quadrature

$$\operatorname{GaussLegendreWeight}(n, k)=\frac{2}{(1-\operatorname{LegendrePolynomialZero}(n, k)^2)(t\mapsto\operatorname{LegendrePolynomial}(n, t))^{\prime}(\operatorname{LegendrePolynomialZero}(n, k))^2}$$

**Holds when** $n\in\mathbb{N}^*\land k\in1..n$.
Used by the Compute Engine for simplification.
[`ea4754` · Fungrim entry ↗](https://fungrim.org/entry/ea4754)

---

## Legendre polynomials

$$\operatorname{LegendrePolynomial}(n, -z)=(-1)^{n}\operatorname{LegendrePolynomial}(n, z)$$

**Holds when** $n\in\mathbb{N}\land z\in\mathbb{C}$.
Used by the Compute Engine for simplification.
[`0010f3` · Fungrim entry ↗](https://fungrim.org/entry/0010f3)

---

$$\operatorname{LegendrePolynomial}(5, z)=\frac{1}{8}(63z^5-70z^3+15z)$$

**Holds when** $z\in\mathbb{C}$.
Used by the Compute Engine for simplification.
[`13f971` · Fungrim entry ↗](https://fungrim.org/entry/13f971)

---

$$\operatorname{LegendrePolynomial}(1, z)=z$$

**Holds when** $z\in\mathbb{C}$.
Used by the Compute Engine for simplification.
[`217521` · Fungrim entry ↗](https://fungrim.org/entry/217521)

---

$$(1-z^2)(z\mapsto\operatorname{LegendrePolynomial}(n, z))^{\doubleprime}(z)-2z\times(z\mapsto\operatorname{LegendrePolynomial}(n, z))^{\prime}(z)+n\times(n+1)\operatorname{LegendrePolynomial}(n, z)=0$$

**Holds when** $n\in\mathbb{N}\land z\in\mathbb{C}$.
Used by the Compute Engine for simplification.
[`27688e` · Fungrim entry ↗](https://fungrim.org/entry/27688e)

---

$$(n+1)\operatorname{LegendrePolynomial}(n+1, z)-(2n+1)z\operatorname{LegendrePolynomial}(n, z)+n\operatorname{LegendrePolynomial}(n-1, z)=0$$

**Holds when** $n\in\mathbb{N}^*\land z\in\mathbb{C}$.
Used by the Compute Engine for simplification.
[`367ac2` · Fungrim entry ↗](https://fungrim.org/entry/367ac2)

---

$$\operatorname{LegendrePolynomial}(n, z)=(\frac{z-1}{2})^{n}\operatorname{Hypergeometric2F1}(-n, -n, 1, \frac{z+1}{z-1})$$

**Holds when** $n\in\mathbb{N}\land z\in\mathbb{C}\setminus\lbrace1\rbrace$.
Used by the Compute Engine for simplification.
[`3c87b9` · Fungrim entry ↗](https://fungrim.org/entry/3c87b9)

---

$$\operatorname{LegendrePolynomial}(n, -1)=(-1)^{n}$$

**Holds when** $n\in\mathbb{N}$.
Used by the Compute Engine for simplification.
[`3df748` · Fungrim entry ↗](https://fungrim.org/entry/3df748)

---

$$\left|\operatorname{ZerosOf}(z\mapsto\operatorname{LegendrePolynomial}(n, z), \mathbb{C})\right|=n$$

**Holds when** $n\in\mathbb{N}$.
**Symbols:** **ZerosOf** — Zeros (roots) of function.
Used by the Compute Engine for simplification.
[`415911` · Fungrim entry ↗](https://fungrim.org/entry/415911)

---

$$\operatorname{LegendrePolynomial}(n, z)=\frac{\operatorname{Apply}(\operatorname{Derivative}(t\mapsto(t^2-1)^{n}, n), z)}{2^{n}n!}$$

**Holds when** $n\in\mathbb{N}$ &nbsp;_or_&nbsp; $z\in\mathbb{C}$.
Used by the Compute Engine for simplification.
[`4cfeac` · Fungrim entry ↗](https://fungrim.org/entry/4cfeac)

---

$$\operatorname{LegendrePolynomial}(2n, 0)=\frac{(-1)^{n}}{4^{n}}\binom{2n}{n}$$

**Holds when** $n\in\mathbb{N}$.
Used by the Compute Engine for simplification.
[`674afa` · Fungrim entry ↗](https://fungrim.org/entry/674afa)

---

$$\operatorname{LegendrePolynomial}(2n, z)=\frac{(-1)^{n}}{4^{n}}\binom{2n}{n}\operatorname{Hypergeometric2F1}(-n, n+\frac{1}{2}, \frac{1}{2}, z^2)$$

**Holds when** $n\in\mathbb{N}\land z\in\mathbb{C}$.
Used by the Compute Engine for simplification.
[`6cd4a1` · Fungrim entry ↗](https://fungrim.org/entry/6cd4a1)

---

$$\operatorname{LegendrePolynomial}(2n+1, z)=\frac{(-1)^{n}}{4^{n}}(2n+1)\binom{2n}{n}z\operatorname{Hypergeometric2F1}(-n, n+\frac{3}{2}, \frac{3}{2}, z^2)$$

**Holds when** $n\in\mathbb{N}\land z\in\mathbb{C}$.
Used by the Compute Engine for simplification.
[`859445` · Fungrim entry ↗](https://fungrim.org/entry/859445)

---

$$\operatorname{LegendrePolynomial}(2n+1, 0)=0$$

**Holds when** $n\in\mathbb{N}$.
Used by the Compute Engine for simplification.
[`85eebc` · Fungrim entry ↗](https://fungrim.org/entry/85eebc)

---

$$((1-z^2)(z\mapsto\operatorname{LegendrePolynomial}(n, z))^{\prime}(z)+nz\operatorname{LegendrePolynomial}(n, z))-n\operatorname{LegendrePolynomial}(n-1, z)=0$$

**Holds when** $n\in\mathbb{N}^*\land z\in\mathbb{C}$.
Used by the Compute Engine for simplification.
[`925fdf` · Fungrim entry ↗](https://fungrim.org/entry/925fdf)

---

$$\operatorname{LegendrePolynomial}(n, z)=\operatorname{Hypergeometric2F1}(-n, n+1, 1, \frac{1-z}{2})$$

**Holds when** $n\in\mathbb{N}\land z\in\mathbb{C}$.
Used by the Compute Engine for simplification.
[`9395fc` · Fungrim entry ↗](https://fungrim.org/entry/9395fc)

---

$$\operatorname{LegendrePolynomial}(3, z)=\frac{1}{2}(5z^3-3z)$$

**Holds when** $z\in\mathbb{C}$.
Used by the Compute Engine for simplification.
[`9b7f05` · Fungrim entry ↗](https://fungrim.org/entry/9b7f05)

---

$$\operatorname{LegendrePolynomial}(0, z)=1$$

**Holds when** $z\in\mathbb{C}$.
Used by the Compute Engine for simplification.
[`9bdf22` · Fungrim entry ↗](https://fungrim.org/entry/9bdf22)

---

$$\operatorname{LegendrePolynomial}(4, z)=\frac{1}{8}(35z^4-30z^2+3)$$

**Holds when** $z\in\mathbb{C}$.
Used by the Compute Engine for simplification.
[`a17386` · Fungrim entry ↗](https://fungrim.org/entry/a17386)

---

$$\operatorname{LegendrePolynomial}(n, 1)=1$$

**Holds when** $n\in\mathbb{N}$.
Used by the Compute Engine for simplification.
[`a7ac51` · Fungrim entry ↗](https://fungrim.org/entry/a7ac51)

---

$$\operatorname{LegendrePolynomial}(n, \overline{z})=\overline{\operatorname{LegendrePolynomial}(n, z)}$$

**Holds when** $n\in\mathbb{N}\land z\in\mathbb{C}$.
Used by the Compute Engine for expansion.
[`b2d723` · Fungrim entry ↗](https://fungrim.org/entry/b2d723)

---

$$\operatorname{LegendrePolynomial}(2, z)=\frac{1}{2}(3z^2-1)$$

**Holds when** $z\in\mathbb{C}$.
Used by the Compute Engine for expansion.
[`d77f0a` · Fungrim entry ↗](https://fungrim.org/entry/d77f0a)

---

$$\operatorname{LegendrePolynomial}(n, z)=\binom{2n}{n}(\frac{z}{2})^{n}\operatorname{Hypergeometric2F1}(-\frac{n}{2}, \frac{1-n}{2}, \frac{1}{2}-n, \frac{1}{z^2})$$

**Holds when** $n\in\mathbb{N}\land z\in\mathbb{C}\setminus\lbrace0\rbrace$.
Used by the Compute Engine for simplification.
[`f55f0a` · Fungrim entry ↗](https://fungrim.org/entry/f55f0a)

---
