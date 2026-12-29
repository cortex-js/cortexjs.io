---
date: Last Modified
title: Interacting with a Mathfield
slug: /mathfield/guides/interacting/
---

<Intro>
Read `mf.value` for LaTeX, use `mf.getValue(format)` for other text formats,
and parse the LaTeX with the Compute Engine for calculations or MathJSON.
</Intro>

## Changing the Content of a Mathfield

**To replace a formula**, assign a LaTeX string to `mf.value`.
Use `setValue()` when you need options. In this example, editing either
field updates the other. Passing `silenceNotifications: true` keeps the
mathfield from sending the programmatic update back to the textarea.

```live
:::html
<label for="formula">Mathfield</label>
<math-field id="formula">x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}</math-field>
<label for="latex">LaTeX</label>
<textarea id="latex" autocapitalize="off" autocomplete="off"
  autocorrect="off" spellcheck="false"></textarea>

:::js
const mf = document.getElementById("formula");
const latex = document.getElementById("latex");
latex.value = mf.value;

mf.addEventListener("input", () => {
  latex.value = mf.value;
});
latex.addEventListener("input", () => {
  mf.setValue(latex.value, { silenceNotifications: true });
});
```

## Reading the Content of a Mathfield

**To read the content of a `<math-field>` element as a LaTeX string** use its `value` property, 
just like with a `<textarea>`.

**To be notified when the content of the mathfield is modified** listen for 
an `"input"` event.

**Try**: modify the `"input"` event below to a `"change"` event. Notice how the `"change"` event
is only sent if you press the <kbd>RETURN</kbd> or <kbd>ENTER</kbd> key, or when the mathfield
loses focus and the content has been modified.

```live
:::js
document.getElementById('formula').addEventListener('input',(ev) => {
  // `ev.target` is an instance of `MathfieldElement`
  console.log(ev.target.value);
});

:::html
<math-field id="formula">
  x=\frac{-b\pm \sqrt{b^2-4ac}}{2a}
</math-field>
```

---

Reading the `value` property is equivalent to calling the `getValue()` method with 
no argument. 

**To control the format of the result**, pass options to [`getValue()`](/mathfield/api/#getvalue).
For example to get the content as ASCIIMath, use `mf.getValue('ascii-math')`.
For MathJSON, use [the Compute Engine](#using-a-mathfield-with-the-compute-engine).


**Try:** [Other formats](/mathfield/api/#outputformat) are available: change `"ascii-math"` to `"spoken-text"`.

```live
:::html
<math-field id="formula">
  x=\frac{-b\pm \sqrt{b^2-4ac}}{2a}
</math-field>

:::js
const mf = document.getElementById('formula');

// `ev.target` is an instance of `MathfieldElement`
mf.addEventListener('input',
  (ev) => console.log(ev.target.getValue('ascii-math'))
);
```


## Using a Mathfield with the Compute Engine

A mathfield returns LaTeX. **To calculate with the formula**, pass that
string to `ce.parse()`. The result is a boxed expression, an object with
methods such as `evaluate()`. Its `json` property contains the plain
[MathJSON data](https://epsil.dev/math-json/).

For an npm project, install both packages and import them in your browser code.

```bash
npm install mathlive @cortex-js/compute-engine
```

```js
import { MathfieldElement } from "mathlive";
import { ComputeEngine } from "@cortex-js/compute-engine";

const ce = new ComputeEngine();
MathfieldElement.computeEngine = ce;
const mf = document.querySelector("math-field");
const expr = ce.parse(mf.value);
console.log(expr.json);
```

Setting `MathfieldElement.computeEngine` shares your configured engine with
all mathfields on the page. If you load the main Compute Engine module
without setting an instance, MathLive creates one on first use. The property
returns `null` if no engine is available.

| To… | Use |
| :--- | :--- |
| Save the user's LaTeX | `mf.value` |
| Get MathJSON | `ce.parse(mf.value).json` |
| Evaluate exactly | `expr.evaluate()` |
| Get a numerical approximation | `expr.N()` |
| Simplify symbolically | `expr.simplify()` |
| Put a result back in the editor | `mf.value = expr.evaluate().latex` |

**Try it.** Change the fraction below. The preview calculates its value
only when the field contains a complete expression.

```live
:::html
<math-field id="formula" aria-label="Fraction">\frac{1}{3}+\frac{1}{6}</math-field>
<p>Result: <output id="result"></output></p>

:::js
import { ComputeEngine } from "@cortex-js/compute-engine";
const ce = new ComputeEngine();
const mf = document.getElementById("formula");
const result = document.getElementById("result");

function update() {
  const expr = ce.parse(mf.value);
  result.textContent = mf.value && expr.isValid
    ? expr.evaluate().toString()
    : "Enter a complete expression.";
}

mf.addEventListener("input", update);
update();
```

By default, parsing puts the expression in
[canonical form](https://epsil.dev/compute-engine/guides/canonical-form/).
For example, `1+x` and `x+1` produce the same MathJSON. Keep the LaTeX too
if you need the student's original term order.

:::info[Updating older code]
Replace `mf.expression` with `ce.parse(mf.value)` and
`mf.getValue("math-json")` with `ce.parse(mf.value).json`.
:::

<ReadMore path="/tutorials/simple-quiz/">
Compare a student's answer with an expected polynomial in the **quiz tutorial** <Icon name="chevron-right-bold" />
</ReadMore>

<ReadMore path="https://epsil.dev/compute-engine/guides/symbolic-computing/">
Learn more about **symbolic computing** with the Compute Engine <Icon name="chevron-right-bold" />
</ReadMore>

## Listening for Changes to a Mathfield

The mathfield element dispatches the `beforeinput` and `input` 
[Input Events](https://www.w3.org/TR/input-events-1/), which are also 
implemented by `<textarea>` and similar elements.

The `beforeinput` and `input` events implement the `InputEvent` interface.

These events are sent before (`beforeinput` event) and after (`input` event) a 
user attempts to edit the mathfield. This includes insertion and deletion of 
content, and formatting changes.

The `inputType` property describes what triggered the event.

<div className="symbols-table first-column-header" style={{"--first-col-width":"21ch"}}>

| `inputType` | |
|:-- | :-- |
| `insertText` | Some content was added. It could be math content, plain text or raw latex. It could also be a row or column in matrix that was added. |
| `insertLineBreak` | The <kbd>RETURN</kbd> or <kbd>ENTER</kbd> key was pressed. Note that the actual content of the mathfield may not have changed. |
| `insertFromPaste`| The content of the mathfield was changed because of a paste operation |
| `deleteWordBackward`| The word before the caret was deleted |
| `deleteWordForward`| The word after the caret was deleted |
| `deleteSoftLineBackward`| The content from the caret to the start of the line was deleted |
| `deleteSoftLineForward`| The content from the caret to the end of the line was deleted |
| `deleteHardLineBackward`| The content from the caret to the start of the expression was deleted |
| `deleteHardLineForward`| The content from the caret to the end of the expression was deleted |
| `deleteByCut`| The content was changed because of a cut operation |
| `deleteContent`| Some content was deleted, but no particular direction applied |
| `deleteContentBackward`| The content before the caret was deleted, for example with the <kbd>BACKSPACE</kbd> key |
| `deleteContentForward`| The content after the caret was deleted, for example with the <kbd>DELETE</kbd> key |
| `historyUndo`| The content was changed because of an undo command |
| `historyRedo`| The content was changed because of a redo command |


</div>

:::warning

Some versions of WebKit strip `inputType`. For the Enter key, check
`ev.inputType || ev.data` so you can also recognize the fallback MathLive supplies.

:::

The `beforeinput` event is dispatched before any modifications to the mathfield 
have been done. This event is cancelable. Calling `preventDefault()` on the 
event will cause the modification to be prevented.

If the `beforeinput` event is not canceled, the mathfield content is modified 
and an `input` event is dispatched. The `input` event is not cancelable.

```mermaid
sequenceDiagram
  actor User
  participant MF as math-field
  participant App as your listeners
  User->>MF: types, pastes, deletes…
  MF->>App: beforeinput (cancelable)
  alt preventDefault() called
    App-->>MF: canceled
    Note over MF: content unchanged
  else not canceled
    Note over MF: content modified
    MF->>App: input (not cancelable)
  end
  User->>MF: presses Return/Enter, or focus leaves
  MF->>App: change (not in LaTeX editing mode)
```

## Detecting When the User has Finished Editing a Mathfield

**To detect when the user presses the <kbd>RETURN</kbd> or <kbd>ENTER</kbd> key in a mathfield**,
listen for the `change` event. 

Note that this event is not fired when in LaTeX editing mode, where **Return** 
or **Enter** is used to exit the mode. 

The mathfield also dispatches `change` when it loses focus after an edit.

**To listen specifically for a press of the <kbd>RETURN</kbd> or <kbd>ENTER</kbd> key on the 
keyboard** listen for an `input` event with an `inputType` 
(or `ev.data` on iOS) property of `"insertLineBreak"`.

To override the default behavior, handle the cancelable `beforeinput` event
instead. This example moves to the next placeholder.

```js
mf.addEventListener('beforeinput', (ev) => {
  if ((ev.inputType || ev.data) === 'insertLineBreak') {
    mf.executeCommand("moveToNextPlaceholder");
    ev.preventDefault();
  };
});
```


## Detecting a Click on a Mathfield

In most cases MathLive will respond to mouse and keyboard interactions with 
the mathfield. However, in some cases it might be useful to detect when a 
mathfield is clicked on. For example, you could display one or more read-only
mathfields in a list and prompt the user to pick one by clicking on it.

In general, to be notified of an event, use `mf.addEventListener()`. This 
includes some generic events, as well as some that are specific to mathfields.

Events that target a DOM element inside the mathfield (inside the shadow DOM)
will bubble and be retargeted to appear as if they had targeted the
mathfield (that is, the `evt.target` will be the mathfield itself).

This include the following standard events:

- `change`: the <kbd>RETURN</kbd> or <kbd>ENTER</kbd> key was pressed, or the field lost focus.
- `blur`, `focus`, `focusin`, `focusout`
- `click`
- `mousedown`, `mouseup`, `mousemove`, `mouseout, `mouseover`
- `beforeinput`, `input`. If the `inputType` property of the event is `"insertLineBreak"` the <kbd>RETURN</kbd> or <kbd>ENTER</kbd> key was pressed
- `keydown`, `keypress`, `keyup`
- `wheel`
- all the [pointer events](https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events) such as `pointerdown`, `pointerup`, etc... and all the touch events

As well as these mathfield specific events:
- `mount`: the mathfield has been connected to the DOM
- `unmount`: the mathfield is no longer connected to the DOM
- `focus-out`: tab key interactions
- `move-out`: arrow key interactions
- `mode-change`: change to `math`, `text` or `latex` mode
- `read-aloud-status-change`
- `selection-change`
- `undo-state-change`

## Detecting Navigation out of a Mathfield

A user may navigate outside of a mathfield by pressing the arrow keys, or the tab, home and end keys.

By default, the mathfield reacts as a standard textarea field: moving to the next focusable element when the <kbd>TAB</kbd> (or <kbd>SHIFT+TAB</kbd>) key is pressed, and
doing nothing when reaching the start or end of the mathfield when navigation with the arrow keys.

In some cases, you may want to implement a different behavior. For example if a mathfield is embedded inside an editable paragraph, you may want the arrow keys to exit the mathfield when reaching the end/start. Or you may want the <kbd>TAB</kbd> key to simply move the caret to the end/start of the mathfield.

**To change the behavior of a mathfield when navigation out of a mathfield** listen
for the `focus-out` and `move-out` events.

The `detail` property of those events indicate the direction of navigation.
To cancel the default behavior, use `ev.preventDefault()`.


```js
mf.addEventListener('move-out', (ev) => {
ev.preventDefault();
  // Remove focus from mathfield
  mf.blur();
  // Focus some other element, use ev.detail.direction to detect if 
  // navigating backward, forward, upward or downward
  // ...
});

mf.addEventListener('focus-out', (ev) => {
  ev.preventDefault();
  // Move the cursor to the start/end of the mathfield on tab
  if (ev.detail.direction === 'forward')
    mf.executeCommand('moveToMathfieldEnd');
  else if (ev.detail.direction === 'backward')
    mf.executeCommand('moveToMathfieldStart');
});
```


## Interacting with the Clipboard

Users can export the content of the mathfield by using standard **Copy**/**Cut**
commands (<kbd>Control/⌘</kbd> <kbd>X</kbd> and <kbd>Control/⌘</kbd> <kbd>C</kbd>).

Multiple flavors are put on the clipboard:

<div className='symbols-table first-column-header'>

| | |
|:-- | :-- |
| `text/plain` | LaTeX wrapped with a `$$`.|
| `application/x-latex` | Raw LaTeX |
| `application/json`| A MathJSON representation of the formula. |

</div>

The recipient of the **Paste** operation can pick whichever is most appropriate.
If the recipient is a web app, the specific flavor can be accessed using
the `event.clipboardData.getData()` API. If the recipient is a native app,
the most popular browsers currently only make accessible the text flavor,
with a LaTeX representation of the formula.

The LaTeX in the `text/plain` flavor is "wrapped" to make it easier for the 
recipient of the paste to recognize that this content is in LaTeX format.

:::info[Note]

For improved interoperability, the exported LaTeX uses the `latex-expanded` 
format. In this format, any macros in the formula are expanded to their 
definition. For example, the `\differentialD` command is exported as its 
corresponding definition, `\mathrm{d}`.
:::


**To customize the content of the `text/plain` flavor**, use the `onExport()` hook. 

For example, to wrap the exported latex with `<math>...</math>` instead:

```js
mf.onExport = (mf, latex) => `<math>${latex}</math>`
```

**To export the "raw" (not expanded) LaTeX)**, use:

```js
mf.onExport = (mf, latex, range) => `$$${mf.getValue(range, 'latex')}$$`
```

The exported format doesn't have to be LaTeX. To export ASCIIMath instead:

```js
mf.onExport = (mf, latex, range) => 
    "`" + mf.getValue(range, 'ascii-math') + "`"
```


:::info[Note]

The standard delimiter for ASCIIMath is the <kbd>&#96;</kbd> (backtick) character

:::

## Applying Style to a Mathfield

The text color ("ink") and background color ("paper"), as well as other 
stylistic attributes, can be changed on a mathfield, or a portion of a mathfield
using `applyStyle()`.

:::info[Note]
This style applies to the content of the formula and will be reflected in the 
LaTeX output. To change the appearance of the mathfield but not
the content of the formula, see [Customizing](/mathfield/guides/customizing/).
:::

```live
:::js
const mf = document.getElementById('formula');

// Change the background color of the entire mathfield
mf.applyStyle(
  { backgroundColor: 'yellow' },
  { range: [0, -1] }
);

:::html
<math-field id="formula">
  x=\frac{-b\pm \sqrt{b^2-4ac}}{2a}
</math-field>
```


**To change the style of a portion of the mathfield**, specify a selection range
to `applyStyle()`.


```live
:::js
const mf = document.getElementById('formula');

// Change the color and size of the first two characters of the mathfield
mf.applyStyle({color: "red", fontSize: 7 }, { range: [0, 2] });

:::html
<math-field id="formula">
  x=\frac{-b\pm \sqrt{b^2-4ac}}{2a}
</math-field>
```


**To remove a style**, set the value of the `fontFamily`, `color` or `backgroundColor` 
property to `"none"`, or the value of the `fontShape`, `fontSeries` or `fontSize`
property to `"auto"`.

:::info[Note]
You can ignore styles applied to a formula by using `mf.getValue('latex-unstyled')`
:::




<!-- Intercepting navigate out of and multiple fields -->


<!-- ## Performing editing commands -->


