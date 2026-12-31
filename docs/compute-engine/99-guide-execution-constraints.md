---
title: Execution Constraints
description: Limit evaluation time, recursion and iterations, and cancel long calculations to keep an application responsive.
slug: /compute-engine/guides/execution-constraints/
date: Last Modified
---

# Execution Constraints

Some innocuous-looking expressions can take a very long time — or forever —
to evaluate: a sum over a huge range, a number-theory function applied to a
large integer, a limit that fails to converge, or a loop that never
terminates.

To keep evaluation responsive, the Compute Engine offers two kinds of
bounds: a **time budget**, expressed as a span, and **iteration/recursion
budgets**, expressed as counts.

## Time Budgets: Spans

A time budget is a **span**: a region of code you run with an explicit
deadline. Everything evaluated inside the span shares one deadline; when it is
exceeded, the evaluation in progress throws a `CancellationError` with
`cause: "timeout"`.

```js
import { ComputeEngine, CancellationError } from "@cortex-js/compute-engine";

const ce = new ComputeEngine();

try {
  ce.withTimeLimit({ ms: 500, label: "my-app:eval" }, () =>
    ce.parse("\\sum_{i=1}^{100000000} \\sqrt{i}").evaluate()
  );
} catch (err) {
  if (err instanceof CancellationError && err.cause === "timeout")
    console.log("Evaluation exceeded its time budget");
}
```

`withTimeLimit(limit, fn)` runs `fn` and returns its value. The `limit` is
either a number of milliseconds, or an object `{ ms, label }`. The object form
is preferred for new code: the `label` reads before the callback, and it is
what lets you attribute a timeout later (see below).

The contract is **at most** `ms` milliseconds:

> Runs `fn` with **at most** `ms` milliseconds. A tighter deadline may already
> be in effect from an enclosing span, in which case that one preempts this
> limit. Use the `label` and the `attribution` field on `CancellationError` to
> determine which limit fired.

Work performed **outside** any span is not time-bounded. A consumer that wants
a blanket bound wraps its entry point in a single span — one line at the
boundary — rather than relying on an implicit global limit.

### Nesting: the tighter deadline wins

Spans nest. When you enter a span inside another, the effective deadline is the
**minimum** of the two — a span can only shorten the budget, never extend it.
This means an inner span can never defeat a bound its caller set:

```js
ce.withTimeLimit({ ms: 100, label: "outer" }, () =>
  // Even though this asks for 5000ms, the enclosing 100ms deadline preempts it.
  ce.withTimeLimit({ ms: 5000, label: "inner" }, () =>
    ce.parse("\\sum_{i=1}^{100000000} \\sqrt{i}").evaluate()
  )
);
```

Labels are for **attribution only**, never for control: a label cannot buy a
span more time than its enclosing budget allows.

### Attribution: whose budget expired?

When several spans are active, a `CancellationError` tells you which one owned
the deadline that fired:

<div className="symbols-table">

| Property | Description |
| :--- | :--- |
| `err.cause` | `"timeout"` for a time-budget breach |
| `err.attribution` | The `label` of the span whose deadline fired (`undefined` for an unlabelled span) |
| `err.spans` | All active span labels, outermost first |

</div>

`attribution` answers the practical question "was this **my** budget or my
**caller's**?" — compare it directly against the label you passed. Because
nesting takes the tighter deadline, the span that fires is the tighter one:

```js
try {
  ce.withTimeLimit({ ms: 100, label: "outer" }, () =>
    ce.withTimeLimit({ ms: 5000, label: "inner" }, () =>
      ce.parse("\\sum_{i=1}^{100000000} \\sqrt{i}").evaluate()
    )
  );
} catch (err) {
  if (err instanceof CancellationError) {
    console.log(err.attribution); // ➔ "outer"  (the tighter, enclosing budget)
    console.log(err.spans);       // ➔ ["outer", "inner"]
  }
}
```

Here the outer 100ms budget preempts the inner 5000ms request, so
`attribution` is `"outer"`. Had the inner span been the tighter one,
`attribution` would be `"inner"`. Code catching the error inside the `inner`
span can therefore tell "my own sub-budget expired — degrade gracefully" from
"my caller's budget expired — propagate".

The numeric form `withTimeLimit(500, fn)` stays valid and produces an
**unlabelled** span: any timeout it owns has `attribution: undefined` and does
not appear in `spans`. Supply a label only when you can act on it.

### Step budgets

`ce.withStepBudget({ steps, label }, fn)` runs `fn` with at most `steps` steps
of engine work. A step is one of the engine's cancellation checks. The count
for one computation on one engine state is the same on every machine, so a
step budget stops at the same point whatever the speed or the load of the
machine. It is an opaque unit, not a cost, and it is not comparable across
engine versions: tune the budget by measuring, and keep a `withTimeLimit` span
outside it. A spent budget throws a `CancellationError` with
`cause: "step-budget"` and the span's `label` as its `attribution`.

Each term that a `Sum` or a `Product` evaluates one by one is at least one
step, so a budget bounds the number of such terms, and with it the memory of
an exact sum whose terms do not combine. A sum of a list of machine numbers
that is added as a whole counts fewer steps. A term whose cost grows with the
running value counts more steps: the running value of
`\prod_{k=1}^{10000} (1+\frac{1}{k^2})` is an exact fraction of thousands of
digits, and a budget of 20,000 steps stops it.

### Derivative budgets

The search for the closed form of a derivative takes time in proportion to
the number of nodes of the expressions it builds, and the closed form of a
deeply nested expression is large. A closed form is worth its search only
when you evaluate it often enough: a compiled closed form is faster than a
numeric derivative at each point, but the search is paid once. You know how
often an expression is evaluated; the engine does not.

`ce.withDerivativeBudget({ nodes, label }, fn)` runs `fn` with a budget of
`nodes` nodes for the symbolic differentiations it makes: the evaluation of
`D` and `Derivative`, and the closed form that a compilation looks for. The
differentiations that another computation makes for itself (an integral, a
limit, a series) are not limited and take nothing from the budget.

```js
const f = ce.parse("\\sqrt{x+\\sqrt{x+\\sqrt{x+\\sqrt{x}}}}");

ce.withDerivativeBudget({ nodes: 50, label: "my-app:row" }, () => {
  const d = ce.expr(["D", f, "x"]).evaluate();
  console.log(d.operator);               // ➔ "D"  (not differentiated)
  console.log(ce.derivativeBudgetSpent); // ➔ true
});

ce.withDerivativeBudget({ nodes: 500, label: "my-app:row" }, () => {
  const d = ce.expr(["D", f, "x"]).evaluate();
  console.log(d.operator);                   // ➔ "Add"  (the closed form)
  console.log(ce.derivativeBudgetSpent);     // ➔ false
  console.log(500 - ce.derivativeNodesLeft); // ➔ 97
});
```

A differentiation that needs more nodes than the budget has left **declines**:
`D(…)` stays unevaluated, as when the engine finds no closed form, and a
compilation to JavaScript uses a numeric derivative. Nothing is thrown.
`ce.derivativeBudgetSpent` tells this decline from "no closed form".

- A differentiation takes from the budget the nodes of the expressions it
  builds, each node once, or the number of nodes of its largest result when
  that is more. For one derivative this is usually the number of nodes of the
  closed form (97 above). It is not a bound on the size of the evaluated
  result: when the derivative calls functions that you defined, the
  evaluation writes out their bodies after the differentiation, and the
  result can have more nodes than the budget was charged. Size a budget from
  `nodes - ce.derivativeNodesLeft`, not from the size of a result.
- The budget is one total for the span. Once a differentiation has declined
  because of it, the budget has 0 left and every later differentiation of
  the span declines at once.
- Spans nest: a differentiation is limited by the smallest remaining budget
  of the enclosing spans and counts against each of them. It can therefore
  decline because of an enclosing span while `ce.derivativeNodesLeft`, which
  reads the innermost budget, is above 0. Use one span around each
  derivative when one large derivative must not take the budget of the
  others.
- The engine has its own limit of 25,000 nodes for one differentiation. A
  larger budget does not raise it, and a decline at that limit does not set
  `ce.derivativeBudgetSpent`.
- A derivative that the engine already computed is served from its memo and
  takes nothing from the budget. A decline that the budget caused is not
  kept: the same derivative is differentiated again, and closes, outside the
  span.
- The count is the same on every machine for one differentiation on one
  engine state. Like a step, a node is an opaque unit that is not comparable
  across engine versions: size the budget again on a new version, by reading
  `nodes - ce.derivativeNodesLeft` in a span with a large budget.

### Allocation limits

`ce.withAllocationLimit({ elements, label }, fn)` runs `fn` with a limit on
the number of elements of the collections it makes, in total. Use it when you
evaluate input you did not write, for example a function that a document
defines, applied to the answer of a reader: a loop that doubles a list can
use up the memory before a time limit stops it.

Each boxed collection that `fn` makes is charged its number of elements: the
operands of a list, a tuple or another function expression, the code units of
a string, the cells of an array, the entries of a dictionary, the fields of an
object. A lazy `Join` is charged the elements of its operands, as if it copied
them. The charge is the total of what the span made, not the size of what is
still alive. A collection that compiled code makes is not charged.

Over the limit, `fn` throws a `CancellationError` with
`cause: "allocation-limit"` and the span's `label` as its `attribution`. The
span checks the limit again when `fn` returns, so a collection that is the
last thing `fn` makes is refused too.

```js
const { value: check } = executeEpsil(
  ce,
  `function check(d) {
     let xs = [1]; for i in 1..22 { xs = join(xs, xs) }; length(xs)
   }; check`,
  { allocationLimit: 1_000_000 }
);

try {
  ce.withAllocationLimit({ elements: 1_000_000, label: "my-app:check" }, () =>
    ce.function("Apply", [check, ce.number(3)]).evaluate()
  );
} catch (e) {
  console.log(e.cause);       // ➔ "allocation-limit"
  console.log(e.attribution); // ➔ "my-app:check"
}
```

The `allocationLimit` option of `executeEpsil()` bounds the run only, not a
later call of a function that the run defined. Spans nest: a collection counts
against every enclosing limit, so a nested span cannot raise the limit of an
enclosing span or run. `elements` must be a non-negative integer no larger
than `Number.MAX_SAFE_INTEGER`.

### Reading the state of the current span

The engine checks its deadline only inside its own work (evaluation,
canonicalization). These read-only properties tell your own code where the
current span stands:

<div className="symbols-table">

| Property | Description |
| :--- | :--- |
| `ce.timeRemaining` | Milliseconds left before the earliest deadline of the active spans, `0` or less once it has passed. `Infinity` when no active span has a time limit (outside any span, or in a step budget with no time limit around it). A spent step budget does not change it. |
| `ce.stepBudgetSpent` | `true` when a step budget of the current span, or of an enclosing one, is spent. Always `false` outside any span. |
| `ce.stepsLeft` | The steps left in the budget of the innermost `withStepBudget` span, negative once it is spent; `undefined` when no step budget is active. Inside the span, `steps - ce.stepsLeft` is the number of steps used, and `ce.stepsLeft < 0` tells that this span's budget, not an enclosing one, is spent. |
| `ce.derivativeBudgetSpent` | `true` when a differentiation declined because of the derivative budget of the current span, or of an enclosing one. Always `false` outside any span. |
| `ce.derivativeNodesLeft` | The nodes left in the budget of the innermost `withDerivativeBudget` span, never negative; `undefined` when no derivative budget is active. Inside the span, `nodes - ce.derivativeNodesLeft` is what the differentiations of the span took. |

</div>

These properties describe the span that is active in the current synchronous
code. Code that runs after an `await` is outside the span, even when the
`await` is inside the `withTimeLimit` callback: it reads `Infinity`, `false`
and `undefined`.

A loop of your own that runs inside a span, and does work the engine does not
see (walking expressions, building a list), reads `ce.timeRemaining` to stop
on time:

```js
ce.withTimeLimit({ ms: 50, label: "my-app:layout" }, () => {
  for (const item of items) {
    if (ce.timeRemaining <= 0) break;
    layOut(item);
  }
});
```

When a budget is spent, code between the throw and the end of the span can
catch the `CancellationError` and return a value anyway. That value is
partial. Before you store a value computed in the span in a cache, read
`ce.stepBudgetSpent`, so that the cache does not keep a partial value.

### `ce.timeLimit` has been removed

Earlier versions armed a global, implicit deadline around every
`evaluate()`/`simplify()` through the `ce.timeLimit` property (default 2000ms).
Its scope was never well-defined — "the current evaluation" is not a region you
can point at — and a span silently overrode it with no indication in the API.

`ce.timeLimit` was deprecated in the previous minor release and is now
**removed**. There is no implicit deadline anymore: an `evaluate()` outside a
span runs unbounded, and `withTimeLimit()` spans are the only way to arm one.
If you relied on the old 2000ms ambient default, wrap the work you want
bounded in a span:

```js
const r = ce.withTimeLimit({ ms: 500, label: "my-app:eval" }, () =>
  expr.evaluate()
);
```

For a blanket bound, this is a single wrap at your application's entry point.

**Numerical integration is special.** Monte Carlo integration (`NIntegrate`,
or `N()` on an `Integrate` expression) does not throw when it runs out of time.
Instead it returns the estimate computed from the samples taken so far, with a
correspondingly larger error bound: a partial estimate is more useful than no
answer.

## Iteration and Recursion Budgets

Time is not the only way a computation can run away. Two count-based budgets
bound structural growth independently of the clock:

<div className="symbols-table">

| Property | Default | Description |
| :--- | :--- | :--- |
| `ce.iterationLimit` | 1 024 | Maximum iterations of a looping control structure (`Loop`, `Comprehension`, `While`, `FixedPoint`) and of collection iteration |
| `ce.recursionLimit` | 256 | Maximum depth of user-function recursion and nested lazy collection expansion |

</div>

When the iteration limit is exceeded, a `CancellationError` with cause
`"iteration-limit-exceeded"` is thrown:

```js
ce.iterationLimit = 10_000;

// A loop over a billion elements: aborts after 10,000 iterations
ce.box(["Loop", ["Add", "i", 1], ["Element", "i", ["Range", 1, 1e9]]]).evaluate();
// ➔ throws CancellationError, cause: "iteration-limit-exceeded"
```

When user-function recursion exceeds `ce.recursionLimit`, a `CancellationError`
with cause `"recursion-depth-exceeded"` is thrown instead.

The same error is thrown when the JavaScript stack is nearly full before the
depth reaches `ce.recursionLimit`. Each nested call uses several kilobytes of
the stack, so a higher `ce.recursionLimit` does not always allow a deeper
recursion. With the default stack of Node.js, about 1 MB, a function with one
`If` and one addition in its body reaches about 140 nested calls in a new
process, and more after the JavaScript engine has optimized the code.

Materializing a lazy collection uses the same limit when an element is
itself a lazy collection. The engine counts nested views along each branch,
including successive maps over the first source of a nested map. Sibling
elements have independent budgets. To protect the host stack, expansion
stops at 256 levels even if the configured limit is higher or disabled.
Reading one element need not expand the collection it returns.

Setting `ce.iterationLimit` to `0` or a negative value disables the iteration
limit; a span (if any) still applies.

The iteration limit applies to the interpreter only. Compiled code does not
read it: a compiled loop is bounded by the compile option `iterationBudget`
(see the compilation guide), and has no bound without it.

The built-in symbolic integrator and the variation-of-parameters step of
`DSolve` each have a fixed budget of 100,000 steps. The budget counts each
step of the search, the simplification rules tried included, so the result is
the same on every machine. When the budget is spent, the result is the
unevaluated `Integrate` or `DSolve` expression; no error is thrown. A
`withTimeLimit()` span of the caller still applies, and its expiry reaches the
caller.

An Epsil program has no iteration limit. The first time an engine runs a
program (`executeEpsil`, or the `epsil` command), the default limit is removed,
and it stays removed for every later evaluation on that engine, Epsil or not,
so that a lazy collection a program returns can be read in full. A limit you
assign to `ce.iterationLimit` yourself is kept, and it applies to Epsil
programs too. A host that shares one engine between Epsil and other evaluation,
and wants the cap for the latter, assigns `ce.iterationLimit` after the program
has run.

A preview of a lazy collection (`toString()`, or `evaluate()` with a number or
a `[head, tail]` pair as `materialization`) of a collection that is not known
to be finite keeps a bound on such an engine: it reads only
the first elements, and it stops after 1024 elements in a row that a `Filter`
of an infinite collection rejects or a `Dedup` of one drops. The collection
then shows as written. The walk of a finite collection, a loop, and the default
maximum of `FixedPoint` keep the absence of a limit. After an Epsil program, `Filter(PositiveIntegers, x ↦ x < 5)`,
which has 4 elements, shows as written, not as a walk that never ends. A
collection that is known to be finite has no bound:
`Take(Filter(Range(1, ∞), x ↦ x > 2000), 3)` shows `[2001,2002,2003]`, and a
finite view that asks for more elements than exist,
`Take(Filter(Range(1, ∞), x ↦ x < 5), 6)`, does not end.

On an engine with an iteration limit, a preview that reaches the limit also
shows the collection as written: `Filter(Range(1, ∞), x ↦ x < 5)` shows as
`Filter(Range(1, +oo), (x) => x < 5)`. The mark `...` at the end of a preview
means that more elements were found: `Filter(Range(1, ∞), x ↦ x < 7)` shows as
`[1,2,3,4,5,...]`.

A read of one element of a `Filter`, `TakeWhile`, `DropWhile` or `Dedup` that
reaches the limit stays unevaluated, because the element is not known: with the
default limit, `First(Filter(Range(1, 3000), k ↦ k > 2000))` stays as written,
and with `ce.iterationLimit = 5000` it is `2001`.

The experimental `compileHostProgram()` in
`@cortex-js/compute-engine/epsil` has its own optional `limits`.
`iterations` counts loop passes per top-level statement including calls,
`recursion` bounds active calls and `elements` caps each range.
`timeMs` and `cancellation` are cooperative during execution. Use a
worker with an external deadline for hard stops, including preparation.
See [Compiling an isolated script](/implementation/#compiling-an-isolated-script-experimental).

The time of an Epsil program is bounded by a span around the call, or by the
option `timeLimitMs` of `executeEpsil()` and `executeEpsilAsync()`, which
bounds the whole run. When it expires, the statement that is running gets the
error value `["Error", message, "timeout"]`, which is the value of the program,
and no later statement runs:

```js
const result = executeEpsil(ce, 'let n = 0\nwhile true { n += 1 }', {
  timeLimitMs: 30,
});
result.value.op2.string;
// ➔ "timeout"
```

A time limit does not protect the host from a program that allocates without
bound: a browser tab can run out of memory in a few seconds. The option
`allocationLimit` of `executeEpsil()` and `executeEpsilAsync()` is the number
of elements that the collections made during the run may have in total: the
operands of a list or of another expression, the code units of a string, the
cells of an array, the entries of a dictionary and the fields of an object.
When the run passes it, the
statement that is running gets the error value
`["Error", message, "allocation-limit"]`, and no later statement runs:

```js
const result = executeEpsil(
  ce,
  'let xs = [1, 2, 3, 4]\nfor i in 1..30 { xs = sort(join(xs, xs)) }',
  { allocationLimit: 1_000_000 }
);
result.value.op2.string;
// ➔ "allocation-limit"
```

The count is the total of what the run makes, not the size of what is still in
memory: a collection that the program makes and then drops counts too, so
`xs = append(xs, i)` repeated `n` times counts about `n²/2` elements. A lazy
collection counts only the elements that are made: `sum(join(xs, xs))` reads
the elements one at a time and makes no list. But a `join` that is evaluated,
as in `ys = join(xs, xs)`, counts the elements of its operands, also when it
keeps them in a lazy view and copies none: such views can share their
operands, so `xs = join(xs, xs)` repeated `n` times counts about `2ⁿ⁺¹`
elements. A collection is counted when it
is made, so one operation can make one collection past the limit before the
run ends; `arrayFrom` and `stringRepeat` check the limit before they allocate.
On `executeEpsilAsync()`, the collections that another evaluation on the engine
makes while the run waits count too.

Only the `interpret` mode counts: compiled code does not count the collections
that it makes, so `allocationLimit` with the `compile` or `compile-only` mode
throws an `Error`. A limit of `Infinity` sets no limit and is accepted in each
mode.

The option `elementLimit` bounds the size of each value that the program
keeps, not the total that it makes. After each top-level statement, the run
counts the elements of the value of each top-level name that the statement
declares or assigns, or the value of the statement when it writes no name. An
operand of a list or a tuple is one element, and the operands of a nested list
or tuple count too: `[(1, 2), (3, 4)]` has 6 elements. Another collection
counts its number of elements. Over the limit, the statement gets the error
value `["Error", message, "element-limit"]` and no later statement runs, so a
program cannot make a large list and then make it small again:

```js
const result = executeEpsil(ce, 'let L = [1, 2, 3, 4, 5, 6]\nL = [1]\nL', {
  mode: 'compile',
  elementLimit: 5,
});
result.value.op2.string;
// ➔ "element-limit"
```

The check is in each mode. In the `compile` and `compile-only` modes, it counts
the JavaScript arrays that compiled code made, with no conversion. It runs
between statements: it does not stop a statement while it makes a large list.

## Asynchronous Evaluation

For long-running computations, `evaluateAsync()` evaluates without blocking the
event loop and accepts an `AbortSignal` so a caller can request cancellation:

```js
const controller = new AbortController();

// Request cancellation if the evaluation is still running after one second
setTimeout(() => controller.abort("user-canceled"), 1000);

try {
  const result = await expr.evaluateAsync({ signal: controller.signal });
  console.log(result.toString());
} catch (err) {
  if (err instanceof CancellationError) console.log("Canceled:", err.cause);
}
```

Be aware of what async cancellation can and cannot do today:

- **Cooperative, not preemptive.** An `abort()` is honored only at the points
  where the engine checks the signal. Today those checks are reached by
  `Loop`, `Factorial`, `Sum` and `Product`; other operators run their
  synchronous evaluation to completion and cannot be interrupted by a signal.
- **A synchronous tight loop blocks delivery.** JavaScript is
  single-threaded. If an uninterruptible operator is spinning, the
  `abort()` callback cannot even run until it yields, so cancellation may be
  delayed indefinitely or never observed for that call.
- **Not a runaway guard.** For untrusted or genuinely unbounded work, an
  `AbortSignal` is not sufficient protection. Bounding such work reliably
  requires isolating it in a Web Worker or a separate process that you can
  terminate from the outside.

For most work, a time span (`withTimeLimit`) and the iteration/recursion
budgets are the appropriate bounds; reach for async cancellation when you need
a user-facing "cancel" affordance on the interruptible operators above.
