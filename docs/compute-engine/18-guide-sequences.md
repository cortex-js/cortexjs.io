---
title: Sequences
description: Define sequences by formula or recurrence, evaluate indexed terms and work with more than one index.
slug: /compute-engine/guides/sequences/
---

<Intro>
Mathematical sequences like the Fibonacci numbers, arithmetic progressions, or
Pascal's triangle can be defined declaratively using recurrence relations.
The Compute Engine provides tools to define, evaluate, and analyze sequences.
</Intro>

Sequences are defined by specifying:
- **Base cases**: Initial values that anchor the sequence
- **Recurrence relation**: A formula expressing each term in terms of previous terms

Once defined, sequences can be evaluated at any index, used in summations and
products, and even compared against the Online Encyclopedia of Integer Sequences (OEIS).

## Defining Sequences

There are two ways to define sequences: using the `declareSequence()` method
or using LaTeX assignment notation.

### Using declareSequence()

The `declareSequence()` method provides a structured way to define sequences:

```javascript
// Fibonacci sequence: F_n = F_{n-1} + F_{n-2}
ce.declareSequence('F', {
  base: { 0: 0, 1: 1 },
  recurrence: 'F_{n-1} + F_{n-2}',
});

ce.parse('F_{10}').evaluate();
// ➔ 55

ce.parse('F_{20}').evaluate();
// ➔ 6765
```

#### Options

The `declareSequence()` method accepts the following options:

| Option | Type | Description |
|:-------|:-----|:------------|
| `base` | `Record<number, number>` | Initial values as index → value pairs |
| `recurrence` | `string \| Expression` | The recurrence formula |
| `variable` | `string` | Index variable name (default: `'n'`) |
| `memoize` | `boolean` | Enable caching of computed values (default: `true`) |
| `domain` | `{ min?: number, max?: number }` | Valid index range |

#### Examples

**Arithmetic sequence** (adding a constant):

```javascript
ce.declareSequence('A', {
  base: { 0: 1 },
  recurrence: 'A_{n-1} + 2',
});

ce.parse('A_{5}').evaluate();
// ➔ 11  (1, 3, 5, 7, 9, 11)
```

**Geometric sequence** (multiplying by a constant):

```javascript
ce.declareSequence('G', {
  base: { 0: 1 },
  recurrence: '2 \\cdot G_{n-1}',
});

ce.parse('G_{5}').evaluate();
// ➔ 32  (1, 2, 4, 8, 16, 32)
```

**Factorial via recurrence**:

```javascript
ce.declareSequence('H', {
  base: { 0: 1 },
  recurrence: 'n \\cdot H_{n-1}',
});

ce.parse('H_{5}').evaluate();
// ➔ 120
```

### Using LaTeX Assignment Notation

Sequences can also be defined naturally using LaTeX assignment syntax:

```javascript
// Define the first terms
ce.parse('F_0 := 0').evaluate();
ce.parse('F_1 := 1').evaluate();

// Define recurrence
ce.parse('F_n := F_{n-1} + F_{n-2}').evaluate();

// Use the sequence
ce.parse('F_{10}').evaluate();
// ➔ 55
```

While `F` is not a sequence, `F_0 := 0` defines the name `F_0`, as
`x_1 := 5` defines `x_1`: the assignment gives `0`, and `F_0 + F_1` gives `1`.
The recurrence then makes the names `F_0`, `F_1`, … of its scope its base
cases.

Base cases and the recurrence can be defined in any order. The sequence becomes
usable once all necessary components are present. After the recurrence, a term
such as `L_0 := 1` is a base case of the sequence.

```javascript
// Define recurrence first
ce.parse('L_n := L_{n-1} + 2').evaluate();

// Then add base case
ce.parse('L_0 := 1').evaluate();

// Now it works
ce.parse('L_{5}').evaluate();
// ➔ 11
```

What a subscripted target `b_s := v` defines depends on the base `b` in the
scope of the assignment:

- `b` is a sequence of the scope, or has a recurrence that waits for its base
  cases there: `b_0 := v` is a base case.
- `b` is a function of the scope that has a definition (`f(x) := x^2`; a
  declaration such as `ce.declare('f', { signature: '(number) -> number' })`
  is not one, so `f_3` is then a name): `f_3` reads `f(3)`, also in `\sum_{n=1}^{3} f_n`, and `f_3 := 7` is the
  error `assignment-to-function-value`. `f_n := 3n` defines `f` again. A
  parameter or an index spelled `f_0` is the name `f_0`, not `f(0)`:
  `g(a, f_0) := a - f_0`, then `g(5, 2)` gives `3`. A group in parentheses
  after `f_3` is a factor when `f(3)` is a number: with `f(x) := x^2`,
  `f_3(2)` gives `18`. It is an argument when `f(3)` is a function.
- `b` is a list of the scope: the error `assignment-to-list-element`. Write
  `b[2] := v` to change an element.
- Otherwise, when the subscript is a symbol that the value uses, the
  assignment defines a function (`f_n := 2n + 1`, then `f_3` gives `7`) or a
  sequence (`F_n := F_{n-1} + F_{n-2}`). In every other case, `b_s` is a name:
  `x_1 := 5`, then `x_1 + 1` gives `6`. A base of an enclosing scope or of the
  library does not count, and a name `b_s` that is already declared or
  assigned keeps its meaning.

The left side of a recurrence can have a shifted index `n + k` or `n - k`,
with `k` an integer. The definition is then read for the index `n`, with
`n - k` for `n` in the value: `x_{n+1} := 2 x_n` is `x_n := 2 x_{n-1}`.

```javascript
ce.parse('x_0 := 1').evaluate();
ce.parse('x_{n+1} := 2 x_n').evaluate();
ce.parse('x_{5}').evaluate();
// ➔ 32
```

A shifted index that the value does not use, as in `g_{n+1} := 5`, is the
error `invalid-sequence-subscript`. After the definitions above, any other
expression of the index on the left, such as `x_{2n} := 3`, is the same error.

## Using Sequences

### Evaluation

Subscripted sequence symbols evaluate to their computed values:

```javascript
ce.declareSequence('F', {
  base: { 0: 0, 1: 1 },
  recurrence: 'F_{n-1} + F_{n-2}',
});

// Single value
ce.parse('F_{10}').evaluate();
// ➔ 55

// In expressions
ce.parse('F_{10} + F_{5}').evaluate();
// ➔ 60

// Symbolic subscripts stay symbolic
ce.parse('F_k').evaluate();
// ➔ F_k (unevaluated)
```

A term is returned also when it is not a single number: an exact expression,
or a term with a free symbol. `.N()` gives a float.

```javascript
ce.declareSequence('B', {
  base: { 0: 1 },
  recurrence: '\\pi B_{n-1} / n',
});
ce.parse('B_{10}').evaluate();
// ➔ 1/3628800 · π^10
ce.parse('B_{10}').N();
// ➔ 0.0258068913900140600126

ce.declareSequence('a', {
  base: { 0: 1 },
  recurrence: 'a_{n-1} + \\sqrt{2}',
});
ce.parse('a_{10}').evaluate();
// ➔ 1 + 10√2

ce.declareSequence('c', {
  base: { 0: 1 },
  recurrence: 'x c_{n-1} + 1',
});
ce.parse('c_{3}').evaluate();
// ➔ x(x(x + 1) + 1) + 1
```

A term with more than 250 nodes, or whose type is not a number, stays
unevaluated. A memoized term is computed again when a symbol that the
recurrence or a base case reads changes: after `ce.assign('x', 2)`, `c_3` is
`15`, and after `ce.assign('x', 3)` it is `40`.

A large index is computed without a deep recursion: the lower terms are
computed on demand, so `F_{2000}` of the Fibonacci recurrence gives its 418
digits on a new engine. A read that needs more than 100,000 new terms is
declined and the subscript stays unevaluated. The terms that earlier reads
computed are kept, so a read of a lower index first makes a later read of a
higher index possible. An index that is not a safe integer (`F_{10^{20}}`)
stays unevaluated.

### Sum and Product

Sequences work with `Sum` and `Product`:

```javascript
// Sum of first 11 Fibonacci numbers
ce.parse('\\sum_{k=0}^{10} F_k').evaluate();
// ➔ 143

// Product of sequence terms
ce.parse('\\prod_{k=1}^{5} A_k').evaluate();
```

### Generating Terms

Use `getSequenceTerms()` to generate a list of terms:

```javascript
ce.declareSequence('F', {
  base: { 0: 0, 1: 1 },
  recurrence: 'F_{n-1} + F_{n-2}',
});

ce.getSequenceTerms('F', 0, 10);
// ➔ [0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55]

// With step parameter (every other term)
ce.getSequenceTerms('F', 0, 10, 2);
// ➔ [0, 1, 3, 8, 21, 55]
```

`getSequenceTerms()` returns the exact terms, also when they are not single
numbers. It returns `undefined` when a term in the range has no value, or when
a term is not a number.

```javascript
ce.declareSequence('a', {
  base: { 0: 1 },
  recurrence: 'a_{n-1} + \\sqrt{2}',
});

ce.getSequenceTerms('a', 0, 3);
// ➔ [1, 1 + √2, 1 + 2√2, 1 + 3√2]
```

## Custom Evaluation with subscriptEvaluate

For sequences that don't fit a simple recurrence pattern, use `subscriptEvaluate`
to define a custom evaluation function:

```javascript
// Define a sequence with custom evaluation logic
ce.declare('P', {
  subscriptEvaluate: (subscript, { engine }) => {
    const n = subscript.re;
    if (!Number.isInteger(n) || n < 0) return undefined;

    // Return nth prime number
    return engine.number(getNthPrime(n));
  },
});

ce.parse('P_{5}').evaluate();
// ➔ 11 (the 5th prime)

ce.parse('P_k').evaluate();
// ➔ P_k (stays symbolic when subscript is not numeric)
```

When `subscriptEvaluate` returns `undefined`, the expression stays symbolic.

Subscripted expressions with `subscriptEvaluate` have type `number` and can
participate in arithmetic:

```javascript
ce.parse('P_{5} + P_{3}').evaluate();
// ➔ 16 (11 + 5)
```

## Multi-Index Sequences

Sequences can have multiple indices, useful for structures like Pascal's triangle
or grid-based recurrences:

```javascript
// Pascal's Triangle: P_{n,k} = P_{n-1,k-1} + P_{n-1,k}
ce.declareSequence('P', {
  variables: ['n', 'k'],
  base: { 'n,0': 1, 'n,n': 1 },  // Pattern-based base cases
  recurrence: 'P_{n-1,k-1} + P_{n-1,k}',
  domain: { n: { min: 0 }, k: { min: 0 } },
  constraints: 'k <= n',
});

ce.parse('P_{5,2}').evaluate();
// ➔ 10

ce.parse('P_{10,5}').evaluate();
// ➔ 252
```

### Multi-Index Options

| Option | Type | Description |
|:-------|:-----|:------------|
| `variables` | `string[]` | Names of index variables (e.g., `['n', 'k']`) |
| `base` | `Record<string, number>` | Pattern-based base cases |
| `constraints` | `string` | Constraint expression (e.g., `'k <= n'`) |

### Pattern-Based Base Cases

Base case keys support patterns:

| Pattern | Matches |
|:--------|:--------|
| `'0,0'` | Only (0, 0) |
| `'n,0'` | Any (n, 0) - first column |
| `'n,n'` | Any (n, n) - diagonal |
| `'0,k'` | Any (0, k) - first row |

Exact matches take priority over patterns.

## Sequence Introspection

### Checking Sequence Status

Use `getSequenceStatus()` to check if a sequence definition is complete:

```javascript
ce.parse('F_n := F_{n-1} + F_{n-2}').evaluate();
ce.getSequenceStatus('F');
// ➔ { status: 'pending', hasBase: false, hasRecurrence: true, baseIndices: [], variable: 'n' }

ce.parse('F_0 := 0').evaluate();
ce.parse('F_1 := 1').evaluate();
ce.getSequenceStatus('F');
// ➔ { status: 'complete', hasBase: true, hasRecurrence: true, baseIndices: [0, 1], variable: 'n' }

ce.getSequenceStatus('x');
// ➔ { status: 'not-a-sequence', hasBase: false, hasRecurrence: false }
```

### Sequence Information

```javascript
// Get sequence details
ce.getSequence('F');
// ➔ { name: 'F', variable: 'n', baseIndices: [0, 1], memoize: true, cacheSize: 5 }

// List all defined sequences
ce.listSequences();
// ➔ ['F', 'A', 'H']

// Check if a symbol is a sequence
ce.isSequence('F');
// ➔ true

ce.isSequence('x');
// ➔ false
```

### Cache Management

Sequences with `memoize: true` (the default) cache computed values:

```javascript
// View cached values
ce.getSequenceCache('F');
// ➔ Map { 2 => 1, 3 => 2, 4 => 3, ... }

// Clear cache for a specific sequence
ce.clearSequenceCache('F');

// Clear all sequence caches
ce.clearSequenceCache();
```

`getSequenceCache()` returns the exact terms only, with the index as the key.
The terms that `.N()` computes are kept apart, one set for each precision, and
`clearSequenceCache()` clears them too. On a new engine, `F_6.N()` leaves the
exact cache empty, and `F_6.evaluate()` fills it with the terms `F_2` … `F_6`.

## Interpreting Elliptical Notation

Mathematical writing routinely uses an ellipsis to abbreviate a sum or product:
$$1 + 2 + \dots + n$$ or $$2 \cdot 4 \cdot \dots \cdot 2n$$. The Compute Engine
parses such expressions faithfully but does **not** guess what they mean: a
sum or product containing an ellipsis is an inert notational object (see
[Elliptical Notation](/compute-engine/guides/latex-syntax/#elliptical-notation)),
returned unchanged by `evaluate()`.

The `Interpret` operator turns that notation into a formal `Sum` or `Product`:

```javascript
ce.parse('\\operatorname{Interpret}(1 + 2 + \\dots + n)').evaluate();
// ➔ \sum_{k=1}^{n} k

ce.parse('\\operatorname{Interpret}(2 \\cdot 4 \\cdot \\dots \\cdot 2n)').evaluate();
// ➔ \prod_{k=1}^{n} 2k

// A numeric anchor resolves to a concrete bound
ce.parse('\\operatorname{Interpret}(1 + 2 + \\dots + 100)').evaluate().N();
// ➔ 5050
```

Interpretation is an explicit **opt-in**: a plain `evaluate()` never guesses. The
gate is deliberately strict — an ambiguous or unproven pattern is returned
unchanged rather than interpreted incorrectly.

### Recognizers

`Interpret` tries a series of recognizers, in order, against the sample terms
before the ellipsis and the single anchor after it:

- **Arithmetic progression** — the samples share a constant difference
  $d \neq 0$. The general term is $t(k) = s_1 + (k-1)d$. The anchor must place
  the upper bound on an integer, so `1 + 3 + \dots + 2n` (whose even anchor does
  not belong to the odd progression) stays inert.
- **Polynomial** — successive finite differences identify a polynomial general
  term:

  ```javascript
  ce.parse('\\operatorname{Interpret}(1 + 4 + 9 + 16 + \\dots + n^2)').evaluate();
  // ➔ \sum_{k=1}^{n} k^2

  ce.parse('\\operatorname{Interpret}(1 + 4 + 9 + \\dots + 100)').evaluate().N();
  // ➔ 385
  ```

- **Geometric** — the samples share a constant exact ratio $r$:

  ```javascript
  ce.parse('\\operatorname{Interpret}(1 + 2 + 4 + \\dots + 2^n)').evaluate();
  // ➔ \sum_{k=1}^{n+1} 2^{k-1}
  ```

- **Linear recurrence** — a Berlekamp–Massey pass finds the minimal
  constant-coefficient recurrence (order $\geq 2$) behind the samples, obtains a
  verified closed form through `RSolve`, and resolves a numeric anchor by
  iterating the recurrence exactly:

  ```javascript
  ce.parse('\\operatorname{Interpret}(1 + 1 + 2 + 3 + 5 + 8 + \\dots + 55)').evaluate();
  // ➔ \sum_{k=1}^{10} \operatorname{Fibonacci}(k)   (evaluates to 143)
  ```

Each recognizer applies an **evidence discipline** that guards against
overfitting: a degree-$g$ polynomial needs its constant difference row witnessed
twice (or one fewer sample when the anchor structurally confirms the term), and
an order-$L$ recurrence needs $2L+1$ samples (or $2L$ with a confirming anchor).
Because three samples fit *any* quadratic, `1 + 2 + 4 + \dots + m` stays
untouched; primes and factorials likewise. A candidate closed form is verified
against every sample before it is trusted. Anything the gate cannot prove is
returned unchanged.

## OEIS Integration

The Compute Engine can look up sequences in the
[Online Encyclopedia of Integer Sequences (OEIS)](https://oeis.org/).

### Looking Up Sequences

```javascript
// Look up a sequence by its terms
const results = await ce.lookupOEIS([0, 1, 1, 2, 3, 5, 8, 13]);
// ➔ [{ id: 'A000045', name: 'Fibonacci numbers', terms: [...], url: '...' }]
```

### Verifying Your Sequences

Check if your defined sequence matches a known OEIS sequence:

```javascript
ce.declareSequence('F', {
  base: { 0: 0, 1: 1 },
  recurrence: 'F_{n-1} + F_{n-2}',
});

const result = await ce.checkSequenceOEIS('F', 10);
// ➔ {
//     matches: [{ id: 'A000045', name: 'Fibonacci numbers', ... }],
//     terms: [0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55]
//   }
```

:::info[Note]
OEIS lookups require network access to oeis.org.
:::

## Text Subscripts

For descriptive subscript names, use `\text{}` in LaTeX:

```javascript
ce.parse('x_{\\text{max}}');
// ➔ symbol "x_max"

ce.parse('v_{\\text{initial}}');
// ➔ symbol "v_initial"
```

This creates a single symbol with the text as part of its name.

## Type-Aware Subscripts

When a symbol is declared as a collection type, subscripts automatically
convert to `At()` indexing operations:

```javascript
ce.declare('v', 'list<number>');
ce.parse('v_n');
// ➔ ["At", "v", "n"]

ce.parse('v_{n+1}');
// ➔ ["At", "v", ["Add", "n", 1]]

ce.parse('v_{i,j}');
// ➔ ["At", "v", ["Tuple", "i", "j"]]
```

The type of the resulting expression is inferred from the collection's element
type, allowing subscripted elements to be used in arithmetic.

<ReadMore path="/compute-engine/reference/collections/" >
Read more about **Collections** and the `At` function <Icon name="chevron-right-bold" />
</ReadMore>
