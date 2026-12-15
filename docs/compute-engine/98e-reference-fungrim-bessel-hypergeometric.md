---
title: Fungrim Identities — Bessel and hypergeometric functions
slug: /compute-engine/reference/fungrim-bessel-hypergeometric/
---

# Bessel and hypergeometric functions

Part of the [Fungrim Identities](/compute-engine/reference/fungrim/) reference — **128 identities** for bessel and hypergeometric functions.

:::info[Generated reference]
This page is generated from the compiled Fungrim artifact by `scripts/fungrim/gen-reference-doc.ts` (upstream snapshot `6d46503fddb5`, translator `grim2mathjson 0.1.0`). Do not edit it by hand. The corpus is MIT-licensed; see `data/fungrim/LICENSE`.
:::

## Contents

- [Airy functions](#airy-functions) (9)
- [Bessel functions](#bessel-functions) (58)
- [Confluent hypergeometric functions](#confluent-hypergeometric-functions) (13)
- [Coulomb wave functions](#coulomb-wave-functions) (20)
- [Error functions](#error-functions) (12)
- [Gauss hypergeometric function](#gauss-hypergeometric-function) (16)

## Airy functions

$$\operatorname{Ai}(z)=\operatorname{Ai}(0)\operatorname{Hypergeometric0F1}(\frac{2}{3}, \frac{z^3}{9})+z\times(z\mapsto\operatorname{Ai}(z))^{\prime}(0)\operatorname{Hypergeometric0F1}(\frac{4}{3}, \frac{z^3}{9})$$

**Holds when** $z\in\mathbb{C}$.
**Symbols:** **Hypergeometric0F1** — Confluent hypergeometric limit function.
Used by the Compute Engine for simplification.
[`01bbb6` · Fungrim entry ↗](https://fungrim.org/entry/01bbb6)

---

$$(z\mapsto\operatorname{Ai}(z))^{\prime}(z)=(z\mapsto\operatorname{Ai}(z))^{\prime}(0)\operatorname{Hypergeometric0F1}(\frac{1}{3}, \frac{z^3}{9})+\frac{z^2}{2}\operatorname{Ai}(0)\operatorname{Hypergeometric0F1}(\frac{5}{3}, \frac{z^3}{9})$$

**Holds when** $z\in\mathbb{C}$.
**Symbols:** **Hypergeometric0F1** — Confluent hypergeometric limit function.
Used by the Compute Engine for simplification.
[`20e530` · Fungrim entry ↗](https://fungrim.org/entry/20e530)

---

$$(z\mapsto\operatorname{Bi}(z))^{\prime}(z)=(z\mapsto\operatorname{Bi}(z))^{\prime}(0)\operatorname{Hypergeometric0F1}(\frac{1}{3}, \frac{z^3}{9})+\frac{z^2}{2}\operatorname{Bi}(0)\operatorname{Hypergeometric0F1}(\frac{5}{3}, \frac{z^3}{9})$$

**Holds when** $z\in\mathbb{C}$.
**Symbols:** **Hypergeometric0F1** — Confluent hypergeometric limit function.
Used by the Compute Engine for simplification.
[`4d65e5` · Fungrim entry ↗](https://fungrim.org/entry/4d65e5)

---

$$(z\mapsto C\operatorname{Ai}(z)+D_{\mathrm{var}}\operatorname{Bi}(z))^{\doubleprime}(z)-z\times(C\operatorname{Ai}(z)+D_{\mathrm{var}}\operatorname{Bi}(z))=0$$

**Holds when** $z\in\mathbb{C}\land C\in\mathbb{C}\land D_{\mathrm{var}}\in\mathbb{C}$.
Used by the Compute Engine for simplification.
[`51b241` · Fungrim entry ↗](https://fungrim.org/entry/51b241)

---

$$(z\mapsto\operatorname{Bi}(z))^{\doubleprime}(z)=z\operatorname{Bi}(z)$$

**Holds when** $z\in\mathbb{C}$.
Used by the Compute Engine for simplification.
[`70ec9f` · Fungrim entry ↗](https://fungrim.org/entry/70ec9f)

---

$$(z\mapsto\operatorname{Ai}(z))^{\doubleprime}(z)=z\operatorname{Ai}(z)$$

**Holds when** $z\in\mathbb{C}$.
Used by the Compute Engine for simplification.
[`b2e9d0` · Fungrim entry ↗](https://fungrim.org/entry/b2e9d0)

---

$$\operatorname{Bi}(z)=\operatorname{Bi}(0)\operatorname{Hypergeometric0F1}(\frac{2}{3}, \frac{z^3}{9})+z\times(z\mapsto\operatorname{Bi}(z))^{\prime}(0)\operatorname{Hypergeometric0F1}(\frac{4}{3}, \frac{z^3}{9})$$

**Holds when** $z\in\mathbb{C}$.
**Symbols:** **Hypergeometric0F1** — Confluent hypergeometric limit function.
Used by the Compute Engine for simplification.
[`bd319e` · Fungrim entry ↗](https://fungrim.org/entry/bd319e)

---

$$\operatorname{Ai}(z)(z\mapsto\operatorname{Bi}(z))^{\prime}(z)-(z\mapsto\operatorname{Ai}(z))^{\prime}(z)\operatorname{Bi}(z)=\frac{1}{\pi}$$

Used by the Compute Engine for simplification.
[`de9800` · Fungrim entry ↗](https://fungrim.org/entry/de9800)

---

$$\operatorname{Apply}(\operatorname{Derivative}(z\mapsto C\operatorname{Ai}(z)+D_{\mathrm{var}}\operatorname{Bi}(z), n), z)=z\operatorname{Apply}(\operatorname{Derivative}(z\mapsto C\operatorname{Ai}(z)+D_{\mathrm{var}}\operatorname{Bi}(z), n-2), z)+(n-2)\operatorname{Apply}(\operatorname{Derivative}(z\mapsto C\operatorname{Ai}(z)+D_{\mathrm{var}}\operatorname{Bi}(z), n-3), z)$$

**Holds when** $z\in\mathbb{C}\land n\in3..\infty\land C\in\mathbb{C}\land D_{\mathrm{var}}\in\mathbb{C}$.
Used by the Compute Engine for simplification.
[`eadca2` · Fungrim entry ↗](https://fungrim.org/entry/eadca2)

---

## Bessel functions

$$\operatorname{K}_{\frac{3}{2}}(z)=\sqrt{\frac{\pi z}{2}}\exponentialE^{-z}(\frac{1}{z}+\frac{1}{z^2})$$

**Holds when** $z\in\mathbb{C}\setminus\lbrace0\rbrace$.
Used by the Compute Engine for simplification.
[`0c09cc` · Fungrim entry ↗](https://fungrim.org/entry/0c09cc)

---

$$\operatorname{J}_{\frac{1}{2}}(z)=\sqrt{\frac{2z}{\pi}}\frac{\sin(z)}{z}$$

**Holds when** $z\in\mathbb{C}\setminus\lbrace0\rbrace$.
Used by the Compute Engine for simplification.
[`121b21` · Fungrim entry ↗](https://fungrim.org/entry/121b21)

---

$$\operatorname{J}_{\nu}(z)=\frac{\exponentialE^{-(\imaginaryI((\pi(2\nu+1))/4-z))}\operatorname{HypergeometricUStar}(\nu+\frac{1}{2}, 2\nu+1, -(2\imaginaryI z))+\exponentialE^{\imaginaryI((\pi(2\nu+1))/4-z)}\operatorname{HypergeometricUStar}(\nu+\frac{1}{2}, 2\nu+1, 2\imaginaryI z)}{\sqrt{2\pi z}}$$

**Holds when** $\nu\in\mathbb{C}\land z\in\mathbb{C}\land\Re(z)\gt0$.
**Symbols:** **HypergeometricUStar** — Scaled Tricomi confluent hypergeometric function.
Used by the Compute Engine for simplification.
[`127f05` · Fungrim entry ↗](https://fungrim.org/entry/127f05)

---

$$((r^2+4r)-n^2+4)\operatorname{Apply}(\operatorname{Derivative}(z\mapsto\operatorname{J}_{n}(z), r+2), 0)+(r+1)(r+2)\operatorname{Apply}(\operatorname{Derivative}(z\mapsto\operatorname{J}_{n}(z), r), 0)=0$$

**Holds when** $n\in\mathbb{Z}\land r\in\mathbb{N}$.
Used by the Compute Engine for simplification.
[`15ac84` · Fungrim entry ↗](https://fungrim.org/entry/15ac84)

---

$$\operatorname{I}_{n}(z)=\frac{\operatorname{J}_{n}(\imaginaryI z)}{\imaginaryI^{n}}$$

**Holds when** $n\in\mathbb{Z}\land z\in\mathbb{C}$.
Used by the Compute Engine for simplification.
[`15bbb1` · Fungrim entry ↗](https://fungrim.org/entry/15bbb1)

---

$$\operatorname{HankelH2}(\nu, z)=\operatorname{J}_{\nu}(z)-\imaginaryI\operatorname{Y}_{\nu}(z)$$

**Holds when** $\nu\in\mathbb{C}\land z\in\mathbb{C}\setminus\lbrace0\rbrace$.
**Symbols:** **HankelH2** — Hankel function of the second kind.
Used by the Compute Engine for simplification.
[`1dce21` · Fungrim entry ↗](https://fungrim.org/entry/1dce21)

---

$$\operatorname{Y}_{\nu}(z)=\frac{\cos(\pi\nu)\operatorname{J}_{\nu}(z)-\operatorname{J}_{-\nu}(z)}{\sin(\pi\nu)}$$

**Holds when** $\nu\in\mathbb{C}\setminus\mathbb{Z}\land z\in\mathbb{C}\setminus\lbrace0\rbrace$.
Used by the Compute Engine for simplification.
[`2a4195` · Fungrim entry ↗](https://fungrim.org/entry/2a4195)

---

$$\operatorname{J}_{\nu}(z)=\frac{z^{\nu}}{\sqrt{2\pi}}((\imaginaryI z)^{-1/2-\nu}\exponentialE^{\imaginaryI z}\operatorname{HypergeometricUStar}(\nu+\frac{1}{2}, 2\nu+1, -(2\imaginaryI z))+(-(\imaginaryI z))^{-1/2-\nu}\exponentialE^{-(\imaginaryI z)}\operatorname{HypergeometricUStar}(\nu+\frac{1}{2}, 2\nu+1, 2\imaginaryI z))$$

**Holds when** $\nu\in\mathbb{C}\land z\in\mathbb{C}\setminus\lbrace0\rbrace$.
**Symbols:** **HypergeometricUStar** — Scaled Tricomi confluent hypergeometric function.
Used by the Compute Engine for simplification.
[`32e162` · Fungrim entry ↗](https://fungrim.org/entry/32e162)

---

$$(z\mapsto\operatorname{Y}_{\nu}(z))^{\prime}(z)=\frac{1}{2}(\operatorname{Y}_{\nu-1}(z)-\operatorname{Y}_{\nu+1}(z))$$

**Holds when** $\nu\in\mathbb{C}\land z\in\mathbb{C}\setminus\lbrace0\rbrace$.
Used by the Compute Engine for simplification.
[`40aeb6` · Fungrim entry ↗](https://fungrim.org/entry/40aeb6)

---

$$\operatorname{K}_{\frac{1}{3}}(z)=\frac{\sqrt{3}\pi}{\sqrt[3]{\frac{3z}{2}}}\operatorname{Ai}((((3z)/2)^{1/3})^2)$$

**Holds when** $z\in\mathbb{C}\setminus\lbrace0\rbrace$.
Used by the Compute Engine for simplification.
[`49d754` · Fungrim entry ↗](https://fungrim.org/entry/49d754)

---

$$\operatorname{Y}_{\frac{1}{2}}(z)=-(\sqrt{\frac{2z}{\pi}}\frac{\cos(z)}{z})$$

**Holds when** $z\in\mathbb{C}\setminus\lbrace0\rbrace$.
Used by the Compute Engine for simplification.
[`4dfd41` · Fungrim entry ↗](https://fungrim.org/entry/4dfd41)

---

$$\operatorname{I}_{\nu}(z)=\frac{z}{2\nu}(\operatorname{I}_{\nu-1}(z)-\operatorname{I}_{\nu+1}(z))$$

**Holds when** $\nu\in\mathbb{Z}\setminus\lbrace0\rbrace\land z\in\mathbb{C}$ &nbsp;_or_&nbsp; $\nu\in\mathbb{C}\setminus\lbrace0\rbrace\land z\in\mathbb{C}\setminus\lbrace0\rbrace$.
Used by the Compute Engine for simplification.
[`4fb391` · Fungrim entry ↗](https://fungrim.org/entry/4fb391)

---

$$\operatorname{J}_{-n}(z)=(-1)^{n}\operatorname{J}_{n}(z)$$

**Holds when** $n\in\mathbb{Z}\land z\in\mathbb{C}$.
Used by the Compute Engine for simplification.
[`54bce2` · Fungrim entry ↗](https://fungrim.org/entry/54bce2)

---

$$\operatorname{Y}_{-\frac{1}{2}}(z)=\sqrt{\frac{2z}{\pi}}\frac{\sin(z)}{z}$$

**Holds when** $z\in\mathbb{C}\setminus\lbrace0\rbrace$.
Used by the Compute Engine for simplification.
[`5679f2` · Fungrim entry ↗](https://fungrim.org/entry/5679f2)

---

$$(z\mapsto\operatorname{I}_{\nu}(z))^{\prime}(z)=\frac{1}{2}(\operatorname{I}_{\nu-1}(z)+\operatorname{I}_{\nu+1}(z))$$

**Holds when** $\nu\in\mathbb{Z}\land z\in\mathbb{C}$ &nbsp;_or_&nbsp; $\nu\in\mathbb{C}\land z\in\mathbb{C}\setminus\lbrace0\rbrace$.
Used by the Compute Engine for simplification.
[`58d91f` · Fungrim entry ↗](https://fungrim.org/entry/58d91f)

---

$$(z\mapsto\operatorname{J}_{\nu}(z))^{\prime}(z)=\frac{1}{2}(\operatorname{J}_{\nu-1}(z)-\operatorname{J}_{\nu+1}(z))$$

**Holds when** $\nu\in\mathbb{Z}\land z\in\mathbb{C}$ &nbsp;_or_&nbsp; $\nu\in\mathbb{C}\land z\in\mathbb{C}\setminus\lbrace0\rbrace$.
Used by the Compute Engine for simplification.
[`5aceb9` · Fungrim entry ↗](https://fungrim.org/entry/5aceb9)

---

$$\operatorname{I}_{-\frac{1}{2}}(z)=\sqrt{\frac{2z}{\pi}}\frac{\cosh(z)}{z}$$

**Holds when** $z\in\mathbb{C}\setminus\lbrace0\rbrace$.
Used by the Compute Engine for simplification.
[`5d9c43` · Fungrim entry ↗](https://fungrim.org/entry/5d9c43)

---

$$\operatorname{J}_{-\frac{1}{2}}(z)=\sqrt{\frac{2z}{\pi}}\frac{\cos(z)}{z}$$

**Holds when** $z\in\mathbb{C}\setminus\lbrace0\rbrace$.
Used by the Compute Engine for simplification.
[`621a9b` · Fungrim entry ↗](https://fungrim.org/entry/621a9b)

---

$$z^2(z\mapsto\operatorname{Y}_{\nu}(z))^{\doubleprime}(z)+z\times(z\mapsto\operatorname{Y}_{\nu}(z))^{\prime}(z)+(z^2-\nu^2)\operatorname{Y}_{\nu}(z)=0$$

**Holds when** $\nu\in\mathbb{C}\land z\in\mathbb{C}\setminus\lbrace0\rbrace$.
Used by the Compute Engine for simplification.
[`62f23c` · Fungrim entry ↗](https://fungrim.org/entry/62f23c)

---

$$\operatorname{I}_{\frac{3}{2}}(z)=\sqrt{\frac{2z}{\pi}}(\frac{\cosh(z)}{z}-\frac{\sinh(z)}{z^2})$$

**Holds when** $z\in\mathbb{C}\setminus\lbrace0\rbrace$.
Used by the Compute Engine for simplification.
[`65647f` · Fungrim entry ↗](https://fungrim.org/entry/65647f)

---

$$\operatorname{J}_{-\frac{1}{3}}(z)=\frac{3\operatorname{Ai}(-(((3z)/2)^{1/3})^2)+\sqrt{3}\operatorname{Bi}(-(((3z)/2)^{1/3})^2)}{2\sqrt[3]{\frac{3z}{2}}}$$

**Holds when** $z\in\mathbb{C}\setminus\lbrace0\rbrace$.
Used by the Compute Engine for simplification.
[`685892` · Fungrim entry ↗](https://fungrim.org/entry/685892)

---

$$\operatorname{HankelH1}(\nu, z)=\operatorname{J}_{\nu}(z)+\imaginaryI\operatorname{Y}_{\nu}(z)$$

**Holds when** $\nu\in\mathbb{C}\land z\in\mathbb{C}\setminus\lbrace0\rbrace$.
**Symbols:** **HankelH1** — Hankel function of the first kind.
Used by the Compute Engine for simplification.
[`6a6a09` · Fungrim entry ↗](https://fungrim.org/entry/6a6a09)

---

$$(z^2(r^2+7r+12)\frac{\operatorname{Apply}(\operatorname{Derivative}(z\mapsto\operatorname{K}_{\nu}(z), r+4), z)}{(r+4)!}+z\times(2r^2+11r+15)\frac{\operatorname{Apply}(\operatorname{Derivative}(z\mapsto\operatorname{K}_{\nu}(z), r+3), z)}{(r+3)!}+(r\times(r+4)-z^2-\nu^2+4)\frac{\operatorname{Apply}(\operatorname{Derivative}(z\mapsto\operatorname{K}_{\nu}(z), r+2), z)}{(r+2)!})-2z\frac{\operatorname{Apply}(\operatorname{Derivative}(z\mapsto\operatorname{K}_{\nu}(z), r+1), z)}{(r+1)!}-\frac{1}{r!}\operatorname{Apply}(\operatorname{Derivative}(z\mapsto\operatorname{K}_{\nu}(z), r), z)=0$$

**Holds when** $\nu\in\mathbb{C}\land z\in\mathbb{C}\setminus\lbrace0\rbrace\land r\in\mathbb{N}$.
Used by the Compute Engine for simplification.
[`7377c8` · Fungrim entry ↗](https://fungrim.org/entry/7377c8)

---

$$\operatorname{K}_{-\frac{1}{2}}(z)=\sqrt{\frac{\pi z}{2}}\frac{\exponentialE^{-z}}{z}$$

**Holds when** $z\in\mathbb{C}\setminus\lbrace0\rbrace$.
Used by the Compute Engine for simplification.
[`7ac286` · Fungrim entry ↗](https://fungrim.org/entry/7ac286)

---

$$\operatorname{I}_{\nu}(z)=\frac{1}{\pi}\int_{0}^{\pi}\!\exponentialE^{z\cos(t)}\cos(\nu t)\, \differentialD t-\frac{\sin(\pi\nu)}{\pi}\int_{0}^{\infty}\!\exponentialE^{-(z\cosh(t))-\nu t}\, \differentialD t$$

**Holds when** $\nu\in\mathbb{C}\land z\in\mathbb{C}\land\Re(z)\gt0$.
Used by the Compute Engine for simplification.
[`7ae3ed` · Fungrim entry ↗](https://fungrim.org/entry/7ae3ed)

---

$$\operatorname{K}_{\nu}(z)=\frac{\exponentialE^{-z}}{\sqrt{\frac{2z}{\pi}}}\operatorname{HypergeometricUStar}(\nu+\frac{1}{2}, 2\nu+1, 2z)$$

**Holds when** $\nu\in\mathbb{C}\land z\in\mathbb{C}\setminus\lbrace0\rbrace$.
**Symbols:** **HypergeometricUStar** — Scaled Tricomi confluent hypergeometric function.
Used by the Compute Engine for simplification.
[`7efe21` · Fungrim entry ↗](https://fungrim.org/entry/7efe21)

---

$$\operatorname{I}_{\nu}(z)=(\frac{z}{2})^{\nu}\operatorname{Hypergeometric0F1Regularized}(\nu+1, \frac{z^2}{4})$$

**Holds when** $\nu\in\mathbb{N}\land z\in\mathbb{C}$ &nbsp;_or_&nbsp; $\nu\in\mathbb{C}\land z\in\mathbb{C}\setminus\lbrace0\rbrace$.
**Symbols:** **Hypergeometric0F1Regularized** — Regularized confluent hypergeometric limit function.
Used by the Compute Engine for simplification.
[`81eec6` · Fungrim entry ↗](https://fungrim.org/entry/81eec6)

---

$$(z\mapsto\operatorname{K}_{0}(z))^{\prime}(z)=-\operatorname{K}_{1}(z)$$

**Holds when** $z\in\mathbb{C}\setminus\lbrace0\rbrace$.
Used by the Compute Engine for simplification.
[`81ffcd` · Fungrim entry ↗](https://fungrim.org/entry/81ffcd)

---

$$\operatorname{Y}_{\frac{3}{2}}(z)=-(\sqrt{\frac{2z}{\pi}}(\frac{\cos(z)}{z^2}+\frac{\sin(z)}{z}))$$

**Holds when** $z\in\mathbb{C}\setminus\lbrace0\rbrace$.
Used by the Compute Engine for simplification.
[`8472cc` · Fungrim entry ↗](https://fungrim.org/entry/8472cc)

---

$$\operatorname{I}_{\nu}(z)=\frac{z^{\nu}}{(\imaginaryI z)^{\nu}}\operatorname{J}_{\nu}(\imaginaryI z)$$

**Holds when** $\nu\in\mathbb{C}\land z\in\mathbb{C}\land(z\ne0\lor\nu=0)$.
Used by the Compute Engine for simplification.
[`86bc7d` · Fungrim entry ↗](https://fungrim.org/entry/86bc7d)

---

$$(z\mapsto\operatorname{Y}_{0}(z))^{\prime}(z)=-\operatorname{Y}_{1}(z)$$

**Holds when** $z\in\mathbb{C}\setminus\lbrace0\rbrace$.
Used by the Compute Engine for simplification.
[`8b6264` · Fungrim entry ↗](https://fungrim.org/entry/8b6264)

---

$$(z^2(z\mapsto\operatorname{I}_{\nu}(z))^{\doubleprime}(z)+z\times(z\mapsto\operatorname{I}_{\nu}(z))^{\prime}(z))-(z^2+\nu^2)\operatorname{I}_{\nu}(z)=0$$

**Holds when** $\nu\in\mathbb{Z}\land z\in\mathbb{C}$ &nbsp;_or_&nbsp; $\nu\in\mathbb{C}\land z\in\mathbb{C}\setminus\lbrace0\rbrace$.
Used by the Compute Engine for simplification.
[`95e561` · Fungrim entry ↗](https://fungrim.org/entry/95e561)

---

$$\operatorname{K}_{\nu}(z)=\frac{\pi}{2\sin(\pi\nu)}(\frac{\operatorname{Hypergeometric0F1Regularized}(1-\nu, z^2/4)}{(z/2)^{\nu}}-(\frac{z}{2})^{\nu}\operatorname{Hypergeometric0F1Regularized}(1+\nu, \frac{z^2}{4}))$$

**Holds when** $\nu\in\mathbb{C}\setminus\mathbb{Z}\land z\in\mathbb{C}\setminus\lbrace0\rbrace$.
**Symbols:** **Hypergeometric0F1Regularized** — Regularized confluent hypergeometric limit function.
Used by the Compute Engine for simplification.
[`98703d` · Fungrim entry ↗](https://fungrim.org/entry/98703d)

---

$$\operatorname{J}_{\nu}(z)=(\frac{z}{2})^{\nu}\frac{\exponentialE^{-(\imaginaryI z)}}{\Gamma(\nu+1)}\operatorname{Hypergeometric1F1}(\nu+\frac{1}{2}, 2\nu+1, 2\imaginaryI z)$$

**Holds when** $\nu\in\mathbb{N}\land z\in\mathbb{C}$ &nbsp;_or_&nbsp; $\nu\in\mathbb{C}\land\nu\notin-\infty..(-1)\land z\in\mathbb{C}\setminus\lbrace0\rbrace$.
Used by the Compute Engine for simplification.
[`9ad254` · Fungrim entry ↗](https://fungrim.org/entry/9ad254)

---

$$z^2(r^2+7r+12)\frac{\operatorname{Apply}(\operatorname{Derivative}(z\mapsto\operatorname{J}_{\nu}(z), r+4), z)}{(r+4)!}+z\times(2r^2+11r+15)\frac{\operatorname{Apply}(\operatorname{Derivative}(z\mapsto\operatorname{J}_{\nu}(z), r+3), z)}{(r+3)!}+((r\times(r+4)+z^2)-\nu^2+4)\frac{\operatorname{Apply}(\operatorname{Derivative}(z\mapsto\operatorname{J}_{\nu}(z), r+2), z)}{(r+2)!}+2z\frac{\operatorname{Apply}(\operatorname{Derivative}(z\mapsto\operatorname{J}_{\nu}(z), r+1), z)}{(r+1)!}+\frac{1}{r!}\operatorname{Apply}(\operatorname{Derivative}(z\mapsto\operatorname{J}_{\nu}(z), r), z)=0$$

**Holds when** $\nu\in\mathbb{Z}\land z\in\mathbb{C}\land r\in\mathbb{N}$ &nbsp;_or_&nbsp; $\nu\in\mathbb{C}\land z\in\mathbb{C}\setminus\lbrace0\rbrace\land r\in\mathbb{N}$.
Used by the Compute Engine for simplification.
[`9b2f38` · Fungrim entry ↗](https://fungrim.org/entry/9b2f38)

---

$$\operatorname{K}_{\nu}(z)=-(\frac{z}{2\nu}(\operatorname{K}_{\nu-1}(z)-\operatorname{K}_{\nu+1}(z)))$$

**Holds when** $\nu\in\mathbb{Z}\setminus\lbrace0\rbrace\land z\in\mathbb{C}$ &nbsp;_or_&nbsp; $\nu\in\mathbb{C}\setminus\lbrace0\rbrace\land z\in\mathbb{C}\setminus\lbrace0\rbrace$.
Used by the Compute Engine for simplification.
[`9d98f8` · Fungrim entry ↗](https://fungrim.org/entry/9d98f8)

---

$$(z\mapsto\operatorname{K}_{\nu}(z))^{\prime}(z)=-\frac{1}{2}(\operatorname{K}_{\nu-1}(z)+\operatorname{K}_{\nu+1}(z))$$

**Holds when** $\nu\in\mathbb{C}\land z\in\mathbb{C}\setminus\lbrace0\rbrace$.
Used by the Compute Engine for simplification.
[`a0ff0b` · Fungrim entry ↗](https://fungrim.org/entry/a0ff0b)

---

$$\operatorname{J}_{\frac{3}{2}}(z)=\sqrt{\frac{2z}{\pi}}(\frac{\sin(z)}{z^2}-\frac{\cos(z)}{z})$$

**Holds when** $z\in\mathbb{C}\setminus\lbrace0\rbrace$.
Used by the Compute Engine for simplification.
[`a2a294` · Fungrim entry ↗](https://fungrim.org/entry/a2a294)

---

$$\operatorname{I}_{\frac{1}{2}}(z)=\sqrt{\frac{2z}{\pi}}\frac{\sinh(z)}{z}$$

**Holds when** $z\in\mathbb{C}\setminus\lbrace0\rbrace$.
Used by the Compute Engine for simplification.
[`a59981` · Fungrim entry ↗](https://fungrim.org/entry/a59981)

---

$$z^2(z\mapsto\operatorname{J}_{\nu}(z))^{\doubleprime}(z)+z\times(z\mapsto\operatorname{J}_{\nu}(z))^{\prime}(z)+(z^2-\nu^2)\operatorname{J}_{\nu}(z)=0$$

**Holds when** $\nu\in\mathbb{Z}\land z\in\mathbb{C}$ &nbsp;_or_&nbsp; $\nu\in\mathbb{C}\land z\in\mathbb{C}\setminus\lbrace0\rbrace$.
Used by the Compute Engine for simplification.
[`ad9caa` · Fungrim entry ↗](https://fungrim.org/entry/ad9caa)

---

$$\operatorname{I}_{-n}(z)=\operatorname{I}_{n}(z)$$

**Holds when** $n\in\mathbb{Z}\land z\in\mathbb{C}$.
Used by the Compute Engine for simplification.
[`afbd22` · Fungrim entry ↗](https://fungrim.org/entry/afbd22)

---

$$\operatorname{Y}_{\nu}(z)=\frac{\cos(\pi\nu)(z/2)^{\nu}\operatorname{Hypergeometric0F1Regularized}(\nu+1, -z^2/4)-\frac{\operatorname{Hypergeometric0F1Regularized}(1-\nu, -z^2/4)}{(z/2)^{\nu}}}{\sin(\pi\nu)}$$

**Holds when** $\nu\in\mathbb{C}\setminus\mathbb{Z}\land z\in\mathbb{C}\setminus\lbrace0\rbrace$.
**Symbols:** **Hypergeometric0F1Regularized** — Regularized confluent hypergeometric limit function.
Used by the Compute Engine for simplification.
[`b049dc` · Fungrim entry ↗](https://fungrim.org/entry/b049dc)

---

$$\operatorname{Y}_{\nu}(z)=\frac{z}{2\nu}(\operatorname{Y}_{\nu-1}(z)+\operatorname{Y}_{\nu+1}(z))$$

**Holds when** $\nu\in\mathbb{Z}\setminus\lbrace0\rbrace\land z\in\mathbb{C}$ &nbsp;_or_&nbsp; $\nu\in\mathbb{C}\setminus\lbrace0\rbrace\land z\in\mathbb{C}\setminus\lbrace0\rbrace$.
Used by the Compute Engine for simplification.
[`b6d600` · Fungrim entry ↗](https://fungrim.org/entry/b6d600)

---

$$(z\mapsto\operatorname{I}_{0}(z))^{\prime}(z)=\operatorname{I}_{1}(z)$$

**Holds when** $z\in\mathbb{C}$.
Used by the Compute Engine for simplification.
[`c0247f` · Fungrim entry ↗](https://fungrim.org/entry/c0247f)

---

$$\operatorname{K}_{\frac{2}{3}}(z)=-(\frac{\sqrt{3}\pi}{(((3z)/2)^{1/3})^2}(w\mapsto\operatorname{Ai}(w))^{\prime}((((3z)/2)^{1/3})^2))$$

**Holds when** $z\in\mathbb{C}\setminus\lbrace0\rbrace$.
Used by the Compute Engine for simplification.
[`c362e8` · Fungrim entry ↗](https://fungrim.org/entry/c362e8)

---

$$\operatorname{J}_{\nu}(z)=\frac{1}{\pi}\int_{0}^{\pi}\!\cos(\nu t-z\sin(t))\, \differentialD t-\frac{\sin(\pi\nu)}{\pi}\int_{0}^{\infty}\!\exponentialE^{-(z\sinh(t))-\nu t}\, \differentialD t$$

**Holds when** $\nu\in\mathbb{C}\land z\in\mathbb{C}\land\Re(z)\gt0$.
Used by the Compute Engine for simplification.
[`cac83e` · Fungrim entry ↗](https://fungrim.org/entry/cac83e)

---

$$\operatorname{K}_{\frac{1}{2}}(z)=\sqrt{\frac{\pi z}{2}}\frac{\exponentialE^{-z}}{z}$$

**Holds when** $z\in\mathbb{C}\setminus\lbrace0\rbrace$.
Used by the Compute Engine for simplification.
[`d1f5c5` · Fungrim entry ↗](https://fungrim.org/entry/d1f5c5)

---

$$\operatorname{J}_{\frac{1}{3}}(z)=\frac{3\operatorname{Ai}(-(((3z)/2)^{1/3})^2)-\sqrt{3}\operatorname{Bi}(-(((3z)/2)^{1/3})^2)}{2\sqrt[3]{\frac{3z}{2}}}$$

**Holds when** $z\in\mathbb{C}\setminus\lbrace0\rbrace$.
Used by the Compute Engine for simplification.
[`d39c46` · Fungrim entry ↗](https://fungrim.org/entry/d39c46)

---

$$\operatorname{J}_{\nu}(z)=\frac{z}{2\nu}(\operatorname{J}_{\nu-1}(z)+\operatorname{J}_{\nu+1}(z))$$

**Holds when** $\nu\in\mathbb{Z}\setminus\lbrace0\rbrace\land z\in\mathbb{C}$ &nbsp;_or_&nbsp; $\nu\in\mathbb{C}\setminus\lbrace0\rbrace\land z\in\mathbb{C}\setminus\lbrace0\rbrace$.
Used by the Compute Engine for simplification.
[`d56914` · Fungrim entry ↗](https://fungrim.org/entry/d56914)

---

$$\operatorname{Y}_{n}(z)=-\frac{2}{\pi}(\imaginaryI^{n}\operatorname{K}_{n}(\imaginaryI z)+(\ln(\imaginaryI z)-\ln(z))\operatorname{J}_{n}(z))$$

**Holds when** $n\in\mathbb{Z}\land z\in\mathbb{C}\setminus\lbrace0\rbrace$.
Used by the Compute Engine for simplification.
[`d5b7e8` · Fungrim entry ↗](https://fungrim.org/entry/d5b7e8)

---

$$(z^2(r^2+7r+12)\frac{\operatorname{Apply}(\operatorname{Derivative}(z\mapsto\operatorname{I}_{\nu}(z), r+4), z)}{(r+4)!}+z\times(2r^2+11r+15)\frac{\operatorname{Apply}(\operatorname{Derivative}(z\mapsto\operatorname{I}_{\nu}(z), r+3), z)}{(r+3)!}+(r\times(r+4)-z^2-\nu^2+4)\frac{\operatorname{Apply}(\operatorname{Derivative}(z\mapsto\operatorname{I}_{\nu}(z), r+2), z)}{(r+2)!})-2z\frac{\operatorname{Apply}(\operatorname{Derivative}(z\mapsto\operatorname{I}_{\nu}(z), r+1), z)}{(r+1)!}-\frac{1}{r!}\operatorname{Apply}(\operatorname{Derivative}(z\mapsto\operatorname{I}_{\nu}(z), r), z)=0$$

**Holds when** $\nu\in\mathbb{Z}\land z\in\mathbb{C}\land r\in\mathbb{N}$ &nbsp;_or_&nbsp; $\nu\in\mathbb{C}\land z\in\mathbb{C}\setminus\lbrace0\rbrace\land r\in\mathbb{N}$.
Used by the Compute Engine for simplification.
[`e233b0` · Fungrim entry ↗](https://fungrim.org/entry/e233b0)

---

$$\operatorname{J}_{\frac{2}{3}}(z)=\frac{3(w\mapsto\operatorname{Ai}(w))^{\prime}(-(((3z)/2)^{1/3})^2)+\sqrt{3}(w\mapsto\operatorname{Bi}(w))^{\prime}(-(((3z)/2)^{1/3})^2)}{2(((3z)/2)^{1/3})^2}$$

**Holds when** $z\in\mathbb{C}\setminus\lbrace0\rbrace$.
Used by the Compute Engine for simplification.
[`e72e96` · Fungrim entry ↗](https://fungrim.org/entry/e72e96)

---

$$z^2(r^2+7r+12)\frac{\operatorname{Apply}(\operatorname{Derivative}(z\mapsto\operatorname{Y}_{\nu}(z), r+4), z)}{(r+4)!}+z\times(2r^2+11r+15)\frac{\operatorname{Apply}(\operatorname{Derivative}(z\mapsto\operatorname{Y}_{\nu}(z), r+3), z)}{(r+3)!}+((r\times(r+4)+z^2)-\nu^2+4)\frac{\operatorname{Apply}(\operatorname{Derivative}(z\mapsto\operatorname{Y}_{\nu}(z), r+2), z)}{(r+2)!}+2z\frac{\operatorname{Apply}(\operatorname{Derivative}(z\mapsto\operatorname{Y}_{\nu}(z), r+1), z)}{(r+1)!}+\frac{1}{r!}\operatorname{Apply}(\operatorname{Derivative}(z\mapsto\operatorname{Y}_{\nu}(z), r), z)=0$$

**Holds when** $\nu\in\mathbb{C}\land z\in\mathbb{C}\setminus\lbrace0\rbrace\land r\in\mathbb{N}$.
Used by the Compute Engine for simplification.
[`e85dee` · Fungrim entry ↗](https://fungrim.org/entry/e85dee)

---

$$\operatorname{J}_{\nu}(z)=(\frac{z}{2})^{\nu}\operatorname{Hypergeometric0F1Regularized}(\nu+1, -\frac{z^2}{4})$$

**Holds when** $\nu\in\mathbb{N}\land z\in\mathbb{C}$ &nbsp;_or_&nbsp; $\nu\in\mathbb{C}\land z\in\mathbb{C}\setminus\lbrace0\rbrace$.
**Symbols:** **Hypergeometric0F1Regularized** — Regularized confluent hypergeometric limit function.
Used by the Compute Engine for simplification.
[`ecd36f` · Fungrim entry ↗](https://fungrim.org/entry/ecd36f)

---

$$(z\mapsto\operatorname{J}_{0}(z))^{\prime}(z)=-\operatorname{J}_{1}(z)$$

**Holds when** $z\in\mathbb{C}$.
Used by the Compute Engine for simplification.
[`f1afc0` · Fungrim entry ↗](https://fungrim.org/entry/f1afc0)

---

$$((r^2+4r)-n^2+4)\operatorname{Apply}(\operatorname{Derivative}(z\mapsto\operatorname{I}_{n}(z), r+2), 0)-(r+1)(r+2)\operatorname{Apply}(\operatorname{Derivative}(z\mapsto\operatorname{I}_{n}(z), r), 0)=0$$

**Holds when** $n\in\mathbb{Z}\land r\in\mathbb{N}$.
Used by the Compute Engine for simplification.
[`f303c9` · Fungrim entry ↗](https://fungrim.org/entry/f303c9)

---

$$(z^2(z\mapsto\operatorname{K}_{\nu}(z))^{\doubleprime}(z)+z\times(z\mapsto\operatorname{K}_{\nu}(z))^{\prime}(z))-(z^2+\nu^2)\operatorname{K}_{\nu}(z)=0$$

**Holds when** $\nu\in\mathbb{C}\land z\in\mathbb{C}\setminus\lbrace0\rbrace$.
Used by the Compute Engine for simplification.
[`fd9add` · Fungrim entry ↗](https://fungrim.org/entry/fd9add)

---

$$\operatorname{K}_{-\frac{1}{3}}(z)=\frac{\sqrt{3}\pi}{\sqrt[3]{\frac{3z}{2}}}\operatorname{Ai}((((3z)/2)^{1/3})^2)$$

**Holds when** $z\in\mathbb{C}\setminus\lbrace0\rbrace$.
Used by the Compute Engine for simplification.
[`fda595` · Fungrim entry ↗](https://fungrim.org/entry/fda595)

---

## Confluent hypergeometric functions

$$\operatorname{Hypergeometric0F1Regularized}(a, z)=\sqrt{z}^{1-a}\operatorname{I}_{a-1}(2\sqrt{z})$$

**Holds when** $a\in\mathbb{C}\land z\in\mathbb{C}\land z\ne0$.
**Symbols:** **Hypergeometric0F1Regularized** — Regularized confluent hypergeometric limit function.
Used by the Compute Engine for simplification.
[`00dfd1` · Fungrim entry ↗](https://fungrim.org/entry/00dfd1)

---

$$(z\times(z\mapsto C\operatorname{Hypergeometric1F1Regularized}(a, b, z)+D_{\mathrm{var}}\operatorname{HypergeometricU}(a, b, z))^{\doubleprime}(z)+(b-z)(z\mapsto C\operatorname{Hypergeometric1F1Regularized}(a, b, z)+D_{\mathrm{var}}\operatorname{HypergeometricU}(a, b, z))^{\prime}(z))-a\times(C\operatorname{Hypergeometric1F1Regularized}(a, b, z)+D_{\mathrm{var}}\operatorname{HypergeometricU}(a, b, z))=0$$

**Holds when** $a\in\mathbb{C}\land b\in\mathbb{C}\land z\in\mathbb{C}\land C\in\mathbb{C}\land D_{\mathrm{var}}\in\mathbb{C}\land(D_{\mathrm{var}}=0\lor z\ne0\lor-a\in\mathbb{N})$.
**Symbols:** **Hypergeometric1F1Regularized** — Regularized Kummer confluent hypergeometric function; **HypergeometricU** — Tricomi confluent hypergeometric function.
Used by the Compute Engine for simplification.
[`06f229` · Fungrim entry ↗](https://fungrim.org/entry/06f229)

---

$$\operatorname{Hypergeometric0F1}(a, z)=\exponentialE^{-(2\sqrt{z})}\operatorname{Hypergeometric1F1}(a-\frac{1}{2}, 2a-1, 4\sqrt{z})$$

**Holds when** $a\in\mathbb{C}\land z\in\mathbb{C}\land2a\notin-\infty..1$.
**Symbols:** **Hypergeometric0F1** — Confluent hypergeometric limit function.
Used by the Compute Engine for simplification.
[`2df3e3` · Fungrim entry ↗](https://fungrim.org/entry/2df3e3)

---

$$\operatorname{Hypergeometric0F1Regularized}(a, z)=\sqrt{-z}^{1-a}\operatorname{J}_{a-1}(2\sqrt{-z})$$

**Holds when** $a\in\mathbb{C}\land z\in\mathbb{C}\land z\ne0$.
**Symbols:** **Hypergeometric0F1Regularized** — Regularized confluent hypergeometric limit function.
Used by the Compute Engine for simplification.
[`325a0e` · Fungrim entry ↗](https://fungrim.org/entry/325a0e)

---

$$\operatorname{HypergeometricUStar}(a, b, z)=\operatorname{Hypergeometric2F0}(a, a-b+1, -\frac{1}{z})$$

**Holds when** $a\in\mathbb{C}\land b\in\mathbb{C}\land z\in\mathbb{C}\land z\ne0$.
**Symbols:** **Hypergeometric2F0** — Tricomi confluent hypergeometric function, alternative notation; **HypergeometricUStar** — Scaled Tricomi confluent hypergeometric function.
Used by the Compute Engine for simplification.
[`4cf1e9` · Fungrim entry ↗](https://fungrim.org/entry/4cf1e9)

---

$$\operatorname{HypergeometricU}(a, b, z)=\frac{\Gamma(1-b)}{\Gamma(a-b+1)}\operatorname{Hypergeometric1F1}(a, b, z)+\frac{\Gamma(b-1)}{\Gamma(a)}z^{1-b}\operatorname{Hypergeometric1F1}(a-b+1, 2-b, z)$$

**Holds when** $a\in\mathbb{C}\land b\in\mathbb{C}\land z\in\mathbb{C}\land z\ne0\land b\notin\mathbb{Z}$.
**Symbols:** **HypergeometricU** — Tricomi confluent hypergeometric function.
Used by the Compute Engine for simplification.
[`6cf802` · Fungrim entry ↗](https://fungrim.org/entry/6cf802)

---

$$\operatorname{HypergeometricU}(a, b, z)=z^{1-b}\operatorname{HypergeometricU}((1+a)-b, 2-b, z)$$

**Holds when** $a\in\mathbb{C}\land b\in\mathbb{C}\land z\in\mathbb{C}\land z\ne0$.
**Symbols:** **HypergeometricU** — Tricomi confluent hypergeometric function.
Used by the Compute Engine for simplification.
[`9d3147` · Fungrim entry ↗](https://fungrim.org/entry/9d3147)

---

$$\operatorname{Hypergeometric1F1Regularized}(a, b, z)=\exponentialE^{z}\operatorname{Hypergeometric1F1Regularized}(b-a, b, -z)$$

**Holds when** $a\in\mathbb{C}\land b\in\mathbb{C}\land z\in\mathbb{C}$.
**Symbols:** **Hypergeometric1F1Regularized** — Regularized Kummer confluent hypergeometric function.
Used by the Compute Engine for simplification.
[`a047eb` · Fungrim entry ↗](https://fungrim.org/entry/a047eb)

---

$$(z\times(z\mapsto C\operatorname{Hypergeometric0F1Regularized}(a, z)+D_{\mathrm{var}}z^{1-a}\operatorname{Hypergeometric0F1Regularized}(2-a, z))^{\doubleprime}(z)+a\times(z\mapsto C\operatorname{Hypergeometric0F1Regularized}(a, z)+D_{\mathrm{var}}z^{1-a}\operatorname{Hypergeometric0F1Regularized}(2-a, z))^{\prime}(z))-(C\operatorname{Hypergeometric0F1Regularized}(a, z)+D_{\mathrm{var}}z^{1-a}\operatorname{Hypergeometric0F1Regularized}(2-a, z))=0$$

**Holds when** $a\in\mathbb{C}\land z\in\mathbb{C}\land C\in\mathbb{C}\land D_{\mathrm{var}}\in\mathbb{C}\land(z\ne0\lor1-a\in\mathbb{N})$.
**Symbols:** **Hypergeometric0F1Regularized** — Regularized confluent hypergeometric limit function.
Used by the Compute Engine for simplification.
[`bb5d67` · Fungrim entry ↗](https://fungrim.org/entry/bb5d67)

---

$$\operatorname{Hypergeometric1F1}(a, b, z)=\exponentialE^{z}\operatorname{Hypergeometric1F1}(b-a, b, -z)$$

**Holds when** $a\in\mathbb{C}\land b\in\mathbb{C}\setminus\mathbb{Z}_{\le0}\land z\in\mathbb{C}$.
Used by the Compute Engine for simplification.
[`be533c` · Fungrim entry ↗](https://fungrim.org/entry/be533c)

---

$$\operatorname{HypergeometricUStar}(a, b, z)=z^{a}\operatorname{HypergeometricU}(a, b, z)$$

**Holds when** $a\in\mathbb{C}\land b\in\mathbb{C}\land z\in\mathbb{C}\land z\ne0$.
**Symbols:** **HypergeometricU** — Tricomi confluent hypergeometric function; **HypergeometricUStar** — Scaled Tricomi confluent hypergeometric function.
Used by the Compute Engine for simplification.
[`c8fcc7` · Fungrim entry ↗](https://fungrim.org/entry/c8fcc7)

---

$$\operatorname{HypergeometricUStar}(a, b, z)=\sum_{k=0}^{n-1}\frac{\operatorname{RisingFactorial}(a, k)\operatorname{RisingFactorial}(a-b+1, k)}{k!(-z)^{k}}+\operatorname{HypergeometricUStarRemainder}(n, a, b, z)$$

**Holds when** $a\in\mathbb{C}\land b\in\mathbb{C}\land z\in\mathbb{C}\land z\ne0\land n\in\mathbb{N}$.
**Symbols:** **HypergeometricUStar** — Scaled Tricomi confluent hypergeometric function; **HypergeometricUStarRemainder** — Error term in asymptotic expansion of Tricomi confluent hypergeometric function; **RisingFactorial** — Rising factorial.
Used by the Compute Engine for simplification.
[`d1b3b5` · Fungrim entry ↗](https://fungrim.org/entry/d1b3b5)

---

$$\operatorname{Hypergeometric1F1Regularized}(a, b, z)=\frac{(-z)^{-a}}{\Gamma(b-a)}\operatorname{HypergeometricUStar}(a, b, z)+(\frac{1}{\Gamma(a)}z^{a-b}\exponentialE^{z})\operatorname{HypergeometricUStar}(b-a, b, -z)$$

**Holds when** $a\in\mathbb{C}\land b\in\mathbb{C}\land z\in\mathbb{C}\land z\ne0$.
**Symbols:** **Hypergeometric1F1Regularized** — Regularized Kummer confluent hypergeometric function; **HypergeometricUStar** — Scaled Tricomi confluent hypergeometric function.
Used by the Compute Engine for simplification.
[`f7f84e` · Fungrim entry ↗](https://fungrim.org/entry/f7f84e)

---

## Coulomb wave functions

$$(z\mapsto c_1\operatorname{CoulombF}(\ell, \eta, z)+c_2\operatorname{CoulombG}(\ell, \eta, z))^{\doubleprime}(z)=((\frac{2\eta}{z}+\frac{\ell\times(\ell+1)}{z^2})-1)(c_1\operatorname{CoulombF}(\ell, \eta, z)+c_2\operatorname{CoulombG}(\ell, \eta, z))$$

**Holds when** $c_1\in\mathbb{C}\land c_2\in\mathbb{C}\land\ell\in\mathbb{C}\land\eta\in\mathbb{C}\land(1+\ell+\imaginaryI\eta\notin\mathbb{Z}_{\le0}\land(1+\ell)-\imaginaryI\eta\notin\mathbb{Z}_{\le0})\land z\in\mathbb{C}\setminus\lparen-\infty, 0\rbrack$.
**Symbols:** **CoulombF** — Regular Coulomb wave function; **CoulombG** — Irregular Coulomb wave function.
Used by the Compute Engine for expansion.
[`07a654` · Fungrim entry ↗](https://fungrim.org/entry/07a654)

---

$$\operatorname{CoulombH}(-1, \ell, \eta, z)=\frac{\exponentialE^{\imaginaryI(z-(\ell\pi)/2+\operatorname{CoulombSigma}(\ell, \eta))}}{(2z)^{\imaginaryI\eta}}\operatorname{HypergeometricUStar}(1+\ell+\imaginaryI\eta, 2\ell+2, -(2\imaginaryI z))-2\imaginaryI\operatorname{CoulombF}(\ell, \eta, z)$$

**Holds when** $\ell\in\mathbb{C}\land\eta\in\mathbb{C}\land(1+\ell+\imaginaryI\eta\notin\mathbb{Z}_{\le0}\land(1+\ell)-\imaginaryI\eta\notin\mathbb{Z}_{\le0})\land z\in\mathbb{C}\setminus\lbrace0\rbrace\land(\Im(z)\ge0\lor\Re(z)\gt0)$.
**Symbols:** **CoulombF** — Regular Coulomb wave function; **CoulombH** — Outgoing and ingoing Coulomb wave function; **CoulombSigma** — Coulomb wave function phase shift; **HypergeometricUStar** — Scaled Tricomi confluent hypergeometric function.
Used by the Compute Engine for simplification.
[`0cc301` · Fungrim entry ↗](https://fungrim.org/entry/0cc301)

---

$$\operatorname{CoulombF}(\ell, \eta, z)=\frac{\operatorname{CoulombH}(1, \ell, \eta, z)-\operatorname{CoulombH}(-1, \ell, \eta, z)}{2\imaginaryI}$$

**Holds when** $\ell\in\mathbb{C}\land\eta\in\mathbb{C}\land(1+\ell+\imaginaryI\eta\notin\mathbb{Z}_{\le0}\land(1+\ell)-\imaginaryI\eta\notin\mathbb{Z}_{\le0})\land z\in\mathbb{C}\setminus\lbrace0\rbrace$.
**Symbols:** **CoulombF** — Regular Coulomb wave function; **CoulombH** — Outgoing and ingoing Coulomb wave function.
Used by the Compute Engine for simplification.
[`192a3e` · Fungrim entry ↗](https://fungrim.org/entry/192a3e)

---

$$\operatorname{CoulombF}(\ell, \eta, z)=2^{\ell}z^{\ell+1}\exponentialE^{\frac{1}{2}((\operatorname{GammaLn}(1+\ell+\imaginaryI\eta)+\operatorname{GammaLn}((1+\ell)-\imaginaryI\eta))-\pi\eta)}(\frac{\exponentialE^{\imaginaryI z}\operatorname{HypergeometricUStar}(1+\ell+\imaginaryI\eta, 2\ell+2, -(2\imaginaryI z))}{(2\imaginaryI z)^{1+\ell+\imaginaryI\eta}\Gamma((1+\ell)-\imaginaryI\eta)}+\frac{\exponentialE^{-\imaginaryI z}\operatorname{HypergeometricUStar}((1+\ell)-\imaginaryI\eta, 2\ell+2, 2\imaginaryI z)}{(-(2\imaginaryI z))^{(1+\ell)-\imaginaryI\eta}\Gamma(1+\ell+\imaginaryI\eta)})$$

**Holds when** $\ell\in\mathbb{C}\land\eta\in\mathbb{C}\land(1+\ell+\imaginaryI\eta\notin\mathbb{Z}_{\le0}\land(1+\ell)-\imaginaryI\eta\notin\mathbb{Z}_{\le0})\land z\in\mathbb{C}\setminus\lbrace0\rbrace$.
**Symbols:** **CoulombF** — Regular Coulomb wave function; **HypergeometricUStar** — Scaled Tricomi confluent hypergeometric function.
Used by the Compute Engine for simplification.
[`1976e1` · Fungrim entry ↗](https://fungrim.org/entry/1976e1)

---

$$(z\mapsto\operatorname{CoulombG}(\ell, \eta, z))^{\prime}(z)=(\frac{\ell+1}{z}+\frac{\eta}{\ell+1})\operatorname{CoulombG}(\ell, \eta, z)-\frac{\sqrt{1+\ell+\imaginaryI\eta}\sqrt{(1+\ell)-\imaginaryI\eta}}{\ell+1}\operatorname{CoulombG}(\ell+1, \eta, z)$$

**Holds when** $\ell\in\mathbb{C}\land\ell\ne-1\land\eta\in\mathbb{C}\land(1+\ell+\imaginaryI\eta\notin\mathbb{Z}_{\le0}\land(1+\ell)-\imaginaryI\eta\notin\mathbb{Z}_{\le0})\land z\in\mathbb{C}\setminus\lparen-\infty, 0\rbrack$.
**Symbols:** **CoulombG** — Irregular Coulomb wave function.
Used by the Compute Engine for simplification.
[`2fec14` · Fungrim entry ↗](https://fungrim.org/entry/2fec14)

---

$$\operatorname{CoulombC}(\ell, \eta)=\frac{2^{\ell}}{\Gamma(2\ell+2)}\exponentialE^{\frac{1}{2}((\operatorname{GammaLn}(1+\ell+\imaginaryI\eta)+\operatorname{GammaLn}((1+\ell)-\imaginaryI\eta))-\pi\eta)}$$

**Holds when** $\ell\in\mathbb{C}\land\eta\in\mathbb{C}\land(1+\ell+\imaginaryI\eta\notin\mathbb{Z}_{\le0}\land(1+\ell)-\imaginaryI\eta\notin\mathbb{Z}_{\le0})$.
**Symbols:** **CoulombC** — Coulomb wave function Gamow factor.
Used by the Compute Engine for simplification.
[`4a4739` · Fungrim entry ↗](https://fungrim.org/entry/4a4739)

---

$$\operatorname{CoulombG}(\ell, \eta, z)=(2z)^{\imaginaryI\eta}\exponentialE^{-(\imaginaryI(z-(\ell\pi)/2+\operatorname{CoulombSigma}(\ell, \eta)))}\operatorname{HypergeometricUStar}((1+\ell)-\imaginaryI\eta, 2\ell+2, 2\imaginaryI z)+\imaginaryI\operatorname{CoulombF}(\ell, \eta, z)$$

**Holds when** $\ell\in\mathbb{C}\land\eta\in\mathbb{C}\land(1+\ell+\imaginaryI\eta\notin\mathbb{Z}_{\le0}\land(1+\ell)-\imaginaryI\eta\notin\mathbb{Z}_{\le0})\land z\in\mathbb{C}\setminus\lbrace0\rbrace\land(\Im(z)\lt0\lor\Re(z)\ge0)$.
**Symbols:** **CoulombF** — Regular Coulomb wave function; **CoulombG** — Irregular Coulomb wave function; **CoulombSigma** — Coulomb wave function phase shift; **HypergeometricUStar** — Scaled Tricomi confluent hypergeometric function.
Used by the Compute Engine for simplification.
[`69e5fb` · Fungrim entry ↗](https://fungrim.org/entry/69e5fb)

---

$$\operatorname{CoulombG}(\ell, \eta, z)(z\mapsto\operatorname{CoulombF}(\ell, \eta, z))^{\prime}(z)-(z\mapsto\operatorname{CoulombG}(\ell, \eta, z))^{\prime}(z)\operatorname{CoulombF}(\ell, \eta, z)=1$$

**Holds when** $(1+\ell+\imaginaryI\eta\notin\mathbb{Z}_{\le0}\land(1+\ell)-\imaginaryI\eta\notin\mathbb{Z}_{\le0})\land z\in\mathbb{C}\setminus\lparen-\infty, 0\rbrack$.
**Symbols:** **CoulombF** — Regular Coulomb wave function; **CoulombG** — Irregular Coulomb wave function.
Used by the Compute Engine for simplification.
[`74274a` · Fungrim entry ↗](https://fungrim.org/entry/74274a)

---

$$\operatorname{CoulombH}(-1, \ell, \eta, z)=(2z)^{\imaginaryI\eta}\exponentialE^{-(\imaginaryI(z-(\ell\pi)/2+\operatorname{CoulombSigma}(\ell, \eta)))}\operatorname{HypergeometricUStar}((1+\ell)-\imaginaryI\eta, 2\ell+2, 2\imaginaryI z)$$

**Holds when** $\ell\in\mathbb{C}\land\eta\in\mathbb{C}\land(1+\ell+\imaginaryI\eta\notin\mathbb{Z}_{\le0}\land(1+\ell)-\imaginaryI\eta\notin\mathbb{Z}_{\le0})\land z\in\mathbb{C}\setminus\lbrace0\rbrace\land(\Im(z)\lt0\lor\Re(z)\ge0)$.
**Symbols:** **CoulombH** — Outgoing and ingoing Coulomb wave function; **CoulombSigma** — Coulomb wave function phase shift; **HypergeometricUStar** — Scaled Tricomi confluent hypergeometric function.
Used by the Compute Engine for simplification.
[`781eae` · Fungrim entry ↗](https://fungrim.org/entry/781eae)

---

$$\operatorname{CoulombG}(\ell, \eta, z)=\frac{\exponentialE^{\imaginaryI(z-(\ell\pi)/2+\operatorname{CoulombSigma}(\ell, \eta))}}{(2z)^{\imaginaryI\eta}}\operatorname{HypergeometricUStar}(1+\ell+\imaginaryI\eta, 2\ell+2, -(2\imaginaryI z))-\imaginaryI\operatorname{CoulombF}(\ell, \eta, z)$$

**Holds when** $\ell\in\mathbb{C}\land\eta\in\mathbb{C}\land(1+\ell+\imaginaryI\eta\notin\mathbb{Z}_{\le0}\land(1+\ell)-\imaginaryI\eta\notin\mathbb{Z}_{\le0})\land z\in\mathbb{C}\setminus\lbrace0\rbrace\land(\Im(z)\ge0\lor\Re(z)\gt0)$.
**Symbols:** **CoulombF** — Regular Coulomb wave function; **CoulombG** — Irregular Coulomb wave function; **CoulombSigma** — Coulomb wave function phase shift; **HypergeometricUStar** — Scaled Tricomi confluent hypergeometric function.
Used by the Compute Engine for simplification.
[`8027e8` · Fungrim entry ↗](https://fungrim.org/entry/8027e8)

---

$$\operatorname{CoulombG}(\ell, \eta, z)=\frac{1}{2}(\operatorname{CoulombH}(1, \ell, \eta, z)+\operatorname{CoulombH}(-1, \ell, \eta, z))$$

**Holds when** $\ell\in\mathbb{C}\land\eta\in\mathbb{C}\land(1+\ell+\imaginaryI\eta\notin\mathbb{Z}_{\le0}\land(1+\ell)-\imaginaryI\eta\notin\mathbb{Z}_{\le0})\land z\in\mathbb{C}\setminus\lbrace0\rbrace$.
**Symbols:** **CoulombG** — Irregular Coulomb wave function; **CoulombH** — Outgoing and ingoing Coulomb wave function.
Used by the Compute Engine for simplification.
[`8547ab` · Fungrim entry ↗](https://fungrim.org/entry/8547ab)

---

$$(z\mapsto\operatorname{CoulombF}(\ell, \eta, z))^{\prime}(z)=(\frac{\ell+1}{z}+\frac{\eta}{\ell+1})\operatorname{CoulombF}(\ell, \eta, z)-\frac{\sqrt{1+\ell+\imaginaryI\eta}\sqrt{(1+\ell)-\imaginaryI\eta}}{\ell+1}\operatorname{CoulombF}(\ell+1, \eta, z)$$

**Holds when** $\ell\in\mathbb{C}\land\ell\ne-1\land\eta\in\mathbb{C}\land(1+\ell+\imaginaryI\eta\notin\mathbb{Z}_{\le0}\land(1+\ell)-\imaginaryI\eta\notin\mathbb{Z}_{\le0})\land z\in\mathbb{C}\setminus\lparen-\infty, 0\rbrack$.
**Symbols:** **CoulombF** — Regular Coulomb wave function.
Used by the Compute Engine for simplification.
[`a51a4b` · Fungrim entry ↗](https://fungrim.org/entry/a51a4b)

---

$$(z\mapsto c_1\operatorname{CoulombF}(\ell, \eta, z)+c_2\operatorname{CoulombG}(\ell, \eta, z))^{\doubleprime}(z)+(1-\frac{2\eta}{z}-\frac{\ell\times(\ell+1)}{z^2})(c_1\operatorname{CoulombF}(\ell, \eta, z)+c_2\operatorname{CoulombG}(\ell, \eta, z))=0$$

**Holds when** $\ell\in\mathbb{C}\land\eta\in\mathbb{C}\land(1+\ell+\imaginaryI\eta\notin\mathbb{Z}_{\le0}\land(1+\ell)-\imaginaryI\eta\notin\mathbb{Z}_{\le0})\land z\in\mathbb{C}\setminus\lparen-\infty, 0\rbrack\land c_1\in\mathbb{C}\land c_2\in\mathbb{C}$.
**Symbols:** **CoulombF** — Regular Coulomb wave function; **CoulombG** — Irregular Coulomb wave function.
Used by the Compute Engine for simplification.
[`ad8df6` · Fungrim entry ↗](https://fungrim.org/entry/ad8df6)

---

$$\operatorname{CoulombH}(1, \ell, \eta, z)=\frac{\exponentialE^{\imaginaryI(z-(\ell\pi)/2+\operatorname{CoulombSigma}(\ell, \eta))}}{(2z)^{\imaginaryI\eta}}\operatorname{HypergeometricUStar}(1+\ell+\imaginaryI\eta, 2\ell+2, -(2\imaginaryI z))$$

**Holds when** $\ell\in\mathbb{C}\land\eta\in\mathbb{C}\land(1+\ell+\imaginaryI\eta\notin\mathbb{Z}_{\le0}\land(1+\ell)-\imaginaryI\eta\notin\mathbb{Z}_{\le0})\land z\in\mathbb{C}\setminus\lbrace0\rbrace\land(\Im(z)\ge0\lor\Re(z)\gt0)$.
**Symbols:** **CoulombH** — Outgoing and ingoing Coulomb wave function; **CoulombSigma** — Coulomb wave function phase shift; **HypergeometricUStar** — Scaled Tricomi confluent hypergeometric function.
Used by the Compute Engine for simplification.
[`bcdfc6` · Fungrim entry ↗](https://fungrim.org/entry/bcdfc6)

---

$$\operatorname{CoulombG}(\ell, \eta, z)=\frac{\operatorname{CoulombF}(\ell, \eta, z)\cos(\operatorname{CoulombSigma}(\ell, \eta)-\operatorname{CoulombSigma}(-\ell-1, \eta)-(\ell+1/2)\pi)-\operatorname{CoulombF}(-\ell-1, \eta, z)}{\sin(\operatorname{CoulombSigma}(\ell, \eta)-\operatorname{CoulombSigma}(-\ell-1, \eta)-(\ell+1/2)\pi)}$$

**Holds when** $\ell\in\mathbb{C}\land\eta\in\mathbb{C}\land2\ell\notin\mathbb{Z}\land1+\ell+\imaginaryI\eta\notin\mathbb{Z}_{\le0}\land(1+\ell)-\imaginaryI\eta\notin\mathbb{Z}_{\le0}\land\imaginaryI\eta-\ell\notin\mathbb{Z}_{\le0}\land-\ell-\imaginaryI\eta\notin\mathbb{Z}_{\le0}\land z\in\mathbb{C}\setminus\lbrace0\rbrace$.
**Symbols:** **CoulombF** — Regular Coulomb wave function; **CoulombG** — Irregular Coulomb wave function; **CoulombSigma** — Coulomb wave function phase shift.
Used by the Compute Engine for simplification.
[`e20938` · Fungrim entry ↗](https://fungrim.org/entry/e20938)

---

$$\operatorname{CoulombG}(\ell, \eta, z)=\frac{1}{2}(\frac{\exponentialE^{\imaginaryI(z-(\ell\pi)/2+\operatorname{CoulombSigma}(\ell, \eta))}}{(2z)^{\imaginaryI\eta}}\operatorname{HypergeometricUStar}(1+\ell+\imaginaryI\eta, 2\ell+2, -(2\imaginaryI z))+(2z)^{\imaginaryI\eta}\exponentialE^{-(\imaginaryI(z-(\ell\pi)/2+\operatorname{CoulombSigma}(\ell, \eta)))}\operatorname{HypergeometricUStar}((1+\ell)-\imaginaryI\eta, 2\ell+2, 2\imaginaryI z))$$

**Holds when** $\ell\in\mathbb{C}\land\eta\in\mathbb{C}\land(1+\ell+\imaginaryI\eta\notin\mathbb{Z}_{\le0}\land(1+\ell)-\imaginaryI\eta\notin\mathbb{Z}_{\le0})\land z\in\mathbb{C}\setminus\lbrace0\rbrace\land\Re(z)\gt0$.
**Symbols:** **CoulombG** — Irregular Coulomb wave function; **CoulombSigma** — Coulomb wave function phase shift; **HypergeometricUStar** — Scaled Tricomi confluent hypergeometric function.
Used by the Compute Engine for simplification.
[`e2efbf` · Fungrim entry ↗](https://fungrim.org/entry/e2efbf)

---

$$\frac{\operatorname{Apply}(\operatorname{Derivative}(z\mapsto c_1\operatorname{CoulombF}(\ell, \eta, z)+c_2\operatorname{CoulombG}(\ell, \eta, z), r+4), z)}{(r+4)!}=\frac{-1}{z^2(r^2+7r+12)}(2(r^2+5r+6)z\frac{\operatorname{Apply}(\operatorname{Derivative}(z\mapsto c_1\operatorname{CoulombF}(\ell, \eta, z)+c_2\operatorname{CoulombG}(\ell, \eta, z), r+3), z)}{(r+3)!}+((r^2+3r+z^2)-2z\eta-\ell\times(\ell+1)+2)\frac{\operatorname{Apply}(\operatorname{Derivative}(z\mapsto c_1\operatorname{CoulombF}(\ell, \eta, z)+c_2\operatorname{CoulombG}(\ell, \eta, z), r+2), z)}{(r+2)!}+2(z-\eta)\frac{\operatorname{Apply}(\operatorname{Derivative}(z\mapsto c_1\operatorname{CoulombF}(\ell, \eta, z)+c_2\operatorname{CoulombG}(\ell, \eta, z), r+1), z)}{(r+1)!}+\frac{1}{r!}\operatorname{Apply}(\operatorname{Derivative}(z\mapsto c_1\operatorname{CoulombF}(\ell, \eta, z)+c_2\operatorname{CoulombG}(\ell, \eta, z), r), z))$$

**Holds when** $r\in\mathbb{N}\land c_1\in\mathbb{C}\land c_2\in\mathbb{C}\land\ell\in\mathbb{C}\land\eta\in\mathbb{C}\land(1+\ell+\imaginaryI\eta\notin\mathbb{Z}_{\le0}\land(1+\ell)-\imaginaryI\eta\notin\mathbb{Z}_{\le0})\land z\in\mathbb{C}\setminus\lparen-\infty, 0\rbrack$.
**Symbols:** **CoulombF** — Regular Coulomb wave function; **CoulombG** — Irregular Coulomb wave function.
Used by the Compute Engine for simplification.
[`eca10b` · Fungrim entry ↗](https://fungrim.org/entry/eca10b)

---

$$\operatorname{CoulombSigma}(\ell, \eta)=\frac{\operatorname{GammaLn}(1+\ell+\imaginaryI\eta)-\operatorname{GammaLn}((1+\ell)-\imaginaryI\eta)}{2\imaginaryI}$$

**Holds when** $\ell\in\mathbb{C}\land\eta\in\mathbb{C}\land(1+\ell+\imaginaryI\eta\notin\mathbb{Z}_{\le0}\land(1+\ell)-\imaginaryI\eta\notin\mathbb{Z}_{\le0})$.
**Symbols:** **CoulombSigma** — Coulomb wave function phase shift.
Used by the Compute Engine for simplification.
[`ed2bf6` · Fungrim entry ↗](https://fungrim.org/entry/ed2bf6)

---

$$\operatorname{CoulombH}(1, \ell, \eta, z)=(2z)^{\imaginaryI\eta}\exponentialE^{-(\imaginaryI(z-(\ell\pi)/2+\operatorname{CoulombSigma}(\ell, \eta)))}\operatorname{HypergeometricUStar}((1+\ell)-\imaginaryI\eta, 2\ell+2, 2\imaginaryI z)+2\imaginaryI\operatorname{CoulombF}(\ell, \eta, z)$$

**Holds when** $\ell\in\mathbb{C}\land\eta\in\mathbb{C}\land(1+\ell+\imaginaryI\eta\notin\mathbb{Z}_{\le0}\land(1+\ell)-\imaginaryI\eta\notin\mathbb{Z}_{\le0})\land z\in\mathbb{C}\setminus\lbrace0\rbrace\land(\Im(z)\lt0\lor\Re(z)\ge0)$.
**Symbols:** **CoulombF** — Regular Coulomb wave function; **CoulombH** — Outgoing and ingoing Coulomb wave function; **CoulombSigma** — Coulomb wave function phase shift; **HypergeometricUStar** — Scaled Tricomi confluent hypergeometric function.
Used by the Compute Engine for simplification.
[`f0414a` · Fungrim entry ↗](https://fungrim.org/entry/f0414a)

---

$$(z\mapsto c_1\operatorname{CoulombF}(\ell, \eta, z)+c_2\operatorname{CoulombG}(\ell, \eta, z))^{\tripleprime}(z)=((\frac{2\eta}{z}+\frac{\ell\times(\ell+1)}{z^2})-1)(z\mapsto c_1\operatorname{CoulombF}(\ell, \eta, z)+c_2\operatorname{CoulombG}(\ell, \eta, z))^{\prime}(z)-2(\frac{\eta}{z^2}+\frac{\ell\times(\ell+1)}{z^3})(c_1\operatorname{CoulombF}(\ell, \eta, z)+c_2\operatorname{CoulombG}(\ell, \eta, z))$$

**Holds when** $c_1\in\mathbb{C}\land c_2\in\mathbb{C}\land\ell\in\mathbb{C}\land\eta\in\mathbb{C}\land(1+\ell+\imaginaryI\eta\notin\mathbb{Z}_{\le0}\land(1+\ell)-\imaginaryI\eta\notin\mathbb{Z}_{\le0})\land z\in\mathbb{C}\setminus\lparen-\infty, 0\rbrack$.
**Symbols:** **CoulombF** — Regular Coulomb wave function; **CoulombG** — Irregular Coulomb wave function.
Used by the Compute Engine for simplification.
[`faa118` · Fungrim entry ↗](https://fungrim.org/entry/faa118)

---

## Error functions

$$\operatorname{Erfi}(z)=-(\imaginaryI\operatorname{Erf}(\imaginaryI z))$$

**Holds when** $z\in\mathbb{C}$.
Used by the Compute Engine for simplification.
[`01440f` · Fungrim entry ↗](https://fungrim.org/entry/01440f)

---

$$\operatorname{Erfi}(-z)=-\operatorname{Erfi}(z)$$

**Holds when** $z\in\mathbb{C}$.
Used by the Compute Engine for expansion.
[`603a49` · Fungrim entry ↗](https://fungrim.org/entry/603a49)

---

$$\operatorname{Erf}(z)+\operatorname{Erfc}(z)=1$$

**Holds when** $z\in\mathbb{C}$.
Used by the Compute Engine for simplification.
[`7f355d` · Fungrim entry ↗](https://fungrim.org/entry/7f355d)

---

$$\operatorname{Erf}(-z)=-\operatorname{Erf}(z)$$

**Holds when** $z\in\mathbb{C}$.
Used by the Compute Engine for expansion.
[`94db18` · Fungrim entry ↗](https://fungrim.org/entry/94db18)

---

$$\operatorname{Erf}(z)=((2z\exponentialE^{-z^2})/\sqrt{\pi})\operatorname{Hypergeometric1F1}(1, \frac{3}{2}, z^2)$$

**Holds when** $z\in\mathbb{C}$.
Used by the Compute Engine for simplification.
[`98688d` · Fungrim entry ↗](https://fungrim.org/entry/98688d)

---

$$\operatorname{Erf}(z)=\frac{2z}{\sqrt{\pi}}\operatorname{Hypergeometric1F1}(\frac{1}{2}, \frac{3}{2}, -z^2)$$

**Holds when** $z\in\mathbb{C}$.
Used by the Compute Engine for simplification.
[`abadc7` · Fungrim entry ↗](https://fungrim.org/entry/abadc7)

---

$$\operatorname{Erfc}(z)=\frac{\exponentialE^{-z^2}}{z\sqrt{\pi}}\operatorname{HypergeometricUStar}(\frac{1}{2}, \frac{1}{2}, z^2)$$

**Holds when** $z\in\mathbb{C}\land\Re(z)\gt0$.
**Symbols:** **HypergeometricUStar** — Scaled Tricomi confluent hypergeometric function.
Used by the Compute Engine for simplification.
[`ae3110` · Fungrim entry ↗](https://fungrim.org/entry/ae3110)

---

$$(z\mapsto\operatorname{Erf}(z))^{\prime}(z)=\frac{2}{\sqrt{\pi}}\exponentialE^{-z^2}$$

**Holds when** $z\in\mathbb{C}$.
Used by the Compute Engine for simplification.
[`b5bd5d` · Fungrim entry ↗](https://fungrim.org/entry/b5bd5d)

---

$$\operatorname{Erfc}(z)=1-\operatorname{Erf}(z)$$

**Holds when** $z\in\mathbb{C}$.
Used by the Compute Engine for simplification.
[`bfc86e` · Fungrim entry ↗](https://fungrim.org/entry/bfc86e)

---

$$\operatorname{Erf}(z)=\frac{z}{\sqrt{z^2}}-\frac{\exponentialE^{-z^2}}{z\sqrt{\pi}}\operatorname{HypergeometricUStar}(\frac{1}{2}, \frac{1}{2}, z^2)$$

**Holds when** $z\in\mathbb{C}\land z\ne0$.
**Symbols:** **HypergeometricUStar** — Scaled Tricomi confluent hypergeometric function.
Used by the Compute Engine for simplification.
[`cb93ea` · Fungrim entry ↗](https://fungrim.org/entry/cb93ea)

---

$$\operatorname{Erfc}(-z)=2-\operatorname{Erfc}(z)$$

**Holds when** $z\in\mathbb{C}$.
Used by the Compute Engine for simplification.
[`ec0205` · Fungrim entry ↗](https://fungrim.org/entry/ec0205)

---

$$\operatorname{Apply}(\operatorname{Derivative}(z\mapsto\operatorname{Erf}(z), n), z)=\frac{2}{\sqrt{\pi}}\times(-1)^{n+1}\operatorname{HermitePolynomial}(n-1, z)\exponentialE^{-z^2}$$

**Holds when** $z\in\mathbb{C}\land n\in\mathbb{N}^*$.
Used by the Compute Engine for simplification.
[`fae9d3` · Fungrim entry ↗](https://fungrim.org/entry/fae9d3)

---

## Gauss hypergeometric function

$$\operatorname{Hypergeometric2F1}(a, b, c, z)=\operatorname{Hypergeometric2F1}(b, a, c, z)$$

**Holds when** $a\in\mathbb{C}\land b\in\mathbb{C}\land c\in\mathbb{C}\setminus\mathbb{Z}_{\le0}\land z\in\mathbb{C}$.
Used by the Compute Engine for expansion.
[`0e0393` · Fungrim entry ↗](https://fungrim.org/entry/0e0393)

---

$$\operatorname{Hypergeometric2F1}(a, b, c, 0)=1$$

**Holds when** $a\in\mathbb{C}\land b\in\mathbb{C}\land c\in\mathbb{C}\setminus\mathbb{Z}_{\le0}$.
Used by the Compute Engine for simplification.
[`18d955` · Fungrim entry ↗](https://fungrim.org/entry/18d955)

---

$$\operatorname{Hypergeometric2F1}(a, b, b, z)=(1-z)^{-a}$$

**Holds when** $a\in\mathbb{C}\land b\in\mathbb{C}\setminus\mathbb{Z}_{\le0}\land z\in\mathbb{C}\setminus\lbrace0, 1\rbrace$.
Used by the Compute Engine for simplification.
[`20bf69` · Fungrim entry ↗](https://fungrim.org/entry/20bf69)

---

$$(\frac{1}{\pi}\sin(\pi(b-a)))\operatorname{Hypergeometric2F1Regularized}(a, b, c, z)=\frac{(1-z)^{-a}}{\Gamma(b)\Gamma(c-a)}\operatorname{Hypergeometric2F1Regularized}(a, c-b, a-b+1, \frac{1}{1-z})-\frac{(1-z)^{-b}}{\Gamma(a)\Gamma(c-b)}\operatorname{Hypergeometric2F1Regularized}(b, c-a, b-a+1, \frac{1}{1-z})$$

**Holds when** $a\in\mathbb{C}\land b\in\mathbb{C}\land c\in\mathbb{C}\land z\in\mathbb{C}\land z\notin\lbrack0, \infty\rparen$.
**Symbols:** **Hypergeometric2F1Regularized** — Regularized Gauss hypergeometric function.
Used by the Compute Engine for simplification.
[`27bc34` · Fungrim entry ↗](https://fungrim.org/entry/27bc34)

---

$$\operatorname{Hypergeometric2F1}(a, b, c, z)=\overline{\operatorname{Hypergeometric2F1}(\overline{a}, \overline{b}, \overline{c}, \overline{z})}$$

**Holds when** $a\in\mathbb{C}\land b\in\mathbb{C}\land c\in\mathbb{C}\setminus\mathbb{Z}_{\le0}\land z\in\mathbb{C}\setminus\lbrack1, \infty\rparen$.
Used by the Compute Engine for simplification.
[`3d6d7e` · Fungrim entry ↗](https://fungrim.org/entry/3d6d7e)

---

$$\operatorname{Hypergeometric2F1Regularized}(a, b, c, z)=\frac{\operatorname{Hypergeometric2F1Regularized}(c-a, b, c, \frac{z}{z-1})}{(1-z)^{b}}$$

**Holds when** $a\in\mathbb{C}\land b\in\mathbb{C}\land c\in\mathbb{C}\land z\in\mathbb{C}\land z\notin\lbrack1, \infty\rparen$.
**Symbols:** **Hypergeometric2F1Regularized** — Regularized Gauss hypergeometric function.
Used by the Compute Engine for simplification.
[`504717` · Fungrim entry ↗](https://fungrim.org/entry/504717)

---

$$\operatorname{Hypergeometric2F1Regularized}(a, b, c, z)=(1-z)^{c-a-b}\operatorname{Hypergeometric2F1Regularized}(c-a, c-b, c, z)$$

**Holds when** $a\in\mathbb{C}\land b\in\mathbb{C}\land c\in\mathbb{C}\land z\in\mathbb{C}\land z\ne1$.
**Symbols:** **Hypergeometric2F1Regularized** — Regularized Gauss hypergeometric function.
Used by the Compute Engine for simplification.
[`651a4a` · Fungrim entry ↗](https://fungrim.org/entry/651a4a)

---

$$\operatorname{Hypergeometric2F1Regularized}(a, b, -n, z)=\frac{\operatorname{RisingFactorial}(a, n+1)\operatorname{RisingFactorial}(b, n+1)z^{n+1}}{(n+1)!}\operatorname{Hypergeometric2F1}(a+n+1, b+n+1, n+2, z)$$

**Holds when** $a\in\mathbb{C}\land b\in\mathbb{C}\land n\in\mathbb{N}\land z\in\mathbb{C}\setminus\lbrace1\rbrace$.
**Symbols:** **Hypergeometric2F1Regularized** — Regularized Gauss hypergeometric function; **RisingFactorial** — Rising factorial.
Used by the Compute Engine for simplification.
[`65693e` · Fungrim entry ↗](https://fungrim.org/entry/65693e)

---

$$\operatorname{Hypergeometric2F1}(a, b, c, 1)=\frac{\Gamma(c)\Gamma(c-a-b)}{\Gamma(c-a)\Gamma(c-b)}$$

**Holds when** $a\in\mathbb{C}\land b\in\mathbb{C}\land c\in\mathbb{C}\setminus\mathbb{Z}_{\le0}\land\Re(c-a-b)\gt0$.
Used by the Compute Engine for simplification.
[`659ce8` · Fungrim entry ↗](https://fungrim.org/entry/659ce8)

---

$$(\frac{1}{\pi}\sin(\pi(b-a)))\operatorname{Hypergeometric2F1Regularized}(a, b, c, z)=\frac{(-z)^{-a}}{\Gamma(b)\Gamma(c-a)}\operatorname{Hypergeometric2F1Regularized}(a, a-c+1, a-b+1, \frac{1}{z})-\frac{(-z)^{-b}}{\Gamma(a)\Gamma(c-b)}\operatorname{Hypergeometric2F1Regularized}(b, b-c+1, b-a+1, \frac{1}{z})$$

**Holds when** $a\in\mathbb{C}\land b\in\mathbb{C}\land c\in\mathbb{C}\land z\in\mathbb{C}\land z\notin\lbrack0, \infty\rparen$.
**Symbols:** **Hypergeometric2F1Regularized** — Regularized Gauss hypergeometric function.
Used by the Compute Engine for simplification.
[`90ac58` · Fungrim entry ↗](https://fungrim.org/entry/90ac58)

---

$$\operatorname{Hypergeometric2F1}(1, 1, 2, z)=-\frac{\ln(1-z)}{z}$$

**Holds when** $z\in\mathbb{C}\setminus\lbrace0, 1\rbrace$.
Used by the Compute Engine for simplification.
[`a85994` · Fungrim entry ↗](https://fungrim.org/entry/a85994)

---

$$\operatorname{Hypergeometric2F1Regularized}(a, b, c, z)=\frac{\operatorname{Hypergeometric2F1Regularized}(a, c-b, c, \frac{z}{z-1})}{(1-z)^{a}}$$

**Holds when** $a\in\mathbb{C}\land b\in\mathbb{C}\land c\in\mathbb{C}\land z\in\mathbb{C}\land z\notin\lbrack1, \infty\rparen$.
**Symbols:** **Hypergeometric2F1Regularized** — Regularized Gauss hypergeometric function.
Used by the Compute Engine for simplification.
[`b25089` · Fungrim entry ↗](https://fungrim.org/entry/b25089)

---

$$(\frac{1}{\pi}\sin(\pi(c-a-b)))\operatorname{Hypergeometric2F1Regularized}(a, b, c, z)=\frac{z^{-a}}{\Gamma(c-a)\Gamma(c-b)}\operatorname{Hypergeometric2F1Regularized}(a, a-c+1, (a+b)-c+1, 1-1/z)-\frac{z^{a-c}(1-z)^{c-a-b}}{\Gamma(a)\Gamma(b)}\operatorname{Hypergeometric2F1Regularized}(c-a, 1-a, c-a-b+1, 1-1/z)$$

**Holds when** $a\in\mathbb{C}\land b\in\mathbb{C}\land c\in\mathbb{C}\land z\in\mathbb{C}\land z\notin\lparen-\infty, 0\rbrack\land z\notin\lbrack1, \infty\rparen$.
**Symbols:** **Hypergeometric2F1Regularized** — Regularized Gauss hypergeometric function.
Used by the Compute Engine for simplification.
[`ca9123` · Fungrim entry ↗](https://fungrim.org/entry/ca9123)

---

$$(\frac{1}{\pi}\sin(\pi(c-a-b)))\operatorname{Hypergeometric2F1Regularized}(a, b, c, z)=\frac{\operatorname{Hypergeometric2F1Regularized}(a, b, (a+b)-c+1, 1-z)}{\Gamma(c-a)\Gamma(c-b)}-\frac{(1-z)^{c-a-b}}{\Gamma(a)\Gamma(b)}\operatorname{Hypergeometric2F1Regularized}(c-a, c-b, c-a-b+1, 1-z)$$

**Holds when** $a\in\mathbb{C}\land b\in\mathbb{C}\land c\in\mathbb{C}\land z\in\mathbb{C}\land z\notin\lparen-\infty, 0\rbrack\land z\notin\lbrack1, \infty\rparen$.
**Symbols:** **Hypergeometric2F1Regularized** — Regularized Gauss hypergeometric function.
Used by the Compute Engine for simplification.
[`db3eb9` · Fungrim entry ↗](https://fungrim.org/entry/db3eb9)

---

$$(z\times(1-z)(z\mapsto\operatorname{Hypergeometric2F1}(a, b, c, z))^{\doubleprime}(z)+(c-(a+b+1)z)(z\mapsto\operatorname{Hypergeometric2F1}(a, b, c, z))^{\prime}(z))-ab\operatorname{Hypergeometric2F1}(a, b, c, z)=0$$

**Holds when** $a\in\mathbb{C}\land b\in\mathbb{C}\land c\in\mathbb{C}\setminus\mathbb{Z}_{\le0}\land z\in\mathbb{C}\setminus\lbrack1, \infty\rparen$.
Used by the Compute Engine for simplification.
[`f1bd89` · Fungrim entry ↗](https://fungrim.org/entry/f1bd89)

---

$$\operatorname{Hypergeometric2F1Regularized}(a, b, c, z)=\frac{\operatorname{Hypergeometric2F1}(a, b, c, z)}{\Gamma(c)}$$

**Holds when** $a\in\mathbb{C}\land b\in\mathbb{C}\land c\in\mathbb{C}\setminus\mathbb{Z}_{\le0}\land z\in\mathbb{C}$.
**Symbols:** **Hypergeometric2F1Regularized** — Regularized Gauss hypergeometric function.
Used by the Compute Engine for simplification.
[`fe6e74` · Fungrim entry ↗](https://fungrim.org/entry/fe6e74)

---
