---
title: "Tutorial: Simple Quiz"
slug: /tutorials/simple-quiz/
description: "Build an algebra quiz with MathLive and the Compute Engine. Check an expanded polynomial, give feedback, and generate a new question."
---

<Intro>
Build a quiz that asks students to expand `(x+1)(2x-1)` and combine like
terms. MathLive captures their answer as LaTeX. The Compute Engine lets
you check the structure of the polynomial, so students can write its terms
in any order.
</Intro>

## Step 1: Setting Up Your Project

Create `index.html` and serve it with a [local web server](/mathfield/guides/getting-started/#vanilla-html-example).
We'll add the interface inside `<body>` and the JavaScript below the imports.
You can also [copy the complete page](#conclusion).

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Expand the product</title>
  </head>
  <body>
    <!-- Add the quiz here. -->
    <script type="module">
      import "https://esm.run/mathlive";
      import { ComputeEngine } from "https://esm.run/@cortex-js/compute-engine";

      const ce = new ComputeEngine();
      // Add the quiz logic here.
    </script>
  </body>
</html>
```

## Step 2: Creating the Quiz Interface

Use `<math-span>` for the question and `<math-field>` for the answer.
The feedback area has `role="status"` so assistive technology can announce
the result without moving focus.

```html
<p>Expand <math-span id="question">(x+1)(2x-1)</math-span> and combine like terms.</p>
<math-field id="answer" aria-label="Expanded polynomial"></math-field>
<button type="button" id="check">Check answer</button>
<p id="feedback" role="status"></p>
```

## Step 3: Processing and Checking Answers

Read `answer.value` when the student chooses **Check answer**. For now,
display the LaTeX to see what MathLive sends to the checker.

```js
const answer = document.getElementById("answer");
const feedback = document.getElementById("feedback");
document.getElementById("check").addEventListener("click", checkAnswer);

function checkAnswer() {
  feedback.textContent = answer.value;
}
```

Enter `2x^2+x-1`, then try `x-1+2x^2`. Both answers satisfy the exercise,
but their LaTeX strings differ.

## Step 4: Using the Compute Engine

Replace the `checkAnswer` function with the following code. Parse the expected
answer once, then parse each submission. The resulting **expression** has an
`isValid` flag and methods for comparing it with other expressions.

```js
let expected = ce.parse("2x^2+x-1");

function checkAnswer() {
  if (!answer.value.trim()) {
    feedback.textContent = "Enter an answer first.";
    return;
  }
  const submitted = ce.parse(answer.value);
  if (!submitted.isValid) {
    feedback.textContent = "Check for missing terms or symbols.";
    return;
  }
  feedback.textContent = submitted.isSame(expected)
    ? "Correct!"
    : "Try again. Expand both factors and combine like terms.";
}
```

By default, `parse()` puts expressions in **canonical form**, which includes
sorting the terms of a sum. `isSame()` compares the resulting structures.
We leave the student's expression unsimplified so that copying the question
back doesn't earn credit.

| Try entering | Expected response | Why |
| :--- | :--- | :--- |
| `2x^2+x-1` | Correct | Matches the expanded polynomial |
| `x-1+2x^2` | Correct | Canonical ordering puts the terms in the same order |
| `(x+1)(2x-1)` | Try again | The expression is still a product |
| `2x^2+2x-x-1` | Try again | The two linear terms still need to be combined |
| `x+` | Check for missing terms or symbols | The sum is incomplete |

This check enforces a particular answer form. For exercises that accept other
forms, review [how the engine compares expressions](https://epsil.dev/compute-engine/guides/symbolic-computing/#comparing-expressions)
before choosing a comparison.

## Step 5: Listening for Keyboard Events

Let the student press <kbd>Enter</kbd> to check the answer. On other edits,
clear the previous feedback. Some browsers expose the operation in `data`
when `inputType` is empty.

```js
answer.addEventListener("input", event => {
  if ((event.inputType || event.data) === "insertLineBreak") checkAnswer();
  else feedback.textContent = "";
});
```

## Step 6: Displaying Static Math

When you change questions, update the LaTeX inside `<math-span>` and call `render()`.
For example, this displays the original question using the engine's
LaTeX formatting.

```js
const question = document.getElementById("question");
question.textContent = ce.parse("(x+1)(2x-1)").latex;
question.render();
```

## Step 7: Generating Random Questions

Add a second button next to **Check answer**.

```html
<button type="button" id="next">New question</button>
```

For `(ax+b)(cx+d)`, the coefficients of the expanded polynomial are `ac`,
`ad+bc`, and `bd`. Choose positive integers for the four coefficients and
use the same values to build the question and its answer. Here `ce.expr()`
takes a [MathJSON expression](https://epsil.dev/math-json/) built with
JavaScript numbers.

```js
function coefficient() {
  return 1 + Math.floor(Math.random() * 9);
}

document.getElementById("next").addEventListener("click", () => {
  const [a, b, c, d] = Array.from({ length: 4 }, coefficient);
  question.textContent = ce.parse(`(${a}x+${b})(${c}x+${d})`).latex;
  question.render();
  expected = ce.expr(["Add",
    ["Multiply", a * c, ["Power", "x", 2]],
    ["Multiply", a * d + b * c, "x"],
    b * d
  ]);
  answer.value = "";
  feedback.textContent = "";
  answer.focus();
});
```

## Complete Quiz {#conclusion}

The first question is always the same so you can try the answers above.
Choose **New question** to practice with different coefficients.

```html example
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Expand the product</title>
    <style>
      body { font: 1.2rem system-ui; max-width: 32rem; margin: 2rem auto; padding: 1rem; }
      math-field { display: block; padding: 0.5rem; margin-bottom: 1rem; }
      button { font: inherit; padding: 0.5rem; }
    </style>
  </head>
  <body>
    <p>Expand <math-span id="question">(x+1)(2x-1)</math-span> and combine like terms.</p>
    <math-field id="answer" aria-label="Expanded polynomial"></math-field>
    <button type="button" id="check">Check answer</button>
    <button type="button" id="next">New question</button>
    <p id="feedback" role="status"></p>

    <script type="module">
      import "https://esm.run/mathlive";
      import { ComputeEngine } from "https://esm.run/@cortex-js/compute-engine";

      const ce = new ComputeEngine();

      const answer = document.getElementById("answer");
      const feedback = document.getElementById("feedback");
      document.getElementById("check").addEventListener("click", checkAnswer);

      const question = document.getElementById("question");

      let expected = ce.parse("2x^2+x-1");

      function checkAnswer() {
        if (!answer.value.trim()) {
          feedback.textContent = "Enter an answer first.";
          return;
        }
        const submitted = ce.parse(answer.value);
        if (!submitted.isValid) {
          feedback.textContent = "Check for missing terms or symbols.";
          return;
        }
        feedback.textContent = submitted.isSame(expected)
          ? "Correct!"
          : "Try again. Expand both factors and combine like terms.";
      }

      answer.addEventListener("input", event => {
        if ((event.inputType || event.data) === "insertLineBreak") checkAnswer();
        else feedback.textContent = "";
      });

      function coefficient() {
        return 1 + Math.floor(Math.random() * 9);
      }

      document.getElementById("next").addEventListener("click", () => {
        const [a, b, c, d] = Array.from({ length: 4 }, coefficient);
        question.textContent = ce.parse(`(${a}x+${b})(${c}x+${d})`).latex;
        question.render();
        expected = ce.expr(["Add",
          ["Multiply", a * c, ["Power", "x", 2]],
          ["Multiply", a * d + b * c, "x"],
          b * d
        ]);
        answer.value = "";
        feedback.textContent = "";
        answer.focus();
      });
    </script>
  </body>
</html>
```

<ReadMore path="/mathfield/guides/fill-in-the-blank/">
Ask students to **fill in part of a formula** <Icon name="chevron-right-bold" />
</ReadMore>
