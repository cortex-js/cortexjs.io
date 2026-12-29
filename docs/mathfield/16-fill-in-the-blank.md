---
date: Last Modified
title: Fill-in-the-Blank
slug: /mathfield/guides/fill-in-the-blank/
---


<Intro>
Turn part of a formula into an editable **prompt**. A student can fill in
the missing term while the rest of the formula stays fixed.
</Intro>

Use a `readonly` mathfield and give each `\placeholder` a unique identifier
in square brackets. The braces hold the starting value. Keep the braces
even when the prompt starts empty.

```html
<math-field readonly>
  x=\placeholder[answer]{}
</math-field>
```

## Example

In the example below a student is asked to fill in the blanks to provide 
a reduced fraction.

We check the answer by listening to the `input` event of the mathfield,
and comparing the value of the prompts to the expected answer.
We also change the state of the prompts to indicate whether the answer
was correct or not.

```live
:::js
const mf = document.getElementById('mf');
//
mf.addEventListener('input', (ev) => {
  const num = mf.getPromptValue('numerator');
  const den = mf.getPromptValue('denominator');
//
  function mark(id, value, expected) {
    const state = value === expected ? "correct" : "incorrect";
    mf.setPromptState(id, value ? state : "undefined");
  }
  mark("numerator", num, "5");
  mark("denominator", den, "4");
  console.clear();
  if (num && den) {
    console.info(num === "5" && den === "4" ? "Correct!" : "Try again.");
  }
});

:::html
<math-field readonly id=mf  style="font-size:2em">
  \frac{15}{12}= \frac
    {\placeholder[numerator]{}}
    {\placeholder[denominator]{}}
</math-field>
```

`mf.getPromptValue()` returns a LaTeX string. Compare it directly when the
answer must be a particular numeral. To accept a formula, parse the full
string with the Compute Engine. For example, `parseInt("5+1")` would read
only the first digit.

In the next example, expand the product. The checker waits for a two-second
pause so it doesn't interrupt each keystroke.

```live
:::js
import { ComputeEngine } from "@cortex-js/compute-engine";
const ce = new ComputeEngine();
const mf = document.getElementById("mf");
//
let typingTimer;  // Timer identifier
//
// On input, start the countdown
mf.addEventListener("input", () => {
  clearTimeout(typingTimer);
  typingTimer = setTimeout(checkAnswer, 2000);
});
//
function checkAnswer () {
  const answer = ce.parse(mf.getPromptValue("answer"));
  const correctAnswer = ce.parse("x^2 - 1");
//
  const ok = answer.isSame(correctAnswer);
//
  console.info(ok ? "Correct!" : "Incorrect!");
}

:::html
<math-field readonly id=mf  style="font-size:2em">
  (x+1)(x-1) = \placeholder[answer]{}
</math-field>
```

The checker uses `isSame()` on canonical expressions, so it accepts both
`x^2-1` and `-1+x^2`. To preserve term order, parse **both** expressions
in raw form.

```js example
const answer = ce.parse(
    mf.getPromptValue("answer"), { form: "raw" });
const correctAnswer = ce.parse("x^2 - 1", { form: "raw" });
```

<ReadMore path="https://epsil.dev/compute-engine/guides/symbolic-computing/#comparing-expressions">
Read more about **Comparing Expressions** using the Compute Engine.
</ReadMore>



## Accessing all the Prompts

**To get a list of all the prompts in a mathfield**, use 
`mf.getPrompts()`. It returns an array of identifiers, or
an empty array if there are no prompts.



## Accessing the Value of a Prompt

**To access the value of a prompt**, use `mf.getPromptValue()` and `mf.setPromptValue()`. The first argument of these functions is the id of the prompt. The optional second 
argument of `getPromptValue()` is the same as `mf.getValue()` and can be used to customize the output format.


## Accessing the State of a Prompt

`getPromptState(id)` returns a pair containing the correctness mark and a
boolean indicating whether the prompt is locked. Locking a prompt prevents
further edits.

```js
mf.setPromptState("answer", "correct", true);
const [mark, locked] = mf.getPromptState("answer");
// mark is "correct" and locked is true

mf.setPromptState("answer", "incorrect", false); // Allow another attempt
mf.setPromptState("answer", "undefined", false); // Clear the mark
```

Use the string `"undefined"` to clear the mark. Pass JavaScript `undefined`
as the second argument to keep the existing mark while changing the lock.
