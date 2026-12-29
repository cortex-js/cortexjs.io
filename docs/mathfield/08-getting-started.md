---
title: Getting Started
slug: /mathfield/guides/getting-started/
description: "Add an editable mathfield to a web page and read the LaTeX as the user types."
---

<Intro>
Add a `<math-field>` element to your page, give it a formula, and read the
edited formula as a LaTeX string. You only need MathLive for this example.
</Intro>

## Try it Out

Change the denominator in the mathfield below. The line underneath shows
the LaTeX you can save or send to your application.

```live show-line-numbers
:::html
<math-field id="formula" aria-label="Formula">f(x)=\frac{x}{2}</math-field>
<p>LaTeX: <code id="latex"></code></p>
:::js
const mf = document.getElementById("formula");
const latex = document.getElementById("latex");

function showLatex() {
  latex.textContent = mf.value;
}

mf.addEventListener("input", showLatex);
showLatex();
```

You can also edit the playground code. Replace `\frac{x}{2}` in the HTML
with `\sqrt{x}` to start with a square root. Choose **Reset** to restore
the original example.

## Vanilla HTML Example

Save this page as `index.html`. The script loads MathLive from a CDN and
registers the `<math-field>` element. Its content sets the initial formula.

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>My first mathfield</title>
    <script defer src="https://cdn.jsdelivr.net/npm/mathlive"></script>
  </head>
  <body>
    <math-field id="formula" aria-label="Formula">f(x)=\frac{x}{2}</math-field>
    <p>LaTeX: <code id="latex"></code></p>
    <script>
      const mf = document.getElementById("formula");
      const latex = document.getElementById("latex");

      function showLatex() {
        latex.textContent = mf.value;
      }

      mf.addEventListener("input", showLatex);
      customElements.whenDefined("math-field").then(showLatex);
    </script>
  </body>
</html>
```

Open the page through a local web server. For example, if you have Python 3,
run this command in the directory containing `index.html` and visit
[localhost on port 8000](http://localhost:8000/).

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

The deferred script can finish loading after the inline script runs.
`whenDefined()` waits for MathLive to register the element before the first
read. After that, `input` fires as you edit. To wait until the user commits
an edit, listen for `change`.

**To replace the formula from JavaScript**, set `mf.value` and refresh the
preview. Write one backslash in HTML and two in an ordinary JavaScript
string. A raw template string preserves the backslashes.

```js
mf.value = "\\frac{1}{2}";
showLatex();

mf.value = String.raw`\sqrt{x}`;
showLatex();
```

<ReadMore path="/mathfield/guides/interacting/">
Read and write formulas, handle events, and **evaluate input** with the Compute Engine <Icon name="chevron-right-bold" />
</ReadMore>

## React Example

In a React app, install `mathlive` with npm and import it in your client code.

```jsx
import "mathlive";
import "mathlive/fonts.css";
import { useState } from "react";

const initial = String.raw`f(x)=\frac{x}{2}`;

export default function App() {
  const [latex, setLatex] = useState(initial);
  return (
    <>
      <math-field onInput={event => setLatex(event.currentTarget.value)}>
        {initial}
      </math-field>
      <p>LaTeX: <code>{latex}</code></p>
    </>
  );
}
```

For TypeScript and customization, see [Using React](/mathfield/guides/react/).
For two-way binding, see [Using Svelte](/mathfield/guides/svelte/).

## Troubleshooting {#caution}

| Symptom | What to check |
| :--- | :--- |
| The page shows the raw LaTeX. | Check that the MathLive script loaded. After registration, `customElements.get("math-field")` returns the constructor. |
| A command like `\frac` disappears or looks wrong. | Check the backslashes in your JavaScript string and the [supported LaTeX commands](/mathfield/reference/commands/). |
| The formula is misaligned or missing symbols. | Include `<!doctype html>` for standards mode. Check the [font paths](/mathfield/guides/integration/#integrating-with-a-bundler-or-an-asset-pipeline) in your build. |
| The console reports blocked resources. | Serve the page over HTTP instead of opening a `file://` URL. For policy errors, see [Content Security Policy](/mathfield/guides/security/#content-security-policy). |

<ReadMore path="/mathfield/guides/integration/">
Load MathLive with **npm, modules, or a script tag** <Icon name="chevron-right-bold" />
</ReadMore>
