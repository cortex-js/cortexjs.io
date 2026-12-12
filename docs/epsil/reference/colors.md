---
title: Colors Reference
sidebar_label: Colors
slug: /reference/colors/
description: "The colors library of Epsil: every definition with its Epsil spelling, MathJSON name, signature, and full description."
hide_title: true
date: Last Modified
# GENERATED FILE — do not edit. The entries come from the library
# definitions (src/compute-engine/library/) as `epsil doc` describes them;
# the introduction comes from colors.intro.md when that file exists.
# Regenerate with `npm run doc` (scripts/build-library-reference.ts).
---
# Colors

The **colors** library holds the color values and the functions that
convert, mix and compare them. This introduction describes what a color
value is and what you can read from it.

## A color value

A color has the type `color`. You make one with a constructor in one of five
color spaces (`rgb`, `hsl`, `hsv`, `oklab`, `oklch`), with `rgb255` for sRGB
channels from 0 to 255, or with `color` from a CSS string. A color keeps the
space it was written in, and an optional alpha (opacity) from 0 to 1.
A channel or opacity with a nonzero imaginary part gives an
`incompatible-type` error. A list of channel values produces a list of colors.

```epsil
(rgb(1, 0.5, 0), rgb255(255, 128, 0), color("#ff8000"), color("hsl(120 100% 50%)"))
// ➔ (Rgb(1, 0.5, 0), Rgb(1, 128/255, 0), Rgb(1, 0.5019607843137255, 0), Hsl(120, 1, 0.5))
```

`color` of a string answers in the space of the string: an `Rgb` color for a
hex code, an `rgb()` spelling or a color name, an `Hsl` color for an `hsl()`
spelling, and an `Oklch` or `Oklab` color for an `oklch()` or `oklab()`
spelling. The channels of a hex color are whole levels: the green channel of
`"#ff8000"` is 128/255.

## The fields of a color

Every color has the same fields, whatever space it was written in:

| Field | Value |
| --- | --- |
| `r`, `g`, `b` | The sRGB channels, from 0 to 1 for a color in the sRGB gamut. A color outside the gamut has a channel under 0 or over 1. |
| `l`, `c`, `h` | The OKLCh lightness (0 to 1), chroma (0 to about 0.4) and hue (degrees, in [0, 360)). The hue of a gray is 0. |
| `alpha` | The opacity, from 0 to 1; 1 for a color with no alpha. |
| `hex` | The string of `colorToString`: `"#rrggbb"`, or `"#rrggbbaa"` with an alpha. |

```epsil
let c = hsl(0, 1, 0.5)
(c.r, c.g, c.b, c.alpha, c.hex)
// ➔ (1, 0, 0, 1, "#ff0000")
```

A field of the space the color is written in is the channel as you wrote it,
so an exact channel stays exact. A field of another space is a number.

```epsil
(rgb(1/3, 0, 0).r, rgb(1, 0, 0).l)
// ➔ (1/3, 0.6279553606145515)
```

The channels of the other spaces (the `a` and `b` of OKLab, the saturation of
HSL and HSV) have no field, because their names are taken. Read them with
`colorToColorspace(c, "hsl")`.

## Changing a channel

`c.update(…)` gives a copy of a color with some channels replaced. The keys
are of one model: `r`, `g`, `b` give an `Rgb` color, and `l`, `c`, `h` an
`Oklch` color. `alpha` goes with either, or alone, and then the color keeps
its space.

```epsil
let c = rgb(1, 0, 0)
(c.update({g -> 0.5}), c.update({alpha -> 0.5}), c.update({l -> 0.8}).hex)
// ➔ (Rgb(1, 0.5, 0), Rgb(1, 0, 0, 0.5), "#ff9989")
```

Keys of the two models in one call are an `expected-value` error, and a key
that is not a channel is an `unknown-field` error.

## Comparing two colors

`a == b` is true when the two values are the same color, whatever spaces
they are written in: each sRGB channel and the alpha differ by at most
0.000001. That is much less than one step of an 8-bit channel (1/255), so two
different hex colors are never equal.

```epsil
(rgb(1, 0, 0) == hsl(0, 1, 0.5), rgb(1, 0, 0) == color("#ff0000"), rgb(1, 0, 0) != rgb(0, 1, 0))
// ➔ (true, true, true)
```

`c.matches(d, tolerance)` is the same test with a tolerance that you choose.
A color with no alpha has the alpha 1.

```epsil
let c = rgb(1, 0, 0)
(c.matches(rgb(0.96, 0, 0), 0.05), c.matches(rgb(0.9, 0, 0), 0.05), c.matches(rgb(1, 0, 0, 0.5), 0.05))
// ➔ (true, false, false)
```

`matches` compares numbers. For a perceptual difference, use `colorDelta`,
the distance in OKLab: `colorDelta(a, b) <= 0.02` is true for two colors that
look almost alike.

`matches` and `update` are members of a color: you call them with a dot. They
are also the library functions `colorMatches(c, d, tolerance)` and
`colorUpdate(c, {…})`. They work on a color also when your program declares
a protocol function named `matches` or `update` for its own types: in a
function whose parameter has no type, `c => c.update({alpha -> 0.5})` reaches
the member of a color for a color, and the protocol function for a value of
one of your types.

## Definitions

Each definition is listed under its Epsil spelling (the MathJSON name when
it has none), with its signature in the engine's type syntax. The
[Standard Library](/library/) page is the one-page index of every
category.

### asHsl

`(broadcastable<color | string | tuple>) -> color`

- argument 1 — The color: a color head, a CSS color string or a tuple of sRGB channels in [0, 1]; a list of colors gives a list. Sample: `rgb(1, 0.5, 0)`.

Convert any color to HSL (hue degrees, s/l 0-1)

```epsil
asHsl(rgb(1, 0.5, 0))
// ➔ Hsl(30, 1, 0.5)
```

<MathJson name="AsHsl" latex={["\\operatorname{asHsl}"]} />

### asHsv

`(broadcastable<color | string | tuple>) -> color`

- argument 1 — The color: a color head, a CSS color string or a tuple of sRGB channels in [0, 1]; a list of colors gives a list. Sample: `rgb(1, 0.5, 0)`.

Convert any color to HSV (hue degrees, s/v 0-1)

```epsil
asHsv(rgb(1, 0.5, 0))
// ➔ Hsv(30, 1, 1)
```

<MathJson name="AsHsv" latex={["\\operatorname{asHsv}"]} />

### asOklab

`(broadcastable<color | string | tuple>) -> color`

- argument 1 — The color: a color head, a CSS color string or a tuple of sRGB channels in [0, 1]; a list of colors gives a list. Sample: `oklch(0.7, 0.15, 30)`.

Convert any color to OKLab

```epsil
asOklab(oklch(0.7, 0.15, 30))
// ➔ Oklab(0.7, 0.1299038105676658, 0.07499999999999998)
```

<MathJson name="AsOklab" latex={["\\operatorname{asOklab}"]} />

### asOklch

`(broadcastable<color | string | tuple>) -> color`

- argument 1 — The color: a color head, a CSS color string or a tuple of sRGB channels in [0, 1]; a list of colors gives a list. Sample: `oklab(0.7, 0.1, 0.1)`.

Convert any color to OKLCh

```epsil
asOklch(oklab(0.7, 0.1, 0.1))
// ➔ Oklch(0.7, 0.14142135623730953, 45)
```

```epsil
asOklch(rgb(1, 0, 0))
// ➔ Oklch(0.6279553606145515, 0.25768330773615683, 29.2338851923426)
```

<MathJson name="AsOklch" latex={["\\operatorname{asOklch}"]} />

### asRgb

`(broadcastable<color | string | tuple>) -> color`

- argument 1 — The color: a color head, a CSS color string or a tuple of sRGB channels in [0, 1]; a list of colors gives a list. Sample: `hsl(120, 1, 0.5)`.

Convert any color to sRGB (channels 0-1)

```epsil
asRgb(hsl(120, 1, 0.5))
// ➔ Rgb(0, 1, 0)
```

```epsil
asRgb("#ff8000")
// ➔ Rgb(1, 0.5019607843137255, 0)
```

<MathJson name="AsRgb" latex={["\\operatorname{asRgb}"]} />

### color

`(string) -> color`

- argument 1 — A CSS color: a hex code, an `rgb()`, `hsl()`, `oklch()` or `oklab()` spelling, or a color name; a string that is not a color is an `incompatible-type` error. Sample: `"#ff8000"`.

Parse a CSS-style color string to a color in the color space of the string: an Rgb color for a hex code, an `rgb()` spelling or a color name, an Hsl color for an `hsl()` spelling, and an Oklch or Oklab color for an `oklch()` or `oklab()` spelling

```epsil
color("#ff8000")
// ➔ Rgb(1, 0.5019607843137255, 0)
```

```epsil
color("hsl(120 100% 50%)")
// ➔ Hsl(120, 1, 0.5)
```

The result is a color in the space of the string: an `Rgb` color for a hex
code, an `rgb()` spelling, a name or a shade; an `Hsl` color for an `hsl()`
spelling; an `Oklch` or `Oklab` color for an `oklch()` or `oklab()`
spelling.

```epsil
color("#f00")
// ➔ Rgb(1, 0, 0)
[color("#f00").r, color("#f00").hex]
// ➔ [1,"#ff0000"]
color("hsl(0, 100%, 50%)")
// ➔ Hsl(0, 1, 0.5)
```

The string is one of:

- a hex color: `#rgb`, `#rgba`, `#rrggbb` or `#rrggbbaa` (`"#f00"`,
  `"#ff0000"`, `"#ff000080"`);
- an RGB color: `rgb(r, g, b)` or `rgba(r, g, b, a)`
  (`"rgba(255, 0, 0, 0.5)"`);
- an HSL color: `hsl(h, s%, l%)` or `hsla(h, s%, l%, a)`
  (`"hsl(0, 100%, 50%)"`);
- an OKLCh color: `oklch(l% c h)` or `oklch(l% c h / a)`
  (`"oklch(50% 0.3 240)"`);
- an OKLab color: `oklab(l% a b)` or `oklab(l% a b / a)`
  (`"oklab(50% 0.1 -0.2)"`);
- a color name: a name of the palette or a CSS name (see below), or
  `"transparent"`;
- a shade of a color scale, such as `"red-500"` (see below).

A name or a shade can end with `/` and an opacity in percent: `"red/50"` is
`red` with the alpha `0.5`, read as `128/255`.

```epsil
color("red-500/50").hex
// ➔ "#f9110080"
```

A hex, RGB or HSL string is read as an sRGB color with 8 bits for each
channel, so an alpha of `0.5` is read as `128/255`, about `0.502`:

```epsil
color("rgba(255, 0, 0, 0.5)")
// ➔ Rgb(1, 0, 0, 0.5019607843137255)
```

An `oklch(…)` or `oklab(…)` string keeps its channels, also a chroma or a
hue that is outside the sRGB gamut. It is the same color as a call of
`oklch`:

```epsil
[color("oklch(50% 0.3 240)"), oklch(0.5, 0.3, 240)]
// ➔ [Oklch(0.5, 0.3, 240),Oklch(0.5, 0.3, 240)]
color("oklch(50% 0.3 240 / 0.5)")
// ➔ Oklch(0.5, 0.3, 240, 0.5)
```

A string that is not a color is an `incompatible-type` error:

```epsil
color("nosuchcolor")
// ➔ error: Expected `color`, got `"nosuchcolor"`
```

#### Named colors

The names of the palette are not the colors of CSS: `red` is `#d7170b`, not
`#ff0000`. Case is ignored.

```epsil
[color("red").hex, color("midnight").hex]
// ➔ ["#d7170b","#2c4670"]
```

| Name | Swatch | Name | Swatch |
| :--- | :--- | :--- | :--- |
| `red` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#d7170b', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `orange` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#fe8a2b', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `yellow` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#f3f648', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `lime` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#7bed0b', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `green` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#21ba3a', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `teal` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#17cfcf', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `cyan` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#00f0f0', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `blue` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#0d80f2', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `indigo` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#6633cc', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `purple` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#a219e6', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `magenta` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#fb5cfb', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `brown` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#8c564b', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `olive` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#8a8f2a', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `midnight` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#2c4670', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `sky` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#d2dce9', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `black` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#000000', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `white` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#ffffff', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `carbon` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#111111', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `charcoal` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#333333', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `slate` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#555555', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `dark-grey` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#666666', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `graphite` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#777777', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `stone` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#999999', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `grey` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#a6a6a6', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `light-grey` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#d4d5d2', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `ash` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#e6e6e6', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `mist` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#f3f3f3', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `snow` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#ffffff', border: '1px solid #ccc', borderRadius: '3px'}}></div> |

#### CSS color names

Every CSS color name is a name. A CSS name that is also a name of the
palette (`red`, `blue`, `white`, …) is the color of the palette. Each other
CSS name is a palette name, a shade or a hex color, given in the table, so
its color can differ from the CSS one: `navy` is `blue-900`, `#0652ab`, not
`#000080`.

```epsil
[color("navy").hex, color("aliceblue").hex, color("silver").hex]
// ➔ ["#0652ab","#e3fbff","#c0c0c0"]
```

| CSS name | Color | | CSS name | Color | |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `aliceblue` | `blue-25` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#e3fbff', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `lightgrey` | `light-grey` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#d4d5d2', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `antiquewhite` | `brown-50` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#f5e9db', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `lightpink` | `pink-100` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#ffdfe3', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `aqua` | `cyan` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#00f0f0', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `lightsalmon` | `red-200` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#ffb39c', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `aquamarine` | `teal-200` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#a7dad8', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `lightseagreen` | `teal-400` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#38afac', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `azure` | `cyan-25` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#d5fefe', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `lightskyblue` | `blue-200` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#9ce1f9', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `beige` | `lime-50` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#e9f3e2', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `lightslategray` | `stone` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#999999', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `bisque` | `brown-100` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#efe0cc', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `lightslategrey` | `stone` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#999999', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `blanchedalmond` | `orange-50` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#feefc3', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `lightsteelblue` | `sky` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#d2dce9', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `blueviolet` | `indigo-700` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#8453f9', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `lightyellow` | `yellow-25` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#ffffa5', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `burlywood` | `brown-200` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#dec09c', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `limegreen` | `green-400` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#39b63b', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `cadetblue` | `cyan-500` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#19a4b7', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `linen` | `brown-25` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#f6ecdf', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `chartreuse` | `lime-400` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#6fae33', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `maroon` | `red-900` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#8f010e', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `chocolate` | `orange-700` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#d55500', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `mediumaquamarine` | `teal-300` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#71c3c0', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `coral` | `red-300` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#ff7d61', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `mediumblue` | `blue-800` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#1666c2', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `cornflowerblue` | `blue-500` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#3b9bff', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `mediumorchid` | `purple-700` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#b351d5', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `cornsilk` | `orange-25` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#fff1c7', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `mediumpurple` | `indigo-500` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#a56dff', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `crimson` | `red-700` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#ce080c', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `mediumseagreen` | `green-500` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#00ae17', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `darkblue` | `blue-900` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#0652ab', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `mediumslateblue` | `indigo-700` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#8453f9', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `darkcyan` | `teal-700` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#008e8c', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `mediumspringgreen` | `green-300` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#74c971', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `darkgoldenrod` | `brown-400` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#b77a2c', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `mediumturquoise` | `teal-300` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#71c3c0', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `darkgray` | `dark-grey` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#666666', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `mediumvioletred` | `pink-800` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#b7355b', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `darkgreen` | `green-900` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#006f0a', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `midnightblue` | `midnight` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#2c4670', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `darkgrey` | `dark-grey` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#666666', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `mintcream` | `teal-25` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#e2f5f4', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `darkkhaki` | `olive` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#8a8f2a', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `mistyrose` | `red-50` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#ffe9e1', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `darkmagenta` | `purple-900` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#7f3897', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `moccasin` | `orange-100` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#fbe7b4', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `darkolivegreen` | `lime-900` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#3b6a00', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `navajowhite` | `orange-100` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#fbe7b4', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `darkorange` | `orange` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#fe8a2b', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `navy` | `blue-900` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#0652ab', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `darkorchid` | `purple-800` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#9643b3', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `oldlace` | `brown-25` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#f6ecdf', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `darkred` | `red-900` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#8f010e', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `olivedrab` | `lime-700` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#518e00', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `darksalmon` | `red-300` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#ff7d61', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `orangered` | `red-400` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#fd422a', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `darkseagreen` | `green-300` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#74c971', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `orchid` | `purple-400` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#da74ff', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `darkslateblue` | `midnight` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#2c4670', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `palegoldenrod` | `orange-100` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#fbe7b4', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `darkslategray` | `charcoal` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#333333', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `palegreen` | `green-100` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#d8efd6', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `darkslategrey` | `charcoal` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#333333', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `paleturquoise` | `teal-100` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#d2eeec', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `darkturquoise` | `teal-500` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#00a7a4', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `palevioletred` | `pink-600` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#f1517e', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `darkviolet` | `purple` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#a219e6', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `papayawhip` | `orange-50` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#feefc3', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `deeppink` | `pink-500` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#fc5785', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `peachpuff` | `red-100` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#ffdcd0', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `deepskyblue` | `blue-400` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#42a8fe', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `peru` | `brown-400` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#b77a2c', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `dimgray` | `slate` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#555555', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `pink` | `pink-200` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#ffbcc7', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `dimgrey` | `slate` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#555555', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `plum` | `purple-200` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#edc1ff', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `dodgerblue` | `blue-600` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#3592f5', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `powderblue` | `cyan-100` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#c6f6f7', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `firebrick` | `red-800` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#ab030f', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `rebeccapurple` | `#663399` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#663399', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `floralwhite` | `orange-25` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#fff1c7', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `rosybrown` | `brown-300` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#c99a63', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `forestgreen` | `green-700` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#009512', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `royalblue` | `blue-700` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#277ede', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `fuchsia` | `magenta` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#fb5cfb', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `saddlebrown` | `brown-700` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#8a570a', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `gainsboro` | `ash` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#e6e6e6', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `salmon` | `red-300` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#ff7d61', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `ghostwhite` | `indigo-25` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#f0edff', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `sandybrown` | `orange-300` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#f2a450', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `gold` | `yellow-700` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#f5cf00', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `seagreen` | `green-800` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#00800e', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `goldenrod` | `yellow-900` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#e3aa00', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `seashell` | `red-25` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#ffece5', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `gray` | `grey` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#a6a6a6', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `sienna` | `brown-600` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#a56604', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `greenyellow` | `lime-300` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#92c26c', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `silver` | `#c0c0c0` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#c0c0c0', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `honeydew` | `green-25` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#e9f6e8', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `skyblue` | `blue-300` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#64c4fc', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `hotpink` | `pink-400` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#ff6a8f', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `slateblue` | `indigo` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#6633cc', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `indianred` | `pink-700` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#d6446e', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `slategray` | `graphite` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#777777', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `ivory` | `orange-25` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#fff1c7', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `slategrey` | `graphite` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#777777', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `khaki` | `yellow-200` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#fdf883', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `springgreen` | `green-300` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#74c971', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `lavender` | `indigo-100` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#e8e2ff', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `steelblue` | `blue-800` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#1666c2', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `lavenderblush` | `pink-25` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#ffecee', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `tan` | `brown-200` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#dec09c', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `lawngreen` | `lime-400` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#6fae33', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `thistle` | `purple-100` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#f4e1fd', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `lemonchiffon` | `yellow-50` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#fffea3', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `tomato` | `red-400` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#fd422a', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `lightblue` | `cyan-200` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#9edfe3', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `turquoise` | `teal` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#17cfcf', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `lightcoral` | `pink-300` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#ff91a8', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `violet` | `purple-300` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#e399ff', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `lightcyan` | `cyan-25` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#d5fefe', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `wheat` | `brown-100` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#efe0cc', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `lightgoldenrodyellow` | `yellow-50` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#fffea3', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `whitesmoke` | `mist` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#f3f3f3', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `lightgray` | `light-grey` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#d4d5d2', border: '1px solid #ccc', borderRadius: '3px'}}></div> | `yellowgreen` | `lime-300` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#92c26c', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `lightgreen` | `green-200` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#acdea8', border: '1px solid #ccc', borderRadius: '3px'}}></div> |  | |  |

#### Color scales

A shade of a scale is the name of the scale, `-` and a number from 0 to
1000: 0 is the lightest shade, 500 the middle one, 1000 the darkest. A
number over 1000 is read as 1000. The table shows the usual steps; any
number between them is a shade too.

```epsil
[color("blue-50").hex, color("blue-500").hex, color("blue-950").hex]
// ➔ ["#dffafe","#3b9bff","#014ca5"]
```

A shade is not always the color of the same name: `red` is `#d7170b`, about
`red-700`, and `red-500` is `#f91100`. A name with no scale has no shades:

```epsil
color("grey-500")
// ➔ error: Expected `color`, got `"grey-500"`
```

| Scale | 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `pink` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#ffe9ec', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#ffdfe3', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#ffbcc7', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#ff91a8', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#ff6a8f', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#fc5785', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#f1517e', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#d6446e', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#b7355b', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#9e284c', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#972448', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `red` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#ffe9e1', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#ffdcd0', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#ffb39c', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#ff7d61', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#fd422a', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#f91100', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#ec0e05', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#ce080c', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#ab030f', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#8f010e', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#86000d', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `brown` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#f5e9db', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#efe0cc', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#dec09c', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#c99a63', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#b77a2c', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#b06c00', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#a56604', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#8a570a', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#6c460e', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#55380f', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#4e340f', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `orange` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#feefc3', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#fbe7b4', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#f6ca86', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#f2a450', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#ee8120', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#ec7100', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#e56900', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#d55500', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#c13c00', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#af2600', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#aa1e00', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `yellow` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#fffea3', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#fefd9c', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#fdf883', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#fdf15e', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#fdec31', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#fde900', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#fbe100', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#f5cf00', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#ecba00', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#e3aa00', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#e0a500', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `lime` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#e9f3e2', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#deedd3', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#bcdaa5', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#92c26c', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#6fae33', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#60a600', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#5c9f00', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#518e00', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#457a00', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#3b6a00', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#386500', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `green` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#e5f4e4', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#d8efd6', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#acdea8', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#74c971', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#39b63b', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#00ae17', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#00a615', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#009512', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#00800e', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#006f0a', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#006a09', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `teal` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#def4f3', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#d2eeec', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#a7dad8', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#71c3c0', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#38afac', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#00a7a4', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#00a09d', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#008e8c', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#007a78', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#006968', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#006463', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `cyan` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#d2fcfd', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#c6f6f7', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#9edfe3', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#6cc4ce', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#3aaebe', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#19a4b7', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#169db0', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#108ea0', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#087b8c', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#026c7d', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#006878', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `blue` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#dffafe', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#cff5fc', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#9ce1f9', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#64c4fc', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#42a8fe', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#3b9bff', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#3592f5', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#277ede', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#1666c2', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#0652ab', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#014ca5', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `indigo` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#eeebff', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#e8e2ff', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#d3c3ff', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#bc9eff', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#ac7cff', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#a56dff', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#9b65fd', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#8453f9', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#6739f3', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#501bed', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#490aeb', border: '1px solid #ccc', borderRadius: '3px'}}></div> |
| `purple` | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#f6eafb', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#f4e1fd', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#edc1ff', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#e399ff', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#da74ff', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#d663ff', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#cb5ef2', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#b351d5', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#9643b3', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#7f3897', border: '1px solid #ccc', borderRadius: '3px'}}></div> | <div style={{display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#78348f', border: '1px solid #ccc', borderRadius: '3px'}}></div> |

<MathJson name="Color">

`["Color", string]`. The result is an `Rgb`, `Hsl`, `Oklch` or `Oklab`
expression, in the space of the string.

```json example
["Color", "'#f00'"]
// ➔ ["Rgb", 1, 0, 0]
["Color", "'rgba(255, 0, 0, 0.5)'"]
// ➔ ["Rgb", 1, 0, 0, 0.502]
["Color", "'red'"]
// ➔ ["Rgb", 0.843, 0.09, 0.043]
["Color", "'hsl(0, 100%, 50%)'"]
// ➔ ["Hsl", 0, 1, 0.5]
```

</MathJson>

### colorContrast

MathJSON `ColorContrast` · `(background: color | string | tuple, foreground: color | string | tuple) -> number`

- `background` — The background color: a color head, a CSS color string or a tuple of sRGB channels in [0, 1]; APCA is not symmetric, so dark text on a light background gives a positive contrast and light text on a dark one a negative contrast. Sample: `"#ffffff"`.
- `foreground` — The text color, in the same spellings. Sample: `"#000000"`.

APCA contrast ratio between two colors

```epsil
colorContrast("#ffffff", "#000000")
// ➔ 1.0604067321268862
```

```epsil
colorContrast("#000000", "#ffffff")
// ➔ -1.0788473318309848
```

### colorDelta

`(color | string | tuple, color | string | tuple) -> number`

- argument 1 — The first color: a color head, a CSS color string or a tuple of sRGB channels in [0, 1]. Sample: `rgb(1, 0, 0)`.
- argument 2 — The second color; the result is 0 for the same color and about 1 between white and black. Sample: `rgb(0.9, 0, 0)`.

Perceptual color difference (ΔE_OK) between two colors

```epsil
colorDelta(rgb(1, 0, 0), rgb(0.9, 0, 0))
// ➔ 0.05197810440998347
```

```epsil
colorDelta("#ffffff", "#000000")
// ➔ 0.9999999934735466
```

<MathJson name="ColorDelta" latex={["\\operatorname{colorDelta}"]} />

### colorFromColorspace

`(channels: color | tuple, space: string) -> color`

- `channels` — Three channel values in the order of the space, and an optional alpha in [0, 1]; the channels of a color head are read as they are, ignoring its own space. Sample: `(120, 1, 0.5)`.
- `space` — The color space of the channels: "rgb", "hsl", "hsv", "oklab" (or "lab") or "oklch", in any case; another name is an `expected-value` error. Sample: `"hsl"`.

Build a color from channel values in a named color space. The result is a color on every route — the color head of the named space when evaluated, the target's color value when compiled. To read the channels back out, call ColorToColorspace(color, space)

```epsil
colorFromColorspace((120, 1, 0.5), "hsl")
// ➔ Hsl(120, 1, 0.5)
```

```epsil
colorFromColorspace((0.7, 0.15, 30, 0.5), "oklch")
// ➔ Oklch(0.7, 0.15, 30, 0.5)
```

The result is the color of the named space: `rgb`, `hsl`, `hsv`, `oklch` or
`oklab`, with an alpha when the tuple has a fourth component. The color
space names are those of [`colorToColorspace`](#colortocolorspace).

```epsil
colorFromColorspace((0, 1, 0.5), "hsl")
// ➔ Hsl(0, 1, 0.5)
[asRgb(colorFromColorspace((0, 1, 0.5), "hsl")), colorFromColorspace((1, 0, 0, 0.5), "rgb")]
// ➔ [Rgb(1, 0, 0),Rgb(1, 0, 0, 0.5)]
```

<MathJson name="ColorFromColorspace">

`["ColorFromColorspace", components, space]`. The result is an `Rgb`,
`Hsl`, `Hsv`, `Oklch` or `Oklab` expression.

```json example
["ColorFromColorspace", ["Tuple", 0, 1, 0.5], "'hsl'"]
// ➔ ["Hsl", 0, 1, 0.5]
["AsRgb", ["ColorFromColorspace", ["Tuple", 0, 1, 0.5], "'hsl'"]]
// ➔ ["Rgb", 1, 0, 0]
```

</MathJson>

### colorMatches

MathJSON `ColorMatches` · `(color: color, other: color, tolerance: number) -> boolean`

- `color` — The first color. Sample: `rgb(1, 0, 0)`.
- `other` — The second color. Sample: `hsl(0, 1, 0.5)`.
- `tolerance` — The largest difference of an sRGB channel (on the scale of 0 to 1) or of the alpha between the two colors; one step of an 8-bit channel is 1/255. Sample: `0.01`.

Whether two colors are the same within a tolerance: True when each sRGB channel and the alpha of the two colors differ by at most the tolerance, whatever color space each color is written in. A color with no alpha has the alpha 1. A color with a NaN channel matches no color. `a == b` is this test with a tolerance of 1e-6. For a perceptual distance, use `colorDelta`

```epsil
colorMatches(rgb(1, 0, 0), hsl(0, 1, 0.5), 0.01)
// ➔ true
```

```epsil
colorMatches(rgb(1, 0, 0), rgb(0.9, 0, 0), 0.05)
// ➔ false
```

### colorMix

MathJSON `ColorMix` · `(a: color | string | tuple, b: color | string | tuple, ratio: number?) -> color`

- `a` — The first color: a color head, a CSS color string or a tuple of sRGB channels in [0, 1]. Sample: `"#ff0000"`.
- `b` — The second color, in the same spellings. Sample: `"#0000ff"`.
- `ratio` — The weight of the second color, from 0 (the first color) to 1 (the second color), clamped into that range; 0.5 when omitted. Sample: `0.25`.

Mix two colors in OKLCh space

```epsil
colorMix("#ff0000", "#0000ff")
// ➔ Oklch(0.5399845394999472, 0.28544883970037904, 326.6429529151988)
```

```epsil
colorMix("#ff0000", "#0000ff", 0.25)
// ➔ Oklch(0.5839699500572493, 0.2715660737182679, 357.9384190537707)
```

### colorToColorspace

`(color: color | string | tuple, space: string) -> tuple`

- `color` — The color: a color head, a CSS color string or a tuple of sRGB channels in [0, 1]. Sample: `rgb(1, 0.5, 0)`.
- `space` — The target color space: "rgb", "hsl", "hsv", "oklab" (or "lab") or "oklch", in any case; another name is an `expected-value` error. Sample: `"hsl"`.

Convert a color to components in a target color space

```epsil
colorToColorspace(rgb(1, 0.5, 0), "hsl")
// ➔ (30, 1, 0.5)
```

```epsil
colorToColorspace(oklab(0.7, 0.1, 0.1), "oklch")
// ➔ (0.7, 0.14142135623730953, 45)
```

The color space is `"rgb"`, `"hsl"`, `"hsv"`, `"oklch"` or `"oklab"`
(`"lab"` is the same as `"oklab"`); case is ignored. The color is a color
value, a color string or a tuple of sRGB channels. The result is a tuple,
with a fourth component for an alpha other than 1.

```epsil
[colorToColorspace("#f00", "hsl"), colorToColorspace("#f00", "hsv")]
// ➔ [(0, 1, 0.5),(0, 1, 1)]
colorToColorspace("#f00", "oklab")
// ➔ (0.6279553606145515, 0.22486306106597417, 0.12584629853073503)
```

An sRGB channel outside [0, 1] is extended sRGB: it describes a color
outside the sRGB gamut, which a Display-P3 display can show. The
conversions among `rgb`, `oklab` and `oklch` keep it:

```epsil
let c = colorToColorspace(rgb(1.2, 0, 0), "oklch")
asRgb(colorFromColorspace(c, "oklch"))
// ➔ Rgb(1.2000000000000004, 0, 0)
```

HSV and HSL describe only the sRGB gamut. Their saturation, value and
lightness are clamped to [0, 1], and an infinite one reads as its bound. An
extended sRGB color is first mapped into the sRGB gamut, as
[`gamutMap`](#gamutmap) maps it: the OKLCh chroma is reduced at constant
lightness and hue. The channels are not clipped one by one, so the HSL hue
of `rgb(1.2, 0, 0)` is not 0:

```epsil
colorToColorspace(rgb(1.2, 0, 0), "hsl")
// ➔ (6.455435134724467, 1, 0.6695605539773027)
colorToColorspace(hsl(0, oo, 0.5), "rgb")
// ➔ (1, 0, 0)
```

A `NaN` channel, an infinite hue, and an infinite sRGB, OKLab or OKLCh
channel are an `incompatible-type` error. An unknown color space is an
`expected-value` error.

<MathJson name="ColorToColorspace">

`["ColorToColorspace", color, space]`. The result is a `Tuple`.

```json example
["ColorToColorspace", "'#f00'", "'hsl'"]
// ➔ ["Tuple", 0, 1, 0.5]
```

</MathJson>

### colorToString

MathJSON `ColorToString` · `(color: color | string | tuple, format: string?) -> string`

- `color` — The color: a color head, a CSS color string or a tuple of sRGB channels in [0, 1]. Sample: `rgb(1, 0.5, 0)`.
- `format` — The output format, "hex" when omitted: "hex", "rgb", "hsl", "oklch", "srgb" or "display-p3", in any case; another name is an `expected-value` error. Sample: `"hsl"`.

Convert a color to a string in the specified format: "hex" (the default), "rgb", "hsl", "oklch", "srgb" (the same as "hex") or "display-p3" (the CSS spelling `color(display-p3 r g b)`). The hex, rgb, hsl and srgb formats map the color into the sRGB gamut, and display-p3 maps it into the Display-P3 gamut, with the CSS Color 4 gamut mapping: the OKLCh chroma is reduced at constant lightness and hue. The channels are not clipped one by one. The oklch format has no gamut and is not mapped

```epsil
colorToString(rgb(1, 0.5, 0))
// ➔ "#ff8000"
```

```epsil
colorToString(oklch(0.7, 0.15, 30), "oklch")
// ➔ "oklch(0.7 0.15 30)"
```

### colorUpdate

MathJSON `ColorUpdate` · `(color: color, channels: dictionary) -> color`

- `color` — The color to copy. Sample: `rgb(1, 0, 0)`.
- `channels` — The channels to replace and their values: `{l -> 0.8}`, `{r -> 0, b -> 1}`, `{alpha -> 0.5}`. Sample: `{l -> 0.8}`.

A copy of a color with some channels replaced. The keys of the dictionary are of one model: `r`, `g`, `b` (sRGB, the result is an Rgb color) or `l`, `c`, `h` (OKLCh, the result is an Oklch color); `alpha` goes with either, or alone, and then the result is in the color space of the color. Keys of the two models together are an `expected-value` error, a key that is not a channel is an `unknown-field` error, and a value that is not a number is an `incompatible-type` error

```epsil
colorUpdate(rgb(1, 0, 0), {l -> 0.8})
// ➔ Oklch(0.8, 0.25768330773615683, 29.2338851923426)
```

```epsil
colorUpdate(rgb(1, 0, 0), {alpha -> 0.5})
// ➔ Rgb(1, 0, 0, 0.5)
```

### colormap

`(string, number?) -> color | list<color>`

- argument 1 — The name of the palette, such as "viridis", "tableau10" or "tycho11"; an unknown name is an `expected-value` error. Sample: `"viridis"`.
- argument 2 — An integer n from 2 to 10000 gives a list of n colors (a larger n stays unevaluated); any other number is a position in [0, 1], clamped, and gives one color (1 is the last color, not a count). Sample: `0.5`.

Sample colors from a named palette. With no second argument, the colors of the palette. With an integer n &gt;= 2, a list of n colors. With a number t in [0, 1] (clamped), the color at position t. The result type is `color` or `list<color>` when the selector determines which form applies. Otherwise it includes both. A sequential or diverging palette is a gradient: n gives n evenly spaced samples, and t an interpolated color. A categorical palette (such as "tycho11" or "tableau10") is a list of distinct colors and is never interpolated: n gives its first n colors, repeated from the start past the length of the palette, and t the nearest color, the color at index round(t × (length − 1))

```epsil
colormap("viridis", 0.5)
// ➔ Oklch(0.5953489984141304, 0.09460305103214128, 191.23555350205825)
```

```epsil
colormap("tableau10", 3)
// ➔ [Oklch(0.5492406836799802, 0.12380974317992, 244.60325596315428),Oklch(0.7306522245131786, 0.18510803457288688, 51.88404768505323),Oklch(0.6192883551551218, 0.18397372537450857, 142.94995785173705)]
```

- With only a name, the result is the list of the colors of the palette.
- With an integer `n` of 2 or more, it is a list of `n` colors. For a
  sequential or a diverging palette, they are at evenly spaced positions,
  from the first color of the palette to the last. For a categorical
  palette, they are its first `n` colors; when `n` is larger than the
  palette, its colors repeat from the start.
- With a number `t` between 0 and 1, it is the color at position `t`. A
  position below 0 is read as 0, and one above 1 as 1.

In a sequential or a diverging palette, a position between two colors of
the palette gives a color interpolated in OKLCh. A categorical palette is
not interpolated: a position gives the nearest color of the palette, the
one at index `round(t × (n − 1))` (counting from 0) in a palette of `n`
colors.

```epsil
map(colorToString, colormap("viridis", 3))
// ➔ ["#440154","#21918d","#fde725"]
colorToString(colormap("viridis", 0.5))
// ➔ "#21918d"
map(colorToString, colormap("tycho11", 3))
// ➔ ["#4e79a7","#f28e2b","#59a14f"]
[colorToString(colormap("tycho11", 0.05)), colorToString(colormap("tycho11", 0.5))]
// ➔ ["#f28e2b","#9c755f"]
count(colormap("tycho11"))
// ➔ 11
colorToString(colormap("tycho11", 12)[12])
// ➔ "#4e79a7"
```

An unknown palette name is an `expected-value` error. A request for more
than 10,000 colors stays unevaluated.

#### Available palettes

##### Sequential

These palettes are perceptually uniform, for ordered data. Each one also has
a `-reversed` variant (`viridis-reversed`).

| Name | |
| :--- | :--- |
| `viridis` | <div style={{display: 'inline-block', width: '300px', height: '32px', borderRadius: '4px', verticalAlign: 'middle', background: 'linear-gradient(to right, #440154, #482475, #414487, #355f8d, #2a788e, #21908d, #22a884, #42be71, #7ad151, #bddf26, #fde725)'}} /> |
| `inferno` | <div style={{display: 'inline-block', width: '300px', height: '32px', borderRadius: '4px', verticalAlign: 'middle', background: 'linear-gradient(to right, #000004, #1b0c41, #4a0c6b, #781c6d, #a52c60, #cf4446, #ed6925, #fb9b06, #f7d13d, #fcffa4)'}} /> |
| `magma` | <div style={{display: 'inline-block', width: '300px', height: '32px', borderRadius: '4px', verticalAlign: 'middle', background: 'linear-gradient(to right, #000004, #1c1044, #491078, #792282, #a3307e, #cd4071, #f1605d, #fd9668, #fde3a5, #fcfdbf)'}} /> |
| `plasma` | <div style={{display: 'inline-block', width: '300px', height: '32px', borderRadius: '4px', verticalAlign: 'middle', background: 'linear-gradient(to right, #0d0887, #4b03a1, #7d03a8, #a41e9a, #c43e7f, #df6263, #f58c46, #fbbe23, #f0f921)'}} /> |
| `turbo` | <div style={{display: 'inline-block', width: '300px', height: '32px', borderRadius: '4px', verticalAlign: 'middle', background: 'linear-gradient(to right, #30123b, #434eba, #4687fb, #22c5e2, #18e0bd, #65fd69, #acfb38, #e7d739, #fd8d27, #a41301, #7a0403)'}} /> |
| `cividis` | <div style={{display: 'inline-block', width: '300px', height: '32px', borderRadius: '4px', verticalAlign: 'middle', background: 'linear-gradient(to right, #00204d, #00336f, #31446b, #545a6c, #757575, #979178, #bbae6f, #d7c463, #f6dd4d, #ffea46)'}} /> |
| `rocket` | <div style={{display: 'inline-block', width: '300px', height: '32px', borderRadius: '4px', verticalAlign: 'middle', background: 'linear-gradient(to right, #03051a, #31183b, #591e50, #821e5a, #ab185a, #d11f4c, #ef5640, #f6a67e, #faebdd)'}} /> |
| `mako` | <div style={{display: 'inline-block', width: '300px', height: '32px', borderRadius: '4px', verticalAlign: 'middle', background: 'linear-gradient(to right, #0b0405, #211423, #342447, #3b2e5d, #403b78, #414488, #3d5296, #366fa0, #3490a8, #3bafad)'}} /> |
| `grey` | <div style={{display: 'inline-block', width: '300px', height: '32px', borderRadius: '4px', verticalAlign: 'middle', background: 'linear-gradient(to right, #000000, #ffffff)'}} /> |
| `cmocean-phase` | <div style={{display: 'inline-block', width: '300px', height: '32px', borderRadius: '4px', verticalAlign: 'middle', background: 'linear-gradient(to right, #a8780d, #c75f35, #db4066, #dc25ad, #c041e5, #9168f4, #5285dc, #2093ac, #0c987c, #409839, #8b860d, #9b7f0d)'}} /> |

##### Diverging

These palettes are symmetric around a neutral midpoint. Each one also has a
`-reversed` variant (`roma-reversed`).

| Name | |
| :--- | :--- |
| `roma` | <div style={{display: 'inline-block', width: '300px', height: '32px', borderRadius: '4px', verticalAlign: 'middle', background: 'linear-gradient(to right, #033198, #81d7d7, #ffffff, #d2d17e, #7e1700)'}} /> |
| `rdbu` | <div style={{display: 'inline-block', width: '300px', height: '32px', borderRadius: '4px', verticalAlign: 'middle', background: 'linear-gradient(to right, #053061, #2166ac, #4393c3, #92c5de, #d1e5f0, #f7f7f7, #fddbc7, #f4a582, #d6604d, #b2182b, #67001f)'}} /> |
| `coolwarm` | <div style={{display: 'inline-block', width: '300px', height: '32px', borderRadius: '4px', verticalAlign: 'middle', background: 'linear-gradient(to right, #3b4cc0, #6788ee, #9abbff, #c9d8ef, #edd1d2, #f7a789, #e26952, #b40426)'}} /> |
| `vik` | <div style={{display: 'inline-block', width: '300px', height: '32px', borderRadius: '4px', verticalAlign: 'middle', background: 'linear-gradient(to right, #0b3c78, #9bc7e4, #f7f7f7, #e88fa0, #5a0c2e)'}} /> |
| `broc` | <div style={{display: 'inline-block', width: '300px', height: '32px', borderRadius: '4px', verticalAlign: 'middle', background: 'linear-gradient(to right, #2c557f, #b5cfe3, #f7f7f7, #e4b0b0, #6b1a2b)'}} /> |

##### Categorical

These palettes are for discrete categories with no order. They have no
`-reversed` variant, and `colormap` does not interpolate them.

| Name | |
| :--- | :--- |
| `tycho11` | <div style={{display: 'inline-block', verticalAlign: 'middle'}}>{['#4e79a7', '#f28e2b', '#59a14f', '#e15759', '#b07aa1', '#9c755f', '#ff9da7', '#edc948', '#76b7b2', '#6b8fd6', '#c07bc4'].map(c => <div key={c} style={{display: 'inline-block', width: '27px', height: '32px', backgroundColor: c}} />)}<br/><small>Default categorical palette. Provides very good perceptual separation for up to 8 colors.</small></div> |
| `tycho-dark11` | <div style={{display: 'inline-block', verticalAlign: 'middle'}}>{['#78a6d9', '#ffae54', '#7ddc7a', '#ff7a7a', '#d29be0', '#c49a84', '#ffb3bf', '#ffe066', '#7fd6d0', '#8fb4ff', '#e199eb'].map(c => <div key={c} style={{display: 'inline-block', width: '27px', height: '32px', backgroundColor: c}} />)}<br/><small>A variant of Tycho 11 optimized for dark backgrounds.</small></div> |
| `tycho-robust11` | <div style={{display: 'inline-block', verticalAlign: 'middle'}}>{['#4e79a7', '#f28e2b', '#2ca58d', '#d13a3c', '#b07aa1', '#9c755f', '#ff9da7', '#e3c13b', '#5fb8b2', '#6b8fd6', '#c07bc4'].map(c => <div key={c} style={{display: 'inline-block', width: '27px', height: '32px', backgroundColor: c}} />)}<br/><small>Reinforced variant that improves separability under color vision deficiency and low-contrast environments.</small></div> |
| `tycho-soft11` | <div style={{display: 'inline-block', verticalAlign: 'middle'}}>{['#8fb1d4', '#f6b878', '#8ecf86', '#f08a8b', '#d3a9cc', '#c3a492', '#ffc6cc', '#f3e08a', '#a8d8d4', '#a9c0ea', '#e0b4e4'].map(c => <div key={c} style={{display: 'inline-block', width: '27px', height: '32px', backgroundColor: c}} />)}<br/><small>Low-contrast palette with soft tones, for filled areas and dashboards. Less suitable for thin lines.</small></div> |
| `tycho-soft-dark11` | <div style={{display: 'inline-block', verticalAlign: 'middle'}}>{['#78a6d9', '#ffae54', '#7ddc7a', '#ff7a7a', '#d29be0', '#c49a84', '#ffb3bf', '#ffe066', '#7fd6d0', '#8fb4ff', '#e199eb'].map(c => <div key={c} style={{display: 'inline-block', width: '27px', height: '32px', backgroundColor: c}} />)}<br/><small>Soft-contrast palette for charcoal backgrounds, for both lines and filled surfaces.</small></div> |
| `tycho-bold11` | <div style={{display: 'inline-block', verticalAlign: 'middle'}}>{['#2f6fb0', '#ff7a00', '#2fa23a', '#e02f2f', '#9b4db5', '#7f4f38', '#ff6f86', '#f2c200', '#2daaa3', '#4c79e0', '#b84ac6'].map(c => <div key={c} style={{display: 'inline-block', width: '27px', height: '32px', backgroundColor: c}} />)}<br/><small>High-contrast palette with strong separation, for thin lines and dense line charts.</small></div> |
| `tycho-bold-dark11` | <div style={{display: 'inline-block', verticalAlign: 'middle'}}>{['#4f93ff', '#ff8c1a', '#33c94a', '#ff4f4f', '#b86bff', '#a86a4a', '#ff7f9e', '#ffd400', '#2ec9c1', '#6f9bff', '#cc5bd9'].map(c => <div key={c} style={{display: 'inline-block', width: '27px', height: '32px', backgroundColor: c}} />)}<br/><small>High-contrast palette for dark backgrounds, for thin strokes.</small></div> |
| `tableau10` | <div style={{display: 'inline-block', verticalAlign: 'middle'}}>{['#1f77b4', '#ff7f0e', '#2ca02c', '#d62728', '#9467bd', '#8c564b', '#e377c2', '#7f7f7f', '#bcbd22', '#17becf'].map(c => <div key={c} style={{display: 'inline-block', width: '30px', height: '32px', backgroundColor: c}} />)}<br/><small>The Tableau 10 palette, also the default of Matplotlib.</small></div> |
| `mathematica10` | <div style={{display: 'inline-block', verticalAlign: 'middle'}}>{['#5E81B5', '#E19C24', '#8FB131', '#EB6235', '#8778B3', '#C56E1A', '#5E9EC9', '#B23A3A', '#4C9F70', '#C979B7'].map(c => <div key={c} style={{display: 'inline-block', width: '30px', height: '32px', backgroundColor: c}} />)}<br/><small>Palette inspired by the default colors of Wolfram Mathematica.</small></div> |
| `cupertino10` | <div style={{display: 'inline-block', verticalAlign: 'middle'}}>{['#007AFF', '#FF9500', '#34C759', '#FF3B30', '#AF52DE', '#FF2D55', '#30B0C7', '#5856D6', '#A2845E', '#32ADE6', '#00C7BE'].map(c => <div key={c} style={{display: 'inline-block', width: '27px', height: '32px', backgroundColor: c}} />)}<br/><small>Apple system palette for light appearance (11 colors).</small></div> |
| `cupertino-dark10` | <div style={{display: 'inline-block', verticalAlign: 'middle'}}>{['#0A84FF', '#FF9F0A', '#30D158', '#FF453A', '#BF5AF2', '#FF375F', '#40C8E0', '#5E5CE6', '#AC8E68', '#64D2FF', '#00D1C1'].map(c => <div key={c} style={{display: 'inline-block', width: '27px', height: '32px', backgroundColor: c}} />)}<br/><small>Apple system palette for dark appearance (11 colors).</small></div> |
| `kelly22` | <div style={{display: 'inline-block', verticalAlign: 'middle'}}>{['#fdfdfd', '#1d1d1d', '#ebce2b', '#702c8c', '#db6917', '#96cde6', '#ba1c30', '#c0bd7f', '#7f7e80', '#5fa641', '#d485b2', '#4277b6', '#df8461', '#463397', '#e1a11a', '#91218c', '#e8e948', '#7e1510', '#92ae31', '#6f340d', '#d32b1e', '#2b3514'].map(c => <div key={c} style={{display: 'inline-block', width: '13.6px', height: '32px', backgroundColor: c}} />)}<br/><small>22 colors of maximum contrast, for data with many categories.</small></div> |
| `spectrum12` | <div style={{display: 'inline-block', verticalAlign: 'middle'}}>{['#4148cc', '#db3c80', '#12b5b0', '#ff8c14', '#848aff', '#78e16e', '#1e78f0', '#ebcd00', '#beeb3c', '#7828d2', '#cd5f00', '#00915f'].map(c => <div key={c} style={{display: 'inline-block', width: '25px', height: '32px', backgroundColor: c}} />)}<br/><small>12 colors across the visible spectrum.</small></div> |

<MathJson name="Colormap">

`["Colormap", name]`, `["Colormap", name, n]`, `["Colormap", name, t]`.
The name is a string.

```json example
["Colormap", "'viridis'", 5]
["Colormap", "'viridis'", 0.5]
```

</MathJson>

### contrastingColor

MathJSON `ContrastingColor` · `(background: color | string | tuple, a: (color | string | tuple)?, b: (color | string | tuple)?) -> color`

- `background` — The background color: a color head, a CSS color string or a tuple of sRGB channels in [0, 1]. Sample: `"#000080"`.
- `a` — The first candidate foreground color; it is used only with `b`, and without both candidates the result is white or black. Sample: `"#ffd700"`.
- `b` — The second candidate foreground color; on equal contrast the first candidate wins. Sample: `"#800080"`.

Choose the foreground color with better APCA contrast against a background, answered as given: the interpreter keeps the color head the candidate was written with, and a compiled target answers the same color in its canonical form

```epsil
contrastingColor("#000080")
// ➔ Rgb(1, 1, 1)
```

```epsil
contrastingColor("#000080", "#ffd700", "#800080")
// ➔ Rgb(1, 0.8431372549019608, 0)
```

### gamutMap

MathJSON `GamutMap` · `(color: color | string | tuple, gamut: string?) -> color`

- `color` — The color to map: a color head, a CSS color string or a tuple of sRGB channels in [0, 1]. Sample: `oklch(0.7, 0.4, 30)`.
- `gamut` — The target gamut, "srgb" when omitted, or "display-p3", in any case; another name is an `expected-value` error. Sample: `"display-p3"`.

Map a color into a target gamut, "srgb" (the default) or "display-p3", with the CSS Color 4 gamut-mapping algorithm: the OKLCh chroma is reduced, at constant lightness and hue, until the color is inside the gamut or until clipping each channel changes the color by less than a just noticeable difference (ΔE_OK 0.02). A lightness of 1 or more gives white, and 0 or less gives black. A color already inside the gamut is returned unchanged. The result is an Rgb color, in sRGB coordinates also for "display-p3": its channels are in [0, 1] for "srgb", and for "display-p3" they can be outside [0, 1] (extended sRGB) for a color that is inside the Display-P3 gamut but outside the sRGB gamut. Color values themselves have no gamut: only this operator and the string output map a color

```epsil
gamutMap(oklch(0.7, 0.4, 30))
// ➔ Rgb(1, 0.3451350864103807, 0.26457522622474827)
```

```epsil
gamutMap(oklch(0.7, 0.4, 30), "display-p3")
// ➔ Rgb(1.0872362010596204, 0.17872507792896167, 0.09415278671783497)
```

### hsl

`(h: broadcastable<nan | real | signed_infinity>, s: broadcastable<nan | real | signed_infinity>, l: broadcastable<nan | real | signed_infinity>, alpha: broadcastable<nan | real | signed_infinity>?) -> color`

- `h` — The hue, in degrees, read modulo 360. Sample: `120`.
- `s` — The saturation, from 0 to 1; a value outside is clamped. Sample: `1`.
- `l` — The lightness, from 0 (black) to 1 (white); a value outside is clamped. Sample: `0.5`.
- `alpha` — The opacity, from 0 (transparent) to 1 (opaque, the default). Sample: `0.5`.

HSL color (hue degrees, saturation/lightness 0-1, optional alpha)

```epsil
asRgb(hsl(120, 1, 0.5))
// ➔ Rgb(0, 1, 0)
```

<MathJson name="Hsl" latex={["\\operatorname{hsl}"]} />

### hsv

`(h: broadcastable<nan | real | signed_infinity>, s: broadcastable<nan | real | signed_infinity>, v: broadcastable<nan | real | signed_infinity>, alpha: broadcastable<nan | real | signed_infinity>?) -> color`

- `h` — The hue, in degrees, read modulo 360. Sample: `30`.
- `s` — The saturation, from 0 to 1; a value outside is clamped. Sample: `1`.
- `v` — The value (brightness), from 0 to 1; a value outside is clamped. Sample: `1`.
- `alpha` — The opacity, from 0 (transparent) to 1 (opaque, the default). Sample: `0.5`.

HSV color (hue degrees, saturation/value 0-1, optional alpha)

```epsil
asRgb(hsv(30, 1, 1))
// ➔ Rgb(1, 0.5, 0)
```

<MathJson name="Hsv" latex={["\\operatorname{hsv}"]} />

### oklab

`(l: broadcastable<nan | real | signed_infinity>, a: broadcastable<nan | real | signed_infinity>, b: broadcastable<nan | real | signed_infinity>, alpha: broadcastable<nan | real | signed_infinity>?) -> color`

- `l` — The perceptual lightness, from 0 (black) to 1 (white). Sample: `0.7`.
- `a` — The green-red axis, about -0.4 (green) to 0.4 (red). Sample: `0.1`.
- `b` — The blue-yellow axis, about -0.4 (blue) to 0.4 (yellow). Sample: `0.1`.
- `alpha` — The opacity, from 0 (transparent) to 1 (opaque, the default). Sample: `0.5`.

OKLab color (L 0-1, a/b ~ -0.4..0.4, optional alpha)

```epsil
asOklch(oklab(0.7, 0.1, 0.1))
// ➔ Oklch(0.7, 0.14142135623730953, 45)
```

<MathJson name="Oklab" latex={["\\operatorname{oklab}"]} />

### oklch

`(l: broadcastable<nan | real | signed_infinity>, c: broadcastable<nan | real | signed_infinity>, h: broadcastable<nan | real | signed_infinity>, alpha: broadcastable<nan | real | signed_infinity>?) -> color`

- `l` — The perceptual lightness, from 0 (black) to 1 (white). Sample: `0.7`.
- `c` — The chroma, from 0 (gray) to about 0.4. Sample: `0.15`.
- `h` — The hue angle, in degrees. Sample: `30`.
- `alpha` — The opacity, from 0 (transparent) to 1 (opaque, the default). Sample: `0.5`.

OKLCh color (L 0-1, C 0-~0.4, hue degrees, optional alpha)

```epsil
colorToString(oklch(0.7, 0.15, 30))
// ➔ "#ed7665"
```

<MathJson name="Oklch" latex={["\\operatorname{oklch}"]} />

### rgb

`(r: broadcastable<nan | real | signed_infinity>, g: broadcastable<nan | real | signed_infinity>, b: broadcastable<nan | real | signed_infinity>, alpha: broadcastable<nan | real | signed_infinity>?) -> color`

- `r` — The red channel, from 0 to 1; a value outside [0, 1] is extended sRGB and is kept. Sample: `1`.
- `g` — The green channel, from 0 to 1. Sample: `0.5`.
- `b` — The blue channel, from 0 to 1. Sample: `0`.
- `alpha` — The opacity, from 0 (transparent) to 1 (opaque, the default). Sample: `0.5`.

sRGB color (channels 0-1, optional alpha 0-1)

```epsil
rgb(1, 0.5, 0)
// ➔ Rgb(1, 0.5, 0)
```

```epsil
colorToString(rgb(1, 0.5, 0, 0.5))
// ➔ "#ff800080"
```

<MathJson name="Rgb" latex={["\\operatorname{rgb}"]} />

### rgb255

MathJSON `Rgb255` · `(r: broadcastable<nan | real | signed_infinity>, g: broadcastable<nan | real | signed_infinity>, b: broadcastable<nan | real | signed_infinity>, alpha: broadcastable<nan | real | signed_infinity>?) -> color`

- `r` — The red channel, from 0 to 255; a value outside [0, 255] is extended sRGB and is kept. Sample: `255`.
- `g` — The green channel, from 0 to 255. Sample: `128`.
- `b` — The blue channel, from 0 to 255. Sample: `0`.
- `alpha` — The opacity, from 0 (transparent) to 1 (opaque, the default): it is not on the scale of 0 to 255. Sample: `0.5`.

sRGB color with channels on the scale of 0 to 255 (optional alpha 0-1): `rgb255(r, g, b, alpha)` is `rgb(r/255, g/255, b/255, alpha)`

```epsil
rgb255(255, 128, 0)
// ➔ Rgb(1, 128/255, 0)
```

```epsil
colorToString(rgb255(255, 128, 0, 0.5))
// ➔ "#ff800080"
```
