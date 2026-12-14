---
title: Fungrim Identities — Combinatorial and integer sequences
slug: /compute-engine/reference/fungrim-sequences/
---

# Combinatorial and integer sequences

Part of the [Fungrim Identities](/compute-engine/reference/fungrim/) reference — **65 identities** for combinatorial and integer sequences.

:::info[Generated reference]
This page is generated from the compiled Fungrim artifact by `scripts/fungrim/gen-reference-doc.ts` (upstream snapshot `6d46503fddb5`, translator `grim2mathjson 0.1.0`). Do not edit it by hand. The corpus is MIT-licensed; see `data/fungrim/LICENSE`.
:::

## Contents

- [Bell numbers](#bell-numbers) (1)
- [Bernoulli numbers and polynomials](#bernoulli-numbers-and-polynomials) (9)
- [Fibonacci numbers](#fibonacci-numbers) (37)
- [Integer sequences](#integer-sequences) (8)
- [Partition function](#partition-function) (6)
- [Stirling numbers](#stirling-numbers) (4)

## Bell numbers

$$\operatorname{BellNumber}(n)=\frac{2n!}{\pi\exponentialE}\Im(\int_{0}^{\pi}\!\exponentialE^{\exponentialE^{\exponentialE^{\imaginaryI x}}}\sin(nx)\, \differentialD x)$$

**Holds when** $n\in\mathbb{N}^*$.
Used by the Compute Engine for simplification.
**Reference:** [arxiv.org](https://arxiv.org/abs/0708.3301)
[`f4e249` · Fungrim entry ↗](https://fungrim.org/entry/f4e249)

---

## Bernoulli numbers and polynomials

$$\operatorname{BernoulliPolynomial}(n, \frac{1}{2})=(2^{1-n}-1)\operatorname{BernoulliB}(n)$$

**Holds when** $n\in\mathbb{N}$.
**Symbols:** **BernoulliPolynomial** — Bernoulli polynomial.
Used by the Compute Engine for simplification.
[`03ee0b` · Fungrim entry ↗](https://fungrim.org/entry/03ee0b)

---

$$\operatorname{BernoulliB}(2n)=(-1)^{n+1}\times\frac{2(2n)!\zeta(2n)}{(2\pi)^{2n}}$$

**Holds when** $n\in\mathbb{N}^*$.
Used by the Compute Engine for simplification.
[`14ecc4` · Fungrim entry ↗](https://fungrim.org/entry/14ecc4)

---

$$\operatorname{BernoulliPolynomial}(n, 1)=(-1)^{n}\operatorname{BernoulliB}(n)$$

**Holds when** $n\in\mathbb{N}$.
**Symbols:** **BernoulliPolynomial** — Bernoulli polynomial.
Used by the Compute Engine for simplification.
[`829185` · Fungrim entry ↗](https://fungrim.org/entry/829185)

---

$$\operatorname{BernoulliPolynomial}(n, x+1)=\operatorname{BernoulliPolynomial}(n, x)+nx^{n-1}$$

**Holds when** $n\in\mathbb{N}\land x\in\mathbb{C}$.
**Symbols:** **BernoulliPolynomial** — Bernoulli polynomial.
Used by the Compute Engine for simplification.
[`8b4f7f` · Fungrim entry ↗](https://fungrim.org/entry/8b4f7f)

---

$$\operatorname{BernoulliPolynomial}(n, 0)=\operatorname{BernoulliB}(n)$$

**Holds when** $n\in\mathbb{N}$.
**Symbols:** **BernoulliPolynomial** — Bernoulli polynomial.
Used by the Compute Engine for simplification.
[`a1d2d7` · Fungrim entry ↗](https://fungrim.org/entry/a1d2d7)

---

$$\operatorname{BernoulliB}(2n+3)=0$$

**Holds when** $n\in\mathbb{N}$.
Used by the Compute Engine for simplification.
[`a98234` · Fungrim entry ↗](https://fungrim.org/entry/a98234)

---

$$\operatorname{BernoulliPolynomial}(n, 1-x)=(-1)^{n}\operatorname{BernoulliPolynomial}(n, x)$$

**Holds when** $n\in\mathbb{N}\land x\in\mathbb{C}$.
**Symbols:** **BernoulliPolynomial** — Bernoulli polynomial.
Used by the Compute Engine for simplification.
[`c2dcfa` · Fungrim entry ↗](https://fungrim.org/entry/c2dcfa)

---

$$(x\mapsto\operatorname{BernoulliPolynomial}(n, x))^{\prime}(x)=n\operatorname{BernoulliPolynomial}(n-1, x)$$

**Holds when** $n\in\mathbb{N}^*\land x\in\mathbb{C}$.
**Symbols:** **BernoulliPolynomial** — Bernoulli polynomial.
Used by the Compute Engine for simplification.
[`e89eb5` · Fungrim entry ↗](https://fungrim.org/entry/e89eb5)

---

$$\operatorname{BernoulliPolynomial}(n, -x)=(-1)^{n}(\operatorname{BernoulliPolynomial}(n, x)+nx^{n-1})$$

**Holds when** $n\in\mathbb{N}\land x\in\mathbb{C}$.
**Symbols:** **BernoulliPolynomial** — Bernoulli polynomial.
Used by the Compute Engine for simplification.
[`f80439` · Fungrim entry ↗](https://fungrim.org/entry/f80439)

---

## Fibonacci numbers

$$\operatorname{Fibonacci}(n)=\lfloor\frac{\varphi^{n}}{\sqrt{5}}+\frac{1}{2}\rfloor$$

**Holds when** $n\in\mathbb{N}$.
Used by the Compute Engine for simplification.
[`050fdb` · Fungrim entry ↗](https://fungrim.org/entry/050fdb)

---

$$\operatorname{Fibonacci}(n)^2=\operatorname{Fibonacci}(n+1)\operatorname{Fibonacci}(n-1)-(-1)^{n}$$

**Holds when** $n\in\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`073466` · Fungrim entry ↗](https://fungrim.org/entry/073466)

---

$$\begin{pmatrix}\operatorname{Fibonacci}(n+1)\\ \operatorname{Fibonacci}(n)\end{pmatrix}=\begin{pmatrix}1 & 1\\ 1 & 0\end{pmatrix}\begin{pmatrix}\operatorname{Fibonacci}(n)\\ \operatorname{Fibonacci}(n-1)\end{pmatrix}$$

**Holds when** $n\in\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`0e2425` · Fungrim entry ↗](https://fungrim.org/entry/0e2425)

---

$$\operatorname{Fibonacci}(n+2)=\operatorname{Fibonacci}(n+1)+\operatorname{Fibonacci}(n)$$

**Holds when** $n\in\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`10165f` · Fungrim entry ↗](https://fungrim.org/entry/10165f)

---

$$\operatorname{Fibonacci}(n)=(\exponentialE^{n\ln(\varphi)}-\cos(\pi n)\exponentialE^{-n\ln(\varphi)})/\sqrt{5}$$

**Holds when** $n\in\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`12b336` · Fungrim entry ↗](https://fungrim.org/entry/12b336)

---

$$\operatorname{Fibonacci}(n)=\frac{n}{2^{n-1}}\operatorname{Hypergeometric2F1}(\frac{1-n}{2}, \frac{2-n}{2}, \frac{3}{2}, 5)$$

**Holds when** $n\in\mathbb{Z}$.
Used by the Compute Engine for simplification.
**Reference:** [functions.wolfram.com](http://functions.wolfram.com/IntegerFunctions/Fibonacci/26/01/01/0007/)
[`1c90fb` · Fungrim entry ↗](https://fungrim.org/entry/1c90fb)

---

$$\operatorname{Fibonacci}(2n+1)=\frac{2}{\sqrt{5}}\operatorname{ChebyshevT}(2n+1, \frac{\sqrt{5}}{2})$$

**Holds when** $n\in\mathbb{Z}$.
**Symbols:** **ChebyshevT** — Chebyshev polynomial of the first kind.
Used by the Compute Engine for simplification.
[`223ce1` · Fungrim entry ↗](https://fungrim.org/entry/223ce1)

---

$$\operatorname{Fibonacci}(n)=\operatorname{Fibonacci}(n-1)+\operatorname{Fibonacci}(n-2)$$

**Holds when** $n\in\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`22dc6e` · Fungrim entry ↗](https://fungrim.org/entry/22dc6e)

---

$$\operatorname{Fibonacci}(n)=(\varphi^{n}-(-\varphi)^{-n})/\sqrt{5}$$

**Holds when** $n\in\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`24107d` · Fungrim entry ↗](https://fungrim.org/entry/24107d)

---

$$\operatorname{Fibonacci}(2n)=(\operatorname{Fibonacci}(n+1)+\operatorname{Fibonacci}(n-1))\operatorname{Fibonacci}(n)$$

**Holds when** $n\in\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`2ca869` · Fungrim entry ↗](https://fungrim.org/entry/2ca869)

---

$$\operatorname{Fibonacci}(m)\operatorname{Fibonacci}(n+1)-\operatorname{Fibonacci}(m+1)\operatorname{Fibonacci}(n)=(-1)^{n}\operatorname{Fibonacci}(m-n)$$

**Holds when** $n\in\mathbb{Z}\land m\in\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`301081` · Fungrim entry ↗](https://fungrim.org/entry/301081)

---

$$\operatorname{Fibonacci}(2n)=\operatorname{Fibonacci}(n+1)^2-\operatorname{Fibonacci}(n-1)^2$$

**Holds when** $n\in\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`35956b` · Fungrim entry ↗](https://fungrim.org/entry/35956b)

---

$$\begin{pmatrix}\operatorname{Fibonacci}(n+m)\\ \operatorname{Fibonacci}((n+m)-1)\end{pmatrix}=\begin{pmatrix}1 & 1\\ 1 & 0\end{pmatrix}^{m}\begin{pmatrix}\operatorname{Fibonacci}(n)\\ \operatorname{Fibonacci}(n-1)\end{pmatrix}$$

**Holds when** $n\in\mathbb{Z}\land m\in\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`3a9c67` · Fungrim entry ↗](https://fungrim.org/entry/3a9c67)

---

$$\left|\operatorname{Filter}(\mathbb{Z}, k\mapsto n\mid\operatorname{Fibonacci}(k))\right|=\left|\mathbb{Z}\right|$$

**Holds when** $n\in\mathbb{Z}\setminus\lbrace0\rbrace$.
Used by the Compute Engine for simplification.
[`4ec333` · Fungrim entry ↗](https://fungrim.org/entry/4ec333)

---

$$\operatorname{Fibonacci}(2n)=\operatorname{Fibonacci}(n+2)^2-\operatorname{Fibonacci}(n+1)^2-2\operatorname{Fibonacci}(n)^2$$

**Holds when** $n\in\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`5745bd` · Fungrim entry ↗](https://fungrim.org/entry/5745bd)

---

$$\operatorname{Fibonacci}(n)=\operatorname{Fibonacci}(m+1)\operatorname{Fibonacci}(n-m)+\operatorname{Fibonacci}(m)\operatorname{Fibonacci}(n-m-1)$$

**Holds when** $m\in\mathbb{Z}\land n\in\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`5cb57e` · Fungrim entry ↗](https://fungrim.org/entry/5cb57e)

---

$$\operatorname{Fibonacci}(n)=\operatorname{Fibonacci}(n+2)-\operatorname{Fibonacci}(n+1)$$

**Holds when** $n\in\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`6d437c` · Fungrim entry ↗](https://fungrim.org/entry/6d437c)

---

$$\operatorname{Fibonacci}((m+n)-1)=\operatorname{Fibonacci}(m)\operatorname{Fibonacci}(n)+\operatorname{Fibonacci}(m-1)\operatorname{Fibonacci}(n-1)$$

**Holds when** $m\in\mathbb{Z}\land n\in\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`70878b` · Fungrim entry ↗](https://fungrim.org/entry/70878b)

---

$$\gcd(\operatorname{Fibonacci}(n), \operatorname{Fibonacci}(n+1))=1$$

**Holds when** $n\in\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`7b0abf` · Fungrim entry ↗](https://fungrim.org/entry/7b0abf)

---

$$\operatorname{Fibonacci}(n)=2\operatorname{Fibonacci}(n-2)+\operatorname{Fibonacci}(n-3)$$

**Holds when** $n\in\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`7ef2c7` · Fungrim entry ↗](https://fungrim.org/entry/7ef2c7)

---

$$\begin{pmatrix}1 & 1\\ 1 & 0\end{pmatrix}^{n}=\begin{pmatrix}\operatorname{Fibonacci}(n+1) & \operatorname{Fibonacci}(n)\\ \operatorname{Fibonacci}(n) & \operatorname{Fibonacci}(n-1)\end{pmatrix}$$

**Holds when** $n\in\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`8a548e` · Fungrim entry ↗](https://fungrim.org/entry/8a548e)

---

$$\operatorname{Fibonacci}(n+i_{\mathrm{var}})\operatorname{Fibonacci}(n+j)-\operatorname{Fibonacci}(n)\operatorname{Fibonacci}(n+i_{\mathrm{var}}+j)=(-1)^{n}\operatorname{Fibonacci}(i_{\mathrm{var}})\operatorname{Fibonacci}(j)$$

**Holds when** $n\in\mathbb{Z}\land i_{\mathrm{var}}\in\mathbb{Z}\land j\in\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`8db61e` · Fungrim entry ↗](https://fungrim.org/entry/8db61e)

---

$$\operatorname{Fibonacci}(n)=\operatorname{Hypergeometric2F1}(\frac{1-n}{2}, \frac{2-n}{2}, 1-n, -4)$$

**Holds when** $n\in\mathbb{N}^*$.
Used by the Compute Engine for simplification.
[`90c290` · Fungrim entry ↗](https://fungrim.org/entry/90c290)

---

$$\operatorname{Map}(n\mapsto\operatorname{Fibonacci}(n), \operatorname{Filter}(\mathbb{N}, n\mapsto\operatorname{Fibonacci}(n)^{1/2}\in\mathbb{Z}))=\lbrace\operatorname{Fibonacci}(0), \operatorname{Fibonacci}(1), \operatorname{Fibonacci}(2), \operatorname{Fibonacci}(12)\rbrace=\lbrace0, 1, 144\rbrace$$

Used by the Compute Engine for simplification.
[`9d26d2` · Fungrim entry ↗](https://fungrim.org/entry/9d26d2)

---

$$\operatorname{Fibonacci}(m+n)=\operatorname{Fibonacci}(m)\operatorname{Fibonacci}(n+1)+\operatorname{Fibonacci}(m-1)\operatorname{Fibonacci}(n)$$

**Holds when** $m\in\mathbb{Z}\land n\in\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`a104b0` · Fungrim entry ↗](https://fungrim.org/entry/a104b0)

---

$$\operatorname{Fibonacci}(n+1)=\operatorname{Fibonacci}(n)+\operatorname{Fibonacci}(n-1)$$

**Holds when** $n\in\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`a8f2ac` · Fungrim entry ↗](https://fungrim.org/entry/a8f2ac)

---

$$\gcd(\operatorname{Fibonacci}(n), \operatorname{Fibonacci}(n+2))=1$$

**Holds when** $n\in\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`aaa244` · Fungrim entry ↗](https://fungrim.org/entry/aaa244)

---

$$\operatorname{Fibonacci}(2n)=\operatorname{ChebyshevU}(n-1, \frac{3}{2})$$

**Holds when** $n\in\mathbb{Z}$.
**Symbols:** **ChebyshevU** — Chebyshev polynomial of the second kind.
Used by the Compute Engine for simplification.
[`aadf90` · Fungrim entry ↗](https://fungrim.org/entry/aadf90)

---

$$\operatorname{Fibonacci}(n)^2=\operatorname{Fibonacci}(n+m)\operatorname{Fibonacci}(n-m)+(-1)^{n+m}\operatorname{Fibonacci}(m)^2$$

**Holds when** $n\in\mathbb{Z}\land m\in\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`ab563e` · Fungrim entry ↗](https://fungrim.org/entry/ab563e)

---

$$\operatorname{Fibonacci}(n)=(\varphi^{n}-\frac{\cos(\pi n)}{\varphi^{n}})/\sqrt{5}$$

**Holds when** $n\in\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`ad0d7a` · Fungrim entry ↗](https://fungrim.org/entry/ad0d7a)

---

$$\operatorname{Fibonacci}(n)=\imaginaryI^{n-1}\operatorname{ChebyshevU}(n-1, -\frac{\imaginaryI}{2})$$

**Holds when** $n\in\mathbb{Z}$.
**Symbols:** **ChebyshevU** — Chebyshev polynomial of the second kind.
Used by the Compute Engine for simplification.
[`ae76a3` · Fungrim entry ↗](https://fungrim.org/entry/ae76a3)

---

$$\operatorname{Fibonacci}(n)=((1+\cos(\pi n))\sinh(n\ln(\varphi))+(1-\cos(\pi n))\cosh(n\ln(\varphi)))/\sqrt{5}$$

**Holds when** $n\in\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`bceed4` · Fungrim entry ↗](https://fungrim.org/entry/bceed4)

---

$$\operatorname{Fibonacci}(n)=\frac{2}{\sqrt{5}}(-\imaginaryI)^{n}\sinh(n\times(\ln(\varphi)+\frac{\pi}{2}\imaginaryI))$$

**Holds when** $n\in\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`c4d78a` · Fungrim entry ↗](https://fungrim.org/entry/c4d78a)

---

$$\operatorname{Fibonacci}(n)=3\operatorname{Fibonacci}(n-3)+2\operatorname{Fibonacci}(n-4)$$

**Holds when** $n\in\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`cbfe21` · Fungrim entry ↗](https://fungrim.org/entry/cbfe21)

---

$$\operatorname{Fibonacci}(-n)=(-1)^{n+1}\operatorname{Fibonacci}(n)$$

**Holds when** $n\in\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`ce6dd0` · Fungrim entry ↗](https://fungrim.org/entry/ce6dd0)

---

$$\operatorname{Fibonacci}(2n+1)=\operatorname{Fibonacci}(n+1)^2+\operatorname{Fibonacci}(n)^2$$

**Holds when** $n\in\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`fc4fd1` · Fungrim entry ↗](https://fungrim.org/entry/fc4fd1)

---

$$\operatorname{Fibonacci}(n)=\frac{2}{\sqrt{5}}\begin{cases}\sinh(n\ln(\varphi))&\operatorname{IsEven}(n)\\\cosh(n\ln(\varphi))&\operatorname{IsOdd}(n)\end{cases}$$

**Holds when** $n\in\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`fd732d` · Fungrim entry ↗](https://fungrim.org/entry/fd732d)

---

## Integer sequences

$$\operatorname{Fibonacci}(n)=\operatorname{SloaneA}(\text{A000045}, n)$$

**Holds when** $n\in\mathbb{N}$.
**Symbols:** **SloaneA** — Sequence X in Sloane's OEIS.
Used by the Compute Engine for simplification.
[`373aa1` · Fungrim entry ↗](https://fungrim.org/entry/373aa1)

---

$$\operatorname{PrimePi}(n)=\operatorname{SloaneA}(\text{A000720}, n)$$

**Holds when** $n\in\mathbb{N}$.
**Symbols:** **SloaneA** — Sequence X in Sloane's OEIS.
Used by the Compute Engine for simplification.
[`4fa169` · Fungrim entry ↗](https://fungrim.org/entry/4fa169)

---

$$\operatorname{BellNumber}(n)=\operatorname{SloaneA}(\text{A000110}, n)$$

**Holds when** $n\in\mathbb{N}$.
**Symbols:** **SloaneA** — Sequence X in Sloane's OEIS.
Used by the Compute Engine for simplification.
[`60dc3e` · Fungrim entry ↗](https://fungrim.org/entry/60dc3e)

---

$$\operatorname{LandauG}(n)=\operatorname{SloaneA}(\text{A000793}, n)$$

**Holds when** $n\in\mathbb{N}$.
**Symbols:** **LandauG** — Landau's function; **SloaneA** — Sequence X in Sloane's OEIS.
Used by the Compute Engine for simplification.
[`6af603` · Fungrim entry ↗](https://fungrim.org/entry/6af603)

---

$$\operatorname{NPartition}(n)=\operatorname{SloaneA}(\text{A000041}, n)$$

**Holds when** $n\in\mathbb{N}$.
**Symbols:** **SloaneA** — Sequence X in Sloane's OEIS.
Used by the Compute Engine for simplification.
[`8eed2c` · Fungrim entry ↗](https://fungrim.org/entry/8eed2c)

---

$$\operatorname{PrimeNumber}(n)=\operatorname{SloaneA}(\text{A000040}, n)$$

**Holds when** $n\in\mathbb{N}^*$.
**Symbols:** **SloaneA** — Sequence X in Sloane's OEIS.
Used by the Compute Engine for simplification.
[`9d0839` · Fungrim entry ↗](https://fungrim.org/entry/9d0839)

---

$$\operatorname{BernoulliB}(n)=\frac{\operatorname{SloaneA}(\text{A027641}, n)}{\operatorname{SloaneA}(\text{A027642}, n)}$$

**Holds when** $n\in\mathbb{N}$.
**Symbols:** **SloaneA** — Sequence X in Sloane's OEIS.
Used by the Compute Engine for simplification.
[`b6111c` · Fungrim entry ↗](https://fungrim.org/entry/b6111c)

---

$$n! =\operatorname{SloaneA}(\text{A000142}, n)$$

**Holds when** $n\in\mathbb{N}$.
**Symbols:** **SloaneA** — Sequence X in Sloane's OEIS.
Used by the Compute Engine for simplification.
[`d12aa0` · Fungrim entry ↗](https://fungrim.org/entry/d12aa0)

---

## Partition function

$$\operatorname{NPartition}(4)=\left|\lbrace\bigl\lbrack4\bigr\rbrack, \bigl\lbrack3, 1\bigr\rbrack, \bigl\lbrack2, 2\bigr\rbrack, \bigl\lbrack2, 1, 1\bigr\rbrack, \bigl\lbrack1, 1, 1, 1\bigr\rbrack\rbrace\right|=5$$

Used by the Compute Engine for simplification.
[`6018a4` · Fungrim entry ↗](https://fungrim.org/entry/6018a4)

---

$$\operatorname{NPartition}(3)=\left|\lbrace\bigl\lbrack3\bigr\rbrack, \bigl\lbrack2, 1\bigr\rbrack, \bigl\lbrack1, 1, 1\bigr\rbrack\rbrace\right|=3$$

Used by the Compute Engine for simplification.
[`7ef291` · Fungrim entry ↗](https://fungrim.org/entry/7ef291)

---

$$\operatorname{NPartition}(2)=\left|\lbrace\bigl\lbrack2\bigr\rbrack, \bigl\lbrack1, 1\bigr\rbrack\rbrace\right|=2$$

Used by the Compute Engine for simplification.
[`b2583f` · Fungrim entry ↗](https://fungrim.org/entry/b2583f)

---

$$\operatorname{NPartition}(-n)=0$$

**Holds when** $n\in\mathbb{N}^*$.
Used by the Compute Engine for simplification.
[`cd3013` · Fungrim entry ↗](https://fungrim.org/entry/cd3013)

---

$$\operatorname{NPartition}(0)=\left|\lbrace\bigl\lbrack\bigr\rbrack\rbrace\right|=1$$

Used by the Compute Engine for simplification.
[`cebe1b` · Fungrim entry ↗](https://fungrim.org/entry/cebe1b)

---

$$\operatorname{NPartition}(1)=\left|\lbrace\bigl\lbrack1\bigr\rbrack\rbrace\right|=1$$

Used by the Compute Engine for simplification.
[`e84642` · Fungrim entry ↗](https://fungrim.org/entry/e84642)

---

## Stirling numbers

$$\operatorname{StirlingS1}(n, k)=(-1)^{n+k}\operatorname{StirlingCycle}(n, k)$$

**Holds when** $n\in\mathbb{N}\land k\in\mathbb{N}$.
**Symbols:** **StirlingCycle** — Unsigned Stirling number of the first kind; **StirlingS1** — Signed Stirling number of the first kind.
Used by the Compute Engine for simplification.
[`071a94` · Fungrim entry ↗](https://fungrim.org/entry/071a94)

---

$$\operatorname{StirlingS1}(n+1, k)=\operatorname{StirlingS1}(n, k-1)-n\operatorname{StirlingS1}(n, k)$$

**Holds when** $n\in\mathbb{N}\land k\in\mathbb{N}^*$.
**Symbols:** **StirlingS1** — Signed Stirling number of the first kind.
Used by the Compute Engine for simplification.
[`18ec99` · Fungrim entry ↗](https://fungrim.org/entry/18ec99)

---

$$\operatorname{Stirling}(n+1, k)=k\operatorname{Stirling}(n, k)+\operatorname{Stirling}(n, k-1)$$

**Holds when** $n\in\mathbb{N}\land k\in\mathbb{N}^*$.
Used by the Compute Engine for simplification.
[`9fbe4f` · Fungrim entry ↗](https://fungrim.org/entry/9fbe4f)

---

$$\operatorname{StirlingCycle}(n+1, k)=n\operatorname{StirlingCycle}(n, k)+\operatorname{StirlingCycle}(n, k-1)$$

**Holds when** $n\in\mathbb{N}\land k\in\mathbb{N}^*$.
**Symbols:** **StirlingCycle** — Unsigned Stirling number of the first kind.
Used by the Compute Engine for simplification.
[`f0d72c` · Fungrim entry ↗](https://fungrim.org/entry/f0d72c)

---
