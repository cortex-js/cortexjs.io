---
title: Using a Mathfield with React
slug: /mathfield/guides/react/
description: "Use MathLive in React, read LaTeX on input, reset a mathfield with a ref, and type the element in TypeScript."
---

<Intro>
Render a `<math-field>` in JSX and listen for `input` to display the edited
LaTeX. A ref gives you access to the editor when you need to change the
formula or move focus.
</Intro>

## Installation {#theory-of-operations}

```bash
npm install mathlive
```

Import `mathlive` in a client component so the browser registers the custom
element. If your bundler processes CSS imports, `mathlive/fonts.css` also
brings the math fonts into the build.

## Using a Mathfield with React

In this example the mathfield manages its own edits. React keeps a copy of the
current LaTeX for the preview. Keeping the initial child constant avoids
rewriting the editor's content on each keystroke.

```jsx title="App.jsx"
import "mathlive";
import "mathlive/fonts.css";
import { useRef, useState } from "react";

const initial = String.raw`\frac{1}{2}`;

export default function App() {
  const field = useRef(null);
  const [latex, setLatex] = useState(initial);

  function reset() {
    const mf = field.current;
    if (!mf) return;
    mf.value = initial;
    setLatex(mf.value);
    mf.focus();
  }

  return (
    <>
      <math-field
        ref={field}
        aria-label="Fraction"
        onInput={event => setLatex(event.currentTarget.value)}
      >
        {initial}
      </math-field>
      <p>LaTeX: <code>{latex}</code></p>
      <button type="button" onClick={reset}>Reset</button>
    </>
  );
}
```

Edit the fraction, then choose **Reset**. Assigning `mf.value` is silent by
default, so `reset()` updates the preview too.

## Using a Mathfield with React and TypeScript

With React 19 types, add the custom tag to React's `JSX.IntrinsicElements`.
Save this declaration in a file included by your TypeScript project.

```ts title="src/mathlive.d.ts"
import type { DetailedHTMLProps, HTMLAttributes } from "react";
import type { MathfieldElement, MathfieldElementAttributes } from "mathlive";

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "math-field": DetailedHTMLProps<
        HTMLAttributes<MathfieldElement>,
        MathfieldElement
      > & Partial<MathfieldElementAttributes>;
    }
  }
}
```

Rename `App.jsx` to `App.tsx`, add the type import, and give the ref the
element type. The inline `onInput` handler can now read
`event.currentTarget.value` without a cast.

```tsx
import type { MathfieldElement } from "mathlive";

// Inside App, replace useRef(null) with this declaration.
const field = useRef<MathfieldElement>(null);
```

## Using LaTeX strings with JSX

Put the formula in a JavaScript string so JSX treats the LaTeX braces as
text. Both of these expressions supply the same initial fraction.

```jsx
<>
  <math-field>{String.raw`\frac{1}{2}`}</math-field>
  <math-field>{"\\frac{1}{2}"}</math-field>
</>
```

## Customization

**To show the virtual keyboard whenever the field has focus**, set its policy
to `manual` and handle focus in JSX. Replace the mathfield in `App` with the
following element. React manages these handlers when the element unmounts.

```jsx
<math-field
  ref={field}
  aria-label="Fraction"
  math-virtual-keyboard-policy="manual"
  onFocus={() => window.mathVirtualKeyboard.show()}
  onBlur={() => window.mathVirtualKeyboard.hide()}
  onInput={event => setLatex(event.currentTarget.value)}
>
  {initial}
</math-field>
```

For settings that only have a JavaScript property, use `field.current`
inside `useEffect` after mount. If you attach native listeners there, return
a cleanup function that removes them.

<ReadMore path="/mathfield/api/#mathfieldelement">
Explore the **MathfieldElement API** <Icon name="chevron-right-bold" />
</ReadMore>

<ReadMore path="https://github.com/arnog/react-mathlive">
Open the example React project on **GitHub** <Icon name="chevron-right-bold" />
</ReadMore>
