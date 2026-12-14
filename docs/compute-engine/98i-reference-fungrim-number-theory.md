---
title: Fungrim Identities — Number theory
slug: /compute-engine/reference/fungrim-number-theory/
---

# Number theory

Part of the [Fungrim Identities](/compute-engine/reference/fungrim/) reference — **72 identities** for number theory.

:::info[Generated reference]
This page is generated from the compiled Fungrim artifact by `scripts/fungrim/gen-reference-doc.ts` (upstream snapshot `6d46503fddb5`, translator `grim2mathjson 0.1.0`). Do not edit it by hand. The corpus is MIT-licensed; see `data/fungrim/LICENSE`.
:::

## Contents

- [Greatest common divisor](#greatest-common-divisor) (58)
- [Prime numbers](#prime-numbers) (1)
- [Totient function](#totient-function) (13)

## Greatest common divisor

$$\gcd(p, q)=1$$

**Holds when** $p\in\mathbb{P}\land q\in\mathbb{P}\land p\ne q$.
Used by the Compute Engine for simplification.
[`062423` · Fungrim entry ↗](https://fungrim.org/entry/062423)

---

$$\gcd(a+nb, b)=\gcd(a, b)$$

**Holds when** $a\in\mathbb{Z}\land b\in\mathbb{Z}\land n\in\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`07ac4a` · Fungrim entry ↗](https://fungrim.org/entry/07ac4a)

---

$$\operatorname{lcm}(a, 0)=0$$

**Holds when** $a\in\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`0a7aff` · Fungrim entry ↗](https://fungrim.org/entry/0a7aff)

---

$$\operatorname{XGCD}(a, -a)=(\left|a\right|,0,-\operatorname{sgn}(a))$$

**Holds when** $a\in\mathbb{Z}$.
**Symbols:** **XGCD** — Extended greatest common divisor.
Used by the Compute Engine for simplification.
[`0bb73e` · Fungrim entry ↗](https://fungrim.org/entry/0bb73e)

---

$$\gcd(a, a)=\left|a\right|$$

**Holds when** $a\in\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`0f26cc` · Fungrim entry ↗](https://fungrim.org/entry/0f26cc)

---

$$\operatorname{XGCD}(a, 1)=(1,0,1)$$

**Holds when** $a\in\mathbb{Z}$.
**Symbols:** **XGCD** — Extended greatest common divisor.
Used by the Compute Engine for expansion.
[`13ed5e` · Fungrim entry ↗](https://fungrim.org/entry/13ed5e)

---

$$\operatorname{lcm}(a, b)=\operatorname{lcm}(b, a)$$

**Holds when** $a\in\mathbb{Z}\land b\in\mathbb{Z}$.
Used by the Compute Engine for expansion.
[`14b96c` · Fungrim entry ↗](https://fungrim.org/entry/14b96c)

---

$$\operatorname{lcm}(a, 2)=\left|a\right|(1+\frac{1-(-1)^{a}}{2})$$

**Holds when** $a\in\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`157c33` · Fungrim entry ↗](https://fungrim.org/entry/157c33)

---

$$\gcd(0, 0)=0$$

Used by the Compute Engine for simplification.
[`19ceaa` · Fungrim entry ↗](https://fungrim.org/entry/19ceaa)

---

$$\operatorname{XGCD}(-1, b)=(1,-\left|\operatorname{sgn}((b-1)(b+1))\right|,\operatorname{sgn}(b)(\operatorname{sgn}(b+1)-\operatorname{sgn}(b-1)))$$

**Holds when** $b\in\mathbb{Z}$.
**Symbols:** **XGCD** — Extended greatest common divisor.
Used by the Compute Engine for simplification.
[`1b47db` · Fungrim entry ↗](https://fungrim.org/entry/1b47db)

---

$$\operatorname{lcm}(a+nb, b)=\frac{1}{\left|a\right|}\left|a+nb\right|\operatorname{lcm}(a, b)$$

**Holds when** $a\in\mathbb{Z}\setminus\lbrace0\rbrace\land b\in\mathbb{Z}\land n\in\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`1bbdaf` · Fungrim entry ↗](https://fungrim.org/entry/1bbdaf)

---

$$\operatorname{lcm}(a, \operatorname{lcm}(b, c))=\operatorname{lcm}(\operatorname{lcm}(a, b), c)$$

**Holds when** $a\in\mathbb{Z}\land b\in\mathbb{Z}\land c\in\mathbb{Z}$.
Used by the Compute Engine for expansion.
[`1cde02` · Fungrim entry ↗](https://fungrim.org/entry/1cde02)

---

$$\gcd(a, \operatorname{lcm}(a, b))=\left|a\right|$$

**Holds when** $a\in\mathbb{Z}\land b\in\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`1d1653` · Fungrim entry ↗](https://fungrim.org/entry/1d1653)

---

$$\operatorname{lcm}(r, s)=\left|rs\right|$$

**Holds when** $r\in\mathbb{Z}\land s\in\mathbb{Z}\land\gcd(r, s)=1$.
Used by the Compute Engine for expansion.
[`250a45` · Fungrim entry ↗](https://fungrim.org/entry/250a45)

---

$$\gcd(a, b)=\gcd(b, a)$$

**Holds when** $a\in\mathbb{Z}\land b\in\mathbb{Z}$.
Used by the Compute Engine for expansion.
[`258fc7` · Fungrim entry ↗](https://fungrim.org/entry/258fc7)

---

$$\operatorname{lcm}(1, 1)=1$$

Used by the Compute Engine for simplification.
[`34378a` · Fungrim entry ↗](https://fungrim.org/entry/34378a)

---

$$\gcd(a, \gcd(b, c))=\gcd(\gcd(a, b), c)$$

**Holds when** $a\in\mathbb{Z}\land b\in\mathbb{Z}\land c\in\mathbb{Z}$.
Used by the Compute Engine for expansion.
[`4366b2` · Fungrim entry ↗](https://fungrim.org/entry/4366b2)

---

$$\gcd(p^{m}, q^{n})=1$$

**Holds when** $p\in\mathbb{P}\land q\in\mathbb{P}\land p\ne q\land m\in\mathbb{N}\land n\in\mathbb{N}$.
Used by the Compute Engine for simplification.
[`499cfc` · Fungrim entry ↗](https://fungrim.org/entry/499cfc)

---

$$\gcd(a, b)\operatorname{lcm}(a, b)=\left|ab\right|$$

**Holds when** $a\in\mathbb{Z}\land b\in\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`4d3127` · Fungrim entry ↗](https://fungrim.org/entry/4d3127)

---

$$\gcd(1, 1)=1$$

Used by the Compute Engine for simplification.
[`554b2e` · Fungrim entry ↗](https://fungrim.org/entry/554b2e)

---

$$\operatorname{lcm}(a+b, b)=\frac{1}{\left|a\right|}\left|a+b\right|\operatorname{lcm}(a, b)$$

**Holds when** $a\in\mathbb{Z}\setminus\lbrace0\rbrace\land b\in\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`5781de` · Fungrim entry ↗](https://fungrim.org/entry/5781de)

---

$$\gcd(a, 2)=1+\frac{1+(-1)^{a}}{2}$$

**Holds when** $a\in\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`5fb5e2` · Fungrim entry ↗](https://fungrim.org/entry/5fb5e2)

---

$$\gcd(\frac{a}{d}, \frac{b}{d})=\frac{\gcd(a, b)}{\left|d\right|}$$

**Holds when** $a\in\mathbb{Z}\land b\in\mathbb{Z}\land d\in\mathbb{Z}\land(d\mid a)\land(d\mid b)$.
Used by the Compute Engine for simplification.
[`646745` · Fungrim entry ↗](https://fungrim.org/entry/646745)

---

$$\gcd(a, b)=\frac{\left|ab\right|}{\operatorname{lcm}(a, b)}$$

**Holds when** $a\in\mathbb{Z}\land b\in\mathbb{Z}\land a\ne0\land b\ne0$.
Used by the Compute Engine for simplification.
[`6572c5` · Fungrim entry ↗](https://fungrim.org/entry/6572c5)

---

$$\gcd(a, b)=\max(\operatorname{Filter}(\mathbb{N}^*, d\mapsto(d\mid a)\land(d\mid b)))$$

**Holds when** $a\in\mathbb{Z}\land b\in\mathbb{Z}\land(a\ne0\lor b\ne0)$.
Used by the Compute Engine for simplification.
[`6880d0` · Fungrim entry ↗](https://fungrim.org/entry/6880d0)

---

$$\operatorname{XGCD}(0, b)=(\left|b\right|,0,\operatorname{sgn}(b))$$

**Holds when** $b\in\mathbb{Z}$.
**Symbols:** **XGCD** — Extended greatest common divisor.
Used by the Compute Engine for simplification.
[`6fd925` · Fungrim entry ↗](https://fungrim.org/entry/6fd925)

---

$$\operatorname{lcm}(a, \gcd(a, b))=\left|a\right|$$

**Holds when** $a\in\mathbb{Z}\land b\in\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`7009cc` · Fungrim entry ↗](https://fungrim.org/entry/7009cc)

---

$$\gcd(a, 1)=1$$

**Holds when** $a\in\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`720766` · Fungrim entry ↗](https://fungrim.org/entry/720766)

---

$$\operatorname{lcm}(a, a-2)=(\frac{1}{2}\left|a\times(a-2)\right|)(1+\frac{1-(-1)^{a}}{2})$$

**Holds when** $a\in\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`7a1799` · Fungrim entry ↗](https://fungrim.org/entry/7a1799)

---

$$\operatorname{Count}(\operatorname{Filter}(1..n, k\mapsto\gcd(n, k)=1))=\operatorname{Totient}(n)$$

**Holds when** $n\in\mathbb{N}^*$.
Used by the Compute Engine for simplification.
[`7b27cd` · Fungrim entry ↗](https://fungrim.org/entry/7b27cd)

---

$$\operatorname{lcm}(a, b)=\min(\operatorname{Filter}(\mathbb{N}^*, m\mapsto(a\mid m)\land(b\mid m)))$$

**Holds when** $a\in\mathbb{Z}\setminus\lbrace0\rbrace\land b\in\mathbb{Z}\setminus\lbrace0\rbrace$.
Used by the Compute Engine for simplification.
[`805c7a` · Fungrim entry ↗](https://fungrim.org/entry/805c7a)

---

$$\gcd(a, a-2)=1+\frac{1+(-1)^{a}}{2}$$

**Holds when** $a\in\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`80f20f` · Fungrim entry ↗](https://fungrim.org/entry/80f20f)

---

$$\gcd(rs, c)=\gcd(r, c)\gcd(s, c)$$

**Holds when** $r\in\mathbb{Z}\land s\in\mathbb{Z}\land c\in\mathbb{Z}\land\gcd(r, s)=1$.
Used by the Compute Engine for simplification.
[`8621f6` · Fungrim entry ↗](https://fungrim.org/entry/8621f6)

---

$$\operatorname{lcm}(a, 1)=\left|a\right|$$

**Holds when** $a\in\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`8d90e9` · Fungrim entry ↗](https://fungrim.org/entry/8d90e9)

---

$$\gcd(a, \operatorname{lcm}(b, c))=\operatorname{lcm}(\gcd(a, b), \gcd(a, c))$$

**Holds when** $a\in\mathbb{Z}\land b\in\mathbb{Z}\land c\in\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`8dc1c9` · Fungrim entry ↗](https://fungrim.org/entry/8dc1c9)

---

$$\operatorname{lcm}(a, b)=\frac{\left|ab\right|}{\gcd(a, b)}$$

**Holds when** $a\in\mathbb{Z}\land b\in\mathbb{Z}\land(a\ne0\lor b\ne0)$.
Used by the Compute Engine for simplification.
[`927e6e` · Fungrim entry ↗](https://fungrim.org/entry/927e6e)

---

$$\operatorname{XGCD}(a, a)=(\left|a\right|,0,\operatorname{sgn}(a))$$

**Holds when** $a\in\mathbb{Z}$.
**Symbols:** **XGCD** — Extended greatest common divisor.
Used by the Compute Engine for simplification.
[`945be9` · Fungrim entry ↗](https://fungrim.org/entry/945be9)

---

$$\operatorname{lcm}(na, nb)=\left|n\right|\operatorname{lcm}(a, b)$$

**Holds when** $a\in\mathbb{Z}\land b\in\mathbb{Z}\land n\in\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`9500d3` · Fungrim entry ↗](https://fungrim.org/entry/9500d3)

---

$$\gcd(a\bmod b, b)=\gcd(a, b)$$

**Holds when** $a\in\mathbb{Z}\land b\in\mathbb{Z}\land b\ne0$.
Used by the Compute Engine for simplification.
[`959a25` · Fungrim entry ↗](https://fungrim.org/entry/959a25)

---

$$\operatorname{lcm}(0, 0)=0$$

Used by the Compute Engine for simplification.
[`af512f` · Fungrim entry ↗](https://fungrim.org/entry/af512f)

---

$$\gcd(a-b, b)=\gcd(a, b)$$

**Holds when** $a\in\mathbb{Z}\land b\in\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`b36dba` · Fungrim entry ↗](https://fungrim.org/entry/b36dba)

---

$$\operatorname{XGCD}(a, -1)=(1,0,-1)$$

**Holds when** $a\in\mathbb{Z}$.
**Symbols:** **XGCD** — Extended greatest common divisor.
Used by the Compute Engine for expansion.
[`b66d1e` · Fungrim entry ↗](https://fungrim.org/entry/b66d1e)

---

$$\operatorname{XGCD}(1, b)=(1,\left|\operatorname{sgn}((b-1)(b+1))\right|,\operatorname{sgn}(b)(\operatorname{sgn}(b+1)-\operatorname{sgn}(b-1)))$$

**Holds when** $b\in\mathbb{Z}$.
**Symbols:** **XGCD** — Extended greatest common divisor.
Used by the Compute Engine for simplification.
[`bf877e` · Fungrim entry ↗](https://fungrim.org/entry/bf877e)

---

$$\gcd(a, 0)=\left|a\right|$$

**Holds when** $a\in\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`c40be0` · Fungrim entry ↗](https://fungrim.org/entry/c40be0)

---

$$\operatorname{lcm}(a, \gcd(b, c))=\gcd(\operatorname{lcm}(a, b), \operatorname{lcm}(a, c))$$

**Holds when** $a\in\mathbb{Z}\land b\in\mathbb{Z}\land c\in\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`c4a892` · Fungrim entry ↗](https://fungrim.org/entry/c4a892)

---

$$\operatorname{lcm}(a, a)=\left|a\right|$$

**Holds when** $a\in\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`c6631e` · Fungrim entry ↗](https://fungrim.org/entry/c6631e)

---

$$\gcd(a, a-1)=1$$

**Holds when** $a\in\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`c70178` · Fungrim entry ↗](https://fungrim.org/entry/c70178)

---

$$\operatorname{lcm}(\frac{a}{d}, \frac{b}{d})=\frac{\operatorname{lcm}(a, b)}{\left|d\right|}$$

**Holds when** $a\in\mathbb{Z}\land b\in\mathbb{Z}\land d\in\mathbb{Z}\land(d\mid a)\land(d\mid b)$.
Used by the Compute Engine for simplification.
[`cb9f61` · Fungrim entry ↗](https://fungrim.org/entry/cb9f61)

---

$$\gcd(na, nb)=\left|n\right|\gcd(a, b)$$

**Holds when** $a\in\mathbb{Z}\land b\in\mathbb{Z}\land n\in\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`d4852c` · Fungrim entry ↗](https://fungrim.org/entry/d4852c)

---

$$\gcd(\operatorname{Fibonacci}(m), \operatorname{Fibonacci}(n))=\operatorname{Fibonacci}(\gcd(m, n))$$

**Holds when** $m\in\mathbb{Z}\land n\in\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`da45c0` · Fungrim entry ↗](https://fungrim.org/entry/da45c0)

---

$$\operatorname{lcm}(a, b)=\operatorname{lcm}(-a, b)=\operatorname{lcm}(a, -b)=\operatorname{lcm}(-a, -b)$$

**Holds when** $a\in\mathbb{Z}\land b\in\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`dc0823` · Fungrim entry ↗](https://fungrim.org/entry/dc0823)

---

$$\operatorname{lcm}(a, a-1)=a\times(a-1)$$

**Holds when** $a\in\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`e19e40` · Fungrim entry ↗](https://fungrim.org/entry/e19e40)

---

$$\operatorname{XGCD}(a, 0)=(\left|a\right|,\operatorname{sgn}(a),0)$$

**Holds when** $a\in\mathbb{Z}$.
**Symbols:** **XGCD** — Extended greatest common divisor.
Used by the Compute Engine for simplification.
[`e352ca` · Fungrim entry ↗](https://fungrim.org/entry/e352ca)

---

$$\gcd(a+b, b)=\gcd(a, b)$$

**Holds when** $a\in\mathbb{Z}\land b\in\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`e65763` · Fungrim entry ↗](https://fungrim.org/entry/e65763)

---

$$\operatorname{lcm}(a-b, b)=\frac{1}{\left|a\right|}\left|a-b\right|\operatorname{lcm}(a, b)$$

**Holds when** $a\in\mathbb{Z}\setminus\lbrace0\rbrace\land b\in\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`e74d86` · Fungrim entry ↗](https://fungrim.org/entry/e74d86)

---

$$\gcd(a, b)=\gcd(-a, b)=\gcd(a, -b)=\gcd(-a, -b)$$

**Holds when** $a\in\mathbb{Z}\land b\in\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`f1817f` · Fungrim entry ↗](https://fungrim.org/entry/f1817f)

---

$$\operatorname{lcm}(rs, c)=\frac{1}{\left|c\right|}\operatorname{lcm}(r, c)\operatorname{lcm}(s, c)$$

**Holds when** $r\in\mathbb{Z}\land s\in\mathbb{Z}\land c\in\mathbb{Z}\land\gcd(r, s)=1\land c\ne0$.
Used by the Compute Engine for simplification.
[`fbe121` · Fungrim entry ↗](https://fungrim.org/entry/fbe121)

---

$$\gcd(n^{a}-1, n^{b}-1)=n^{\gcd(a, b)}-1$$

**Holds when** $a\in\mathbb{N}\land b\in\mathbb{N}\land n\in\mathbb{N}^*$.
Used by the Compute Engine for simplification.
[`fdae67` · Fungrim entry ↗](https://fungrim.org/entry/fdae67)

---

## Prime numbers

$$\operatorname{PrimePi}(x)=\left|\operatorname{Filter}(\mathbb{P}, p\mapsto p\le x)\right|$$

**Holds when** $x\in\mathbb{R}$.
Used by the Compute Engine for simplification.
[`04427b` · Fungrim entry ↗](https://fungrim.org/entry/04427b)

---

## Totient function

$$\operatorname{Totient}(m^{n})=m^{n-1}\operatorname{Totient}(m)$$

**Holds when** $m\in\mathbb{N}\land n\in\mathbb{N}^*$.
Used by the Compute Engine for simplification.
[`05e9ae` · Fungrim entry ↗](https://fungrim.org/entry/05e9ae)

---

$$\operatorname{Totient}(2^{n})=2^{n-1}$$

**Holds when** $n\in\mathbb{N}^*$.
Used by the Compute Engine for simplification.
[`081abd` · Fungrim entry ↗](https://fungrim.org/entry/081abd)

---

$$\operatorname{Totient}(n)=n-(\sum_{d\in \operatorname{Divisors}(n), d\lt n}\operatorname{Totient}(d))$$

**Holds when** $n\in\mathbb{N}$.
Used by the Compute Engine for simplification.
[`08ff0b` · Fungrim entry ↗](https://fungrim.org/entry/08ff0b)

---

$$\operatorname{Totient}(-n)=\operatorname{Totient}(n)$$

**Holds when** $n\in\mathbb{Z}$.
Used by the Compute Engine for simplification.
[`11a56b` · Fungrim entry ↗](https://fungrim.org/entry/11a56b)

---

$$\operatorname{Totient}(p^{k})=p^{k-1}(p-1)$$

**Holds when** $p\in\mathbb{P}\land k\in\mathbb{N}^*$.
Used by the Compute Engine for simplification.
[`1d731f` · Fungrim entry ↗](https://fungrim.org/entry/1d731f)

---

$$\operatorname{SequenceLimitInferior}(n\mapsto\frac{\operatorname{Totient}(n+1)}{\operatorname{Totient}(n)}, \infty)=0$$

**Symbols:** **SequenceLimitInferior** — Limit inferior of sequence.
Used by the Compute Engine for simplification.
[`33139b` · Fungrim entry ↗](https://fungrim.org/entry/33139b)

---

$$\operatorname{Totient}(mn)=\frac{\operatorname{Totient}(m)\operatorname{Totient}(n)\gcd(m, n)}{\operatorname{Totient}(\gcd(m, n))}$$

**Holds when** $m\in\mathbb{N}^*\land n\in\mathbb{N}^*$.
Used by the Compute Engine for simplification.
[`56d7fe` · Fungrim entry ↗](https://fungrim.org/entry/56d7fe)

---

$$\operatorname{SequenceLimitInferior}(n\mapsto\frac{1}{n}\operatorname{Totient}(n)\ln(\ln(n)), \infty)=\exponentialE^{-\operatorname{EulerGamma}}$$

**Symbols:** **SequenceLimitInferior** — Limit inferior of sequence.
Used by the Compute Engine for simplification.
[`acfc1f` · Fungrim entry ↗](https://fungrim.org/entry/acfc1f)

---

$$\operatorname{Totient}(2n)=\begin{cases}2\operatorname{Totient}(n)&\operatorname{IsEven}(n)\\\operatorname{Totient}(n)&\operatorname{IsOdd}(n)\end{cases}$$

**Holds when** $n\in\mathbb{N}$.
Used by the Compute Engine for simplification.
[`c0e088` · Fungrim entry ↗](https://fungrim.org/entry/c0e088)

---

$$\operatorname{Totient}(p)=p-1$$

**Holds when** $p\in\mathbb{P}$.
Used by the Compute Engine for simplification.
[`cb410e` · Fungrim entry ↗](https://fungrim.org/entry/cb410e)

---

$$\operatorname{SequenceLimitSuperior}(n\mapsto\frac{\operatorname{Totient}(n)}{n}, \infty)=1$$

**Symbols:** **SequenceLimitSuperior** — Limit superior of sequence.
Used by the Compute Engine for simplification.
[`cd7877` · Fungrim entry ↗](https://fungrim.org/entry/cd7877)

---

$$\operatorname{Totient}(\operatorname{lcm}(m, n))\operatorname{Totient}(\gcd(m, n))=\operatorname{Totient}(m)\operatorname{Totient}(n)$$

**Holds when** $m\in\mathbb{N}\land n\in\mathbb{N}$.
Used by the Compute Engine for simplification.
[`d1ea57` · Fungrim entry ↗](https://fungrim.org/entry/d1ea57)

---

$$\operatorname{SequenceLimitSuperior}(n\mapsto\frac{\operatorname{Totient}(n+1)}{\operatorname{Totient}(n)}, \infty)=\infty$$

**Symbols:** **SequenceLimitSuperior** — Limit superior of sequence.
Used by the Compute Engine for simplification.
[`feb1a0` · Fungrim entry ↗](https://fungrim.org/entry/feb1a0)

---
