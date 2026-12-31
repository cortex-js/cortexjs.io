---
title: Logic and First-Order Logic
description: Build Boolean expressions, work with quantifiers and convert logical formulas to normal forms.
slug: /compute-engine/guides/logic/
---

This guide covers working with logical expressions and First-Order Logic (FOL)
in the Compute Engine. You'll learn how to parse, manipulate, evaluate, and
transform Boolean and quantified expressions.

## Boolean Expressions

### Basic Logical Operators

The Compute Engine supports standard logical operators:

```js example
const ce = new ComputeEngine();

// Conjunction (AND)
ce.parse('p \\land q');           // → ["And", "p", "q"]

// Disjunction (OR)
ce.parse('p \\lor q');            // → ["Or", "p", "q"]

// Negation (NOT)
ce.parse('\\lnot p');             // → ["Not", "p"]

// Implication (multiple notations supported)
ce.parse('p \\implies q');        // → ["Implies", "p", "q"]
ce.parse('p \\Rightarrow q');     // → ["Implies", "p", "q"]
ce.parse('p \\rightarrow q');     // → ["Implies", "p", "q"]

// Equivalence (biconditional, multiple notations)
ce.parse('p \\iff q');            // → ["Equivalent", "p", "q"]
ce.parse('p \\Leftrightarrow q'); // → ["Equivalent", "p", "q"]
ce.parse('p \\leftrightarrow q'); // → ["Equivalent", "p", "q"]
```

**Note:** `\to` is reserved for function/set mapping notation (e.g., `f: A \to B`)
and parses as `To`, not `Implies`.

**Note:** `\equiv` is *not* a spelling of `Equivalent`: it parses as
[`IdenticallyEqual`](/compute-engine/reference/core/#identicallyequal), the
mathematical identity operator. Use `\iff` or `\Leftrightarrow` for a
biconditional. (Over boolean operands the two agree, since two propositions are
identically equal exactly when they are equivalent.)

### Additional Operators

The Compute Engine also supports exclusive OR, NAND, and NOR:

```js example
// Exclusive OR (XOR)
ce.parse('p \\veebar q');         // → ["Xor", "p", "q"]

// NAND (Not AND)
ce.parse('p \\barwedge q');       // → ["Nand", "p", "q"]
```

These operators support any number of arguments:

```js example
// N-ary XOR: true when an odd number of arguments are true
ce.expr(['Xor', 'True', 'True', 'True']).evaluate();   // → True (3 is odd)
ce.expr(['Xor', 'True', 'True', 'False']).evaluate();  // → False (2 is even)

// N-ary NAND: NOT(AND(a, b, c, ...))
ce.expr(['Nand', 'True', 'True', 'False']).evaluate(); // → True

// N-ary NOR: NOT(OR(a, b, c, ...))
ce.expr(['Nor', 'False', 'False', 'False']).evaluate(); // → True
```

### Operator Precedence

Logical operators are designed to work naturally with comparison operators.
Comparisons bind tighter than logical operators, so you can write compound
conditions without parentheses:

```js example
// Comparisons bind tighter than Or
ce.parse('x = 1 \\lor y = 2');
// → ["Or", ["Equal", "x", 1], ["Equal", "y", 2]]

// And binds tighter than Or
ce.parse('a \\land b \\lor c');
// → ["Or", ["And", "a", "b"], "c"]

// Or binds tighter than Implies
ce.parse('p \\lor q \\implies r');
// → ["Implies", ["Or", "p", "q"], "r"]
```

**Important:** `Not` (`\lnot`, `\neg`) has very high precedence and only applies
to the immediately following atom. This matches standard mathematical convention:

```js example
// \lnot only applies to p, not the whole expression
ce.parse('\\lnot p \\land q');
// → ["And", ["Not", "p"], "q"]

// Use parentheses to negate compound expressions
ce.parse('\\lnot(p \\land q)');
// → ["Not", ["And", "p", "q"]]

// Similarly for comparisons
ce.parse('\\lnot x = 1');
// → ["Equal", ["Not", "x"], 1]  -- probably not what you want!

ce.parse('\\lnot(x = 1)');
// → ["Not", ["Equal", "x", 1]]  -- correct way to negate a comparison
```

### Evaluating Boolean Expressions

Boolean expressions with concrete `True`/`False` values evaluate to their
logical result:

```js example
ce.expr(['And', 'True', 'False']).evaluate();     // → False
ce.expr(['Or', 'True', 'False']).evaluate();      // → True
ce.expr(['Not', 'False']).evaluate();             // → True
ce.expr(['Implies', 'True', 'False']).evaluate(); // → False
ce.expr(['Implies', 'False', 'True']).evaluate(); // → True
ce.expr(['Xor', 'True', 'False']).evaluate();     // → True
ce.expr(['Nand', 'True', 'True']).evaluate();     // → False
ce.expr(['Nor', 'False', 'False']).evaluate();    // → True
```

### Short-Circuit Evaluation

`And` and `Or` evaluate their operands **left to right, in the order
written**, and stop at the first operand that decides the result: `And` stops
at the first `False`, `Or` at the first `True`. The remaining operands are
never evaluated — no side effect, error, or random draw is produced by them.
This is the behavior of `&&` and `||` in most programming languages, and it
is what a guard relies on:

```js example
// The out-of-range read never happens: `i <= 3` is False, so `And` stops.
ce.assign('xs', ce.expr(['List', 1, 2, 3]));
ce.assign('i', 5);
ce.expr(['And', ['LessEqual', 'i', 3], ['Greater', ['At', 'xs', 'i'], 0]])
  .evaluate();
// → False
```

Because the written order is meaningful, `And` and `Or` are **not** sorted at
canonicalization: `["And", "q", "p"]` stays `["And", "q", "p"]`. Nested
conjunctions/disjunctions are still flattened (`And(And(a, b), c)` →
`And(a, b, c)`), which preserves the order. Symbolic simplifications
(duplicate removal, `A ∧ ¬A → False`, absorption) are unaffected — they do
not depend on operand order.

**Element-wise applications are the exception.** When an operand is a
collection (by type — a list literal, a symbol bound to a list, or a call
declared to return a `list<boolean>`), the conjunction or disjunction is
applied cell by cell and the result is a list; every operand is then evaluated
once, left to right, and there is no per-cell short-circuit. A comparison of two
lists can be one boolean: with `v` the list `[3]`, `v == [1, 2]` is `False`, and it
stops the evaluation of an `And`.

```js example
ce.expr(['And', 'False', ['List', 'True', 'False']]).evaluate();
// → ["List", "False", "False"]
```

An operand that evaluates to an error, or to a value that is not a boolean, does
not stop the evaluation: an operand after it can still decide the result. When no
operand decides, the result is the error of the first operand that failed.

An operand after the one that decides is **dead code**: it is not evaluated, and an
error inside it never reaches the value.

```js example
ce.expr(['And', 'False', ['Divide', 'x']]).evaluate();
// → "False"    — the malformed operand is never reached

ce.expr(['And', ['Divide', 'x'], 'False']).evaluate();
// → "False"    — the second operand decides

ce.expr(['And', ['Divide', 'x'], 'True']).evaluate();
// → Error      — no operand decides
```

The same applies to an operand whose value is not a boolean:

```js example
ce.declare('g', { signature: '(any) -> any', evaluate: ([x]) => x });
ce.expr(['And', 'True', ['g', 5]]).evaluate();
// → Error      — `incompatible-type`: expected `boolean`

ce.expr(['And', ['g', 5], 'False']).evaluate();
// → "False"
```

Only *evaluation* skips the operand — the boxed expression still carries the
diagnostic, so nothing is lost to a tool that walks the expression.

`Nand`, `Nor` and `Implies` short-circuit the same way: `Nand` stops at the
first `False` (result `True`), `Nor` at the first `True` (result `False`), and
`Implies` does not evaluate its consequent when the antecedent is `False`.
`Xor` and `Equivalent` cannot short-circuit — every operand affects the
result — so every operand is evaluated. Chained comparisons are conjunctions
of their adjacent pairs and short-circuit too: in `Less(a, b, c)` (`a < b < c`)
the operand `c` is not evaluated once `a < b` is `False`.
Equality chains follow the same rule. `Equal(1, 1, 2)` compares adjacent
values and returns `False`. Epsil writes this as `1 == 1 == 2`.

Comparisons evaluate operands left to right. This includes `Greater` and
`GreaterEqual`. The engine can reverse a pure comparison into `Less` or
`LessEqual`. When the order can affect a result, it keeps the operands
in their written order. A bounded collection with effects finishes before
the comparison reads the next operand.

### Absent and undefined values

Logic in the Compute Engine has two values. A comparison is `True` or
`False`. A comparison with an operand that has no value — `NaN`, the absent
value `Missing`, a pole such as `1/0`, or a complex number in an ordered
comparison — is `False`. `NotEqual` is the negation of `Equal`, so it is
`True` there. A connective reads an absent operand as `False`, and an `If` or
a `Which` whose condition is absent takes its next branch:

```js example
ce.expr(['Greater', 'Missing', 0]).evaluate();          // → "False"
ce.expr(['Not', ['Greater', 'Missing', 0]]).evaluate();  // → "True"
ce.expr(['NotEqual', 'Missing', 0]).evaluate();          // → "True"
ce.expr(['If', 'Missing', 1, 2]).evaluate();             // → 2
```

A comparison of free symbols, such as `x < 1` with no value for `x`, is not
decided: it stays unevaluated.

## First-Order Logic

First-Order Logic extends propositional logic with quantifiers and predicates,
allowing you to make statements about objects in a domain.

### Predicates

In FOL, predicates are functions that return Boolean values. They are typically
written as uppercase letters followed by arguments.

**Inside quantifier scopes**, predicates are wrapped in a `Predicate` expression
to distinguish them from regular function applications:

```js example
ce.parse('\\forall x, P(x)');
// → ["ForAll", "x", ["Predicate", "P", "x"]]

ce.parse('\\exists x, Q(x, y)');
// → ["Exists", "x", ["Predicate", "Q", "x", "y"]]
```

**Outside quantifier scopes**, single uppercase letters followed by parentheses
are parsed as regular function applications to maintain backward compatibility:

```js example
ce.parse('P(x)');           // → ["P", "x"]
ce.parse('Q(a, b)');        // → ["Q", "a", "b"]
```

For multi-letter predicate names, declare them explicitly:

```js example
ce.declare('Loves', { signature: '(value, value) -> boolean' });
ce.parse('Loves(x, y)');    // → ["Loves", "x", "y"]
```

This applies to the library functions `D` and `N` too: outside a quantifier
scope they parse as their function equivalents, so they behave as expected:
- `D(f, x)` parses as the derivative function `["D", ...]`
- `N(\sqrt{10})` parses as the numeric evaluation function `["N", ["Sqrt", 10]]`

Inside a quantifier scope, these names are wrapped as predicates like any other
single uppercase letter (e.g. `\forall x, D(x)` →
`["ForAll", "x", ["Predicate", "D", "x"]]`).

### Quantifiers

The Compute Engine supports universal and existential quantifiers:

```js example
// Universal quantifier: "for all x"
ce.parse('\\forall x, P(x)');
// → ["ForAll", "x", ["Predicate", "P", "x"]]

// Existential quantifier: "there exists x"
ce.parse('\\exists x, P(x)');
// → ["Exists", "x", ["Predicate", "P", "x"]]

// Unique existential: "there exists exactly one x"
ce.parse('\\exists! x, P(x)');
// → ["ExistsUnique", "x", ["Predicate", "P", "x"]]
```

Negated quantifiers are also supported: `NotForAll` and `NotExists`.

Quantifiers can also specify a domain using set membership:

```js example
ce.parse('\\forall x \\in \\R, x^2 \\geq 0');
// → ["ForAll", ["Element", "x", "RealNumbers"], ["LessEqual", 0, ["Power", "x", 2]]]
```

A spacing command (`\,`, `\:`, `\;`, `\enskip`, `\enspace`, `\quad` or
`\qquad`) after the variable or the condition separates it from the body, as a
comma does:

```js example
ce.parse('\\forall x \\in \\R\\; x^2 \\geq 0');
// → ["ForAll", ["Element", "x", "RealNumbers"], ["LessEqual", 0, ["Power", "x", 2]]]
```

When the condition has a spacing command of its own, the wider space is the
separator: in `\forall x \ge 2\,\pi\; \sin x \le 1` the condition is
`x \ge 2\pi`.

### Quantifier Scope

By default, quantifiers use **tight binding** following standard FOL conventions.
The scope extends only to the immediately following formula:

```js example
ce.parse('\\forall x. P(x) \\implies Q(x)');
// Parses as: (∀x. P(x)) → Q(x)
// → ["Implies", ["ForAll", "x", ["Predicate", "P", "x"]], ["Q", "x"]]
```

Note that `P(x)` inside the quantifier becomes `["Predicate", "P", "x"]`, while
`Q(x)` outside the quantifier scope becomes `["Q", "x"]`.

Use parentheses to extend the quantifier's scope:

```js example
ce.parse('\\forall x. (P(x) \\implies Q(x))');
// Parses as: ∀x. (P(x) → Q(x))
// → ["ForAll", "x", ["Delimiter", ["Implies", ["Predicate", "P", "x"], ["Predicate", "Q", "x"]]]]
```

You can change this behavior with the `quantifierScope` option:

```js example
// Loose binding - scope extends to end of expression
ce.parse('\\forall x. P(x) \\implies Q(x)', { quantifierScope: 'loose' });
// → ["ForAll", "x", ["Implies", ["Predicate", "P", "x"], ["Predicate", "Q", "x"]]]
```

## Evaluating Quantifiers

Quantifiers can be evaluated to Boolean values when the bound variable is
constrained to a finite domain.

### Finite Domain Evaluation

Specify a finite domain using `Element` with a `Set`, `List`, `Range`, or
`Interval`, or with a call whose value is a finite collection, such as
`["Sort", ["List", 3, 2, 1]]` or `["Take", ["List", 5, 3, 8, 1], 2]`, or with a
variable that holds a finite collection.

A list of two integers that is written in the `Element` expression is a range:
`["Element", "x", ["List", 1, 5]]` gives `x` the values 1, 2, 3, 4 and 5. When a
variable holds the list `[1, 5]`, `x` takes the values 1 and 5 only.

```js example
// Universal: all elements satisfy the predicate
ce.expr(['ForAll',
  ['Element', 'x', ['Set', 1, 2, 3]],
  ['Greater', 'x', 0]
]).evaluate();
// → True (1 > 0, 2 > 0, 3 > 0 all hold)

// Existential: at least one element satisfies the predicate
ce.expr(['Exists',
  ['Element', 'x', ['Set', 1, 2, 3]],
  ['Greater', 'x', 2]
]).evaluate();
// → True (3 > 2 holds)

// Unique existential: exactly one element satisfies the predicate
ce.expr(['ExistsUnique',
  ['Element', 'x', ['Set', 1, 2, 3]],
  ['Equal', 'x', 2]
]).evaluate();
// → True (only 2 equals 2)
```

### Using Range Domains

For integer ranges, use `Range`:

```js example
// All integers from 1 to 100 are positive
ce.expr(['ForAll',
  ['Element', 'n', ['Range', 1, 100]],
  ['Greater', 'n', 0]
]).evaluate();
// → True

// Some integer from 1 to 10 is a perfect square greater than 5
ce.expr(['Exists',
  ['Element', 'n', ['Range', 1, 10]],
  ['And', ['Greater', 'n', 5], ['Equal', ['Sqrt', 'n'], ['Floor', ['Sqrt', 'n']]]]
]).evaluate();
// → True (9 is a perfect square > 5)
```

### Nested Quantifiers

A nested quantifier is evaluated once for each value of the variable of the
outer quantifier. When both quantifiers are of the same kind, this checks every
pair of the Cartesian product of their domains:

```js example
// For all pairs (x, y) in {1,2} × {1,2}: x + y > 0
ce.expr(['ForAll', ['Element', 'x', ['Set', 1, 2]],
  ['ForAll', ['Element', 'y', ['Set', 1, 2]],
    ['Greater', ['Add', 'x', 'y'], 0]
  ]
]).evaluate();
// → True (checks all 4 pairs: (1,1), (1,2), (2,1), (2,2))

// There exist x, y in {1,2,3} such that x + y = 5
ce.expr(['Exists', ['Element', 'x', ['Set', 1, 2, 3]],
  ['Exists', ['Element', 'y', ['Set', 1, 2, 3]],
    ['Equal', ['Add', 'x', 'y'], 5]
  ]
]).evaluate();
// → True (x=2, y=3 or x=3, y=2)
```

When the quantifiers are of different kinds, their order matters:

```js example
// For each x in {1,2,3}, there is a y in {1,2,3,4} with y > x
ce.expr(['ForAll', ['Element', 'x', ['Set', 1, 2, 3]],
  ['Exists', ['Element', 'y', ['Set', 1, 2, 3, 4]],
    ['Greater', 'y', 'x']
  ]
]).evaluate();
// → True

// There is a y in {1,2,3} with y > x for each x in {1,2,3}
ce.expr(['Exists', ['Element', 'y', ['Set', 1, 2, 3]],
  ['ForAll', ['Element', 'x', ['Set', 1, 2, 3]],
    ['Greater', 'y', 'x']
  ]
]).evaluate();
// → False (no y is greater than 3)
```

### Symbolic Simplification

Quantifiers simplify automatically in certain cases:

```js example
// Constant body
ce.expr(['ForAll', 'x', 'True']).evaluate();   // → True
ce.expr(['ForAll', 'x', 'False']).evaluate();  // → False
ce.expr(['Exists', 'x', 'True']).evaluate();   // → True
ce.expr(['Exists', 'x', 'False']).evaluate();  // → False

// Body doesn't contain the quantified variable
ce.expr(['ForAll', 'x', ['Greater', 'y', 0]]).evaluate();
// → y > 0 (the quantifier is eliminated)
```

## Normal Forms

The Compute Engine can convert Boolean expressions to standard normal forms,
useful for automated reasoning and satisfiability checking.

### Conjunctive Normal Form (CNF)

CNF is a conjunction (AND) of disjunctions (OR) of literals:

```js example
// Convert (A ∧ B) ∨ C to CNF
ce.expr(['ToCNF', ['Or', ['And', 'A', 'B'], 'C']]).evaluate();
// → (A ∨ C) ∧ (B ∨ C)

// Convert implication to CNF
ce.expr(['ToCNF', ['Implies', 'A', 'B']]).evaluate();
// → ¬A ∨ B

// De Morgan's law is applied automatically
ce.expr(['ToCNF', ['Not', ['And', 'A', 'B']]]).evaluate();
// → ¬A ∨ ¬B
```

### Disjunctive Normal Form (DNF)

DNF is a disjunction (OR) of conjunctions (AND) of literals:

```js example
// Convert (A ∨ B) ∧ C to DNF
ce.expr(['ToDNF', ['And', ['Or', 'A', 'B'], 'C']]).evaluate();
// → (A ∧ C) ∨ (B ∧ C)

// De Morgan's law
ce.expr(['ToDNF', ['Not', ['Or', 'A', 'B']]]).evaluate();
// → ¬A ∧ ¬B
```

### How Conversion Works

The conversion process:
1. **Eliminate implications**: `A → B` becomes `¬A ∨ B`
2. **Eliminate equivalences**: `A ↔ B` becomes `(¬A ∨ B) ∧ (¬B ∨ A)`
3. **Push negations inward** (De Morgan's laws): `¬(A ∧ B)` becomes `¬A ∨ ¬B`
4. **Distribute** to get the target form:
   - For CNF: distribute OR over AND
   - For DNF: distribute AND over OR

## Practical Examples

### Validating Logical Arguments

Check if an argument is valid by verifying the conclusion follows from premises:

```js example
// Modus Ponens: If P → Q and P, then Q
// Check: for all truth values, (P → Q) ∧ P → Q is a tautology

ce.expr(['ForAll', ['Element', 'p', ['Set', 'True', 'False']],
  ['ForAll', ['Element', 'q', ['Set', 'True', 'False']],
    ['Implies',
      ['And', ['Implies', 'p', 'q'], 'p'],
      'q'
    ]
  ]
]).evaluate();
// → True (Modus Ponens is valid)
```

### Checking Properties Over Domains

Verify mathematical properties:

```js example
// Commutativity of addition for small integers
ce.expr(['ForAll', ['Element', 'a', ['Range', -5, 5]],
  ['ForAll', ['Element', 'b', ['Range', -5, 5]],
    ['Equal', ['Add', 'a', 'b'], ['Add', 'b', 'a']]
  ]
]).evaluate();
// → True

// Check if a function is injective over a domain
// f(x) = x² is not injective on {-2, -1, 0, 1, 2}
ce.expr(['Exists', ['Element', 'x', ['Set', -2, -1, 0, 1, 2]],
  ['Exists', ['Element', 'y', ['Set', -2, -1, 0, 1, 2]],
    ['And',
      ['NotEqual', 'x', 'y'],
      ['Equal', ['Square', 'x'], ['Square', 'y']]
    ]
  ]
]).evaluate();
// → True (x=-1, y=1 both give 1)
```

### Database-Style Queries

Use quantifiers for set-based queries:

```js example
// Define a "database" of people and their ages
const people = ['Set',
  ['List', 'Alice', 25],
  ['List', 'Bob', 30],
  ['List', 'Carol', 22]
];

// Check if someone is over 28
ce.expr(['Exists', ['Element', 'person', people],
  ['Greater', ['At', 'person', 2], 28]
]).evaluate();
// → True (Bob is 30)
```

## Satisfiability and Tautology Checking

The Compute Engine can check whether Boolean formulas are satisfiable (can be
made true) or are tautologies (always true).

### Satisfiability

Use `IsSatisfiable` to check if there exists an assignment of truth values that
makes the expression true:

```js example
// A contradiction is not satisfiable
ce.expr(['IsSatisfiable', ['And', 'A', ['Not', 'A']]]).evaluate();
// → False

// Most formulas are satisfiable
ce.expr(['IsSatisfiable', ['And', 'A', 'B']]).evaluate();
// → True (set A=True, B=True)

// A tautology is satisfiable
ce.expr(['IsSatisfiable', ['Or', 'A', ['Not', 'A']]]).evaluate();
// → True
```

`IsSatisfiable`, `IsTautology`, `TruthTable`, `PrimeImplicants`,
`PrimeImplicates`, `MinimalDNF` and `MinimalCNF` analyze a propositional
formula: `True`, `False`, symbols, and the connectives `And`, `Or`, `Not`,
`Implies`, `Equivalent`, `Xor`, `Nand` and `Nor`. Each symbol stands for a
truth value. A formula with another operand, such as a comparison or a
quantifier, stays unevaluated, because the symbols of that operand are not
truth values:

```js example
ce.expr(['IsSatisfiable', ['Greater', 'x', 0]]).evaluate();
// → ["IsSatisfiable", ["Less", 0, "x"]]
```

### Tautology Checking

Use `IsTautology` to check if an expression is true for all possible assignments:

```js example
// Law of excluded middle
ce.expr(['IsTautology', ['Or', 'A', ['Not', 'A']]]).evaluate();
// → True

// Double negation
ce.expr(['IsTautology', ['Equivalent', ['Not', ['Not', 'A']], 'A']]).evaluate();
// → True

// De Morgan's law
ce.expr(['IsTautology', ['Equivalent',
  ['Not', ['And', 'A', 'B']],
  ['Or', ['Not', 'A'], ['Not', 'B']]
]]).evaluate();
// → True

// Modus Ponens
ce.expr(['IsTautology', ['Implies',
  ['And', ['Implies', 'A', 'B'], 'A'],
  'B'
]]).evaluate();
// → True

// A simple conjunction is not a tautology
ce.expr(['IsTautology', ['And', 'A', 'B']]).evaluate();
// → False
```

## Truth Table Generation

Use `TruthTable` to generate a complete truth table for any Boolean expression:

```js example
// Truth table for AND
ce.expr(['TruthTable', ['And', 'A', 'B']]).evaluate();
// → [["A", "B", "Result"],
//    [False, False, False],
//    [False, True, False],
//    [True, False, False],
//    [True, True, True]]

// Truth table for implication
ce.expr(['TruthTable', ['Implies', 'P', 'Q']]).evaluate();
// → [["P", "Q", "Result"],
//    [False, False, True],
//    [False, True, True],
//    [True, False, False],
//    [True, True, True]]
```

Truth tables are limited to 10 variables (1024 rows) to prevent excessive output.

## Performance Considerations

- **Domain size**: Evaluation iterates through all domain elements. Keep domains
  under 1000 elements.
- **Nested quantifiers**: With n quantifiers over domains of size k, evaluation
  checks k^n combinations. Use sparingly.
- **Short-circuit evaluation**: `ForAll` stops at the first `False`, `Exists`
  stops at the first `True`.
- **Satisfiability/Tautology**: These check all 2^n truth assignments for n
  variables. Limited to 20 variables.

## See Also

- [Logic Reference](/compute-engine/reference/logic/) - Complete list of logic
  operators and their signatures
- [Sets Reference](/compute-engine/reference/sets/) - Working with sets and
  set operations
