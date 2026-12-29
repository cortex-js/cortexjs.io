---
title: Add a Mathfield to Your Project
slug: /mathfield/guides/integration/
description: "Load MathLive from a CDN or npm, configure fonts and sounds, and create a mathfield in JavaScript."
---

<Intro>
Choose one way to load MathLive. Each browser build registers the
`<math-field>` element, so the same markup works with all three options.
</Intro>

| If you want to… | Start with |
| :--- | :--- |
| Add an editor to a plain HTML page | [A script tag](#using-a-script-tag) |
| Import individual functions directly in the browser | [JavaScript modules](#using-javascript-modules) |
| Build an app with a bundler or TypeScript | [npm](#using-npm) |
| Display a formula without an editor | [Static math](#displaying-non-editable-formulas) |

## Using JavaScript Modules

A module script runs after the browser parses the page. Import the functions
you need from the same URL as the library. This example includes an editable
formula and renders a separate line of static math.

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>MathLive modules</title>
  </head>
  <body>
    <p>Enter an angle in radians. A right angle is \(\frac{\pi}{2}\).</p>
    <math-field aria-label="Angle">\frac{\pi}{4}</math-field>
    <script type="module">
      import { renderMathInDocument } from "https://esm.run/mathlive";
      renderMathInDocument();
    </script>
  </body>
</html>
```

## Using npm

Install MathLive in your application directory.

```bash
npm install mathlive
```

For a bundler that handles CSS and font imports, add these lines to your
browser entry point.

```js
import "mathlive/fonts.css";
import "mathlive";
```

You can now use `<math-field>` in your markup. If you also need the
constructor, replace `import "mathlive"` with
`import { MathfieldElement } from "mathlive"`.

See [React](/mathfield/guides/react/) and [Svelte](/mathfield/guides/svelte/)
for framework examples.

## Using a `<script>` Tag

Add this script to the `<head>` of your page and put the mathfield in the
`<body>`. The classic script exposes the global `MathLive` object and
`MathfieldElement` constructor.

```html
<script defer src="https://cdn.jsdelivr.net/npm/mathlive"></script>
```

```html
<math-field aria-label="Angle">\frac{\pi}{4}</math-field>
```

If your own script runs before the library loads, wait for
`customElements.whenDefined("math-field")` before calling the element's
methods. See the [complete HTML page](/mathfield/guides/getting-started/#vanilla-html-example).

## Checking the Version of the Library

When reporting an issue, include the version loaded by the page. Run this
in the browser console after MathLive loads.

```js
console.log(MathfieldElement.version);
```

## Library Files

For a self-hosted app, look in `node_modules/mathlive/`. The `.min` builds
are minified. The other browser builds are easier to debug.

| Files | Purpose |
| :--- | :--- |
| `mathlive.min.mjs`, `mathlive.mjs` | Browser ES modules |
| `mathlive.min.js`, `mathlive.js` | Classic scripts |
| `fonts/`, `mathlive-fonts.css` | Math fonts and their CSS declarations |
| `sounds/` | Optional keyboard sounds |
| `mathlive-ssr.min.mjs` | Conversion functions for environments without a DOM |
| `mathlive-static.css` | Styles and font declarations for pre-rendered markup |
| `types/` | TypeScript declarations |

### Controlling the Location of the `fonts` Folder

By default, MathLive looks for `fonts/` and `sounds/` next to the library
script. If you copy those folders there, keep the original filenames.
If you serve them from another directory, set the paths before creating
the first mathfield. Root-relative URLs are useful when your JavaScript
bundle lives in a separate directory.

```js
import { MathfieldElement } from "mathlive";

MathfieldElement.fontsDirectory = "/assets/mathlive/fonts";
MathfieldElement.soundsDirectory = "/assets/mathlive/sounds";
document.body.append(new MathfieldElement());
```

## Integrating with a Bundler or an Asset Pipeline

If your bundler adds hashes to asset filenames, use the `mathlive/fonts.css`
import shown [above](#using-npm). The bundler can then rewrite the font URLs
in the stylesheet. MathLive detects the stylesheet and skips its own font
loader. If you use keyboard sounds, copy `sounds/` separately and set
`MathfieldElement.soundsDirectory`.

**To diagnose missing symbols**, open the browser's Network panel, reload
the page, and filter for `woff2`. Compare the requested URLs with the files
in your build output. If a request returns HTML, your server may be sending
the app's index page for a missing font.

## Creating Mathfield Elements Programmatically

Create a `MathfieldElement`, set its initial LaTeX, and append it to a
container. Use `String.raw` to preserve LaTeX backslashes.

```js
import { MathfieldElement } from "mathlive";

const mf = new MathfieldElement();
mf.value = String.raw`\frac{\pi}{2}`;
mf.addEventListener("input", () => console.log(mf.value));
document.body.append(mf);
```

<ReadMore path="/mathfield/api/#mathfieldelement">
Explore **MathfieldElement** properties, methods, and events <Icon name="chevron-right-bold" />
</ReadMore>

<ReadMore path="/mathfield/lifecycle/">
Learn when a mathfield is ready in the **web component lifecycle** <Icon name="chevron-right-bold" />
</ReadMore>

## Displaying Non-Editable Formulas

Use `<math-span>` for an inline formula or `<math-div>` for a block. For
existing documents with LaTeX delimiters, use `renderMathInDocument()`.

To generate HTML on the server, import `convertLatexToMarkup` from
`mathlive/ssr`. Include `mathlive/static.css` in the client build to style
the resulting markup.

<ReadMore path="/mathfield/guides/static/">
Learn more about **static math formulas** <Icon name="chevron-right-bold" />
</ReadMore>

## Optimizing Load Performance

Reserve space for the editor while the library loads. This keeps the rest of
the page visible and reduces movement when the mathfield appears. Choose a
height that fits your initial formula.

```css
math-field {
  display: block;
  min-height: 3em;
}
math-field:not(:defined) {
  visibility: hidden;
}
```

For self-hosted fonts, you can preload a frequently used font in the
`<head>`. Use the same URL as the stylesheet so the browser can reuse
the download. Preload only the fonts needed for the initial view.

```html
<link rel="preload" as="font" type="font/woff2" crossorigin
      href="/assets/mathlive/fonts/KaTeX_Main-Regular.woff2">
<link rel="stylesheet" href="/assets/mathlive/mathlive-fonts.css">
```
