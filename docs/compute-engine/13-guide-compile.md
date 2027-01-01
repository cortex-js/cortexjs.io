---
title: Compiling Expressions
description: Compile expressions into functions, run compiled Epsil programs and check which operations each compilation target supports.
slug: /compute-engine/guides/compiling/
---

<Intro>
The Compute Engine can compile **LaTeX expressions** to **JavaScript functions**!
</Intro>

## Introduction

Some expressions can take a long time to evaluate numerically, for example if
they contain a large number of terms or involve a loop \\((\sum\\) or
\\(\prod\\)).

In this case, it is useful to compile the expression into a JavaScript function
that can be evaluated much faster.

For example this approximation: $ \pi \approx \textstyle\sqrt{6\sum^{10^6}_{n=1}\frac{1}{n^2}} $

```live
// import { parse, compile } from '@cortex-js/compute-engine';
const expr = parse("\\sqrt{6\\sum^{10^5}_{n=1}\\frac{1}{n^2}}");

// Numerical evaluation using the Compute Engine
console.time('evaluate');
const evaluated = expr.evaluate();
console.timeEnd('evaluate');
console.log(evaluated.toString());

// Compilation to a JavaScript function and execution
console.time('compile');
const result = compile(expr);
console.timeEnd('compile');
console.log(result.run?.());
```

## Compiling

**To get a compiled version of an expression** use the `compile()` function:

```javascript
import { compile } from '@cortex-js/compute-engine';

const f = compile("2\\prod_{n=1}^{\\infty} \\frac{4n^2}{4n^2-1}");
```

**To evaluate the compiled expression** call the `run` method on the
`CompilationResult` returned by `compile()`:

```javascript
console.log(f.run());
// ➔ 3.141592653589793
```

If the expression cannot be compiled, the `result.success` property will be
`false`.

A boxed `Program` from Epsil parsing can be passed directly to `compile()`.
Its declarations and global function signatures are already canonical; compilation
uses the existing sequence compiler. For example, a paired declaration
`let g: (integer) -> integer; function g(k) { k + 1 }; g(1)` compiles to a
JavaScript result of `2`. Invalid subexpressions still prevent compilation.
Compilation returns the final result; it does not provide interpreted Program
statement callbacks or publish variable values back to the caller's scope.

For an isolated numerical Epsil script, the experimental
`compileHostProgram(source, options?)` export of
`@cortex-js/compute-engine/epsil` prepares a whole script for repeated
execution with finite real inputs. It accepts a scalar final expression
and declines unsupported operations, prints and warnings before execution.
A completed run returns a binary64 number or boolean. See
[Compiling an isolated script](/implementation/#compiling-an-isolated-script-experimental)
for linking, execution limits and terminal outcomes.

### Targets

The `to` option of `compile()` names the target. There are three:

- **`javascript`** (the default): a JavaScript function, run with `run()`.
- **`glsl`**: GLSL code for a WebGL 2 shader (see
  [What the GLSL Target Compiles](#what-the-glsl-target-compiles-cancompile)).
- **`interval-js`**: a JavaScript function that computes with interval
  arithmetic (see [Interval Arithmetic](#interval-arithmetic)).

Every engine compiles to the three targets, also an engine made from the
`@cortex-js/compute-engine/core` entry:

```javascript
import { ComputeEngine } from '@cortex-js/compute-engine/core';
import { compile } from '@cortex-js/compute-engine/compile';

const ce = new ComputeEngine();
compile(ce.box(['Sin', 'x']), { to: 'glsl' }).code;
// ➔ "sin(x)"
```

Another name in `to` is a decline whose `error` lists the three targets
(with `fallback: false`, it throws). The targets are not configurable. Version 0.194.0 removed the custom targets
(`ce.registerCompilationTarget()`, the option `target`, the classes
`JavaScriptTarget`, `GLSLTarget` and `BaseCompiler`) and the options
`functions`, `operators`, `imports`, `preamble`, `strictTypes` and
`broadcast`. A call that passes one of these options throws an error that
names the option and its replacement. The option `callerLocals` is accepted
and ignored. See the migration note in the
0.194.0 changelog entry.

### Validation and Fallback Behavior

`compile(expr, options)` checks the shape of each option (`to`, `vars`,
`inputs`, `fallback`, `constantFold`, …) and throws for an option of a wrong
type or a removed option.

By default, `compile()` falls back to interpretation (`success: false` with a
`run` function). To disable fallback and fail fast, set `fallback: false`.

```mermaid
flowchart TD
  call["compile(expr, options)"] --> ok{"every operator lowers<br/>for this target?"}
  ok -- yes --> success["success: true<br/>run() executes the generated code"]
  ok -- no --> fb{"options.fallback"}
  fb -- "false" --> throw["throws, with the reason"]
  fb -- "default" --> fail["success: false<br/>error says why<br/>run() uses the interpreter"]
  fail --> why["operand shape not supported,<br/>a target gap for a known operator,<br/>or an unknown operator"]
```

The three reasons are described under
[Why a compilation declined](#why-a-compilation-declined).

### The `run()` Contract: Shaped Inputs, Read-Only Results

On the `javascript` target, `run()` requires inputs of the shape the compiled
code reads, and treats its results as read-only. The runner does a constant
amount of work per binding on each call, one `typeof`:

- a `{re, im}` value bound to a real binding throws a `TypeError` that names
  the binding (the unsigned pole `~oo` is projected to `Infinity` instead);
- a plain number bound to a complex binding is lifted to `{re, im: 0}`;
- a string or a typed array (`Float64Array`, …) bound to a binding the code
  reads as an array is refused: the compiled code reads plain arrays only, so
  convert a typed array once on your side with `Array.from(typed)`.

The string refusal applies to a binding declared with a bare collection type
(`indexed_collection`, `collection`, `list`), with a collection of non-text
elements (`list<number>`), with `list<string>` or `list<character>`, or whose
collection type the engine inferred from its uses. Compiled code would read
the string as UTF-16 code units, not as characters, so the `TypeError` names
the binding and says so. A binding whose type admits a string (`string`,
`indexed_collection<character>`) is not refused. These entry checks are on by
default; `compile(expr, { entryChecks: false })` turns them off, for a caller
that validates its own inputs. A mutable array input (`array<T>`) must belong to
the engine that compiled the expression. The array check still runs with
`entryChecks: false`.

```javascript
ce.declare('L', 'list<number>');
const f = compile(ce.box(['Sum', 'L']));
f.run({ L: 'abc' });
// ➔ throws TypeError: `L` is compiled as a JavaScript array, and compiled
//   code does not accept a string for it: it would read the string as UTF-16
//   code units, not as characters. Pass an array, or declare the binding
//   `string` to compile text.
```

A number bound to a binding declared as a list is not refused at entry, and
the result is undefined:

```javascript
f.run({ L: 5 });
// ➔ throws RangeError: a loop of more than 2^32 iterations
```

Nothing else is checked, converted, or copied:

- a value of another type is not refused, and the result is undefined: it
  can differ from the value of the interpreter, and between targets. With
  `x` declared `real`, `x + 1` gives `2` for `x = true` and `"ab1"` for
  `x = "ab"`. See [Supplying Inputs](#supplying-inputs);
- the entries of a list input are never read. A `{re, im}` object, a string
  or a typed array at an entry of a list the code reads on the real lane
  computes with that value, as it would in plain JavaScript;
- a returned collection or `{re, im}` object is the value the code built. It
  may be a value the runner keeps for every later call (a hoisted constant
  list, a bound symbol value), so do not write to a result: copy it first if
  you need to change it.

The result convention is kept: a value whose imaginary part is exactly zero
comes back as a plain number, inside a collection too, and a collection is
copied only when such a cell has to be rewritten. That check is one `typeof`
per cell of a returned collection, with no allocation.

The interpreter is the route that validates: evaluate the expression with
`.evaluate()` or `.N()` to diagnose a wrong input shape.

```typescript
const fn = compile(expr, { to: 'javascript' }).run!;
const T = Array.from(float64Board); // convert a typed array once
const v = fn({ x, y, T });          // no per-call walk, copy or check of T
```

### Running Compiled Code Without the Engine

The entry point `@cortex-js/compute-engine/runtime` exports
`createJavaScriptRuntime(options)`: the helper bundle that `run()` uses, with
no engine behind it. Store a `javascript` `CompilationResult` and run it on a
page, in a worker or on a server with `runtime.load(result)`:

```typescript
import { compile } from '@cortex-js/compute-engine';
import { createJavaScriptRuntime } from '@cortex-js/compute-engine/runtime';

const result = compile(ce.parse('x^2 + 1'), { to: 'javascript' });

const runtime = createJavaScriptRuntime({});
const f = runtime.load(result);
f({ x: 3 });
// ➔ 10
```

`load()` reads the `code`, `entryPlan`, `reconstructionDigits` and
`runtimeVersion` fields of the result, and the `preambleOnce` field when the
code has a preamble (with `k` declared `integer`, `At([1, 2, 3], k)` has one,
the definition of the helper `_at`). It
evaluates the definitions that read nothing per call (a constant list, a
memo) once, and it applies the same input steps as `run()`: a number given
for a complex binding is lifted, `~oo` given for a real binding is projected
to `Infinity`, another `{re, im}` value given for a real binding is refused,
and a string or a typed array given for a binding read as an array is
refused. `load()` throws when `result.runtimeVersion` is not
`runtime.runtimeVersion`, or when the stored code has none.

To run the stored code on a worker pool, the runtime entry also exports
`createKernelPool`, and `runtime.loadBroadcastAsync(result, { workers })`
returns the `broadcastAsync()` of the result: the same options (`out`,
`deadline`, `signal`, `chunk`, `inline`) and the same result (`done`, `route`,
`reason`), with `willUsePool(cells)` and `shippable`. The pool workers run the
entry `@cortex-js/compute-engine/kernel-worker`, so a worker that loads
stored code does not import the engine bundle.

```typescript
import {
  createJavaScriptRuntime,
  createKernelPool,
} from '@cortex-js/compute-engine/runtime';

const workers = createKernelPool({
  create: () =>
    new Worker(
      new URL('@cortex-js/compute-engine/kernel-worker', import.meta.url),
      { type: 'module' }
    ),
});
const run = createJavaScriptRuntime().loadBroadcastAsync(stored, { workers });
const { out, done, route } = await run({ x: xs }, { deadline: 100 });
```

Store the whole result, for example as `JSON.stringify(result)`, not only
the fields that `load()` reads. `loadBroadcastAsync()` sends a batch to a
worker only when the stored result has `shippable: true`. A host that copies
some fields and leaves out `shippable` gets every batch on the calling
thread, with `reason: 'not-shippable'` and no error. `workers` must be a pool
from `createKernelPool()`: another value throws a `TypeError`. The stored
fields are copied when the code is loaded, so load it again after a change.

The runtime exposes `load`, `frame`, `setFrame`, `iterationLimit`, `deadline`
and `runtimeVersion`. The module also exports `sysHelpers`, the stateless
helpers that compiled code calls as `_SYS.<name>`, which a runtime inherits.
A host that lowers its own operators the same way calls them from there:

```js
import { sysHelpers } from '@cortex-js/compute-engine/runtime';

sysHelpers.binomial(8, 3); // 56
```

The names and signatures of these helpers follow the code of a compilation
and can change in any release: compare `runtimeVersion`. The engine-bound
helpers (the random draws, `integrate`, `tick`) are members of a runtime,
not of `sysHelpers`. The options give the runtime the state it cannot read from an engine:

- `random`: the source of random draws outside a `WithRandomSeed` frame, and
  of the Monte-Carlo samples of the integrals. `null` denies draws; a draw
  then throws an error whose `name` is `CapabilityDeniedError` (test `e.name`,
  not `instanceof`: the class differs in each bundle).
- `frame`, or `runtime.setFrame()`: the frame of an interpreted
  `WithRandomSeed` that the code is called from (`{ seedLo, seedHi, next }` or
  `{ seed, next }`). After the call, `runtime.frame.next` is the advanced
  counter.
- `iterationLimit`: deprecated, with no effect. `ce.iterationLimit` applies
  to the interpreter only; compiled code is bounded by the compile option
  `iterationBudget` (see "Limiting Loops").
- `deadline`: an optional time after which the shuffle and choice loops throw.

A seeded program gives the same values interpreted, with `run()` and from the
stored code. A name that holds draws over literals under a number as the seed,
such as `a := WithRandomSeed(7, RandomChoice([0, 1), 3))`, compiles as its
value, a constant list, also on `glsl` and `interval-js`; so does a sum,
difference, product or quotient of numbers and such values, such as
`2·WithRandomSeed(7, RandomChoice([0, 1), 3)) - 1`. On JavaScript, a comprehension can
also read a list such as `D := WithRandomSeed(7, RandomChoice([0, 1), N))`
where `N` is an input. The first read at each site draws the list, and
later iterations reuse it while the count stays the same. The seed must be
constant and the count must have no side effects for this optimization.

For a simulation, you can draw pairs in a local Epsil declaration
such as `let pairs = [(random(), random()) for k in 1..n]`. JavaScript
draws both numbers at each step, even if you never read the list.
Reading it twice reuses the same samples. Use one range with no side
effects or guard, and keep the local unchanged after declaration.
An inline comprehension of draws can be lazy and still declines.
Seeded code retains the `seeded-draw-order` warning.

A `vars` entry that is not a read of the inputs object (for
example `vars: { c: 'Math.PI' }`) is copied into the code as text, so the
name it reads must exist where the code runs.

### Inputs That Change at Each Call: `sampled` and `prepare()`

A plot calls the compiled function at many points, and a slider keeps its value
for all of them. Name the inputs that change at each call in `sampled`. The
result then has `prepare()`, which takes the other inputs and gives a function
of the sampled ones:

```javascript
const f = compile(ce.parse('y - \\sum_{k=1}^{s} k^2'), { sampled: ['y'] });

const at = f.prepare({ s: 10 }); // when `s` changes
at({ y: 400 });
// ➔ 15
at({ y: 385 });
// ➔ 0
```

The function that `prepare()` gives computes the sum once, at its first use.
`f.run({ s: 10, y: 400 })` gives the same value and computes the sum at each
call. A part that a condition guards is computed only when the condition needs
it. A part that draws a random number is computed at each call.

- Call `prepare()` again when an input that is not sampled changes. Do not
  change a list that you gave to `prepare()` in place.
- `prepare()` is on the result of an expression, for the targets `javascript`
  and `interval-js`, also when nothing can be kept or the compilation declined.
  A compiled function (`calling: 'lambda'`) does not have it.
- `broadcast()` and `broadcastAsync()` compute such a part once in each batch
  (or slice of it) when the columns and the index axes are sampled inputs.
- To run stored code, use `loadPrepared(result)` of `createJavaScriptRuntime()`
  or `createIntervalRuntime()` in place of `load(result)`, and store the field
  `sampled` of the result.

### Evaluating Many Points at Once: `broadcast()`

A plotter samples a function once per pixel column, or once per cell of an
implicit plot, and `run()` converts its argument object and wraps its result
on every call. `broadcast(inputs, options)` takes the inputs of every cell at
once and writes every result into one `Float64Array`: the conversions run once
per batch, the compiled body once per cell. Measured 2026-10-20: 20 % faster
than `run()` per cell on the main thread, and the batch is what a worker
thread receives (below). It is present on a `javascript` result compiled from
an expression (`calling: 'expression'`) and on an `interval-js` result
compiled from an expression.

```javascript
const f = compile(ce.parse('\\sin(x)\\cos(y) + a'));

const xs = new Float64Array([0, 0.5, 1]);
const ys = new Float64Array([0, 1]);

// Six cells: the two arrays are the axes of a grid, `x` varying fastest.
f.broadcast({ x: xs, y: ys, a: 0.5 }, { layout: 'grid' });
// ➔ Float64Array [0.5, 0.979…, 1.341…, 0.5, 0.759…, 0.954…]

// Three cells: every array holds one value per cell.
f.broadcast({ x: xs, y: new Float64Array([1, 1, 1]), a: 0.5 });
```

**Inputs.** `inputs` maps each free variable to a `Float64Array` or to a
number. A number is the same value for every cell (a document variable). With
the default layout, `'cells'`, every array holds one value per cell (for
`interval-js`, a `lo, hi` pair per cell) and all have the same cell count.
With `layout: 'grid'` the arrays are the axes of a regular grid, in key order
of `inputs`, the first varying fastest; the cell count is the product of their
lengths and nothing is expanded on the caller's side. `options.out` is a
caller-owned output array, filled and returned instead of a new one; it must
hold at least `outputs` values per cell (below).

**Reusing calculations within a batch.** If you sample a formula at many
points while a parameter stays fixed, give its name in `frameInputs`.
The JavaScript compiler can compute expensive terms once per synchronous
`broadcast()` call. Each call uses the current values.

```javascript
const wave = compile(ce.parse('x + \\sin(t)'), { frameInputs: ['t'] });
const x = Float64Array.of(0, 1, 2);
wave.broadcast({ x, t: 0 });           // Float64Array [0, 1, 2]
wave.broadcast({ x, t: Math.PI / 2 }); // Float64Array [1, 2, 3]
```

You can pass the same list of slider names to every formula. The compiler
ignores unused names and names read only through `vars`. For example,
`frameInputs: ['t', 'unused']` works like `frameInputs: ['t']` above.

This is a performance hint. You can still supply a column or grid index
for `t`, in which case it varies as usual. In a sum, a term such as
`sin(k t)` can be stored once for each index `k` and reused at every
point. Use `frameInputs: []` to request tables that need only the index
and constants. The first matching batch can take longer to compile.
The same hint works with `broadcastAsync()`. Each chunk prepares its own
values on the calling thread or on a worker. Smaller chunks can repeat
more work. Use the same compiled result for both batch methods so that
the worker pool receives the hint too.

The hint applies to supported strict-mode JavaScript expressions.
It leaves `run()`, reloaded code and other targets unchanged.

**Index axes** (`grid` layout only). A variable that `options.indexes` names
is an axis whose value at each cell is the cell's position along that axis.
Its input is the axis length `n`, a non-negative integer, and the variable
takes the values `0, 1, …, n − 1`. The axis has its place in key order of
`inputs`, as a column `0 … n − 1` would, but no column is built, sent to a
worker or read. A kernel that reads a shared list by cell position declares
the index with a type such as `integer<0..>`; the values that the engine gives
are then in range by construction:

```javascript
ce.declare('F', 'list<number>');
ce.declare('m', 'integer<0..>');
ce.declare('n', 'integer<0..>');
const g = compile(ce.parse('F_{m + 4n + 1}'));

// 3 × 2 cells, `m` varying fastest: the same values as the columns
// m: [0, 1, 2] and n: [0, 1].
const F = [10, 11, 12, 13, 14, 15, 16, 17];
g.broadcast({ m: 3, n: 2, F }, { layout: 'grid', indexes: ['m', 'n'] });
// ➔ Float64Array [10, 11, 12, 14, 15, 16]
```

For `interval-js`, an index axis gives the point interval of each index. A
name in `indexes` must be a key of `inputs` and must not be a shared input;
with the `cells` layout the option throws.

**Shared inputs** (`javascript` only). An input can also be bound once for the
whole batch and read by index in the expression, for example the field values
of a grid that each cell reads around its own index:

```javascript
ce.declare('F', 'list<number>');
ce.declare('i', 'integer');
const f = compile(ce.parse('F_{i+1}'));

f.broadcast({ i: new Float64Array([0, 1, 2]), F: [1, 2, 3, 4] });
// ➔ Float64Array [1, 2, 3]
```

A variable is shared when the compiled code reads it as a list (its declared
type is a list type), or when `options.shared` names it: `{ shared: ['G'] }`
is the way to share a variable that has no declared type. Each name in
`shared` must be a key of `inputs`. A shared input is a plain array of numbers
or a `Float64Array`. A shared input is not a column of the `cells` layout and
not an axis of the `grid` layout: it does not count toward the cells. A plain
array for any other variable throws.

**Declared types.** `broadcast()`, `broadcastAsync()` and a kernel worker run
the compiled body once per cell. A declared type of an input is a promise of
the host: when an input breaks its declared type (a fractional `i` for
`integer<0..>`, a string in a list declared `list<number>`), the result is
not defined. The option `broadcast` of `compile()`, which built a second body
for batches, was removed in 0.194.0: call `broadcast()` of the result.

**Output of a `javascript` result.** One value per cell by default. A boolean
is `1` or `0`; a complex value with a zero imaginary part is its real part; a
cell whose evaluation throws, or gives any other non-number (a complex value
with a non-zero imaginary part, a list), is `NaN`. Cell for cell, the value is
the one `run()` gives: the same compiled body runs with the same conversions.
A length mismatch throws before the loop. A variable left out, or a value
outside its declared type (a boolean for a variable declared `real`), is not
refused: the result is undefined. With `a` left out, the example above gives
`NaN` in every cell.

**Several outputs per cell.** An expression whose type is a tuple of two or
more elements that can be numbers writes that many values per cell into the
same output array. An element typed `unknown` counts: `(x, y)` with undeclared
`x` and `y` writes two values per cell. An element that cannot be a number,
such as a string, gives one value per cell. With
`m` values per cell, cell `c` is at `[m·c, m·c + m)`. The result reports the
inferred `m` as `broadcastOutputs` (absent when it is 1), and
`options.outputs` (a positive integer) overrides it.

```javascript
const g = compile(ce.parse('(i, 2i)'));
g.broadcastOutputs;                                 // ➔ 2
g.broadcast({ i: new Float64Array([1, 2, 3]) });
// ➔ Float64Array [1, 2,  2, 4,  3, 6]
```

With more than one value per cell, the elements of an array answer go through
the conversions above one by one; an element past the end of the array is
`NaN`, and an answer that is not an array, or a cell that throws, is `NaN` in
every slot. With one value per cell (`outputs: 1`), an array answer is `NaN`,
as before. `shared` and `outputs` are `javascript` options: an `interval-js`
result throws a `TypeError` for either.

**Output of an `interval-js` result.** A `lo, hi, kind` triple per cell, at
offsets `3·i`, `3·i + 1` and `3·i + 2`. The kinds are the `INTERVAL_KIND`
codes, exported from the main entry and from
`@cortex-js/compute-engine/interval`:

| Code | Meaning | `lo`, `hi` |
|------|---------|------------|
| `interval` | an ordinary enclosure; a half-infinite bound is ordinary | the enclosure |
| `empty` | no value on the input (`sqrt([-2, -1])`) | NaN |
| `entire` | every real; nothing can be said | NaN |
| `singularPole` | the input crosses a pole (`1/x` on `[-1, 1]`) | NaN |
| `singularJump` | the input crosses a jump (`floor`) | the values on both sides |
| `partial` | part of the input is outside the domain (`sqrt([-1, 4])`) | the values inside |
| `boolTrue`, `boolFalse`, `boolMaybe` | a compiled comparison or logical expression | NaN |
| `error` | this cell threw, or gave bounds that are not numbers or are reversed | NaN |

A cell never rejects the batch. The `domainClipped` side of a `partial`
result and the `at` and `continuity` of a `singular` result are not reported.

```javascript
const g = compile(ce.parse('\\sqrt{x}'), { to: 'interval-js' });
g.broadcast({ x: new Float64Array([1, 4, -2, -1, -1, 4]) });
// ➔ [1, 2, INTERVAL_KIND.interval,  NaN, NaN, INTERVAL_KIND.empty,  0, 2, INTERVAL_KIND.partial]
```

### Worker Threads: `broadcastAsync()` and the Kernel Pool

`broadcastAsync(inputs, options)` takes the same inputs and `out` as
`broadcast()`, plus a `signal` (an `AbortSignal`), a `deadline` (milliseconds
of wall clock for the whole batch), a `chunk` (cells per task) and `inline`
(see below). It resolves to `{ out, done, route, reason }`, where `done` is
the number of leading cells that are valid: every cell, or fewer when the
deadline or the signal stopped the batch; the cells after `done` are
untouched. `route` is `'pool'` when workers ran the batch and
`'calling-thread'` when it ran (or, with `inline: false`, would have run) on
the calling thread; `reason` says why the pool did not take it:
`'no-pool'` (`ce.workers` is not set), `'pool-unusable'` (the workers hold
another runtime version), `'not-shippable'`, `'below-threshold'` or
`'pool-declined'` (a worker failed during the batch).

`broadcastAsync()` takes `shared` and `outputs` as `broadcast()` does; `done`
is still a count of cells, not of values. On a pool, the shared inputs go to
each worker once per call, with the first slice of the call that the worker
receives, and the worker keeps them until the call ends; each later slice
carries only its own cells. A `Float64Array` shared input is copied for each
worker and transferred, a plain array is cloned. The default stride travels
with the stored result (`broadcastOutputs`), so a worker and
`createJavaScriptRuntime().loadBroadcast(result)` lay out the cells the same
way, and the runtime reads the shared inputs from the stored entry plan.

Without a worker pool it runs the batch inline, in slices between yields to
the event loop, so a deadline still applies and a long batch does not block a
frame. The first slice also runs after a yield: no cell is computed before
`broadcastAsync()` returns. With a pool it splits the cells into one slice per worker (or `chunk`
cells per slice), ships them, and writes each returned slice into `out` as it
arrives. A batch under a threshold runs inline in any case: the pool measures
the cells per millisecond of each compiled function from its inline batches,
and ships a batch only when its serial time would exceed about 10 ms (before
the first measurement, 20 000 cells). Measured 2026-10-20 on an 18-core
machine: an implicit plot of 512×512 interval cells takes 175 ms inline and 34
ms on 8 workers; a 2000-column 1D plot takes under 2 ms and never ships.

A host that must never compute on the calling thread (a live plot that
repaints on every frame) has three tools:

- `inline: false` refuses the calling thread: when the pool would not take the
  batch, `broadcastAsync()` resolves at once with `done: 0`, computes nothing,
  and leaves the threshold measurement unchanged. When a worker fails during
  the batch, the cells the workers finished are kept and the rest is not
  computed.
- `result.willUsePool(cells)` says in advance whether a batch of that many
  cells would go to the pool, with the current `ce.workers` and threshold (for
  an `interval-js` result, `cells` counts intervals).
- `result.shippable` says whether the compiled result can run on a worker at
  all. It is `false` for code that draws random numbers and for a `vars`
  entry that names a host global (`vars: { c: 'Math.PI' }`); such a result
  always runs on the calling thread.

The engine creates no worker on its own. The host builds the pool and gives it
to one or more engines:

```javascript
import { ComputeEngine, createKernelPool } from '@cortex-js/compute-engine';

const pool = createKernelPool({
  // The worker file ships as one self-contained ES module,
  // `dist/esm-min/kernel-worker.js` (`@cortex-js/compute-engine/kernel-worker`).
  // Copy it next to your own files when your bundler does not resolve the
  // package at run time, and start it from its URL.
  create: () => new Worker(new URL('./kernel-worker.js', import.meta.url), { type: 'module' }),
  size: 4,        // default: one less than the hardware concurrency, at most 8
  prewarm: true,  // create the workers on idle time now, not on the first batch
});

const ce = new ComputeEngine();
ce.workers = pool;

const f = compile(ce.parse('\\sin(x)\\cos(y) + x^2 - y^2 - 0.3'), { to: 'interval-js' });
const { out, done } = await f.broadcastAsync(
  { x: xAxis, y: yAxis },
  { layout: 'grid', deadline: 30 }
);
```

In Node the factory returns a `worker_threads` `Worker` on the same file.

**An engine inside a worker.** When the engine itself runs in a dedicated
worker (to keep the page responsive), the code in that worker makes the pool,
with a factory that starts workers of its own (nested workers), and sets
`ce.workers` as above. Nothing comes from the page: the pool reads
`navigator.hardwareConcurrency`, which a worker has, and uses
`requestIdleCallback` for `prewarm` only when it exists. The worker URL must
be one that the worker can start, for example
`new URL('./kernel-worker.js', import.meta.url)` in a module worker. This was
checked on 2026-10-24 with a module worker that runs a batch and a `FindFit`
scan on its own pool of two nested module workers: same values as on one
thread, in Chromium 156, Firefox 157 and WebKit 27.2 (Playwright builds), and
with Node `worker_threads`. A pool made on the page cannot serve an engine in
a worker: the two threads would need a protocol between them, which does not
exist.

A worker reports the versions of the runtimes it holds; a stored result compiled
by another release is refused by the worker, and its slices then run inline.
`pool.dispose()` terminates the workers; a later batch creates them again. A
Content Security Policy must allow the worker script (`worker-src`) and
`new Function` in it (`'unsafe-eval'`): the worker rebuilds each function from
its text, as `createJavaScriptRuntime().load()` does. `SharedArrayBuffer` is
not needed; the arrays are transferred.

The two standalone runtimes have the same batch forms:
`createJavaScriptRuntime().loadBroadcast(result)` and
`createIntervalRuntime().loadBroadcast(result)` (from
`@cortex-js/compute-engine/interval`) rebuild a stored result as a
`broadcast()` function, with no engine behind it. An `interval-js` result
carries `runtimeVersion` for them, as a `javascript` result does.

### Parallel Loops: `runAsync()`

A `parallel for` loop (`ParallelLoop` in MathJSON) says that its passes are
independent. On all compilation targets it can compile as a `for` loop.
The passes run in order under the target's usual loop and body limits. The body may
change a variable declared outside the loop only with `+=` (`AddTo`). The
compilation declines (`success: false`, and `run()` evaluates the program
with the interpreter) when the body assigns such a variable another way, when
it has a `break` or a `continue` of the loop itself (one of an inner loop is
allowed), and when the program draws a random number or sets a random seed:
the interpreter runs each pass in a random frame of its own, which compiled
code does not have. GLSL and `interval-js` support scalar reductions such
as `parallel for k in 1..4 { s += k * x }`.

```javascript
ce.declare('H', 'list<integer>');
ce.declare('n', 'integer');

// let L = H
// parallel for k in 1..n { L[k % 3 + 1] += 1 }
// L
const count = compile(
  ce.box([
    'Block',
    ['Declare', 'L', "'unknown'", 'H'],
    [
      'ParallelLoop',
      ['AddTo', ['At', 'L', ['Add', ['Mod', 'k', 3], 1]], 1],
      ['Element', 'k', ['Range', 1, 'n']],
    ],
    'L',
  ])
);
count.success;                      // ➔ true
count.run({ H: [0, 0, 0], n: 100 }); // ➔ [33, 34, 33]; H is unchanged
```

A `javascript` result has `runAsync(inputs, options)`: the promise resolves
to the value of `run(inputs)`, and sends a `parallel for` to the engine's
worker pool (`ce.workers`, see the kernel pool above) when its passes only
add: to numbers (`s += e`) and to the elements of a list declared outside the
loop (`L[i] += e`), with no other read of them. The passes are split into one
range per worker, and the calling thread adds the partial sums in order. An
integer accumulator gets the value of `run()`; a real one can differ from it
in the last digits (the terms are added in another grouping). By default,
`runAsync()` estimates which route is faster. It accounts for the work per
pass, the data copied, and whether the pool or kernel needs to start, then
learns from completed runs at comparable sizes. Pass a positive
`options.minPasses` to select by pass count. `options.onLoop` reports where
each eligible loop ran. For an automatic decision, `dispatch.warmth` describes
startup state and `dispatch.basis` says whether the engine used an estimate,
a measurement, or a sample of the other route. `willParallelize()` checks
eligibility and pool availability. Supply a pass count to get an estimate
without input sizes. Read `parallelLoopFallbacks` for compile-time reasons, such as
`'accumulator-dependency'` or `'unsupported-position'`.

```javascript
ce.workers = pool;
const routes = [];
await count.runAsync(
  { H: [0, 0, 0], n: 30000 },
  { minPasses: 20000, onLoop: (r) => routes.push(r) }
);                          // ➔ [10000, 10000, 10000]
routes;                     // ➔ [{ passes: 30000, route: 'pool' }]
count.willParallelize();    // ➔ true
```

When the deadline of a `ce.withTimeLimit()` around `runAsync()` expires, the
promise rejects with that frame's `CancellationError`. The pool can give a
running worker a grace period to stop before replacing it. An error of a
pass rejects with the error that `run()` gives. Do not change
`inputs` until the promise settles: the program reads them after it waits.

JavaScript also compiles an eager numeric comprehension such as
`[k^2 parallel for k in 1..n]`. The supported form has one unguarded
clause that binds one name and a pure real scalar body. `run()`
evaluates it in order. If the comprehension qualifies for the pool,
`runAsync()` builds consecutive output slices on workers and joins them
in domain order. `onLoop`, `willParallelize()` and `minPasses` apply to
these comprehensions too.

### Limiting Loops: `iterationBudget`

A compiled `Loop` has no time check, so a loop that does not end stops the page
that runs it, also under `ce.withTimeLimit()`. When you run a document that you
did not write, set a limit when you compile it:

```js
const expr = ce.box(['Block', ['Declare', 'k', "'unknown'", 0],
  ['Loop', ['Assign', 'k', ['Add', 'k', 1]]], 'k']);
const { run } = compile(expr, { iterationBudget: 1e6 });
run({}); // throws a CancellationError, cause 'iteration-limit-exceeded'
```

Each iteration of a `Loop` adds one to one total for a call of the compiled
code, including nested loops and loops in the bodies of user functions. The next
call starts at 0. The limit is a count and not a time, so it stops at the same
pass on every machine. To get a time limit, measure the cost of a pass.

- `javascript` and `interval-js` throw. Stored code that you run with
  `createJavaScriptRuntime()` or `createIntervalRuntime()` keeps the limit.
- `broadcast()` gives `NaN` for a cell over the limit, as for any error of a
  cell. Each cell has its own count, so a batch costs up to cells × budget.
- `glsl` cannot throw: over the limit, the loops of the shader stop and the
  value is `NaN`. On this target the limit also applies to `Sum` and
  `Product`, and it is 10,000 passes when the option is not set (see "What
  the GLSL Target Compiles: `canCompile()`").
- A `Sum` or `Product` over the budget gives `NaN` and does not throw. On
  `interval-js` it gives the `entire` interval.
  JavaScript can reuse the previous sum when a list comprehension sums
  from 1 to each successive index, including through a small user function.
  The budget still applies to each sum's full range. For example, summing
  the integers from 1 to each index in `[1, 2, 3, 4]` with a budget of
  2 gives `[1, 3, NaN, NaN]`.
- On `interval-js`, a `Loop` over a `Range` of 2^32 elements or more gives the
  `entire` interval before its first pass, whatever the budget.

Without the option, the compiled code has no check.

### Constant Folding

A **pure** subexpression with no free variables is evaluated at compile time
and emitted as a literal instead of being lowered structurally:

```javascript
compile(ce.parse("\\sum_{n=1}^{10} n^2 + x")).code
// ➔ "(_.x + 385)"

compile(ce.parse("\\sqrt{2} x")).code
// ➔ "(1.4142135623730951 * _.x)"
```

In JavaScript, a direct read of a single mapped position with a known length
and a constant index in bounds can run just that callback, including a host
call. This also works for integer and boolean results. An index known only at
run time can still require the array. For example,
with `k` declared `integer`, the code of
`At(Map(y ↦ y^2, 1..6), k)` builds the list of squares on each call.

Folding declines — and the subtree compiles exactly as before — whenever any
of the following holds:

- the subtree is **impure** (`Random(…)` and friends keep drawing at run
  time);
- it mentions an **unknown**, a **`vars`-mapped input** (even one with an
  engine value — `vars` pins it live), or a name bound by an enclosing lambda
  or loop;
- it contains a `Sum` or `Product` over a **non-finite bound** (`Σ i,
  i=1..∞`): for a divergent series the interpreter's numeric evaluation
  silently returns an iteration-limit-truncated partial sum, and folding
  would bake that wrong number as a constant — such expressions keep their
  fail-closed structural behavior;
- it is estimated to cost too much to evaluate at compile time, or exceeds
  the engine's collection-size cap. The estimate is **deterministic** — it
  reads the expression and nothing else, so the same input always compiles
  to the same output, and folded code is safe to pin in a test. Constructs
  that multiply work are priced by their counts: a `Sum` or `Product` by its
  number of iterations, a `Map` or `Filter` by the size of its source. An
  expression whose count cannot be determined statically is not folded;
- the compilation records a capture set (the `symbolDeps` option, used by the
  engine's implicit-compilation cache): folding evaluates through engine
  state transitively and would under-report the dependencies the cache is
  keyed on, so such a compilation never folds.

The folded value is the **interpreter's** (`.N()`), so a folded constant can
differ in the last ulp from what the structural code would have computed in a
different operation order — compiled output tracks `evaluate()` by design
(`sin(π/6)` compiles to `0.5`, not `Math.sin(Math.PI / 6)`, which is
`0.49999999999999994`).

**To disable folding** — for example to inspect the structural lowering of a
constant expression — pass `constantFold: false`:

```javascript
compile(expr, { constantFold: false });
```

The interval-arithmetic target (`interval-js`) never constant-folds: a folded
point value would discard the outward-rounded enclosure that target exists to
compute.

### Why a compilation declined

When `success` is `false`, `CompilationResult.error` carries the reason (the
same text the `fallback: false` path throws). The message identifies which of
three things happened:

| Message shape                                                | Meaning                                                                                   |
| :----------------------------------------------------------- | :---------------------------------------------------------------------------------------- |
| `X: cannot compile — …` naming an operand or a component      | The head lowers, but not for these operand shapes (e.g. a collection-valued point component) |
| `X: cannot compile — the operator is known … no lowering`     | A target gap: the engine knows `X`, this target has no codegen for it                      |
| ``Unknown operator `X` ``                                     | No operator definition for `X` at all — a typo, or a symbol never declared as a function   |

`CompilationResult.unsupported` lists the same heads declaratively, so a caller
can branch on the condition without parsing the message. The list is empty when
`success` is `true`. A name that the expression binds (a local function, a
parameter of a function literal, an index) is never in the list: when a call of
such a name declines, only the message names it.

`CompilationResult.diagnostic` gives the parts of the reason as fields, so
that a host can write its own message:

- `expected` and `actual` — when a value has a type that its place does not
  accept (a store in a cell of a typed array, an argument of a typed
  parameter, a write to a typed local), the type that the place requires and
  the type of the value, each as a type string (`color`, `string`).
- `expression` — the MathJSON of the expression that declined, for a host
  that writes it in its own syntax. `value` writes it as `toString()` does.

```javascript
import { ComputeEngine } from '@cortex-js/compute-engine';
import { compile } from '@cortex-js/compute-engine/compile';
import { executeEpsil, serializeEpsil } from '@cortex-js/compute-engine/epsil';

const ce = new ComputeEngine();
executeEpsil(ce, `let b = arrayFrom(repeat(rgb(0, 0, 0), 4), "color")
let paint = (i: integer, x: real, y: real) => {
  b[i] = if x > y { "red" } else { "blue" }; 0
}`);
const { diagnostic } = compile(ce.box('paint').evaluate());
diagnostic.code;                      // 'lane-mismatch'
diagnostic.expected;                  // 'color'
diagnostic.actual;                    // 'string'
serializeEpsil(diagnostic.expression);
// ➔ 'b[i] := if y < x {"red"} else {"blue"}'
```

### Inputs With No Type and Values With No Settled Shape

Program and Block locals keep the contracts established during preparation.
Runtime writes cannot give an unknown local, or an empty unannotated list's
elements, a known static type. Supply annotations when compilation needs that
information. Declarations without an initializer conservatively decline
compilation, including a declaration followed by a straight-line initialization;
that form remains valid for interpreted execution.

Compiled code settles the shape of every value (a number, a complex number, a
string, a list, a point or a matrix) at compile time, and does not test it at
run time. Two declines follow from this rule. Both occur on every target, and
with the default fallback the interpreter computes the value.

**An input with no type declines**, with `diagnostic.code` `'untyped-input'`.
An input is a free symbol of the compiled code. When its type is `unknown` or
`any`, `unsupported` holds its name:

```javascript
const r = compile(ce.box(['If', ['Less', 'M', 3], 'M', 0]));
r.success          // ➔ false
r.unsupported      // ➔ ['M']
r.run({ M: [1, 5] }) // ➔ [1, 0], from the interpreter
```

When the expression declines for another reason, `unsupported` names the
inputs with no type too, after the cause of the decline: with `x` declared
`real` and `u` undeclared, `compile(ce.box(['Assign', 'u', ['If', ['Less',
'x', 0], 'u', 0]])).unsupported` is `['Assign', 'u']`.

Declare the input (`ce.declare('M', 'real')`). A declared union of shapes
such as `real | list<real>` declines too (`outside-profile`): when the host
can pass both shapes, compile one function per shape. A
parameter of a function is not an input, so `t ↦ 2t` compiles.

An untyped parameter of a compiled function literal is read as a number. If
a use in the body gives it a type that admits a list, the compilation
declines instead, and the name of the parameter is in `unsupported`:

```javascript
const r = compile(ce.box(['Function', ['Norm', 'v'], 'v']));
r.success          // ➔ false
r.unsupported      // ➔ ['v']
r.run([3, 4])      // ➔ 5, from the interpreter, which binds the list whole
```

Declare the parameter to compile the function: `(v: list<real>) ↦ Norm(v)`
compiles and gives `5` for `[3, 4]`.

When every use in the body requires a matrix, the parameter is read as a
matrix of real numbers whose size is known at run time, on `javascript`:

```javascript
const det = compile(ce.box(['Function', ['Determinant', 'A'], 'A']));
det.success                 // ➔ true
det.run([[1, 2], [3, 4]])   // ➔ -2
```

A use that also accepts a list or a number, such as `A ↦ Trace(A)`, declines:
declare the parameter, as `(A: matrix<real>) ↦ Trace(A)`.

An input with no declared type has the type that the compiled expression
requires of it: in `x + 1`, `x` is a `number`, and `freeSymbolTypes` reports
it. A type that only another expression requires is not used, because
parsing an expression declares nothing. Declare the inputs, or call
`ce.infer()` with the expressions that use them, before you compile:

```javascript
const a = ce.parse('x + 1');
const b = ce.parse('x > 1');
compile(b).success;   // ➔ false: `x > 1` requires no type of `x`
ce.infer([a, b]);     // declares x: number
compile(b).success;   // ➔ true
```

The result of an operation such as `subs()` does not carry the types that the
operation required of a symbol that you made before it. Declare such a
symbol before you compile the result:

```javascript
const q = ce.symbol('q0');
const r = ce.parse('a \\cos(x)').subs({ a: q });
compile(r).success;   // ➔ false: `q0` has no type
ce.declare('q0', 'real');
compile(r).success;   // ➔ true
```

A name of the library that an expression reads as a variable (`N` in
`N + 1`) has no type until it is declared: `compile(ce.parse('N + 1'))`
declines, and compiles after `ce.declare('N', 'real')`.

**A value with no settled shape declines**, with `diagnostic.code`
`'unsettled-shape'`, and `unsupported` holds the sub-expression:

- A conditional whose branches have different shapes. With `x: real`,
  `If(x > 0, [1, 2], 3) + 1` declines. JavaScript can return the choice
  itself or test its type (see below).
- A name that gets values of different shapes in one scope. A local has the
  type of its first value, and an assignment of a value of another type is the
  static error `assignment-type-mismatch`: `Block(p ≔ 0; p ≔ [1, 2]; p)` is
  invalid, so it declines with `'compile-error'`. The shapes can differ only
  when the declared type admits both, and a declared `any` does:
  `Block(Declare(p, "any", 0), Assign(p, [1, 2]), p)` declines. The order of
  the assignments is not examined, and the length of a list is not part of its
  shape: `Block(p ≔ [1, 2]; p ≔ [1, 2, 3]; p)` compiles. A local declared
  with a union of shapes (`real | list<real>`) declines too.
- Arithmetic over a symbol declared `any` or `value`, on the `javascript` and
  `interval-js` targets. Such a symbol can hold a number or a list.
  `(t: any) ↦ 2t` declines, and `unsupported` holds `t`. With the fallback, the
  interpreter gives `[2, 4]` for `[1, 2]`. Declare the shape, such as `real` or
  `list<real>`, to compile it.
- A function literal that assigns a name of an enclosing scope (a callback, a
  stored function, a user function that the code calls).
  `Block(p ≔ 0; Filter(L, u ↦ Block(p ≔ 5, u > 1)); p)` declines. The root of
  the compilation, and a function that `Apply` applies where it is written to
  scalar arguments, still compile. A function literal at the root that assigns
  a variable of the engine compiles to JavaScript, and so does a user function
  that it calls and that assigns such a variable (see
  [Variables That a Function Assigns](#variables-that-a-function-assigns)).
- A list whose element type is a union of shapes. With
  `CS: list<real | tuple<real, real>>` and `f := t ↦ 2t`, `Map(f, CS)`
  declines, and `unsupported` holds `CS`. With the fallback, the interpreter
  gives `[2, [6, 8]]` for `CS = [1, [3, 4]]`.
- An integer power of a list whose type admits both a matrix and a list of
  points (a bare `list`, `list<unknown>`, `list<any>`), and the product of
  such a list with another list. Compiled code holds a point as an array, so
  `[[1, 2], [3, -4]]` can be a matrix, whose square is the matrix power, or
  two points, whose square is the square of each coordinate. With
  `p: list`, `p^2` declines, and `unsupported` holds `p`. With the fallback,
  the interpreter gives `[[7, -6], [-9, 22]]` for `p = [[1, 2], [3, -4]]`.
  Declare `p` as a matrix of a stated size, `matrix<real^2x2>`, to compile
  it as a matrix: `p^2` is then the matrix power. Declare it as
  `list<tuple<real, real>>` (points) to compile it as points: `p^2` then
  gives `[[1, 4], [9, 16]]`. An input declared `list<list<real>>` declines,
  because compiled code reads it only by its elements (see
  [Lists of Lists](#lists-of-lists)). `p^{0.5}` and `3p` compile.

**A call selects the variant of the function from the static type of its
argument.** With `f := t ↦ 2t`, `f(L)` with `L: list<real>` compiles to a map
of the scalar variant over the list, and `f(p)` with `p: tuple<real, real>`
calls a variant compiled for a point. No test of the shape runs. An input
declared with an ordinary union of shapes declines (`outside-profile`): with
`y: real | tuple<real, real>`, `f(y)` declines. Declare one shape, or compile
one function for each shape.

A list literal can also settle the shape inside a function. In
`P(x, y) = f([x, y])`, if the arguments to `P` prove that both elements
are numbers and `f` takes a `broadcastable<number>`, the compiler maps
`f` over the list. This works even when `P` has no parameter annotations.

For a function literal in `Apply`, declare a parameter
`broadcastable<number>` to run the body once per element of a flat numeric
list. For example, `Apply((k: broadcastable<number>) ↦ Max(0, k), [-1, 2, 3])`
gives `[0, 2, 3]`. Each element can also serve as a summation bound or
decide which branch of a conditional to take. A parameter declared
`list<number>` receives the whole list.

A direct call can return a string or a flat list on one branch and
`missing` on another. When Epsil infers this result and JavaScript can
prove both branches, you get the string or array when present and
`undefined` otherwise. A nested caller that takes the length of that
result can still decline.

A parameter of a function declared with a union type compiles to JavaScript,
because the argument of each call settles its type. The function is compiled
once for the type of the argument of each call, as for a parameter of type
`any`, and a test of the type of the parameter is decided in each copy: no
test of a type runs. With the Epsil function
`function r(w: real, radius: real | dictionary = 0) { if radius is dictionary { w } else { w + radius } }`
and `t: real`, `r(t, 2) + r(t, {a: 1})` compiles to two copies of `r` and
gives `4` for `t = 1`. The static type of each argument must prove the
union: an argument that can be outside it (`sqrt(t - 5)` at `real | string`,
which is imaginary for `t < 5`) declines, and an argument of another type
(`r(t, "round")`) is a static error. The `interval-js` and GLSL targets and
the `bigint` mode decline such a parameter. A function literal that `Apply`
applies where it is written follows the same rule: with `a: real`,
`Apply(Function(Add(i, 1), Typed(i, "real | list<real>")), a)` compiles and
gives `5` for `a = 4`. A list argument binds whole.

A parameter declared `broadcastable<A | B>` takes the shape of the argument
of each call, when the static type of the argument is an arm of the union:
one variant per shape, and no test. A list maps, one element per call, as in
the interpreter. With
`m := (a: broadcastable<number | tuple>, b: broadcastable<number | tuple>)
↦ (a + b)/2` and `t: real`, `m(t, 2)` gives `3` for `t = 4`, and
`m((1, 2), (3, 4))` gives `[2, 3]`. A list of points at a parameter declared
`broadcastable<unknown>` maps one point per call: with
`f := (p: broadcastable<unknown>) ↦ 2p` and `P: list<tuple<real, real>>`,
`f(P)` gives `[[2, 4], [6, 8]]` for `P = [[1, 2], [3, 4]]`. A point that is
not an arm of the union (two numbers at `number | tuple<real, real, real>`)
declines.

**JavaScript can select a protocol method when it compiles a call.**
A number, string, boolean or named record can select a single Epsil
implementation that covers every possible receiver.

```javascript
executeEpsil(ce, `protocol Ordered {
  function compare(self: Self, other: Self) -> integer
}
type number is Ordered {
  function compare(self, other: number) -> integer { sign(self - other) }
}`);
const order = compile(ce.box(['compare', 3, 2]), { fallback: false });
order.run({}); // 1
```

A separate string implementation can coexist with this one. If you also
define an integer implementation, compiling a call on a real input
declines. The interpreter can choose either implementation depending on
the value of the input.

**JavaScript can match variants of a declared sum.** When two constructors
would have the same JavaScript representation, every variant of that sum
carries its constructor name in `_tag`. Named fields are ordinary properties.
A compiled result can go straight into a second function of the same type.

```javascript
executeEpsil(ce, `type shape = circle(r: real) | square(s: real)
function area(x: shape) -> real {
  match x { circle(r) => 3 * r^2; square(s) => s^2 }
}`);
const make = compile(ce.box(['circle', 2]), { fallback: false });
const area = compile(ce.box([
  'Function', ['area', 'x'], ['Typed', 'x', "'shape'"]
]), { fallback: false });
const disk = make.run({}); // { _tag: 'circle', r: 2 }
area.run(disk); // 12
area.run({ _tag: 'square', s: 4 }); // 16
```

A function can read a named field directly when every possible constructor
stores it under the same JavaScript key with compatible types. For example,
with `type components = link(a: integer, b: integer) | ground(a: integer)`,
`function terminal(e: components) -> integer { e.a }` compiles to a property
read. A host value `{ _tag: 'ground', a: 4 }` gives 4. To read `e.b`, first
match `link` and bind its second field. Positional keys such as `_0` do not
introduce field names in Epsil.

A tagged constructor without fields has just `_tag`. A positional field
takes its zero-based index prefixed with an underscore, such as `_0`.
A field named `_tag` also takes its positional name. If a declared field
already has that name, prepend underscores until the key is free.

When the declaration gives every variant a distinct JavaScript kind, omit
the tags. A fieldless constructor gives `null`, a single positional operand
gives the operand itself, and a tuple payload gives an array in field order.
Adding a constructor can change the layout of every variant. Rebuild saved
values and recompile both functions after changing a declaration.

Use finite, immutable values of the declared type. A list of variants is
an array. A match can test nested constructors and pure boolean guards.
Cover every case unconditionally or end with a wildcard. Fields can hold
real numbers, integers, booleans, strings, other declared sums and flat
lists of these values. Numeric batches, GLSL, interval JavaScript and
bigint mode decline declared sums.

In Epsil, declare a local with the sum type if its constructor can
change. For example, given `type node = block(stmts: list<node>) | intLit(v: integer)`,
you can write `let left: node = intLit(0)` and later
`left = block([left])` inside a loop. Each assignment replaces the whole
value. With `let left = intLit(0)`, the compiler can prove replacements
that keep the same constructor.

A recursive Epsil function can return a list of these values. State
the element type so JavaScript can compile the recursive call before
it knows how many elements the function will return.

```epsil
type node = block(stmts: list<node>) | intLit(v: integer)
function layers(k: integer) -> list<node> {
  if k <= 0 { [] } else { [block(layers(k - 1))] }
}
```

Here `layers(2)` returns `[block([block([])])]`. This also works when
two functions call each other, as in a parser for nested arrays.

If a pattern reads a field declared `number`, JavaScript can treat it
as real when the compiled expression has no inputs or host calls.
In that case the compiler checks each constructor. If you supply the
variant as an input, declare the field `real` when you know it cannot
be complex.

**JavaScript can build a tree in a typed fold.** A zero in the traversal
word pushes a leaf. A positive integer `d` groups the first `d` trees
on the stack into one node. Wrapping `Take(s, d)` in a list keeps the
whole prefix together as one child of the new stack.

```javascript
executeEpsil(ce, 'type alias tree = integer<0..0> | list<type tree>');
ce.declare('word', 'list<integer>');
const step = ['If', ['Equal', 'd', 0],
  ['Join', ['List', 0], 's'],
  ['Join', ['List', ['Take', 's', 'd']], ['Drop', 's', 'd']]
];
const root = ['At', ['Fold',
  ['Function', step, ['Typed', 's', "'list<tree>'"], 'd'],
  ['List'], 'word'
], 1];
const build = compile(ce.box(root), { fallback: false });
build.run({ word: [0, 0, 2, 0, 2] }); // ➔ [0, [0, 0]]

const degree = compile(ce.box(['Block',
  ['Declare', 't', 'unknown', ['AssertPresent', root]],
  ['If', ['MatchesType', 't', ['TypeFrom', "'list'"]], ['Length', 't'], 0]
]), { fallback: false });
degree.run({ word: [0, 0, 2, 0, 2] }); // ➔ 2
degree.run({ word: [0] }); // ➔ 0
```

The fold starts with an empty list and its first parameter declares
the stack type. Bind the root to an immutable local and test `t is list`
before reading its length or selecting a child. The test distinguishes
a leaf from an empty list even though both have degree zero. A selected
child has the same tree type. Use `AssertPresent(At(t, 1))` before binding
it to another local when the first child is required.

A named function can take and return a present tree. Use the same alias
in the parameter and result declarations. For words that build **binary**
trees, the following example counts the leaves of the tree built above.

```javascript
executeEpsil(ce, `
  function echoTree(t: tree) -> tree { t }
  function leaves(t: tree) -> integer {
    if t is list { leaves(t[1]?!) + leaves(t[2]?!) } else { 1 }
  }
`);
const count = compile(ce.box([
  'leaves', ['echoTree', ['AssertPresent', root]]
]), { fallback: false });
count.run({ word: [0, 0, 2, 0, 2] }); // ➔ 3
```

The alias allows any number of children. Here the caller knows that every
branch has two. Each `?!` asserts that the selected child exists. A node
with fewer than two children fails the assertion, and the example ignores
children past the second.

A tuple or dictionary can keep a tree alongside other values. Bind the
field to a local before testing whether the node has children.

```epsil
function annotate(t: tree, cost: integer) { {root:t, cost:cost} }
function score(t: tree) -> integer {
  let info = annotate(t, 10)
  let node = info.root
  if node is list { info.cost + length(node) } else { info.cost }
}
```

Here `score(0)` gives 10 and `score([0, 0])` gives 12. A caller can also
pass the field directly to a function that takes the same tree alias.
When a branch or a fold replaces the record, the tree field must keep
that alias. Use `?!` before storing a child that might be missing.

A function can also build a new tree. The result type tells the compiler
that a list is one node and that each child must be a tree. This example
swaps the two children at every branch of a binary tree.

```javascript
executeEpsil(ce, `
  function mirror(t: tree) -> tree {
    if t is list { [mirror(t[2]?!), mirror(t[1]?!)] } else { 0 }
  }
`);
const reflect = compile(ce.box([
  'mirror', ['AssertPresent', root]
]), { fallback: false });
reflect.run({ word: [0, 0, 2, 0, 2] }); // ➔ [[0, 0], 0]
```

A list such as `[t, t]` can share the same immutable child twice. The
declared leaf type here admits only zero, so `[1, t]` is invalid.

Arithmetic on a child, spreading a child of unknown
shape or taking a recursive host input still falls back to the interpreter.
The bigint and interval modes do not support this fold. Use `run()` for each
word. A recursive result cannot be written to a numeric batch by
`broadcast()` or `broadcastAsync()`.

**JavaScript can compile a choice between numbers, booleans, strings,
a flat list of scalars, tuples and dictionaries** when the program moves the value, tests its type or reads a shared field or length. The value
in the code is the value of the branch taken. With `n: integer`,
`If(n < 0, False, If(n < 3, 0, True))` gives `false`, `0` and `true` for
`n = -1`, `1` and `5`. With the Epsil function
`function g(x: real) { if x > 0 { 1 } else { true } }` and `x: real`, `g(x)`
gives `1` for `x = 2` and `true` for `x = -2`. The value can be the result,
the value of a local (`let v = g(x)`), the result of a function, and an
argument of a parameter of no stated type, of type `any` or of a union type.

A positional tuple or dictionary can store a choice in a field. For
example, with `g` above, `(3, g(x))` returns `[3, 1]` at 2 and `[3, true]`
at −2. A caller can extract a field and test its type before using it.

```epsil
function result(x: real) { {score: g(x)} }
function score(x: real) { let v = result(x).score; if v is boolean { 0 } else { v + 1 } }
```

Here `score(2)` gives 2 and `score(-2)` gives 0. If two branches return
dictionaries containing choices, corresponding fields must have the same
alternatives.

When the tuple or dictionary is itself one of the alternatives, its
fields must be numbers, booleans or strings.
For example, with integer `n`, let `v = if n == 1 { (1, 3) } else { [1, 3] }`.
Then `v is tuple` gives `true` at 1 and `false` at 2. Returning `v` gives an
ordinary JavaScript array in both cases. The distinction stays inside the
compiled program.

A choice can include positional tuples of different lengths. For example,
`read(1)` returns 1 and `read(2)` returns 4.

```epsil
function pick(n: integer) { if n == 1 { (n,3) } else { (n,3,4) } }
function read(n: integer) { let v = pick(n); if v is tuple<integer,integer> { v[1] } else { v[3] } }
```

The compiler proves the field types and checks only the tuple length at
run time. Each length can have one field layout. If a test would need to
inspect the types of individual fields, compilation declines.

You can skip the test for reads that work on either tuple. With
`let v = pick(n)`, `length(v)` gives 2 or 3 and `v[1]` gives `n`. A constant
index must be in range on every branch and select compatible scalar types.
For example, `v[3]` still needs the test because the pair has no third field.
The same rules apply when a flat list is one of the alternatives.

A choice can also include several named tuple types and one dictionary
layout. Even identical fields preserve their declared type. In this
separate example, `coord(1)` returns 1 and `coord(2)` returns 3.

```epsil
type Pt = tuple<x: integer, y: integer>
type Vec = tuple<x: integer, y: integer>
function pick(n: integer) { if n == 1 { Pt(1,3) } else { Vec(1,3) } }
function coord(n: integer) { let v = pick(n); if v is Pt { v.x } else { v.y } }
```

Returning either value from `pick` gives the same JavaScript object
fields. The type distinction is private to the compiled program.
A read of `v.x` needs no test because both types have an integer field
named `x`. The field can occur in different positions or come from a
dictionary with the same key.

For example, `If(n == 0, 0, [1])` gives `0` at zero and `[1]` otherwise.
The list can also come from `Range`, `Map` or `Filter`, even when its length
depends on an input. For example, with integer `n`, bind
`let v = if n == 1 { false } else { 1..n }`. Then
`if v is list { length(v) } else { 0 }` gives 0 at `n = 1` and 3 at `n = 3`.
You can return this choice from a named function. For example,
`function items(n: integer) -> boolean | list<integer> { if n == 1 { false } else { 1..n } }`
returns `false` at 1 and `[1, 2, 3]` at 3. You can also omit the result
type and let the compiler infer it. A fixed-length declaration requires
the body to prove that length.

The list can hold booleans or text as well as numbers. For example,
`function items(n: integer) -> integer | list<string> { if n == 1 { 0 } else { ["a", "b"] } }`
returns `0` at 1 and `["a", "b"]` at 2. After `let v = items(n)`,
`if v is list { length(v) } else { 0 }` gives 0 and 2 respectively.
All list branches must agree on the element type, with integers and reals
allowed together. The compiler never scans a list to discover its type.

The lists can have different lengths. For example,
`If(n == 1, False, If(n == 2, [1, 2], [1]))` returns `false`, `[1, 2]`
and `[1]` for `n = 1`, `2` and `3`. A single `is list` test covers both lists.
The compiler still declines a choice between a scalar and a host list input.

The list occupies one position when you store it with `ReplaceAt`. The
stored list can be empty: `ReplaceAt([1, 0, 0], 2, [])` gives `[1, [], 0]`.
`Join` takes each element of a list literal that mixes numbers and lists:
with `n: integer`, `Join([1, []], Range(1, n))` gives `[1, [], 1, 2]` at
`n = 2`.
You can also append one such choice per step with `Join` in a fold
starting from an empty list if the choice is pure and independent of the
accumulator.

A flat list can hold these values. For example, `[g(x), 2]` gives
`[true, 2]` at `x = -2`. With `n: integer`,
`Map(i ↦ If(i < 2, 0, True), Range(1, n))` gives `[0, true, true]`
at `n = 3`. You can return the list, map over it, read its length or
select one element. You can also use `Reverse`, `Take`, `Drop`, `Rest` and
`Most` before testing individual elements. For the list above, `Reverse`
gives `[true, true, 0]` and `Take` with a count of `-2` gives `[true, true]`.
A list-valued element stays in one position.

You can also test each element in a filter or a fold. For the list
`L = [0, true, true]` produced by the map above,
let `p = v ↦ v is boolean`. Then `Filter(L, p)` gives `[true, true]`.
Both `Count(L, p)` and `CountIf(L, p)` give 2. `Any(L, p)` gives true,
`All(L, p)` gives false, and `IndexWhere(L, p)` gives 2, the first
matching position. `Find(L, p)` returns the first match, here `true`.
On a mixed list a miss gives `undefined`. Use `Coalesce(Find(L, p), False)`
to supply a fallback. A matching zero or `false` is a present value.

Without a predicate, `Count(L)` counts all elements
and `IsEmpty(L)` checks whether there are any.

You can also use `Fold((a, v) ↦ a + If(v is boolean, 1, 0), 0, L)`.
It gives 2. The initial zero keeps the accumulator numeric. A filter
preserves the original element type, so a later callback still needs
its own type test before doing arithmetic on a mixed element.

The accumulator itself can also change type in a seeded JavaScript fold.
This example returns the last integer greater than 3, or `false` when
there is no match.

```epsil
function sample(n: integer) {
  fold((a,i) => if i > 3 { i } else { a }, false, 1..n)
}
```

At `n = 0` the empty range leaves the seed unchanged. The result stays
`false` through 3, then gives 4 at 4 and 5 at 5. The compiler infers
`boolean | integer` for `a`. It checks that the seed and each step fit
the same alternatives. You can also carry a choice between a scalar
and a flat list, or between named tuples with scalar fields. Use
`is` in the step or on the result to distinguish the alternatives.

For mixed strings and numbers, a callback can use `Length`, `StartsWith`
or `EndsWith` after testing the element. For example,
`if v is string { length(v) } else { 0 }` gives 3 for `"a🌱b"` and 0 for
a number.

An out-of-range read gives `undefined`. If the index can be out of range,
use `Coalesce` with a present fallback or `AssertPresent` before testing
the element's type.

Arithmetic on an untested value still declines. For example, `g(x) + 1` and `sin(g(x))`
decline, and the diagnostic says to test the type first. A test of the type
uses the available type information and checks the value only when needed.
Each branch then reads the value with the
type that the test leaves:
`function h(x: real) { let v = g(x); if v is boolean { 0 } else { v + 1 } }`
gives `2` for `x = 2` and `0` for `x = -2`. The test must be the condition of
the `if` (or its negation, or a part of an `&&`); a test stored in a local
does not count. A branch that is a host list, a nested list, a nested record or `Nothing`
still declines, and so do the `interval-js` and GLSL targets and the
`bigint` mode. `broadcast()` refuses code with such a result, as it refuses
a string result.

### Which Definitions the Compiled Code Reads

A compilation reads each name from the scope the expression was boxed in,
as `evaluate()` does. A declaration of the same name in a scope that is
pushed later does not change the compiled code:

```js
ce.declare("x", "real");
ce.declare("a", "real");
ce.assign("a", 10);
const expr = ce.parse("x + a");

ce.pushScope();
ce.declare("a", "real");
ce.assign("a", 1);

compile(expr).run({ x: 2 });
// ➔ 12

compile(ce.rebind(expr)).run({ x: 2 });
// ➔ 3: `rebind()` gives the expression bound in the current scope
```

The same holds for a function that the expression calls: its body reads
the names of the scope the function was defined in.

An expression built from parts that were boxed in scopes that define a name
differently has no single scope to compile in. Its compilation declines,
with the name in `binding`, and the result falls back to the interpreter:

```js
const mixed = ce.function("Add", [expr, ce.parse("a")]);
const result = compile(mixed);
result.success;
// ➔ false
result.run({ x: 2 });
// ➔ 13: the interpreter reads 10 for the first `a` and 1 for the second
```

Box the expression in one scope, or bind it again with `ce.rebind()`.

#### Naming the Inputs: the `symbolic` Option

A symbol that holds a value is folded into the compiled code. To keep it as
an input, name it in the `symbolic` option. The name is then an input
wherever the compilation reads it, also inside the functions that the
expression calls, and its value is supplied at each run:

```js
ce.declare("x", "real");
ce.declare("a", "real");
ce.assign("a", 4);
ce.parse("f(x) := |a| x").evaluate();
const expr = ce.parse("f(x) + a");

compile(expr).run({ x: 2 });
// ➔ 12: `a` is folded as 4

compile(expr, { symbolic: ["a"] }).run({ x: 2, a: -3 });
// ➔ 3: `a` is an input, in the expression and in the body of `f`
```

The symbol needs a declared type (`ce.declare("a", "real")`). A symbol
whose type was only inferred from an assigned value makes the compilation
decline. The message of the decline gives that type: name the symbol in the
`inputs` option with it instead (`inputs: { S: "tuple<real, real, real>" }`
for a point `S`). Use `vars` when the input must have a given spelling in
the emitted code.

#### Giving the Types of the Inputs: the `inputs` Option

The `inputs` option names the inputs and gives their types at the call. No
declaration is needed, and nothing is declared after the call:

```js
ce.parse("g(t) := t x").evaluate();
const expr = ce.parse("g(2) + x");

compile(expr, { inputs: { x: "real" } }).run({ x: 3 });
// ➔ 9: `x` is an input in the expression and in the body of `g`
```

The option also supplies the types of free names in an assigned expression.
Here the coefficients are read through the stored list `C`.

```js
ce.assign("C", ce.parse("[c_1,c_2,c_3]"));
const polynomial = ce.parse(String.raw`\sum_{i=0}^{2}C[i+1]x^{i}`);
const inputs = { x: "real", c_1: "real", c_2: "real", c_3: "real" };

compile(polynomial, { inputs }).run({ x: 2, c_1: 1, c_2: 1, c_3: 1 });
// ➔ 7
```

The given type wins over a declaration and over a stored value, for that
compilation only:

```js
ce.declare("x", "real");
ce.assign("n", ce.parse("[1, 2, 3]"));
const row = ce.parse("n x");

compile(row, { inputs: { n: "real" } }).run({ n: 2, x: 5 });
// ➔ 10: `n` is one number here, not the stored list
```

The expression keeps the canonical form it was boxed with, so give a type
that is the type the name had when the expression was boxed, or a subtype of
it (`list<real>` for a list, a range for `real`). A rewrite that was right
for the type at boxing is not undone by a wider type:

```js
ce.declare("x", "real");
ce.declare("k", "integer");
const power = ce.parse("(x^2)^k");
power.json;
// ➔ ["Power", "x", ["Multiply", 2, "k"]]: right for an integer `k`

compile(power, { inputs: { k: "real" } }).run({ x: -3, k: 0.5 });
// ➔ -3, and (x^2)^k is 3: the rewrite is wrong for k = 0.5
```

For a wider type, parse the expression in a scope that declares the name
with that type.

A function of the expression that reads the name, such as a Document row
`X(x, y) = kx/y` that reads the row `k = \max(y_w, 0.01)`, reads the input
too, and its body is typed with the given type for that compilation: with
`inputs: { k: "real" }`, `k` is a `real` there, not a `real<0.01..>`. The
same rule applies to the canonical form of the body. For a row read through a
function, a given type of another shape than the type of the row
(`list<real>` for a `real` row) makes the compilation decline.

A name of `inputs` that a function of the expression reads as a constant is
not an input: the compilation declines, and `diagnostic.binding` is the name.
Compile again without the name to read the constant.

### Supplying Inputs

The compiled code assumes that each input holds a value of its declared type,
and does not test it. So:

- **Declare the type and the shape of each input that you will pass**:
  `ce.declare("x", "real")`, `ce.declare("L", "list<real>")`,
  `ce.declare("P", "tuple<real, real>")`. An input with no type declines.
  An undeclared input has only the type that the compiled expression
  requires of it; `ce.infer()` declares the types that several expressions
  require.
- **A declared range is a promise too.** The compiler uses the range of the
  declared type to simplify the code: with `ce.declare("k", "real<0..5>")`,
  `|k|` compiles to `k`, and in `mode: "complex"` `\sqrt{k}` is a real square
  root. A value outside the range gives an unspecified result: the code of
  `|k|` returns `-2` for `k = -2`. An assumption (`ce.assume(...)`) does not
  change a type, so the compiler does not read it.
- **When an input can have two shapes**, compile one function for each
  shape. An input declared with the union (`real | tuple<real, real>`)
  declines.
- **Supply every input** that `CompilationResult.freeSymbols` lists, with a
  value of its declared type. `freeSymbolTypes` gives the type of each one.
  The compiled code does not test for an input that is left out, so when a
  value can be missing, test it before the call.
- **A value outside its type gives an undefined result.** The result can
  differ from the value of the interpreter, and it can differ between
  targets. A declared `real` holds only finite values: to get a defined
  result for `NaN` or `±Infinity`, declare the input
  `real | signed_infinity | nan`.

```javascript
ce.declare("x", "real");
ce.declare("L", "list<real>");

const f = compile(ce.parse("x > 0"));
f.code;      // ➔ "(0 < _.x)"
f.run({});   // ➔ false: undefined result, x is left out
             //   (the interpreter has no value for x > 0)

compile(ce.box(["Sum", "L"])).run({});
// ➔ throws TypeError: undefined result, L is left out
```

An absent value is not an input. A declared type cannot name `missing`, so an
input cannot be declared `real | missing`.
[Values That Are Absent](#values-that-are-absent) describes the absent values
that a program produces.

### Values That May Be Lists

An input typed [`broadcastable<T>`](/compute-engine/guides/types/), a value
that may be a scalar or a list, has no settled shape, so the compilation
declines on every target, with `diagnostic.code` `'unsettled-shape'`. With the
default fallback, the interpreter computes the value:

```javascript
ce.declare('b', 'broadcastable<real>');
const r = compile(ce.parse('2b + 1'));
r.success;             // ➔ false
r.run({ b: 3 });       // ➔ 7
r.run({ b: [1, 2] });  // ➔ [3, 5]
```

Declare one shape (`real` or `list<real>`) to compile it. An input declared
with a union of shapes (`real | list<real>`) declines too.

On JavaScript, an ordering comparison such as `0 <= L <= 3` produces one
boolean per element of a flat numeric list. With `L = [-1, 0, 1, 3, 4]`,
the result is `[false, true, true, true, false]`. The operands must be pure.
A conditional can select between two flat boolean masks of different lengths.
The result has the length of the selected mask.

A conditional or pattern match can also choose between lists of numeric
points. The lists may have different lengths when every point has the
same number of coordinates. This works in recursive functions, such as a
tree traversal that returns a list of pairs for the leaves it visits.

A function can return a numeric point on a hit and `missing` on a miss.
When no caller needs to inspect the width or test for absence, compiled
JavaScript can represent the miss as a point with every coordinate set
to `NaN`. A list of `NaN` values counts as present, so the same rule
does not apply to a list.

### Pairing a List with a Seeded Shuffle

On JavaScript, `Zip` and a `Map` over several lists stop at the shortest
input. A shuffle inside its own `WithRandomSeed` can supply a list even
when only part of it is used. The shuffle leaves the caller's random
sequence unchanged. An unseeded draw in a source or in the seed still
causes a decline.

### Reading Spans and Columns

With `xs: list<real>` equal to `[-2, 3, 1]`, JavaScript compiles
`xs[2..] |> sum` to a single loop that returns `4`. A span keeps
out-of-range positions. For example, `xs[..4]` returns
`[-2, 3, 1, NaN]`. Use `xs[..1 by -1]` to reverse the list.

For a list of numeric pairs, declare `pairs: list<tuple<real, real>>`.
Then `pairs[.., 2] |> sum` adds the second coordinates in one loop.
JavaScript can also read a column of a `list<list<real>>`. A negative
column index counts from the end of each row.

Use integer bounds and a nonzero integer stride. The number of selected
positions must fit the engine's `maxCollectionSize` at compilation.
For `interval-js` and `glsl`, use a fixed shape such as
`vec: list<real^3>` with a fixed selection such as `vec[..2]`.
Span assignments still require the interpreter.

### Computing Several Summaries in One Pass

With `xs` declared as `list<real>`, the JavaScript compiler can filter
the input and compute three statistics in a single loop. For example,
with `xs` equal to `[-2, 3, 1]`, this Epsil expression returns `(1, 2, 3)`.

```epsil
xs[_ > 0] |> (min, mean, max)
```

Each function receives the whole filtered list. You can also name the
results. On the original list, `xs |> {count: length, total: sum}`
returns `{count: 3, total: 2}`.

Use a literal tuple or dictionary of the built-in functions `sum`,
`min`, `max`, `mean`, `length`, `first` and `last`. Include `length`
in a tuple that uses `first` or `last` so the compiler can distinguish
an empty input from an absent point. The input must be a flat list of
real numbers whose evaluation has no side effects. Tuple results also
work on `interval-js` and on `glsl` with supported fixed shapes.
Dictionary results require JavaScript. The `bigint` mode declines both forms.

### Sums and Means of Points

On JavaScript, `Sum` and `Mean` work coordinate by coordinate on real points
when the list has a fixed positive length. For instance, if `S` has type
`list<tuple<real, real>^3>`, both results are pairs.

For a variable-length list of real pairs, `Sum` declines because an empty
list gives the number 0. `Mean` still compiles when its result type is a
pair. For an empty list the result is `[NaN, NaN]`.

### Statistics of Mixed Inputs

On JavaScript, `Median`, `Mode`, `Quartiles`, `InterquartileRange`, `Skewness`
and `Kurtosis` accept a mix of real numbers and flat numeric lists. They
read the arguments in order as one sample. For example, the median below
uses the four values 0, 4, 1 and 2.

```js
ce.declare('x', 'real');
ce.declare('L', 'list<real>');
const median = compile(ce.expr(['Median', 0, 'x', 'L']), { fallback: false });
median.run({ x: 4, L: [1, 2] }); // ➔ 1.5
```

### Fits, Quantiles and Histograms

On JavaScript, `Quantile` of a list, `LinearRegression`, `PolynomialFit`,
`BinCounts` and `Histogram` compile for lists of real numbers. The points of a
fit are two lists, or one list of pairs.

```js
ce.declare('xs', 'list<real>');
ce.declare('ys', 'list<real>');
ce.declare('n', 'integer');

const fit = compile(ce.expr(['PolynomialFit', 'xs', 'ys', 'n']));
fit.run({ xs: [0, 1, 2, 3], ys: [1, 2, 5, 10], n: 2 });
// ➔ approximately [1, 0, 1]: the polynomial 1 + x²

const bins = compile(ce.expr(['Histogram', 'xs', 2]));
bins.run({ xs: [1, 2, 2, 3] }); // ➔ [[1, 1], [2, 3]]
```

A call throws a `RangeError` where the interpreter gives an error, for example
for fewer points than the degree needs. The form with a variable,
`LinearRegression(xs, ys, x)`, does not compile: use the coefficients.

For a high degree and abscissas far from 0, such as years, fit the offsets from
the first one. The coefficients in terms of the year itself are sensitive to
rounding.

`Differences` compiles on every target. On GLSL the length of the list must be
part of its type, for example `list<real^4>`.

### Densities and Distribution Functions

JavaScript also compiles Student t quantiles. Write the distribution
constructor in the expression. Both the degrees of freedom and the
probability can come from inputs.

```js
ce.declare('nu', 'real');
ce.declare('p', 'real');
const quantile = compile(ce.expr(['Quantile', ['StudentTDistribution', 'nu'], 'p']));
quantile.run({ nu: 3, p: 0.3 }); // approximately -0.584389727439819
```

`PDF` and `CDF` of a distribution compile to the closed form of the
distribution. The parameters and the point can be inputs.

```js
ce.declare('x', 'real');
ce.declare('m', 'real');
ce.declare('s', 'real');

const density = compile(ce.expr(['PDF', ['NormalDistribution', 'm', 's'], 'x']));
density.run({ m: 0, s: 1, x: 0.5 }); // ➔ 0.3520653267642995

const tail = compile(ce.expr(['CDF', ['NormalDistribution', 0, 1], 'x']));
tail.run({ x: -6 }); // ➔ 9.865876450376937e-10
```

| Distribution                                                                      | `PDF`                    | `CDF`    |
| --------------------------------------------------------------------------------- | ------------------------ | -------- |
| `Normal`, `Uniform`, `Exponential`, `Geometric`, `StudentT`                       | compiles                 | compiles |
| `Poisson`, `Binomial`, `NegativeBinomial`, `ChiSquare`, `Gamma`, `Beta`, `FRatio` | compiles                 | compiles |
| `Hypergeometric`                                                                  | declines                 | declines |

The `PDF` of the distributions of the second row has a value for large
parameters too, where the factors of its closed form overflow:

```js
ce.declare('a', 'real');
ce.declare('k', 'integer');

const mass = compile(ce.expr(['PDF', ['PoissonDistribution', 'a'], 'k']));
mass.run({ a: 2, k: 3 }); // ➔ 0.18044704431548364
mass.run({ a: 1000, k: 1000 }); // ➔ 0.012614611348721503
```

On GLSL and on the interval target, the `PDF` and `CDF` of the normal,
uniform, exponential and geometric distributions compile, and so does the
`PDF` of the distributions of the second row. On GLSL the `PDF` of the
Student t distribution compiles too. The other `CDF`s decline there.

```js
const shader = compile(ce.expr(['PDF', ['PoissonDistribution', 'a'], 'k']), {
  to: 'glsl',
});
shader.code; // ➔ "_gpu_ir_poissonmass(k, a)"

const box = compile(ce.expr(['PDF', ['PoissonDistribution', 'a'], 'k']), {
  to: 'interval-js',
});
box.run({ a: { lo: 1000, hi: 1000 }, k: { lo: 1000, hi: 1000 } }).value;
// ➔ { lo: 0.012614611348700495, hi: 0.01261461134874251 }
```

On GLSL the values have the precision of single floats. On the interval
target the result encloses the density over the input boxes; it is wide
when both the point and a parameter are boxes and the parameters are large.

The compiled code does not give the interpreter's error for a parameter
outside the domain of its distribution, such as a negative standard
deviation. The value is unspecified; the `PDF` of a distribution of the
second row gives `NaN`.

### Constant Lists and Matrices

On the JavaScript target, `Zeros`, `Ones`, `Fill`, `IdentityMatrix`,
`ZeroMatrix` and `OnesMatrix` create lists and matrices when the compiler can
prove that each size is an integer. Each call gets its own list.

```js
ce.declare('n', 'integer');
const zeros = compile(ce.expr(['Zeros', 'n']), { fallback: false });
const ones = compile(ce.expr(['Ones', 'n']), { fallback: false });
zeros.run({ n: 3 }); // ➔ [0, 0, 0]
ones.run({ n: 3 }); // ➔ [1, 1, 1]
ones.run({ n: -1 }); // ➔ []

ce.declare('m', 'integer');
compile(ce.expr(['Zeros', 'n', 'm'])).run({ n: 2, m: 3 }); // ➔ [[0, 0, 0], [0, 0, 0]]
compile(ce.expr(['Fill', 0.5, 'n'])).run({ n: 3 }); // ➔ [0.5, 0.5, 0.5]

const identity = compile(ce.expr(['IdentityMatrix', 'n']));
identity.run({ n: 2 }); // ➔ [[1, 0], [0, 1]]
identity.run({ n: 0 });
// throws RangeError: expected-positive-integer: a matrix of 0 rows or columns
```

A size of 0 or less gives an empty axis for `Zeros`, `Ones` and `Fill`, and
throws a `RangeError` for the three matrix constructors, where `evaluate()`
gives the error `expected-positive-integer`. A size known only to be real
declines compilation, and so do three or more sizes unless all are constants.

### Distinct Numeric Values

JavaScript returns a compiled `SetFrom` result as an array. For a numeric
list literal, the engine removes duplicates and determines the order
before converting the numbers to JavaScript. For example, integers come
before noninteger reals. Use `Sort(ListFrom(SetFrom(samples)))` for
ascending numeric order.

```js
ce.declare('samples', 'list<real>');
const distinct = compile(
  ce.box(['Sort', ['ListFrom', ['SetFrom', 'samples']]]),
  { fallback: false }
);
distinct.run({ samples: [3, 1.5, 3, 2] }); // ➔ [1.5, 2, 3]

compile(ce.box(['SetFrom', ['Repeat', 0, 1_000_000]]), {
  fallback: false,
}).run({}); // ➔ [0]
```

An integer list input also works without the outer sort. The compiler
can also recognize average ranks calculated from positions and counts
when their sum before division by two is a safe integer and the literals
keep their values. For example, the statistics application's `ranks`
gives a set of `[3, 1.5]` for the sample `[1, 1, 2]`. The whole rank
comes first, followed by the tied rank.

A real list
input needs the sort. A computed list can decline when rounding might
change the number of distinct values. For example, the engine can
evaluate `0.1 + 0.2` and `0.3` to the same value where JavaScript
would keep both.

`Repeat(value, count)` takes the count last. For a pure numeric value,
`SetFrom` needs at most one copy. The same shortcut applies to
`Zeros(count)` and `Ones(count)`. A nonpositive count gives an empty
array. An expression such as `Random()` still needs a draw per copy.

### Local Sets and Distinct Strings

Default JavaScript can compile an Epsil function that makes a local set
and converts it to a list. For example, `letters(["a", "z", "a", "b"])`
returns `["z", "b", "a"]`.

```epsil
function letters(xs: list<string>) -> list<string> {
  let s = setFrom(xs)
  listFrom(s)
}
```

A string set removes duplicates after Unicode normalization. It lists
strings in descending UTF-16 order. Use `sort(listFrom(s))` for
ascending order. A list built this way can grow in a loop by joining
other lists of strings. A pure two-argument comparator can also sort
a list of strings.

The interpreter can read a range bound more than once in a
comprehension. If a function that computes a bound has effects, the
compiler can decline the comprehension. To compute the bound once,
store the result in a local variable first.

You can test integer membership in a local set. For instance, a graph
algorithm can collect the current colors of neighboring vertices in
a set before it writes a new color to a bounded integer array. The set
keeps the values it collected. Reassigning a set made by `setFrom` or
passing it to a helper still declines.

A set of integers made with `set(…)` and `union(…)` can be a local that a
loop rewrites, on JavaScript and in the `bigint` mode. For example,
`isHappyByHand(7)` returns `true`:

```epsil
isHappyByHand(n: integer) = do {
  let seen = set()
  let m = n
  while m != 1 and m not in seen {
    seen = union(seen, set(m))
    m = integerDigits(m) |> _^2 |> sum
  }
  m == 1
}
```

Such a set can be tested with `in` and `not in` for an integer and
counted with `length`. `listFrom` gives its elements in ascending order:
`listFrom(set(3, 1, 2))` gives `[1, 2, 3]`, and so does `listFrom(s)` after
`let s = set(3, 1)` and `s = union(s, set(2))`. Any other read of a set, a set with an element that is not an integer, and
the other set operations, such as `intersection`, decline. State the
type of a parameter that is tested against the set (`n: integer`): with
no stated type the test declines.

### Two Lists of Run-Time Length

On the `javascript` target, an operation that reads two lists index by
index compares their lengths once, before its loop, when the compiler cannot
prove them equal: an element-wise operation (`L + K`, `L < K`), `Dot(L, K)`,
and a user function called with two lists at its `broadcastable<real>`
parameters. Where the
lengths differ it throws a `RangeError`, where `evaluate()` gives the error
`incompatible-dimensions`:

```js
ce.declare("L", "list<real>");
ce.declare("K", "list<real>");

const sum = compile(ce.box(["Add", "L", "K"]));
sum.run({ L: [1, 2], K: [3, 4] });     // ➔ [4, 6]
sum.run({ L: [1, 2], K: [1, 2, 3] });
// throws RangeError: incompatible-dimensions: lists of lengths 2 and 3

const dot = compile(ce.box(["Dot", "L", "K"]));
dot.run({ L: [1, 2], K: [3, 4] });     // ➔ 11
```

An `If` or a `Which` whose condition is a list selects at each position, and
compares the length of the condition with the length of each list among its
branches:

```js
ce.declare("N", "list<real>");
const pick = compile(ce.box(["If", ["Greater", "N", 0], "L", 0]));
pick.run({ N: [1, -1], L: [5, 6] });      // ➔ [5, 0]
pick.run({ N: [1, -1, 1], L: [1, 2] });
// throws RangeError: incompatible-dimensions: lists of lengths 3 and 2
```

Lists whose lengths the compiler proves equal (the same input, two stated
lengths) are not compared. The GLSL and interval targets compare no length:
there, the result for lists of two lengths is unspecified.

### Searching Counts and Sorting Pairs

JavaScript can search a local numeric list when the compiler can
prove its elements are integers. `IndexOf`, `Contains` and `Element`
also accept the minimum or maximum of an integer list as the value to
find. When two classes tie, `IndexOf` returns the first position.

```js
ce.declare("votes", "list<integer>");
compile(ce.box(["IndexOf", "votes", ["Max", "votes"]]))
  .run({ votes: [1, 4, 4] }); // ➔ 2
```

Default JavaScript can also count all occurrences of a numeric value.
For the same votes, `Count(votes, 4)` gives 2. A function in the second
position is still a predicate. Counting a value uses structural equality,
so a search that could confuse an exact fraction with its rounded
approximation can decline.

When a helper sorts a numeric input and searches that copy for each
original element, the compiler checks where the numbers came from.
`IndexOf`, `Count`, `Contains` and `Element` can follow them through
calls, sorting and mapping back to JavaScript inputs or literals that
keep their values. For example, the statistics application's `ranks`
uses the first position and the count of each value to average tied
ranks. For `[2, 1, 2]` it returns `[2.5, 1, 2.5]`.

A call such as `pos([0.125, 0.54], 0.54)` can also compile in default
JavaScript when the helper searches its two parameters with `indexOf`.
The result is 2.

```epsil
function pos(xs: list, t) { indexOf(xs, t) }
```

Each call that shares the compiled helper must supply a literal list
and a literal number that keep their values at JavaScript precision.
A `real` declaration alone does not prove that. For instance, a search
can decline if rounding a longer decimal to 0.54 would change the
position it finds.

A pure two-argument comparator can sort a list of numeric tuples.
For example, a nearest-neighbor classifier can sort pairs by distance
and break ties by the row number stored in each pair.

### Searching a Range With No End

JavaScript can search a range that ends at infinity, in the default mode
and in the `bigint` mode. `Find` and `First` compile to a loop that stops
at the element found, `At` gives the element at an index, `Take` gives
the list of the first elements, and `TakeWhile` gives the elements before
the first that a predicate fails for. The range can be under `Map`,
`Filter`, `Drop`, `DropWhile` and a comprehension.

```js
ce.declare("k", "integer");
const next = compile(
  ce.box([
    "Find",
    ["Range", "k", "PositiveInfinity"],
    ["Function", ["IsPrime", "n"], "n"],
  ])
);
next.run({ k: 90 }); // ➔ 97

const multiples = compile(
  ce.box([
    "Take",
    [
      "Filter",
      ["Range", 1, "PositiveInfinity"],
      ["Function", ["Equal", ["Mod", "n", 7], 0], "n"],
    ],
    4,
  ])
);
multiples.run({}); // ➔ [7, 14, 21, 28]
```

In Epsil these are `find(k..oo, isPrime)` and
`(1..oo)[n => n % 7 == 0][..4]`. The tenth prime is
`filter(1..oo, isPrime)[10]`, which gives 29. More reads that compile:

| Program | Value |
| :--- | :--- |
| `sum(takeWhile(filter(1..oo, isPrime), p => p < 100))` | `1060` |
| `first(drop(filter(1..oo, isPrime), 3))` | `7` |
| `filter(1..oo, isPrime)[3..6]` | `[5, 7, 11, 13]` |

A local can hold the list, when the block assigns it once:

```epsil
do {
  let primes = filter(1..oo, isPrime)
  primes[10]
}
```

This gives 29. The compiled code reads the local with `find`, `any`, `all`,
`indexWhere`, `first`, `take`, `takeWhile`, an index or a span; any other
read of it declines.

`any`, `all` and `indexWhere` with a predicate stop at the element that
decides: `indexWhere(filter(1..oo, isPrime), p => p > 20)` gives 9.

A search that finds no element does not end, as in the interpreter. Run
it with a time limit (`ce.withTimeLimit()`) when that can happen.

The list of a `takeWhile` is built whole, so a `takeWhile` of a range
with no end compiles only where every element is read: under `sum`,
`product`, `reduce`, `length`, `listFrom`, `last`, `max` or `min`, also
through a `map` or a `filter`, as in
`sum(map(n => n^2, takeWhile(filter(1..oo, isPrime), p => p < 100)))`,
which gives 65796. Under any other read it declines.

The step of the range must be a constant integer of at least 1, and the
functions must have no side effect. Every other read of a range with no
end declines: a sum, a length, the last element, a span with no end
(`S[3..]`).
### Filtering and Looking Up Prices

JavaScript can filter a list of strings by a literal set, look up each
remaining key and add the prices in one pass. Repeated sales count
separately. Each string supplies one key.

```epsil
let prices = {adult: 12, child: 6}
["child", "refund", "adult", "adult"][set("child", "adult")] |> prices |> sum
// ➔ 30
```

A numeric set or interval can filter a list of machine numbers or test
a single number in a pipe. Use the interpreter when rounding an exact
value could change membership.

For rows with a common dictionary layout, `rows["age"]` reads a column
and `rows[["age", "name"]]` projects those fields in that order. Use
distinct literal field names. A final column read from a prefix can
throw if the prefix asks for more rows than the input contains.

### Sorting with Epsil Keys

JavaScript accepts numeric orderings in a pipe, in brackets, and as the
second argument of `sort` or `ordering`. For example, this program
selects the first number with the largest absolute value.

```epsil
let xs = [3, -3, 2, -2]
let rank = by(abs(_))
xs |> reverse(rank) |> first
// ➔ 3
```

The compiler can find the winner in one scan. Reversing the ordering
preserves ties, so `3` wins over `-3`. With the same bindings,
`ordering(xs, rank)` gives the one-based positions `[3, 4, 1, 2]`.

To break ties, supply another key. For example,
`xs |> by(abs(_), -_)` gives `[2, -2, 3, -3]`. Use pure numeric keys.
A key that returns `NaN` sorts after all numeric keys in either direction.
A two-argument comparison inside `by` still requires the interpreter.

### Lists of Lists

The rows of a `list<list<integer>>` or a `list<list<real>>` can have
different lengths. On the `javascript` target, an input or a parameter of
one of these types is the host's array of arrays. So is such a list read by a
user function as a free input, a part of a tuple input
(`tuple<integer, list<list<integer>>>`) and a typed parameter of `Apply`.

A record field declared as a list of numeric lists can also supply rows
of different lengths when the compiler can verify each row. An empty
row still counts as one row. In Epsil a local table can start with
`let a:list<list<real>> = []` or a single numeric row and grow by
appending longer rows. Use the explicit type for an empty table because
a bare `[]` defaults to a flat list of integers.

In default JavaScript mode, `[v for (_, v) in xs]` selects the second
coordinate of each numeric pair. You can also ignore the second
coordinate. When the index matters, a second clause can unpack a
single integer pair with `for i in 1..length(xs), (k, v) in [xs[i]]`.
Use the same list for the bound and the indexed read.

For a graph, each row can list pairs of integers giving the neighbouring
vertex and the edge weight. In default JavaScript mode the compiler can
infer this layout from a literal argument, even when the function declares
only `list`. For example, this Epsil call gives `[2, 0, 1]`.

```epsil
function degrees(adj: list) -> list<integer> {
  listFrom(map(nbrs => length(nbrs), adj))
}
degrees([[(2, 7), (3, 4)], [], [(1, 8)]])
```

A traversal can also read `adj[u]` and iterate over the pairs in that
row. At least one row must establish the pair layout. Keep the parentheses
around each pair. A bare `list` input supplied by the host leaves the
element type unknown.

To get the length of each row, pass `Length` directly to `Map`. Other
unary callbacks include `Sum`, `Mean`, `Reverse` and `Unique`. You can
also use `Length` as the sort key. For example, with `g` declared as
`list<list<integer>>` and set to `[[1, 2, 3], [], [4]]`,
`Map(Length, g)` gives `[3, 0, 1]` and `Sort(g, Length)` gives
`[[], [4], [1, 2, 3]]`.

Use `First`, `Second`, `Third` or `Last` to select a row inside another
operation. In this example `Length(First(g))` gives 3. As with `At`,
`IsMissing` distinguishes an absent row from an empty one. Returning
a possibly absent row directly still declines.

Both `g[i][j]` and `g[i, j]` read a single element for scalar numeric
indices. A negative column counts from the end of the selected row,
even when row lengths differ. Either index outside its range gives
`NaN`.

`Length(g)`, `Count(g)`, `IsEmpty(g)`, `IndexWhere`, `Fold` and `Reduce`
can work over the rows. So can `Map` when it returns a number for each
row. A list operation can read `g[i]` even when the row index is known
only at run time. A negative index counts from the last row.

A user function can take the whole input at a parameter of the same
type or of type `list`. `Flatten(g)` collects the elements of the rows
in order into a new list. At depth zero,
`Flatten(g, 0)` preserves the rows, including empty rows. An
element type `number` is read as `real`, except in the `complex` mode. Out of range the interpreter's row is
`Missing`: compiled, `Length(g[i])` and `First(g[i])` are `NaN`,
`IsMissing(g[i])` is `True`, and a sum of the row is unspecified. The row
`g[i]` as the result and `AssertPresent(g[i])` decline:

```js
ce.declare("g", "list<list<integer>>");
ce.declare("i", "integer");
ce.declare("j", "integer");

const f = compile(ce.box(["At", ["At", "g", "i"], "j"]));
f.run({ g: [[1, 2, 3], [4]], i: 2, j: 1 });  // ➔ 4
f.run({ g: [[1, 2, 3], [4]], i: 2, j: 3 });  // ➔ NaN

const sums = compile(
  ce.box(["Map", ["Function", ["Reduce", "r", "Add", 0], "r"], "g"])
);
sums.run({ g: [[1, 2, 3], [4]] });                     // ➔ [6, 4]

const flat = compile(ce.box(["Flatten", "g"]));
flat.run({ g: [[1, 2, 3], [4]] });                     // ➔ [1, 2, 3, 4]

const row = compile(ce.box(["Sum", ["At", "g", "i"]]));
row.run({ g: [[1, 2, 3], [4]], i: -1 });               // ➔ 4

const len = compile(ce.box(["Coalesce", ["Length", ["At", "g", "i"]], -1]));
len.run({ g: [[1, 2, 3], [4]], i: 1 });                // ➔ 3
len.run({ g: [[1, 2, 3], [4]], i: 3 });                // ➔ -1
compile(ce.box(["At", "g", "i"])).success;             // ➔ false
```

A program can also build such a list. A `Map` or a `Filter` whose value for
each element is a list of integers or reals, of a length known only at run
time, gives an array of arrays. Every reader above reads it, a local, an
`If` or a `Coalesce` can hold it, a user function can return it, a `Loop`, a
`Fold` or a `Reduce` can carry it, and as the result `run()` returns the
arrays. A function declared to return a matrix such as `matrix<real>` must
produce rows of a uniform width that the compiler can prove. Use
`list<list<real>>` for a result whose row lengths can differ.

A nonrecursive function can return a numeric matrix directly, with
inferred or declared dimensions. JavaScript allows a variable row count.
GLSL requires fixed dimensions and two to four columns. In JavaScript,
a caller can also use `Transpose` or `Trace` when the body proves that
all rows have the same width at run time. For example,
`map(i => 1..n, 1..n)` has that property. In `map(i => 1..i, 1..n)`
the row length depends on the iteration, so those operations decline.

```js
ce.declare("n", "integer");

const double = compile(ce.box(
  ["Map", ["Function",
    ["Map", ["Function", ["Multiply", 2, "x"], "x"], "r"], "r"], "g"]
));
double.run({ g: [[1, 2, 3], [4]] });                   // ➔ [[2, 4, 6], [8]]

const long = compile(ce.box(
  ["Filter", "g", ["Function", ["Greater", ["Length", "r"], 1], "r"]]
));
long.run({ g: [[1, 2, 3], [4]] });                     // ➔ [[1, 2, 3]]

const triangle = compile(ce.box(
  ["Map", ["Function", ["Range", 1, "k"], "k"], ["Range", 1, "n"]]
));
triangle.run({ n: 3 });                                // ➔ [[1], [1, 2], [1, 2, 3]]

const twice = compile(ce.box(
  ["Fold", ["Function",
    ["Map", ["Function",
      ["Map", ["Function", ["Add", "x", 1], "x"], "r"], "r"], "a"],
    "a", "k"], "g", ["Range", 1, "n"]]
));
twice.run({ g: [[1, 2, 3], [4]], n: 2 });              // ➔ [[3, 4, 5], [6]]
```

A list literal of such rows, `Join`, `ListJoin` and `Append` make such a list
too, and so does a `Fold` or a `Reduce` that starts from an empty list:

```js
const prefixes = compile(ce.box(
  ["Fold", ["Function", ["Join", "a", ["List", ["Range", 1, "k"]]], "a", "k"],
    ["List"], ["Range", 1, "n"]]
));
prefixes.run({ n: 3 });                                // ➔ [[1], [1, 2], [1, 2, 3]]

const more = compile(ce.box(["Append", "g", ["Range", 1, "n"]]));
more.run({ g: [[1, 2, 3], [4]], n: 2 });               // ➔ [[1, 2, 3], [4], [1, 2]]

const group = compile(ce.box(["Join", "g", ["List", ["List"]]]));
group.run({ g: [[1, 2, 3], [4]] });                    // ➔ [[1, 2, 3], [4], []]
```

A conditional can choose between such a list and a literal of rows. With
`n: integer`, `If(n < 1, [[1, 2], [3, 4]], g)` gives `[[1, 2], [3, 4]]` at
`n = 0` and `g` otherwise.

A tuple input whose parts are lists of numbers can be read at an index known
only at run time; out of range the row is absent, so its `Length` is `NaN`. A
`Fold` or a `Reduce` can carry a tuple of a number and a list:

```js
ce.declare("T", "tuple<list<integer>, list<integer>>");
ce.declare("k", "integer");
const len = compile(ce.box(["Length", ["At", "T", "k"]]));
len.run({ T: [[1, 2], [3]], k: 1 });                   // ➔ 2
len.run({ T: [[1, 2], [3]], k: 3 });                   // ➔ NaN

ce.declare("P", "list<integer>");
const sums = compile(ce.box(["Fold",
  ["Function", ["Tuple", ["Add", ["At", "a", 1], "b"],
    ["Append", ["At", "a", 2], "b"]], "a", "b"],
  ["Tuple", 0, "P"], ["Range", 1, "n"]]));
sums.run({ P: [1, 2], n: 4 });                         // ➔ [10, [1, 2, 1, 2, 3, 4]]
```

`Transpose`, `MatrixMultiply` and `Trace` read a list that the program
builds when the program settles that its rows have one length: a `Map` whose
row length does not depend on the element. An input of type `list<list<…>>`
declines there, since its rows can have different lengths:

```js
ce.declare("m", "integer");

const table = ["Map", ["Function",
  ["Map", ["Function", ["Add", "i", ["Multiply", 10, "j"]], "j"],
    ["Range", 1, "m"]], "i"], ["Range", 1, "n"]];
compile(ce.box(["Transpose", table])).run({ n: 2, m: 3 });
// ➔ [[11, 12], [21, 22], [31, 32]]

const square = ["Map", ["Function",
  ["Map", ["Function", ["Add", "i", "j"], "j"], ["Range", 1, "n"]], "i"],
  ["Range", 1, "n"]];
compile(ce.box(["MatrixMultiply", square, square])).run({ n: 2 });
// ➔ [[13, 18], [18, 25]]

compile(ce.box(["Transpose", "g"])).success;           // ➔ false
```

To pass a matrix whose size is known only at run time, declare the input
with a matrix type without dimensions: `matrix`, `matrix<real>` or
`matrix<integer>`. The host passes an array of arrays. The type says that the
rows have one length, so the compiled code takes the length of the first row
as the length of every row and does not test the others: a value whose rows
have different lengths is outside its type, and the result is then
undefined.

```js
ce.declare("M", "matrix<real>");
ce.declare("A", "matrix<real>");
const M = [[1, 2, 3], [4, 5, 6]];

compile(ce.box(["Transpose", "M"])).run({ M });
// ➔ [[1, 4], [2, 5], [3, 6]]

compile(ce.box(["MatrixMultiply", "M", ["Transpose", "M"]])).run({ M });
// ➔ [[14, 32], [32, 77]]
```

On JavaScript, `Dot` of two real matrices gives their matrix product.
A single column stays a matrix. With a real vector on either side
of a matrix, `Dot` gives a vector, even for a single entry. Two lists
of points give one inner product per pair of points.

```js
compile(ce.box(["Dot", "M", "A"])).run({ M, A: [[1], [0], [2]] });
// ➔ [[7], [16]]
compile(ce.box(["Dot", "M", ["List", 1, 0, 2]])).run({ M });
// ➔ [7, 16]
compile(ce.box(["Dot", ["List", 1, -2], "M"])).run({ M });
// ➔ [-7, -8, -9]
```

To read one number, supply a row and a column to `At` (Epsil
`M[i, j]`). Both indices start at 1. A negative index counts from
the end of its axis. An out-of-range index gives `NaN`.

```js
compile(ce.box(["At", "M", -1, 2])).run({ M }); // ➔ 5
compile(ce.box(["At", "M", 3, 1])).run({ M });  // ➔ NaN
```

When the compiler cannot prove that the inner dimensions agree,
`Dot` and `MatrixMultiply` compare them once at run time and throw a
`RangeError` when they differ, where `evaluate()` gives the error
`incompatible-dimensions`. `Trace` does the same for a matrix that is not
square:

```js
const product = compile(ce.box(["MatrixMultiply", "M", "A"]));
product.run({ M, A: [[1], [0], [2]] });                // ➔ [[7], [16]]
product.run({ M, A: [[1, 0], [0, 1]] });
// throws RangeError: incompatible-dimensions: lists of lengths 3 and 2

const trace = compile(ce.box(["Trace", "M"]));
trace.run({ M: [[1, 2], [3, 4]] });                    // ➔ 5
trace.run({ M });
// throws RangeError: expected-square-matrix: Trace of a matrix of 2 rows
// and 3 columns
```

The JavaScript target compiles `Fourier` and `InverseFourier` for vectors and
rectangular matrices. The default convention and a literal `parameters` pair
are supported. Results can feed another transform or an element-wise operation
such as `Abs`. These kernels and `MatrixExp` accept real array inputs and
complex arrays constructed inside the compiled expression.

JavaScript also compiles `LinearSolve(A, b)` for a square real matrix
and a real vector or matrix. The solution has the shape of `b`.
The code computes the inverse and product in machine precision.
A singular pivot gives NaN entries. When the dimensions are unknown,
the code checks that the matrix is square and that the right side
has the same number of rows.

`Determinant`, `Inverse`, `MatrixExp` and `MatrixPower` compare the number of rows with
the number of columns once, and throw a `RangeError` for a matrix that is not
square. `Shape`, `Rank` and `RowReduce` compile too:

```js
const Q = [[1, 2], [3, 4]];

compile(ce.box(["Determinant", "M"])).run({ M: Q });       // ➔ -2
compile(ce.box(["Inverse", "M"])).run({ M: Q });
// ➔ [[-2, 1], [1.5, -0.5]]
compile(ce.box(["MatrixPower", "M", 2])).run({ M: Q });    // ➔ [[7, 10], [15, 22]]
compile(ce.box(["Shape", "M"])).run({ M });                // ➔ [2, 3]

compile(ce.box(["Determinant", "M"])).run({ M });
// throws RangeError: expected-square-matrix: a matrix of 2 rows and 3 columns

compile(ce.box(["RowReduce", "M"])).run({ M });            // ➔ [[1, 0, -1], [0, 1, 2]]
```

These operators of a real matrix compile as well, with the algorithms that
`.N()` uses: `MatrixRank`, `SingularValues`, `AdjugateMatrix`,
`CholeskyDecomposition`, `LUDecomposition`, `QRDecomposition`, `SVD`,
`HadamardProduct`, `IsSquareMatrix`, `IsSymmetric`, `IsDiagonal`, and `Norm` with
the order 1, 2, `"Infinity"` or `"Frobenius"`:

```js
const S = [[4, 2], [2, 5]];

compile(ce.box(["MatrixRank", "M"])).run({ M });                  // ➔ 2
compile(ce.box(["Norm", "M", 1])).run({ M });                     // ➔ 9
compile(ce.box(["IsSymmetric", "M"])).run({ M: S });              // ➔ true
compile(ce.box(["CholeskyDecomposition", "M"])).run({ M: S });    // ➔ [[2, 0], [1, 2]]
compile(ce.box(["At", ["LUDecomposition", "M"], 2])).run({ M: S });
// ➔ [[1, 0], [0.5, 1]], the factor L
```

`CholeskyDecomposition` throws a `RangeError` for a matrix that is not
symmetric or not positive definite. In an Epsil function, take the factors of a
decomposition with a pattern, such as `let (q, r) = qrDecomposition(a)`: a
variable that holds the whole tuple declines when the size of the matrix is
known only at run time. `Eigenvalues`, `Eigenvectors`, `PseudoInverse` and
`Kernel` decline.

`Sum` and `Product` of a matrix give the list of the sums and of the products
of its columns, as `evaluate()` does (it adds the rows element by element).
A nonrecursive JavaScript function declared to return an integer can
return the maximum or minimum of one flat list of integers. An empty list
gives `NaN`, so a caller that needs a guaranteed integer can still decline.

`Max` and `Min` give one number, the largest and the smallest element:

```js
compile(ce.box(["Sum", "M"])).run({ M });       // ➔ [5, 7, 9]
compile(ce.box(["Product", "M"])).run({ M });   // ➔ [4, 10, 18]
compile(ce.box(["Max", "M"])).run({ M });       // ➔ 6
compile(ce.box(["Map", ["Function", ["Sum", "r"], "r"], "M"])).run({ M });
// ➔ [6, 15], the sum of each row
```

For a list with no row, `evaluate()` gives the number `0` for `Sum` and not a
list. So `Sum` and `Product` compile only for a matrix that has a row: an input
or a parameter with a matrix type, or a matrix with a stated number of rows.
They decline for a table whose number of rows is known only at run time:

```js
// `n` is declared `integer` above.
const table = ["Tabulate", ["Function", ["Multiply", "i", "j"], "i", "j"], "n", 3];
compile(ce.box(["Sum", table])).success;         // ➔ false
compile(ce.box(["Max", table])).run({ n: 2 });   // ➔ 6
```

The operations that `evaluate()` computes element by element compile for
matrices of run-time size: `M + A`, `M - A`, `M / A`, a matrix with a number
(`2M`, `M / 2`, `M + 1`), `-M`, and a function of one argument such as
`Sin(M)`. Two matrices are compared once for their number of rows and once
for the length of their rows. The result is a matrix that the operators above
read:

```js
compile(ce.box(["Add", "M", ["Multiply", 2, "M"]])).run({ M });
// ➔ [[3, 6, 9], [12, 15, 18]]
compile(ce.box(["Transpose", ["Add", "M", 1]])).run({ M });
// ➔ [[2, 5], [3, 6], [4, 7]]

const sum = compile(ce.box(["Add", "M", "A"]));
sum.run({ M, A: [[1, 1, 1], [2, 2, 2]] });   // ➔ [[2, 3, 4], [6, 7, 8]]
sum.run({ M, A: [[1, 0], [0, 1]] });
// throws RangeError: incompatible-dimensions: lists of lengths 2 and 3
```

`Multiply` of two matrices is the matrix product in `evaluate()`, and a
power of a matrix is the matrix power: write `MatrixMultiply` and
`MatrixPower` to compile them. `Multiply(M, A)` and a matrix with a flat list
(`M + L`) decline. A comparison of two matrices (`M < A`) compiles element
by element: `run()` returns the matrix of booleans, but the operators above
do not read it.

A matrix of a stated size, such as `matrix<real^2x3>`, compiles as before:
its sums are written out, and a length is compared only beside an operand
whose length is known at run time. A matrix with one stated dimension, and a
matrix of complex numbers or of booleans without stated dimensions, decline.

A list of lists of booleans, of points or of complex numbers, GLSL and the
interval target decline, and so does the `bigint` mode a list of lists of
reals.

`Contains`, `IndexOf`, `Element` and `Unique` of a list of lists of integers
or reals compile: a row matches a list of the same length with the same
elements. Both lists must be inputs, list literals, or the element that a
`Map` or a `Filter` over such a list gives to its function. `evaluate()` does
not find a lazy list, such as `Reverse([2, 1])`, equal to a list of the same
elements, so a lazy list declines:

```js
ce.declare("xss", "list<list<integer>>");
const first = compile(ce.box(
  ["Map", ["Function", ["IndexOf", "xss", "k"], "k"], "xss"]));
first.run({ xss: [[1, 2], [3], [1, 2]] });   // ➔ [1, 2, 1]
compile(ce.box(["Unique", "xss"])).run({ xss: [[1, 2], [3], [1, 2]] });
// ➔ [[1, 2], [3]]
compile(ce.box(["Contains", "xss", ["Reverse", ["List", 2, 1]]])).success;
// ➔ false
```

A user function whose body is a list of lists whose lengths the body
settles, such as a `Map` of a `Map` over a `Range` of constant bounds, gives
a list of lists of those lengths. One step of the Game of Life compiles
this way, and `run()` returns an array of arrays:

```js
ce.declare("step", { signature: "(list<list<integer>>) -> list<list<integer>>" });
ce.assign("step", ce.box(["Function",
  ["Map", ["Function",
    ["Map", ["Function", ["Add", ["At", ["At", "G", "a"], "b"], 1], "b"],
      ["Range", 1, 2]], "a"], ["Range", 1, 2]],
  ["Typed", "G", "'list<list<integer>>'"]]));

const s = compile(ce.box(["Function", ["step", "H"],
  ["Typed", "H", "'list<list<integer>>'"]]));
s.run([[1, 2], [3, 4]]);  // ➔ [[2, 3], [4, 5]]
```

### String Operators and Integer Operations

A string compiles to `javascript` as a JavaScript string: an input declared
`string`, a string literal, and the text operators `Length` (of a string),
`ToUpperCase`, `ToLowerCase`, `CaseFold`, `Trim`, `TrimStart`, `TrimEnd`,
`StringRepeat`, `PadStart`, `PadEnd`, `StringReplace` (also with a literal
`RegExp`), `StartsWith`, `EndsWith`, `StringCompare`, `String` of strings
and of some numbers (see below), `IntegerString`, `NumberFrom` (a double,
where the interpreter keeps an exact integer or decimal), and `Equal`,
`NotEqual` and `KroneckerDelta` of two strings. The compiled value is the interpreter's: the
operators count characters (grapheme clusters), and a string input is read
as the engine reads one (NFC, a lone surrogate replaced with U+FFFD).

You can pipe text into a transformation with `_` as its first argument
and literal options after it. In JavaScript machine mode,
`s |> padEnd(_, 4, "0")` compiles as the direct call. You can chain
replacements such as `s |> stringReplace(_, "&", "&amp;")`.

If an Epsil function needs an integer field, an explicit base in
`numberFrom(text, 10)` tells the compiler the result is an integer.
The input must be an integer numeral in that base. Leave out the base
to accept decimals and exponents. Use `bigint` mode for exact integers
beyond JavaScript's safe range.

In Epsil you can start with `let lines: list<string> = []` and append
text in a loop with `lines = [...lines, line]`. JavaScript also compiles
`String(i - 1)` for an integer counter and `map(String, operands)` for
a local `list<integer>` built by appending operands. A missing numeric
operand throws when formatted.

In JavaScript machine mode, `Take`, `Drop`, `Rest` and `Most` return a
string when their input is a string. They count grapheme clusters, so a
flag emoji stays together. A negative count takes or drops characters
from the end. With a list input the result stays a list.

A list of strings compiles as an input declared `list<string>`, a list
literal, `Characters(s)` (also `GraphemeClusters(s)`), `StringSplit(s)`,
`StringSplit(s, sep)` (a `RegExp` separator does not compile) or the result
of a list operator: `Characters(s)` gives an array of strings,
`UnicodeScalars(s)` an array of code points, `StringJoin(L)` and
`StringJoin(L, sep)` join a list, `Length(Characters(s))` is the number of
characters, and `Map`, `Filter`, `Count`, `Any`, `All`, `Reverse`, `Take`,
`Drop`, `Rest`, `Most` and the rotations read its elements. Each element is
read with the interpreter's text (NFC), also an element of an input list.
`At(L, i)`, `First(L)` and `Last(L)` compile as the result, which is
`undefined` out of range, and in `IsMissing`, `Coalesce` and `AssertPresent`.
You can also search for an indexed element with `IndexOf`, directly or
through a helper that only uses the element as a search key. If the index
can be out of range, use `Coalesce` to supply a default before searching.

In a grid of constant strings, a bound such as `1 <= r <= length(maze)`
can prove that the row exists before you read `maze[r][c]`. Use an integer
row index and check the same index that you read.

A map or comprehension can also collect indexed text for a single
`StringJoin` or a second indexed read. The second read preserves a missing
element. Guard `StringCompare` and `StringJoin` when an element might be
absent, since either operation can throw. An interpolated indexed string
renders as `"missing"` when absent.

A loop can also build text from the end back to the start. Begin with
`let out = []`, prepend one character or string at a time with an
assignment such as `out = [s[i], ...out]`, then read the list only
with `stringJoin(out)`. Make sure each index exists. The join can throw
if a character is missing.

A nonempty list of strings can grow by appending strings in a loop.
For example, the Soundex program starts with the first letter in
uppercase, looks up each subsequent letter in an integer dictionary
and appends selected digits. In default JavaScript, `soundex("Robert")`
gives `"R163"`. A missing character selects the default for a dictionary
lookup with `??`. Guard the index before changing case, since converting
a missing character to uppercase or lowercase can throw.

For example, a parser can take a `list<character>`, read one position at
a time and look up each character in a digit alphabet. In default
JavaScript the compiler can also accept a literal list of boxed
characters for this parameter. It keeps each list position separate
and checks that the function only reads the length or looks up
characters for those searches.

In default JavaScript, use `Element` or `Contains` to test whether a
string or character belongs to a string or a flat list of text. A string
is a collection of grapheme clusters. In Epsil, `"ab" in "ab"` is false,
while `"ab" in ["ab"]` is true. The emoji `"👩‍🔬"` is one cluster, so
`"👩" in "👩‍🔬"` is false.

The Monkey lexer uses a saved list of characters to recognize letters.
With `cs = characters(src)`, it tests `cs[j] in letters` and collects
each word with `stringJoin(cs[i..j - 1])`. Default JavaScript joins
those positions directly. An empty range gives an empty string.
A character read from `cs` can also appear in an interpolation.
An out-of-range character renders as `"missing"`.

Use `IndexOf` to find text in a flat list of strings or characters. JavaScript
normalizes each string as it reads it and stops at the first match.
The position starts at 1. A missing name gives 0. In bigint mode
the result is a bigint.

```js
ce.declare("names", "list<string>");
ce.declare("name", "string");
const position = compile(ce.box(["IndexOf", "names", "name"]));
position.run({ names: ["len", "push", "push"], name: "push" }); // ➔ 2
position.run({ names: [], name: "push" }); // ➔ 0
```

For a string `s`, `At(s, i)` counts grapheme clusters from 1 or from the
end for a negative index. The result is `undefined` for zero, a fraction
or an index outside the string. You can compare characters directly for
equality or inequality, including characters read from `Characters(s)`.
A compiled Epsil helper can also receive an indexed character if it uses
that parameter only for text equality or inequality. This works inside
loops and recursive functions. When compiling a helper as a standalone
function, declare its character parameter as `character`. An untyped
positional parameter can default to a real number.
Use `IsMissing` to check for an absent character before comparing it.

```js
ce.declare("s", "string");
ce.declare("i", "real");
compile(ce.box(["At", "s", "i"])).run({ s: "a🇨🇦b", i: -2 }); // ➔ "🇨🇦"
```

A text operator applied to a list of strings (`ToUpperCase(L)`, which maps
over `L`) does not compile, and the interpreter computes it;
`Map(ToUpperCase, L)` compiles.
`Sort` and `Unique` of a list of strings or of characters compile, and so do
`Less`, `LessEqual`, `Greater` and `GreaterEqual` of two strings or of two
characters, in the interpreter's order: two strings by UTF-16 code units, two
characters by code points. `Max`, `Reduce` and the other operators
that combine strings do not compile, and the interpreter computes them:

```javascript
ce.declare('s', 'string');
ce.declare('L', 'list<string>');
ce.declare('i', 'integer');
compile(ce.box(['Characters', 's'])).run({ s: 'he\u0301llo' });
// ➔ ["h", "é", "l", "l", "o"]
compile(ce.box(['StringSplit', 's', { str: ',' }])).run({ s: 'a,b,,c' });
// ➔ ["a", "b", "", "c"]
compile(ce.box(['StringJoin', 'L', { str: '-' }])).run({ L: ['a', 'b', 'c'] });
// ➔ "a-b-c"
compile(
  ce.box(['Count', ['Characters', 's'], ['Function', ['Equal', 'c', { str: 'a' }], 'c']])
).run({ s: 'banana' });
// ➔ 3
compile(ce.box(['Map', 'ToUpperCase', 'L'])).run({ L: ['a', 'b'] });
// ➔ ["A", "B"]
compile(ce.box(['At', 'L', 'i'])).run({ L: ['a', 'b'], i: 5 });
// ➔ undefined
compile(
  ce.box(['ToUpperCase', ['Coalesce', ['At', 'L', 'i'], { str: 'z' }]])
).run({ L: ['a', 'b'], i: 5 });
// ➔ "Z"
compile(ce.box(['ToUpperCase', ['At', 'L', 'i']])).success;  // ➔ false
compile(ce.box(['Sort', 'L'])).run({ L: ['pear', 'fig', 'apple', 'fig'] });
// ➔ ["apple", "fig", "fig", "pear"]
compile(ce.box(['Unique', 'L'])).run({ L: ['pear', 'fig', 'apple', 'fig'] });
// ➔ ["pear", "fig", "apple"]
compile(ce.box(['Max', 'L'])).success;                        // ➔ false
```

`ColorToString` compiles to `javascript`: see "Colors" below.

`String` of a number compiles to `javascript` when the number is a literal,
an integer, or an input of the compiled code, and gives the interpreter's
text. Another number does not compile: the interpreter keeps an exact value
and writes it as a fraction or a radical (`String(t/1000)` is `"2/125"` at
`t = 16`), where the compiled code has a decimal number:

```javascript
ce.declare('t', 'real');
ce.declare('n', 'integer');
compile(ce.box(['String', { str: 'score: ' }, 'n'])).run({ n: 3 });
// ➔ "score: 3"
compile(ce.box(['String', { str: 't = ' }, 't'])).run({ t: 1.5 });
// ➔ "t = 1.5"
compile(ce.box(['String', ['Divide', 't', 1000]])).success;   // ➔ false
```

In JavaScript, a constructor pattern can bind an integer or a list of
integers for formatting. For example, a route printer can format the
distance and join the vertex numbers with `stringJoin(map(String, p), " → ")`.
With distance 17 and path `[1, 13, 24, 40]`, this gives
`"17: 1 → 13 → 24 → 40"`. If the distance field is declared `number`,
the compiler needs a closed program in which every constructor supplies
an integer literal for that field. Even one fraction can change the
spelling, so the call falls back to the interpreter.

A recursive printer can use `stringJoin(map(show, args), ", ")` when the
compiler can prove that the map returns a flat list of strings. In a
tagged sum, it can also test for a constructor with a single empty list,
such as `block([])`. A different constructor containing an empty list
compares unequal.

For a helper that computes `cents = round(abs(x) * 100)`, JavaScript
can format `floor(cents / 100)` and `Mod(cents, 100)` when every call
supplies a literal amount that scales to the same integer below 2^52
in both engines. For example, 38.25 gives 3825 cents. The call with
1.005 declines because its JavaScript product falls just below 100.5.
A parameter declared `real` alone gives no such guarantee.

JavaScript also recognizes a binary digit in
`String(floor(n / 2^k) % 2)` for integer inputs. Position zero is the
least significant bit. A negative position gives `"0"`.

```javascript
ce.declare('k', 'integer');
const bit = ['Mod', ['Floor', ['Divide', 'n', ['Power', 2, 'k']]], 2];
compile(ce.box(['String', bit])).run({ n: 5, k: 2 }); // ➔ "1"
```

`RangeOf` of a string, an order of a character and a string, and
another `String` of a number do not compile, and no string compiles to `glsl` or `interval-js`. Code with a
string input or a string result reports `strings: true` and has no batch
form: `broadcast()` and `broadcastAsync()` throw, and so do the batch
loaders of the runtime.

An operand that the interpreter answers with an error value (a negative
count, an empty pad) declines when it is a literal: with the default
fallback the interpreter evaluates the expression, and its error value
crosses the `run()` boundary as `NaN`. A computed operand compiles, and the
code throws a `RangeError` for a value outside the domain:

```javascript
ce.declare('s', 'string');
ce.declare('n', 'integer');
const p = compile(ce.box(['PadStart', 's', 5, { str: '0' }]));
p.success;          // ➔ true
p.run({ s: '7' });  // ➔ "00007"

compile(ce.box(['PadStart', 's', -1, { str: '0' }])).run({ s: '7' });
// ➔ NaN: the compilation declines, and the interpreter gives
//   Error("unexpected-argument", "PadStart: n must be a non-negative integer")

compile(ce.box(['PadStart', 's', 'n', { str: '0' }])).run({ s: '7', n: -1 });
// ➔ throws RangeError: PadStart: n must be a non-negative integer
```

On JavaScript, the optional third argument of `IntegerDigits` sets the
width from 0 through 1,000,000. For example,
`IntegerDigits(-259, 256, 4)` gives `[0, 0, 1, 3]`. Shorter widths
keep the least significant digits. A negative or excessive literal
width prevents compilation. An invalid computed width throws a
`RangeError`.

The integer operations `Mod`, `Remainder`, `GCD` and `LCM` compile, and compute
with doubles. On JavaScript, they give `NaN` for an integer beyond the safe
integer range (±(2^53 − 1)), where the double may stand for another integer: with
`n` declared `integer`, `Mod(n * n, 7)` is `NaN` at `n = 1000000001`. For `Mod`
and `Remainder`, only the dividend is checked. `IntegerDigits`,
`FromDigits`, `DigitSum`, `Divisors`, `PrimeFactors`, `Sigma0`, `IsOdd`,
`IsEven`, `IsPrime`, `IsComposite`, `IsSquare`, `IsTriangular`,
`IsCenteredSquare`, `IsOctahedral`, `IsHappy`, `IsPerfect`, `IsAbundant`,
`IsPerfectPower`, `IsSquareFree`, `Divides`,
`Congruent`, `PowerMod`, `ModularInverse`, `FactorInteger`, `NextPrime`,
`IntegerSqrt`, `Sigma1`, `JacobiSymbol`, `Ackermann`, `LucasL`, `CatalanNumber`,
`Subfactorial`, `BellNumber`, `NPartition`, `Stirling` and `Eulerian` compile to
`javascript`. The result is a double: `BellNumber(60)` is rounded.
`ModularInverse` computes with exact intermediate integers. Both operands
must be safe integers. The residue follows the sign of the modulus.
If the inverse does not exist at run time, the call throws a `RangeError`.
Those operations that read the digits
or the factors of an operand throw a `RangeError` for an operand beyond the
safe integer range, where the double may stand for another integer:

```javascript
ce.declare('n', 'integer');
compile(ce.box(['IntegerDigits', 'n'])).run({ n: 1234 });
// ➔ [1, 2, 3, 4]
compile(ce.box(['Divisors', 'n'])).run({ n: 12 });
// ➔ [1, 2, 3, 4, 6, 12]
compile(ce.box(['PowerMod', 2, 'n', 1000])).run({ n: 10 });
// ➔ 24
compile(ce.box(['IntegerDigits', 'n'])).run({ n: 2 ** 60 });
// ➔ throws RangeError: `IntegerDigits`: 1152921504606847000 is beyond the
//   safe integer range of compiled code
```

For integers of any size, use `mode: 'bigint'`. In that mode the operators of
this section are exact and have no limit of range. The inputs and the result are
`bigint` values, and a call with no value, such as `BellNumber(-1)`, gives `NaN`:

```javascript
const exact = (expr) => compile(ce.box(expr), { mode: 'bigint' });

exact(['IsPrime', 'n']).run({ n: 2n ** 127n - 1n });
// ➔ true
exact(['NextPrime', 'n']).run({ n: 10n ** 30n });
// ➔ 1000000000000000000000000000057n
exact(['FactorInteger', 'n']).run({ n: 2n ** 64n + 1n });
// ➔ [[274177n, 1n], [67280421310721n, 1n]]
exact(['BellNumber', 'n']).run({ n: 30n });
// ➔ 846749014511809332450147n
```

In the `bigint` mode a name with no declared type is an integer input, so an
expression needs no declaration. An input is a `bigint`, or a `number` that is
a safe integer. A name declared `real` or `number`, and an operation whose
value is not an integer, such as `\sqrt{n}`, do not compile in the mode:
`success` is `false` and `run()` uses the interpreter.

```javascript
const triangle = compile(ce.parse('\\frac{n(n+1)}{2}'), { mode: 'bigint' });
triangle.run({ n: 10n ** 20n });
// ➔ 5000000000000000000050000000000000000000n
triangle.freeSymbolTypes;
// ➔ { n: { type: 'integer', lowered: 'number', provenance: 'inferred' } }
compile(ce.parse('n^2'), { mode: 'bigint' }).run({ n: 1.5 });
// ➔ throws TypeError: `n` was compiled in mode `"bigint"` as an integer, and
//   received the number 1.5. Pass a bigint, or a number that is a safe integer.
compile(ce.parse('\\sqrt{n}'), { mode: 'bigint' }).success;
// ➔ false
```

A quotient or a power compiles in the mode. When the code needs its value as
an integer and the value is not one, the call throws a `RangeError`: the
compiled code never rounds it. A quotient under `Floor`, `Ceil`, `Round` or
`Truncate`, or in a comparison, is computed exactly and does not throw.

```javascript
exact(['Divide', 'n', 2]).run({ n: 8n });
// ➔ 4n
exact(['Divide', 'n', 2]).run({ n: 7n });
// ➔ throws RangeError: The quotient 7/2 is not an integer (the bigint mode)
exact(['Floor', ['Divide', 'n', 2]]).run({ n: 7n });
// ➔ 3n
exact(['Less', ['Divide', 'n', 'm'], 3]).run({ n: 7n, m: 2n });
// ➔ false
exact(['Power', 2, 'm']).run({ m: 100n });
// ➔ 1267650600228229401496703205376n
exact(['Power', 2, 'm']).run({ m: -1n });
// ➔ throws RangeError: The power 2^-1 is not an integer
```

A result that is a `number` (`NaN` or `Infinity`) means that the expression
had no finite value: a division by zero, a read out of range, or a value that
is absent, such as an `If` with no else whose condition is false.

```javascript
exact(['Divide', 'n', 'm']).run({ n: 1n, m: 0n });
// ➔ Infinity
exact(['If', ['Greater', 'n', 5], 'n']).run({ n: 3n });
// ➔ NaN
```

A list of integers is an array of `bigint` values. Two lists that an operation
reads at each index must have the same length: the code compares the lengths
once, before its loop, and throws a `RangeError` when they differ, as the
default mode does.

```javascript
ce.declare('L', 'list<integer>');
ce.declare('M', 'list<integer>');
exact(['Add', 'L', 'M']).run({ L: [1n, 2n], M: [10n, 20n] });
// ➔ [11n, 22n]
exact(['Add', 'L', 'M']).run({ L: [1n, 2n], M: [10n, 20n, 30n] });
// ➔ throws RangeError: incompatible-dimensions: lists of lengths 2 and 3
exact(['Dot', 'L', 'M']).run({ L: [2n ** 70n, 1n], M: [3n, 4n] });
// ➔ 3541774862152233910276n
```

Strings compile in the mode. An integer that a string operator gives is a
`bigint`, and `NumberFrom` of an integer numeral of any length is exact. A
numeral with a decimal point throws a `RangeError`. `String(n)` writes the
text that `evaluate()` writes.

```javascript
ce.declare('s', 'string');
exact(['Length', 's']).run({ s: 'hello' });
// ➔ 5n
exact(['Add', ['NumberFrom', 's'], 1]).run({
  s: '123456789012345678901234567890',
});
// ➔ 123456789012345678901234567891n
exact(['NumberFrom', 's']).run({ s: '1.5' });
// ➔ throws RangeError: `NumberFrom`: "1.5" is not an integer numeral (the
//   bigint mode)
exact(['String', ['Add', ['Power', 'n', 2], 1]]).run({ n: 10n ** 15n });
// ➔ "1000000000000000000000000000001"
```

Records and dictionaries compile in the mode too. A field that holds an
integer is a `bigint`, and a key that a dictionary does not hold gives `NaN`.
A field that holds a real declines.

```javascript
exact([
  'DictionaryFrom',
  ['List', ['Tuple', "'a'", 'n'], ['Tuple', "'b'", ['Power', 'n', 2]]],
]).run({ n: 2n ** 40n });
// ➔ { a: 1099511627776n, b: 1208925819614629174706176n }
const price = exact(['At', { dict: { adult: 12, child: 6 } }, 's']);
price.run({ s: 'child' });
// ➔ 6n
price.run({ s: 'refund' });
// ➔ NaN
```

A matrix of integers whose size the compiler knows is an array of arrays of
`bigint` values. `Determinant` and `MatrixPower` by an exponent of 0 or more
are exact, and an element can be read at an index known only at run time; an
index out of range gives `NaN`. `Inverse` and `MatrixPower` by a negative
literal exponent, whose entries are fractions in general, do not compile in
the mode, and a negative exponent known only at run time throws a
`RangeError`.

A list of lists of integers whose rows have a length known only at run time
compiles too: a comprehension that makes rows, an input of type
`list<list<integer>>` or `matrix<integer>`, `IdentityMatrix(n)`, `Chunk` and
`Partition`. Every element, length and index is a `bigint`, and an element out
of range gives `NaN`. A list of lists of reals, and `Inverse`, `LinearSolve`,
`Norm` and the other numeric kernels of such a matrix, do not compile in the
mode.

```javascript
exact(['Determinant', ['IdentityMatrix', 'n']]).run({ n: 3n });
// ➔ 1n
ce.declare('G', 'list<list<integer>>');
const G = [[1, 2], [], [2n ** 70n, 1]];
exact(['Map', ['Function', ['Sum', 'r'], 'r'], 'G']).run({ G });
// ➔ [3n, 0n, 1180591620717411303425n]
exact(['At', 'G', 2, 1]).run({ G });
// ➔ NaN
```

```javascript
const fib = exact([
  'At',
  ['MatrixPower', ['List', ['List', 1, 1], ['List', 1, 0]], 'k'],
  1,
  2,
]);
fib.run({ k: 90n });
// ➔ 2880067194370816120n
exact(['Determinant', ['List', ['List', 'n', 1], ['List', 2, 'n']]]).run({
  n: 2n ** 70n,
});
// ➔ 1393796574908163946345982392040522594123774n
fib.run({ k: -1n });
// ➔ throws RangeError: MatrixPower(m, -1) of a matrix of order 2: a negative
//   exponent gives the inverse of a power, which the bigint mode does not
//   compute
```

The bitwise operators `BitAnd`, `BitOr`, `BitXor`, `BitNot`, `BitShiftLeft`,
`BitShiftRight`, `BitGet`, `BitLength`, `BitCount`, `BitRotateLeft` and
`BitRotateRight` compile to `javascript`. A negative integer is read in
two's complement, as the interpreter reads it, and an operand is not cut to
32 bits. They compute with the integer that the double holds: for exact
values beyond the safe integer range, use the `bigint` mode:

```javascript
ce.declare('a', 'integer');
ce.declare('b', 'integer');
compile(ce.box(['BitXor', 'a', 'b'])).run({ a: 6, b: 3 });
// ➔ 5
compile(ce.box(['BitAnd', 'a', 0xff])).run({ a: -12 });
// ➔ 244
compile(ce.box(['BitXor', 'a', 'b']), { mode: 'bigint' }).run({
  a: 2n ** 100n,
  b: 1n,
});
// ➔ 1267650600228229401496703205377n
```

### Colors

A compiled color has the color space of the interpreter's value and an
alpha. On `javascript` a color result is the object
`{space, c0, c1, c2, alpha}`, in the space of the expression (`rgb`, `hsl`,
`hsv`, `oklab` or `oklch`), with `alpha` `undefined` for an opaque color:

```js
ce.declare('x', 'real');
compile(ce.box(['Rgb', 'x', 0.5, 0.2, 0.5])).run({ x: 0.3 });
// ➔ { space: "rgb", c0: 0.3, c1: 0.5, c2: 0.2, alpha: 0.5 }
```

Inside the code a color is four numbers, so a color that is made, converted,
compared or read in one function allocates nothing. The conversions among
sRGB, OKLab and OKLCh, `ColorMix` and `ColorDelta` give the interpreter's
numbers. An `If` or a `Which` whose arms are colors of two spaces gives the
same color in OKLCh (`space: "oklch"`), where the interpreter gives the arm
taken in its own space.

On `glsl` a color is a `vec4` of its three channels and its alpha, and the
compile result names the space of a color result in `resultColorSpace`. Wrap
the expression in `AsRgb(…)` to get sRGB:

```js
compile(ce.box(['AsRgb', ['Rgb', 'x', 0.5, 0.2, 0.5]]), { to: 'glsl' }).code;
// ➔ "vec4(x, 0.5, 0.2, 0.5)"
```

**A color input.** A name declared `color` with no value, or named in
`inputs: { tint: 'color' }`, is an input. On `javascript` pass the object of
a result, in any of the five spaces; the code converts it to sRGB once:

```js
ce.declare('tint', 'color');
const shade = compile(ce.box(['ColorMix', ['Rgb', 'x', 0.3, 0.7], 'tint']));
shade.freeSymbolTypes.tint.lowered;   // ➔ "color"
shade.run({ x: 0.5, tint: { space: 'hsl', c0: 30, c1: 1, c2: 0.5 } });
// ➔ { space: "oklch", c0: 0.6278…, c1: 0.1724…, c2: 358.67…, alpha: undefined }
```

An `alpha` that is absent or `undefined` is 1; a value that is not a color
object throws a `TypeError`. Code with a color input has no batch form
(`broadcast()` throws). On `glsl` the input is a `vec4` uniform
(`lowered: "vec4"`) of the sRGB channels and the alpha: read the fields `r`,
`g`, `b` and `alpha` of the color in the interpreter, and bind them.

The host chooses the space of an input, so the operators whose value depends
on the space a color is written in do not compile on an input: `AsHsv`,
`AsHsl`, `ColorToString`, `GamutMap`, the field `hex`, and a call of a
function of the host. Convert first: `AsRgb(tint).hex` compiles.

A user function can take a color parameter, declared `color` or with no type,
and return a color. A color given to a function of the host is the color the
interpreter passes (`Rgb(…)` for an sRGB color).

`ColorToString(c)` and `ColorToString(c, format)` with a literal format
compile to `javascript` for a color whose space is known when the code is
compiled, and give the interpreter's string:

```js
compile(ce.box(['ColorToString',
  ['ColorMix', ['Rgb', 'x', 0, 0], ['Oklch', 0.5, 0.1, 30]]])).run({ x: 0.4 });
// ➔ "#7d2b22"
```

Not compiled: `ColorToString` of an `If` of colors of two spaces or of an
input, `ColorToColorspace` of a color whose alpha is known only at run time
(its tuple has three or four elements), a list of colors as an input or on
`glsl`, `ColorFromColorspace`, and colors in `interval-js` and in the
`bigint` mode.

### Rows of Different Lengths: `Chunk` and `Partition`

`Chunk(L, k)` and `Partition(L, n)` of a list whose length is known only at
run time, and `Partition(L, p)` of a predicate, give rows that can have
different lengths. On `javascript` they compile when `L` is an input or a
literal list of numbers or booleans. As the result of the expression, `run()`
returns an array of plain arrays, and the compilation result reports
`rows: true`: such code has no batch form, so `broadcast()`,
`broadcastAsync()` and the batch loaders of the runtime throw a `TypeError`,
and `shippable` is `false`. An expression that reduces each row, or that
reads the number of rows or one row at a constant index, compiles with no
such restriction:

```javascript
ce.declare('L', 'list<real>');
ce.declare('k', 'integer');
const c = compile(ce.box(['Chunk', 'L', 2]));
c.rows;                     // ➔ true
c.run({ L: [1, 2, 3] });    // ➔ [[1, 2], [3]]

const sums = compile(ce.box(['Map', ['Function', ['Sum', 'r'], 'r'], ['Chunk', 'L', 'k']]));
sums.run({ L: [1, 2, 3, 4, 5], k: 2 });  // ➔ [6, 9]
sums.run({ L: [1, 2, 3], k: 0 });
// ➔ throws RangeError: Chunk: expected a count in 1..10000, got 0
```

A count known at run time throws a `RangeError` where the interpreter leaves
the expression unevaluated (a count below 1, a count of `Chunk` above
10,000). Other uses of such rows, and `Chunk` or `Partition` of a computed
list (a `Range`, a `Map`), are evaluated by the interpreter. Rows of one
length (a list of a stated length that the count divides) are a list of
lists, with no such restriction.

## Running an Epsil Program Compiled

`executeEpsil()` and `executeEpsilAsync()` run an Epsil program with the
interpreter, unless the option `mode` is `"compile"`. Then each statement
that is not a declaration (`function`, `type`, ...) is compiled to
JavaScript on its own and run. A value goes from one compiled statement to
the next as a JavaScript value, and every top-level name is bound in the
scope of the program when the run ends. Every number is a float, also the
value of a statement that runs with the interpreter.

A statement that does not compile runs with the interpreter, and the next
statement is compiled again. Its report in `statements` says why, in
`declined`: the code of the compiler (`outside-profile`, ...),
`symbolic-input` for a name with no value, `unknown-input-type` for a name
whose type is not one shape, `stale-read` when a function that the
statement calls reads a name that the statement assigns, `unsupported-type`
for a string, a record, a function value or a complex number, and
`result-mismatch` when the compiled value is not of the type of the name.

```js
const result = executeEpsil(
  ce,
  'const t = 1/3\nlet s = 0\nfor i in 1..10 { s += i * t }\nlet name = "total"\ns',
  { mode: "compile" }
);
result.statements.map((s) => [s.route, s.declined?.code]);
// ➔ [["compiled"], ["compiled"], ["compiled"], ["interpreted", "unsupported-type"], ["compiled"]]
result.values.map((v) => [v.name, v.type.toString(), v.js]);
// ➔ [["t", "real", 0.3333333333333333], ["s", "number", 18.333333333333332], ["name", "string", undefined]]
```

The report of a compiled statement splits its `time` into `compile`, `run`
and `convert`; a compilation takes about half a millisecond for a short
statement. `iterationBudget` limits the loop passes of each compiled
statement: over it, the value of the program is an error with the code
`"iteration-limit-exceeded"` and the run stops. With `parallel: true`,
`executeEpsilAsync()` runs the `parallel for` loops of a compiled statement
with [`runAsync()`](#parallel-loops-runasync), and the report of the
statement lists them in `loops`. With `mode: "compile-only"`, a statement
that does not compile is an error.

## Implicit Compilation and the `jit` Setting

Beyond explicit `compile()` calls, the engine **compiles automatically** in a
number of implicit spots — for example when draining a large numeric `Map`,
or when an exact integer computation over a large collection is provably safe
to run in floating point. This is transparent: results are identical to the
interpreter's, and any compilation failure silently falls back to
interpretation.

The `jit` property of a `ComputeEngine` instance controls this behavior:

- **`"auto"`** (the default): implicit compilation is attempted where
  beneficial. If the environment forbids code generation altogether (a
  strict Content-Security-Policy page without `'unsafe-eval'`, an MV3
  browser extension), the engine detects this on the first attempt and
  latches to `"off"` engine-wide, so at most one CSP violation is reported.
- **`"off"`**: no implicit code generation is ever attempted; every implicit
  path uses the interpreter. Set it up front on hardened runtimes, or use it
  as a diagnostic kill switch to compare interpreter and compiled behavior.

Explicit `compile()` calls are not affected by this setting — a direct
request keeps failing loudly with the environment's own error.

Toggling `jit` is an engine-configuration change: caches whose entries were
produced on the other route are invalidated, so `jit = "off"` genuinely
re-runs the interpreter rather than serving previously compiled results.

## What Can Be Compiled

Three kinds of expressions can be compiled, and each produces a `run` function
with a different calling convention.

### Plain Expressions

A plain expression like `x^2 + 1` has free variables (unknowns). The compiled
`run` function takes a **vars object** mapping variable names to values:

```live
// import { compile } from '@cortex-js/compute-engine';
const f = compile("n^2");

for (let i = 1; i < 10; i++) console.log(f.run({ n: i }));
```

An expression with no unknowns can be called with no arguments:

```live
// import { compile } from '@cortex-js/compute-engine';
console.log(compile("\\sqrt{6\\sum^{100}_{n=1}\\frac{1}{n^2}}").run());
// ➔ 3.1320...
```

### Integrating with Lists

For a scalar integrand and a scalar lower limit, the JavaScript compiler
accepts a list of upper limits. The result follows the input order and
can have a different length on each call.
The compiler looks for a closed form once and evaluates it at each upper
limit. If it finds no suitable formula, it integrates numerically. If the
formula gives `NaN` for one element, only that element needs numerical
integration when the runtime supports it.

```javascript
ce.declare('G', 'list<number>');
const areas = compile(ce.parse(String.raw`\int_0^G t\,dt`), {
  to: 'javascript',
  mode: 'strict',
  constantFold: false,
});
areas.run({ G: [2, 4] }); // [2, 8]
areas.run({ G: [] }); // []
```

The JavaScript compiler can integrate a short, fixed-length list of real-valued
expressions over real bounds. It returns one integral per list element.

```javascript
const integrals = compile(ce.parse(String.raw`\int_{0}^{a}[x,2x,x^2]\,dx`), {
  inputs: { a: 'real' },
});
integrals.run({ a: 2 }); // [2, 4, 2.6666666666666665]
```

An integrand that is a list of a length known only when the code runs, such as
an expression that maps over an input of type `list<real>`, compiles to one
integral per element of that list. Each node of the integrand that is a list
and reads the variable must work element by element: arithmetic and the other
functions that map over a list, `If` and `Which` with scalar conditions, and a
nested integral. Lists of different lengths throw.

```javascript
const perElement = compile(
  ce.parse(String.raw`\int_{0}^{1}\frac{x}{\mathrm{ElementMax}(E, x)}\,dx`),
  { inputs: { E: 'list<real>' } }
);
perElement.run({ E: [0.5, 2] }); // [0.75, 0.25]
```

### Lambda Expressions

A lambda expression uses $\mapsto$ (`\mapsto`) to explicitly declare
parameters. The compiled `run` function takes **positional arguments**:

```live
// import { compile } from '@cortex-js/compute-engine';

// Single parameter
const f = compile("x \\mapsto x^2 + 1");
console.log(f.run(3));
// ➔ 10

// Multiple parameters
const g = compile("(x, y) \\mapsto x^2 + y^2");
console.log(g.run(3, 4));
// ➔ 25
```

Pass one argument for each parameter. The compiled function does not check the
number of arguments, so that a call costs nothing more than a plain JavaScript
call. With fewer arguments, the result is not defined: for example
`compile("x \\mapsto x > 0").run()` returns `false`, where the interpreter has
no value. Inside compiled code, a call with too few arguments is refused when
the expression is compiled, and the interpreter evaluates it instead.

A parameter with a default value (see
[Default Values](/compute-engine/guides/types/#default-values)) can be left
out of a compiled call, as in the interpreter. The default fills only an
argument that the call leaves out. An absent value given at that position
(`NaN` in JavaScript, for example) is passed to the body, and the result is
not defined, as for any other operator that gets an absent operand (see
[Values That Are Absent](#values-that-are-absent)):

```js
const f = compile(ce.box(["Function", "k",
  ["Optional", ["Typed", "k", "'real'"], 2]]));
f.success;     // ➔ false: the interpreter evaluates it
f.run();       // ➔ 2
f.run(5);      // ➔ 5
f.run(NaN);    // ➔ NaN
```

Inside compiled code, every target (JavaScript, GLSL and
interval-js) adds the default value to each call that leaves the argument out
when the expression is compiled. With
`g = (k: real = 2) ↦ k + 1`, `g()` compiles to `3`. With `L: list<real>`,
`g(At(L, 100))` passes the `NaN` of a read past the end of the list to `g`,
and the result is not defined (the JavaScript code gives `NaN`); the
interpreter passes `Missing` and gives `Missing`. To replace an absent
argument, write `Coalesce` in the call: `g(Coalesce(At(L, 100), 2))` gives `3`.

Lambdas are useful when the variable name is user-specified rather than assumed
by convention. A lambda like `\theta \mapsto 1 + \cos(\theta)` makes the
parameter explicit, avoiding ambiguity.

A lambda that reads another variable compiles when the variable has a value,
which the compiled code then holds, or when its name is in the `inputs`
option. On the `javascript` target, pass the values of the inputs in an
object after the arguments:

```js
const f = ce.parse("x \\mapsto a x");

compile(f).success;
// ➔ false: `a` has no value, and `run()` takes only the arguments

const g = compile(f, { inputs: { a: "real" } });
g.run(3, { a: 2 });
// ➔ 6
```

A function that a block or another function made holds the values of the
local variables that it reads, when the block assigns each of them only where
it declares it. In Epsil, after `let f = do { let k = 6; (x) => x + k }`,
`compile(f).run(1)` is `7`. A variable that the block assigns again, and the
variable of a loop, do not compile; give them in `inputs`.

A direct call to a factory can itself return a native JavaScript function
in the default mode. For example, define this factory in Epsil.

```epsil
function shift(xs: list<real>) {
  let delta = xs
  (row: list<real>) => row - delta
}
```

Compile the call and use the result more than once.

```js
const fit = compile(ce.box(["shift", ["List", 2, 4]]), { fallback: false })
const transform = fit.run({})
transform([4, 7])  // ➔ [2, 3]
transform([1, 2])  // ➔ [-1, -2]
```

Each call to `run()` copies the captured vectors. The factory can declare
local values and must end with a function literal taking one `list<real>`.
Its body can add, subtract, multiply and divide real vectors and numbers
to produce a real vector. Use an inferred return type for the factory.
The returned function runs synchronously in the current JavaScript
environment. Mutable captures, stored code, batches and worker transfer
are unsupported.

**Declared parameter types are checked when compiling, not when running.** A
call of a user function compiles only when the static type of each argument
proves the type of its parameter. The compiled call does not test the value
of the argument: a value outside the type of an input gives an undefined
result.

```js
ce.declare("h", { signature: "(x: integer) -> integer" });
ce.assign("h", ce.parse("x \\mapsto 2x"));
ce.declare("y", "real");
ce.declare("n", "integer");

const f = compile(ce.parse("h(y)"));
f.success;          // ➔ false: `y` is not proved an integer
f.run({ y: 2.5 });  // ➔ NaN, from the interpreter

const g = compile(ce.parse("h(n)"));
g.run({ n: 3 });    // ➔ 6
g.run({ n: 2.5 });  // ➔ 5: undefined result, 2.5 is not an integer
```

An argument whose static type has no value of the parameter type declines.
A body whose value cannot be of the declared result type is refused when the
function is assigned, so no call of it is compiled: with `h` declared
`(number) -> number`, `ce.assign("h", ce.parse("t \\mapsto [t, t]"))` throws
an `incompatible-type` error (see
[Typed Function Literals](/compute-engine/guides/types/#typed-function-literals)).

On JavaScript, a local initialized with an integer can stay an integer
through a loop when every assignment preserves that type. For example,
`let x = 0` followed by `while x < n { x = x + 1 }` can supply an
integer result. A write of `x / 2` can make the local real, even if a
particular call only visits even values. In the default mode, the test
in `while x % 2 == 0 { x = x / 2 }` proves the division exact. The
compiler uses this proof only for the value that passed the test.

The compiler can also infer an integer result from a helper such as
`degree(p: list<number>) = length(p) - 1`. When only some parameters
have annotations, the compiler can specialize an unannotated parameter
for a number at one call and a whole list at another.

`FromDigits` produces an integer when the compiler establishes that the
digits and base are integers. A helper can keep this information when
it takes the whole digit list through an untyped parameter. Arithmetic
still uses JavaScript numbers.

A loop can also replace an inferred numeric tuple such as
`let best = (0, 0)` with another pair. Every assignment must keep the
same number of coordinates. Replacing the pair with a list or a triple
declines, as does reassignment with an explicit tuple annotation.

A helper returning a pair such as a priority and a vertex can keep
the vertex's integer type when the caller unpacks the pair. The compiler
must prove the component is an integer before combining it with the real
priority. It never rounds the vertex. A caller can also unpack a known
tuple of lists whose lengths are only available at run time.

In the default JavaScript mode you can assign a helper's numeric tuple
to existing integer or real locals. For example, `(n, j) := readCount(cs, j, 1)`
calls the helper once with the old position `j`, then stores the count
and the new position. Use a distinct name for each component. The
compiler must know the tuple length and prove that each component fits
its destination.

### Function Values

Compiled code calls a function only when it can see the function where the
call is written. A call compiles when the function is:

- a function defined with `ce.assign()` or `ce.declare()` with a value;
- a local of a block declared with a function literal as its value;
- a function literal written at the call site.

JavaScript compilation follows type aliases for list, tuple and record
results, including inferred results. A function parameter can also use
an alias for a record or a numeric tuple.

```epsil
type alias pair = tuple<integer, integer>
function total(p: pair) -> integer { p[1] + p[2] }
total((3,4))
```

The call gives `7`. The compiler checks the required fields or
tuple length and element types. The body must satisfy its declared result.
For a result declared `tuple<integer, number>`, the compiler must establish
that the first coordinate is an integer. A body that returns its numeric
argument in that position can receive the exact fraction `3/2`, so the
compiler declines the call.
When calling a compiled function from JavaScript, pass each positional
tuple as one array, such as `[3, 4]`. The caller must supply the declared
length and element types. A free variable of type `pair` supplied through
`vars` still declines compilation.

A nonempty list of numeric rows can supply the element type when a
function takes the list whole. For example, with
`function sums(a) { map(p => sum(p), a) }`, the call
`sums([[1,2],[3]])` gives `[3,3]`. The rows can have different lengths.
Most matrix operations require proof of a common width. In default
JavaScript mode, `Diagonal` can check the lengths of numeric rows at
run time when that proof is unavailable. It throws a `RangeError` if
they differ. Declaring a matrix input avoids this check.

A named function can get that proof from its argument. For example,
with `function mv(a: list<list<real>>) { matrixMultiply(a, [1,2]) }`,
the JavaScript compiler accepts `mv([[1,2],[3,4]])` and gives `[5,11]`.
The argument must establish at least one row and a common row length.
The call `mv([[1],[2,3]])` still declines. A function that calls itself
keeps the general list binding. For a rectangular input whose dimensions
are known only at run time, declare `matrix<real>`.

On JavaScript you can declare a tuple or record parameter when the
argument's static type proves the field types. The compiler can also
prove the length of a returned list when the function preserves the
length of an argument. If a function takes an untyped parameter, the
compiler can preserve the integer type when mapping over a list of
integers or passing a whole list or point whose elements are all
known to be integers.

```epsil
function score(p: tuple<integer, boolean>) { if p[2] { p[1] } else { 0 } }
function read(r: record{a: integer}) { r.a }
function flip(xs: list<integer>) { reverse(xs) }
function sample(n: integer) { flip([n,n+1]) }
```

For integer `n` equal to 3, `score((n,true))` and `read({a:n})` both
give 3. The compiler can tell that `sample` returns exactly two elements
because reversing the list preserves its length. At 3 it returns `[4,3]`.

A JavaScript helper can take a list through a generic collection
parameter. For example, declare `q` as `(collection<unknown>) -> unknown`
and define `q(v) = Map(Sin, v)`. For `N: list<real>`, the compiler
can infer that `q(N)` produces a list of reals. You can supply lists
of different lengths to the same compiled expression.

An unannotated parameter can also take different mixed tuples,
dictionaries or fixed-size numeric matrices at different calls. The
JavaScript compiler uses each argument's layout. A function with an
open result type such as `any` can return a numeric matrix with a known
row width or a list of strings.

With a `matrix<real>` input, the compiler can also prove a common row
width for an unannotated parameter of a nonrecursive function. This
lets the Cholesky example use `N(A)` even when the size of `A` is known
only at run time. A function with an inferred result can return a local
matrix, a comprehension of numeric rows, or a choice between two
matrices. In the Householder example, the function returns a reflector
for a nonzero vector and an identity matrix for the zero vector.

The JavaScript compiler can carry a rectangular matrix through a loop
even when its dimensions change between passes. It can also preserve
the row width of each matrix returned in a tuple. The QR example uses
both features to return Q and R. The least squares example selects the
leading square block of R with two range indices, `R[1..n, 1..n]`.

In inverse iteration, the compiler keeps the result type of the LU
factorization when a local holds the factors. A pattern can extract
the solution vector from a `list<number>` field as a list of reals
when all inputs are real or integer scalars, vectors or matrices and
there are no host calls. The compiler checks each constructor in the
program. A host-supplied variant could contain complex values, so the
same projection can decline for that input.

A fixed-size numeric matrix also keeps its dimensions at a
`collection` parameter. In the Gauss-Jordan example the compiler can
prove that every row selected by the loop is in bounds because the
row-count helper returns a constant for that input shape.

The Jacobi singular value example passes a computed transpose to a
row-count helper. A whole collection parameter can keep the width of
that matrix even when the input dimensions are known only at run time.
For a matrix comprehension such as the Hilbert example, an inferred
element type of `real | infinity | nan` uses JavaScript numbers.

The LU solver passes a permuted vector to forward substitution, then
passes that result to back substitution. Both functions can update a
local copy of their input vector. A list of indices produces a list
even when the compiler cannot determine every element’s type.

```epsil
function second(v) { v[2] }
function next(n: integer) -> real { n + 1 }
function twice(x: integer) { 2 * x }
function sample(n: integer) { (second((true,n)), twice(next(n))) }
```

At 3, the compiled `sample` returns `[3,8]`. The compiler can read the
second field of the mixed tuple. It can also prove that `next` returns
an integer, so `twice` accepts the result. This works for nonrecursive
functions declared to return `real`. A declaration of `complex` still
selects complex arithmetic.

A user function with an unconstrained result (`any`, `unknown` or `value`)
can return a flat numeric or boolean list or a list of points when the
compiled body establishes that shape. A conditional that chooses between
a number and a list still declines. An input to the compiled program
still needs a declared shape.

The callbacks of `Map`, `Filter`, `Sort`, `Fold` and `Reduce` compile when they
are one of these. A derivative of a defined function also compiles: with
`p = x ↦ x^3`, `p'(u)` (`Apply(Derivative(p, 1), u)`) compiles to a call of
the literal `x ↦ 3x^2`.

```js
ce.declare("L", "list<real>");
ce.declare("u", "real");
ce.assign("sq", ce.parse("t \\mapsto t^2"));
ce.assign("p", ce.parse("x \\mapsto x^3"));

compile(ce.box(["Map", "sq", "L"])).run({ L: [1, 2, 3] });  // ➔ [1, 4, 9]
compile(ce.box(["Filter", "L", ["Function", ["Greater", "x", 1], "x"]]))
  .run({ L: [1, 2, 3] });                                    // ➔ [2, 3]
compile(ce.parse("p'(u)")).run({ u: 2 });                    // ➔ 12
```

On JavaScript, a user function can call a known callback. For example,
the Epsil function `function invoke(f, x) { f(x) }` accepts
`invoke(t => t*t, 3)` and returns `9`. The callback can be a literal with no
declared result type, a user function or a library function such as `sin`.
The parameter that receives it can have a function type, as in
`function invoke(f: (real) -> real, x) { f(x) }`. The compiler must then prove
that each argument of the callback has the stated type: a `real` argument of
an `(integer) -> real` parameter causes a decline.

The body of a literal can use its parameters and built-in operations, and it
can call user functions. It can also read a constant that stores a finite
real number. For example, with `const gain = 2`, the callback in
`invoke(x => gain * x, 3)` reads `gain` from its defining scope.
A literal can also read the locals and the parameters of the function
that contains it. For example, `function root(c: real) { invoke(t => t - c, 10) }`
returns `7` for `root(3)`. The compiler records the numeric constants and
any named callback in `symbolDeps`. A literal that assigns a local of the
function that contains it, or that reads a mutable variable of the program,
still causes a decline. So does a callback given by its name that reads or
writes a variable that the compiled program assigns.

You can use a known callback parameter in `map` over a list of real
numbers or integers. The callback must be pure and take one plain
parameter. In the Epsil option pricing example, `map(payoff, prices(n))`
applies the payoff supplied to `crr` to the prices at step `n`.

A JavaScript compilation can also use a helper defined inside a block.
Here each call of `shifted` supplies its own value of `offset`.

```js
executeEpsil(ce, `
function shifted(n: integer) {
  let offset = n + 1
  let shift = x => x + offset
  [shift(k) for k in 1..3]
}
`);
const shifted = ce.function('shifted', [ce.number(4)]);
compile(shifted, { fallback: false }).run(); // ➔ [6, 7, 8]
```

The helper can also be written `function shift(x) { x + offset }`. You can
call it, pass it to another function or to `map`, and call it from another
helper. It can read the parameters and the locals of the enclosing function,
including lists, strings and tuples. Each call reads their current values:
after `let d = 1`, `let f = t => t + d` and `d = 5`, `f(1)` returns `6`.

These cause a decline: a helper that calls itself, that assigns a name of the
enclosing function, that has a result annotation or a default value, or that
is read as a value, as in `let g = f`. So does a helper that reads a list
whose elements the function writes.

A callback can also be a field of a named record supplied when you
compile the call. Here the compiler can see the spring's force law.

```js
const spring = executeEpsil(ce, `
type model = record{name: string, force: function}
function model(name: string, force: function) { {name, force} }
function sample(m: model, x) { m.force(x) }
const stiffness = 2
model("spring", q => -stiffness*q)
`).value;
const call = ce.function('sample', [spring, ce.number(3)]);
compile(call, { fallback: false }).run(); // ➔ -6
```

The field must hold a pure function literal with no result annotation. It can read its parameters, built-ins and
the same finite real constants as a callback passed directly. Here
`stiffness` is a constant. Changing its declaration to `let` would
make the compiler decline.
The receiving function can read other fields, but it must call the
function field directly with the right number of arguments. Returning
the callback or the record, or supplying the record only
at run time still declines. A record type alone does not identify the
function to call.

A list of records can hold a different function in each record. The compiled code chooses the function by its position in the
list. A constructor function must make the records:

```js
executeEpsil(ce, `
type channel = record{rate: (real) -> number, weight: integer}
function channel(rate: (real) -> number, weight: integer) { {rate, weight} }
function total(cs: list<channel>, x: real) {
  let s = 0
  for c in cs { s = s + c.weight * c.rate(x) }
  s
}
function example(x: real) {
  total([channel(t => t + 1, 1), channel(t => t^2, 2)], x)
}
`);
compile(ce.function('example', [ce.number(3)]), { fallback: false }).run(); // ➔ 22
```

Each function can read only its parameters, built-ins and constants. A
list with more than 16 different functions declines.

A function that builds a trajectory can store pairs of numeric
vectors in a list. The position and momentum in the Kepler example
each have two components. The compiler can prove the acceleration
is a vector from the operations in the force callback. Keep the vector
width fixed throughout the loop. Other numeric lists starting at the
same width must also keep their length. Replacing the trajectory with
an empty list still causes a decline.

Supply a named callback at the entry to the
compiled program. A free function name passed as an argument inside a
user function is a capture and does not compile. Each different callback
gets its own compiled version of the calling function. A local such
as `let fy = f(t, y)` can be reassigned when the callback body proves
that it returns a list and each replacement has a compatible shape
and element type.

These forms do not compile, and with the default fallback the interpreter
evaluates them:

- a partial application or a curried call: `Apply(f, 1)` with `f` a function
  of two parameters, or `Apply(Apply(f, 1), u)`;
- a callback chosen at run time or one that reads an input, for example
  `h(x ↦ x + u)`, and a function with a parameter declared with a
  function type, for example `h = (g: function) ↦ g(1)`;
- a call whose value is a function: with `mk = a ↦ (x ↦ x + a)`,
  `Apply(mk(1), u)`;
- a call of a function stored in a local of a block that is assigned more than
  once, assigned inside a nested statement, or assigned the result of a call;
- a function literal applied to itself, `Apply(f, f, L)` with
  `f = (self, t) ↦ …self(self, Rest(t))…`: the argument `self` is a function
  passed as an argument.

On JavaScript, a function given to a function that you declared with an
`evaluate` handler compiles. The handler receives the function, as it does
from the interpreter. The function can be a name, a user function or a
function literal, and it can go through a parameter of no stated type or of
type `any` of a user function that passes it on:

```js
ce.declare("applyAt", {
  signature: "(any, real) -> real",
  evaluate: ([f, x]) => ce.box(["Apply", f, x]).evaluate(),
});
ce.declare("u", "real");
ce.assign("sq", ce.parse("t \\mapsto t^2"));
ce.assign("viaHost", ce.box(["Function", ["applyAt", "f", "x"], "f", "x"]));

compile(ce.box(["applyAt", "sq", "u"])).run({ u: 3 });   // ➔ 9
compile(ce.box(["viaHost", "sq", "u"])).run({ u: 3 });   // ➔ 9
```

The engine evaluates the function when the handler calls it, so the function
can read only the names that the engine holds. A function that reads an input
of the compiled expression or a parameter of the compiled function, such as
`t ↦ t + u` here, does not compile.

A recursive function compiles when it is defined by name with a declared
signature; on JavaScript it is a recursive JavaScript function:

```js
ce.declare("T", "list<integer>");
ce.declare("s", "(list<integer>) -> integer");
ce.assign("s", ce.box(["Function",
  ["If", ["Equal", ["Length", "t"], 0], 0,
    ["Add", ["First", "t"], ["s", ["Rest", "t"]]]],
  "t"]));
compile(ce.box(["s", "T"])).run({ T: [1, 2, 3] });  // ➔ 6
```

A recursive function that builds a list one part at a time, such as
`F(n) = n = D ? [n] : [n, ...F(n + 1)]`, runs as a loop on JavaScript. Its list can
have many thousands of elements, where another recursive function is limited by the
depth of the JavaScript stack.

In Epsil, a recursive lookup can return a named tuple or `missing`.
Declare both possibilities so JavaScript knows the fields at the
recursive call. Check for a miss before reading a field.

```epsil
type Entry = tuple<name: string, index: integer>
function findEntry(n: integer) -> Entry | missing {
  if n <= 0 { missing }
  else if n == 1 { Entry("ready", n) }
  else { findEntry(n - 2) }
}
function entryIndex(n: integer) {
  let entry = findEntry(n)
  if isMissing(entry) { -1 } else { entry.index }
}
```

Here `entryIndex(5)` returns 1 and `entryIndex(4)` returns −1.
If you call compiled `findEntry` directly, JavaScript returns
an object on a hit and `undefined` on a miss. You can also use
`??` to supply a fallback tuple or `?!` to require a hit.
This works in default JavaScript mode for non-generic tuples
with named string or integer fields and at least one string.

When computing tree depth from a list of child depths, use
`Reduce(depths, Max, 0)` if an empty list should contribute zero.
This keeps the result integral for nonnegative integer depths. A plain
`Max(depths)` can give `NaN` for an empty list, so it can cause a
recursive function declared to return `integer` to decline.

```js
ce.assign("f", ce.box(["Function", ["Add", "x", "y"], "x", "y"]));
const r = compile(ce.box(["Apply", ["Apply", "f", 1], "u"]));
r.success;         // ➔ false
r.run({ u: 2 });   // ➔ 3, from the interpreter
```

The interpreter keeps first-class functions: function literals, closures,
currying, partial application and function values.

### Variables That a Function Assigns

A function literal that you compile to JavaScript can assign a variable of
the engine that it closes over, such as the state of an animation. The
variable must have a declared type of real, integer or boolean values, of
a list of such values, or `color`:

```js
ce.declare("s", "real");
ce.assign("s", 0.5);
const advance = compile(ce.box(["Function",
  ["Assign", "s", ["Add", "s", ["Divide", "t", 1000]]],
  ["Typed", "t", "'real'"]]));

advance.assigns;    // ➔ ["s"]
advance.run(16);    // ➔ NaN: the body ends in an assignment
ce.box("s").evaluate().re;  // ➔ 0.516
```

Each call of `run()` reads the value of each variable of `assigns` in the
engine, runs the code, and writes the new values back, as an evaluation of
the call does: after three calls of `advance.run(16)`, `s` is `0.548`. The
`code` reads no engine: it takes the value of each variable after the
arguments, and returns the value of the function followed by the new value
of each variable (`[NaN, 0.516]` for the call above). Such a result is not
`shippable`.

A list variable can change its length at each call. The `code` takes it as
an array and returns its new value as an array:

```js
ce.declare("L", "list<real>");
ce.assign("L", ce.box(["List", 1, 2]));
const grow = compile(ce.box(["Function",
  ["Assign", "L", ["Append", "L", "t"]],
  ["Typed", "t", "'real'"]]));

grow.run(3);
grow.run(4);
ce.box("L").evaluate().json;  // ➔ ["List", 1, 2, 3, 4]
```

A variable that holds a list of lists of integers or reals
(`list<list<integer>>`, or `list<list<number>>` outside the `complex` mode),
such as the grid of the Game of Life, is an array of arrays: the body reads
it as an input of that type and writes it with an `Assign` that is a
statement of the body, not in a branch or a loop:

```js
ce.declare("g", "list<list<integer>>");
ce.assign("g", ce.box(["List", ["List", 1, 0], ["List", 0, 0]]));
const flip = compile(ce.box(["Function",
  ["Assign", "g", ["Map", ["Function",
    ["Map", ["Function", ["Subtract", 1, ["At", ["At", "g", "i"], "j"]], "j"],
      ["Range", 1, 2]], "i"], ["Range", 1, 2]]],
  ["Typed", "t", "'real'"]]));

flip.run(16);                 // ➔ NaN
ce.box("g").evaluate().json;  // ➔ ["List", ["List", 0, 1], ["List", 1, 1]]
```

A variable of type `color` is read in sRGB, and `run()` writes back the
color of the body in its own space, with machine numbers. The body must
assign it a color on every path: a write of a value that can be the color
read at the start of the call declines, since the interpreter keeps that
color in its own space.

```js
ce.declare("tint", "color");
ce.assign("tint", ce.box(["Rgb", 0, 0, 0]));
const fade = compile(ce.box(["Function",
  ["Assign", "tint", ["Rgb255", ["Divide", "t", 16], 10, 20]],
  ["Typed", "t", "'real'"]]));

fade.run(40);                    // ➔ NaN
ce.box("tint").evaluate().json;
// ➔ ["Rgb", 0.00980392156862745, 0.0392156862745098, 0.0784313725490196]
```

A user function that the body calls can read and assign a variable of a
real, integer or boolean type, itself or through the functions that it
calls. The function receives the current value at each call, and the call
writes back the new value in the order of the program:

```js
ce.declare("x", "real");
ce.assign("x", 0.5);
ce.declare("move", "(real) scope -> real");
ce.assign("move", ce.box(["Function",
  ["Block", ["Assign", "x", ["Add", "x", "dt"]], "x"],
  ["Typed", "dt", "'real'"]]));
const tick = compile(ce.box(["Function", ["move", "dt"],
  ["Typed", "dt", "'real'"]]));

tick.assigns;               // ➔ ["x"]
tick.run(2);                // ➔ 2.5
tick.run(3);                // ➔ 5.5
ce.box("x").evaluate().re;  // ➔ 5.5
```

A user function that reads the variable can also be given by name to `Map`,
`Filter` or `Reduce`. Each application reads the value at that point:

```js
ce.declare("getX", "(real) scope -> real");
ce.assign("getX", ce.box(["Function", ["Add", "x", "d"],
  ["Typed", "d", "'real'"]]));
// With x = 0.5
const shift = compile(ce.box(["Function",
  ["Block", ["Assign", "x", ["Add", "x", 1]], ["Map", "getX", ["List", "t", 10]]],
  ["Typed", "t", "'real'"]]));

shift.run(2);               // ➔ [3.5, 11.5]
ce.box("x").evaluate().re;  // ➔ 1.5
```

These decline, and fall back to the interpreter: another
target, a variable whose type is only inferred from its value, a constant, a
list of a stated length, a string or a complex variable, a variable with
no value, a call of a user function that assigns the variable in a `Sum` or
in a callback of a `Map` (a call in a `Loop` compiles), or over a list (`move(["List", 1, 2])`), a recursive user
function that assigns it, a user function that assigns a list variable, a
user function that reads it and is given as a value rather than by name, a
callback in the body (of a `Map`, for example) that assigns it, and an
expression that is not a function literal, such as `Block(Assign(s, s + 1))`.

### Functions of the Host

Compiled JavaScript calls a function that the host declared with an
`evaluate` function. Each call in the code evaluates the call in the engine,
at each evaluation and in the order of the program:

```js
const log = [];
ce.declare("hostDraw", {
  signature: "(real) -> nothing",
  evaluate: (ops) => { log.push(ops[0].re); return ce.symbol("Nothing"); },
});
const tick = compile(ce.box(["Function",
  ["hostDraw", ["Divide", "t", 1000]], ["Typed", "t", "'real'"]]));

tick.hostCalls;  // ➔ ["hostDraw"]
tick.run(16);    // ➔ NaN: the value Nothing
log;             // ➔ [0.016]
```

The arguments must be real numbers, integers, booleans, strings, `Nothing`,
values of a named tuple type, or tuples and lists whose elements are of
several kinds (at most four arguments). The function receives the value that
the interpreter gives it: a value of a named tuple type `Figure` is
`["Figure", …]`. An argument that is a finite lazy collection, such as
`["Range", 1, 3]` or a `Map` over a list, reaches the function as the `List`
of its elements in the interpreter, and the compiled code passes the same
`List`; such a list compiles when its length is known when the code is
compiled. A color is the color that the interpreter passes, of the space it
is written in. A color that can be of two spaces (an `If` of an `Rgb` and an
`Hsv`), a color input, a list of colors, a collection inside a list
(`[1..3]`, which the interpreter passes as `["List", ["Range", 1, 3, 1]]`),
a list of a length known only at run time (`Range(1, n)`, a `Filter`)
and a list whose elements have an effect (a `Map` whose function draws a
random number or calls a function of the host) as an argument decline.
`ListFrom` of a list of real numbers, booleans or strings is a `List` in the
interpreter, of any length, so the compiled code passes it, also inside a
tuple or a record and when its length is known only at run time: with a
function `hostPlot` of signature `(any) -> nothing`,
`hostPlot(("kept", listFrom(filter([1, 2, 3], x => x > t))))` in Epsil
passes `["Tuple", "'kept'", ["List", 1, 2, 3]]` at `t = 0.5`. Use it to pass
a list that the program computes, such as the coordinates of a polyline:
`listFrom(flatten(map(p => [p[1], p[2]], points)))`. The
interpreter calls the constructor function of a declared type
(`function E(kind: string, bad: list<string>) -> E`) as a function of the
host too, so it lists the arguments of that function in the same way. A
value of the type given to a function of the host compiles when it holds
`[]`, a lazy list of a known length, or the result of a `Filter` whose
predicate has no effect: `hostDraw(E("c", filter(xs, s => s != "x")))`
passes the record with the `List` of the kept elements. When that `Filter`
keeps more than `ce.maxCollectionSize` elements (10,000 by default), the
interpreter keeps the `Filter` in the record, and the compiled code passes
the `List`. A list that `Reduce` builds compiles too, also of a length known
only at run time, when the reducer is a function literal whose step joins the
accumulator, at most once, with list literals: `hostDraw(reduce(points, (acc: list, p: any) => [...acc, p[1], p[2]], []))`
passes the `List` of the coordinates, as the interpreter does, whatever the
length of the list. A step that adds more than `ce.maxCollectionSize`
elements (10,000 by default) declines. The
result type must be `real`, `integer`, `boolean` or `nothing`: with the
signature `(real) -> any`, the call declines. A value `nothing` can only be
the value of the compiled function, also through a function of the program
that returns it, such as
`function draw(...args) { figureDraw(listFrom(args)) }`, or through an `if`
that is the last statement of the function and whose arm ends in the call,
such as `t => { if k < 3 { k = k + 1; hostDraw(t) } }`.

A `List` or `Tuple` literal passes the engine's value, the one the
interpreter would pass:

```js
const log = [];
ce.declare("hostPlot", {
  signature: "(any) -> nothing",
  evaluate: (ops) => { log.push(ops[0].json); return ce.symbol("Nothing"); },
});
const plot = compile(ce.box(["Function",
  ["hostPlot", ["List", ["Cos", "t"], ["Sin", "t"]]], ["Typed", "t", "'real'"]]));

plot.run(0);  // ➔ NaN: the value Nothing
log;          // ➔ [["List", 1, 0]]
```

The code calls the engine, so the result is not `shippable` and cannot be
loaded without the engine.

A function that [assigns a variable](#variables-that-a-function-assigns) can
call the host when the variable is a number, a boolean or a
[mutable array](#mutable-arrays). The code writes the value of each assigned
variable to the engine before the call and reads it again after the call, so
the host function sees the new value and can assign another one:

```js
const seen = [];
ce.declare("hostDraw", {
  signature: "(real) -> nothing",
  evaluate: (ops) => {
    seen.push(ce.box("s").evaluate().re);
    return ce.symbol("Nothing");
  },
});
executeEpsil(ce, `let s = 0
let f = (t: real) => { s = s + t; hostDraw(s) }`);
const result = compile(ce.box("f").evaluate());

result.assigns;  // ➔ ["s"]
result.run(1);
result.run(2);
seen;            // ➔ [1, 3]
```

In such a function a list variable declines, and so does a call of the host
in the body of a `Sum` or in a callback of `Map` or `Filter`, and a recursive
function that calls the host.

### A Function Given to a Function of the Host

A function literal given to a function of the host can read a parameter or a
local of the compiled code when the host function declares that it does not
keep the function: `keeps: false` says that the host function applies a
function it receives only before it returns. The flag has the form of
`invokes`: a boolean, or one boolean for each operand (`keeps: { 1: false }`).

```js
const seen = [];
ce.declare("hostSample", {
  signature: "(any) -> real",
  keeps: false,
  evaluate: ([f]) => {
    seen.push(f);
    return ce.function("Apply", [f, ce.number(1)]).evaluate();
  },
});
const tick = compile(executeEpsil(ce,
  "(t: real) => { let turn = t / 10; hostSample((x: real) => x + turn) }"
).value);

tick.run(10);         // ➔ 2
tick.run(20);         // ➔ 3
seen[0] === seen[1];  // ➔ true
```

The host function receives one function value for the compiled program, the
same object at each run. It reads `turn` as the interpreter does: by
reference, so it sees the value of the current run, and a function that
assigns the local (`(x) => { turn = turn + x; turn }`) changes it for the
code after the call. A run allocates no value of the engine for this.

The captured name must be a real number, an integer, a boolean or a color,
and the function literal must read or assign it in its own text, not through
another function that it calls. Without `keeps: false` the compilation
declines, as before: a host function that can keep the function (a timer, an
event handler) needs the locals of each run, which compiled code does not
keep. A captured tuple of real numbers (a point), and a captured list of real
numbers or of tuples of real numbers (a list of points), compile; a captured
string, list of lists, or tuple of other values declines.

`keeps: false` is a promise of the host: when the host function applies the
function after it returned, or keeps a function that the function made while
it was applied, that later application reads the values of the latest run.

#### Compiling the Function That the Host Received: the `references` Option

A host function often compiles the function it received and keeps the code
(a pixel loop, a plot). The local that the function reads changes at each
call, so its value must not be put in the code. With `references: true`, such
a local is a _reference_: the code reads it as an input, the result lists it
in `references`, and `readReferences(functionValue)` reads its current value
from the function value of the call.

```js
const rows = new WeakMap();
const out = [];
ce.declare("hostFill", {
  signature: "(any) -> real",
  keeps: false,
  evaluate: ([f]) => {
    const key = functionLiteralKey(f);
    let code = rows.get(key);
    if (code === undefined) {
      code = compile(f, { references: true });
      rows.set(key, code);
    }
    const value = code.run(3, 4, code.readReferences(f));
    out.push(value);
    return ce.number(value);
  },
});
const tick = compile(executeEpsil(ce,
  "(t: real) => { let turn = t / 10; hostFill((x: real, y: real) => x * y + turn) }"
).value);

for (const t of [10, 20, 30]) tick.run(t);
out;  // ➔ [13, 14, 15], from one compilation of the pixel function
```

The result of that compilation:

```js
code.references;
// ➔ [{ name: "turn", kind: "local", type: "real", lowered: "number" }]
code.code;  // ➔ (a0, a1, _ = {}) => { return ((a0 * a1) + _.turn); }
```

- `functionLiteralKey(f)` returns an object that is the same for every
  function value made from one function literal, and different for two
  literals with the same text. Use it as the key of a `WeakMap`. For a symbol
  that holds a function, it returns the key of that function.
- `readReferences(f)` reads each reference from the function value `f` and
  checks it against the type that the code was compiled for. It throws a
  `StaleReferenceError` (a `TypeError` whose field `reference` is the name)
  when the value is not a finite number of that type, or when `f` is not a
  value of the function literal that was compiled. Compile again, or apply
  the function on the interpreter.
- `run()` takes the references in its inputs object, after the arguments of
  a function literal (`run(x, y, refs)`) or merged with the other inputs
  (`run({ ...refs, y })`). It throws a `StaleReferenceError` when a
  reference is missing.
- A reference is not in `freeSymbols` nor in `symbolDeps`: a new value needs
  no new compilation.
- The same option serves a function value that the interpreter made (the
  callback ran interpreted) and a loop that calls the function through a name
  that the host declared.

A local that holds a tuple of two or more real numbers (a point) is a
reference too, of the type `tuple<real, real>` (of integers when its declared
type holds only integers). `readReferences(f)` gives it as an array of
numbers; on `glsl` it is a `vec2`, `vec3` or `vec4` uniform. With the host
function above:

```js
const tick = compile(executeEpsil(ce,
  "(t: real) => { let p = (t, t / 10); hostFill((x: real, y: real) => x * p[1] + y * p[2]) }"
).value);

for (const t of [10, 20, 30]) tick.run(t);
out;               // ➔ [34, 68, 102], from one compilation
code.references;
// ➔ [{ name: "p", kind: "local", type: "tuple<real, real>", lowered: "point" }]
code.readReferences(f);  // ➔ { p: [30, 3] } after the tick t = 30
```

A tuple with named elements, or with an element that is not a real number,
is not a reference.

On the `javascript` target, a local that holds a list of real numbers, or a
list of tuples of real numbers of one length, is a reference too. Its type
has no stated length, and `readReferences(f)` gives it as an array of numbers
or of arrays of numbers. The code reads the list, and its length, at each
run, so a list of moving points needs one compilation. With the host function
above:

```js
const tick = compile(executeEpsil(ce,
  "(t: real) => { let sites = [(t, 1), (2, t / 10)]; hostFill((x: real, y: real) => x * sites[1][1] + y * sites[2][2]) }"
).value);

for (const t of [10, 20, 30]) tick.run(t);
out;               // ➔ [34, 68, 102], from one compilation
code.references;
// ➔ [{ name: "sites", kind: "local", type: "list<tuple<real, real>>", lowered: "array" }]
code.readReferences(f);  // ➔ { sites: [[30, 1], [2, 3]] } after the tick t = 30
```

A list of lists, an empty list and a list of other values are not
references. On `glsl` a list local declines: a shader has no uniform of a
length known at run time.

With the option, every local that the function value reads from the code that
made it is a reference, or the compilation declines: a local that is not a
real number, an integer, a boolean, a color, such a tuple or such a list; a local read through another
function that the function calls; a function held in a local. After a
decline, check `success` and compile without the option: that compilation
puts the value in the code and lists the name in `symbolDeps`, as before, when
the host compiles during an interpreted call.

Without the option, a compilation that reads a local of compiled code
declines: no scope of the engine holds that local, so the host could not see
that its value changed. A host that compiles the functions it receives from
compiled code therefore passes `references: true`.

A result with references has `run` and `readReferences` only: it has no
`broadcast`, `broadcastAsync` or `runAsync`, and it is not `shippable`.

The option also covers the variables of the engine. A variable whose value
a compilation would put in the code is a reference of the kind `variable`
when its value is a real number, an integer, a boolean or a color, or, on
`javascript`, a list of real numbers or of tuples of real numbers: `run()`
reads its current value at each call, so assigning the variable needs no new
compilation.

```js
executeEpsil(ce, `let speed: real = 2
let kernel = (x: real) => x * speed`);
const code = compile(ce.box(["kernel", "x"]), {
  references: true,
  inputs: { x: "real" },
});

code.references;
// ➔ [{ name: "speed", kind: "variable", type: "real", lowered: "number" }]
code.run({ x: 3 });       // ➔ 6
ce.box("speed").value = 5;
code.run({ x: 3 });       // ➔ 15
code.readReferences();    // ➔ { speed: 5 }
```

A value in the inputs object of `run()` wins over the variable. A constant,
a name given in `inputs`, a variable that the code assigns, a variable of
another type (another list, a string, a function) and a variable that holds a
formula (`gain = 2 * x`) are not references: their names stay in
`symbolDeps`. `run()` throws a `StaleReferenceError` when the
variable was declared again or holds a value of another type.

On the `glsl` target the option gives the same list. Each reference is an
input of the shader: the code reads it by its name, and the host declares a
uniform of the type `lowered` and sets it before each draw from
`readReferences(f)`. A real number or an integer is a `float`, a boolean a
`bool`, and a color a `vec4` whose value is the array of its sRGB channels
and its alpha. The shader text is the same at each call, so the host builds
it once. A function literal does not compile as the root on `glsl`: compile a
call of the function, `kernel(x, y)`, with `kernel` declared as the function
value.

```js
// In the host function, with `f` the function value it received:
ce.declare("kernel", { value: f });
const shader = compile(ce.box(["kernel", "x", "y"]), {
  to: "glsl",
  references: true,
  inputs: { x: "real", y: "real" },
});
shader.references;
// ➔ [{ name: "turn", kind: "local", type: "real", lowered: "float" }]
shader.code;       // ➔ float v8 = _fn_ir_u0_kernel(x, y, turn); return v8;
shader.preamble;
// ➔ float _fn_ir_u0_kernel(float v0, float v1, float v3) {
//     return ((v0 * v1) + v3);
//   }
shader.readReferences(f);  // ➔ { turn: 1 } when the tick ran with t = 10
```

### Local Mutable Objects

In the default JavaScript mode a compiled function can create a mutable
object and pass it to helpers. Aliases share the same fields. For example,
compiling the Epsil call `example(3)` gives 12. The loop adds 6 to the
original size of 3, and the final expression adds the saved size of 3.

```epsil
type Counter = object{size: integer}
function counter(n: integer) -> Counter { Counter(size: n) }
function example(n: integer) {
  let h = counter(n)
  let alias = h
  let before = h.size
  for k in 1..3 { alias.size = alias.size + k }
  before + h.size
}
```

Each call creates a fresh counter. Use a named, non-generic object with
stored fields of type `integer`, `real`, `number`, `array<integer>` or
`array<number>`. You can also initialize a `list<integer>` or
`list<string>` field with `[]`. An integer field needs a proven integer. A controller
or filter can use a `real` field for its running total, even if the
initial value is an integer. Initializing or updating a `real` field
with a non-finite value throws a `TypeError`. A `number` field accepts
infinities and `NaN`. Reading a complex or symbolic value in either
field throws a `TypeError`.

A constructor can store another object in a field. For example, Monkey
creates a compiler with its own symbol table and an empty list of errors.

```epsil
let c = Compiler(consts: [], scopes: [newScope()], syms: newSymTab([]), errors: [])
```

The child must be present and have the declared type. If two fields
receive the same child, changes to that child are visible through both.
Replacing one field leaves the other pointing to the original child.

You can update a cell in place. An assignment statement can also
replace an `array<number>` field with a fresh array built from a list.
For example, a ring buffer can copy its cells in logical order and
append zeros to double its capacity. Any reference saved before the
assignment still points to the old array.

When a comprehension reads the cells, use one unguarded range and
consume the local list in the very next statement, either directly
in `arrayFrom` or as the first list in a concatenation passed to
`arrayFrom`. An index helper can read the current front and length.
Writing to the buffer during indexing or using the local again later
prevents compilation of this copy.

You can also compile a call that already contains an engine object
as a direct argument. The compiled call keeps the same object across
runs. If two arguments refer to it, a write through either is visible
through both. A later run sees changes made by the interpreter, including
a replacement array. The call can leave fields of other types untouched.

If a field holds another named, non-generic object, a compiled helper
can follow the reference. In Monkey, `c.syms.numDefs` reads the number
of definitions in the active symbol table. After the interpreter enters
a new scope, the same compiled call reads the new table.

You can also replace a child with a present object of its declared type.
For example, after `let saved = r.holder.current` and
`r.holder.current = c`, updates through `saved` still reach the original
counter. Returning a child object to the host falls back to the interpreter.

A field such as `scopes: list<Scope>` can hold a variable number of
objects. In the Monkey interpreter example, `c.scopes[-1]` selects the
current scope. An indexed read keeps the object's identity, so changing
a field through a local alias updates that scope. A later run sees a
replacement list. Use `isMissing(c.scopes[-1])` to test for an empty stack.
The list can contain named, non-generic objects. Returning the list or
the selected object to the host still falls back to the interpreter.

Use `c.scopes = [...c.scopes, newScope()]` to append a fresh scope.
The constructor can initialize its `list<integer>` instruction field
with `[]`. You can also append an existing object of the declared type.
The old list keeps its length, and changing a shared object through
either list updates the same object. The compiler needs proof that
the appended object is present.

You can replace a variable-length `list<integer>` field or append a list
to it in a statement. Monkey's `emit` uses
`s.ins = [...s.ins, ...make(op, operands)]` to add an instruction.
If you saved the previous list, it still contains the original bytes.
You can also clear the field with `s.ins = []`.

A compiled helper can take a list of objects. In Monkey,
`newSymTab([c.syms])` starts a new symbol table with the current table
as its parent. The helper declares `outer: list<SymTab>`. It can read
the length, index the list or store it in an object field. The parent
stays live, so later changes are visible through the new table.

Pass an empty list, a single object in brackets, a matching list field
or another helper's list parameter. A literal with several objects
falls back to the interpreter. The symbol table constructor also uses
`store: {}` and `free: []` to start with no definitions or captures.

For a field `b.xs` of type `list<integer>`, use `b.xs[-1] ?? 0` to read
the last element with a default for an empty list. You can select several
positions with `b.xs[[3, 0, -2, 4]]`. Missing positions keep their places.
Use `take(b.xs, -2)` for the last two elements or `drop(b.xs, -2)` for
the rest. To sum all but the first element, `b.xs[2..] |> sum` reads the
selected positions in one loop without building a temporary list.

You can initialize a list field with the named tuples returned by a
helper. For example, Monkey builds its parser with
`Parser(toks: tokenize(src), pos: 1, errors: [])`. It reads the current
token with `p.toks[p.pos]` and the final token with `p.toks[-1]`.
An index of zero or a position outside the list gives a missing value.
Use `isMissing` or supply a default with `??` before reading a field
of a token that might be absent.

Monkey's symbol resolver records a captured variable with
`t.free = [...t.free, original]`. This appends one named tuple to a
list field. References to the old list keep their previous contents.
Both lists must have the same unsized list type, and the new tuple
must be present. Use a non-generic tuple with named fields of type
`string` or `integer`, including at least one string field.

To use the captured symbols after leaving a scope, save the list in a
local. Monkey’s compiler does this when it finishes compiling a function.

```epsil
let free = c.syms.free
let numLocals = c.syms.numDefs
let ins = leaveScope(c)
for f in free { loadSymbol(c, f) }
```

The loop reads the original symbols in capture order and writes the
instructions into the parent scope. You can also loop directly over
the field. Replacing it during a loop leaves that loop’s input unchanged.

Inside `leaveScope`, the compiler saves the instruction bytes with
`let ins = c.scopes[-1].ins`. It removes the last scope with
`c.scopes = take(c.scopes, length(c.scopes) - 1)` and restores the parent
with `c.syms = c.syms.outer[1]?!`. The assertion fails before the
assignment if there is no parent.

You can append one value to a list field whose element type is a
non-generic declared sum. Monkey's `addConst` uses
`c.consts = [...c.consts, o]` and returns `length(c.consts) - 1`.
The stored constants keep their constructors, including `intV(7)`,
`strV("abc")` and `compiledV([0, 2], 1, 1)`.

This works when the compiled call needs no external inputs or host
functions. The compiler checks the constructors of that sum used by
the program. They can have no fields, scalar integer, real, boolean
or string fields, or flat lists of integers. Nested sum payloads
fall back to the interpreter.

You can return several list fields together in a named tuple. For
example, after compiling a parsed Monkey tree, the helper returns
`bytecode(c.scopes[1].ins, c.consts, c.errors)`. The JavaScript result
has three arrays named `ins`, `consts` and `errors`. Each argument takes a
snapshot when it runs, so later appends leave the result unchanged.

Use matching variable-length list types for integers, strings or a
declared sum. For a sum such as Monkey's constants, construct the objects
inside the compiled call. An object supplied by the caller could contain
constructors that the compiler has never seen.

For a direct argument you can also read and replace a real vector or
matrix of a declared size. For example, the XOR network in the Epsil
machine-learning example declares its hidden weights as
`W1: matrix<real^(2x2)>` and its biases as `b1: list<real^2>`. Each read
takes a snapshot. Replacing a field leaves earlier snapshots unchanged.
The compiler needs proof of the replacement's shape. An unsized
`list<real>` field still falls back to interpretation. A nonnumeric read
or a non-finite replacement throws a `TypeError` before the field changes.

A user procedure that returns `Nothing` can be the entire call when
one argument is an engine object. For example, if `h` is a live binary
heap, compiling `heapPush(h, 2)` leaves the heap untouched until you run
the code. Each run inserts another 2 and returns JavaScript `NaN` for
`Nothing`. Inspect the heap to see the change. Using the procedure's
return value as a list element still declines.

For a direct object argument, a string or character key can read a
`dictionary<integer>` field. A named function can take a boxed character
at an unannotated parameter used only in string interpolation or as
a key in such a field. Forwarding the character to a host function
still declines. For example, a trie can use
`t.edges["{node}:{c}"] ?? 0` to get a child or zero when the key is
absent. The compiled call sees the current dictionary on every run.
The values must be numeric integers. A symbolic entry throws a
`TypeError`. JavaScript reads the integers as doubles, so use string
keys directly for identifiers that exceed the safe integer range.

A compiled procedure can also update a `dictionary<integer>` field
on a direct object argument. For example, `t.slots = replaceAt(t.slots, k, v)`
stores the integer `v` under the string key `k`, and
`t.slots = deleteAt(t.slots, k)` removes it. A missing key leaves
the dictionary unchanged on deletion. Replacing an empty key throws
before the field changes. Other references to the object see the
update. A reference to the earlier dictionary keeps its entries.

A dictionary field can also hold a named tuple. For example, Monkey
declares `sym` as `tuple<name: string, scope: string, index: integer>`
and its symbol table's `store` as `dictionary<sym>`. To read an index
and supply a default for an unknown name, use

```epsil
let s = t.store[name]
if isMissing(s) { -1 } else { s.index }
```

The same replacement and deletion operations work for these entries.
Declare the tuple type even when the table starts empty. Each field
must have a name and be a string or an integer, with at least one
string field. A `dictionary<any>` gives the compiler too little
information to read the tuple.

Creating an object with a dictionary field inside compiled code,
returning the dictionary and assigning a dictionary directly still
decline.

A procedure can append one string to a direct argument's
`list<string>` field. For example, `t.errors = [...t.errors, msg]`
reads the old list before evaluating `msg`. Other references to the
list keep their earlier contents. You can read the current length of
the field. Returning the field directly still declines.

Inside a `match` arm, you can use a string captured by a constructor
pattern in either update. For example, if `infixExpr(op, a, b)` binds
`op` to a string, `t.errors = [...t.errors, "unknown operator {op}"]`
appends a message and `t.slots = replaceAt(t.slots, op, 42)` uses the
operator as a key. You can also count its characters with `length(op)`.

A cursor passed directly to a compiled call can keep its text in a
`list<character>` field. For example, `length(c.cs)` counts the stored
characters and `c.cs[c.pos]` reads one. A negative position counts from
the end. A missing character gives JavaScript `undefined`. You can also
join a range with `stringJoin(c.cs[c.pos..(c.pos + n - 1)])`. The join
throws if a position is missing. Each run reads the current list.

The field must contain a concrete list of characters. Passing a character
read this way to a host function, returning the whole list or replacing
it in compiled code still declines.

An object supplied through a free name or a parameter of the compiled
entry function still declines. So do ordinary JavaScript objects, objects
inside containers and objects returned to the host.

### Mutable Arrays

A [mutable array](/compute-engine/guides/types/#mutable-arrays) whose cells
are stored in a typed array compiles to JavaScript: the cell type is a
bounded integer type such as `integer<0..255>`, `real`, a tuple of four
bytes, or `color`. The compiled code reads and writes the cells of the engine's array,
with no copy when `run()` starts or returns. The interpreter, the compiled
code and the host program share one typed array.

In the default mode JavaScript also compiles local tables made with
`arrayFrom(xs, "integer")` from a list of integers or a repeated integer.
Counts may exceed 32 bits. Arithmetic uses JavaScript numbers. These
tables keep the engine's expression cells and throw on an invalid store.

For a distance table, use
`let dist = arrayFrom(repeat(oo, n), "number")`. This keeps positive
infinity for unreachable vertices. You can also start with a list of
real numbers. Stores and copies use JavaScript number precision.
Reading a symbolic or complex cell throws a `TypeError`. This support
is limited to local tables. Parameters and captured names of type
`array<number>` still decline.

You can build a table with a fresh number array for each row. Rows of
bounded machine integers, such as `"integer<0..100>"`, work too.
A name for a row refers to the same cells. For example, `table(2)`
returns `[[1, 9], [2, 2]]`.

```epsil
function table(n: integer) {
  let m = [arrayFrom(repeat(i, 2), "number") for i in 1..n]
  let row = m[1]
  row[2] = 9
  map(r => listFrom(r), m)
}
```

Use a single range and keep the rows local. To return their contents,
convert each row to a list after the last update. A local function with
no arguments can also update array cells when its only use is the
condition of the following while loop. The compiler checks that the
loop and the function keep the captured bindings unchanged.

For a local table of flags, use
`let isComposite = arrayFrom(repeat(false, n), "boolean")`. The count
runs first. You can read and update individual cells, then filter indices
with `[k for k in 2..n if not isComposite[k]]`. JavaScript compiles this
filter when it can prove the flags stay unchanged through the end of
the call, including in callers. A later write or host call can prevent
compilation. Boolean array parameters and captures still decline.

A compiled function can also capture a named `array<integer>` from the
engine. It reads the current binding on each call. If a cell holds a
symbolic expression, reading that cell throws a `TypeError`. For an
array passed as a parameter, use machine cells.

A compiled copy between integer cells also goes through a JavaScript
number. Copying `9007199254740993` writes `9007199254740992` to the
destination, even though the source cell stays exact. Use the interpreter
if a table must preserve integers outside the safe range.

```js
const pixels = ce.array(new Uint8Array(4));
ce.assign("screen", pixels);

const read = compile(ce.box(["Function",
  ["At", "screen", "k"], ["Typed", "k", "'integer'"]]));

read.arrays;       // ➔ ["screen"]
pixels.cells[1] = 200;
pixels.noteStore();
read.run(2);       // ➔ 200
read.run(-1);      // ➔ 0, the last cell
read.run(9);       // ➔ NaN: out of range
```

`arrays` lists the names that hold an array. The code reads the array of
each name at each call of `run()`, so assigning another array to the name
needs no new compilation:

```js
ce.assign("screen", ce.array(new Uint8Array([5, 6, 7, 8])));
read.run(2);       // ➔ 6
```

An array can also be a parameter. The caller passes the engine's array:

```js
const sum = compile(ce.box(["Function",
  ["Add", ["At", "a", 1], ["At", "a", 2]],
  ["Typed", "a", "'array<integer<0..255>>'"]]));

sum.run(pixels);   // ➔ 200
sum.run([1, 2]);   // throws a TypeError: not an array of the engine
```

An array that the host marked stale (`markStale(fetch)`) gets its fetch
called before the code reads or stores its cells. The code checks when
`run()` starts, after each call of a function of the host and after each
construction of an array, never in a loop. It fetches each stale array that
it can reach: a parameter, a name it reads, an array that a value of a name
holds, and an array that it made or read again from a name during the call.
A stale array that the code cannot reach stays stale, so its cells are not
read back. Code that reads, stores and swaps no cell (it only passes an
array to a function of the host, or returns it) checks no array: the array
stays stale until the next access of its cells. When no array of the engine
is stale, each check is one test.

```js
const device = new Uint8Array([1, 2, 3, 4]);
pixels.markStale((a) => a.cells.set(device));
sum.run(pixels);   // ➔ 3: the fetch ran once, at the start of run()
```

An array of a named tuple type keeps the field order and byte ranges from
its construction. If the type is redefined with a different layout, a
compiled function expecting the original layout refuses the new array.
Swapping two arrays also requires compatible cell layouts.

A store compiles too: `["Assign", ["At", "screen", "k"], "v"]`, `a[i] = v`
in Epsil. A function that only stores gives `NaN` (the value `Nothing`):

```js
const fill = compile(ce.box(["Function",
  ["Block", ["Assign", ["At", "screen", "k"], "v"]],
  ["Typed", "k", "'integer'"], ["Typed", "v", "'integer'"]]));

fill.run(1, 9);    // ➔ NaN
ce.box("screen").evaluate().cells;  // ➔ Uint8Array [9, 6, 7, 8]
```

A compiled store in an `array<color>` writes the four bytes that the
interpreter writes, and a compiled read gives the interpreter's color. A
field of a cell (`a[i].r`) is one byte read; a copy of a cell (`a[j] = a[i]`)
copies the four bytes; a test against a constant color (`a[i] == live`)
compares the bytes. A store of a color that can be of two spaces at run time
(an `If` of an `Rgb` and an `Hsl`) declines: convert each arm with `asRgb`.

For machine cells, compiled code and the interpreter differ in two cases, which the
interpreter reports as errors:

- A compiled store at an index that is 0, not an integer or out of range
  writes nothing. The interpreter gives the error `out-of-range`.
- A compiled store of a value outside the cell type writes what JavaScript
  writes in the typed array (a `Uint8Array` cell keeps the low 8 bits of
  300). The interpreter gives the error `incompatible-type`.

These decline, and run in the interpreter: other arrays whose cells are
expressions (`array<number>`, `array<rational>`), an array as the result of
the function, a read or a store in a callback
(`["Map", ["Range", 1, "n"], ["Function", ["At", "a", "k"], "k"]]`: write a
loop, or take `["ListFrom", "a"]`), and the interval target. A GLSL program
[reads an array input](#mutable-arrays-in-a-shader) and declines a store. The
code is not `shippable`.

### Tuple Expressions

A tuple expression like `(\cos(t), \sin(t))` compiles to a function that returns
a JavaScript array:

```live
// import { compile } from '@cortex-js/compute-engine';
const f = compile("(\\cos(t), \\sin(t))");

const [x, y] = f.run({ t: Math.PI / 5 });
console.log(x, y);
```

This is particularly useful for parametric curves. Both `Tuple` and `List`
expressions compile to arrays.

A function declared to return `number` must return a scalar. If its
body produces a point, compilation declines even if both coordinates
are numbers. For a named tuple constructor, the compiler can use the
shape it determined for each argument to check the field declaration
when the static type leaves that shape open.

JavaScript accepts a named tuple of two to four real or integer fields
as an object keyed by its field names. You can pass a compiled result of
the same type directly as the input value.

```javascript
executeEpsil(ce, 'type Point = tuple<x: real, y: real>');
ce.declare('p', 'Point');

const readX = compile(ce.box(['Field', 'p', "'x'"]));
readX.run({ p: { x: 3, y: 4 } }); // ➔ 3
readX.freeSymbolTypes.p.lowered;   // ➔ "record"
```

Use `run()` for each value when the input is a named tuple.

On JavaScript, an input can be a tuple whose parts are strings and numbers,
such as `tuple<string, integer>`. The host passes an array, and the compiled
code reads each part at a constant index: `At(T, 1)`, `At(T, -1)`, or
`First(T)`, `Second(T)`, `Third(T)` and `Last(T)`:

```javascript
ce.declare('T', 'tuple<string, integer>');
const f = compile(
  ce.box([
    'If',
    ['Equal', ['At', 'T', 1], "'A'"],
    ['Multiply', 2, ['At', 'T', 2]],
    ['Add', ['At', 'T', 2], 1],
  ])
);
f.run({ T: ['A', 3] }); // ➔ 6
f.run({ T: ['B', 3] }); // ➔ 4
```

`Length(T)` compiles to the number of parts that the type states. Any other
read of such a tuple (`T` as a whole, `T[n]` at an index known only at run time,
an argument of a function) declines, and so does the input on GLSL, in the
interval mode and in the `bigint` mode.

In compiled JavaScript each empty list takes its element type from the
place where you use it. For example, in Epsil
`let p: tuple<list<string>, list<real>> = ([], [])` gives you a string
list in `p[1]` and a real list in `p[2]`. You can append a string to the
first and sum the second. For flat lists, the expected type also reaches
a block's final expression, the arms of a conditional and the list operands
of a join. A fold starting from `[]` can use the accumulator parameter's
declared list type for empty lists in the step.

A JavaScript callback can return a captured list of named tuples with empty
list fields. The declared field type supplies the element type of the empty
list, even when the tuple is nested. In this example, `options` stays an empty
array in the result.

```javascript
executeEpsil(ce, `type Leaf = tuple<geom: list, options: list<real>>
type Group = tuple<parts: list>
let leaf = Leaf([1], [])
let figure = Group([leaf])
let frame = (t: real) => figure`);

const frame = compile(ce.box('frame').evaluate(), { to: 'javascript' });
frame.run(0); // ➔ { parts: [{ geom: [1], options: [] }] }
```

### Tagged Results from Host Operators

A host operator's `compile` handler can return a dictionary expression with a
literal string `__tag`. JavaScript returns an object with the declared keys
and values. A result list or comprehension can return an array of these
objects, including fields whose list lengths vary at run time.

```javascript
ce.declare('HostSeries', {
  signature: '(list<real>) -> expression',
  compile: ([values]) =>
    ce.function('Dictionary', [
      ce.function('Tuple', [ce.string('__tag'), ce.string('series')]),
      ce.function('Tuple', [ce.string('values'), values]),
    ]),
});
ce.declare('n', 'integer');
const series = compile(
  ce.expr(['HostSeries', ['Take', ['List', 1, 2, 3], 'n']]),
  { fallback: false }
);
series.run({ n: 2 }); // ➔ { __tag: 'series', values: [1, 2] }
```

The host owns the tag, field names, and operand conversion. The dictionary
is an ordinary record, so the program can also read it:
`Length(At(HostSeries(Take([1, 2, 3], n)), "values"))` gives `2` at `n = 2`.
Field ranks are known at compile time; a field of rank 2 whose inner length
is known only at run time declines. A tagged dictionary with the keys `re`
and `im` declines, as the result would read it as a complex number.

### Lists of Records

On JavaScript a list of records of one type compiles, and `run()` returns
an array of objects:

```javascript
executeEpsil(ce, `type P = tuple<k: integer, x: real>
function points(t: real) { [P(k, t * k) for k in 1..3] }
function total(t: real) { let ps = points(t); ps[1].x + ps[3].x + length(ps) }
function sumX(ps: list<P>) { sum([p.x for p in ps]) }`);
ce.declare('t', 'real');
compile(ce.box(['points', 't'])).run({ t: 2 });
// ➔ [{ k: 1, x: 2 }, { k: 2, x: 4 }, { k: 3, x: 6 }]
compile(ce.box(['total', 't'])).run({ t: 2 }); // ➔ 11
compile(ce.box(['sumX', ['points', 't']])).run({ t: 2 }); // ➔ 12
```

A counted loop in default JavaScript mode can also build a list from
`let rows = []` with a write such as
`rows = [...rows, {k, score: k*k}]`. Each row must have the same numeric
fields in the same order and keep each field's integer or real type.
A loop can also append pairs such as `(k, [i/2 for i in 1..k])`. The
first element is an integer and the second is a list of real numbers
whose length can vary. Use a tuple for each pair.

A comprehension, a filter and a literal list of records make one. The
program reads it with an index, `length`, a loop or a `map` over it, passes
it to a function and returns it, and a record can hold it in a field.
Here `sumX` takes the entire list. The compiler can see that `points`
builds each element with the declared constructor `P`. Another type
with the same field names does not establish that identity. A host
input declared only as `list<P>` still declines.
`isMissing(ps[i])`, `ps[i] ?? p0` and `ps[i]?!` decline when `i` can be out
of range, and so does a list of lists of records.

### Dictionary Expressions

On JavaScript a dictionary literal compiles, and `run()` returns an object
of its keys:

```js
const f = compile(ce.box([
  "Dictionary",
  ["Tuple", "'x'", ["Cos", "t"]],
  ["Tuple", "'y'", ["Sin", "t"]],
]));
console.log(f.success);
// ➔ true
console.log(f.run({ t: 0 }));
// ➔ { x: 1, y: 0 }
```

A read of a key, `d.x` or `d["x"]` in Epsil (`["At", d, "'x'"]`), compiles.
For a dictionary with known keys, `length(d)` counts the keys and `keys(d)`
returns their list in dictionary order. For example, `keys({z: t, a: true})`
returns `["z", "a"]`. JavaScript enumerates array index keys first in
ascending order, then other keys in insertion order.

A loop `for k in keys(d)` can read `d[k]` because the compiler knows the key
on each pass. With `break` or `continue`, the key is known only at run time.

JavaScript can use a computed string key when a nonempty dictionary
literal holds only strings or only integers and reals. For example,
with `let d = {I: 1, V: 5}`, the expression `d[k] ?? -1` gives 5 for
`"V"` and -1 for an unknown key. Only the dictionary's own keys count.
A missing literal string key uses the same absence marker as a computed
key in these dictionaries.

In default JavaScript, you can also read `d[r][c]` with two computed
string keys when each row is a nonempty dictionary of numbers. The
rows can have different keys. Use `d[r][c] ?? -1` to get -1 when
either key is absent and keep a stored zero.

A dictionary can also hold tagged constructors of one non-generic
sum type. A constructor case guarded by `not isMissing(s[n])` can
pass `s[n]` to a function that requires a present value. The guard
applies only to the same dictionary and the same bound key.

A numeric index such as `d[1]` and arithmetic
on a dictionary still decline. A function
declared by the host with `evaluate` receives the dictionary of the engine,
with each value that is a `List` or a `Tuple` literal
(`{"p": (t, 1)}`); a value that can be a lazy collection, such as a
`Range`, does not compile there. A parameter of no stated type, of type
`any`, of a `dictionary` type or of a union type that admits a dictionary
(`radius: real | dictionary`) holds a dictionary literal, also as the
default of an optional parameter, such as `opts: dictionary = {->}` in
Epsil.

`DictionaryFrom` of a list of pairs whose keys are strings known when the
code is compiled also gives an object. A later pair with the same key
replaces the value, as in the interpreter:

```js
ce.declare("t", "real");
const g = compile(ce.box([
  "DictionaryFrom",
  ["List", ["Tuple", "'a'", "t"], ["Tuple", "'b'", "'x'"], ["Tuple", "'a'", 3]],
]));
console.log(g.success);
// ➔ true
console.log(g.run({ t: 2 }));
// ➔ { a: 3, b: "x" }
```

The list can be a local that starts as `[]` and grows by
`pairs = [...pairs, (k, v)]` in Epsil, in straight-line code or in a
`for k in keys(d)` loop over a dictionary literal. Such a local written in
another loop, or in an `if` whose test is known only when the code runs,
does not compile.

In default JavaScript, a dictionary comprehension can also iterate
over a known set of keys. For example, the Epsil Huffman decoder uses
`{codes[s]: numberFrom(s) for s in keys(codes)}` to look up symbols by
their codes. Both the original keys and the new keys must be known
at compile time. A string of ASCII digits known then gives an integer
when its value is in the safe integer range. A filter, an effect such
as a random draw, or a codebook whose keys come from a run-time input
still prevents compilation.

A dictionary does not compile to `glsl` or to `interval-js`. In the `bigint`
mode a value of the dictionary that is an integer is a `bigint`.

### Control Structures

Control structures such as conditionals, loops, and blocks can be compiled to
JavaScript.

#### `If` and `Which` (Conditionals)

`If` expressions compile to ternary operators and `Which` expressions (used by
`\begin{cases}`) compile to chained ternaries:

```live
// import { compile } from '@cortex-js/compute-engine';

// If expression
const f = compile("\\keyword{if} x > 0 \\keyword{then} x \\keyword{else} -x");
console.log(f.run({ x: -5 }));
// ➔ 5

// Which / cases expression
const g = compile("\\begin{cases} x^2 & x > 0 \\\\ -x & x < 0 \\\\ 0 \\end{cases}");
console.log(g.run({ x: 3 }));
// ➔ 9
```

When no condition matches, compiled `Which` returns `NaN`. The interpreter
answers `Missing` for the same input — the absence marker has no value in the
target's floating-point model, so it projects to `NaN`. See
[Non-Finite Results](#non-finite-results). A selection whose arms are all
provably not numbers — strings, lists — answers the target's missing-object
literal instead, `undefined` in JavaScript, so that
`IsMissing` and `Coalesce` work on a compiled string selection; an arm whose
type is unknown counts as a number. Under a list of conditions, a position
that no clause selects is `NaN` for a number and `[NaN, NaN]` for a point,
never `undefined`, and a string arm is refused (the compilation falls back
to the interpreter). An `If` with no else-branch is
the one-clause `Which`: `If(c, t)` compiles on every target and returns
`NaN` when `c` is false (`[NaN, NaN]` for a point).

For a point returned by a single-clause `Which`, `PointX`, `PointY` and
`PointZ` give the requested coordinate when the condition holds and `NaN`
when it fails. For a list of points, the result is a list of coordinates
and the same restrictions on reading that list apply below.

When the branch is a list, such as a restriction of a list of curves, the
`If`, or a `Which` of one clause and no `True` clause, compiles on `javascript` and `interval-js` (and on GLSL for a list of
stated length) where `At`, `First` or `Last` reads an element, where `Max`,
`Min` or `Sum` reduces the list, or where arithmetic changes it before one of
these reads it. The element is `NaN` where `c` is false. This holds also when
a user function returns the `If`, and when a name holds it as its value (the
name alone then gives a list of `NaN`). `Length`, `Rest`, `IsMissing`,
`Coalesce` and the other readers of the list decline: the interpreter gives
`Missing` there, and a compiled list is never absent.

```js
ce.declare("x", "real");
ce.assign("C", ce.box(["Function",
  ["If", ["LessEqual", 0, "w", 6], ["Add", "w", ["List", 0, 4, 2]]], "w"]));

const f = compile(ce.box(["At", ["C", "x"], 1]));
f.run({ x: 1.5 });  // ➔ 1.5
f.run({ x: 7 });    // ➔ NaN
compile(ce.box(["Length", ["C", "x"]])).success;  // ➔ false
```

On JavaScript, the branch can combine input lists whose lengths are
known only at run time. For example, `If(c, L + K)` checks that the two
lists have the same length only when the scalar condition `c` is true.
When it is false, the compiler uses an input length for the list of
`NaN` values. The same rule applies to a single-clause `Which`.

A product can use an input list on either side of a range, as in
`Which(c, Range(1, n) * L)`. To generate the indices of a list that might
be empty, use `Range(1, Length(L), 1)`. The explicit step keeps the
range empty when the length is zero. Without the step, it counts down
from 1 to 0.

For real input lists, a single read such as
`At(Which(c, L * Cos(K)), j)` can compute just the requested element.
A sum, product, minimum or maximum can also consume the selected branch
without allocating the intermediate list. The compiler keeps the full
computation when skipping elements would change random draws.

Under a list of conditions, `If(c, L)` with a list `L` reads `L` to the
shorter of the two lists, as the interpreter does.

In default JavaScript mode, `if` and `match` can choose between
tuples of numbers and points. In `((1, 2), 0.5) if n == 1 else ((n/2, 3), 4)`,
the coordinates and the last field can be integers in one branch and
real numbers in the other. Both branches must put the points in the
same positions and give them the same widths.

An `If` whose branch is a statement — an
assignment, a loop — is a guard statement, not a value, and keeps its own
rules (see the statement sections below).

#### `Match`, `x is T` and `N`

A `Match` (the Epsil `match`) compiles when each case is a string or a real
number constant (`== "rect"`, `== 3`), `_`, or a `Tuple` of names. The
subject is evaluated once; a case of a constant is a clause of a `Which` on
the subject, and `_` takes every value. A `Tuple` pattern is chosen at
compile time from the shape of the subject: it is taken by a tuple of its
length, and binds each name to an element. When the subject is a constant,
one case remains, and the other cases need not have its shape.

In ordinary JavaScript mode, use `|` to give several literals the same
case body. For example, `"!" | "-" => 1` accepts either prefix operator.
The first matching case wins. This works for unguarded alternatives
of string literals and exact integers in the safe range.

```javascript
ce.declare('k', 'string');
ce.declare('x', 'real');
ce.declare('P', 'tuple<real, real>');
const area = compile(ce.box(['Match', 'k',
  ['MatchCase', { str: 'square' }, ['Power', 'x', 2]],
  ['MatchCase', { str: 'circle' }, ['Multiply', 'Pi', ['Power', 'x', 2]]],
  ['MatchCase', '_', 0]]));
area.run({ k: 'square', x: 3 });   // ➔ 9
area.run({ k: 'hexagon', x: 1 });  // ➔ 0
compile(ce.box(['Match', 'P',
  ['MatchCase', ['Tuple', '_a', '_b'], ['Add', 'a', 'b']],
  ['MatchCase', '_', 0]])).run({ P: [1, 2] });
// ➔ 3
```

On JavaScript a name can bind a real scalar. Without a guard it
takes every remaining value. A numeric binding or tuple pattern can
have a pure boolean guard. A failed guard continues to the next case.

You can also match constructors in a tuple written in the program.
For example, given `type slot = vacant | full(value: integer)`, match
`(a, b)` with `(vacant(), _)`, `(_, vacant())` and `(full(u), full(v))`.
After the first two cases fail, both slots must be full. A guard on
the first case would leave open the possibility that `a` is vacant.
Named tuples can be unpacked by constructor and field position too.

Compilation declines if the cases leave a possible input uncovered
or return incompatible shapes, such as a number and a list.

`MatchesType(x, T)` (the Epsil `x is T`) compiles to `true` when the
declared or inferred type of `x` is a subtype of `T`, and to `false` when
the two types have no value in common; the compiled code has no test of a
type. With `x: real`, `x is real` is `true` and `x is string` is `false`,
and `x is integer` does not compile. The type of a `Match` is the type of
its case values only when a case takes every value (`_`) and each value is
made of literals, variables with a known type and calls of most library
functions. With `x: real`, a `Match` with the values `2x` and `0` is a
`real`. Otherwise, for example when a value reads a name that its pattern
binds, the type is `unknown`, and `x is T` of that `Match` does not compile.

`N(x)` and `N(x, p)` of a number, a string or a boolean compile to `x`, for a
literal integer precision `p` of at least 15 digits. A smaller precision
does not compile because the interpreter rounds to `p` digits. On
`javascript`, an integer parameter can supply the precision if every call
to that compiled version passes a literal of at least 15. The result still
has machine precision.

For a grid such as `x = (0..n) / n`, a broadcast like `sin(pi * x)`
can have type `list<number>`. JavaScript can compile `N(sin(pi * x))`
when it can prove the result is a flat list of real numbers. A
broadcast that produces complex elements still declines here.

JavaScript can compile `N(IdentityMatrix(n))` for a positive integer
input `n`. The compiler checks that the matrix holds real numbers before
erasing the approximation. At `n = 2` the result is `[[1, 0], [0, 1]]`.

A product such as `h * f(h)` can have a number, list or tuple as its
result. JavaScript can compile `N` of that product when the arguments
prove that the result is a single real number or a list or tuple of
real numbers with a known shape. The product is evaluated once. For
example, this call compiles and returns `6`.

```epsil
function scaled(f, h, digits: integer) { N(h * f(h), digits) }
scaled(t => t + 1, 2, 40)
```

On `javascript`, `N` of a list
or a tuple of real numbers, of a list of points or a pair of points
(`N(((-2, -2), (t, 2)), 15)`), and of a dictionary of such values, strings and
booleans (`N({bounds: ((-2, -2), (2, 2)), grid: true}, 15)`) compiles to
`x` too. On `interval-js`, `N` of a number does not compile.

### Values That Are Absent

An absent value — the `NaN` or `undefined` of an unmatched `Which`, or of a read
past the end of a list (`At`, `First`, `Last`) — is guaranteed at three kinds
of places in compiled code:

- **where it is produced**: the producer gives `NaN` for a numeric result, a
  point of `NaN` coordinates (`[NaN, NaN]`) for a point, and the target's absent
  object (`undefined` in JavaScript) otherwise;
- **where it is moved without computation**: `At`, `First`, `Last`, `Rest`,
  `Length`, `Reverse`, and the binding of a `Map` callback parameter keep the
  hole in its position (`Length([1, Missing])` is 2 everywhere);
- **where it is discharged**: `IsMissing`, `Coalesce` (`??`) and
  `AssertPresent` (`?!`) give the interpreter's value for an absent operand,
  whatever its spelling. A point whose coordinates are all `NaN` is absent for
  them, also when its type is `tuple<real, real>`. A default parameter is not
  a discharge: it fills only an argument that the call leaves out. The three
  compile on JavaScript, where `AssertPresent` of an absent value throws an
  `Error` whose message starts with `expected-present`. On GLSL, `IsMissing`
  and `Coalesce` compile, and `AssertPresent` of a value that can be absent is
  refused. On interval-js the three compile, and the test is a verdict over
  the box: `'maybe'` where the operand is absent over part of it, where
  `Coalesce` gives the hull of its operands; `AssertPresent` of a value absent
  over the whole box gives `entire`. `IsMissing` of a colour is refused on
  every target, and so is a discharge of a colour read whose index can be
  out of range; a `Coalesce` or `AssertPresent` of a colour that is present
  compiles. A string read out of range (`S[n]` with `S: list<string>`) is
  `undefined` on JavaScript, and its discharges compile (`IsMissing(S[n])`
  is `true` for `n` past the end). A row of a list of fixed-length rows read
  out of range (`P[i]` with `P: list<list<real^2>>`) is `undefined` on
  JavaScript; it compiles only as the whole program (`P[i]`, or the body of a
  function literal), so every discharge of it is refused. The discharges
  of a number are refused in the `bigint` mode (those of a string compile
  there),
  and for an operand computed as a real number that can have a complex value
  (`Coalesce(Sqrt(x), 0)` with `x: real`; with `mode: 'complex'` it
  compiles). A refused compilation falls back to the interpreter.

In default JavaScript mode, you can use a row inside another expression
when the compiler can prove its index is in range. For example, with
`A = [[1, 2], [4, 8], [16, 32]]`, the comprehension
`[sum(A[r]) for r in 1..3]` gives `[3, 12, 48]`. The upper bound must
be known and fit the row count.

A loop can also find two adjacent rows. Start with `let k = 1` and
advance with `while k < 2 and k < n { k = k + 1 }`. Then `A[k]+A[k+1]`
gives `[5, 10]` for `n = 1` and `[20, 40]` for `n = 3`. Changing the
guard to `k <= 2` would allow a fourth row, so compilation declines.

Every other operator applied to an absent operand gives the target's own
value, and nothing is promised about it or about anything computed from it:
`undefined + 1` is `NaN`, `undefined > 0` is `false`, and `undefined[0]`
throws. The interpreter keeps its own
propagation (`Missing + 1` is `Missing`, `Missing > 0` is `False`), so a program
that computes on an absent value before discharging it can give one value in
the interpreter and another when compiled. Discharge first:

```javascript
ce.declare("S", "list<string>");
ce.declare("n", "integer");

// Guaranteed on every route: the absent value is discharged first.
compile(ce.parse("\\mathrm{IsMissing}(S[n])")).run({ S: ["a"], n: 5 });
// ➔ true
compile(ce.parse("\\mathrm{Coalesce}(S[n], \"d\")")).run({ S: ["a"], n: 5 });
// ➔ "d"

ce.declare("L", "list<real>");
compile(ce.parse("\\mathrm{Coalesce}(L[n], 0)")).run({ L: [1, 2], n: 5 });
// ➔ 0
```

```live
// import { compile } from '@cortex-js/compute-engine';

// No clause covers x = 0, and there is no fallback clause
const h = compile("\\begin{cases} x^2 & x > 0 \\\\ -x & x < 0 \\end{cases}");
console.log(h.run({ x: 0 }));
// ➔ NaN
```

#### `Sum` and `Product`

`Sum` and `Product` with numeric bounds compile to `for` loops with accumulator
variables:

```live
// import { compile } from '@cortex-js/compute-engine';

// Fourier approximation
const f = compile("\\sum_{k=0}^{5} \\frac{\\sin((2k+1)x)}{2k+1}");
console.log(f.run({ x: 1.0 }));
```

#### `Loop`, `Break`, `Continue`, `Return`

`Loop` is imperative control flow, compiled for effect. `Loop(body,
Element(...), ...)` compiles to plain `for` loops with no result collection.
A bare `Loop(body)`, with no indexing set, compiles on JavaScript only (GLSL
and `interval-js` decline it): a `Break` ends it, and so does the
`iterationBudget` option or a deadline of the engine (`ce.withTimeLimit()`).
`Break` and `Continue` compile to their JavaScript equivalents; `Return` has
no compiled form, so an expression that holds one runs on the interpreter.

The value of a loop is `Nothing` (or the value of a `Break(v)`), and the
compiled code has no form for it. So a loop whose value is used — the whole
expression, the last statement of a block, the body of a function — does not
compile, and `run()` uses the interpreter. Use the loop as a statement, and
end the block with the value it should have:

```live
// import { compile } from '@cortex-js/compute-engine';

const loop = compile("\\keyword{for} i \\keyword{from} 1 \\keyword{to} 10 \\keyword{do} i^2");
console.log(loop.success);
// ➔ false (the value of the loop is used)

const sum = compile("s \\coloneq 0; \\keyword{for} i \\keyword{from} 1 \\keyword{to} 10 \\keyword{do} s \\coloneq s + i^2; s");
console.log(sum.success, sum.run());
// ➔ true 385
```

A JavaScript caller can also use an Epsil function as a statement and
ignore its inferred result. For example, a recursive tree visitor can
end one `match` arm with a loop over child nodes and another with a call
that updates an object and returns a number. Call the visitor as a
statement, then read the updated object. Assigning the visitor's result
to a variable still needs a value from every reachable arm.

On JavaScript, a block local that holds a list of reals, integers or booleans
can be changed element by element with `xs[i] = v`, `xs = ReplaceAt(xs, i, v)`
or `xs[i] += v`. The declaration copies the list, so updating `xs` leaves
the input unchanged. A negative index counts from the end. An index of zero,
a fractional index or one outside the list throws `out-of-range` at run time.

In the default JavaScript mode, a local holding a materialized, flat
list of numbers also accepts a list of positions, a span, a boolean mask
or a pure predicate. The compiler reads the replacement once before
writing any elements. For example, this swap preserves both old values.

```epsil
let ys = [1, 2, 3]
ys[[1, 2]] = ys[[2, 1]]
ys
// ➔ [2, 1, 3]
```

A scalar fills the selection. A list must match its length. The positions
must be distinct after counting negative indices from the end. Invalid
positions or lengths can cause a compilation decline or a run-time error.
If a map or filter produces the target, call `listFrom` before the update.
In a parallel loop, use positions, masks or spans for contributions with
`+=` or `-=`. Different passes can contribute to the same position.

Default JavaScript also supports two scalar indices for a numeric matrix
or a list of numeric rows. `ReplaceAt(A, i, j, x)` returns a copy with
one cell changed. A negative column counts from the end of the selected
row. For local assignments such as `L[2, 1] = offset`, the compiler can
copy the matrix once before a loop and update individual cells in place.
This applies when all writes are to individual cells and no function
literal captures the local. The input and any earlier values you saved
stay unchanged. Other writes can still cost a copy per update.

You can also replace a whole row with a flat numeric list using
`ReplaceAt(A, i, row)`. If the new row has a different length, the
result can be a list of unequal rows. For a local matrix, a swap reads
both rows before it writes either one and copies the matrix once.
If a loop only swaps rows using names or literal indices and updates
individual cells, the compiler can still use the result as a matrix.
An Epsil function can return numeric rows in a record alongside other
results, as the linear algebra example does with its LU factors. After
a function call, you can read the rows and cells of such a field even
when the compiler cannot prove that all rows have the same length.

```epsil
let M = [[offset, 2], [3, 4]]
(M[1], M[2]) := (M[2], M[1])
M[2, 1] // gives 3 when offset is 3
```

A standalone `ReplaceAt` with a list of positions still needs the interpreter.
For example,
`ReplaceAt([1, 2, 3], [1, 3], 9)` gives `[9, 2, 9]` in the interpreter.
The JavaScript compiler declines this call because it expects one scalar
position.

For example, a solver can start with `let xs = c` and use
`sum([2 * xs[j] for j in 1..i - 1])` to compute the contribution from earlier
entries. The call can supply the list type of `c`. The sum reads the entries
before the next update. Saving that comprehension for later declines because
the interpreter may read it after an update.

A second local initialized with `let ys = xs` keeps a copy. A function literal
that captures the changing list still declines, as does writing to a constant.
An inferred integer list can widen to reals. A declared `list<integer>`
declines a real assignment. On `glsl` and `interval-js` such updates decline.

```live
// import { compile } from '@cortex-js/compute-engine';

ce.declare('L', 'list<real>');
const double = ['Assign', 'xs',
  ['ReplaceAt', 'xs', 'i', ['Multiply', 2, ['At', 'xs', 'i']]]];
const loop = ['Loop', double, ['Element', 'i', ['Range', 1, ['Length', 'L']]]];

const inPlace = compile(ce.box(['Block',
  ['Declare', 'xs', "'list<real>'", 'L'], loop, 'xs']));
console.log(inPlace.success, inPlace.run({ L: [1, 2, 3] }));
// ➔ true [2, 4, 6]

// `f` reads `xs`: the compilation declines, and the interpreter runs it
const aliased = compile(ce.box(['Block',
  ['Declare', 'xs', "'list<real>'", 'L'],
  ['Declare', 'f', "'function'", ['Function', ['Sum', 'xs']]],
  loop, ['f']]));
console.log(aliased.success, aliased.run({ L: [1, 2, 3] }));
// ➔ false 12
```

A block local that holds a list can also be replaced as a whole, `xs = value`,
when every write of it has that form: a list of reals, integers or booleans,
or a list of points. Its length can change at each write, in a loop or in the
arms of an `If`, and the list can be read in any way (`ys = xs`, `f(xs)`). A
written value of another type (a point of three numbers into a list of
pairs) and a flat list that also receives in-place updates decline. An empty
list of no stated type defaults to an empty list of integers, which a write of
reals widens. A block local that holds a value of a named tuple type can be
replaced as a whole the same way, `out = Figure(…)`, when each value written
has fields of the same types as the first one, except the length of a list
field; a write of one field of it declines. On `glsl` and `interval-js` such a
local declines.

In JavaScript, a loop can also collect strings. Start with
`let lines = []` and append a string with `lines = [...lines, current]`.
The loop can produce any number of lines. To include the last line
only when it has text, return `[...lines, current] if current != "" else lines`.
Keep the appended values on this path typed as strings. A character
read by index has different ordering rules.

In default JavaScript, declare the element type when an empty list
will collect different constructors of one non-generic sum. For example,
a loop starting with `let out: list<lzToken> = []` can append a literal
byte in one branch and a back-reference in another. Each replacement
must stay within the declared type.

A list of named tuples works the same way when all fields are strings
or integers and at least one is a string. For example, with
`type token = tuple<kind: string, text: string>`, start with
`let out: list<token> = []` and append with `out = [...out, token("ID", x)]`
for each string `x`. A different tuple type with the same fields still
declines.

On JavaScript you can grow a list of numeric tuples and replace a tuple
by index. Each replacement builds a new list, so earlier reads keep their
values. The compiler gets the tuple width from the initializer or a type
declaration, including a transparent alias. For a loop that replaces
the whole list, it can also infer the width from an append. Starting
with `let ps = []`, the loop `for k in 1..n { ps = [...ps, (k, k/2)] }`
gives `[(1, 0.5), (2, 1), (3, 1.5)]` at `n = 3`. Every tuple must have
the same width and compatible numeric elements.

```epsil
type alias Pair = tuple<integer, integer>
function update() {
  let p: list<Pair> = []
  p = [...p, (2,3)]
  p[-1] = (2,5)
  p
}
update()
```

The result is `[(2, 5)]`. The index `-1` selects the last tuple.

```live
// import { compile } from '@cortex-js/compute-engine';

ce.declare('L', 'list<real>');
const grow = compile(ce.box(['Block',
  ['Declare', 'xs', "'unknown'", 'L'],
  ['Loop', ['Assign', 'xs', ['ListJoin', 'xs', ['List', ['Multiply', 2, 'i']]]],
    ['Element', 'i', ['Range', 1, 3]]],
  'xs']));
console.log(grow.success, grow.run({ L: [0.5] }));
// ➔ true [0.5, 2, 4, 6]
```

On GLSL, a `Loop` over a constant integer range compiles in a block, and a
`Break` in it, as the branch of an `If` with no else, stops the loop: the
shader keeps a flag that ends the `for` loop. A `Loop` whose range reads an
input declines on GLSL in 0.194.0.

On `interval-js`, the condition of an `If` in a `Loop` body is compared with
interval arithmetic, and a pass of the loop runs one branch only. When the
input intervals decide the condition, the loop gives the value that the
interpreter gives: with `x` declared `real`,
`n ≔ 0; Loop(Block(n ≔ i; If(i > x, Break())), i ∈ 1..5); n + 1` gives
`[4, 4]` for `x = 2` and for `x = [2.2, 2.8]`. When the condition is true at
some points of an input interval and false at others, the pass where the loop
stops is not known, and the result is `{ kind: 'entire' }` (`x = [1.5, 2.5]`).

#### `Comprehension`

On JavaScript a comprehension returns an array. With several generators,
the last index varies fastest.

```live
// import { compile } from '@cortex-js/compute-engine';

const f = compile("x^2 \\keyword{for} x = [1...5]");
console.log(f.run());
// ➔ [1, 4, 9, 16, 25]
```

In default JavaScript mode the final range can depend on earlier
indices. For example, the Epsil expression
`[10i + j for i in 1..3, j in 1..i]` gives
`[11, 21, 22, 31, 32, 33]`. A condition after the last generator
can filter those values.

Generators can also bind integer pairs. To visit the entries in each
row of an adjacency list, use `i in 1..length(A), (v, _) in A[i]`.
The compiler can verify that each row exists. Other dependent sources,
conditions on earlier generators and effects still cause a decline.

On `glsl`, the compiler can unroll small comprehensions over literal
ranges and lists.

#### Multi-statement constructs on the shader targets

A shader has no expression-level loop or IIFE, so on GLSL a `Sum` or
`Product` with a symbolic bound is emitted as **statements** (with constant
bounds it unrolls into an ordinary expression instead). Such a loop is hoisted
ahead of the value that consumes it, so it can appear anywhere in an
expression: with `n` declared `integer`, `0.03\sum_{k=0}^{n}kx` compiles, and
a nested sum is hoisted into its enclosing loop body rather than out of it.
A bound with no declared or inferred type declines (see "What the GLSL
Target Compiles: `canCompile()`").

A `Block`, with the `Loop` statements in it, is valid as the whole
expression and as the body of a user function, and declines when used as a
sub-expression.

A shader has no dynamic array, so a literal `List`, `Tuple` or `PointList` is
written into the shader as a constant array constructor:

```javascript
ce.declare('k', 'integer');
const big = ce.box(['List', ...Array.from({ length: 300 }, (_, i) => i)]);
compile(ce.box(['At', big, 'k']), { to: 'glsl' }).code;
// ➔ "(k == floor(k) && k != 0.0 && abs(k) <= float(300) ? float[300](0.0, 1.0, …"
```

#### `Block` and `where`

`Block` expressions create scoped variable bindings. The `where` syntax provides
a convenient way to define local variables:

```live
// import { compile } from '@cortex-js/compute-engine';

const f = compile("r^2 \\text{ where } r \\coloneq x^2 + y^2");
console.log(f.run({ x: 3, y: 4 }));
// ➔ 625
```

An item of a `where` clause is a binding (`r \coloneq v`, or `r = v` with a
symbol on the left) or a condition (any other relation). Each binding is a
`Declare(r, "unknown", v)` statement of one `Block`, and the conditions wrap
the body in a single-branch `If`, which gives `NaN` for a number when a
condition is false, as a restriction `e\{c\}` does:

```live
// import { compile } from '@cortex-js/compute-engine';

const g = compile("x^2 \\text{ where } a \\coloneq 2, x > a");
console.log(g.run({ x: 3 }), g.run({ x: 1 }));
// ➔ 9 NaN
```

The serializer writes such a `Block`, and every single-branch `If`, with
`where`: `ce.parse("x^2\\{x>0\\}+1").latex` is
`x^2+1\text{ where }0\lt x`.

A compiled local has a value from its declaration: `Declare(x, type, v)`, or,
in LaTeX, the first assignment of the name at the level of the block, which
parses as a `Declare`. A `Declare` with no value is valid in a block, and the
interpreter gives the local its value at the first assignment, but the
compilation declines it: `Block(Declare(x, "integer"), Assign(x, 1), x + 1)`
is `2` in the interpreter and is not compiled. A `Declare` in a branch or in
a loop body, an `Assign` to a name that no scope declares, and a read of a
local before its declaration are static errors
(`declaration-below-statement`, `assignment-to-undeclared-variable`,
`read-before-declaration`), so the compilation declines. An assignment is a statement, never an operand: `f(a \coloneq 2)` is
the error `assignment-in-operand`. A later assignment must keep the type of the
local, or it is the error `assignment-type-mismatch`.

A compiled block writes only the locals that it declares, and the locals of an
enclosing compiled block. A write to a symbol of the engine, to an input or to
a `vars` name declines, because compiled code has no binding of the engine to
change. Return the value and let the host assign it, or declare a local with a
value and read the local:

```live
// import { compile } from '@cortex-js/compute-engine';

const h = compile("m \\coloneq n + 1; 2m");
console.log(h.run({ n: 1 }));
// ➔ 4
```

A block with an assignment or a declaration compiles as a statement, as the
body of a function, or as the compiled expression. As an operand it declines:
`1 + Block(b ≔ x; 2b)` declines. A block whose last statement is an assignment
has the value `Nothing`, so it declines where its value is used. End the block
with the name.

A `vars` entry is a value, the same at each read. A string entry is source
text that the JavaScript code puts in at each read of the name: `x + 2x` with
`vars: { x: 'q' }` is `q + 2 * q`. Use a plain read of a value (`'_.s'`, a
name). An entry with an effect (`'nextValue()'`) runs once for each read, or
not at all, and the result is then unspecified.

## Variable Names

The compiled function expects variable names as they appear in the parsed
MathJSON expression. Greek letters become their English names:

| LaTeX       | Variable Name |
|-------------|---------------|
| `x`, `y`    | `"x"`, `"y"`  |
| `t`         | `"t"`         |
| `\theta`    | `"theta"`     |
| `\alpha`    | `"alpha"`     |
| `u`, `v`    | `"u"`, `"v"`  |

Use the wrong name and you'll get `NaN` silently:

```javascript
const f = compile("1 + \\cos(\\theta)");

f.run({ theta: 0.5 }); // ✓ correct → 1.8776
f.run({ x: 0.5 });     // ✗ wrong key — returns NaN
```

**To discover the variable names** in an expression, use `expr.unknowns` (or
its alias `expr.freeVariables`). These properties return only the free
variables — symbols that are not constants, operators, or bound by scoping
constructs like `Sum` or `Product`:

```live
console.log(parse("n^2").unknowns);

console.log(parse("a^2+b^3").unknowns);

console.log(parse("\\sin(\\theta)").unknowns);
```

## Complex Numbers

The JavaScript target has full complex arithmetic support. When the compiler
detects that a subexpression involves complex values, it automatically emits
complex-aware code for all operations touching that subexpression.

### When Complex Arithmetic Is Used

The compiler decides at compile time whether each subexpression is
complex-valued. This happens when:

- The expression contains `i` (`ImaginaryUnit`)
- A symbol has been declared with a complex type
- An operation is applied to a complex-valued operand

The detection is **static** — based on the expression's structure, not on
runtime values. What happens to a radical of a real operand whose sign is not
known depends on the compile [mode](#modes-strict-complex). Under the
default `strict` mode the radical compiles to the real `Math.sqrt`, because
`x` has no declared complex type, so `compile("\\sqrt{x}").run({ x: -4 })` is
`NaN`, and `2` at `x = 4`. Under `mode: "complex"`, `\sqrt{x}` is
**promoted**: it is lowered through the complex kernel, and the same call
returns `{ re: 0, im: 2 }`, as `evaluate()` gives.

### Result Format

When an expression _is_ complex-valued, the compiled `run` function returns a
`{ re: number, im: number }` object instead of a plain number:

```live
// import { compile } from '@cortex-js/compute-engine';

// Explicit complex expression — compiler knows it's complex
const f = compile("(1 + 2i)^2");
console.log(f.run());
// ➔ { re: -3, im: 4 }
```

Complex-aware operations include all the standard arithmetic (`+`, `-`, `*`,
`/`), trigonometric functions (`sin`, `cos`, `tan`, and their inverses and
hyperbolic variants), `exp`, `ln`, `sqrt`, `pow`, `abs`, `arg`, `conjugate`,
`Re`, and `Im`.

### Extracting Real and Imaginary Parts

Use `Re` and `Im` to extract components from a complex expression:

```live
// import { compile } from '@cortex-js/compute-engine';

const f = compile("\\Re((1 + 2i)^2)");
console.log(f.run());
// ➔ -3  (a plain number, not an object)
```

### Mixing Real and Complex Operands

When a complex operand is combined with a real operand, the result is complex:

```live
// import { compile } from '@cortex-js/compute-engine';
const f = compile("x + 2i");
console.log(f.run({ x: 3 }));
// ➔ { re: 3, im: 2 }
```

### GLSL Target

The GLSL target also supports complex arithmetic, but represents complex numbers
as `vec2` values — the `.x` component is the real part, `.y` is the imaginary
part:

```glsl
// Complex literal: 3 + 4i
vec2(3.0, 4.0)

// Imaginary unit
vec2(0.0, 1.0)
```

Simple operations like addition, subtraction, negation, and scalar multiplication
use native `vec2` operations. More involved operations — complex multiplication,
division, exponentiation, and transcendentals — use helper functions emitted in
a **preamble** block:

| Operation | GLSL Helper |
|-----------|-------------|
| `z * w`   | `_gpu_ir_cmul(w, z)` |
| `z / w`   | `_gpu_ir_cdiv(z, w)` |
| `z ^ w`   | `_gpu_ir_cpow(z, w)` |
| `sqrt(z)` | `_gpu_ir_csqrt(z)` |
| `exp(z)`  | `_gpu_ir_cexp(z)` |
| `ln(z)`   | `_gpu_ir_cln(z)` |

The preamble holds only the helpers that the code calls, and the helpers they
call (`_gpu_ir_cpow` calls `_gpu_ir_carg`). If the expression is
purely real, no preamble is generated.

Component extraction maps to native swizzle operations:

```glsl
Re(z)        →  z.x
Im(z)        →  z.y
Abs(z)       →  length(z)      // built-in
Arg(z)       →  _gpu_ir_carg(z)
Conjugate(z) →  (z * vec2(1.0, -1.0))
```

The same complex value analysis used by the JavaScript target determines
whether each subexpression needs complex or real code paths in GLSL.

### Result Convention

A compiled JavaScript unit returns a real value as a plain `number` and a
non-real value as `{ re, im }` — and both directions are guaranteed at the
`run()` boundary: a value whose imaginary part is **exactly** zero comes back
as a `number`, and a returned `{ re, im }` always has `im !== 0`. So a
consumer's per-sample test is the single `typeof v === 'number'`, and a
`{ re, im }` with a non-zero imaginary part tells "outside the real domain"
from a genuine `NaN`. Booleans are never coerced.

```live
// import { compile } from '@cortex-js/compute-engine';

console.log(compile("(1 + 0i) * 5").run());   // 5 (a plain number)
console.log(compile("\\sqrt{x}").run({ x: 4 }));    // 2
console.log(compile("\\sqrt{x}").run({ x: -1 }));   // { re: 0, im: 1 }
```

The transcendental complex kernels chop their own roundoff dust at the
machine scale (as the interpreter does), which is what lets the boundary test
be exact: `arcsin(0.5)` compiled through the complex kernel is the number
`0.5235…`, while `1 + 10^{-12} i` stays `{ re: 1, im: 1e-12 }` — nothing is
chopped in ring arithmetic.

### Non-Finite Results

The engine distinguishes three kinds of non-finite number — the signed
infinities $+\infty$ and $-\infty$, complex infinity $\tilde\infty$, and `NaN`.
A floating-point target has only two: IEEE `Infinity`/`-Infinity` and `NaN`.
Compiled code therefore reports a **projection** of the interpreted answer, and
the two agree everywhere except at the direction-less infinity.

The signed infinities and `NaN` round-trip. `\ln(0)` is $-\infty$ interpreted
and `-Infinity` compiled; a `NaN` argument stays `NaN` through a compiled
numeric head, exactly as it does through `evaluate()`:

```live
// import { compile } from '@cortex-js/compute-engine';

console.log(compile("\\ln(x)").run({ x: 0 }));
// ➔ -Infinity

console.log(compile("\\mathrm{Heaviside}(x)").run({ x: NaN }));
// ➔ NaN
```

Complex infinity has no distinct floating-point value, so a pole projects onto
the positive infinity. Interpreting $1/0$ gives $\tilde\infty$, which carries no
direction; the compiled unit answers `Infinity`, and `-Infinity` for the
negative-zero approach that IEEE arithmetic does distinguish:

```live
// import { compile } from '@cortex-js/compute-engine';

const f = compile("\\frac{1}{x}");
console.log(f.run({ x: 0 }));    // ➔ Infinity
console.log(f.run({ x: -0 }));   // ➔ -Infinity
```

This projection reaches a comparison in a branch. In the interpreter a pole
has no order, so `1/x > 0` at `x = 0` is `False` and `\{1/x > 0: 1, 0\}` is
`0` (user decision of 2026-10-21); the compiled unit compares `Infinity > 0`,
which is `true`, and gives `1`. The two answers differ at the pole only. A
closed form with no variable (`\{1/0 > 0: 1, 0\}`) is folded at compile time to
the interpreter's answer, `0`.

On the `glsl` target, an infinity or a `NaN` computed at run time
is not guaranteed. GPU drivers (Metal, for example) can assume that no
infinity or `NaN` occurs at run time. A division by zero in a shader can therefore give a
finite value, and so can a function of its result. For example,
`\sin(2\pi T/P)` at `P = 0` is `NaN` on the `javascript` target, but on an
Apple GPU the shader returned a finite number. The compiled
shader does not test each divisor for zero, because that test would add work
to every division. When the value at a zero divisor matters, write the test
in the expression, for example `\{P = 0: \operatorname{NaN}, \sin(2\pi T/P)\}`:
a comparison is reliable on a GPU.

On `glsl` only, a product with a factor that the driver can prove is zero is
`0`, even when the other factor is `NaN` or an infinity:
`\operatorname{NaN} \cdot 0 \cdot \cos(x)` gives `0` on an Apple GPU (WebGL2
over ANGLE Metal), and WebGPU gives `NaN`.

In 0.194.0 the shader calls the built-ins `max`, `min`, `clamp`, `sin`,
`cos` and `sign` directly: `\max(x, y)` compiles to `max(x, y)` and
`\operatorname{Clamp}(x, 0, 1)` to `min(max(x, 0.0), 1.0)`. With a `NaN`
operand the value is the driver's: on Apple GPUs `max`, `min` and `clamp`
return the other operand, and `sin`, `cos` and `sign` return 0, where the
interpreter gives `NaN`. When the value at a `NaN` operand matters, test it
in the expression.

A `NaN` keeps its value through the other operations that were measured:
addition, multiplication by a value that is not zero, `\tan`, `\sinh`,
`\cosh`, `\tanh`, `\exp`, `\ln`, `\sqrt{}`, `\arcsin`, `\arccos`,
`\arctan`, `\lfloor x \rfloor` and the other rounding functions, `\bmod`,
`|x|`, `0/0` and `\infty - \infty`.

Absence markers project the same way. `Missing` — what an unmatched `Which`
returns, and what an else-less `If` and a false restriction `e\{c\}` return
for a value that is neither a number nor a point — is not a number, so the chained ternary ends in a literal `NaN` (see
[`If` and `Which`](#if-and-which-conditionals)). The same value reaches `run()`
when the expression was never compiled at all and fell back to
interpretation: its `Missing` crosses the boundary as `NaN` too. What a
further operator makes of that value is not specified; see
[Values That Are Absent](#values-that-are-absent).

**Type guards follow the finite-by-default lattice.** Every bare numeric type
name denotes a **finite** value, so the guard a compiled parameter test emits
rejects `Infinity` and `NaN` exactly as the interpreter's signature check does:
`real` lowers to `Number.isFinite`, `integer` to `Number.isInteger`, and
`complex` to a test that a plain number is finite or that both parts of a
`{ re, im }` pair are. `+oo | -oo` — the signed pair — is the guard for
the infinities.

The `infinity` and `nan` tiers have no faithful test in the target's value
model, because the projection above is lossy in exactly the place those tiers
distinguish. A definition whose parameters use either one therefore **declines
as a whole** and runs interpreted, rather than dispatching on a test that would
disagree with `evaluate()`. This is the usual fail-closed posture for a
construct the target cannot represent.

### Modes: `strict`, `complex`

JavaScript has no complex number: a compiled value is a `number` or a
`{ re, im }` object, and the compiler decides which **statically, per node**.
What a compile **mode** fixes is what a numeric binding whose static type is
**wide** (`unknown`, `number`, an unannotated parameter, a `Block` local not
declared real) is shaped as — and what happens when a complex-shaped value
reaches one:

- **`strict`** (the default on every target) — the shader targets' model, on
  every target: the lane of a value follows its static type. A
  `complex`-typed value, a `Complex(…)` literal, `i`, an operation whose
  result type is complex, and a radical of a **provably** negative operand
  are complex-shaped; everything else is real. Nothing promotes: an
  operation whose exact value is complex on the real lane gives `NaN`
  (`√x` at `x = −1` is `NaN`, as `Math.sqrt` gives). A complex-shaped value
  meeting a wide binding — `b(z)` for `b(x) := 2x` and `z: complex` —
  **fails closed** with a `LaneMismatch` decline naming the binding to
  declare complex. A binding typed `number` is real under `strict`: the
  value you give for it must be real. A complex value there gives an
  unspecified result. With `L: list<tuple<number, real>>` at
  `[(1 + i, 2)]` and `hr = (p: tuple<real, real>) ↦ p[1] + p[2]`,
  `hr(L[1])` compiled under `strict` gives the string `"[object Object]2"`;
  under `mode: 'complex'` it gives `{ re: 3, im: 1 }`, the value of
  `evaluate()`. To pass complex values, compile with `mode: 'complex'` or
  declare the binding `complex`. A call of a user function that states no
  result type, such as `f(t: real) = √(1 + t)`, or that is declared with an
  `unknown` result, such as `F: (real) -> unknown` assigned
  `w ↦ sin(w)·√(1 − e²)`, has the lane of its compiled body, also when the
  engine reports the result type `complex`: with `e: real`, `F(t)` is real,
  and `NaN` at `t = 0.7, e = 2`. A result declared `complex` is complex.
- **`complex`** — a wide binding is complex, lifted at its use; an
  unknown-sign `Sqrt`/`Ln`/`Log`, and `x^{0.3}`-style powers (a non-integer
  exponent of an unknown-sign base), **promote**: they lower through the
  complex kernels, so the compiled value matches `evaluate()`. User
  functions are emitted once. Always sound, only slower (~2.3× on affected
  chains). A kernel whose value is real still returns a plain `number`: a
  `{ re, im }` object comes back only when the imaginary part is not zero
  (`(√x)²` at `x = −4` is the number `-4`).

The `auto` mode of version 0.177.0 and earlier (the former default: `strict`
plus promotion, and a redo in `complex` mode after a lane mismatch) is
removed. `compile(expr, { mode: 'auto' })` declines with the diagnostic code
`'unsupported-mode'`; use `mode: 'complex'`, which gives the values `auto`
gave.

| Input                                       | Default (`strict`)            | `mode: 'complex'`  |
| ------------------------------------------- | ----------------------------- | ------------------ |
| `Sqrt(x)`, `x: real`, at `x = -4`           | `NaN`                         | `{ re: 0, im: 2 }` |
| `Sqrt(x)^2`, `x: real`, at `x = -4`         | `NaN`                         | `-4`               |
| `x + 2i`, `x: real`, at `x = 1`             | `{ re: 1, im: 2 }`            | `{ re: 1, im: 2 }` |
| `compile(e, { mode: 'auto' })`              | `unsupported-mode` decline    |                    |

The special functions whose value is complex for some real operands —
`HurwitzZeta`, `LerchPhi`, `PolyLog`, `EllipticK`, the complete `EllipticE`,
`Hypergeometric2F1`, `LambertW`, `PolyGamma`, `Gamma` and `LogGamma` — promote
under `complex` the same way. The complex kernel is used where the operand facts do not prove
the value real (`x ≥ −1/e` for `LambertW`, `z ≤ 1` for `PolyLog`, `m ≤ 1` for
the elliptic integrals), so under `mode: 'complex'` compiled `LambertW(x)` at
`x = −1` is `{ re: -0.318…, im: 1.337… }`, as `.N()` gives, and compiled
`LerchPhi(3, 2, 1)` is `0.7734 − 1.1505i`; under `strict` both are `NaN`. The
GLSL target has a complex lane for `HurwitzZeta`, `PolyGamma` (of an integer
order), `Gamma`, `LerchPhi` and `PolyLog`, and declines a provably complex value of the other
heads. `Zeta` of a complex operand, such as `|ζ(1/2 + it)|` with `t`
declared `real`, compiles on JavaScript under `strict` and `complex`, with
the interpreter's kernel. So do `Zeta(z, a)` of a real `a` and `Digamma(z)`,
on JavaScript and GLSL: with `a` declared `real`,
`compile(ce.parse('\\zeta(z, a)'), { to: 'glsl' }).code` is
`"_gpu_ir_czeta_generalized(z, a)"`, and `Digamma(z)` is
`"_gpu_ir_cpolygamma(0.0, z)"`. For `a < 0` the GLSL kernel adds the terms
`|a + k|^(-z)` left of 0, with the same error as `HurwitzZeta` below, at the
scale of the sizes of its terms; a complex `a` declines.

For `PolyGamma` of orders −2 through −5, JavaScript and GLSL evaluate
the repeated integrals of `LogGamma` on the positive real axis by
quadrature. JavaScript uses 48 points at double precision and GLSL
uses 16 points at single precision.

On GLSL, `Zeta`, `HurwitzZeta`, `PolyGamma` and
`Gamma` of a complex operand compile to single-float kernels
(`compile(ce.parse('\\zeta(z)'), { to: 'glsl' }).code` is
`"_gpu_ir_czeta(z)"` with `z` declared `complex`), for a domain coloring:
the error of `Zeta`, `HurwitzZeta` and `PolyGamma` of an order of 1 or more
is about 1e-5 of the size of the terms of their sum, so it is absolute next
to a zero of ζ, and for `HurwitzZeta` with `Re(s) < 0` it can be a few
percent of the value. `PolyLog` and `LerchPhi` of a complex operand
compile on GLSL too (`compile(ce.box(['PolyLog', 2, 'z']), { to: 'glsl' }).code`
is `"_gpu_ir_cpolylog(vec2(2.0, 0.0), z)"`): within about 3e-5 of the value,
or `NaN` where no method of the kernel holds its error budget, such as
`LerchPhi(z, s, a)` past the unit circle for `a ≠ 1`. `Arcsec` and `Arccsc` of a real operand of unknown
magnitude are typed `complex | infinity | nan`, so with `x` declared `real`
the compiled `Arcsec(x)` at `x = 0.5` is `{ re: 0, im: 1.317… }` under
`mode: 'complex'`.

```live
// import { ComputeEngine, compile } from '@cortex-js/compute-engine';

const ce = new ComputeEngine();
ce.declare("t", "real");
ce.parse("z(t) \\coloneq \\sqrt{t-1}").evaluate();

// Interpreted — promotes to complex, then |·| brings it back to a real
console.log(ce.parse("|z(t)/2 - 1|").subs({ t: 0.3 }).N().toString());  // 1.08397416943394

// Compiled with `mode: 'complex'` — the same value
const r = compile(ce.parse("|z(t)/2 - 1|"), { mode: "complex" });
console.log(r.run({ t: 0.3 }), r.mode);                          // 1.08397416943394 "complex"

// Compiled by default (`strict`) — the real kernel, NaN
console.log(compile(ce.parse("|z(t)/2 - 1|")).run({ t: 0.3 }));  // NaN
```

Every result reports what was used:

- `result.mode` — `'strict'`, `'complex'` or `'bigint'`, the mode the code
  was compiled under (the requested mode, `'strict'` when none was
  requested). It is not a test of the shape of a value: `x + 2i` compiled
  under `strict` returns `{ re, im }`. Test a returned value with
  `typeof v === 'number'`;
- `result.diagnostic` — on any decline, the structured form of `error`
  (`code`, `kind: 'capability' | 'correctness'`, `message`, and for a lane
  mismatch its `boundary` and a user-legible `binding` such as "the
  parameter `x` of `b`").

Ordering comparisons and the real-only heads (`Floor`, `Mod`, `Max`, `Erf`,
…) over a value that **may** be complex — a `complex`-typed symbol, a promoted
radical — compile under `complex` with a **runtime rule**: the operand is
bound once, and the comparison is `false` / the head `NaN` when the value's
imaginary part is not exactly zero (`z < 2` is `true` at `z = 1`, `false` at
`z = i`; `y > √x` is `false` where `x < 0`). A **statically** non-real
operand of a real-only head (`Floor(2i)`) has no compiled value and is a
compile-time decline in every mode; a statically non-real operand of an
ordering comparison (`i < 2`) folds to `false`, the interpreter's answer (a
value with no order decides false, user decision of 2026-10-21), while
`i < x` with `x` free declines; `strict` declines every complex operand of
such a head.

The single most effective lever is not a mode: **declare the narrowest type
you can.** A symbol declared `real` is never a wide binding — `2a + 1`,
`b(a)`, `a < 3` stay on the real kernel in every mode (its unknown-sign
radical still promotes under `complex`, because promotion is about sign, not
wideness); a symbol declared `complex` is complex-shaped in every mode and
never a mismatch.

A function's declared result is read the same way. A function declared
`(real) -> real` whose body holds an unknown-sign radical or logarithm compiles
its body on the real kernel under `strict`, and gives `NaN` outside the real
domain. Under `mode: 'complex'` such a function declines, and `run()` uses the
interpreter.

In JavaScript's `complex` mode, a function whose result is inferred can
return a point with a complex coordinate. For example, with a parameter
`p: broadcastable<tuple<number, number, number>>`, the function
`A(p) = (1, arccos(p.z))` has the inferred result `tuple<integer, number>`.
At `p.z = 3`, `PointX(A(p))` gives `1`, and `PointY(A(p))` gives the
complex value of `arccos(3)`. The call can also broadcast over a list of
points.

You can also declare `-> tuple<integer, number>` for `A`. The compiler
checks each coordinate against its declared type. Here the first
coordinate is an integer, and the `number` slot accepts the complex
result of `arccos(3)`.

For a single point, a fixed coordinate can keep the type proved by the
function body. If `double(t: real) = 2 * t`, then
`double(PointX(A(p)))` compiles and gives `2` even when the other
coordinate is complex.

A function declared to return a `tensor` can compile when its body proves
that the result is a flat list of real or integer values. A `tensor` input
still needs a more specific declaration to establish its rank.

```javascript
ce.declare('p', { signature: '(real) -> real' });
ce.assign('p', ce.parse('k \\mapsto \\sin(2.4k)\\sqrt{(k-0.5)/16}'));
ce.declare('k', 'real');
const r = compile(ce.parse('p(k)'));
r.preamble;
// ➔ "const u0_p = (v0) => {\n  return (Math.sin((2.4 * v0)) * Math.sqrt((0.0625 * (v0 + (-0.5)))));\n};"
r.run({ k: 0.1 });
// ➔ NaN
compile(ce.parse('p(k)'), { mode: 'complex' }).success;
// ➔ false
```

`mode` is an option of `compile()`; a mode a target does not offer is an
`unsupported-mode` decline, never a silent coercion. `javascript` and `glsl`
offer `strict` and `complex` (`\sqrt{x}` with `mode: 'complex'` compiles to
`_gpu_ir_csqrt(vec2(x, 0.0))` on `glsl`), and `javascript` also offers
`bigint`; `interval-js` offers `strict` only.

> **Removed:** the `complexPromotion` option is gone, and a call that still
> passes it gets no warning. `complexPromotion: true` used to select
> `mode: 'complex'`; such a call now compiles in the default `strict` mode.
> Pass `mode: 'complex'` to keep the old behavior.

## Custom Operators

The operators of compiled code are not configurable: version 0.194.0 removed
the `compile()` options `operators`, `functions`, `imports` and `preamble`,
which replaced the code of an operator with a host function. A list input
does not need them: arithmetic on lists of the same length compiles element
by element.

```javascript
ce.declare('u', 'list<real>');
ce.declare('v', 'list<real>');
ce.declare('w', 'list<real>');
ce.declare('z', 'list<real>');

const f = compile(ce.parse('u * v + w - z'));
f.run({ u: [2, 3, 4], v: [1, 1, 1], w: [5, 6, 7], z: [1, 2, 3] });
// ➔ [6, 7, 8]
```

An operator that you declare compiles when its definition has a `compile`
handler that rewrites it into operators of the library (see the next
section). The same code then runs on every target:

```javascript
ce.declare('x', 'real');
ce.declare('Twice', {
  signature: '(real) -> real',
  evaluate: ([a], { engine }) => engine.number(2 * a.re),
  compile: ([a]) => a.engine.function('Multiply', [a.engine.number(2), a]),
});

const f = compile(ce.parse('\\operatorname{Twice}(x) + 1'));
f.run({ x: 3 });
// ➔ 7

compile(ce.parse('\\operatorname{Twice}(x) + 1'), { to: 'glsl' }).code;
// ➔ "((2.0 * x) + 1.0)"
```

An operator with an `evaluate` handler and no `compile` handler does not
compile: the compilation declines, `unsupported` names the operator, and
`run()` evaluates the expression with the interpreter, which calls
`evaluate`:

```javascript
ce.declare('Halve', {
  signature: '(real) -> real',
  evaluate: ([a], { engine }) => engine.number(a.re / 2),
});

const g = compile(ce.parse('\\operatorname{Halve}(x) + 1'));
g.success;        // ➔ false
g.unsupported;    // ➔ ["Halve"]
g.run({ x: 3 });  // ➔ 2.5, from the interpreter
```

Compiled code cannot call a host function in 0.194.0: a call of a `vars`
name, or of a function-typed symbol with no value, declines.

### Compile Handlers on an Operator Definition

An operator definition can have a `compile` handler, which changes how that
operator compiles. To change a library operator, attach the handler to the
engine's own definition (a new declaration of the operator replaces its
`evaluate` and `canonical` handlers). The handler receives the operands, a
`compile` callback and a context whose `language` is the target
(`'javascript'`, `'glsl'`, `'interval-javascript'`). It returns one of two
results:

- `undefined`: the operator compiles as if it had no handler.
- an expression: it is compiled in place of the node, on every target. A
  node of the expression that the handler created is compiled with no handler
  consulted, whatever its operator, so an `At` in the result of a handler of
  `At` is the library's `At`. The operands the handler received, and the
  nodes inside them, are compiled as usual, handlers consulted, where the
  result holds them as the same objects (also when canonicalization merges
  an operand into a new node, as `Add(Add(a, b), c)` becomes `Add(a, b, c)`):
  reuse the objects you are given. An operand rebuilt (for example from its
  JSON) is a created node, and an operator inside it no longer gets its
  handler.

The context also has `typeOf(operand)`, the type that the compiler knows for an
operand at this call. It can say more than `operand.type`. In the body of
`f := (n: real | list<real>) ↦ Which(n < 3, [1, 2], True, -1)` with `x: real`,
`typeOf(n)` is `real` for `f(x)`, `integer` for `f(2)` and `list<number>` for
`f([x, 1])`; `typeOf(n < 3)` is `boolean` for the first two. The handler can also
be asked about the body as written, where `typeOf(n)` is the declared type.

A handler that throws an error makes the compilation decline
(`success: false`), and `run()` uses the interpreter, which calls the
operator's `evaluate` handler; the diagnostic names the handler and the
error's message. Throw to refuse a node whose arguments the handler cannot
express as library operators. A `CancellationError` is not a decline: it
stops the compilation. A handler that returns text, or that calls the
`compile` callback, also makes the compilation decline.
Before 0.194.0 a handler could return the code of the target as a string;
write the same computation as an expression of library operators instead.
The operator-definition fields `compileHelpers` and `compileShippable` were
removed with it.

```js
const ce = new ComputeEngine();
ce.declare('i', 'real');

const def = ce.lookupDefinition('At');
def.operator.compile = (args, _compile, { language }) => {
  if (args.length !== 2) return undefined;
  // Read at the floor of the index; a position below 1 has no element.
  return ce.function('At', [
    args[0],
    ce.function('Max', [ce.function('Floor', [args[1]]), 0]),
  ]);
};

const f = compile(ce.box(['At', ['List', 10, 20, 30], 'i']));
f.run({ i: 2.9 });  // ➔ 20
f.run({ i: 0.5 });  // ➔ NaN
```

The handler changes the compiled code only: `evaluate()` of `At([10, 20,
30], 2.9)` is still `NaN`. A handler on a control-flow head (`If`, `Sum`,
`Product`, `Block`, `Function`, `Loop`, …) is ignored, except on `Which`. A
handler can be called more than once for one node in one compilation: it
must be a pure function of its operands and context for the duration of a
`compile()` call.

## The GLSL and Interval Targets

### Compiling to Different Targets

Use the `to` option to specify the target language:

```javascript
import { parse, compile } from '@cortex-js/compute-engine';

const expr = parse("x^2 + y^2");

// Compile to JavaScript (default)
const jsResult = compile(expr);
console.log(jsResult.run({ x: 3, y: 4 })); // → 25

// Compile to GLSL
const glslResult = compile(expr, { to: 'glsl' });
console.log(glslResult.code); // → ((x * x) + (y * y))
```

### What the GLSL Target Compiles: `canCompile()`

A shader draws pixels, in 32-bit floats, on each frame. The `glsl` target
compiles:

- **Values**: real numbers, integers, booleans, complex numbers (a `vec2`),
  points and vectors of 2 to 4 real components, constant lists, and list
  inputs whose type gives a length (`list<number^1600>`). A list input is a
  uniform array, or a texture with the `storage` option (below). A list of
  points of a stated length is an array of vectors: `[(x, y), (y, x)]` is
  `vec2[2](vec2(x, y), vec2(y, x))`, and an input of type
  `list<tuple<real, real>^3>` is a `vec2[3]` uniform. Every free symbol has
  one of these types, declared or inferred from its use.
- **Operations**: arithmetic, the elementary and special functions of the
  shader library, the parts of a complex number, comparisons and logic on
  numbers and booleans, `If` and `Which` when every branch has the same type.
  An `If` with no else branch gives `NaN` where its condition is false.
- **Sums and indexing**: `Sum` and `Product` over integer ranges (their
  bounds can read an input), and `At` with an integer index on a list or a
  point. A scalar reduction can also read a filtered list of stated length.
  For `A: list<real^24>`, `Sum(Filter(A, x => x > threshold))` scans `A` and
  adds each element for which the pure predicate holds.
  `Count(A, x => x > threshold)` counts the same matches in one loop.
  You can also use `Length` or `IsEmpty` on the filtered list.
  For fixed-length numeric lists, `Any`, `All`, `Contains` and `Element`
  can also count matches. They may scan the entire list.
  A scalar reduction
  also accepts a one-clause comprehension over a provably small integer
  range, such as `Min([Sin(i) for i in 2 * Range(0, Ceil(t/4))])` with
  `t: real<0..5>`. An `At` of a pure `Map` or `ListJoin` of stated length
  can read its real element directly.
- **List operators** of a list whose length is stated or a point: `First`,
  `Second`, `Third`, `Last`, `Count`, `IsEmpty`, `Rest`, `Most`, `Reverse`,
  `Take` and `Drop` (with a constant count), `RotateLeft`, `RotateRight`,
  `Mean`, `Dot`, `Norm`, `ArgMax`, `ArgMin`, `MaxBy` and `MinBy` (with or
  without a key function), and `Cross` of two vectors of three components.
- **Functions**: calls of user functions and bounded direct recurrences.
  A recurrence with a fixed-shape numeric result can lower to a loop when
  its base case is at zero, its step reads one predecessor at depth one
  less and keeps all other arguments, and each call has a provable integer
  depth of at most 64.
- **Work done when compiling**: constant folding and derivatives with a
  closed form.

Random draws, matrices (other than a list of rows of 2 to 4 numbers, an
array of vectors), `Integrate`, `Median`, `Sort`, `Ordering`, `Unique`,
lists whose length is known only at run time, lists of colors,
`ColorToString`, a list local changed element by element, general comprehensions,
symbolic operations, strings, dictionaries, function values and general
recursion decline on `glsl`.

`canCompile(expr, options)` tells whether `compile(expr, options)` gives
code. It takes the options of `compile()` and answers `{ ok: true }` (with
`shippable` on `javascript`), or `{ ok: false, diagnostic }` with the diagnostic of the
decline that `compile()` gives. It runs the whole compilation, so it costs as
much as `compile()`. It never throws. On `javascript` and `interval-js` it
answers in the same way.

`canCompile` is also exported by the main package, beside `compile`, where
it takes a LaTeX string, a MathJSON expression or an expression, as the
free function `compile` does:

```javascript
import { canCompile } from '@cortex-js/compute-engine';

canCompile('\\sin(x) + x^2', { to: 'glsl' });
// ➔ { ok: true }
```

```javascript
import { ComputeEngine } from '@cortex-js/compute-engine';
import { compile, canCompile } from '@cortex-js/compute-engine/compile';

const ce = new ComputeEngine();

canCompile(ce.parse('\\sin(x) + x^2'), { to: 'glsl' });
// ➔ { ok: true }

ce.declare('x', 'real');
canCompile(ce.box(['Add', ['Random'], 'x']), { to: 'glsl' });
// ➔ { ok: false, diagnostic: {
//      code: 'outside-profile', kind: 'capability',
//      message: "Could not compile: Random: Random on glsl",
//      operator: 'Random', … } }
```

An input with no type is the cause of many declines, and a declaration
repairs it. The bound `n` of this sum has no type:

```javascript
canCompile(ce.parse('0.03\\sum_{k=0}^{n}kx'), { to: 'glsl' }).diagnostic.message;
// ➔ "Could not compile: the input `n` has no type (`unknown` or `any`).
//    Declare the type of each input, for example with
//    `ce.declare(\"n\", \"real\")`."

ce.declare('n', 'integer');
canCompile(ce.parse('0.03\\sum_{k=0}^{n}kx'), { to: 'glsl' });
// ➔ { ok: true }
```

A user function is a shader function, which the code calls:

```javascript
ce.declare('z', 'complex');
ce.assign('sq', ce.box(['Function', ['Power', 'u', 2], 'u']));

const r = compile(ce.box(['sq', 'x']), { to: 'glsl' });
r.code;
// ➔ "float v4 = _fn_ir_u0_sq(x);\nreturn v4;"
r.preamble;
// ➔ "float _fn_ir_u0_sq(float v1) {\n  return (v1 * v1);\n}"
```

A parameter with no declared type takes the type of its argument. A call
with an argument of another type declines:

```javascript
canCompile(ce.box(['Add', ['sq', 'x'], ['Real', ['sq', 'z']]]), { to: 'glsl' })
  .diagnostic;
// ➔ { code: 'lane-mismatch', kind: 'correctness',
//     message: "Could not compile: z: an argument of `sq` that is not `real`",
//     value: 'z' }
```

A parameter whose type is a list with no length, as the engine infers it
from the `At` reads of the body, takes the type of its argument the same
way: a list of 2 to 4 numbers, or a point, gives a `vecN` parameter.

```javascript
ce.declare('y', 'real');
ce.declare('d', '(list<number>, list<number>) -> number');
ce.assign('d', ce.box(['Function',
  ['Add', ['Multiply', ['At', 'a', 1], ['At', 'b', 1]],
          ['Multiply', ['At', 'a', 2], ['At', 'b', 2]]],
  'a', 'b']));

compile(ce.parse('d([x, y], [1, 2])'), { to: 'glsl' }).code;
// ➔ "float v17 = _fn_ir_u0_d(vec2(x, y), vec2(1.0, 2.0));\nreturn v17;"
```

A call of a user function with a list of 2 to 4 reals has the value that
the interpreter gives. A parameter with no declared type takes the list
whole; when every use of it in the body works element by element, as
`Mod(u, 1)` does, the shader code calls the function on each component, and
so does a parameter declared `broadcastable<real>`. Otherwise the list binds
its parameter whole, as a `vec2` to `vec4`:

```javascript
ce.assign('f', ce.box(['Function', ['Mod', 'u', 1], 'u']));
compile(ce.box(['f', ['List', ['Negate', 'x'], ['Negate', 'y']]]), { to: 'glsl' })
  .code;
// ➔ "float v11 = _fn_ir_u0_f((-x));\nfloat v14 = _fn_ir_u0_f((-y));\nreturn vec2(v11, v14);"

ce.assign('R', ce.box(['Function',
  ['List',
    ['Sum', ['Multiply', 'V', ['List', ['Cos', 't'], ['Negate', ['Sin', 't']]]]],
    ['Sum', ['Multiply', 'V', ['List', ['Sin', 't'], ['Cos', 't']]]]],
  'V', 't']));
compile(ce.box(['R', ['List', 'x', 'y'], 0.5]), { to: 'glsl' }).code;
// ➔ "vec2 v28 = _fn_ir_u0_R(vec2(x, y), 0.5);\nreturn v28;"
```

For an expression that does not compile, `compile()` to `glsl` declines with
the same diagnostic: `success` is `false` and `run()` uses the interpreter,
or, with `fallback: false`, it throws an error with the message.

```javascript
const r = compile(ce.parse('\\int_0^x \\sin(t)\\,dt'), { to: 'glsl' });
r.success;           // ➔ false
r.diagnostic.code;   // ➔ "outside-profile"
```

The answer depends only on the expression, the options and the declarations
that the expression reaches (the types of its symbols, the definitions of the
functions it calls). A program can keep it until one of those declarations
changes.

**A limit on the loops of a shader.** A shader cannot throw, and a loop with
a large bound can stop the GPU long enough for the browser to lose the WebGL
context. The code of `compile()` to `glsl` compares the number of passes of
a loop with a limit before the loop runs. Over the limit, the loop does not
run and the value is `NaN`. The limit is the `iterationBudget` option,
10,000 by default. With `iterationBudget: 100`, `\sum_{k=1}^{n} kx`
compiles to:

```glsl
float v13;
if (((n - 1.0) < 100.0)) {
  float v11 = 0.0;
  int v6_hi = int(clamp(n, -1073741824.0, 1073741824.0));
  for (int v6_i = int(clamp(1.0, -1073741824.0, 1073741824.0)); v6_i <= v6_hi; v6_i++) {
    float v6 = float(v6_i);
    v11 = (v11 + (v6 * x));
  }
  v13 = v11;
} else {
  v13 = uintBitsToFloat(0x7fc00000u);
}
return v13;
```

### Lists in Shader Storage: the `storage` Option

On the `glsl` target, a free symbol that holds a list of numbers is by
default a shader array of a fixed length (`uniform float S[1600];`), which you
declare and fill. The `storage` option says where the values of a list live
instead, per symbol name. The option is checked on every target, but only the
shader target uses it: an unknown
kind, or a name that is not a free symbol of the expression, throws an error.

A free symbol whose type gives no length (`list<number>`, `list`,
`set<number>`, `matrix`) has no shader declaration, so a compilation that
reads it declines and falls back to the interpreter. Declare the length in
the type (`list<number^8>`).

| Kind | Targets | The list | Reads |
| :--- | :--- | :--- | :--- |
| `'sampler2D'` | `glsl` | A fixed length (`list<number^1600>`), in a single-channel float texture that you declare and upload | `At(S, i)` |

A user-defined function that receives a list input of the expression as an
argument takes the uniform array or the texture as a parameter:

```javascript
ce.declare('H', 'list<number^1600>');
ce.declare('g', '(list<real>, real) -> real');
ce.assign('g', ce.box(['Function', ['Multiply', ['At', 'L', 1600], 'x'], 'L', 'x']));
const r = compile(ce.box(['g', 'H', 'x']), {
  to: 'glsl',
  storage: { H: 'sampler2D' },
});
// r.code: "float v7 = _fn_ir_u0_g(H, x);\nreturn v7;"
// r.preamble holds:
// float _fn_ir_u0_g(sampler2D v2, float v3) {
//   return (v3 * _gpu_ir_texel(v2, int(1599.0)));
// }
```

### Mutable Arrays in a Shader

A GLSL program reads a [mutable array](/compute-engine/guides/types/#mutable-arrays)
that is an input: a symbol declared with an array type and no value, or a
name of the `inputs` option. `["At", "A", "i"]` and `["Length", "A"]`
compile. A fragment shader cannot store to a cell, so a store declines.

```javascript
ce.declare('A', 'array<integer<0..255>>');
ce.declare('i', 'integer');
const r = compile(ce.box(['At', 'A', 'i']), { to: 'glsl' });

r.code;
// ➔ "float v2 = (i == floor(i) && i != 0.0 && abs(i) <= float(A_count) ? _gpu_ir_cell_u(A, i > 0.0 ? int(i) - 1 : A_count + int(i)) : uintBitsToFloat(0x7fc00000u));\nreturn v2;"
r.freeSymbolTypes.A.lowered;  // ➔ "highp usampler2D"
r.freeSymbolTypes.A.count;    // ➔ "A_count"
```

The host program binds two uniforms for the array `A`:

- A sampler named `A`. Its texture holds one cell in each texel, row by row
  from texel (0, 0), with no filtering. The shader reads the width of the
  texture, so the host chooses it and pads the last row.
- An `int` named `A_count`, the number of cells.

The sampler type and the texture format follow the cell type:

| Cells | Sampler (`lowered`) | Texture format |
| :--- | :--- | :--- |
| Unsigned integers (`integer<0..255>`, `integer<0..65535>`) | `highp usampler2D` | `R8UI`, `R16UI`, `R32UI` |
| Signed integers (`integer<-128..127>`) | `highp isampler2D` | `R8I`, `R16I`, `R32I` |
| `real` | `highp sampler2D` | `R32F` (upload a `Float32Array`) |
| A tuple of four bytes | `highp usampler2D` | `RGBA8UI` |
| `color` | `highp usampler2D` | `RGBA8UI` |

A value of a named pixel type (a declared tuple of four bytes) is a `vec4`
in the shader: a cell that the program reads, the constructor, a parameter
and the result of a user function. So one pixel function compiles to
JavaScript and to GLSL:

```javascript
executeEpsil(ce, `type alias Byte = integer<0..255>
type Pixel = tuple<r: Byte, g: Byte, b: Byte, a: Byte>
function dim(p: Pixel) -> Pixel { Pixel(p.r, p.g, p.b, 128) }`);
ce.declare('src', 'array<Pixel>');
ce.declare('i', 'integer');

const r = compile(ce.box(['dim', ['At', 'src', 'i']]), { to: 'glsl' });
r.preamble;  // holds: vec4 _fn_ir_u0_dim(vec4 v3) { return vec4(v3[int(0.0)], v3[int(1.0)], v3[int(2.0)], 128.0); }
r.code;
// ➔ "vec4 v2 = (i == floor(i) && i != 0.0 && abs(i) <= float(src_count) ? _gpu_ir_cell4_u(src, i > 0.0 ? int(i) - 1 : src_count + int(i)) : vec4(uintBitsToFloat(0x7fc00000u)));\nvec4 v12 = _fn_ir_u0_dim(v2);\nreturn v12;"
```

Two pixels of the same type compare with `==`
(`["Equal", ["At", "src", "i"], ["Pixel", 255, 255, 255, 255]]`). A pixel
and a plain tuple are never equal, so `src[i] == (255, 255, 255, 255)`
declines.

The same holds for every named tuple type of two to four `real` or `integer`
fields, with no array involved: a value of the type is a `vec2`, a `vec3` or
a `vec4`.

```javascript
executeEpsil(ce, `type Point = tuple<x: real, y: real>
function mid(a: Point, b: Point) -> Point {
  Point((a.x + b.x) / 2, (a.y + b.y) / 2)
}`);
ce.declare('x', 'real');
ce.declare('y', 'real');

const m = compile(
  ce.box(['Field', ['mid', ['Point', 'x', 'y'], ['Point', 'y', 'x']], "'x'"]),
  { to: 'glsl' });
m.preamble;  // holds: vec2 _fn_ir_u0_mid(vec2 v4, vec2 v5) { … }
m.code;
// ➔ "vec2 v18 = _fn_ir_u0_mid(vec2(x, y), vec2(y, x));\nreturn v18[int(0.0)];"
```

A host input declared with a named tuple type uses one vector uniform.
Supply its components in the order of the fields in the declaration.

```javascript
ce.declare('p', 'Point');
const readX = compile(ce.box(['Field', 'p', "'x'"]), { to: 'glsl' });
readX.code;                       // ➔ "p[int(0.0)]"
readX.freeSymbolTypes.p.type;      // ➔ "Point"
readX.freeSymbolTypes.p.lowered;   // ➔ "vec2"
```

GLSL supports named tuple types with two to four real or integer fields.

A named tuple whose fields are numbers and arrays, such as a raster, is an
input too. Declare it with no value, or name it in `inputs`; its value is
never put in the code, even for a constant, since its cells change after the
compilation. Each number field is a `float` uniform named
`<name>_<field>`, and each array field is a sampler of that name with its
count. A function that takes the record receives the fields as separate
arguments.

```javascript
executeEpsil(ce, `type alias Byte = integer<0..255>
type Pixel = tuple<r: Byte, g: Byte, b: Byte, a: Byte>
type Raster = tuple<width: integer, height: integer, pixels: array<Pixel>>
function get(r: Raster, x: integer, y: integer) -> Pixel {
  if x < 0 or y < 0 or x >= r.width or y >= r.height { Pixel(0, 0, 0, 0) }
  else { r.pixels[y * r.width + x + 1] }
}`);
ce.declare('board', 'Raster');
ce.declare('x', 'integer');
ce.declare('y', 'integer');

const r = compile(ce.box(['get', 'board', 'x', 'y']), { to: 'glsl' });
r.code;
// ➔ "vec4 v30 = _fn_ir_u0_get(board_width, board_height, board_pixels, board_pixels_count, x, y);\nreturn v30;"
r.freeSymbolTypes.board.fields.width;
// ➔ { name: "board_width", lowered: "float" }
r.freeSymbolTypes.board.fields.pixels;
// ➔ { name: "board_pixels", lowered: "highp usampler2D", count: "board_pixels_count" }
```

Bind every field, read or not. A new raster of the same type is a new binding
of the same uniforms, with no new compilation. With
`storage: { 'board.pixels': 'sampler2D' }` the pixels are read from a
normalized `RGBA8` texture. The record needs at least one array field. A
store to it, the whole record as a result and `Equal` of two records decline.

A read of a tuple cell is one texel fetch and gives a `vec4`. With
`storage: { A: 'sampler2D' }`, cells stored in a `Uint8Array` (bytes, or a
tuple of four bytes) are read from a normalized texture (`R8` or `RGBA8`)
instead; the values are still 0 to 255.

A read of a `color` cell (`array<color>`) is one texel fetch and gives a
`vec4` of sRGB channels from 0 to 1: the texel divided by 255 from an
`RGBA8UI` texture, or the texel as it is from a normalized `RGBA8` texture
(`storage: { A: 'sampler2D' }`).

A read follows the rule of `At`: the first cell is 1, a negative index counts
from the end, and an index that is 0, not an integer or out of range gives
`NaN`.

On GLSL a number is a 32-bit float, so integer cells must have a declared
range within -16,777,216 to 16,777,216 (`array<integer<0..4294967295>>`
declines), and an array can have at most 16,777,216 cells.

### Inputs That a User Function Reads

A user-defined function is a shader function at file scope. When its body
reads an input of the expression, the shader function takes that input as a
parameter, and each call passes it:

```javascript
ce.declare('x', 'real');
ce.parse('g(u) := u + x').evaluate();
const r = compile(ce.parse('g(1)'), { to: 'glsl' });
// r.code: "float v5 = _fn_ir_u0_g(1.0, x);\nreturn v5;"
// r.preamble:
// float _fn_ir_u0_g(float v1, float v2) {
//   return (v1 + v2);
// }
```

So the code also works inside a function of your own, such as
`float userFn(float x, float y) { … }`, where `x` is a parameter and not a
uniform. The option `callerLocals`, which was needed for this before
0.194.0, is accepted and ignored. A call of such a function at a place where a local or
a parameter of the same name hides the input declines: with
`h(x) := g(x) \cdot y`, `h(3)` declines.

### Interval Arithmetic

The `interval-js` target is designed for reliable function plotting. It
operates on intervals `[lo, hi]` rather
than point values, providing guaranteed enclosures of the true result and
detecting singularities. The guarantee holds for compiled code: a program that
`interval-js` does not compile is evaluated by the interpreter
(`success: false`), which gives a point only at a point input and only when
the value is exactly a double, and otherwise `entire` (`'maybe'` for a
boolean).

#### Why Interval Arithmetic?

Standard plotting approaches sample functions at regular intervals, which can:
- Miss features (spikes between sample points)
- Create aliasing (high-frequency oscillations appear as lower frequencies)
- Produce wild line segments at singularities (like `tan(π/2)`)
- Render discontinuities as vertical lines

Interval arithmetic addresses these by:
- Returning wide intervals when uncertainty is high (triggers refinement)
- Explicitly detecting division by zero and other singularities
- Indicating when function domains are restricted

#### JavaScript Interval Target (`interval-js`)

```javascript
import { compile } from '@cortex-js/compute-engine';

const f = compile("\\sin(x) / x", { to: 'interval-js' });

// Call with interval inputs
const value = f.run({ x: { lo: -0.1, hi: 0.1 } });
console.log(value);
// → { kind: 'singular' }  // Division by interval containing zero
```

The function accepts an object where keys are variable names and values are
`Interval` objects with `lo` and `hi` properties.

A lambda expression compiles to a function of its arguments, as on the
`javascript` target (`calling: 'lambda'`). Each argument is a number (a point
interval) or an `Interval`:

```javascript
const g = compile("(x, y) \\mapsto x^2 + y", { to: 'interval-js' });
g.run({ lo: 1, hi: 2 }, 0.5);
// → { kind: 'interval', value: { lo: 1.5, hi: 4.5 } }
```

Such a function takes only its arguments, so a lambda whose body reads another
variable (`x \mapsto a x`) does not compile (`success: false`), also with the
name in `inputs`, and it has no `broadcast()`.

**When a program does not compile.** A program that the target does not
compile declines: with the default `fallback`, the result has
`success: false`, the reason in `error` and its code in `diagnostic.code`
(`'outside-profile'`, `'untyped-input'`, `'unsupported-mode'`, …), and a
`run` that evaluates with the interpreter; with `fallback: false` the
compilation throws a `CompileDeclineError`. A `mode` other than `'strict'`
and a `vars` entry that is not a read of the inputs object (`'_.c'`)
decline. An input with no declared type whose inferred type is a number
(`x` in `\Gamma(x)` is `complex | infinity`) is read as a real interval, since
every value the host passes is one: `\Gamma(x)` compiles, and its
`freeSymbolTypes.x` is
`{ type: 'complex | infinity', lowered: 'interval', provenance: 'inferred' }`.
An input declared `complex` declines.

```javascript
const s = compile('\\zeta(x)', { to: 'interval-js' });
s.success;               // → false
s.diagnostic.code;       // → 'outside-profile'
s.run({ x: { lo: 0.2, hi: 0.4 } });
// → { kind: 'entire' }
```

#### Result Types

The compiled function returns an `IntervalResult` discriminated union:

| Kind | Meaning | Example |
|------|---------|---------|
| `interval` | Normal result with bounds | `sin([0, π])` → `{ kind: 'interval', value: { lo: 0, hi: 1 } }` |
| `empty` | No valid output values | `sqrt([-2, -1])` → `{ kind: 'empty' }` |
| `entire` | Result spans all reals | Division with mixed signs near zero |
| `singular` | Contains a pole/asymptote | `1 / [-1, 1]` → `{ kind: 'singular' }` |
| `partial` | Partially valid domain | `sqrt([-1, 4])` → `{ kind: 'partial', value: { lo: 0, hi: 2 }, domainClipped: 'lo' }` |

#### Examples

```javascript
import { compile } from '@cortex-js/compute-engine';

// Simple function - normal result
const sinResult = compile('\\sin(x)', { to: 'interval-js' });
sinResult.run({ x: { lo: 0, hi: Math.PI } });
// → { kind: 'interval', value: { lo: 0, hi: 1 } }

// Singularity detection
const recipResult = compile('1/x', { to: 'interval-js' });
recipResult.run({ x: { lo: -1, hi: 1 } });
// → { kind: 'singular' }

// Partial domain
const sqrtResult = compile('\\sqrt{x}', { to: 'interval-js' });
sqrtResult.run({ x: { lo: -1, hi: 4 } });
// → { kind: 'partial', value: { lo: 0, hi: 2 }, domainClipped: 'lo' }

// Multi-variable expressions
const fnResult = compile('x^2 + y', { to: 'interval-js' });
fnResult.run({ x: { lo: 1, hi: 2 }, y: { lo: 0, hi: 0.5 } });
// → { kind: 'interval', value: { lo: 1, hi: 4.5 } }
```

#### Many Cells at Once

`result.broadcast()` evaluates an `interval-js` function over an array of
cells in one call and encodes each result as a `lo, hi, kind` triple, and
`result.broadcastAsync()` runs the batch on a worker pool. See *Evaluating
Many Points at Once* and *Worker Threads* above.

#### Plotting Integration

The interval results enable adaptive plotting algorithms:

```javascript
function shouldSubdivide(result, tolerance) {
  switch (result.kind) {
    case 'singular':
    case 'entire':
      return true;  // Always refine near singularities
    case 'interval':
    case 'partial':
      return (result.value.hi - result.value.lo) > tolerance;
    case 'empty':
      return false;  // Nothing to plot
  }
}
```


## Performance Benchmarks

### JavaScript Benchmarks

To measure the performance of compiled code, the project includes a benchmark script:

**JavaScript Benchmarks** (Node.js):
```bash
npm run test compute-engine/compile-performance
```

### Expected Results

The benchmarks test the same mathematical expressions across different targets:

| Target | Performance | Use Case |
|--------|------------|----------|
| **JavaScript Compiled** | 40-2900x faster than eval | CPU computation, real-time calculations |
| **GLSL** | Massively parallel on GPU | Graphics, WebGL shaders |

**Key Insights**:
- JavaScript compilation is excellent for single-threaded CPU performance
- GLSL enables GPU parallelism for millions of simultaneous operations

## Limitations

**Errors in a result.** Default JavaScript can compile a final `if`
with a literal error code in one branch. For example, a function
ending in `if x < 0 { RuntimeError("negative") } else { 2*x }` returns
8 for 4 and throws an `Error` with message `negative` for −1. This
works when the host receives the result directly. If Epsil code needs
to inspect the error or include it in a list, compilation declines.

**Precision:** Compiled functions use machine-precision (64-bit) floating-point
arithmetic only. Arbitrary-precision and symbolic calculations are not available.
Rounding can change the outcome of an exact zero test. For example, a
tiny residual in polynomial division can make a repeated factor disappear.
Use the interpreter when an algorithm depends on exact cancellation.

The weights `1/6`, `1/3`, `1/3` and `1/6` add to exactly 1, but the sum of the
four floats does not. Where an approximate answer is enough, compare with a
tolerance:

```js
const w = [1/6, 1/3, 1/3, 1/6];
ce.declare('w', 'list<real>');

compile(ce.expr(['Equal', ['Sum', 'w'], 1])).run({ w });
// ➔ false (the interpreter gives True for the exact fractions)

compile(
  ce.expr(['Less', ['Abs', ['Subtract', ['Sum', 'w'], 1]], 1e-9])
).run({ w });
// ➔ true
```

**Complex numbers:** The JavaScript target supports complex arithmetic when the
expression involves complex-valued operands (e.g., `i`, complex-typed symbols).
Complex results are returned as `{ re, im }` objects. See
[Complex Numbers](#complex-numbers) for details and
[Result Convention](#result-convention): a real value is a plain `number`, so `typeof v === 'number' ? v : NaN` projects to the reals.

**Unsupported functions:** Most standard mathematical functions are supported,
but some cannot be compiled. When compilation fails, `compile()` returns a
`CompilationResult` with `success` set to `false`.

By default, a fallback `run` function based on the CE's numerical evaluator is
provided so the expression still produces a result (at lower performance). Set
`{ fallback: false }` to throw instead.

```live
// import { compile, parse } from '@cortex-js/compute-engine';
function compileOrEvaluate(latex) {
  const result = compile(latex);
  if (result.success) {
    return result.run() + " (compiled)";
  } else {
    const evaluated = parse(latex).N();
    return evaluated.numericValue + " (evaluated)";
  }
}

// `compile()` can handle this expression
console.log(compileOrEvaluate("\\frac{\\sqrt{5}+1}{2}"));

// `compile()` cannot handle `Expand`, so it falls back
// and we use numerical evaluation with expr.N()
console.log(compileOrEvaluate("\\operatorname{Expand}((x+1)^2)"));
```

**A limit compiles when it reads no input.** `Limit(t ↦ sin(t)/t, 0)` compiles
to its value, `1`, computed when the expression is compiled. A limit at a point
that is an input, or of a body that reads an input, declines: the interpreter
computes a symbolic limit at each point first, which compiled code does not.
`ND(f, x)` of a function literal compiles to JavaScript, with the numeric
derivative that `.N()` computes.
JavaScript can also evaluate `Apply(Derivative(f, k), x)` numerically when
symbolic differentiation leaves the entire derivative unevaluated. This
requires a literal order of 1, 2 or 3 and a pure real function of one real
variable. For a large third derivative, even the first derivative must
remain unevaluated to qualify for this fallback.

**Target coverage varies.** Not every function that compiles to JavaScript also
compiles to GLSL or interval-js. The interval-js target covers the
arithmetic, the elementary functions (roots, exponentials, logarithms,
trigonometric and hyperbolic functions and their inverses), `Abs`, `Floor`,
`Factorial`, `Gamma`, `Erf`, `Erfc`, `Sinc`, `FresnelS`, `FresnelC`,
`LambertW` of one operand (the principal branch), `Chop`
(with a constant tolerance: `Chop(x)` takes the engine's tolerance at compile
time), `Argument` of a real and `EvaluateAt` of a function literal, and of the
list operators `First`, `Second`, `Third`, `Last`, `Count`,
`IsEmpty`, `Rest`, `Most`, `Reverse`, `Take`, `Drop`, `RotateLeft`,
`RotateRight`, `Mean`, `Dot`, `Norm` and `Cross`. `Rest`, `Most`, `Take` and `Drop`
need an input of a stated length (`list<real^3>`) and a constant count;
`Reverse`, the rotations and `Mean` also take a list of any length; `Median`,
`Sort`, `Ordering`, `Unique`, `ArgMax`, `ArgMin`, `MaxBy` and `MinBy` decline there. An input with no declared type is read as a real, so `\Gamma(x)`
compiles with `x` undeclared; an input declared `complex` declines. `Zeta`,
`BesselJ`, `Digamma` and complex values decline. On each target,
`canCompile()` tells whether an expression compiles; see
[What the GLSL Target Compiles](#what-the-glsl-target-compiles-cancompile)
for the GLSL target.

When a target fails, callers should fall back to a more capable target (e.g.,
GLSL → JavaScript, interval-js → JavaScript).
