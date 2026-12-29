---
title: Using a Mathfield with Svelte
slug: /mathfield/guides/svelte/
description: "Wrap a MathLive mathfield in a Svelte 5 component and bind its LaTeX value to application state."
---

<Intro>
In Svelte 5.29 or later, bind a LaTeX string to a mathfield. Editing the
formula updates your app, and changing the string in your app updates
the editor.
</Intro>

## Install MathLive

```bash
npm install mathlive
```

## Create a Svelte Wrapper Component

Save the component as `src/lib/MathField.svelte`. The attachment receives the
mathfield when Svelte mounts it. The effect writes only when the value has
changed, so a keystroke doesn't cause the editor to rewrite its own input.
An empty string clears the field.

```html title="src/lib/MathField.svelte"
<script lang="ts">
  import "mathlive";
  import "mathlive/fonts.css";
  import type { MathfieldElement, MathfieldElementAttributes } from "mathlive";
  import { on } from "svelte/events";

  type Props = { value?: string } & Partial<MathfieldElementAttributes>;
  let { value = $bindable(""), ...rest }: Props = $props();

  function init(node: MathfieldElement) {
    $effect(() => {
      if (node.value !== value) node.value = value;
    });
    const remove = on(node, "input", () => {
      value = node.value;
    });
    return remove;
  }
</script>

<math-field {@attach init} {...rest}></math-field>
```

For TypeScript, add the tag to the global `svelteHTML` namespace in
`src/app.d.ts`. Keep any existing declarations.

```ts title="src/app.d.ts"
import type { MathfieldElementAttributes } from "mathlive";

declare global {
  namespace svelteHTML {
    interface IntrinsicElements {
      "math-field": Partial<MathfieldElementAttributes>;
    }
  }
}
```

## Usage

This example uses the SvelteKit `$lib` alias. In a plain Svelte project,
use a relative path to `MathField.svelte`.

```html title="src/routes/+page.svelte"
<script lang="ts">
  import MathField from "$lib/MathField.svelte";

  const initial = String.raw`\frac{1}{2}`;
  let value = $state(initial);
</script>

<MathField bind:value aria-label="Fraction" />
<p>LaTeX: <code>{value}</code></p>
<button onclick={() => { value = ""; }}>Clear</button>
<button onclick={() => { value = initial; }}>Reset</button>
```

Try editing the fraction, clearing the field, and restoring it. Both the
formula and the LaTeX preview should change each time.

## Customization

The wrapper forwards the remaining props to the underlying element.
For example, replace the field above with the following to enable smart mode
and give the field the full available width.

```html
<MathField bind:value smart-mode="on" style="width: 100%" aria-label="Fraction" />
```

<ReadMore path="/mathfield/api/#mathfieldelement">
Explore **mathfield attributes** <Icon name="chevron-right-bold" />
</ReadMore>
