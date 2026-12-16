---
title: Fungrim Identities — Elliptic integrals
slug: /compute-engine/reference/fungrim-elliptic-integrals/
---

# Elliptic integrals

Part of the [Fungrim Identities](/compute-engine/reference/fungrim/) reference — **322 identities** for elliptic integrals.

:::info[Generated reference]
This page is generated from the compiled Fungrim artifact by `scripts/fungrim/gen-reference-doc.ts` (upstream snapshot `6d46503fddb5`, translator `grim2mathjson 0.1.0`). Do not edit it by hand. The corpus is MIT-licensed; see `data/fungrim/LICENSE`.
:::

## Contents

- [Arithmetic-geometric mean](#arithmetic-geometric-mean) (32)
- [Carlson symmetric elliptic integrals](#carlson-symmetric-elliptic-integrals) (195)
- [Legendre elliptic integrals](#legendre-elliptic-integrals) (82)
- [Weierstrass elliptic functions](#weierstrass-elliptic-functions) (13)

## Arithmetic-geometric mean

$$\operatorname{AGM}(0, b)=0$$

**Holds when** $b\in\mathbb{C}$.
Used by the Compute Engine for simplification.
[`08329d` · Fungrim entry ↗](https://fungrim.org/entry/08329d)

---

$$\operatorname{AGM}(1, \sqrt{2})=\frac{2\sqrt{2}\sqrt{\pi}^{3}}{\Gamma(1/4)^2}$$

Used by the Compute Engine for simplification.
[`0d9352` · Fungrim entry ↗](https://fungrim.org/entry/0d9352)

---

$$(a\mapsto\operatorname{AGM}(a, b))^{\prime}(a)=\frac{\operatorname{AGM}(a, b)}{\pi a\times(a-b)}(\pi a-2\operatorname{AGM}(a, b)\operatorname{EllipticE}(((a-b)/(a+b))^2))$$

**Holds when** $a\in\mathbb{C}\land b\in\mathbb{C}\land b\ne0\land a\ne b\land\frac{a}{b}\notin\lparen-\infty, 0\rbrack$.
Used by the Compute Engine for simplification.
**Reference:** [functions.wolfram.com](http://functions.wolfram.com/09.54.20.0001.01)
[`20828c` · Fungrim entry ↗](https://fungrim.org/entry/20828c)

---

$$\operatorname{AGM}(z)=\operatorname{AGM}(1, z)=\operatorname{AGM}(z, 1)$$

**Holds when** $z\in\mathbb{C}$.
Used by the Compute Engine for expansion.
[`21f412` · Fungrim entry ↗](https://fungrim.org/entry/21f412)

---

$$\ln(\frac{1}{q})=\frac{\pi}{\operatorname{AGM}(\operatorname{JacobiThetaQ}(2, 0, q)^2, \operatorname{JacobiThetaQ}(3, 0, q)^2)}$$

**Holds when** $q\in\lparen0, 1\rparen$.
Used by the Compute Engine for simplification.
[`26fd1b` · Fungrim entry ↗](https://fungrim.org/entry/26fd1b)

---

$$\operatorname{AGM}(1, 3+2\sqrt{2})=\frac{2(2+\sqrt{2})\sqrt{\pi}^{3}}{\Gamma(1/4)^2}$$

Used by the Compute Engine for simplification.
[`361801` · Fungrim entry ↗](https://fungrim.org/entry/361801)

---

$$\operatorname{AGM}(a, -a)=0$$

**Holds when** $a\in\mathbb{C}$.
Used by the Compute Engine for simplification.
[`3e1398` · Fungrim entry ↗](https://fungrim.org/entry/3e1398)

---

$$\operatorname{Apply}(\operatorname{Derivative}(x\mapsto\operatorname{AGM}(1, x), n), 1)=\frac{(-1)^{n}n!}{8^{n}}\operatorname{SloaneA}(\text{060691}, n)$$

**Holds when** $n\in\mathbb{N}$.
**Symbols:** **SloaneA** — Sequence X in Sloane's OEIS.
Used by the Compute Engine for expansion.
[`447541` · Fungrim entry ↗](https://fungrim.org/entry/447541)

---

$$\operatorname{AGM}(1, b)=\frac{b+1}{2}\operatorname{AGM}(1, \frac{2\sqrt{b}}{b+1})$$

**Holds when** $b\in\mathbb{C}$.
Used by the Compute Engine for simplification.
[`46c021` · Fungrim entry ↗](https://fungrim.org/entry/46c021)

---

$$\operatorname{AGM}(1, -\imaginaryI)=\frac{\sqrt{2}(1-\imaginaryI)\sqrt{\pi}^{3}}{\Gamma(1/4)^2}$$

Used by the Compute Engine for simplification.
[`5174ea` · Fungrim entry ↗](https://fungrim.org/entry/5174ea)

---

$$\operatorname{AGM}(a, b)=\operatorname{AGM}(b, a)$$

**Holds when** $a\in\mathbb{C}\land b\in\mathbb{C}$.
Used by the Compute Engine for expansion.
[`59fab1` · Fungrim entry ↗](https://fungrim.org/entry/59fab1)

---

$$\operatorname{AGM}(1, \imaginaryI)=\frac{\sqrt{2}(1+\imaginaryI)\sqrt{\pi}^{3}}{\Gamma(1/4)^2}$$

Used by the Compute Engine for simplification.
[`69d0a3` · Fungrim entry ↗](https://fungrim.org/entry/69d0a3)

---

$$\operatorname{AGM}(-a, -b)=-\operatorname{AGM}(a, b)$$

**Holds when** $a\in\mathbb{C}\land b\in\mathbb{C}\land(a=0\lor\frac{b}{a}\notin\lparen-\infty, 0\rbrack)$.
Used by the Compute Engine for simplification.
[`7189d6` · Fungrim entry ↗](https://fungrim.org/entry/7189d6)

---

$$\operatorname{AGM}(a, b)=\frac{\pi}{4}\frac{a+b}{\operatorname{EllipticK}(((a-b)/(a+b))^2)}$$

**Holds when** $a\in\mathbb{C}\land b\in\mathbb{C}\land b\ne0\land\frac{a}{b}\notin\lparen-\infty, 0\rbrack$.
Used by the Compute Engine for simplification.
[`71a0ff` · Fungrim entry ↗](https://fungrim.org/entry/71a0ff)

---

$$\operatorname{AGM}(1, \sqrt{2})=\frac{1}{\operatorname{JacobiTheta}(4, 0, \imaginaryI)^2}$$

Used by the Compute Engine for simplification.
[`7b362f` · Fungrim entry ↗](https://fungrim.org/entry/7b362f)

---

$$\operatorname{AGMSequence}(0, a, b)=(a,b)$$

**Holds when** $a\in\mathbb{C}\land b\in\mathbb{C}$.
**Symbols:** **AGMSequence** — Convergents in AGM iteration.
Used by the Compute Engine for simplification.
[`84b888` · Fungrim entry ↗](https://fungrim.org/entry/84b888)

---

$$\operatorname{AGM}(1, b)=b\operatorname{AGM}(1, \frac{1}{b})$$

**Holds when** $b\in\mathbb{C}\land b\notin\lparen-\infty, 0\rbrack$.
Used by the Compute Engine for simplification.
[`8e80c6` · Fungrim entry ↗](https://fungrim.org/entry/8e80c6)

---

$$\operatorname{AGM}(a, 0)=0$$

**Holds when** $a\in\mathbb{C}$.
Used by the Compute Engine for simplification.
[`8f176c` · Fungrim entry ↗](https://fungrim.org/entry/8f176c)

---

$$\operatorname{AGM}(1+b, 1-b)=\operatorname{AGM}(1, \sqrt{1-b^2})$$

**Holds when** $b\in\mathbb{C}$.
Used by the Compute Engine for expansion.
[`9d84d8` · Fungrim entry ↗](https://fungrim.org/entry/9d84d8)

---

$$2a\times(b^2-a^2)(a\mapsto\operatorname{AGM}(a, b))^{\prime}(a)^2-a\operatorname{AGM}(a, b)^2+((3a^2-b^2)(a\mapsto\operatorname{AGM}(a, b))^{\prime}(a)+a\times(a^2-b^2)(a\mapsto\operatorname{AGM}(a, b))^{\doubleprime}(a))\operatorname{AGM}(a, b)=0$$

**Holds when** $a\in\mathbb{C}\land b\in\mathbb{C}\land b\ne0\land\frac{a}{b}\notin\lparen-\infty, 0\rbrack$.
Used by the Compute Engine for simplification.
**Reference:** [functions.wolfram.com](http://functions.wolfram.com/09.54.13.0001.01)
[`a4cc5a` · Fungrim entry ↗](https://fungrim.org/entry/a4cc5a)

---

$$\operatorname{AGM}(a, a)=a$$

**Holds when** $a\in\mathbb{C}$.
Used by the Compute Engine for simplification.
[`b41bdd` · Fungrim entry ↗](https://fungrim.org/entry/b41bdd)

---

$$\operatorname{AGM}(\overline{a}, \overline{b})=\overline{\operatorname{AGM}(a, b)}$$

**Holds when** $a\in\mathbb{C}\land b\in\mathbb{C}\land(a=0\lor\frac{b}{a}\notin\lparen-\infty, 0\rbrack)$.
Used by the Compute Engine for simplification.
[`c0dea0` · Fungrim entry ↗](https://fungrim.org/entry/c0dea0)

---

$$\operatorname{AGM}(a, b)=\operatorname{AGM}(\frac{a+b}{2}, \sqrt{ab})$$

**Holds when** $a\in\mathbb{C}\land b\in\mathbb{C}\land(a=0\lor b=0\lor\Re(a)\gt0\land\Re(b)\gt0\lor\left|\arg(a)\right|+\left|\arg(b)\right|\lt\pi)$.
Used by the Compute Engine for simplification.
[`c7f885` · Fungrim entry ↗](https://fungrim.org/entry/c7f885)

---

$$\operatorname{AGM}(a, b)=a\operatorname{AGM}(1, \frac{b}{a})$$

**Holds when** $a\in\mathbb{C}\land b\in\mathbb{C}\land a\ne0\land\frac{b}{a}\notin\lparen-\infty, 0\rbrack$.
Used by the Compute Engine for simplification.
[`ce2395` · Fungrim entry ↗](https://fungrim.org/entry/ce2395)

---

$$\operatorname{AGM}(ca, cb)=c\operatorname{AGM}(a, b)$$

**Holds when** $a\in\mathbb{C}\land b\in\mathbb{C}\land c\in\mathbb{C}\land(a=0\lor b=0\lor c=0\lor\frac{b}{a}\notin\lparen-\infty, 0\rbrack)$.
Used by the Compute Engine for simplification.
[`d60119` · Fungrim entry ↗](https://fungrim.org/entry/d60119)

---

$$\operatorname{AGM}(a, b)=\frac{a+b}{2\operatorname{Hypergeometric2F1}(\frac{1}{2}, \frac{1}{2}, 1, ((a-b)/(a+b))^2)}$$

**Holds when** $a\in\mathbb{C}\land b\in\mathbb{C}\land b\ne0\land\frac{a}{b}\notin\lparen-\infty, 0\rbrack$.
Used by the Compute Engine for simplification.
[`d6d836` · Fungrim entry ↗](https://fungrim.org/entry/d6d836)

---

$$\operatorname{EllipticK}(m)=\frac{\pi}{2\operatorname{AGM}(1, \sqrt{1-m})}$$

**Holds when** $m\in\mathbb{C}$.
Used by the Compute Engine for simplification.
[`e15f43` · Fungrim entry ↗](https://fungrim.org/entry/e15f43)

---

$$\operatorname{AGM}(1, \frac{\sqrt{2}}{2})=\frac{2\sqrt{\pi}^{3}}{\Gamma(1/4)^2}$$

Used by the Compute Engine for simplification.
[`e3896e` · Fungrim entry ↗](https://fungrim.org/entry/e3896e)

---

$$\operatorname{AGM}(a, b)=b\operatorname{AGM}(1, \frac{a}{b})$$

**Holds when** $a\in\mathbb{C}\land b\in\mathbb{C}\land b\ne0\land\frac{a}{b}\notin\lparen-\infty, 0\rbrack$.
Used by the Compute Engine for simplification.
[`ea1d58` · Fungrim entry ↗](https://fungrim.org/entry/ea1d58)

---

$$\operatorname{AGM}(1, 1)=1$$

Used by the Compute Engine for simplification.
[`eb0661` · Fungrim entry ↗](https://fungrim.org/entry/eb0661)

---

$$\operatorname{AGM}(1, 3-2\sqrt{2})=\frac{2(2-\sqrt{2})\sqrt{\pi}^{3}}{\Gamma(1/4)^2}$$

Used by the Compute Engine for simplification.
[`f9190b` · Fungrim entry ↗](https://fungrim.org/entry/f9190b)

---

$$\operatorname{AGM}(a, b)=\operatorname{AGM}(\frac{a+b}{2}, \begin{cases}1&(ab)^{1/2}=0\lor\Re(((a+b)/2)/(ab)^{1/2})\ge0\\-1&\top\end{cases}\sqrt{ab})$$

**Holds when** $a\in\mathbb{C}\land b\in\mathbb{C}$.
Used by the Compute Engine for simplification.
[`fa6ff7` · Fungrim entry ↗](https://fungrim.org/entry/fa6ff7)

---

## Carlson symmetric elliptic integrals

$$\operatorname{CarlsonRD}(0, y, z)=\frac{3\pi}{4}\operatorname{CarlsonHypergeometricR}(-\frac{3}{2}, \bigl\lbrack\frac{1}{2}, \frac{3}{2}\bigr\rbrack, \bigl\lbrack y, z\bigr\rbrack)$$

**Holds when** $y\in\mathbb{C}\setminus\lparen-\infty, 0\rbrack\land z\in\mathbb{C}\setminus\lparen-\infty, 0\rbrack$.
**Symbols:** **CarlsonHypergeometricR** — Carlson multivariate hypergeometric function; **CarlsonRD** — Degenerate Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`00c331` · Fungrim entry ↗](https://fungrim.org/entry/00c331)

---

$$\operatorname{CarlsonRC}(x, -y)=\frac{\mathrm{artanh}(\sqrt{x/(x+y)})-\frac{\pi\imaginaryI}{2}}{\sqrt{x+y}}$$

**Holds when** $x\in\lparen0, \infty\rparen\land y\in\lparen0, \infty\rparen$.
**Symbols:** **CarlsonRC** — Degenerate Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`00cdb7` · Fungrim entry ↗](https://fungrim.org/entry/00cdb7)

---

$$\operatorname{CarlsonRD}(0, 1, 2)=\frac{3\sqrt{2}\Gamma(1/4)^2}{16\sqrt{\pi}}-\frac{3\sqrt{2}\sqrt{\pi}^{3}}{2\Gamma(1/4)^2}$$

**Symbols:** **CarlsonRD** — Degenerate Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`060366` · Fungrim entry ↗](https://fungrim.org/entry/060366)

---

$$\operatorname{CarlsonRG}(-x, -y, -z)=\imaginaryI\operatorname{CarlsonRG}(x, y, z)$$

**Holds when** $x\in\lbrack0, \infty\rparen\land y\in\lbrack0, \infty\rparen\land z\in\lbrack0, \infty\rparen$.
**Symbols:** **CarlsonRG** — Carlson symmetric elliptic integral of the second kind.
Used by the Compute Engine for simplification.
[`092716` · Fungrim entry ↗](https://fungrim.org/entry/092716)

---

$$\operatorname{CarlsonRC}(x, 2x)=\frac{\pi}{4\sqrt{x}}$$

**Holds when** $x\in\mathbb{C}$.
**Symbols:** **CarlsonRC** — Degenerate Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`09a494` · Fungrim entry ↗](https://fungrim.org/entry/09a494)

---

$$\operatorname{CarlsonRJ}(x, w, w, w)=\begin{cases}\frac{3}{2(w-x)}(\operatorname{CarlsonRC}(x, w)-\frac{\sqrt{x}}{w})&x\ne w\\x^{-3/2}&x=w\end{cases}$$

**Holds when** $x\in\mathbb{C}\land w\in\mathbb{C}$.
**Symbols:** **CarlsonRC** — Degenerate Carlson symmetric elliptic integral of the first kind; **CarlsonRJ** — Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`0aa9ac` · Fungrim entry ↗](https://fungrim.org/entry/0aa9ac)

---

$$\operatorname{CarlsonRF}(1, 2, 2)=\frac{\pi}{4}$$

**Symbols:** **CarlsonRF** — Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`0bf328` · Fungrim entry ↗](https://fungrim.org/entry/0bf328)

---

$$\operatorname{CarlsonRC}(x, y)=\begin{cases}\frac{\mathrm{artanh}((1-y/x)^{1/2})}{\sqrt{x-y}}&x\ne y\\\frac{1}{\sqrt{x}}&x=y\end{cases}$$

**Holds when** $x\in\mathbb{C}\land y\in\mathbb{C}\land(x\in\lparen0, \infty\rparen\lor y\in\lparen0, \infty\rparen\land x\notin\lparen-\infty, 0\rparen)$.
**Symbols:** **CarlsonRC** — Degenerate Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`0cf60d` · Fungrim entry ↗](https://fungrim.org/entry/0cf60d)

---

$$\operatorname{CarlsonRF}(0, x, 2x)=\frac{\Gamma(1/4)^2}{\sqrt{x}\times4\sqrt{2\pi}}$$

**Holds when** $x\in\mathbb{C}$.
**Symbols:** **CarlsonRF** — Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`0ed5e2` · Fungrim entry ↗](https://fungrim.org/entry/0ed5e2)

---

$$\operatorname{CarlsonRG}(x, x, y)=\frac{1}{2}\begin{cases}x\operatorname{CarlsonRC}(y, x)+\sqrt{y}&x\ne0\\\sqrt{y}&x=0\end{cases}$$

**Holds when** $x\in\mathbb{C}\land y\in\mathbb{C}$.
**Symbols:** **CarlsonRC** — Degenerate Carlson symmetric elliptic integral of the first kind; **CarlsonRG** — Carlson symmetric elliptic integral of the second kind.
Used by the Compute Engine for simplification.
[`120284` · Fungrim entry ↗](https://fungrim.org/entry/120284)

---

$$\operatorname{WeierstrassP}(\operatorname{CarlsonRF}(z-\operatorname{EllipticRootE}(1, \tau), z-\operatorname{EllipticRootE}(2, \tau), z-\operatorname{EllipticRootE}(3, \tau)), \tau)=z$$

**Holds when** $z\in\mathbb{C}\land\Im(\tau)\gt0$.
**Symbols:** **CarlsonRF** — Carlson symmetric elliptic integral of the first kind; **WeierstrassP** — Weierstrass elliptic function.
Used by the Compute Engine for simplification.
[`124339` · Fungrim entry ↗](https://fungrim.org/entry/124339)

---

$$\operatorname{CarlsonRD}(-x, -y, z)=-\overline{\imaginaryI\operatorname{CarlsonRD}(x, y, -z)}$$

**Holds when** $x\in\lparen0, \infty\rbrack\land y\in\lparen0, \infty\rbrack\land z\in\lparen0, \infty\rbrack$.
**Symbols:** **CarlsonRD** — Degenerate Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`12b1d0` · Fungrim entry ↗](https://fungrim.org/entry/12b1d0)

---

$$\operatorname{CarlsonRF}(0, 0, x)=\begin{cases}\infty&x\ne0\\\tilde\infty&x=0\end{cases}$$

**Holds when** $x\in\mathbb{C}$.
**Symbols:** **CarlsonRF** — Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`13a092` · Fungrim entry ↗](https://fungrim.org/entry/13a092)

---

$$\operatorname{CarlsonRD}(0, 0, -1)=\imaginaryI\infty$$

**Symbols:** **CarlsonRD** — Degenerate Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`14a365` · Fungrim entry ↗](https://fungrim.org/entry/14a365)

---

$$\operatorname{CarlsonRC}(1, 1+y)=\operatorname{Hypergeometric2F1}(1, \frac{1}{2}, \frac{3}{2}, -y)$$

**Holds when** $y\in\mathbb{C}$.
**Symbols:** **CarlsonRC** — Degenerate Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for expansion.
[`157ebb` · Fungrim entry ↗](https://fungrim.org/entry/157ebb)

---

$$\operatorname{CarlsonRD}(\mathrm{lamda}x, \mathrm{lamda}y, \mathrm{lamda}z)=\frac{\operatorname{CarlsonRD}(x, y, z)}{\sqrt{\mathrm{lamda}}^{3}}$$

**Holds when** $x\in\mathbb{C}\land y\in\mathbb{C}\land z\in\mathbb{C}\land\mathrm{lamda}\in\lparen0, \infty\rparen$.
**Symbols:** **CarlsonRD** — Degenerate Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`197a91` · Fungrim entry ↗](https://fungrim.org/entry/197a91)

---

$$\operatorname{CarlsonRC}(1, 0)=\infty$$

**Symbols:** **CarlsonRC** — Degenerate Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`1acb07` · Fungrim entry ↗](https://fungrim.org/entry/1acb07)

---

$$\operatorname{CarlsonRJ}(0, 0, 1, -1)=-\infty$$

**Symbols:** **CarlsonRJ** — Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`1b6362` · Fungrim entry ↗](https://fungrim.org/entry/1b6362)

---

$$\operatorname{CarlsonRD}(1, 1, 1)=1$$

**Symbols:** **CarlsonRD** — Degenerate Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`1c0fee` · Fungrim entry ↗](https://fungrim.org/entry/1c0fee)

---

$$\operatorname{CarlsonRD}(x, y, z)=\operatorname{CarlsonRD}(y, x, z)$$

**Holds when** $x\in\mathbb{C}\land y\in\mathbb{C}\land z\in\mathbb{C}$.
**Symbols:** **CarlsonRD** — Degenerate Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for expansion.
[`1e8061` · Fungrim entry ↗](https://fungrim.org/entry/1e8061)

---

$$\operatorname{CarlsonRJ}(0, \imaginaryI, -\imaginaryI, 1)=\frac{3\Gamma(1/4)^2}{8\sqrt{\pi}}$$

**Symbols:** **CarlsonRJ** — Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`1eaaed` · Fungrim entry ↗](https://fungrim.org/entry/1eaaed)

---

$$\operatorname{CarlsonRJ}(x, x, x, w)=\begin{cases}\frac{3}{x-w}(\operatorname{CarlsonRC}(x, w)-\frac{1}{\sqrt{x}})&x\ne w\\w^{-3/2}&x=w\end{cases}$$

**Holds when** $x\in\mathbb{C}\land w\in\mathbb{C}$.
**Symbols:** **CarlsonRC** — Degenerate Carlson symmetric elliptic integral of the first kind; **CarlsonRJ** — Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`1faf7a` · Fungrim entry ↗](https://fungrim.org/entry/1faf7a)

---

$$\operatorname{CarlsonRF}(-x, -y, z)=\overline{\imaginaryI\operatorname{CarlsonRF}(x, y, -z)}$$

**Holds when** $x\in\lbrack0, \infty\rparen\land y\in\lbrack0, \infty\rparen\land z\in\lbrack0, \infty\rparen$.
**Symbols:** **CarlsonRF** — Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`23e0a7` · Fungrim entry ↗](https://fungrim.org/entry/23e0a7)

---

$$\operatorname{CarlsonRF}(x, y, z)=2\operatorname{CarlsonRF}(x+\sqrt{x}\sqrt{y}+\sqrt{y}\sqrt{z}+\sqrt{x}\sqrt{z}, y+\sqrt{x}\sqrt{y}+\sqrt{y}\sqrt{z}+\sqrt{x}\sqrt{z}, z+\sqrt{x}\sqrt{y}+\sqrt{y}\sqrt{z}+\sqrt{x}\sqrt{z})$$

**Holds when** $x\in\mathbb{C}\land y\in\mathbb{C}\land z\in\mathbb{C}$.
**Symbols:** **CarlsonRF** — Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`2499cd` · Fungrim entry ↗](https://fungrim.org/entry/2499cd)

---

$$\operatorname{CarlsonRG}(1, 1, 1)=1$$

**Symbols:** **CarlsonRG** — Carlson symmetric elliptic integral of the second kind.
Used by the Compute Engine for simplification.
[`250ff1` · Fungrim entry ↗](https://fungrim.org/entry/250ff1)

---

$$\operatorname{CarlsonRC}(1, -1)=\frac{1}{2}\sqrt{2}\ln(1+\sqrt{2})-\frac{\pi\sqrt{2}}{4}\imaginaryI$$

**Symbols:** **CarlsonRC** — Degenerate Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`25435b` · Fungrim entry ↗](https://fungrim.org/entry/25435b)

---

$$\operatorname{CarlsonRF}(0, x, -(cx))=\begin{cases}\operatorname{EllipticK}(1+c)&\Im(x)\lt0\lor\Im(x)=0\land\Re(x)\ge0\\\operatorname{EllipticK}(1+c)+2\imaginaryI\operatorname{EllipticK}(-c)&\top\end{cases}/\sqrt{x}$$

**Holds when** $x\in\mathbb{C}\land c\in\lbrack0, \infty\rparen$.
**Symbols:** **CarlsonRF** — Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`271b73` · Fungrim entry ↗](https://fungrim.org/entry/271b73)

---

$$\operatorname{CarlsonRF}(0, 1, 2)=\frac{\Gamma(1/4)^2}{4\sqrt{2\pi}}$$

**Symbols:** **CarlsonRF** — Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`28237a` · Fungrim entry ↗](https://fungrim.org/entry/28237a)

---

$$\mathrm{artanh}(\frac{x}{y})=x\operatorname{CarlsonRC}(y^2, y^2-x^2)$$

**Holds when** $y\in\lparen0, \infty\rparen\land x\in\lparen-y, y\rparen$.
**Symbols:** **CarlsonRC** — Degenerate Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`2cdd2f` · Fungrim entry ↗](https://fungrim.org/entry/2cdd2f)

---

$$\operatorname{CarlsonRD}(0, -1, 1)=\frac{3\Gamma(1/4)^2}{8\sqrt{2\pi}}(1-\imaginaryI)-\frac{3\sqrt{2}\sqrt{\pi}^{3}}{2\Gamma(1/4)^2}(1+\imaginaryI)$$

**Symbols:** **CarlsonRD** — Degenerate Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`2dcf0c` · Fungrim entry ↗](https://fungrim.org/entry/2dcf0c)

---

$$\operatorname{CarlsonRJ}(1, -1, -1, -1)=-\frac{3}{4}-\frac{1}{8}\times3\sqrt{2}\ln(1+\sqrt{2})+\frac{1}{16}\times3\sqrt{2}\pi\imaginaryI$$

**Symbols:** **CarlsonRJ** — Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`303827` · Fungrim entry ↗](https://fungrim.org/entry/303827)

---

$$\operatorname{CarlsonRD}(1, -1, -1)=-\frac{3}{4}-\frac{1}{8}\times3\sqrt{2}\ln(1+\sqrt{2})+\frac{1}{16}\times3\sqrt{2}\pi\imaginaryI$$

**Symbols:** **CarlsonRD** — Degenerate Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`3047b1` · Fungrim entry ↗](https://fungrim.org/entry/3047b1)

---

$$\operatorname{CarlsonRD}(x, y, z)=2\operatorname{CarlsonRD}(x+\sqrt{x}\sqrt{y}+\sqrt{y}\sqrt{z}+\sqrt{x}\sqrt{z}, y+\sqrt{x}\sqrt{y}+\sqrt{y}\sqrt{z}+\sqrt{x}\sqrt{z}, z+\sqrt{x}\sqrt{y}+\sqrt{y}\sqrt{z}+\sqrt{x}\sqrt{z})+\frac{3}{\sqrt{z}(z+\sqrt{x}\sqrt{y}+\sqrt{y}\sqrt{z}+\sqrt{x}\sqrt{z})}$$

**Holds when** $x\in\mathbb{C}\land y\in\mathbb{C}\land z\in\mathbb{C}\land z\ne0$.
**Symbols:** **CarlsonRD** — Degenerate Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`31a3ba` · Fungrim entry ↗](https://fungrim.org/entry/31a3ba)

---

$$\arccos(\frac{x}{y})=\sqrt{y^2-x^2}\operatorname{CarlsonRC}(x^2, y^2)$$

**Holds when** $y\in\lparen0, \infty\rparen\land x\in\lbrack0, y\rbrack$.
**Symbols:** **CarlsonRC** — Degenerate Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`33e034` · Fungrim entry ↗](https://fungrim.org/entry/33e034)

---

$$\operatorname{CarlsonRJ}(0, 0, -1, -1)=\imaginaryI\infty$$

**Symbols:** **CarlsonRJ** — Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`3567c5` · Fungrim entry ↗](https://fungrim.org/entry/3567c5)

---

$$\operatorname{CarlsonRC}(0, -1)=-\frac{\pi\imaginaryI}{2}$$

**Symbols:** **CarlsonRC** — Degenerate Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`35cb93` · Fungrim entry ↗](https://fungrim.org/entry/35cb93)

---

$$\operatorname{CarlsonRD}(0, y, z)=\frac{3\pi}{4}\operatorname{CarlsonHypergeometricR}(-\frac{3}{2}, \bigl\lbrack\frac{1}{2}, \frac{1}{2}, \frac{1}{2}, \frac{1}{2}\bigr\rbrack, \bigl\lbrack y, z, z, z\bigr\rbrack)$$

**Holds when** $y\in\mathbb{C}\setminus\lparen-\infty, 0\rbrack\land z\in\mathbb{C}\setminus\lparen-\infty, 0\rbrack$.
**Symbols:** **CarlsonHypergeometricR** — Carlson multivariate hypergeometric function; **CarlsonRD** — Degenerate Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`37ffb7` · Fungrim entry ↗](https://fungrim.org/entry/37ffb7)

---

$$\operatorname{CarlsonRF}(x+\mathrm{lamda}, y+\mathrm{lamda}, \mathrm{lamda})+\operatorname{CarlsonRF}(x+\frac{xy}{\mathrm{lamda}}, y+\frac{xy}{\mathrm{lamda}}, \frac{xy}{\mathrm{lamda}})=\operatorname{CarlsonRF}(x, y, 0)$$

**Holds when** $x\in\lparen0, \infty\rparen\land y\in\lparen0, \infty\rparen\land\mathrm{lamda}\in\mathbb{C}\setminus\lparen-\infty, 0\rbrack$.
**Symbols:** **CarlsonRF** — Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`38fa65` · Fungrim entry ↗](https://fungrim.org/entry/38fa65)

---

$$\operatorname{CarlsonRJ}(1, 2, 2, 2)=\frac{3\pi}{8}-\frac{3}{4}$$

**Symbols:** **CarlsonRJ** — Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`397051` · Fungrim entry ↗](https://fungrim.org/entry/397051)

---

$$\ln(\frac{x}{y})=(x-y)\operatorname{CarlsonRC}(\frac{(x+y)^2}{4}, xy)$$

**Holds when** $y\in\lparen0, \infty\rparen\land x\in\lparen0, \infty\rparen$.
**Symbols:** **CarlsonRC** — Degenerate Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`398bb7` · Fungrim entry ↗](https://fungrim.org/entry/398bb7)

---

$$\operatorname{CarlsonRF}(0, -1, -1)=-\frac{\pi\imaginaryI}{2}$$

**Symbols:** **CarlsonRF** — Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`3a84d6` · Fungrim entry ↗](https://fungrim.org/entry/3a84d6)

---

$$\operatorname{CarlsonRJ}(0, y, z, \sqrt{y}\sqrt{z})=\frac{3}{2\sqrt{y}\sqrt{z}}\operatorname{CarlsonRF}(0, y, z)$$

**Holds when** $y\in\mathbb{C}\land z\in\mathbb{C}$.
**Symbols:** **CarlsonRF** — Carlson symmetric elliptic integral of the first kind; **CarlsonRJ** — Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`3b6175` · Fungrim entry ↗](https://fungrim.org/entry/3b6175)

---

$$\operatorname{CarlsonRJ}(x, y, z, z)=\operatorname{CarlsonRD}(x, y, z)$$

**Holds when** $x\in\mathbb{C}\land y\in\mathbb{C}\land z\in\mathbb{C}$.
**Symbols:** **CarlsonRD** — Degenerate Carlson symmetric elliptic integral of the third kind; **CarlsonRJ** — Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`3dd30a` · Fungrim entry ↗](https://fungrim.org/entry/3dd30a)

---

$$\operatorname{CarlsonRD}(0, y, 1)=\begin{cases}\frac{3(\operatorname{EllipticK}(1-y)-\operatorname{EllipticE}(1-y))}{1-y}&y\ne1\\\frac{3\pi}{4}&y=1\end{cases}$$

**Holds when** $y\in\mathbb{C}$.
**Symbols:** **CarlsonRD** — Degenerate Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`3e05c6` · Fungrim entry ↗](https://fungrim.org/entry/3e05c6)

---

$$\operatorname{CarlsonRG}(0, x, 2x)=\sqrt{x}(\frac{\Gamma(1/4)^2}{8\sqrt{2\pi}}+\frac{\sqrt{\pi}^{3}}{\sqrt{2}\Gamma(1/4)^2})$$

**Holds when** $x\in\mathbb{C}$.
**Symbols:** **CarlsonRG** — Carlson symmetric elliptic integral of the second kind.
Used by the Compute Engine for simplification.
[`3f1547` · Fungrim entry ↗](https://fungrim.org/entry/3f1547)

---

$$\operatorname{CarlsonRG}(0, 1, x)=\frac{\operatorname{EllipticE}(1-x)}{2}$$

**Holds when** $x\in\mathbb{C}$.
**Symbols:** **CarlsonRG** — Carlson symmetric elliptic integral of the second kind.
Used by the Compute Engine for simplification.
[`3f6d40` · Fungrim entry ↗](https://fungrim.org/entry/3f6d40)

---

$$\operatorname{CarlsonRG}(-x, -y, z)=-\overline{\imaginaryI\operatorname{CarlsonRG}(x, y, -z)}$$

**Holds when** $x\in\lbrack0, \infty\rparen\land y\in\lbrack0, \infty\rparen\land z\in\lbrack0, \infty\rparen$.
**Symbols:** **CarlsonRG** — Carlson symmetric elliptic integral of the second kind.
Used by the Compute Engine for simplification.
[`4091ad` · Fungrim entry ↗](https://fungrim.org/entry/4091ad)

---

$$\operatorname{CarlsonRF}(0, x, y)=\operatorname{EllipticK}(1-y/x)/\sqrt{x}$$

**Holds when** $x\in\mathbb{C}\land y\in\mathbb{C}\land\left|\arg(x)-\arg(y)\right|\lt\pi$.
**Symbols:** **CarlsonRF** — Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`415ff0` · Fungrim entry ↗](https://fungrim.org/entry/415ff0)

---

$$\mathrm{arsinh}(\frac{x}{y})=x\operatorname{CarlsonRC}(y^2+x^2, y^2)$$

**Holds when** $y\in\lparen0, \infty\rparen\land x\in\mathbb{R}$.
**Symbols:** **CarlsonRC** — Degenerate Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`423b36` · Fungrim entry ↗](https://fungrim.org/entry/423b36)

---

$$\operatorname{CarlsonRC}(x, y)=\operatorname{CarlsonHypergeometricR}(-\frac{1}{2}, \bigl\lbrack\frac{1}{2}, \frac{1}{2}, \frac{1}{2}\bigr\rbrack, \bigl\lbrack x, y, y\bigr\rbrack)$$

**Holds when** $x\in\mathbb{C}\setminus\lparen-\infty, 0\rparen\land y\in\mathbb{C}\setminus\lparen-\infty, 0\rbrack$.
**Symbols:** **CarlsonHypergeometricR** — Carlson multivariate hypergeometric function; **CarlsonRC** — Degenerate Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`42c7f1` · Fungrim entry ↗](https://fungrim.org/entry/42c7f1)

---

$$\operatorname{CarlsonRJ}(1, 2, 2, 4)=\frac{1}{24}(9-4\sqrt{3})\pi$$

**Symbols:** **CarlsonRJ** — Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`44d300` · Fungrim entry ↗](https://fungrim.org/entry/44d300)

---

$$\operatorname{CarlsonRG}(x, y, z)=2\operatorname{CarlsonRG}(x+\sqrt{x}\sqrt{y}+\sqrt{y}\sqrt{z}+\sqrt{x}\sqrt{z}, y+\sqrt{x}\sqrt{y}+\sqrt{y}\sqrt{z}+\sqrt{x}\sqrt{z}, z+\sqrt{x}\sqrt{y}+\sqrt{y}\sqrt{z}+\sqrt{x}\sqrt{z})-\frac{1}{2}((\sqrt{x}\sqrt{y}+\sqrt{y}\sqrt{z}+\sqrt{x}\sqrt{z})\operatorname{CarlsonRF}(x, y, z)+\sqrt{x}+\sqrt{y}+\sqrt{z})$$

**Holds when** $x\in\mathbb{C}\land y\in\mathbb{C}\land z\in\mathbb{C}\land(x\ne0\land y\ne0\lor x\ne0\land z\ne0\lor y\ne0\land z\ne0)$.
**Symbols:** **CarlsonRF** — Carlson symmetric elliptic integral of the first kind; **CarlsonRG** — Carlson symmetric elliptic integral of the second kind.
Used by the Compute Engine for simplification.
[`47cf5d` · Fungrim entry ↗](https://fungrim.org/entry/47cf5d)

---

$$\operatorname{CarlsonRG}(0, x, -(cx))=\frac{\sqrt{x}}{2}\begin{cases}\operatorname{EllipticE}(1+c)&\Im(x)\lt0\lor\Im(x)=0\land\Re(x)\ge0\\\operatorname{EllipticE}(1+c)+2\imaginaryI(\operatorname{EllipticK}(-c)-\operatorname{EllipticE}(-c))&\top\end{cases}$$

**Holds when** $x\in\mathbb{C}\land c\in\lbrack0, \infty\rparen$.
**Symbols:** **CarlsonRG** — Carlson symmetric elliptic integral of the second kind.
Used by the Compute Engine for simplification.
[`48333c` · Fungrim entry ↗](https://fungrim.org/entry/48333c)

---

$$\operatorname{CarlsonRD}(-1, -1, -1)=\imaginaryI$$

**Symbols:** **CarlsonRD** — Degenerate Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`4a2403` · Fungrim entry ↗](https://fungrim.org/entry/4a2403)

---

$$\operatorname{CarlsonRC}(-x, y)=\overline{\imaginaryI\operatorname{CarlsonRC}(x, -y)}$$

**Holds when** $x\in\lparen0, \infty\rparen\land y\in\lparen0, \infty\rparen$.
**Symbols:** **CarlsonRC** — Degenerate Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`4becdd` · Fungrim entry ↗](https://fungrim.org/entry/4becdd)

---

$$\operatorname{CarlsonRF}(0, 2, 4)=\frac{\Gamma(1/4)^2}{8\sqrt{\pi}}$$

**Symbols:** **CarlsonRF** — Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`4c1988` · Fungrim entry ↗](https://fungrim.org/entry/4c1988)

---

$$\operatorname{CarlsonRJ}(1, -1, -1, 1)=\frac{1}{4}\times3\sqrt{2}\ln(1+\sqrt{2})-\frac{3}{2}-\frac{1}{8}\times3\sqrt{2}\pi\imaginaryI$$

**Symbols:** **CarlsonRJ** — Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`4c1db8` · Fungrim entry ↗](https://fungrim.org/entry/4c1db8)

---

$$\operatorname{CarlsonRJ}(x, x, x, x)=x^{-\frac{3}{2}}$$

**Holds when** $x\in\mathbb{C}$.
**Symbols:** **CarlsonRJ** — Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`4c882a` · Fungrim entry ↗](https://fungrim.org/entry/4c882a)

---

$$\operatorname{CarlsonRF}(1, 1, 2)=\ln(1+\sqrt{2})$$

**Symbols:** **CarlsonRF** — Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`4cd504` · Fungrim entry ↗](https://fungrim.org/entry/4cd504)

---

$$\operatorname{CarlsonRD}(1, 2, 2)=\frac{3\pi}{8}-\frac{3}{4}$$

**Symbols:** **CarlsonRD** — Degenerate Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`4d2c10` · Fungrim entry ↗](https://fungrim.org/entry/4d2c10)

---

$$\operatorname{CarlsonRG}(1, 1, 2)=\frac{\sqrt{2}}{2}+\frac{\ln(1+\sqrt{2})}{2}$$

**Symbols:** **CarlsonRG** — Carlson symmetric elliptic integral of the second kind.
Used by the Compute Engine for simplification.
[`4d7098` · Fungrim entry ↗](https://fungrim.org/entry/4d7098)

---

$$\operatorname{CarlsonRJ}(\mathrm{lamda}x, \mathrm{lamda}y, \mathrm{lamda}z, \mathrm{lamda}w)=\frac{\operatorname{CarlsonRJ}(x, y, z, w)}{\sqrt{\mathrm{lamda}}^{3}}$$

**Holds when** $x\in\mathbb{C}\land y\in\mathbb{C}\land z\in\mathbb{C}\land w\in\mathbb{C}\land\mathrm{lamda}\in\lparen0, \infty\rparen$.
**Symbols:** **CarlsonRJ** — Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`4e21c7` · Fungrim entry ↗](https://fungrim.org/entry/4e21c7)

---

$$\operatorname{CarlsonRD}(0, y, z)=\frac{\begin{cases}\frac{3(\operatorname{EllipticE}(1-z/y)-(z/y)\operatorname{EllipticK}(1-z/y))}{(z/y)(1-z/y)}&z\ne0\land z\ne y\\\frac{3\pi}{4}&z=y\\\tilde\infty&z=0\end{cases}}{\sqrt{y}^{3}}$$

**Holds when** $y\in\mathbb{C}\setminus\lbrace0\rbrace\land z\in\mathbb{C}\land\left|\arg(y)-\arg(z)\right|\lt\pi$.
**Symbols:** **CarlsonRD** — Degenerate Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`4e4380` · Fungrim entry ↗](https://fungrim.org/entry/4e4380)

---

$$\operatorname{CarlsonRJ}(x+\mathrm{lamda}, y+\mathrm{lamda}, \mathrm{lamda}, w+\mathrm{lamda})+\operatorname{CarlsonRJ}(x+\frac{xy}{\mathrm{lamda}}, y+\frac{xy}{\mathrm{lamda}}, \frac{xy}{\mathrm{lamda}}, w+\frac{xy}{\mathrm{lamda}})=\operatorname{CarlsonRJ}(x, y, 0, w)-3\operatorname{CarlsonRC}(w^2(\mathrm{lamda}+\frac{xy}{\mathrm{lamda}}+x+y), w\times(w+\mathrm{lamda})(w+\frac{xy}{\mathrm{lamda}}))$$

**Holds when** $x\in\lparen0, \infty\rparen\land y\in\lparen0, \infty\rparen\land w\in\lparen0, \infty\rparen\land\mathrm{lamda}\in\mathbb{C}\setminus\lparen-\infty, 0\rbrack$.
**Symbols:** **CarlsonRC** — Degenerate Carlson symmetric elliptic integral of the first kind; **CarlsonRJ** — Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`4eac3f` · Fungrim entry ↗](https://fungrim.org/entry/4eac3f)

---

$$\operatorname{CarlsonRJ}(0, 1, 1, 2)=\frac{3\pi}{4+2\sqrt{2}}$$

**Symbols:** **CarlsonRJ** — Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`522f54` · Fungrim entry ↗](https://fungrim.org/entry/522f54)

---

$$\operatorname{CarlsonRJ}(1, 1, -1, -1)=(\frac{1}{4}\times3\sqrt{2}\ln(1+\sqrt{2})-\frac{3}{2})\imaginaryI-\frac{1}{8}\times3\sqrt{2}\pi$$

**Symbols:** **CarlsonRJ** — Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`534335` · Fungrim entry ↗](https://fungrim.org/entry/534335)

---

$$\operatorname{CarlsonRF}(0, x, cx)=\frac{\operatorname{EllipticK}(1-c)}{\sqrt{x}}$$

**Holds when** $x\in\mathbb{C}\land c\in\lbrack0, \infty\rparen$.
**Symbols:** **CarlsonRF** — Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`538c8c` · Fungrim entry ↗](https://fungrim.org/entry/538c8c)

---

$$\operatorname{CarlsonRF}(0, 1, x)=\operatorname{EllipticK}(1-x)$$

**Holds when** $x\in\mathbb{C}$.
**Symbols:** **CarlsonRF** — Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`53d869` · Fungrim entry ↗](https://fungrim.org/entry/53d869)

---

$$\operatorname{CarlsonRD}(1, 1, -1)=(\frac{1}{4}\times3\sqrt{2}\ln(1+\sqrt{2})-\frac{3}{2})\imaginaryI-\frac{1}{8}\times3\sqrt{2}\pi$$

**Symbols:** **CarlsonRD** — Degenerate Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`545e8b` · Fungrim entry ↗](https://fungrim.org/entry/545e8b)

---

$$\operatorname{CarlsonRJ}(0, 0, 0, 0)=\tilde\infty$$

**Symbols:** **CarlsonRJ** — Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`55cd70` · Fungrim entry ↗](https://fungrim.org/entry/55cd70)

---

$$\operatorname{CarlsonRC}(-1, 0)=-(\imaginaryI\infty)$$

**Symbols:** **CarlsonRC** — Degenerate Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`56d1bc` · Fungrim entry ↗](https://fungrim.org/entry/56d1bc)

---

$$\arcsin(\frac{x}{y})=x\operatorname{CarlsonRC}(y^2-x^2, y^2)$$

**Holds when** $y\in\lparen0, \infty\rparen\land x\in\lbrack-y, y\rbrack$.
**Symbols:** **CarlsonRC** — Degenerate Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`584a61` · Fungrim entry ↗](https://fungrim.org/entry/584a61)

---

$$\operatorname{CarlsonRJ}(0, y, z, w)=\frac{3\pi}{4}\operatorname{CarlsonHypergeometricR}(-\frac{3}{2}, \bigl\lbrack\frac{1}{2}, \frac{1}{2}, 1\bigr\rbrack, \bigl\lbrack y, z, w\bigr\rbrack)$$

**Holds when** $y\in\mathbb{C}\setminus\lparen-\infty, 0\rbrack\land z\in\mathbb{C}\setminus\lparen-\infty, 0\rbrack\land w\in\mathbb{C}\setminus\lparen-\infty, 0\rbrack$.
**Symbols:** **CarlsonHypergeometricR** — Carlson multivariate hypergeometric function; **CarlsonRJ** — Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`5a8f57` · Fungrim entry ↗](https://fungrim.org/entry/5a8f57)

---

$$\operatorname{CarlsonRF}(-x, -y, -z)=-(\imaginaryI\operatorname{CarlsonRF}(x, y, z))$$

**Holds when** $x\in\lbrack0, \infty\rparen\land y\in\lbrack0, \infty\rparen\land z\in\lbrack0, \infty\rparen$.
**Symbols:** **CarlsonRF** — Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`5ab6bf` · Fungrim entry ↗](https://fungrim.org/entry/5ab6bf)

---

$$\operatorname{CarlsonRC}(x, y)=\begin{cases}\frac{\arctan((y/x-1)^{1/2})}{\sqrt{y-x}}&x\lt y\\\frac{1}{\sqrt{x}}&x=y\\\frac{\mathrm{artanh}((1-y/x)^{1/2})}{\sqrt{x-y}}&x\gt y\end{cases}$$

**Holds when** $x\in\lparen0, \infty\rparen\land y\in\lparen0, \infty\rparen$.
**Symbols:** **CarlsonRC** — Degenerate Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`5ada5f` · Fungrim entry ↗](https://fungrim.org/entry/5ada5f)

---

$$\operatorname{CarlsonRF}(0, -1, -2)=-(\frac{\Gamma(1/4)^2}{4\sqrt{2\pi}}\imaginaryI)$$

**Symbols:** **CarlsonRF** — Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`5c178f` · Fungrim entry ↗](https://fungrim.org/entry/5c178f)

---

$$\operatorname{CarlsonRC}(0, 0)=\tilde\infty$$

**Symbols:** **CarlsonRC** — Degenerate Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`5c2b08` · Fungrim entry ↗](https://fungrim.org/entry/5c2b08)

---

$$\operatorname{CarlsonRJ}(x, x, x, w)=\operatorname{CarlsonRD}(w, w, x)$$

**Holds when** $x\in\mathbb{C}\land w\in\mathbb{C}$.
**Symbols:** **CarlsonRD** — Degenerate Carlson symmetric elliptic integral of the third kind; **CarlsonRJ** — Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`5c6f10` · Fungrim entry ↗](https://fungrim.org/entry/5c6f10)

---

$$\operatorname{CarlsonRG}(x, y, y)=\frac{1}{2}\begin{cases}y\operatorname{CarlsonRC}(x, y)+\sqrt{x}&y\ne0\\\sqrt{x}&y=0\end{cases}$$

**Holds when** $x\in\mathbb{C}\land y\in\mathbb{C}$.
**Symbols:** **CarlsonRC** — Degenerate Carlson symmetric elliptic integral of the first kind; **CarlsonRG** — Carlson symmetric elliptic integral of the second kind.
Used by the Compute Engine for simplification.
[`5d0c95` · Fungrim entry ↗](https://fungrim.org/entry/5d0c95)

---

$$\operatorname{CarlsonRD}(0, 1, z)=\begin{cases}\frac{3(\operatorname{EllipticE}(1-z)-z\operatorname{EllipticK}(1-z))}{z\times(1-z)}&z\ne0\land z\ne1\\\frac{3\pi}{4}&z=1\\\tilde\infty&z=0\end{cases}$$

**Holds when** $z\in\mathbb{C}$.
**Symbols:** **CarlsonRD** — Degenerate Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`61c002` · Fungrim entry ↗](https://fungrim.org/entry/61c002)

---

$$\operatorname{CarlsonRC}(x, y)=\operatorname{CarlsonRF}(x, y, y)$$

**Holds when** $x\in\mathbb{C}\land y\in\mathbb{C}$.
**Symbols:** **CarlsonRC** — Degenerate Carlson symmetric elliptic integral of the first kind; **CarlsonRF** — Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for expansion.
[`61f98d` · Fungrim entry ↗](https://fungrim.org/entry/61f98d)

---

$$\operatorname{CarlsonRJ}(0, -1, 1, 1)=\frac{3\Gamma(1/4)^2}{8\sqrt{2\pi}}(1-\imaginaryI)-\frac{3\sqrt{2}\sqrt{\pi}^{3}}{2\Gamma(1/4)^2}(1+\imaginaryI)$$

**Symbols:** **CarlsonRJ** — Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`62b0c4` · Fungrim entry ↗](https://fungrim.org/entry/62b0c4)

---

$$\operatorname{CarlsonRD}(0, 2, 1)=\frac{3\sqrt{2}\sqrt{\pi}^{3}}{\Gamma(1/4)^2}$$

**Symbols:** **CarlsonRD** — Degenerate Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`63644d` · Fungrim entry ↗](https://fungrim.org/entry/63644d)

---

$$\operatorname{CarlsonRF}(x, x, y)=\begin{cases}\frac{\arctan((x/y-1)^{1/2})}{\sqrt{x-y}}&x\ne y\\\frac{1}{\sqrt{x}}&x=y\end{cases}$$

**Holds when** $x\in\mathbb{C}\land y\in\mathbb{C}\land(y\in\lparen0, \infty\rparen\lor x\in\lparen0, \infty\rparen\land y\notin\lparen-\infty, 0\rparen)$.
**Symbols:** **CarlsonRF** — Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`649dc0` · Fungrim entry ↗](https://fungrim.org/entry/649dc0)

---

$$\operatorname{CarlsonRJ}(0, 1, 1, 1)=\frac{3\pi}{4}$$

**Symbols:** **CarlsonRJ** — Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`64a808` · Fungrim entry ↗](https://fungrim.org/entry/64a808)

---

$$\operatorname{CarlsonRJ}(-x, -y, -z, -w)=\imaginaryI\operatorname{CarlsonRJ}(x, y, z, w)$$

**Holds when** $x\in\lparen0, \infty\rbrack\land y\in\lparen0, \infty\rbrack\land z\in\lparen0, \infty\rbrack\land w\in\lparen0, \infty\rbrack$.
**Symbols:** **CarlsonRJ** — Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`64d87a` · Fungrim entry ↗](https://fungrim.org/entry/64d87a)

---

$$\operatorname{CarlsonRJ}(x, y, z, w)=\operatorname{CarlsonRJ}(x, z, y, w)=\operatorname{CarlsonRJ}(y, x, z, w)=\operatorname{CarlsonRJ}(y, z, x, w)=\operatorname{CarlsonRJ}(z, x, y, w)=\operatorname{CarlsonRJ}(z, y, x, w)$$

**Holds when** $x\in\mathbb{C}\land y\in\mathbb{C}\land z\in\mathbb{C}\land w\in\mathbb{C}$.
**Symbols:** **CarlsonRJ** — Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for expansion.
[`655a2b` · Fungrim entry ↗](https://fungrim.org/entry/655a2b)

---

$$\operatorname{CarlsonRF}(-1, -1, -1)=-\imaginaryI$$

**Symbols:** **CarlsonRF** — Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`6674bb` · Fungrim entry ↗](https://fungrim.org/entry/6674bb)

---

$$\operatorname{CarlsonRF}(0, \frac{\Gamma(1/4)^4}{16\pi}, \frac{\Gamma(1/4)^4}{32\pi})=1$$

**Symbols:** **CarlsonRF** — Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`67e015` · Fungrim entry ↗](https://fungrim.org/entry/67e015)

---

$$\operatorname{CarlsonRF}(0, \frac{1}{2}, 1)=\frac{\Gamma(1/4)^2}{4\sqrt{\pi}}$$

**Symbols:** **CarlsonRF** — Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`6c4567` · Fungrim entry ↗](https://fungrim.org/entry/6c4567)

---

$$\operatorname{CarlsonRD}(x, y, z)+\operatorname{CarlsonRD}(y, z, x)+\operatorname{CarlsonRD}(z, x, y)=\frac{3}{\sqrt{x}\sqrt{y}\sqrt{z}}$$

**Holds when** $x\in\mathbb{C}\land y\in\mathbb{C}\land z\in\mathbb{C}\land x\ne0\land y\ne0$ &nbsp;_or_&nbsp; $z\ne0$.
**Symbols:** **CarlsonRD** — Degenerate Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`6dda7a` · Fungrim entry ↗](https://fungrim.org/entry/6dda7a)

---

$$\operatorname{CarlsonRJ}(1, 1, 2, 4)=\ln(1+\sqrt{2})-\frac{\sqrt{2}\pi}{8}$$

**Symbols:** **CarlsonRJ** — Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`6e9544` · Fungrim entry ↗](https://fungrim.org/entry/6e9544)

---

$$\operatorname{CarlsonRC}(x, y)=\begin{cases}\frac{\arccos((x/y)^{1/2})}{\sqrt{y-x}}&x\lt y\\\frac{1}{\sqrt{x}}&x=y\\\frac{\mathrm{arcosh}((x/y)^{1/2})}{\sqrt{x-y}}&x\gt y\end{cases}$$

**Holds when** $x\in\lparen0, \infty\rparen\land y\in\lparen0, \infty\rparen$.
**Symbols:** **CarlsonRC** — Degenerate Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`718f3a` · Fungrim entry ↗](https://fungrim.org/entry/718f3a)

---

$$\operatorname{CarlsonRC}(1, x)=\operatorname{Hypergeometric2F1}(1, \frac{1}{2}, \frac{3}{2}, 1-x)$$

**Holds when** $x\in\mathbb{C}$.
**Symbols:** **CarlsonRC** — Degenerate Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`72b5bd` · Fungrim entry ↗](https://fungrim.org/entry/72b5bd)

---

$$\operatorname{CarlsonRJ}(0, y, z, w)=\frac{3\pi}{4}\operatorname{CarlsonHypergeometricR}(-\frac{3}{2}, \bigl\lbrack\frac{1}{2}, \frac{1}{2}, \frac{1}{2}, \frac{1}{2}\bigr\rbrack, \bigl\lbrack y, z, w, w\bigr\rbrack)$$

**Holds when** $y\in\mathbb{C}\setminus\lparen-\infty, 0\rbrack\land z\in\mathbb{C}\setminus\lparen-\infty, 0\rbrack\land w\in\mathbb{C}\setminus\lparen-\infty, 0\rbrack$.
**Symbols:** **CarlsonHypergeometricR** — Carlson multivariate hypergeometric function; **CarlsonRJ** — Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`7314c4` · Fungrim entry ↗](https://fungrim.org/entry/7314c4)

---

$$\operatorname{CarlsonRC}(x, -(cx))=\frac{\begin{cases}\mathrm{artanh}((c+1)^{1/2})&\Im(x)\lt0\lor\Im(x)=0\land\Re(x)\ge0\\\mathrm{artanh}((c+1)^{1/2})+\pi\imaginaryI&\top\end{cases}}{\sqrt{(c+1)x}}$$

**Holds when** $x\in\mathbb{C}\land c\in\lparen0, \infty\rparen$.
**Symbols:** **CarlsonRC** — Degenerate Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`7348e3` · Fungrim entry ↗](https://fungrim.org/entry/7348e3)

---

$$\operatorname{CarlsonRD}(0, 0, 1)=\infty$$

**Symbols:** **CarlsonRD** — Degenerate Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`748131` · Fungrim entry ↗](https://fungrim.org/entry/748131)

---

$$2\operatorname{CarlsonRG}(x, y, z)=z\operatorname{CarlsonRF}(x, y, z)-(\frac{1}{3}(x-z)(y-z))\operatorname{CarlsonRD}(x, y, z)+\frac{\sqrt{x}\sqrt{y}}{\sqrt{z}}$$

**Holds when** $x\in\mathbb{C}\land y\in\mathbb{C}\land z\in\mathbb{C}\land(x\ne0\lor y\ne0)\land z\ne0$.
**Symbols:** **CarlsonRD** — Degenerate Carlson symmetric elliptic integral of the third kind; **CarlsonRF** — Carlson symmetric elliptic integral of the first kind; **CarlsonRG** — Carlson symmetric elliptic integral of the second kind.
Used by the Compute Engine for simplification.
[`7609c8` · Fungrim entry ↗](https://fungrim.org/entry/7609c8)

---

$$\operatorname{CarlsonRD}(x, x, y)=\begin{cases}\frac{3}{y-x}(\operatorname{CarlsonRC}(y, x)-\frac{1}{\sqrt{y}})&x\ne y\\x^{-3/2}&x=y\end{cases}$$

**Holds when** $x\in\mathbb{C}\land y\in\mathbb{C}$.
**Symbols:** **CarlsonRC** — Degenerate Carlson symmetric elliptic integral of the first kind; **CarlsonRD** — Degenerate Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`771801` · Fungrim entry ↗](https://fungrim.org/entry/771801)

---

$$\operatorname{CarlsonRJ}(0, -1, -1, 1)=-(\frac{3\pi}{4}(1+\imaginaryI))$$

**Symbols:** **CarlsonRJ** — Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`78131f` · Fungrim entry ↗](https://fungrim.org/entry/78131f)

---

$$\operatorname{CarlsonRJ}(x, y, z, w)=2\operatorname{CarlsonRJ}(x+\sqrt{x}\sqrt{y}+\sqrt{y}\sqrt{z}+\sqrt{x}\sqrt{z}, y+\sqrt{x}\sqrt{y}+\sqrt{y}\sqrt{z}+\sqrt{x}\sqrt{z}, z+\sqrt{x}\sqrt{y}+\sqrt{y}\sqrt{z}+\sqrt{x}\sqrt{z}, w+\sqrt{x}\sqrt{y}+\sqrt{y}\sqrt{z}+\sqrt{x}\sqrt{z})+\frac{6}{(\sqrt{w}+\sqrt{x})(\sqrt{w}+\sqrt{y})(\sqrt{w}+\sqrt{z})}\operatorname{CarlsonRC}(1, 1+\frac{(w-x)(w-y)(w-z)}{((w^{1/2}+x^{1/2})(w^{1/2}+y^{1/2})(w^{1/2}+z^{1/2}))^2})$$

**Holds when** $x\in\mathbb{C}\land y\in\mathbb{C}\land z\in\mathbb{C}\land w\in\mathbb{C}\land\Re(x)\ge0\land\Re(y)\ge0\land\Re(z)\ge0\land\Re(w)\gt0\land(x\ne0\land y\ne0\lor x\ne0\land z\ne0\lor y\ne0\land z\ne0)$.
**Symbols:** **CarlsonRC** — Degenerate Carlson symmetric elliptic integral of the first kind; **CarlsonRJ** — Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`791c44` · Fungrim entry ↗](https://fungrim.org/entry/791c44)

---

$$\operatorname{CarlsonRF}(\mathrm{lamda}x, \mathrm{lamda}y, \mathrm{lamda}z)=\frac{\operatorname{CarlsonRF}(x, y, z)}{\sqrt{\mathrm{lamda}}}$$

**Holds when** $x\in\mathbb{C}\land y\in\mathbb{C}\land z\in\mathbb{C}\land\mathrm{lamda}\in\lparen0, \infty\rparen$.
**Symbols:** **CarlsonRF** — Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`7a168a` · Fungrim entry ↗](https://fungrim.org/entry/7a168a)

---

$$\arctan(\frac{x}{y})=x\operatorname{CarlsonRC}(y^2, y^2+x^2)$$

**Holds when** $y\in\lparen0, \infty\rparen\land x\in\mathbb{R}$.
**Symbols:** **CarlsonRC** — Degenerate Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`7a9dad` · Fungrim entry ↗](https://fungrim.org/entry/7a9dad)

---

$$\operatorname{CarlsonRC}(x, y)=\begin{cases}\frac{\arctan((y/x-1)^{1/2})}{\sqrt{y-x}}&x\ne y\\\frac{1}{\sqrt{x}}&x=y\end{cases}$$

**Holds when** $x\in\mathbb{C}\land y\in\mathbb{C}\land(x\in\lparen0, \infty\rparen\lor y\in\lparen0, \infty\rparen\land x\notin\lparen-\infty, 0\rparen)$.
**Symbols:** **CarlsonRC** — Degenerate Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`7b5755` · Fungrim entry ↗](https://fungrim.org/entry/7b5755)

---

$$\operatorname{CarlsonRG}(0, x, -x)=\sqrt{x}\frac{\sqrt{2}\sqrt{\pi}^{3}}{2\Gamma(1/4)^2}\begin{cases}1+\imaginaryI&\Im(x)\lt0\lor\Im(x)=0\land\Re(x)\ge0\\1-\imaginaryI&\top\end{cases}$$

**Holds when** $x\in\mathbb{C}$.
**Symbols:** **CarlsonRG** — Carlson symmetric elliptic integral of the second kind.
Used by the Compute Engine for simplification.
[`7c50d1` · Fungrim entry ↗](https://fungrim.org/entry/7c50d1)

---

$$\operatorname{CarlsonRC}(x, 0)=\begin{cases}\operatorname{sgn}(\frac{1}{x^{1/2}})\infty&x\ne0\\\tilde\infty&x=0\end{cases}$$

**Holds when** $x\in\mathbb{C}$.
**Symbols:** **CarlsonRC** — Degenerate Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`7cbe17` · Fungrim entry ↗](https://fungrim.org/entry/7cbe17)

---

$$\operatorname{CarlsonRG}(0, x, y)=\frac{1}{2}\sqrt{x}\operatorname{EllipticE}(1-y/x)$$

**Holds when** $x\in\mathbb{C}\land y\in\mathbb{C}\land\left|\arg(x)-\arg(y)\right|\lt\pi$.
**Symbols:** **CarlsonRG** — Carlson symmetric elliptic integral of the second kind.
Used by the Compute Engine for simplification.
[`7cddc6` · Fungrim entry ↗](https://fungrim.org/entry/7cddc6)

---

$$\operatorname{CarlsonRC}(x, y)=\operatorname{CarlsonHypergeometricR}(-\frac{1}{2}, \bigl\lbrack\frac{1}{2}, 1\bigr\rbrack, \bigl\lbrack x, y\bigr\rbrack)$$

**Holds when** $x\in\mathbb{C}\setminus\lparen-\infty, 0\rparen\land y\in\mathbb{C}\setminus\lparen-\infty, 0\rbrack$.
**Symbols:** **CarlsonHypergeometricR** — Carlson multivariate hypergeometric function; **CarlsonRC** — Degenerate Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`7ded8f` · Fungrim entry ↗](https://fungrim.org/entry/7ded8f)

---

$$\operatorname{CarlsonRC}(-1, 1)=\frac{\pi\sqrt{2}}{4}-(\frac{1}{2}\sqrt{2}\ln(1+\sqrt{2}))\imaginaryI$$

**Symbols:** **CarlsonRC** — Degenerate Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`7ea1ad` · Fungrim entry ↗](https://fungrim.org/entry/7ea1ad)

---

$$\operatorname{CarlsonRJ}(0, 1, 2, \sqrt{2})=\frac{3\Gamma(1/4)^2}{16\sqrt{\pi}}$$

**Symbols:** **CarlsonRJ** — Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`7f8a58` · Fungrim entry ↗](https://fungrim.org/entry/7f8a58)

---

$$\operatorname{CarlsonRJ}(-x, -y, -z, w)=-\overline{\imaginaryI\operatorname{CarlsonRJ}(x, y, z, -w)}$$

**Holds when** $x\in\lparen0, \infty\rbrack\land y\in\lparen0, \infty\rbrack\land z\in\lparen0, \infty\rbrack\land w\in\lparen0, \infty\rbrack$.
**Symbols:** **CarlsonRJ** — Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`849751` · Fungrim entry ↗](https://fungrim.org/entry/849751)

---

$$\operatorname{CarlsonRD}(0, 1, 1)=\frac{3\pi}{4}$$

**Symbols:** **CarlsonRD** — Degenerate Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`84ea08` · Fungrim entry ↗](https://fungrim.org/entry/84ea08)

---

$$\operatorname{CarlsonRG}(0, 1, 2)=\frac{\Gamma(1/4)^2}{8\sqrt{2\pi}}+\frac{\sqrt{\pi}^{3}}{\sqrt{2}\Gamma(1/4)^2}$$

**Symbols:** **CarlsonRG** — Carlson symmetric elliptic integral of the second kind.
Used by the Compute Engine for simplification.
[`84f403` · Fungrim entry ↗](https://fungrim.org/entry/84f403)

---

$$\operatorname{CarlsonRF}(0, \frac{\Gamma(1/4)^4}{32\pi}, \frac{-\Gamma(1/4)^4}{32\pi})=1-\imaginaryI$$

**Symbols:** **CarlsonRF** — Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`8519dd` · Fungrim entry ↗](https://fungrim.org/entry/8519dd)

---

$$\operatorname{CarlsonRF}(0, 1, 1)=\frac{\pi}{2}$$

**Symbols:** **CarlsonRF** — Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`8bb972` · Fungrim entry ↗](https://fungrim.org/entry/8bb972)

---

$$\operatorname{CarlsonRC}(x, cx)=\begin{cases}\frac{\arctan((c-1)^{1/2})}{\sqrt{(c-1)x}}&c\gt1\\\frac{1}{\sqrt{x}}&c=1\\\frac{\mathrm{artanh}((1-c)^{1/2})}{\sqrt{(1-c)x}}&c\lt1\end{cases}$$

**Holds when** $x\in\mathbb{C}\land c\in\lparen0, \infty\rparen$.
**Symbols:** **CarlsonRC** — Degenerate Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`8c9ba1` · Fungrim entry ↗](https://fungrim.org/entry/8c9ba1)

---

$$\operatorname{CarlsonRD}(0, y, z)=\frac{\begin{cases}\frac{3(\operatorname{EllipticK}(1-y/z)-\operatorname{EllipticE}(1-y/z))}{1-y/z}&y\ne z\\\frac{3\pi}{4}&y=z\end{cases}}{\sqrt{z}^{3}}$$

**Holds when** $z\in\mathbb{C}\setminus\lbrace0\rbrace\land y\in\mathbb{C}\land\left|\arg(y)-\arg(z)\right|\lt\pi$.
**Symbols:** **CarlsonRD** — Degenerate Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`8d0629` · Fungrim entry ↗](https://fungrim.org/entry/8d0629)

---

$$\operatorname{CarlsonRD}(x, y, z)=\operatorname{CarlsonHypergeometricR}(-\frac{3}{2}, \bigl\lbrack\frac{1}{2}, \frac{1}{2}, \frac{3}{2}\bigr\rbrack, \bigl\lbrack x, y, z\bigr\rbrack)$$

**Holds when** $x\in\mathbb{C}\setminus\lparen-\infty, 0\rparen\land y\in\mathbb{C}\setminus\lparen-\infty, 0\rparen\land z\in\mathbb{C}\setminus\lparen-\infty, 0\rbrack\land(x\ne0\lor y\ne0)$.
**Symbols:** **CarlsonHypergeometricR** — Carlson multivariate hypergeometric function; **CarlsonRD** — Degenerate Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`8d304b` · Fungrim entry ↗](https://fungrim.org/entry/8d304b)

---

$$\operatorname{CarlsonRF}(x, y, z)=\operatorname{CarlsonRF}(\frac{1}{4}(x+\sqrt{x}\sqrt{y}+\sqrt{y}\sqrt{z}+\sqrt{x}\sqrt{z}), \frac{1}{4}(y+\sqrt{x}\sqrt{y}+\sqrt{y}\sqrt{z}+\sqrt{x}\sqrt{z}), \frac{1}{4}(z+\sqrt{x}\sqrt{y}+\sqrt{y}\sqrt{z}+\sqrt{x}\sqrt{z}))$$

**Holds when** $x\in\mathbb{C}\land y\in\mathbb{C}\land z\in\mathbb{C}$.
**Symbols:** **CarlsonRF** — Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`8e6189` · Fungrim entry ↗](https://fungrim.org/entry/8e6189)

---

$$\operatorname{CarlsonRC}(x, y)=2\operatorname{CarlsonRC}(x+y+2\sqrt{x}\sqrt{y}, y+y+2\sqrt{x}\sqrt{y})$$

**Holds when** $x\in\mathbb{C}\land y\in\mathbb{C}$.
**Symbols:** **CarlsonRC** — Degenerate Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`8f5d76` · Fungrim entry ↗](https://fungrim.org/entry/8f5d76)

---

$$\operatorname{CarlsonRF}(x, y, z)=\operatorname{CarlsonHypergeometricR}(-\frac{1}{2}, \bigl\lbrack\frac{1}{2}, \frac{1}{2}, \frac{1}{2}\bigr\rbrack, \bigl\lbrack x, y, z\bigr\rbrack)$$

**Holds when** $x\in\mathbb{C}\setminus\lparen-\infty, 0\rparen\land y\in\mathbb{C}\setminus\lparen-\infty, 0\rparen\land z\in\mathbb{C}\setminus\lparen-\infty, 0\rparen\land(x\ne0\land y\ne0\lor x\ne0\land z\ne0\lor y\ne0\land z\ne0)$.
**Symbols:** **CarlsonHypergeometricR** — Carlson multivariate hypergeometric function; **CarlsonRF** — Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`8f71cb` · Fungrim entry ↗](https://fungrim.org/entry/8f71cb)

---

$$\operatorname{CarlsonRF}(0, 0, -1)=-(\imaginaryI\infty)$$

**Symbols:** **CarlsonRF** — Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`90af98` · Fungrim entry ↗](https://fungrim.org/entry/90af98)

---

$$\operatorname{CarlsonRD}(0, 0, 0)=\tilde\infty$$

**Symbols:** **CarlsonRD** — Degenerate Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`980014` · Fungrim entry ↗](https://fungrim.org/entry/980014)

---

$$\operatorname{CarlsonRG}(x, x, x)=\sqrt{x}$$

**Holds when** $x\in\mathbb{C}$.
**Symbols:** **CarlsonRG** — Carlson symmetric elliptic integral of the second kind.
Used by the Compute Engine for simplification.
[`990145` · Fungrim entry ↗](https://fungrim.org/entry/990145)

---

$$\operatorname{CarlsonRF}(0, 0, 1)=\infty$$

**Symbols:** **CarlsonRF** — Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`9a95a5` · Fungrim entry ↗](https://fungrim.org/entry/9a95a5)

---

$$\operatorname{CarlsonRF}(x, x, x)=\frac{1}{\sqrt{x}}$$

**Holds when** $x\in\mathbb{C}$.
**Symbols:** **CarlsonRF** — Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for expansion.
[`9b0388` · Fungrim entry ↗](https://fungrim.org/entry/9b0388)

---

$$\operatorname{CarlsonRD}(0, x, 1)=\frac{3\pi}{4}\operatorname{Hypergeometric2F1}(\frac{1}{2}, \frac{3}{2}, 2, 1-x)$$

**Holds when** $x\in\mathbb{C}$.
**Symbols:** **CarlsonRD** — Degenerate Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`9bfd88` · Fungrim entry ↗](https://fungrim.org/entry/9bfd88)

---

$$\operatorname{CarlsonRG}(0, 1, -1)=\frac{\sqrt{2}\sqrt{\pi}^{3}}{2\Gamma(1/4)^2}(1+\imaginaryI)$$

**Symbols:** **CarlsonRG** — Carlson symmetric elliptic integral of the second kind.
Used by the Compute Engine for simplification.
[`9e30e7` · Fungrim entry ↗](https://fungrim.org/entry/9e30e7)

---

$$\operatorname{CarlsonRJ}(0, 1, 2, 1)=\frac{3\sqrt{2}\sqrt{\pi}^{3}}{\Gamma(1/4)^2}$$

**Symbols:** **CarlsonRJ** — Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`9f2b18` · Fungrim entry ↗](https://fungrim.org/entry/9f2b18)

---

$$\operatorname{CarlsonRJ}(-1, -1, -1, -1)=\imaginaryI$$

**Symbols:** **CarlsonRJ** — Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`a091d1` · Fungrim entry ↗](https://fungrim.org/entry/a091d1)

---

$$\operatorname{CarlsonRJ}(1, 2, 2, 1)=3-\frac{3\pi}{4}$$

**Symbols:** **CarlsonRJ** — Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`a1414f` · Fungrim entry ↗](https://fungrim.org/entry/a1414f)

---

$$\operatorname{CarlsonRC}(2, 1)=\ln(1+\sqrt{2})$$

**Symbols:** **CarlsonRC** — Degenerate Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`a15c03` · Fungrim entry ↗](https://fungrim.org/entry/a15c03)

---

$$\operatorname{CarlsonRD}(\mathrm{lamda}, x+\mathrm{lamda}, y+\mathrm{lamda})+\operatorname{CarlsonRD}(\frac{xy}{\mathrm{lamda}}, x+\frac{xy}{\mathrm{lamda}}, y+\frac{xy}{\mathrm{lamda}})=\operatorname{CarlsonRD}(0, x, y)-\frac{3}{y\sqrt{x+y+\mathrm{lamda}+(xy)/\mathrm{lamda}}}$$

**Holds when** $x\in\lparen0, \infty\rparen\land y\in\lparen0, \infty\rparen\land\mathrm{lamda}\in\mathbb{C}\setminus\lparen-\infty, 0\rbrack$.
**Symbols:** **CarlsonRD** — Degenerate Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`a203e9` · Fungrim entry ↗](https://fungrim.org/entry/a203e9)

---

$$\operatorname{CarlsonRG}(0, x, cx)=\frac{1}{2}\sqrt{x}\operatorname{EllipticE}(1-c)$$

**Holds when** $x\in\mathbb{C}\land c\in\lbrack0, \infty\rparen$.
**Symbols:** **CarlsonRG** — Carlson symmetric elliptic integral of the second kind.
Used by the Compute Engine for simplification.
[`a2e9dd` · Fungrim entry ↗](https://fungrim.org/entry/a2e9dd)

---

$$\operatorname{CarlsonRC}(\mathrm{lamda}x, \mathrm{lamda}y)=\frac{\operatorname{CarlsonRC}(x, y)}{\sqrt{\mathrm{lamda}}}$$

**Holds when** $x\in\mathbb{C}\land y\in\mathbb{C}\land\mathrm{lamda}\in\lparen0, \infty\rparen$.
**Symbols:** **CarlsonRC** — Degenerate Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`a839d5` · Fungrim entry ↗](https://fungrim.org/entry/a839d5)

---

$$\operatorname{CarlsonRJ}(1, 1, 2, 2)=3\ln(1+\sqrt{2})-\frac{3\sqrt{2}}{2}$$

**Symbols:** **CarlsonRJ** — Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`a9f190` · Fungrim entry ↗](https://fungrim.org/entry/a9f190)

---

$$\operatorname{CarlsonRF}(0, x, x)=\frac{\pi}{2\sqrt{x}}$$

**Holds when** $x\in\mathbb{C}$.
**Symbols:** **CarlsonRF** — Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`ab5af3` · Fungrim entry ↗](https://fungrim.org/entry/ab5af3)

---

$$\operatorname{CarlsonRC}(x, x)=\frac{1}{\sqrt{x}}$$

**Holds when** $x\in\mathbb{C}$.
**Symbols:** **CarlsonRC** — Degenerate Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`ad96f4` · Fungrim entry ↗](https://fungrim.org/entry/ad96f4)

---

$$\operatorname{CarlsonRJ}(1, 1, 1, 0)=\infty$$

**Symbols:** **CarlsonRJ** — Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`b07652` · Fungrim entry ↗](https://fungrim.org/entry/b07652)

---

$$\operatorname{CarlsonRC}(2x, x)=\frac{\ln(1+\sqrt{2})}{\sqrt{x}}$$

**Holds when** $x\in\mathbb{C}$.
**Symbols:** **CarlsonRC** — Degenerate Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`b136bd` · Fungrim entry ↗](https://fungrim.org/entry/b136bd)

---

$$\operatorname{CarlsonRJ}(1, 1, 1, 2)=3-\frac{3\pi}{4}$$

**Symbols:** **CarlsonRJ** — Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`b1c84e` · Fungrim entry ↗](https://fungrim.org/entry/b1c84e)

---

$$\operatorname{CarlsonRJ}(x, y, z, w)=\operatorname{CarlsonHypergeometricR}(-\frac{3}{2}, \bigl\lbrack\frac{1}{2}, \frac{1}{2}, \frac{1}{2}, 1\bigr\rbrack, \bigl\lbrack x, y, z, w\bigr\rbrack)$$

**Holds when** $x\in\mathbb{C}\setminus\lparen-\infty, 0\rparen\land y\in\mathbb{C}\setminus\lparen-\infty, 0\rparen\land z\in\mathbb{C}\setminus\lparen-\infty, 0\rparen\land w\in\mathbb{C}\setminus\lparen-\infty, 0\rbrack\land(x\ne0\land y\ne0\lor x\ne0\land z\ne0\lor y\ne0\land z\ne0)$.
**Symbols:** **CarlsonHypergeometricR** — Carlson multivariate hypergeometric function; **CarlsonRJ** — Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`b2cd79` · Fungrim entry ↗](https://fungrim.org/entry/b2cd79)

---

$$\operatorname{CarlsonRF}(0, x, 1)=\frac{\pi}{2}\operatorname{Hypergeometric2F1}(\frac{1}{2}, \frac{1}{2}, 1, 1-x)$$

**Holds when** $x\in\mathbb{C}$.
**Symbols:** **CarlsonRF** — Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`b2fdfe` · Fungrim entry ↗](https://fungrim.org/entry/b2fdfe)

---

$$\operatorname{CarlsonRJ}(0, 1, 1, -1)=-(\frac{3\pi}{4}(1+\imaginaryI))$$

**Symbols:** **CarlsonRJ** — Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`b468f3` · Fungrim entry ↗](https://fungrim.org/entry/b468f3)

---

$$\operatorname{CarlsonRG}(x, y, z)=\operatorname{CarlsonRG}(x, z, y)=\operatorname{CarlsonRG}(y, x, z)=\operatorname{CarlsonRG}(y, z, x)=\operatorname{CarlsonRG}(z, x, y)=\operatorname{CarlsonRG}(z, y, x)$$

**Holds when** $x\in\mathbb{C}\land y\in\mathbb{C}\land z\in\mathbb{C}$.
**Symbols:** **CarlsonRG** — Carlson symmetric elliptic integral of the second kind.
Used by the Compute Engine for expansion.
[`b478a1` · Fungrim entry ↗](https://fungrim.org/entry/b478a1)

---

$$\operatorname{CarlsonRG}(0, y, z)=\frac{\pi}{4}\operatorname{CarlsonHypergeometricR}(\frac{1}{2}, \bigl\lbrack\frac{1}{2}, \frac{1}{2}\bigr\rbrack, \bigl\lbrack y, z\bigr\rbrack)$$

**Holds when** $y\in\mathbb{C}\setminus\lparen-\infty, 0\rbrack\land z\in\mathbb{C}\setminus\lparen-\infty, 0\rbrack$.
**Symbols:** **CarlsonHypergeometricR** — Carlson multivariate hypergeometric function; **CarlsonRG** — Carlson symmetric elliptic integral of the second kind.
Used by the Compute Engine for simplification.
[`b4a735` · Fungrim entry ↗](https://fungrim.org/entry/b4a735)

---

$$\operatorname{CarlsonRJ}(0, 0, 1, 1)=\infty$$

**Symbols:** **CarlsonRJ** — Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`b891d1` · Fungrim entry ↗](https://fungrim.org/entry/b891d1)

---

$$\operatorname{CarlsonRD}(0, 1, x)=\frac{3\pi}{4x}\operatorname{Hypergeometric2F1}(\frac{1}{2}, \frac{1}{2}, 2, 1-x)$$

**Holds when** $x\in\mathbb{C}$.
**Symbols:** **CarlsonRD** — Degenerate Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`bbf003` · Fungrim entry ↗](https://fungrim.org/entry/bbf003)

---

$$\operatorname{CarlsonRC}(-x, y)=\frac{\frac{\pi}{2}-\mathrm{artanh}(\sqrt{x/(x+y)})\imaginaryI}{\sqrt{x+y}}$$

**Holds when** $x\in\lparen0, \infty\rparen\land y\in\lparen0, \infty\rparen$.
**Symbols:** **CarlsonRC** — Degenerate Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`bc2f88` · Fungrim entry ↗](https://fungrim.org/entry/bc2f88)

---

$$\operatorname{CarlsonRG}(0, 0, 0)=0$$

**Symbols:** **CarlsonRG** — Carlson symmetric elliptic integral of the second kind.
Used by the Compute Engine for simplification.
[`bcc121` · Fungrim entry ↗](https://fungrim.org/entry/bcc121)

---

$$\operatorname{CarlsonRJ}(0, 1, 2, 2)=\frac{3\sqrt{2}\Gamma(1/4)^2}{16\sqrt{\pi}}-\frac{3\sqrt{2}\sqrt{\pi}^{3}}{2\Gamma(1/4)^2}$$

**Symbols:** **CarlsonRJ** — Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`c05ed8` · Fungrim entry ↗](https://fungrim.org/entry/c05ed8)

---

$$\operatorname{CarlsonRF}(1, 1, 1)=1$$

**Symbols:** **CarlsonRF** — Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`c166ca` · Fungrim entry ↗](https://fungrim.org/entry/c166ca)

---

$$\operatorname{CarlsonRG}(0, 16, 16)=\pi$$

**Symbols:** **CarlsonRG** — Carlson symmetric elliptic integral of the second kind.
Used by the Compute Engine for simplification.
[`c5a9cf` · Fungrim entry ↗](https://fungrim.org/entry/c5a9cf)

---

$$\operatorname{CarlsonRD}(x, y, y)=\begin{cases}\frac{3}{2(y-x)}(\operatorname{CarlsonRC}(x, y)-\frac{\sqrt{x}}{y})&x\ne y\\x^{-3/2}&x=y\end{cases}$$

**Holds when** $x\in\mathbb{C}\land y\in\mathbb{C}$.
**Symbols:** **CarlsonRC** — Degenerate Carlson symmetric elliptic integral of the first kind; **CarlsonRD** — Degenerate Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`c85c2f` · Fungrim entry ↗](https://fungrim.org/entry/c85c2f)

---

$$\operatorname{CarlsonRD}(x, x, x)=x^{-\frac{3}{2}}$$

**Holds when** $x\in\mathbb{C}$.
**Symbols:** **CarlsonRD** — Degenerate Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`ccb4d1` · Fungrim entry ↗](https://fungrim.org/entry/ccb4d1)

---

$$\operatorname{CarlsonRG}(0, 1, 1)=\frac{\pi}{4}$$

**Symbols:** **CarlsonRG** — Carlson symmetric elliptic integral of the second kind.
Used by the Compute Engine for simplification.
[`cd55cf` · Fungrim entry ↗](https://fungrim.org/entry/cd55cf)

---

$$\operatorname{CarlsonRG}(0, x, x)=\frac{\pi\sqrt{x}}{4}$$

**Holds when** $x\in\mathbb{C}$.
**Symbols:** **CarlsonRG** — Carlson symmetric elliptic integral of the second kind.
Used by the Compute Engine for simplification.
[`cdb587` · Fungrim entry ↗](https://fungrim.org/entry/cdb587)

---

$$\operatorname{CarlsonRJ}(0, -1, -1, -1)=\frac{3\pi}{4}\imaginaryI$$

**Symbols:** **CarlsonRJ** — Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`cdee01` · Fungrim entry ↗](https://fungrim.org/entry/cdee01)

---

$$\operatorname{CarlsonRF}(0, \imaginaryI, -\imaginaryI)=\frac{\Gamma(1/4)^2}{4\sqrt{\pi}}$$

**Symbols:** **CarlsonRF** — Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`cf5caa` · Fungrim entry ↗](https://fungrim.org/entry/cf5caa)

---

$$\operatorname{CarlsonRF}(0, y, z)=\frac{\pi}{2}\operatorname{CarlsonHypergeometricR}(-\frac{1}{2}, \bigl\lbrack\frac{1}{2}, \frac{1}{2}\bigr\rbrack, \bigl\lbrack y, z\bigr\rbrack)$$

**Holds when** $y\in\mathbb{C}\setminus\lparen-\infty, 0\rbrack\land z\in\mathbb{C}\setminus\lparen-\infty, 0\rbrack$.
**Symbols:** **CarlsonHypergeometricR** — Carlson multivariate hypergeometric function; **CarlsonRF** — Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`d0c9ff` · Fungrim entry ↗](https://fungrim.org/entry/d0c9ff)

---

$$\operatorname{CarlsonRC}(1, 1)=1$$

**Symbols:** **CarlsonRC** — Degenerate Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`d38c27` · Fungrim entry ↗](https://fungrim.org/entry/d38c27)

---

$$\operatorname{CarlsonRJ}(x, y, y, w)=\begin{cases}\frac{3}{w-y}(\operatorname{CarlsonRC}(x, y)-\operatorname{CarlsonRC}(x, w))&y\ne w\\\frac{3}{2(y-x)}(\operatorname{CarlsonRC}(x, y)-\frac{\sqrt{x}}{y})&y=w\land x\ne y\\x^{-3/2}&x=y=w\end{cases}$$

**Holds when** $x\in\mathbb{C}\land y\in\mathbb{C}\land w\in\mathbb{C}$.
**Symbols:** **CarlsonRC** — Degenerate Carlson symmetric elliptic integral of the first kind; **CarlsonRJ** — Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`d4b12e` · Fungrim entry ↗](https://fungrim.org/entry/d4b12e)

---

$$\operatorname{CarlsonRG}(1, 2, 2)=\frac{\pi}{4}+\frac{1}{2}$$

**Symbols:** **CarlsonRG** — Carlson symmetric elliptic integral of the second kind.
Used by the Compute Engine for simplification.
[`d51efc` · Fungrim entry ↗](https://fungrim.org/entry/d51efc)

---

$$\operatorname{CarlsonRD}(0, -1, -1)=\frac{3\pi}{4}\imaginaryI$$

**Symbols:** **CarlsonRD** — Degenerate Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`d52bda` · Fungrim entry ↗](https://fungrim.org/entry/d52bda)

---

$$\operatorname{CarlsonRG}(0, 0, 1)=\frac{1}{2}$$

**Symbols:** **CarlsonRG** — Carlson symmetric elliptic integral of the second kind.
Used by the Compute Engine for simplification.
[`d5ff09` · Fungrim entry ↗](https://fungrim.org/entry/d5ff09)

---

$$\operatorname{CarlsonRG}(0, 0, x)=\frac{\sqrt{x}}{2}$$

**Holds when** $x\in\mathbb{C}$.
**Symbols:** **CarlsonRG** — Carlson symmetric elliptic integral of the second kind.
Used by the Compute Engine for simplification.
[`d829be` · Fungrim entry ↗](https://fungrim.org/entry/d829be)

---

$$\mathrm{arcosh}(\frac{x}{y})=\sqrt{x^2-y^2}\operatorname{CarlsonRC}(x^2, y^2)$$

**Holds when** $y\in\lparen0, \infty\rparen\land x\in\lbrack y, \infty\rparen$.
**Symbols:** **CarlsonRC** — Degenerate Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`d9765b` · Fungrim entry ↗](https://fungrim.org/entry/d9765b)

---

$$\operatorname{CarlsonRD}(0, 1, 0)=\tilde\infty$$

**Symbols:** **CarlsonRD** — Degenerate Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`dbe634` · Fungrim entry ↗](https://fungrim.org/entry/dbe634)

---

$$\operatorname{CarlsonRC}(-x, -y)=-(\imaginaryI\operatorname{CarlsonRC}(x, y))$$

**Holds when** $x\in\lparen0, \infty\rparen\land y\in\lparen0, \infty\rparen$.
**Symbols:** **CarlsonRC** — Degenerate Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`de0638` · Fungrim entry ↗](https://fungrim.org/entry/de0638)

---

$$\operatorname{CarlsonRJ}(1, 1, 1, -1)=\frac{1}{4}\times3\sqrt{2}\ln(1+\sqrt{2})-\frac{3}{2}-\frac{1}{8}\times3\sqrt{2}\pi\imaginaryI$$

**Symbols:** **CarlsonRJ** — Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`e04867` · Fungrim entry ↗](https://fungrim.org/entry/e04867)

---

$$\operatorname{CarlsonRJ}(0, 0, z, w)=\begin{cases}\operatorname{sgn}(\frac{1}{z^{1/2}w})\infty&z\ne0\land w\ne0\\\tilde\infty&\top\end{cases}$$

**Holds when** $z\in\mathbb{C}\land w\in\mathbb{C}$.
**Symbols:** **CarlsonRJ** — Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`e1a3cb` · Fungrim entry ↗](https://fungrim.org/entry/e1a3cb)

---

$$\operatorname{CarlsonRD}(x, y, z)=\operatorname{CarlsonHypergeometricR}(-\frac{3}{2}, \bigl\lbrack\frac{1}{2}, \frac{1}{2}, \frac{1}{2}, \frac{1}{2}, \frac{1}{2}\bigr\rbrack, \bigl\lbrack x, y, z, z, z\bigr\rbrack)$$

**Holds when** $x\in\mathbb{C}\setminus\lparen-\infty, 0\rparen\land y\in\mathbb{C}\setminus\lparen-\infty, 0\rparen\land z\in\mathbb{C}\setminus\lparen-\infty, 0\rbrack\land(x\ne0\lor y\ne0)$.
**Symbols:** **CarlsonHypergeometricR** — Carlson multivariate hypergeometric function; **CarlsonRD** — Degenerate Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`e1a3fb` · Fungrim entry ↗](https://fungrim.org/entry/e1a3fb)

---

$$\operatorname{CarlsonRF}(0, 1, 12\sqrt{2}-16)=\frac{(2+\sqrt{2})\Gamma(1/4)^2}{16\sqrt{\pi}}$$

**Symbols:** **CarlsonRF** — Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`e30d7e` · Fungrim entry ↗](https://fungrim.org/entry/e30d7e)

---

$$\operatorname{CarlsonRF}(0, 0, 0)=\tilde\infty$$

**Symbols:** **CarlsonRF** — Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`e39456` · Fungrim entry ↗](https://fungrim.org/entry/e39456)

---

$$\operatorname{CarlsonRC}(0, 1)=\frac{\pi}{2}$$

**Symbols:** **CarlsonRC** — Degenerate Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`e464ec` · Fungrim entry ↗](https://fungrim.org/entry/e464ec)

---

$$\operatorname{CarlsonRF}(0, x, -x)=\frac{\Gamma(1/4)^2}{\sqrt{x}\times4\sqrt{2\pi}}\begin{cases}1-\imaginaryI&\Im(x)\lt0\lor\Im(x)=0\land\Re(x)\ge0\\1+\imaginaryI&\top\end{cases}$$

**Holds when** $x\in\mathbb{C}$.
**Symbols:** **CarlsonRF** — Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`e54e61` · Fungrim entry ↗](https://fungrim.org/entry/e54e61)

---

$$\operatorname{CarlsonRJ}(0, 1, 1, 0)=\tilde\infty$$

**Symbols:** **CarlsonRJ** — Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`e60205` · Fungrim entry ↗](https://fungrim.org/entry/e60205)

---

$$\operatorname{CarlsonRJ}(x, y, z, w)=\operatorname{CarlsonHypergeometricR}(-\frac{3}{2}, \bigl\lbrack\frac{1}{2}, \frac{1}{2}, \frac{1}{2}, \frac{1}{2}, \frac{1}{2}\bigr\rbrack, \bigl\lbrack x, y, z, w, w\bigr\rbrack)$$

**Holds when** $x\in\mathbb{C}\setminus\lparen-\infty, 0\rparen\land y\in\mathbb{C}\setminus\lparen-\infty, 0\rparen\land z\in\mathbb{C}\setminus\lparen-\infty, 0\rparen\land w\in\mathbb{C}\setminus\lparen-\infty, 0\rbrack\land(x\ne0\land y\ne0\lor x\ne0\land z\ne0\lor y\ne0\land z\ne0)$.
**Symbols:** **CarlsonHypergeometricR** — Carlson multivariate hypergeometric function; **CarlsonRJ** — Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`e93f43` · Fungrim entry ↗](https://fungrim.org/entry/e93f43)

---

$$\operatorname{CarlsonRG}(0, x, 1)=\frac{\pi}{4}\operatorname{Hypergeometric2F1}(-\frac{1}{2}, \frac{1}{2}, 1, 1-x)$$

**Holds when** $x\in\mathbb{C}$.
**Symbols:** **CarlsonRG** — Carlson symmetric elliptic integral of the second kind.
Used by the Compute Engine for simplification.
[`e98dd0` · Fungrim entry ↗](https://fungrim.org/entry/e98dd0)

---

$$\operatorname{CarlsonRJ}(1, 1, 1, 1)=1$$

**Symbols:** **CarlsonRJ** — Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`e9d5a9` · Fungrim entry ↗](https://fungrim.org/entry/e9d5a9)

---

$$\operatorname{CarlsonRC}(1, 2)=\frac{\pi}{4}$$

**Symbols:** **CarlsonRC** — Degenerate Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`eac389` · Fungrim entry ↗](https://fungrim.org/entry/eac389)

---

$$\operatorname{CarlsonRC}(1, 1+y)=\begin{cases}\frac{\arctan(y^{1/2})}{\sqrt{y}}&y\ne0\\1&y=0\end{cases}$$

**Holds when** $y\in\mathbb{C}$.
**Symbols:** **CarlsonRC** — Degenerate Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`eb1d4f` · Fungrim entry ↗](https://fungrim.org/entry/eb1d4f)

---

$$\operatorname{CarlsonRF}(x, x, y)=\operatorname{CarlsonRC}(y, x)$$

**Holds when** $x\in\mathbb{C}\land y\in\mathbb{C}$.
**Symbols:** **CarlsonRC** — Degenerate Carlson symmetric elliptic integral of the first kind; **CarlsonRF** — Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`ebaa1a` · Fungrim entry ↗](https://fungrim.org/entry/ebaa1a)

---

$$\operatorname{CarlsonRD}(2, 2, 1)=3-\frac{3\pi}{4}$$

**Symbols:** **CarlsonRD** — Degenerate Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`eda57d` · Fungrim entry ↗](https://fungrim.org/entry/eda57d)

---

$$\operatorname{CarlsonRD}(0, 0, z)=\begin{cases}\operatorname{sgn}(\frac{1}{z^{3/2}})\infty&z\ne0\\\tilde\infty&\top\end{cases}$$

**Holds when** $z\in\mathbb{C}$.
**Symbols:** **CarlsonRD** — Degenerate Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`f07e9d` · Fungrim entry ↗](https://fungrim.org/entry/f07e9d)

---

$$\operatorname{CarlsonRF}(0, 1, -1)=\frac{\Gamma(1/4)^2}{4\sqrt{2\pi}}(1-\imaginaryI)$$

**Symbols:** **CarlsonRF** — Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`f1dd8a` · Fungrim entry ↗](https://fungrim.org/entry/f1dd8a)

---

$$\operatorname{CarlsonRJ}(0, 0, 0, 1)=\tilde\infty$$

**Symbols:** **CarlsonRJ** — Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`f1fd51` · Fungrim entry ↗](https://fungrim.org/entry/f1fd51)

---

$$\operatorname{CarlsonRF}(x, y, z)=\operatorname{CarlsonRF}(x, z, y)=\operatorname{CarlsonRF}(y, x, z)=\operatorname{CarlsonRF}(y, z, x)=\operatorname{CarlsonRF}(z, x, y)=\operatorname{CarlsonRF}(z, y, x)$$

**Holds when** $x\in\mathbb{C}\land y\in\mathbb{C}\land z\in\mathbb{C}$.
**Symbols:** **CarlsonRF** — Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for expansion.
[`f29729` · Fungrim entry ↗](https://fungrim.org/entry/f29729)

---

$$\operatorname{CarlsonRD}(1, 1, 2)=3\ln(1+\sqrt{2})-\frac{3\sqrt{2}}{2}$$

**Symbols:** **CarlsonRD** — Degenerate Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`f47947` · Fungrim entry ↗](https://fungrim.org/entry/f47947)

---

$$\operatorname{CarlsonRD}(-x, -y, -z)=\imaginaryI\operatorname{CarlsonRD}(x, y, z)$$

**Holds when** $x\in\lparen0, \infty\rbrack\land y\in\lparen0, \infty\rbrack\land z\in\lparen0, \infty\rbrack$.
**Symbols:** **CarlsonRD** — Degenerate Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`f68409` · Fungrim entry ↗](https://fungrim.org/entry/f68409)

---

$$\operatorname{CarlsonRJ}(0, x, x, w)=\frac{3\pi}{2(x\sqrt{w}+w\sqrt{x})}$$

**Holds when** $x\in\mathbb{C}\land w\in\mathbb{C}\land(x\notin\lparen-\infty, 0\rparen\lor\Im(w)\ge0)$.
**Symbols:** **CarlsonRJ** — Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`f6b4a2` · Fungrim entry ↗](https://fungrim.org/entry/f6b4a2)

---

$$\operatorname{CarlsonRG}(\mathrm{lamda}x, \mathrm{lamda}y, \mathrm{lamda}z)=\sqrt{\mathrm{lamda}}\operatorname{CarlsonRG}(x, y, z)$$

**Holds when** $x\in\mathbb{C}\land y\in\mathbb{C}\land z\in\mathbb{C}\land\mathrm{lamda}\in\lparen0, \infty\rparen$.
**Symbols:** **CarlsonRG** — Carlson symmetric elliptic integral of the second kind.
Used by the Compute Engine for simplification.
[`f9ca94` · Fungrim entry ↗](https://fungrim.org/entry/f9ca94)

---

$$\operatorname{CarlsonRJ}(0, 0, -1, 1)=-(\imaginaryI\infty)$$

**Symbols:** **CarlsonRJ** — Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`fd3017` · Fungrim entry ↗](https://fungrim.org/entry/fd3017)

---

$$\operatorname{CarlsonRG}(x, y, z)=\operatorname{CarlsonHypergeometricR}(\frac{1}{2}, \bigl\lbrack\frac{1}{2}, \frac{1}{2}, \frac{1}{2}\bigr\rbrack, \bigl\lbrack x, y, z\bigr\rbrack)$$

**Holds when** $x\in\mathbb{C}\setminus\lparen-\infty, 0\rparen\land y\in\mathbb{C}\setminus\lparen-\infty, 0\rparen\land z\in\mathbb{C}\setminus\lparen-\infty, 0\rparen$.
**Symbols:** **CarlsonHypergeometricR** — Carlson multivariate hypergeometric function; **CarlsonRG** — Carlson symmetric elliptic integral of the second kind.
Used by the Compute Engine for simplification.
[`fda084` · Fungrim entry ↗](https://fungrim.org/entry/fda084)

---

$$\operatorname{CarlsonRC}(0, y)=\begin{cases}\frac{\pi}{2\sqrt{y}}&y\ne0\\\tilde\infty&y=0\end{cases}$$

**Holds when** $y\in\mathbb{C}$.
**Symbols:** **CarlsonRC** — Degenerate Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`ff58cf` · Fungrim entry ↗](https://fungrim.org/entry/ff58cf)

---

## Legendre elliptic integrals

$$\operatorname{IncompleteEllipticF}(-\frac{\pi}{2}, 1)=-\infty$$

**Symbols:** **IncompleteEllipticF** — Legendre incomplete elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`04c829` · Fungrim entry ↗](https://fungrim.org/entry/04c829)

---

$$\operatorname{EllipticPi}(1, 0)=\tilde\infty$$

Used by the Compute Engine for simplification.
[`061c49` · Fungrim entry ↗](https://fungrim.org/entry/061c49)

---

$$\operatorname{IncompleteEllipticF}(\arcsin(\frac{1}{m^{1/2}}), m)=\frac{\operatorname{EllipticK}(\frac{1}{m})}{\sqrt{m}}$$

**Holds when** $m\in\mathbb{C}\setminus\lbrace0\rbrace$.
**Symbols:** **IncompleteEllipticF** — Legendre incomplete elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`087a7c` · Fungrim entry ↗](https://fungrim.org/entry/087a7c)

---

$$\operatorname{EllipticK}(\frac{1}{2}(1+\sqrt{3}\imaginaryI))=\frac{\exponentialE^{\frac{\imaginaryI\pi}{12}}\sqrt[4]{3}\Gamma(1/3)^3}{2^{\frac{7}{3}}\pi}$$

Used by the Compute Engine for simplification.
[`0abbe1` · Fungrim entry ↗](https://fungrim.org/entry/0abbe1)

---

$$\operatorname{IncompleteEllipticF}(\frac{\pi}{2}, m)=\operatorname{EllipticK}(m)$$

**Holds when** $m\in\mathbb{C}$.
**Symbols:** **IncompleteEllipticF** — Legendre incomplete elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`0b8fd6` · Fungrim entry ↗](https://fungrim.org/entry/0b8fd6)

---

$$\operatorname{EllipticK}(m)=\operatorname{CarlsonRF}(0, 1-m, 1)$$

**Holds when** $m\in\mathbb{C}$.
**Symbols:** **CarlsonRF** — Carlson symmetric elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`0cc11f` · Fungrim entry ↗](https://fungrim.org/entry/0cc11f)

---

$$\operatorname{EllipticPi}(\frac{1}{2}, 0)=\frac{\pi\sqrt{2}}{2}$$

Used by the Compute Engine for simplification.
[`124d02` · Fungrim entry ↗](https://fungrim.org/entry/124d02)

---

$$\operatorname{IncompleteEllipticF}(\frac{\pi}{2}, 1)=\infty$$

**Symbols:** **IncompleteEllipticF** — Legendre incomplete elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`16612f` · Fungrim entry ↗](https://fungrim.org/entry/16612f)

---

$$\operatorname{EllipticE}(m)=\frac{\pi}{2}\operatorname{Hypergeometric2F1}(-\frac{1}{2}, \frac{1}{2}, 1, m)$$

**Holds when** $m\in\mathbb{C}$.
Used by the Compute Engine for simplification.
[`16d2e1` · Fungrim entry ↗](https://fungrim.org/entry/16d2e1)

---

$$\operatorname{EllipticK}(\frac{1}{2}(1-\sqrt{3}\imaginaryI))=\frac{\exponentialE^{-(\imaginaryI\pi)/12}\sqrt[4]{3}\Gamma(1/3)^3}{2^{\frac{7}{3}}\pi}$$

Used by the Compute Engine for simplification.
[`175b7a` · Fungrim entry ↗](https://fungrim.org/entry/175b7a)

---

$$\operatorname{EllipticPi}(0, 1)=\infty$$

Used by the Compute Engine for simplification.
[`18e226` · Fungrim entry ↗](https://fungrim.org/entry/18e226)

---

$$\operatorname{IncompleteEllipticE}(\frac{\pi}{2}, m)=\operatorname{EllipticE}(m)$$

**Holds when** $m\in\mathbb{C}$.
**Symbols:** **IncompleteEllipticE** — Legendre incomplete elliptic integral of the second kind.
Used by the Compute Engine for simplification.
[`1b881e` · Fungrim entry ↗](https://fungrim.org/entry/1b881e)

---

$$\operatorname{EllipticE}(0)=\frac{\pi}{2}$$

Used by the Compute Engine for simplification.
[`1d62a7` · Fungrim entry ↗](https://fungrim.org/entry/1d62a7)

---

$$\operatorname{IncompleteEllipticE}(\frac{\pi k}{2}, 1)=k$$

**Holds when** $k\in\mathbb{Z}$.
**Symbols:** **IncompleteEllipticE** — Legendre incomplete elliptic integral of the second kind.
Used by the Compute Engine for simplification.
[`2245df` · Fungrim entry ↗](https://fungrim.org/entry/2245df)

---

$$\operatorname{IncompleteEllipticPi}(n, -\phi, m)=-\operatorname{IncompleteEllipticPi}(n, \phi, m)$$

**Holds when** $n\in\mathbb{C}\land\phi\in\mathbb{C}\land m\in\mathbb{C}$.
**Symbols:** **IncompleteEllipticPi** — Legendre incomplete elliptic integral of the third kind.
Used by the Compute Engine for expansion.
[`255d81` · Fungrim entry ↗](https://fungrim.org/entry/255d81)

---

$$\operatorname{IncompleteEllipticE}(\frac{\pi}{2}, -1)=\sqrt{2}(\frac{\Gamma(1/4)^2}{8\sqrt{\pi}}+\frac{\sqrt{\pi}^{3}}{\Gamma(1/4)^2})$$

**Symbols:** **IncompleteEllipticE** — Legendre incomplete elliptic integral of the second kind.
Used by the Compute Engine for simplification.
[`2573ba` · Fungrim entry ↗](https://fungrim.org/entry/2573ba)

---

$$\operatorname{EllipticK}((3-2\sqrt{2})^2)=\frac{(2+\sqrt{2})\Gamma(1/4)^2}{16\sqrt{\pi}}$$

Used by the Compute Engine for simplification.
[`2991b5` · Fungrim entry ↗](https://fungrim.org/entry/2991b5)

---

$$\operatorname{IncompleteEllipticE}(-\frac{\pi}{2}, m)=-\operatorname{EllipticE}(m)$$

**Holds when** $m\in\mathbb{C}$.
**Symbols:** **IncompleteEllipticE** — Legendre incomplete elliptic integral of the second kind.
Used by the Compute Engine for simplification.
[`2ef763` · Fungrim entry ↗](https://fungrim.org/entry/2ef763)

---

$$\operatorname{IncompleteEllipticE}(\frac{\pi}{3}, 1)=\frac{\sqrt{3}}{2}$$

**Symbols:** **IncompleteEllipticE** — Legendre incomplete elliptic integral of the second kind.
Used by the Compute Engine for simplification.
[`3aed02` · Fungrim entry ↗](https://fungrim.org/entry/3aed02)

---

$$\operatorname{EllipticE}(\frac{1}{2})=\frac{\Gamma(1/4)^2}{8\sqrt{\pi}}+\frac{\sqrt{\pi}^{3}}{\Gamma(1/4)^2}$$

Used by the Compute Engine for simplification.
[`3b272e` · Fungrim entry ↗](https://fungrim.org/entry/3b272e)

---

$$\operatorname{EllipticPi}(0, \frac{1}{2})=\frac{\Gamma(1/4)^2}{4\sqrt{\pi}}$$

Used by the Compute Engine for simplification.
[`3c4979` · Fungrim entry ↗](https://fungrim.org/entry/3c4979)

---

$$\operatorname{EllipticK}(\frac{1}{2}-\frac{\sqrt{3}}{4})=\frac{\sqrt[4]{3}\Gamma(1/3)^3}{4\sqrt[3]{2}\pi}$$

Used by the Compute Engine for simplification.
[`40a376` · Fungrim entry ↗](https://fungrim.org/entry/40a376)

---

$$\operatorname{EllipticE}(m)=\frac{1-m}{3}(\operatorname{CarlsonRD}(0, 1-m, 1)+\operatorname{CarlsonRD}(0, 1, 1-m))$$

**Holds when** $m\in\mathbb{C}\land m\ne1$.
**Symbols:** **CarlsonRD** — Degenerate Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`41cf8e` · Fungrim entry ↗](https://fungrim.org/entry/41cf8e)

---

$$\operatorname{IncompleteEllipticF}(0, m)=0$$

**Holds when** $m\in\mathbb{C}$.
**Symbols:** **IncompleteEllipticF** — Legendre incomplete elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`4268fc` · Fungrim entry ↗](https://fungrim.org/entry/4268fc)

---

$$\operatorname{EllipticK}(1)=\infty$$

Used by the Compute Engine for simplification.
[`45b157` · Fungrim entry ↗](https://fungrim.org/entry/45b157)

---

$$\operatorname{EllipticK}(\frac{1}{8}(4-3\sqrt{2}))=\frac{\Gamma(1/4)^2}{4\sqrt[4]{2}\sqrt{\pi}}$$

Used by the Compute Engine for simplification.
[`4b040d` · Fungrim entry ↗](https://fungrim.org/entry/4b040d)

---

$$\operatorname{IncompleteEllipticE}(\frac{\pi}{4}, 2)=\frac{\sqrt{2}\sqrt{\pi}^{3}}{\Gamma(1/4)^2}$$

**Symbols:** **IncompleteEllipticE** — Legendre incomplete elliptic integral of the second kind.
Used by the Compute Engine for simplification.
[`4dabda` · Fungrim entry ↗](https://fungrim.org/entry/4dabda)

---

$$\operatorname{IncompleteEllipticE}(\frac{\pi}{2}, 0)=\frac{\pi}{2}$$

**Symbols:** **IncompleteEllipticE** — Legendre incomplete elliptic integral of the second kind.
Used by the Compute Engine for simplification.
[`51a946` · Fungrim entry ↗](https://fungrim.org/entry/51a946)

---

$$\operatorname{EllipticE}(m)-(1-m)\operatorname{EllipticK}(m)=\frac{m\times(1-m)}{3}\operatorname{CarlsonRD}(0, 1, 1-m)$$

**Holds when** $m\in\mathbb{C}$.
**Symbols:** **CarlsonRD** — Degenerate Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`55d23d` · Fungrim entry ↗](https://fungrim.org/entry/55d23d)

---

$$\operatorname{EllipticE}(2)=\frac{\sqrt{2}\sqrt{\pi}^{3}}{\Gamma(1/4)^2}(1+\imaginaryI)$$

Used by the Compute Engine for simplification.
[`5d2c01` · Fungrim entry ↗](https://fungrim.org/entry/5d2c01)

---

$$\operatorname{EllipticPi}(n, 0)=\frac{\pi}{2\sqrt{1-n}}$$

**Holds when** $n\in\mathbb{C}$.
Used by the Compute Engine for simplification.
[`5d8804` · Fungrim entry ↗](https://fungrim.org/entry/5d8804)

---

$$\operatorname{IncompleteEllipticPi}(n, \phi+k\pi, m)=\operatorname{IncompleteEllipticPi}(n, \phi, m)+2k\operatorname{EllipticPi}(n, m)$$

**Holds when** $n\in\mathbb{C}\land\phi\in\mathbb{C}\land m\in\mathbb{C}\land k\in\mathbb{Z}\land n\ne1\land m\ne1$.
**Symbols:** **IncompleteEllipticPi** — Legendre incomplete elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`5f84d9` · Fungrim entry ↗](https://fungrim.org/entry/5f84d9)

---

$$\operatorname{EllipticPi}(0, 0)=\frac{\pi}{2}$$

Used by the Compute Engine for simplification.
[`618a54` · Fungrim entry ↗](https://fungrim.org/entry/618a54)

---

$$\operatorname{EllipticK}(2)=\frac{\Gamma(1/4)^2}{4\sqrt{2\pi}}(1-\imaginaryI)$$

Used by the Compute Engine for simplification.
[`630eca` · Fungrim entry ↗](https://fungrim.org/entry/630eca)

---

$$\operatorname{EllipticE}(m)=2\operatorname{CarlsonRG}(0, 1-m, 1)$$

**Holds when** $m\in\mathbb{C}$.
**Symbols:** **CarlsonRG** — Carlson symmetric elliptic integral of the second kind.
Used by the Compute Engine for simplification.
[`6520e7` · Fungrim entry ↗](https://fungrim.org/entry/6520e7)

---

$$\operatorname{IncompleteEllipticF}(\phi+k\pi, m)=\operatorname{IncompleteEllipticF}(\phi, m)+2k\operatorname{EllipticK}(m)$$

**Holds when** $\phi\in\mathbb{C}\land m\in\mathbb{C}\land k\in\mathbb{Z}\land m\ne1$.
**Symbols:** **IncompleteEllipticF** — Legendre incomplete elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`685126` · Fungrim entry ↗](https://fungrim.org/entry/685126)

---

$$\operatorname{EllipticK}(\overline{m})=\overline{\operatorname{EllipticK}(m)}$$

**Holds when** $m\in\mathbb{C}\setminus\lparen1, \infty\rparen$.
Used by the Compute Engine for expansion.
[`713966` · Fungrim entry ↗](https://fungrim.org/entry/713966)

---

$$2\operatorname{EllipticE}(m)-\operatorname{EllipticK}(m)=\frac{\pi}{2}\operatorname{Hypergeometric2F1}(-\frac{1}{2}, \frac{3}{2}, 1, m)$$

**Holds when** $m\in\mathbb{C}$.
Used by the Compute Engine for simplification.
[`752619` · Fungrim entry ↗](https://fungrim.org/entry/752619)

---

$$\operatorname{IncompleteEllipticE}(\phi, 1)=\sin(\phi)$$

**Holds when** $\phi\in\mathbb{C}\land(\Re(\phi)\in\lbrack-\frac{\pi}{2}, \frac{\pi}{2}\rparen\lor\phi=\frac{\pi}{2})$.
**Symbols:** **IncompleteEllipticE** — Legendre incomplete elliptic integral of the second kind.
Used by the Compute Engine for simplification.
[`75e141` · Fungrim entry ↗](https://fungrim.org/entry/75e141)

---

$$\operatorname{IncompleteEllipticF}(-\frac{\pi}{2}, m)=-\operatorname{EllipticK}(m)$$

**Holds when** $m\in\mathbb{C}$.
**Symbols:** **IncompleteEllipticF** — Legendre incomplete elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`81f7db` · Fungrim entry ↗](https://fungrim.org/entry/81f7db)

---

$$\operatorname{IncompleteEllipticF}(\frac{\pi}{4}, 2)=\frac{\sqrt{2}\Gamma(1/4)^2}{8\sqrt{\pi}}$$

**Symbols:** **IncompleteEllipticF** — Legendre incomplete elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`8b4be6` · Fungrim entry ↗](https://fungrim.org/entry/8b4be6)

---

$$\operatorname{EllipticE}(\overline{m})=\overline{\operatorname{EllipticE}(m)}$$

**Holds when** $m\in\mathbb{C}\setminus\lparen1, \infty\rparen$.
Used by the Compute Engine for expansion.
[`8e5c81` · Fungrim entry ↗](https://fungrim.org/entry/8e5c81)

---

$$\operatorname{IncompleteEllipticPi}(n, \phi, m)=\sin(\phi)\operatorname{CarlsonRF}(\cos(\phi)^2, 1-m\sin(\phi)^2, 1)+\frac{n}{3}\sin(\phi)^3\operatorname{CarlsonRJ}(\cos(\phi)^2, 1-m\sin(\phi)^2, 1, 1-n\sin(\phi)^2)$$

**Holds when** $n\in\mathbb{C}\land\phi\in\mathbb{C}\land m\in\mathbb{C}\land-\frac{\pi}{2}\le\Re(\phi)\le\frac{\pi}{2}$.
**Symbols:** **CarlsonRF** — Carlson symmetric elliptic integral of the first kind; **CarlsonRJ** — Carlson symmetric elliptic integral of the third kind; **IncompleteEllipticPi** — Legendre incomplete elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`8f4e31` · Fungrim entry ↗](https://fungrim.org/entry/8f4e31)

---

$$\operatorname{EllipticPi}(m, m)=\frac{\operatorname{EllipticE}(m)}{1-m}$$

**Holds when** $m\in\mathbb{C}$.
Used by the Compute Engine for simplification.
[`9227bf` · Fungrim entry ↗](https://fungrim.org/entry/9227bf)

---

$$\operatorname{EllipticK}(m)-\operatorname{EllipticE}(m)=\frac{m}{3}\operatorname{CarlsonRD}(0, 1-m, 1)$$

**Holds when** $m\in\mathbb{C}$.
**Symbols:** **CarlsonRD** — Degenerate Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for expansion.
[`94f646` · Fungrim entry ↗](https://fungrim.org/entry/94f646)

---

$$\operatorname{EllipticE}(1)=1$$

Used by the Compute Engine for simplification.
[`958a3f` · Fungrim entry ↗](https://fungrim.org/entry/958a3f)

---

$$\operatorname{EllipticPi}(\frac{1}{2}, \frac{1}{2})=\frac{\Gamma(1/4)^2}{4\sqrt{\pi}}+\frac{2\sqrt{\pi}^{3}}{\Gamma(1/4)^2}$$

Used by the Compute Engine for simplification.
[`9b0385` · Fungrim entry ↗](https://fungrim.org/entry/9b0385)

---

$$\operatorname{EllipticPi}(n, m)=\operatorname{CarlsonRF}(0, 1-m, 1)+\frac{n}{3}\operatorname{CarlsonRJ}(0, 1-m, 1, 1-n)$$

**Holds when** $n\in\mathbb{C}\land m\in\mathbb{C}\land m\ne1$.
**Symbols:** **CarlsonRF** — Carlson symmetric elliptic integral of the first kind; **CarlsonRJ** — Carlson symmetric elliptic integral of the third kind.
Used by the Compute Engine for simplification.
[`9ccaef` · Fungrim entry ↗](https://fungrim.org/entry/9ccaef)

---

$$\operatorname{EllipticE}(-1)=\sqrt{2}(\frac{\Gamma(1/4)^2}{8\sqrt{\pi}}+\frac{\sqrt{\pi}^{3}}{\Gamma(1/4)^2})$$

Used by the Compute Engine for simplification.
[`9f3474` · Fungrim entry ↗](https://fungrim.org/entry/9f3474)

---

$$\operatorname{IncompleteEllipticE}(\frac{\pi k}{2}, m)=k\operatorname{EllipticE}(m)$$

**Holds when** $m\in\mathbb{C}\land k\in\mathbb{Z}$.
**Symbols:** **IncompleteEllipticE** — Legendre incomplete elliptic integral of the second kind.
Used by the Compute Engine for simplification.
[`a14442` · Fungrim entry ↗](https://fungrim.org/entry/a14442)

---

$$\operatorname{IncompleteEllipticE}(0, 0)=0$$

**Symbols:** **IncompleteEllipticE** — Legendre incomplete elliptic integral of the second kind.
Used by the Compute Engine for simplification.
[`a6c07e` · Fungrim entry ↗](https://fungrim.org/entry/a6c07e)

---

$$\operatorname{IncompleteEllipticF}(\frac{\pi}{6}, 1)=\frac{\ln(3)}{2}$$

**Symbols:** **IncompleteEllipticF** — Legendre incomplete elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`a91f8d` · Fungrim entry ↗](https://fungrim.org/entry/a91f8d)

---

$$\operatorname{IncompleteEllipticE}(-\phi, m)=-\operatorname{IncompleteEllipticE}(\phi, m)$$

**Holds when** $\phi\in\mathbb{C}\land m\in\mathbb{C}$.
**Symbols:** **IncompleteEllipticE** — Legendre incomplete elliptic integral of the second kind.
Used by the Compute Engine for expansion.
[`aa1b8e` · Fungrim entry ↗](https://fungrim.org/entry/aa1b8e)

---

$$\operatorname{IncompleteEllipticF}(\frac{\pi}{6}, 4)=\frac{\operatorname{EllipticK}(\frac{1}{4})}{2}$$

**Symbols:** **IncompleteEllipticF** — Legendre incomplete elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`aac129` · Fungrim entry ↗](https://fungrim.org/entry/aac129)

---

$$\operatorname{IncompleteEllipticF}(\frac{\pi}{2}, -1)=\frac{\Gamma(1/4)^2}{4\sqrt{2\pi}}$$

**Symbols:** **IncompleteEllipticF** — Legendre incomplete elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`ace837` · Fungrim entry ↗](https://fungrim.org/entry/ace837)

---

$$\operatorname{IncompleteEllipticF}(\frac{\pi k}{2}, m)=k\operatorname{EllipticK}(m)$$

**Holds when** $m\in\mathbb{C}\land k\in\mathbb{Z}\land(k\ne0\lor m\ne1)$.
**Symbols:** **IncompleteEllipticF** — Legendre incomplete elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`afabeb` · Fungrim entry ↗](https://fungrim.org/entry/afabeb)

---

$$\operatorname{EllipticK}(-1)=\frac{\Gamma(1/4)^2}{4\sqrt{2\pi}}$$

Used by the Compute Engine for simplification.
[`afb22a` · Fungrim entry ↗](https://fungrim.org/entry/afb22a)

---

$$\operatorname{IncompleteEllipticF}(-\phi, m)=-\operatorname{IncompleteEllipticF}(\phi, m)$$

**Holds when** $\phi\in\mathbb{C}\land m\in\mathbb{C}$.
**Symbols:** **IncompleteEllipticF** — Legendre incomplete elliptic integral of the first kind.
Used by the Compute Engine for expansion.
[`b0eb37` · Fungrim entry ↗](https://fungrim.org/entry/b0eb37)

---

$$\operatorname{IncompleteEllipticE}(\frac{\pi}{2}, 1)=1$$

**Symbols:** **IncompleteEllipticE** — Legendre incomplete elliptic integral of the second kind.
Used by the Compute Engine for simplification.
[`b62aae` · Fungrim entry ↗](https://fungrim.org/entry/b62aae)

---

$$\operatorname{EllipticK}(m)=\frac{\pi}{2}\operatorname{Hypergeometric2F1}(\frac{1}{2}, \frac{1}{2}, 1, m)$$

**Holds when** $m\in\mathbb{C}$.
Used by the Compute Engine for simplification.
[`b760d1` · Fungrim entry ↗](https://fungrim.org/entry/b760d1)

---

$$\operatorname{IncompleteEllipticF}(\phi, 1)=\begin{cases}\ln(\frac{1+\sin(\phi)}{\cos(\phi)})&-\pi/2\le\Re(\phi)\le\pi/2\land\phi\notin\lbrace-\pi/2, \pi/2\rbrace\\\operatorname{sgn}(\phi)\infty&\phi\in\lbrace-\pi/2, \pi/2\rbrace\\\tilde\infty&\top\end{cases}$$

**Holds when** $\phi\in\mathbb{C}$.
**Symbols:** **IncompleteEllipticF** — Legendre incomplete elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`b7cfb3` · Fungrim entry ↗](https://fungrim.org/entry/b7cfb3)

---

$$\operatorname{EllipticK}(4\sqrt{3}-7)=\frac{\sqrt{3+2\sqrt{3}}\Gamma(1/3)^3}{2^{\frac{10}{3}}\pi}$$

Used by the Compute Engine for simplification.
[`b95ffa` · Fungrim entry ↗](https://fungrim.org/entry/b95ffa)

---

$$\operatorname{IncompleteEllipticF}(0, 0)=0$$

**Symbols:** **IncompleteEllipticF** — Legendre incomplete elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`ba1965` · Fungrim entry ↗](https://fungrim.org/entry/ba1965)

---

$$\operatorname{EllipticK}(0)=\frac{\pi}{2}$$

Used by the Compute Engine for simplification.
[`bb4501` · Fungrim entry ↗](https://fungrim.org/entry/bb4501)

---

$$\operatorname{IncompleteEllipticE}(0, m)=0$$

**Symbols:** **IncompleteEllipticE** — Legendre incomplete elliptic integral of the second kind.
Used by the Compute Engine for simplification.
[`be3e09` · Fungrim entry ↗](https://fungrim.org/entry/be3e09)

---

$$\operatorname{IncompleteEllipticF}(\frac{\pi}{2}, 0)=\frac{\pi}{2}$$

**Symbols:** **IncompleteEllipticF** — Legendre incomplete elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`c0ad12` · Fungrim entry ↗](https://fungrim.org/entry/c0ad12)

---

$$\operatorname{IncompleteEllipticE}(\phi+k\pi, m)=\operatorname{IncompleteEllipticE}(\phi, m)+2k\operatorname{EllipticE}(m)$$

**Holds when** $\phi\in\mathbb{C}\land m\in\mathbb{C}\land k\in\mathbb{Z}$.
**Symbols:** **IncompleteEllipticE** — Legendre incomplete elliptic integral of the second kind.
Used by the Compute Engine for simplification.
[`c28288` · Fungrim entry ↗](https://fungrim.org/entry/c28288)

---

$$\operatorname{IncompleteEllipticF}(\frac{\pi}{3}, 1)=\ln(2+\sqrt{3})$$

**Symbols:** **IncompleteEllipticF** — Legendre incomplete elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`c584c3` · Fungrim entry ↗](https://fungrim.org/entry/c584c3)

---

$$\operatorname{EllipticK}(\frac{1}{2})=\frac{\Gamma(1/4)^2}{4\sqrt{\pi}}$$

Used by the Compute Engine for simplification.
[`cc22bf` · Fungrim entry ↗](https://fungrim.org/entry/cc22bf)

---

$$\operatorname{EllipticPi}(1, m)=\tilde\infty$$

**Holds when** $m\in\mathbb{C}$.
Used by the Compute Engine for simplification.
[`ce4df4` · Fungrim entry ↗](https://fungrim.org/entry/ce4df4)

---

$$\operatorname{IncompleteEllipticF}(\phi, 0)=\phi$$

**Holds when** $\phi\in\mathbb{C}$.
**Symbols:** **IncompleteEllipticF** — Legendre incomplete elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`d2adb6` · Fungrim entry ↗](https://fungrim.org/entry/d2adb6)

---

$$\operatorname{IncompleteEllipticE}(\frac{\pi}{6}, 1)=\frac{1}{2}$$

**Symbols:** **IncompleteEllipticE** — Legendre incomplete elliptic integral of the second kind.
Used by the Compute Engine for simplification.
[`d88dd1` · Fungrim entry ↗](https://fungrim.org/entry/d88dd1)

---

$$\operatorname{EllipticPi}(0, m)=\operatorname{EllipticK}(m)$$

**Holds when** $m\in\mathbb{C}$.
Used by the Compute Engine for simplification.
[`dd67fb` · Fungrim entry ↗](https://fungrim.org/entry/dd67fb)

---

$$\operatorname{IncompleteEllipticE}(-\frac{\pi}{2}, 1)=-1$$

**Symbols:** **IncompleteEllipticE** — Legendre incomplete elliptic integral of the second kind.
Used by the Compute Engine for simplification.
[`dec0d2` · Fungrim entry ↗](https://fungrim.org/entry/dec0d2)

---

$$\operatorname{IncompleteEllipticF}(\phi, m)=\sin(\phi)\operatorname{CarlsonRF}(\cos(\phi)^2, 1-m\sin(\phi)^2, 1)$$

**Holds when** $\phi\in\mathbb{C}\land m\in\mathbb{C}\land-\frac{\pi}{2}\le\Re(\phi)\le\frac{\pi}{2}$.
**Symbols:** **CarlsonRF** — Carlson symmetric elliptic integral of the first kind; **IncompleteEllipticF** — Legendre incomplete elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`e2445d` · Fungrim entry ↗](https://fungrim.org/entry/e2445d)

---

$$\operatorname{EllipticPi}(n, 1)=\begin{cases}\frac{\infty}{1-n}&n\ne1\\\tilde\infty&n=1\end{cases}$$

**Holds when** $n\in\mathbb{C}$.
Used by the Compute Engine for simplification.
[`e9c797` · Fungrim entry ↗](https://fungrim.org/entry/e9c797)

---

$$\operatorname{IncompleteEllipticE}(\frac{\pi}{6}, 4)=2\operatorname{EllipticE}(\frac{1}{4})-\frac{3}{2}\operatorname{EllipticK}(\frac{1}{4})$$

**Symbols:** **IncompleteEllipticE** — Legendre incomplete elliptic integral of the second kind.
Used by the Compute Engine for simplification.
[`eba27c` · Fungrim entry ↗](https://fungrim.org/entry/eba27c)

---

$$\operatorname{IncompleteEllipticE}(\phi, 0)=\phi$$

**Holds when** $\phi\in\mathbb{C}$.
**Symbols:** **IncompleteEllipticE** — Legendre incomplete elliptic integral of the second kind.
Used by the Compute Engine for simplification.
[`efc7a4` · Fungrim entry ↗](https://fungrim.org/entry/efc7a4)

---

$$\operatorname{IncompleteEllipticE}(\arcsin(\frac{1}{m^{1/2}}), m)=\sqrt{m}(\operatorname{EllipticE}(\frac{1}{m})-(1-\frac{1}{m})\operatorname{EllipticK}(\frac{1}{m}))$$

**Holds when** $m\in\mathbb{C}\setminus\lbrace0, 1\rbrace$.
**Symbols:** **IncompleteEllipticE** — Legendre incomplete elliptic integral of the second kind.
Used by the Compute Engine for simplification.
[`f0bcb5` · Fungrim entry ↗](https://fungrim.org/entry/f0bcb5)

---

$$\operatorname{IncompleteEllipticE}(\phi, 1)=(-1)^{\lfloor\frac{\Re(\phi)}{\pi}+\frac{1}{2}\rfloor}\sin(\phi)+2\lfloor\frac{\Re(\phi)}{\pi}+\frac{1}{2}\rfloor$$

**Holds when** $\phi\in\mathbb{C}$.
**Symbols:** **IncompleteEllipticE** — Legendre incomplete elliptic integral of the second kind.
Used by the Compute Engine for simplification.
[`f35a37` · Fungrim entry ↗](https://fungrim.org/entry/f35a37)

---

$$\operatorname{IncompleteEllipticE}(\phi, m)=\sin(\phi)\operatorname{CarlsonRF}(\cos(\phi)^2, 1-m\sin(\phi)^2, 1)-\frac{m}{3}\sin(\phi)^3\operatorname{CarlsonRD}(\cos(\phi)^2, 1-m\sin(\phi)^2, 1)$$

**Holds when** $\phi\in\mathbb{C}\land m\in\mathbb{C}\land-\frac{\pi}{2}\le\Re(\phi)\le\frac{\pi}{2}$.
**Symbols:** **CarlsonRD** — Degenerate Carlson symmetric elliptic integral of the third kind; **CarlsonRF** — Carlson symmetric elliptic integral of the first kind; **IncompleteEllipticE** — Legendre incomplete elliptic integral of the second kind.
Used by the Compute Engine for simplification.
[`f48f54` · Fungrim entry ↗](https://fungrim.org/entry/f48f54)

---

$$\operatorname{IncompleteEllipticF}(\frac{\pi}{4}, 1)=\ln(1+\sqrt{2})$$

**Symbols:** **IncompleteEllipticF** — Legendre incomplete elliptic integral of the first kind.
Used by the Compute Engine for simplification.
[`f5d489` · Fungrim entry ↗](https://fungrim.org/entry/f5d489)

---

## Weierstrass elliptic functions

$$\operatorname{WeierstrassZeta}(z, \tau)=\frac{\operatorname{JacobiTheta}(1, z, \tau, 1)}{\operatorname{JacobiTheta}(1, z, \tau)}-\frac{z}{3}\frac{\operatorname{JacobiTheta}(1, 0, \tau, 3)}{\operatorname{JacobiTheta}(1, 0, \tau, 1)}$$

**Holds when** $z\in\mathbb{C}\land\Im(\tau)\gt0\land z\notin\operatorname{Lattice}(1, \tau)$.
**Symbols:** **WeierstrassZeta** — Weierstrass zeta function.
Used by the Compute Engine for simplification.
[`0207dc` · Fungrim entry ↗](https://fungrim.org/entry/0207dc)

---

$$(z\mapsto\operatorname{WeierstrassSigma}(z, \tau))^{\prime}(z)=\operatorname{WeierstrassZeta}(z, \tau)\operatorname{WeierstrassSigma}(z, \tau)$$

**Holds when** $z\in\mathbb{C}\land\Im(\tau)\gt0\land z\notin\operatorname{Lattice}(1, \tau)$.
**Symbols:** **WeierstrassSigma** — Weierstrass sigma function; **WeierstrassZeta** — Weierstrass zeta function.
Used by the Compute Engine for simplification.
[`0e649f` · Fungrim entry ↗](https://fungrim.org/entry/0e649f)

---

$$\operatorname{WeierstrassP}(-z, \tau)=\operatorname{WeierstrassP}(z, \tau)$$

**Holds when** $z\in\mathbb{C}\land\Im(\tau)\gt0\land z\notin\operatorname{Lattice}(1, \tau)$.
**Symbols:** **WeierstrassP** — Weierstrass elliptic function.
Used by the Compute Engine for simplification.
[`12a9e8` · Fungrim entry ↗](https://fungrim.org/entry/12a9e8)

---

$$\operatorname{WeierstrassSigma}(-z, \tau)=-\operatorname{WeierstrassSigma}(z, \tau)$$

**Holds when** $z\in\mathbb{C}\land\Im(\tau)\gt0$.
**Symbols:** **WeierstrassSigma** — Weierstrass sigma function.
Used by the Compute Engine for expansion.
[`23beb5` · Fungrim entry ↗](https://fungrim.org/entry/23beb5)

---

$$\operatorname{WeierstrassSigma}(z+1, \tau)=-(\exponentialE^{2(z+\frac{1}{2})\operatorname{WeierstrassZeta}(1/2, \tau)}\operatorname{WeierstrassSigma}(z, \tau))$$

**Holds when** $z\in\mathbb{C}\land\Im(\tau)\gt0$.
**Symbols:** **WeierstrassSigma** — Weierstrass sigma function; **WeierstrassZeta** — Weierstrass zeta function.
Used by the Compute Engine for simplification.
[`35403b` · Fungrim entry ↗](https://fungrim.org/entry/35403b)

---

$$\operatorname{WeierstrassZeta}(-z, \tau)=-\operatorname{WeierstrassZeta}(z, \tau)$$

**Holds when** $z\in\mathbb{C}\land\Im(\tau)\gt0\land z\notin\operatorname{Lattice}(1, \tau)$.
**Symbols:** **WeierstrassZeta** — Weierstrass zeta function.
Used by the Compute Engine for expansion.
[`72eb69` · Fungrim entry ↗](https://fungrim.org/entry/72eb69)

---

$$\operatorname{WeierstrassZeta}(z+\tau, \tau)=\operatorname{WeierstrassZeta}(z, \tau)+\operatorname{WeierstrassZeta}(\frac{\tau}{2}, \tau)$$

**Holds when** $z\in\mathbb{C}\land\Im(\tau)\gt0\land z\notin\operatorname{Lattice}(1, \tau)$.
**Symbols:** **WeierstrassZeta** — Weierstrass zeta function.
Used by the Compute Engine for simplification.
[`a0c85d` · Fungrim entry ↗](https://fungrim.org/entry/a0c85d)

---

$$\operatorname{WeierstrassP}(z+m+n\tau, \tau)=\operatorname{WeierstrassP}(z, \tau)$$

**Holds when** $z\in\mathbb{C}\land\Im(\tau)\gt0\land z\notin\operatorname{Lattice}(1, \tau)\land m\in\mathbb{Z}\land n\in\mathbb{Z}$.
**Symbols:** **WeierstrassP** — Weierstrass elliptic function.
Used by the Compute Engine for simplification.
[`a95b7e` · Fungrim entry ↗](https://fungrim.org/entry/a95b7e)

---

$$\operatorname{WeierstrassP}(z, \tau)=(\pi\operatorname{JacobiTheta}(2, 0, \tau)\operatorname{JacobiTheta}(3, 0, \tau)\frac{\operatorname{JacobiTheta}(4, z, \tau)}{\operatorname{JacobiTheta}(1, z, \tau)})^2-\frac{\pi^2}{3}(\operatorname{JacobiTheta}(2, 0, \tau)^4+\operatorname{JacobiTheta}(3, 0, \tau)^4)$$

**Holds when** $z\in\mathbb{C}\land\Im(\tau)\gt0\land z\notin\operatorname{Lattice}(1, \tau)$.
**Symbols:** **WeierstrassP** — Weierstrass elliptic function.
Used by the Compute Engine for simplification.
[`af0dfc` · Fungrim entry ↗](https://fungrim.org/entry/af0dfc)

---

$$\operatorname{WeierstrassSigma}(z, \tau)=\exponentialE^{-\frac{z^2}{6}\frac{\operatorname{JacobiTheta}(1, 0, \tau, 3)}{\operatorname{JacobiTheta}(1, 0, \tau, 1)}}\frac{\operatorname{JacobiTheta}(1, z, \tau)}{\operatorname{JacobiTheta}(1, 0, \tau, 1)}$$

**Holds when** $z\in\mathbb{C}\land\Im(\tau)\gt0$.
**Symbols:** **WeierstrassSigma** — Weierstrass sigma function.
Used by the Compute Engine for simplification.
[`b96c9d` · Fungrim entry ↗](https://fungrim.org/entry/b96c9d)

---

$$\operatorname{WeierstrassSigma}(z+\tau, \tau)=-(\exponentialE^{2(z+\frac{\tau}{2})\operatorname{WeierstrassZeta}(\tau/2, \tau)}\operatorname{WeierstrassSigma}(z, \tau))$$

**Holds when** $z\in\mathbb{C}\land\Im(\tau)\gt0$.
**Symbols:** **WeierstrassSigma** — Weierstrass sigma function; **WeierstrassZeta** — Weierstrass zeta function.
Used by the Compute Engine for simplification.
[`de9f42` · Fungrim entry ↗](https://fungrim.org/entry/de9f42)

---

$$(z\mapsto\operatorname{WeierstrassZeta}(z, \tau))^{\prime}(z)=-\operatorname{WeierstrassP}(z, \tau)$$

**Holds when** $z\in\mathbb{C}\land\Im(\tau)\gt0\land z\notin\operatorname{Lattice}(1, \tau)$.
**Symbols:** **WeierstrassP** — Weierstrass elliptic function; **WeierstrassZeta** — Weierstrass zeta function.
Used by the Compute Engine for simplification.
[`e677fb` · Fungrim entry ↗](https://fungrim.org/entry/e677fb)

---

$$\operatorname{WeierstrassZeta}(z+1, \tau)=\operatorname{WeierstrassZeta}(z, \tau)+\operatorname{WeierstrassZeta}(\frac{1}{2}, \tau)$$

**Holds when** $z\in\mathbb{C}\land\Im(\tau)\gt0\land z\notin\operatorname{Lattice}(1, \tau)$.
**Symbols:** **WeierstrassZeta** — Weierstrass zeta function.
Used by the Compute Engine for simplification.
[`ffcc0f` · Fungrim entry ↗](https://fungrim.org/entry/ffcc0f)

---
