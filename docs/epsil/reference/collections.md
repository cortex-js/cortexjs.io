---
title: Collections Reference
sidebar_label: Collections
slug: /reference/collections/
description: "The collections library of Epsil: every definition with its Epsil spelling, MathJSON name, signature, and full description."
hide_title: true
date: Last Modified
# GENERATED FILE — do not edit. The entries come from the library
# definitions (src/compute-engine/library/) as `epsil doc` describes them;
# the introduction comes from collections.intro.md when that file exists.
# Regenerate with `npm run doc` (scripts/build-library-reference.ts).
---
# Collections

A **collection** groups several elements into one value. This page lists
every operation on collections. This introduction gives the concepts you need
before you read the entries: the kinds of collection, indexed and non-indexed
collections, finite and infinite collections, lazy and eager collections, and
element types.

## Kinds of collection

| Kind         | Epsil literal          | Description                                                 |
| :----------- | :--------------------- | :---------------------------------------------------------- |
| list         | `[1, 2, 3]`            | Elements in order, read by index. Duplicates are allowed.  |
| set          | `set(1, 2, 3)`         | Unique elements, not in order.                              |
| tuple        | `(1, "a")`             | A fixed number of elements, each with its own type.         |
| dictionary   | `{"a": 1, "b": 2}` | Key-value pairs. The keys are strings.                      |
| range        | `1..10`                | Numbers from a start to an end, with an optional step.      |
| string       | `"hello"`              | The characters of the text, in order.                       |

A set removes duplicates and stores its elements in the canonical
order, so two sets with the same elements are written, printed and walked
alike. The empty set is `set()`, and the empty dictionary is `{}`:

```epsil
set(3, 1, 3, 2)
// ➔ Set(1, 2, 3)
```

Collections are **immutable**. An operation never changes a collection: it
returns a new one.

```epsil
let xs = [1, 2, 3]
let ys = append(xs, 4)
xs
// ➔ [1, 2, 3]
```

A string is a collection of its characters, so `length`, `reverse`, `sort`,
`filter` and most other operations apply to it. An operation that selects or
reorders the characters of a string (`reverse`, `take`, `sort`, `unique`,
`filter`) returns a string. An operation that transforms the elements (`map`,
`flatMap`, `scan`, `zip`) returns a list.

```epsil
reverse("stressed")
// ➔ "desserts"
```

```epsil
filter("banana", c => c != "a")
// ➔ "bnn"
```

## Indexed and non-indexed collections

An **indexed** collection has its elements in a fixed order, and you can read
an element by its position. Lists, tuples, ranges and strings are indexed.

A **non-indexed** collection has no positions. You can enumerate its elements
and test membership, but you cannot read an element by index. Sets and
dictionaries are non-indexed. You read a dictionary value by its key.

The first element has index `1`. A negative index counts from the end of a
finite collection: `-1` is the last element, `-2` the element before it.

```epsil
[2, 5, 7, 11][3]
// ➔ 7
```

```epsil
[2, 5, 7, 11][-3]
// ➔ 5
```

```epsil
{a: 1, b: 2}["b"]
// ➔ 2
```

An index that is out of range does not stop the program. It gives an absence
marker: `NaN` when the elements are numbers, `Missing` otherwise. See
[at](#at) for the details.

Membership works on every collection:

```epsil
3 in set(1, 2, 3)
// ➔ true
```

### Selecting elements

Use a predicate in brackets to keep the elements that pass a test. Each
`_` in the test denotes the same element. A named predicate or an explicit
function of one argument works too.

```epsil
[10, 20, 30, 40][_ > 20]
// ➔ [30, 40]
```

```epsil
(1..10)[isPrime]
// ➔ [2, 3, 5, 7]
```

A set tests membership. The input determines the order and duplicates.
An integer range still selects positions, and a list of booleans is a mask.

```epsil
[3, 4, 3][set(3, 5)]
// ➔ [3, 3]
```

Predicates and sets use [filter](#filter) on lists, ranges, strings and
sets. Filtering an infinite range stays lazy. A string yields a string.
Tuples, dictionaries and records do not accept these selectors.

```epsil
"banana"[_ != "a"]
// ➔ "bnn"
```

A comma applies the next selector to each retained row. A second pair
of brackets applies it to the result as a whole.

```epsil
let m = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
m[1..3, _ > 5]
// ➔ [[], [6], [7, 8, 9]]
```

### Spans

Omit the first position to start at the beginning, the last to continue
to the end, or both to keep every position. A negative bound counts
from the end. The last position is `-1`.

```epsil
let xs = [10, 20, 30, 40, 50, 60]
xs[-2..]
// ➔ [50, 60]
```

Write `by` after the endpoint to choose a nonzero integer step. The walk
includes the endpoint if it lands on it. A negative step with an omitted
start begins at the last position.

```epsil
let xs = [10, 20, 30, 40, 50, 60]
xs[2..6 by 2]
// ➔ [20, 40, 60]
```

```epsil
let xs = [10, 20, 30, 40, 50, 60]
xs[..1 by -1]
// ➔ [60, 50, 40, 30, 20, 10]
```

With **both bounds and no stride**, the expression inside the brackets
is an ordinary ascending range. So `xs[2..-1]` is empty, while
`xs[2..-1 by 1]` counts from the second position to the last, like
`xs[2..]`. To store a range with a step, write `Range(2, 6, 2)`.

A span keeps out-of-range positions as absent values. Use [slice](#slice)
to clip the selection instead. For an infinite input choose a bounded
prefix such as `(1..oo)[..4]` or use [drop](#drop) for a suffix.

```epsil
[10, 20, 30][..4]
// ➔ [10, 20, 30, NaN]
```

A comma selects within each retained row. Each row supplies its own
length when a bound counts from the end.

```epsil
let m = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
m[.., 2]
// ➔ [2, 5, 8]
```

When compiling to JavaScript, you can sum a suffix of a numeric list
with `xs[2..] |> sum` or a column of numeric pairs with
`pairs[.., 2] |> sum`. Both can run in one loop. A short row keeps its
place in a projected column and contributes `NaN` for a missing number.
For writes, see [Updating a selection](#updating-a-selection).

### Fields and projections

One string reads a field. On a sequence of records or dictionaries, the
same selector reads that field from every row in order.

```epsil-live
let rows = [{name: "Ada", age: 36}, {name: "Grace", age: 85}]
rows["name"]
// ➔ ["Ada", "Grace"]
```

A list of field names builds a dictionary in the requested order. On a
sequence the result has one dictionary per row.

```epsil-live
let rows = [{name: "Ada", age: 36}, {name: "Grace", age: 85}]
rows[["age", "name"]]
// ➔ [{"age": 36, "name": "Ada"}, {"age": 85, "name": "Grace"}]
```

Use distinct names. Keep positions and names in separate selectors.
A plain `[]` gathers zero positions. An empty `list<string>` selects no
fields and gives an empty dictionary for each row. A dictionary of
records is a dictionary, so a single string looks up a key in it.
A missing field keeps its place, with `NaN` for a numeric field and
`missing` otherwise.

JavaScript can compile a column or a nonempty list of literal field names
when the rows share a known dictionary layout. If you project a column
from a prefix such as `rows[..3]["name"]`, make sure there are enough rows.
A short prefix can cause a compilation decline or a run-time range error.

### Collections as pipe stages

A set tests a single value for membership. On a sequence it filters,
keeping repetitions and input order. A dictionary looks up a key or
a sequence of keys. Each string is one key.

```epsil-live
[3, 4, 3] |> set(3, 5)
// ➔ [3, 3]
```

```epsil-live
let prices = {pear: 2, apple: 3}
["pear", "kiwi"] |> prices
// ➔ [2, NaN]
```

JavaScript can combine a string set filter, a price lookup and a sum in
one pass. Filter out refunds before looking up the prices so a missing
price won't make the total `NaN`.

```epsil-live
let prices = {adult: 12, child: 6}
["child", "refund", "adult", "adult"][set("child", "adult")] |> prices |> sum
// ➔ 30
```

A nonempty dictionary of functions or a tuple of functions sends the
whole input to each branch. Write an explicit function such as
`xs => take(xs, 3)` when a branch needs more arguments. To look up a
function by its key, use `d[k]`.

```epsil-live
1..10 |> {low: min, high: max, total: sum}
// ➔ {"low": 1, "high": 10, "total": 55}
```

Branches run in order and stop at the first propagated error. A bounded
lazy input within the [materialization cap](#the-materialization-cap)
is listed once for all branches. A larger pure input can be read again
by each branch. For a source with effects, bound it and use `listFrom`
first if its size cannot be established.

### Reusable orderings

`by` describes how to order elements. Use the same ordering in a pipe,
in brackets, or as the second argument of `sort` or `ordering`. The
`ordering` function returns the original positions in sorted order.

```epsil
ordering([3, 1, 2], by(_))
// ➔ [2, 3, 1]
```

Each key has its own `_` for the current element. Epsil computes all
keys once per present element, left to right, in input order. The first
key that differs decides the order. Reverse one key with
`by(_.department, reverse(by(_.name)))` or reverse the whole ordering.

Reversing an ordering keeps ties in input order. Reversing the sorted
list also reverses the ties.

```epsil
let rows = [("Alice", 2), ("Bob", 1), ("Carol", 2)]
rows |> reverse(by(_[2]))
// ➔ [("Alice", 2), ("Carol", 2), ("Bob", 1)]
```

```epsil
let rows = [("Alice", 2), ("Bob", 1), ("Carol", 2)]
rows |> by(_[2]) |> reverse
// ➔ [("Carol", 2), ("Alice", 2), ("Bob", 1)]
```

A single two-argument function compares elements. A true result or a
negative number puts the first element first. To break ties with another
key, wrap the comparison in its own `by`. Missing elements always come
last. A `NaN` key also goes last in either direction.

```epsil
[3, NaN, 1] |> reverse(by(_))
// ➔ [3, 1, NaN]
```

To find the first element with the largest magnitude, reverse the
ordering and ask for `first`. The tie between `3` and `-3` goes to `3`.

```epsil
let xs = [3, -3, 2, -2]
let rank = by(abs(_))
xs |> reverse(rank) |> first
// ➔ 3
```

JavaScript can compile this example to one scan. It can also sort by
several pure numeric keys. For example, `xs |> by(abs(_), -_)`
puts the larger number first within each magnitude. Use the interpreter
for a two-argument comparison inside `by`.

### Updating a selection

A selection in the last bracket can update a mutable list or matrix.
Use a scalar to give every selected element the same value. Use a list
to give them different values in selection order.

```epsil-live
let xs = [3, -1, 4, -1, 5, -9]
xs[_ < 0] = 0
xs[[1, 3, 5]] = [10, 20, 30]
xs
// ➔ [10, 0, 20, 0, 30, 0]
```

An integer removes one level of nesting. A span, a list of positions,
a mask, a set or a predicate retains one. Match the replacement to
each retained level, including empty or uneven rows.

```epsil-live
let m = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
m[.., 2] = 0
m[1..2, 1..2] = [[1, 0], [0, 1]]
m
// ➔ [[1, 0, 3], [0, 1, 6], [7, 0, 9]]
```

Choose each destination once. On a three-element list, positions 1 and
-3 name the same element. Reading both is legal, writing both is an error.
The selectors run before the right-hand side, so `xs[[1, 2]] = xs[[2, 1]]`
swaps two old values. With `+=` or `-=` each predicate sees the old value
once. If a position, shape or value fails validation, no selected element
changes. If a callback or another task writes the target during the update,
that write stands and the selection update fails.

JavaScript can compile these updates on a local, flat list of numbers.
Use a list of positions, a span, a boolean mask or a pure predicate.
If the list comes from a lazy operation such as a map, use `listFrom`
before updating it. The following example reads both values before
writing either of them.

```epsil-live
let ys = [1, 2, 3]
ys[[1, 2]] = ys[[2, 1]]
ys
// ➔ [2, 1, 3]
```

Use the interpreter for matrix updates and set selectors in assignments.

Earlier brackets must select one position each. Use `m[.., 2]` to update
a column. A sorted value and a field projection are read-only.
See [parallel loops](/control-flow/#parallel-loops) for accumulation.

## Nested collections

The elements of a collection are its **top-level** elements. A matrix (a list
of lists) is a collection of rows. So `count` of a matrix is its number of
rows, and `first` is its first row:

```epsil
count([[2, 3, 4], [6, 7, 9]])
// ➔ 2
```

```epsil
first([[2, 3, 4], [6, 7, 9]])
// ➔ [2, 3, 4]
```

To read one entry of a nested collection, give one index per level:

```epsil
[[2, 3, 4], [6, 7, 9]][2, 3]
// ➔ 9
```

An index that is a list or a range selects several elements, and the indices
after it read each selected element. So a range of rows followed by a column
number is a column:

```epsil
[[2, 3, 4], [6, 7, 9]][1..2, 3]
// ➔ [4, 9]
```

The [Linear Algebra](/reference/linear-algebra/) page has the
operations on vectors, matrices and tensors.

## Finite and infinite collections

A collection can be **finite** (it has a definite number of elements) or
**infinite**. `1..oo` is the positive integers, and the number sets such as
`integers`, `realNumbers` and `primes` are infinite sets.

```epsil
count(1..oo)
// ➔ +oo
```

## Lazy and eager collections

An **eager** collection has all its elements computed when it is made. The
list, set, tuple and dictionary literals are eager.

A **lazy** collection computes an element only when something reads it. A
range, `map`, `filter`, `take`, a comprehension, `cycle`, `iterate` and
`repeat` make lazy collections. Because of this, you can work with an
infinite collection when you read only a finite part of it:

```epsil
1..oo |> filter(isPrime) |> take(10) |> listFrom
// ➔ [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]
```

Only the first ten primes are computed here. The elements of a lazy
collection are computed on the first read and kept, so a second read of the
same collection does not compute them again. The kept elements are computed
again when a value they depend on changes.

**To materialize** a lazy collection, that is to compute all its elements and
make an eager collection, use [listFrom](#listfrom) or [setFrom](#setfrom):

```epsil
listFrom(1..10)
// ➔ [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
```

`takeWhile` cuts an infinite collection where a predicate first fails:

```epsil
1..oo |> takeWhile(x => x^2 < 50) |> listFrom
// ➔ [1, 2, 3, 4, 5, 6, 7]
```

The end is searched up to a limit (see
[the materialization cap](#the-materialization-cap)). When the predicate holds
for every element up to it, the call stays unevaluated.

The console operation `print` shows up to 100 elements per list, including
ranges and nested lists. An ellipsis means more elements follow. When a
program returns an infinite collection, the command line shows a shorter
preview of its first elements.

```epsil
[x^2 for x in 1..oo]
// ➔ [1, 4, 9, 16, 25, …]
```

### Use a range, not a number set, as an infinite indexed source

`integers` and the other number sets are **sets**. They have no order and no
indexes. The operations that need an indexed collection (`at`, `take`,
`drop`, `first`, `second`, `third`, `last`, `rest`, `most`) reject them with
an `incompatible-type` error. `filter` keeps the kind of its source, so
`filter(integers, x => x > 0)` is a set too.

For an infinite source that you can index and take from, use `1..oo`. To test
membership in a number set, use `in`:

```epsil
(1..30)[_ in primes]
// ➔ [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]
```

### The materialization cap

The engine setting `maxCollectionSize` (default `10000`) limits how many
elements a lazy collection can have when the engine changes it into a list
by itself, for example to print or evaluate a result. Such an automatic
conversion of a pure collection keeps the lazy form when the list would be larger. You can still
read the elements one at a time, and operations such as `length` still work.
An explicit conversion with `listFrom` or `setFrom` does not check the
setting. For example, `listFrom(1..20000)` makes the whole list.

A bounded result with observable effects must fit, including nested rows.
An oversized result gives `collection-size-limit`. When the size is known
in advance, the engine checks it before running element callbacks. Otherwise
effects up to the point of overflow have already happened.

```epsil
repeat(7, 3)
// ➔ [7, 7, 7]
```

```epsil
repeat(7, 20000)
// ➔ Repeat(7, 20000)
```

```epsil
length(repeat(7, 20000))
// ➔ 20000
```

The cap applies only to materialization. An operation applied to each element
of a lazy collection (such as `+` over a range) is not limited by it.

A list literal with a spread, `join` and `append` count the elements that they
add to their longest list, not the elements of that list, which already
exist. So a loop that adds to a list, such as
`for k in 1..n { out = [...out, k] }`, keeps a list in `out` whatever its
length.

## Element types

The type of a collection includes the type of its elements: `list<integer>`,
`set<string>`, `tuple<integer, string>`, `dictionary<number>`. A dictionary
with a fixed set of known keys has a record type, such as
`record{x: integer}`. A list of numbers with a known length has a vector type,
such as `vector<integer^3>`.

```epsil
(type([1, 2, 3]), type(set(1, 2)), type((1, "a")), type({x: 1}))
// ➔ (TypeFrom("vector<integer^3>"), TypeFrom("set<integer>"), TypeFrom("tuple<integer, string>"), TypeFrom("record\{x: integer\}"))
```

When the elements have different types, the element type is their union:

```epsil
type(["a", 1])
// ➔ TypeFrom("list<integer | string>")
```

In a signature, `collection` means any collection, indexed or not, finite or
infinite. `indexed_collection` means a collection that you can read by index,
such as a list, a tuple, a range or a string.

## Functions as arguments

Many operations take a function: a predicate for `filter`, `any` or
`countIf`, a key for `sort` or `groupBy`, a reducer for `reduce`. You can
write it as a function literal, `x => x > 5`, or as an expression with the
placeholder `_`, `_ > 5`:

```epsil
countIf([5, 2, 10, 18], _ > 5)
// ➔ 2
```

### Where the function goes

An operation that takes one collection and a function takes the collection
first and the function second: `filter(xs, p)`, `flatMap(xs, f)`,
`sort(xs, key)`, `reduce(xs, f, initial)`.

`map` is the exception: the function is its first argument, `map(f, xs)`.
`map` takes any number of collections and calls the function with one element
of each, so the function has the one fixed position and the collections
follow it:

```epsil
map((x, y) => x + y, [1, 2, 3], [10, 20, 30])
// ➔ [11, 22, 33]
```

`fold(f, initial, xs)` also takes its function first. It is `reduce` with the
arguments in another order.

An argument in the wrong position is an `incompatible-type` error:
`map([1, 2, 3], x => x^2)` reports that the list is not a function. When the
two arguments are in each other's place, the diagnostic says that they look
exchanged, and its fixit exchanges them.

The pipe `|>` passes a collection to the next operation, so a sequence of
operations reads from left to right. The collection fills the argument slot
the operation is missing, so the pipe is the same for both orders:
`xs |> filter(isPrime)` is `filter(xs, isPrime)`, and `xs |> map(f)` is
`map(f, xs)`. The following pipeline and
[comprehension](/syntax/#comprehensions) both square the primes
from 1 through 10.

```epsil
1..10 |> filter(isPrime) |> map(x => x^2)
// ➔ [4, 9, 25, 49]
```

```epsil
[x^2 for x in 1..10 if isPrime(x)]
// ➔ [4, 9, 25, 49]
```

See [Pipe](/operators/#pipe) for the complete rules of the pipe.

## Definitions

Each definition is listed under its Epsil spelling (the MathJSON name when
it has none), with its signature in the engine's type syntax. The
[Standard Library](/library/) page is the one-page index of every
category.

### adjoin

MathJSON `Adjoin` · `(set<any>, any+) -> set`

- argument 1 — The base ring. Sample: `integers`.
- arguments 2, … — An element adjoined to the ring: an algebraic number, or a symbol for an indeterminate. Sample: `sqrt(2)`.

The ring obtained by adjoining one or more elements to a base ring.

`adjoin(integers, sqrt(2))` is ℤ[√2]; `adjoin(integers, ["Complex", 0, 1])` is the Gaussian integers ℤ[i]; `adjoin(integers, "x")` is the polynomial ring ℤ[x].

Inert: the adjunction is not expanded, and membership in it is not decided.

```epsil
adjoin(integers, sqrt(2))
// ➔ Adjoin(integers, sqrt(2))
```

### all

`(xs: collection<T>, predicate: ((T) any -> boolean)?) -> boolean where T`

- `xs` — The collection to test; for an empty collection the result is True. Sample: `[2, 4, 6]`.
- `predicate` — The test of each element; without it, each element must be True. Sample: `x => x > 1`.

Return True if the predicate holds for every element of the collection (or if every element is True when no predicate is given).

```epsil
all([2, 4, 6], x => x % 2 == 0)
// ➔ true
```

Without a predicate, the elements are read as booleans. `all` stops at the
first element that fails the predicate, so it can answer `False` for an
infinite collection.

```epsil
all([1, 2, 3], x => x > 2)
// ➔ false
all(1..oo, x => x < 5)
// ➔ false
```

`all` of an empty collection is `True`. When the answer depends on elements
that cannot be decided, `all` stays unevaluated.

```epsil
all([])
// ➔ true
all([a, b], x => x > 0)
// ➔ All([a,b], (x) => 0 < x)
```

<MathJson name="All">

`["All", xs]`, `["All", xs, predicate]`.

```json example
["All", ["List", 1, 2, 3], ["Function", ["Greater", "x", 0], "x"]]
// ➔ "True"

["All", ["Range", 1, "PositiveInfinity"], ["Function", ["Less", "x", 5], "x"]]
// ➔ "False"
```

</MathJson>

### any

`(xs: collection<T>, predicate: ((T) any -> boolean)?) -> boolean where T`

- `xs` — The collection to test; for an empty collection the result is False. Sample: `[1, 3, 4]`.
- `predicate` — The test of each element; without it, an element must be True. Sample: `x => x > 1`.

Return True if the predicate holds for at least one element of the collection (or if any element is True when no predicate is given).

To test membership of a specific value, use `contains(xs, v)` — the structural-identity specialization `any(xs, (e) => e === v)`.

```epsil
any([1, 3, 4], x => x % 2 == 0)
// ➔ true
```

Without a predicate, the elements are read as booleans. `any` stops at the
first element that satisfies the predicate, so it can answer `True` for an
infinite collection.

```epsil
any([False, True, False])
// ➔ true
any(1..oo, x => x > 5)
// ➔ true
```

`any` of an empty collection is `False`. When the answer depends on
elements that cannot be decided, `any` stays unevaluated.

```epsil
any([])
// ➔ false
any([a, b], x => x > 0)
// ➔ Any([a,b], (x) => 0 < x)
```

To test whether a collection holds one value, use
[`contains`](#contains), which compares by structural identity, not with the
tolerant `==`.

<MathJson name="Any">

`["Any", xs]`, `["Any", xs, predicate]`.

```json example
["Any", ["List", 1, 2, 3], ["Function", ["Greater", "x", 2], "x"]]
// ➔ "True"

["Any", ["Range", 1, "PositiveInfinity"], ["Function", ["Greater", "x", 5], "x"]]
// ➔ "True"
```

</MathJson>

### append

`(collection<any>, any+) -> collection`

- argument 1 — The collection to extend. Sample: `[1, 2]`.
- arguments 2, … — An element to add, after the elements before it. Sample: `3`.

Return the collection with one or more elements added at its end.

```epsil
append([1, 2], 3, 4)
// ➔ [1,2,3,4]
```

Collections are immutable: `append` returns a new collection and does not
change its argument.

<MathJson name="Append">

`["Append", xs, element, …]`.

```json example
["Append", ["List", 1, 2], 3]
// ➔ ["List", 1, 2, 3]
```

</MathJson>

### argMax

`(xs: indexed_collection<T>, key: ((T) any -> unknown)?) -> integer where T`

- `xs` — The collection to search; an empty collection leaves the call unevaluated. Sample: `[3, 9, 2]`.
- `key` — The function whose values are compared; without it, the elements themselves are compared. Sample: `x => x^2`.

Return the 1-based index of the element that maximizes the given key function (or of the largest element when no key is given); of several such elements, the first.

```epsil
argMax([3, 9, 2])
// ➔ 2
```

With a key function, the keys are compared; without one, the elements. On a
tie, the first index wins. `argMax` stays unevaluated on an empty or
infinite collection, or when a comparison cannot be decided.

```epsil
[argMax([5, 2, 10, 18]), argMax([-3, 1, -2], abs)]
// ➔ [4,1]
argMax(1..oo)
// ➔ ArgMax(1..oo)
```

<MathJson name="ArgMax">

`["ArgMax", xs]`, `["ArgMax", xs, key]`.

```json example
["ArgMax", ["List", -3, 1, -2], ["Function", ["Abs", "x"], "x"]]
// ➔ 1
```

</MathJson>

### argMin

`(xs: indexed_collection<T>, key: ((T) any -> unknown)?) -> integer where T`

- `xs` — The collection to search; an empty collection leaves the call unevaluated. Sample: `[3, 9, 2]`.
- `key` — The function whose values are compared; without it, the elements themselves are compared. Sample: `x => x^2`.

Return the 1-based index of the element that minimizes the given key function (or of the smallest element when no key is given); of several such elements, the first.

```epsil
argMin([3, 9, 2])
// ➔ 3
```

With a key function, the keys are compared; without one, the elements. On a
tie, the first index wins. `argMin` stays unevaluated on an empty or
infinite collection, or when a comparison cannot be decided.

```epsil
[argMin([5, 2, 10, 18]), argMin([-3, 1, -2], abs)]
// ➔ [2,2]
```

<MathJson name="ArgMin">

`["ArgMin", xs]`, `["ArgMin", xs, key]`.

```json example
["ArgMin", ["List", -3, 1, -2], ["Function", ["Abs", "x"], "x"]]
// ➔ 2
```

</MathJson>

### arrayFrom

MathJSON `ArrayFrom` · `(value, string?) state -> array`

- argument 1 — A finite collection whose elements are the cells, or an array whose cells are copied. Sample: `[1, 2, 3]`.
- argument 2 — The type of the cells, as a string. Sample: `"integer<0..255>"`.

Make a new mutable array from the elements of a finite collection, or from the cells of an array, in order.

The second operand is a string that names the type of the cells, such as `"integer<0..255>"`. Without it, the cell type is the element type that a variable initialized with the collection takes (`number` for a list of numbers, `any` for an empty list), or the cell type of an array.

Machine cells hold integers with two finite bounds within `-2147483648..2147483647` (`"integer<0..255>"`, `"integer<-1..1>"`), `"real"`, a tuple of four integers within `0..255`, or `"color"`. Other cell types store one expression per cell.

JavaScript compiles machine cells. It also accepts `"integer"` without bounds for a named array captured from the engine or a local array made from a list of integers or a repeated integer. Reading a symbolic integer cell throws. Arithmetic uses JavaScript numbers. For an array parameter, give a range such as `"integer<-1..1>"` for steps of -1, 0 and 1.

Each evaluation makes a new array. A source whose length is not finite or not known leaves the expression unevaluated.

```epsil
arrayFrom([1, 2, 3])
```

```epsil
arrayFrom(repeat(0, 4), "integer<0..255>")
```

### At

`(value: any, index: (boolean | character | expression<By> | function | indexed_collection<any> | number | set | string)+) -> unknown`

Read an element by index, select elements with a predicate or set, or sort with an ordering from `by`.

A list of distinct field names projects a dictionary. On a sequence of rows, a field name or projection applies to each row.

A unary boolean function keeps the elements for which it returns True. A set keeps its members in input order, including duplicates. Both use Filter on sequences, strings and sets. A tuple, dictionary or record accepts neither selector.

In brackets, `xs[2..]` reads a suffix and `xs[..1 by -1]` counts down from the end. A span retains out-of-range positions.

In Epsil, `xs[_ > 2]` tests each element. An explicit At call introduces no placeholder scope.

If the index is negative, it is counted from the end.

Multiple indices can be provided to access nested collections (e.g., matrices): each index reads the value that the index before it selected. After a collection of indices, the next indices read each selected element, so `[[1, 2], [3, 4], [5, 6]][2..3, 1]` is the column `[3, 5]`.

If the index is a finite collection of booleans, returns the elements where the mask is True (a mask is a filter over the positions up to the shorter of the mask and the collection; a `missing` or `NaN` member keeps nothing).

If the index is a finite collection of integers, returns the elements at those indices, preserving position: an out-of-range index yields the absence marker, it is not dropped.

Out-of-band access (an out-of-range index, or a dictionary key that is not present) yields a POSITION-PRESERVING marker: `NaN` when the collection’s elements are numeric, `missing` otherwise. It never yields `nothing`, which would erase the position.

An index that is provably not an integer (`2.5`, `3/2`, `5 + √17`), as a scalar or as an entry of an index list, selects no element and yields the same marker. An index that cannot be decided (an unknown, an exact constant within rounding of an integer) leaves `At` unevaluated.

```epsil
[10, 20, 30][2]
// ➔ 20
```

```epsil
[10, 20, 30][-1]
// ➔ 30
```

`xs[i]` is `At(xs, i)`. Indexes start at 1, and a negative index counts from
the end, -1 being the last element.

#### Several indexes

With several indexes, they are applied in order, one level of nesting each:
`m[2, 1]` and `m[2][1]` select the same element of a matrix. Indexing a matrix
once gives a row, which can be indexed again.

```epsil
[[1, 2], [3, 4]][2, 1]
// ➔ 3
[[1, 2], [3, 4]][2][1]
// ➔ 3
```

#### A list of indexes or a mask

When the index is a list of integers, the result is the list of the elements
at those positions. An out-of-range position gives the absence marker in its
place.

```epsil
[10, 20, 30, 40, 50][[1, 3, 5]]
// ➔ [10,30,50]
[10, 20, 30, 40, 50][[1, 3, 9]]
// ➔ [10,30,NaN]
```

When the index is a list of booleans, it is a mask: the result is the
elements where the mask is `True`, in order. The mask is read up to the
shorter of its length and the length of the collection: a shorter mask keeps
nothing past its end, and a longer one is read only as far as the collection
goes. A `Missing` or `NaN` member keeps nothing, as `False` does.

```epsil
[10, 20, 30, 40][[True, False, True, False]]
// ➔ [10,30]
[10, 20, 30, 40][[True, False, True]]
// ➔ [10,30]
[10, 20, 30][[False, True, False, True, True]]
// ➔ [20]
[10, 20, 30, 40][[True, Missing, True, NaN]]
// ➔ [10,30]
```

An index with a member that is neither a boolean nor `Missing` or `NaN` is a
list of indexes. So is an index of `Missing` and `NaN` members only: it gives
an absence marker for each member.

```epsil
[10, 20, 30][[1, Missing]]
// ➔ [10,NaN]
[10, 20, 30][[Missing, NaN]]
// ➔ [NaN,NaN]
```

#### Out-of-range index

An index outside the collection, including `0`, is not an error. The result
is an **absence marker** drawn from the element type: `NaN` for a numeric
collection, a point whose coordinates are all `NaN` for a collection of
points, and `Missing` otherwise. `first` and `last` of an empty collection
are out of range too.

```epsil
[5, 2, 10, 18][99]
// ➔ NaN
["a", "b"][99]
// ➔ missing
[(1, 2), (3, 4)][5]
// ➔ (NaN, NaN)
first([])
// ➔ missing
```

The marker is not part of the static type of an access: the engine cannot in
general know that an index is in range, and the type describes the values
that are present. When the index is a literal that is provably out of range,
the type is the type of the marker.

```epsil
function f(n) { type([5, 2, 10, 18][n]) }
f(1)
// ➔ TypeFrom("integer")
type([5, 2, 10, 18][99])
// ➔ TypeFrom("nan")
type(["a", "b"][99])
// ➔ TypeFrom("missing")
```

Test for an absent value with [`isMissing`](/reference/core/#ismissing), or
replace it with [`Coalesce`](/reference/core/#coalesce), before computing on
it. These, and [`AssertPresent`](/reference/core/#assertpresent), read a
point whose coordinates are all `NaN` as absent, as they read `NaN` and
`Missing`. The `x` coordinate of an absent point is `NaN`. See
[Absent values](/reference/core/#absent-values).

```epsil
Coalesce(["a", "b"][99], "none")
// ➔ "none"
let ps = [(1, 2)]; [isMissing(ps[5]), Coalesce(ps[9], (0, 0))]
// ➔ [true,(0, 0)]
let ps = [(1, 2)]; AssertPresent(ps[5])
// ➔ error: Expected present at `At("ps", 5)`
let ps = [(1, 2)]; pointX(ps[5])
// ➔ NaN
```

#### Filtering with a condition

A comparison of a list with a scalar (`<`, `<=`, `>`, `>=`, `==`, `!=`) is
applied to each element and gives a list of booleans. As an index, that list
is a mask, so `L[L > 0]` keeps the positive elements.

```epsil
let L = [-1, 2, -3, 4]; L > 0
// ➔ [false,true,false,true]
let L = [-1, 2, -3, 4]; L[L > 0]
// ➔ [2,4]
```

The condition need not be about the filtered list. It can test another list,
which is read as a mask up to the shorter of the two lengths, or the
positions, computed from a range; here, all the elements but the `k`-th:

```epsil
let L = [1, 2, 3, 4, 5]; let K = [1, 0, 1]; L[K == 1]
// ➔ [1,3]
let L = [1, 2, 3, 4, 5]; let k = 2; L[abs((1..length(L)) - k) > 0]
// ➔ [1,3,4,5]
```

A comparison of **two** collections is not elementwise: it compares the whole
values.

```epsil
[1, 2, 3] == [1, 2, 3]
// ➔ true
```

#### Indexing a matrix or a tensor

A matrix has one index per axis: the first selects the row and the second
the column, and a tensor of rank 3 takes three indexes. A negative index
counts from the end of its own axis, so `A[2, -1]` is the last element of
the second row, and `A[-1]` is the last row.

```epsil
let A = [[5, 2, 10, 18], [1, 2, 3, 4]]
[A[2, -1], A[-1]]
// ➔ [4,[1,2,3,4]]
[[[1, 2], [3, 4]], [[5, 6], [7, 8]]][2, 1, 2]
// ➔ 6
```

To read a column, index the transpose:

```epsil
transpose([[1, 2], [3, 4]])[2]
// ➔ [2,4]
```

<MathJson name="At" latex={["["]}>

`["At", xs, index]`, `["At", xs, ...indexes]`, `["At", xs, indexes]` (a
collection of integers), `["At", xs, mask]` (a collection of booleans).

```json example
["At", ["List", 5, 2, 10, 18], -2]
// ➔ 10

["At", ["List", ["List", 1, 2], ["List", 3, 4]], 2, 1]
// ➔ 3

["At", ["List", 10, 20, 30, 40], ["List", "True", "False", "True", "False"]]
// ➔ ["List", 10, 30]
```

In LaTeX, the bracket notation `v[n]` is always `["At", "v", "n"]`, and
`L[L>0]` filters `L`. When a symbol is declared with a collection type, a
subscript is an `At` too: with `v` declared `list<number>`, `v_n` is
`["At", "v", "n"]`, `v_{n+1}` is `["At", "v", ["Add", "n", 1]]` and `v_{p,q}`
is `["At", "v", "p", "q"]`. The type of the `At` expression is the element
type of the collection, so `v_n` has type `number` and can be used in
arithmetic. In LaTeX, a bare `i` is the imaginary unit: use another index
symbol, such as `k`.

```json example
["At", ["List", ["List", 5, 2, 10, 18], ["List", 1, 2, 3, 4]], 2, -1]
// ➔ 4
```

In LaTeX, `\mathbf{A}\lbrack 2, 3\rbrack` is `["At", "A_bold", 2, 3]`.

</MathJson>

### by

MathJSON `By` · `((expression<By> | function)+) -> expression<By>`

Build a reusable ordering from keys, orderings or one two-argument comparison.

```epsil
by(length)
// ➔ By(length)
```

### chunk

`((xs: S, count: integer) -> list<string> where S: string) & ((xs: indexed_collection, count: integer) -> list<list>)`

- `xs` — The list or string to split. Sample: `[1, 2, 3, 4, 5, 6]`.
- `count` — The number of groups, at least 1; each group has ⌈length / count⌉ elements except the last ones, which can be shorter or empty. Sample: `3`.

Return the collection split into `count` groups of consecutive elements. See `partition` for splitting into fixed-size chunks.

```epsil
chunk([1, 2, 3, 4, 5, 6], 3)
// ➔ [[1,2],[3,4],[5,6]]
```

To split a collection into parts of a given size, use
[`partition`](#partition). From a string, each group is a string.

```epsil
chunk([1, 2, 3, 4, 5], 2)
// ➔ [[1,2,3],[4,5]]
chunk("abcdef", 2)
// ➔ ["abc","def"]
```

<MathJson name="Chunk">

`["Chunk", xs, count]`.

```json example
["Chunk", ["List", 1, 2, 3, 4, 5], 2]
// ➔ ["List", ["List", 1, 2, 3], ["List", 4, 5]]
```

</MathJson>

### chunkBy

`((xs: S, key: (character) any -> unknown) -> list<string> where S: string) & ((xs: indexed_collection<T>, key: (T) any -> unknown) -> list<list<T>> where T: any)`

- `xs` — The list or string to split. Sample: `[1, 3, 2, 4, 5]`.
- `key` — The function of each element; a new run starts where its value changes. Sample: `x => x % 2`.

Split the collection into maximal runs of consecutive elements over which the key function yields the same value.

Returns a list of lists. Unlike `groupBy`, only adjacent elements are grouped, so a key value that recurs after a different run starts a new chunk.

```epsil
chunkBy([1, 3, 2, 4, 5], x => x % 2)
// ➔ [[1,3],[2,4],[5]]
```

From a string, each run is a string, so the result is a `list<string>`. The
same rule holds for `slidingWindow`, `permutations` and `combinations`.

```epsil
chunkBy([1, 1, 2, 2, 2, 1], x => x)
// ➔ [[1,1],[2,2,2],[1]]
chunkBy("aabbc", x => x)
// ➔ ["aa","bb","c"]
```

<MathJson name="ChunkBy">

`["ChunkBy", xs, key]`.

```json example
["ChunkBy", ["List", 1, 1, 2, 2, 2, 1], ["Function", "x", "x"]]
// ➔ ["List", ["List", 1, 1], ["List", 2, 2, 2], ["List", 1]]
```

</MathJson>

### closed

MathJSON `Closed` · `(number) -> number`

- argument 1 — The endpoint to include in the interval. Sample: `1`.

Closed(x): the endpoint x of an Interval, marked as included. A marker with no value of its own; Interval normalizes it away.

```epsil
1 in interval(0, closed(1))
// ➔ true
```

### complement

`(set<any>+) -> set`

- arguments 1, … — The sets: the first one, then the sets whose elements are removed from it. Sample: `Set(1, 2, 3, 4)`.

Return the elements of the first set that are not in any of the subsequent sets.

```epsil
listFrom(complement(set(1, 2, 3, 4), set(2, 4)))
// ➔ [1,3]
```

<MathJson name="Complement" latex={["^{\\complement}"]} />

### complexNumbers

constant `set<complex>`

The set of all finite complex numbers.

```epsil
2 + 3i in complexNumbers
// ➔ true
```

<MathJson name="ComplexNumbers" latex={["\\mathbb{C}"]} />

### contains

`(xs: collection<any>, element: any) -> boolean`

- `xs` — The collection to search; the elements of a string are its characters. Sample: `[1, 2, 3]`.
- `element` — The value to find, compared structurally. Sample: `2`.

Return True if the collection contains the given element (structural identity, like `===`), False otherwise. An absent element is found where the same marker sits: `contains([1, NaN], NaN)` is True.

Equivalent to `any(xs, (e) => e === v)`; use `any` to test an arbitrary predicate instead of a specific value.

```epsil
contains([1, 2, 3], 2)
// ➔ true
```

Over a list, the comparison is structural identity, as for
[`isSame`](/reference/relop/#issame). To test a predicate instead of one
value, use [`any`](#any).

With unassigned symbols, use `any` and `===` to ask whether the literal
number `3` occurs in the list. Neither symbol is that number. Membership
with [`in`](#element) stays open because either symbol could have the
value `3`.

```epsil
[a, b] |> any(_, x => x === 3)
// ➔ false
3 in [a, b]
// ➔ Element(3, [a,b])
```

Over a set, `contains` is a membership test, as `in` is: two numbers with no
unknowns are compared by exact value, with no tolerance, and a value with an unknown leaves the answer open.

```epsil
[contains(set(1, 2, 3), e), contains(set(1, 2, 3), 2.0)]
// ➔ [false,true]
contains(set(1, 2, 3), x)
// ➔ Contains(Set(1, 2, 3), x)
```

`contains` tests for one element. To test for a run of several consecutive
elements, a sublist or a substring, use
[`containsSequence`](#containssequence).

```epsil
[contains("abc", "ab"), containsSequence("abc", "ab")]
// ➔ [false,true]
```

<MathJson name="Contains">

`["Contains", xs, value]`.

```json example
["Contains", ["List", 5, 2, 10, 18], 10]
// ➔ "True"

["Contains", ["Set", 1, 2, 3], "x"]
// ➔ ["Contains", ["Set", 1, 2, 3], "x"]
```

</MathJson>

### containsSequence

`(xs: indexed_collection<T>, needle: indexed_collection<T>) -> boolean where T`

- `xs` — The list or string to search. Sample: `[1, 2, 3, 4]`.
- `needle` — The run of consecutive elements to find; an empty needle is always found. Sample: `[2, 3]`.

Return `True` when `needle` occurs as a contiguous subsequence of the indexed collection.

Unlike `contains`, which tests membership of a single element, the needle is read as a sequence: `containsSequence("abc", "ab")` is `True` while `contains("abc", "ab")` is `False`.

```epsil
containsSequence([1, 2, 3, 4], [2, 3])
// ➔ true
```

For a needle that is not empty, `containsSequence` is `True` when
[`rangeOf`](#rangeof) does not answer `Missing`. An empty needle is `True`:
the empty sequence is a subsequence of every collection. This is the one
rule that differs from `rangeOf`, which must reject an empty needle because
it returns a span.

```epsil
containsSequence([1, 2, 3], [3, 2])
// ➔ false
containsSequence([1, 2, 3], [])
// ➔ true
```

`containsSequence` is not [`contains`](#contains), which tests for one
element: `contains("abc", "ab")` is `False`, because `"ab"` is not one of
the characters of the string.

```epsil
[containsSequence("abc", "bc"), containsSequence("abc", "ac")]
// ➔ [true,false]
containsSequence("abc", "")
// ➔ true
```

<MathJson name="ContainsSequence">

`["ContainsSequence", xs, needle]`.

```json example
["ContainsSequence", ["List", 1, 2, 3], ["List", 2, 3]]
// ➔ "True"
```

```json example
["ContainsSequence", {str: "abc"}, {str: "bc"}]
// ➔ "True"
```

</MathJson>

### count

`(xs: collection<any>, element: any?, levels: (+oo | integer<1..> | list<+oo | integer<0..>^1> | list<+oo | integer<0..>^2>)?) -> infinity | integer`

- `xs` — The collection; with no other argument, the result is its number of elements, `+oo` for an unbounded one. Sample: `[1, 2, 1, 3, 1]`.
- `element` — The value to count, compared structurally, or a predicate that each counted element satisfies. Sample: `1`.
- `levels` — A positive integer `n` counts levels 1 through `n`. Use `[n]` for one level or `[from, to]` for an inclusive range. List endpoints may also be zero (the whole list). Use `+oo` for no upper bound. Sample: `2`.

`count(xs)`: the number of elements in the collection.

`count(xs, v)`: how many elements are structurally the same as `v`.

`count(xs, p)`: how many elements satisfy the predicate `p`.

```epsil
count([1, 2, 1, 3, 1], 1)
// ➔ 3
```

With one argument, `count` is the number of elements, as
[`length`](#length) is. Of a matrix (a list of lists), it is the number of
rows.

```epsil
[count([[1, 2], [3, 4]]), count(set(1, 2)), count("abc")]
// ➔ [2,2,3]
```

#### Counting a value

With a second argument that is not a function, `count` is the number of
elements that are the same as that value. The comparison is structural
identity, as for [`isSame`](/reference/relop/#issame) and
[`contains`](#contains). Numbers compare by exact value, so `0.5` counts as
an occurrence of `1/2`.

```epsil
[count([1, 2, 2, 3, 2], 2), count([1, 2, 2, 3], 5)]
// ➔ [3,0]
count([1/2, 0.5, 1], 1/2)
// ➔ 2
```

A third argument counts the parts equal to the value at some levels of a
nested collection: `n` is the levels 1 to `n`, `[n]` the level `n` only,
`[from, to]` a range of levels, and `oo` every level.

```epsil
count([[1, 1], 1], 1, 2)
// ➔ 3
[count([[1, [1]], 1], 1, [2]), count([[1, [1]], 1], 1, oo)]
// ➔ [1,3]
```

#### Counting with a predicate

With a second argument that is a function, `count` is the number of
elements that satisfy it. The predicate must return `True` or `False` for
each element, as for [`filter`](#filter). An expression with `_` is a
predicate; a value without `_`, such as `True`, is counted as a value.

```epsil
count([1, 2, 3, 4, 5], _ > 2)
// ➔ 3
count([True, False, True], True)
// ➔ 2
```

The forms with two or three arguments need a finite collection; over an
unbounded one, `count` stays unevaluated.

```epsil
count(1..oo, 2)
// ➔ Count(1..oo, 2)
```

<MathJson name="Count">

`["Count", xs]`, `["Count", xs, value]`, `["Count", xs, value, levels]`,
`["Count", xs, predicate]`.

```json example
["Count", ["List", 1, 2, 2, 3, 2], 2]
// ➔ 3

["Count", ["List", ["List", 1, 1], 1], 1, 2]
// ➔ 3

["Count", ["List", 1, 2, 3, 4, 5], ["Greater", "_", 2]]
// ➔ 3
```

In LaTeX, `|S|`, `\#S`, `\operatorname{card}(S)` and `\operatorname{Card}(S)`
of a set or a string parse to `["Count", "S"]`, and `Count` of a set or a
string serializes as `|S|`: `["Count", ["Set", 1, 2]]` is
`\vert\lbrace1, 2\rbrace\vert`. Of a list, `|L|` is the element-wise absolute
value, and `\#` alone is the symbol `hash`.

</MathJson>

### countIf

`(xs: collection<T>, predicate: (T) any -> boolean) -> integer where T`

- `xs` — The collection whose elements are counted. Sample: `[1, 4, 9, 16]`.
- `predicate` — The test that each counted element passes. Sample: `x => x > 5`.

Return the number of elements in the collection satisfying the predicate.

```epsil
countIf([1, 4, 9, 16], x => x > 5)
// ➔ 2
```

<MathJson name="CountIf">

`["CountIf", xs, predicate]`.

```json example
["CountIf", ["List", 5, 2, 10, 18], ["Greater", "_", 5]]
// ➔ 2
```

</MathJson>

### counts

MathJSON `Counts` · `(xs: collection) -> dictionary<integer>`

- `xs` — The finite collection whose elements are counted; elements with the same key are counted together. Sample: `["a", "b", "a"]`.

Return a dictionary from each distinct element of the collection to the number of times it occurs, in the order of first occurrence (as in every dictionary, keys that read as non-negative integers come first, in increasing order). The keys of a dictionary are strings: as for `groupBy`, the key of an element is its text, a string or a character as it is, a constant by its name and another value by its text (`counts([1, 2, 1])` is `{"1": 2, "2": 1}`), so two elements with the same text are counted together. A collection that holds an unknown stays unevaluated. An empty collection gives an empty dictionary. Unlike `tally`, the result is read by key: `counts(xs)["a"]`.

```epsil
counts(["a", "b", "a", "c", "a"])
// ➔ {"a": 3, "b": 1, "c": 1}
```

### cycle

`(list<any>) -> list`

- argument 1 — The list to repeat; an empty list gives an empty list. Sample: `[1, 2]`.

Produce an infinite sequence by cycling through the elements of a finite collection.

```epsil
take(cycle([1, 2]), 5)
// ➔ [1,2,1,2,1]
```

The seed collection must be finite. Use [`take`](#take) to get a finite
number of elements.

```epsil
cycle(1..3)
// ➔ [1,2,3,1,2,...]
take(cycle(1..3), 7)
// ➔ [1,2,3,1,2,3,1]
```

<MathJson name="Cycle">

`["Cycle", seed]`.

```json example
["Take", ["Cycle", ["List", 5, 7, 2]], 5]
// ➔ ["List", 5, 7, 2, 5, 7]
```

</MathJson>

### dedup

`(collection<any>) -> collection`

- argument 1 — The collection or string to collapse. Sample: `[1, 1, 2, 2, 1]`.

Return the collection with consecutive duplicate elements collapsed to a single element.

Only immediately-adjacent equal elements are removed; unlike `unique`, a value that recurs after a different element is kept.

```epsil
dedup([1, 1, 2, 2, 1])
// ➔ [1,2,1]
```

`dedup` is lazy: the elements are computed when they are read. A string
gives a string.

```epsil
dedup("aabba")
// ➔ "aba"
```

<MathJson name="Dedup">

`["Dedup", xs]`.

```json example
["Dedup", ["List", 1, 1, 2, 2, 1]]
// ➔ ["List", 1, 2, 1]
```

</MathJson>

### deleteAt

`((xs: T, index: integer) -> T where T: string) & ((xs: indexed_collection<T>, index: integer) -> list<T> where T: any) & ((xs: dictionary<V>, key: string) -> dictionary<V> where V: any)`

- `xs` — The list, string, dictionary or record to copy without one element. Sample: `[1, 2, 3, 4]`.
- `index` — The 1-based position of the element to remove; a negative index counts from the end, and 0 or an index out of range leaves the call unevaluated. Sample: `2`.
- `key` — The key of the entry to remove; a key that is not there gives the value unchanged. Sample: `"b"`.

Return a copy of the indexed collection with the element at the 1-based `index` removed.

A negative index counts from the end. An out-of-range, zero, or non-integer index leaves the expression unevaluated.

Deleting from a string yields a string.

On a dictionary or a record, `deleteAt(d, key)` returns a copy without the entry of the string `key`; `d` does not change. A key that is not there gives the value unchanged. The type of a record loses the field (`record{a: integer, b: string?}` gives `record{a: integer}`); with a key known only at evaluation, every field of the record becomes optional.

A value of a declared (nominal) record type is not a collection, so `deleteAt` refuses it, as `At` does.

```epsil
deleteAt([1, 2, 3, 4], 2)
// ➔ [1,3,4]
```

```epsil
deleteAt({a: 1, b: "x"}, "b")
// ➔ {"a": 1}
```

The collection is not changed. An index out of range, or a symbol, leaves
the call unevaluated. The result has the kind of the source, so deleting
from a string gives a string.

```epsil
deleteAt([1, 2, 3], 7)
// ➔ DeleteAt([1,2,3], 7)
[deleteAt("abcdef", 2), deleteAt("abcdef", -1)]
// ➔ ["acdef","abcde"]
```

On a dictionary, a key that is not there gives the dictionary unchanged. A
record type loses the field.

```epsil
deleteAt({a: 1, b: "x"}, "zz")
// ➔ {"a": 1, "b": "x"}
type(deleteAt({a: 1, b: "x"}, "b"))
// ➔ TypeFrom("record\{a: integer\}")
```

<MathJson name="DeleteAt">

`["DeleteAt", xs, index]`, `["DeleteAt", dictionary, key]`.

```json example
["DeleteAt", ["List", 1, 2, 3], -1]
// ➔ ["List", 1, 2]

["DeleteAt", {dict: {a: 1, b: "x"}}, {str: "b"}]
// ➔ {dict: {a: 1}}
```

</MathJson>

### Dictionary

`(tuple<string, unknown>*) -> dictionary`

A collection of entries with string keys (`{x: 1, y: 2}` in Epsil).

```epsil
{"a": 1, "b": 2}["b"]
// ➔ 2
```

### dictionaryFrom

`(collection<any>) -> dictionary`

- argument 1 — The (key, value) pairs; a later pair with the same key replaces an earlier one. Sample: `[("a", 1), ("b", 2)]`.

Create a dictionary from the elements of a collection of (key, value) pairs.

```epsil
dictionaryFrom([("a", 1), ("b", 2)])
// ➔ {"a": 1, "b": 2}
```

The collection must be a finite collection of `(key, value)` pairs, each key
a string. When several pairs have the same key, the last one wins.

```epsil
dictionaryFrom([("a", 1), ("a", 9), ("b", 2)])
// ➔ {"a": 9, "b": 2}
```

This is how a dictionary literal with spread entries is evaluated: the
entries are joined and passed to `dictionaryFrom`, so a later entry,
written or spread, replaces an earlier one. `{...d1, ...d2}` merges two
dictionaries. The same key written twice in one literal is an error instead.

```epsil
let defaults = {"verbose": False, "depth": 2}
{...defaults, "verbose": True}
// ➔ {"verbose": true, "depth": 2}
{"a": 1, "a": 2}
// ➔ error: The key `a` is in this dictionary twice. Remove one of the two entries
```

There is no `recordFrom`: a record and a dictionary differ only in their
type. The type of a `dictionaryFrom` call is a `dictionary`, whose values
have the union of the types of the values; a literal with the same entries
is a record.

```epsil
type(dictionaryFrom([("a", 1), ("b", "x")]))
// ➔ TypeFrom("dictionary<integer | string>")
type({"a": 1, "b": "x"})
// ➔ TypeFrom("record\{a: integer, b: string\}")
```

<MathJson name="DictionaryFrom">

`["DictionaryFrom", pairs]`. A `Dictionary` literal with `["Spread", d]`
entries is evaluated as a `DictionaryFrom` of the joined entries.

```json example
["DictionaryFrom", ["List", ["Tuple", "'a'", 1], ["Tuple", "'b'", 2]]]
// ➔ {"dict": {"a": 1, "b": 2}}
```

</MathJson>

### differences

`(indexed_collection<any>) -> indexed_collection`

- argument 1 — The list of numbers; a list of one element gives an empty list. Sample: `[1, 4, 9, 16]`.

Return the successive differences of a collection: a collection whose k-th element is `x(k+1) − xk`, of length one less than the input.

```epsil
differences([1, 4, 9, 16])
// ➔ [3,5,7]
```

The differences are exact: integers and rationals stay exact. `differences`
is lazy, so it also applies to an infinite collection.

```epsil
differences([1/2, 1/3, 1/4])
// ➔ [-1/6,-1/12]
take(differences(1..oo), 3)
// ➔ [1,1,1]
```

<MathJson name="Differences">

`["Differences", xs]`.

```json example
["Differences", ["List", 1, 4, 9, 16]]
// ➔ ["List", 3, 5, 7]
```

</MathJson>

### drop

`((xs: T, count: number) -> T where T: string) & ((xs: indexed_collection<T>, count: number) -> list<T> where T: any)`

- `xs` — The list or string. Sample: `[1, 2, 3, 4, 5]`.
- `count` — The number of elements to drop; a negative count drops the last elements, and a count past the length gives an empty result. Sample: `2`.

Return the indexed collection without its first `count` elements.

A negative `count` counts from the end: `drop(xs, -n)` is the collection without its last `n` elements.

A count past the length is clamped: the result is empty.

```epsil
drop([1, 2, 3, 4, 5], 2)
// ➔ [3,4,5]
```

```epsil
drop([1, 2, 3, 4, 5], -2)
// ➔ [1,2,3]
```

A count of 0 gives the whole collection, and a count past the length, in
either direction, gives the empty collection. Of a string, the result is a
string.

```epsil
drop([5, 2, 10, 18], -10)
// ➔ []
drop("hello", -2)
// ➔ "hel"
```

A negative count needs the length of the collection. When the length is not
known or is infinite, the expression stays unevaluated. A positive count
applies to an infinite collection too.

```epsil
drop(1..oo, -2)
// ➔ Drop(1..oo, -2)
drop(1..oo, 2)
// ➔ [3,4,5,6,7,...]
```

See [`take`](#take) for the first `n` elements.

<MathJson name="Drop">

`["Drop", xs, n]`.

```json example
["Drop", ["List", 5, 2, 10, 18], 2]
// ➔ ["List", 10, 18]

["Drop", ["List", 5, 2, 10, 18], 10]
// ➔ ["List"]
```

</MathJson>

### dropWhile

`(xs: indexed_collection<T>, predicate: (T) any -> boolean) -> indexed_collection where T`

- `xs` — The collection whose leading elements are dropped. Sample: `[1, 2, 3, 10, 4]`.
- `predicate` — The test of the leading elements; dropping stops at the first element that fails it. Sample: `x => x < 5`.

Return the collection with its leading elements for which the predicate returns True removed; the remaining elements are returned unfiltered.

```epsil
dropWhile([1, 2, 3, 10, 4], x => x < 5)
// ➔ [10,4]
```

`dropWhile` is lazy. Once an element fails the predicate, the predicate is not
applied again: the rest of the collection is returned as it is.

```epsil
dropWhile([1, 2, 3, 10, 1], x => x < 5)
// ➔ [10,1]
take(dropWhile(1..oo, x => x < 4), 3)
// ➔ [4,5,6]
```

See [`takeWhile`](#takewhile) for the leading elements.

<MathJson name="DropWhile">

`["DropWhile", xs, predicate]`.

```json example
["DropWhile", ["List", 1, 2, 3, 10, 1], ["Function", ["Less", "x", 5], "x"]]
// ➔ ["List", 10, 1]
```

</MathJson>

### Element

`(any, any, boolean?) -> boolean`

Test whether a value is an element of a collection. Optional third argument is a boolean expression (condition) for filtered iteration in Sum/Product.

Element supports two modes of operation:
1. Set membership: Element(3, [List, 1, 2, 3]) checks if 3 is in the list
2. Type-style membership: Element(x, integer) checks if x has type integer

Type-style membership works with:
- Mathematical sets: Integers, RealNumbers, ComplexNumbers, etc.
- Type names: integer, rational, real, number, positive_integer, etc.
- Invalid type names remain unevaluated (e.g., Element(2, "Booleans"))

```epsil
3 in set(1, 2, 3)
// ➔ true
```

<MathJson name="Element" latex={["\\in"]} />

### emptySet

constant `set`

The empty set, a set containing no elements.

```epsil
isEmpty(emptySet)
// ➔ true
```

<MathJson name="EmptySet" latex={["\\emptyset"]} />

### endsWith

`(xs: indexed_collection<T>, suffix: indexed_collection<T>) -> boolean where T`

- `xs` — The list or string to test. Sample: `[1, 2, 3]`.
- `suffix` — The run of elements that must end the collection. Sample: `[2, 3]`.

Return `True` when the indexed collection ends with `suffix` as a contiguous subsequence.

On a string the suffix is matched character by character, so a suffix that would begin inside a grapheme cluster does not match. An empty suffix matches everything.

```epsil
endsWith([1, 2, 3], [2, 3])
// ➔ true
```

An empty suffix is `True`. `endsWith` reads the end of the collection, so it
needs a collection of known length; otherwise it stays unevaluated.

```epsil
endsWith(1..oo, [2, 3])
// ➔ EndsWith(1..oo, [2,3])
```

A suffix that would begin inside a grapheme cluster does not match: the only
character of `"e\u{301}"` is `é`, which is not the combining accent.

```epsil
endsWith("hello", "lo")
// ➔ true
endsWith("e\u{301}", "\u{301}")
// ➔ false
```

<MathJson name="EndsWith">

`["EndsWith", xs, suffix]`.

```json example
["EndsWith", ["List", 1, 2, 3], ["List", 2, 3]]
// ➔ "True"
```

```json example
["EndsWith", {str: "hello"}, {str: "lo"}]
// ➔ "True"
```

</MathJson>

### extendedComplexNumbers

constant `set<complex | infinity>`

The set of all complex numbers, including infinities.

```epsil
complexInfinity in extendedComplexNumbers
// ➔ true
```

<MathJson name="ExtendedComplexNumbers" latex={["\\overline\\C"]} />

### extendedIntegers

constant `set<integer | signed_infinity>`

The set of all integers, including infinities.

```epsil
Infinity in extendedIntegers
// ➔ true
```

<MathJson name="ExtendedIntegers" latex={["\\overline\\Z"]} />

### extendedRationalNumbers

constant `set<rational | signed_infinity>`

The set of all rational numbers, including infinities.

```epsil
-Infinity in extendedRationalNumbers
// ➔ true
```

<MathJson name="ExtendedRationalNumbers" latex={["\\overline\\Q"]} />

### extendedRealNumbers

constant `set<real | signed_infinity>`

The set of all real numbers, including infinities.

```epsil
-Infinity in extendedRealNumbers
// ➔ true
```

<MathJson name="ExtendedRealNumbers" latex={["\\overline\\R"]} />

### field

`(value: any, field: string) -> unknown`

- `value` — The record, the dictionary, or the value of a nominal type with named fields. Sample: `{x: 1, y: 2}`.
- `field` — The name of the field. Sample: `"y"`.

Return the named field of a value: `p.x` in Epsil.

On a record or dictionary value, `field(d, "x")` behaves exactly as `d["x"]` (`At` semantics, including the absence marker for a key a dictionary may not have).

On a value of a NOMINAL type whose definition body has named fields (a record body, or a named-tuple body), the field is resolved through the type definition — the sanctioned accessor window of the nominal-types design (D6/§4.5b D16). This does not make the value a collection: `first(p)` and `p["x"]` keep rejecting.

A field name that is not in a record/named-tuple definition is a static defect (the result type is `error`); on an unknown-typed operand the expression stays symbolic.

Record types are closed: on an operand of a record type, a field name that the type does not list is refused when the expression is boxed (`unknown-field`). An optional field (`b: string?`) that the value leaves out reads as the absent value of its type: `missing`, or `NaN` for a numeric field.

```epsil
{x: 1, y: 2}.y
// ➔ 2
```

On a value of a nominal type whose definition has named fields, a record body
or a named-tuple body, the field is read through the definition. This does not
make the value a collection: `first(p)` and `p["x"]` are still rejected. A
name that is not a field of the definition is an error.

```epsil
type Circle = tuple<radius: number>
Circle(2).radius
// ➔ 2
type Circle = tuple<radius: number>
Circle(2).area
// ➔ error: `area` is not a field; the fields are `radius` at `Circle(2)`
type Circle = tuple<radius: number>
first(Circle(2))
// ➔ error: Expected `indexed_collection | tuple`, got `Circle`
```

On an operand whose type is unknown, `Field` stays symbolic:

```epsil
q.x
// ➔ Field(q, "x")
```

<MathJson name="Field">

`["Field", value, field]`. On a record or a dictionary,
`["Field", d, "'x'"]` is `["At", d, "'x'"]`, including the absence marker for
a key that the dictionary does not have.

```json example
["Field", ["Dictionary", ["KeyValuePair", "'a'", 10]], "'a'"]
// ➔ 10
```

</MathJson>

### filter

`(xs: collection<T>, predicate: (T) any -> boolean) -> collection where T`

- `xs` — The collection to filter. Sample: `[1, 2, 3, 4, 5, 6]`.
- `predicate` — The test that each kept element passes. Sample: `x => x > 2`.

Return the elements of the collection for which the predicate function returns True.

Equivalent to `[x for x in xs if p(x)]`.

The collection is the first argument and the predicate the second. `map` has the opposite order, `map(f, xs)`, because it takes any number of collections after its function.

```epsil
filter([1, 2, 3, 4, 5, 6], x => x % 2 == 0)
// ➔ [2,4,6]
```

An indexed collection (a list or a range) gives a `list` of the
elements that are kept, never the shape or the length of the source, since
filtering changes the length. A set gives a set.

```epsil
[filter([5, 2, 10], _ < 10), filter(1..6, isPrime)]
// ➔ [[5,2],[2,3,5]]
filter(set(5, 2, 10, 18), _ < 10)
// ➔ Set(2, 5)
```

The predicate must return a boolean:

```epsil
filter([1, 2, 3], x => x)
// ➔ error: Expected `(integer) any -> boolean`, got `(x: integer) -> integer` at `Function(do {x}, x)`
```

<MathJson name="Filter">

`["Filter", xs, predicate]`.

```json example
["Filter", ["List", 5, 2, 10, 18], ["Less", "_", 10]]
// ➔ ["List", 5, 2]
```

</MathJson>

### find

`(xs: indexed_collection<T>, predicate: (T) any -> boolean) -> any where T: any`

- `xs` — The collection to search, from its first element. Sample: `[1, 4, 9, 16]`.
- `predicate` — The test that the element found passes. Sample: `x => x > 5`.

Return the first element of the collection satisfying the predicate. When no element satisfies it, return the absent value of the domain of the elements: `NaN` for numbers, a point whose coordinates are all `NaN` for points, and `missing` otherwise.

```epsil
find([1, 4, 9, 16], x => x > 5)
// ➔ 9
```

When no element satisfies the predicate, the result is the value that a read
out of range of the same collection gives. Use
[`Coalesce`](/reference/core/#coalesce) to give a default.

```epsil
find([5, 2, 10, 18], _ > 100)
// ➔ NaN
find([(1, 2), (3, 4)], p => first(p) > 9)
// ➔ (NaN, NaN)
find(["a", "b"], s => s == "z")
// ➔ missing
Coalesce(find([5, 2, 10, 18], _ > 100), 0)
// ➔ 0
```

<MathJson name="Find">

`["Find", xs, predicate]`.

```json example
["Find", ["List", 5, 2, 10, 18], ["Greater", "_", 9]]
// ➔ 10

["Find", ["List", 5, 2, 10, 18], ["Greater", "_", 100]]
// ➔ "NaN"
```

</MathJson>

### first

`(xs: indexed_collection<any> | tuple, default: any?) -> any`

- `xs` — The list or string. Sample: `[7, 8, 9]`.
- `default` — The result for an empty collection; without it, an empty collection gives the absent value of its elements, `NaN` for numbers and `Missing` otherwise. Sample: `0`.

The first element of an indexed collection or tuple.

The call stays unevaluated while the source could still resolve to an indexed collection or tuple.

```epsil
first([7, 8, 9])
// ➔ 7
```

`first(xs)` is `xs[1]`. With a second argument, that argument is the value
when the collection is empty; without it, the value is the absence marker of
[`At`](#at).

```epsil
first((x, y))
// ➔ x
first([], 0)
// ➔ 0
```

<MathJson name="First">

`["First", xs]`, `["First", xs, default]`.

```json example
["First", ["List", 5, 2, 10, 18]]
// ➔ 5

["First", ["List"], 0]
// ➔ 0
```

</MathJson>

### flatMap

`(xs: collection<T>, mapping: (T) any -> U) -> list where T, U`

- `xs` — The collection to map over. Sample: `[1, 2, 3]`.
- `mapping` — The function applied to each element; a collection result other than a string is spliced into the result, and a string or any other value is kept as one element. Sample: `x => [x, x]`.

Map a function over a collection and concatenate the results into a single list, splicing collection-valued results and keeping scalar results as single elements.

The collection is the first argument, as for `filter`. `map` has the opposite order, `map(f, xs)`, because it takes any number of collections after its function.

```epsil
flatMap([1, 2, 3], x => [x, x])
// ➔ [1,1,2,2,3,3]
```

A result that is a collection is spliced into the output. A result that is
not a collection is kept as one element; it is not an error.

```epsil
flatMap([1, 2, 3], x => 1..x)
// ➔ [1,1,2,1,2,3]
flatMap([1, 2, 3], x => 2x)
// ➔ [2,4,6]
```

`flatMap` is lazy: the elements are computed when they are read.

<MathJson name="FlatMap">

`["FlatMap", xs, f]`.

```json example
["FlatMap", ["List", 1, 2, 3], ["Function", ["List", "x", "x"], "x"]]
// ➔ ["List", 1, 1, 2, 2, 3, 3]
```

</MathJson>

### fold

`(reducer: (unknown, T) any -> unknown, initial: value, xs: collection<T>) -> value where T`

- `reducer` — The function of the accumulator and the next element, which returns the new accumulator. Sample: `(acc, x) => acc + x`.
- `initial` — The accumulator before the first element, and the result for an empty collection. Sample: `0`.
- `xs` — The collection, read from its first element to its last. Sample: `[1, 2, 3, 4]`.

Fold a collection to a single value, applying a binary function f(accumulator, element) left to right from an initial value.

The function is the first argument and the collection the last. `reduce` does the same with the collection first: `reduce(xs, f, initial)`.

```epsil
fold((a, b) => a + b, 0, [1, 2, 3, 4])
// ➔ 10
```

`fold` is [`reduce`](#reduce) with the function first. Without an initial
value, it starts from the first element: `fold(f, xs)` is `reduce(xs, f)`.

```epsil
fold((acc, x) => acc * 10 + x, 0, [1, 2, 3])
// ➔ 123
fold(max, [3, 9, 2])
// ➔ 9
```

<MathJson name="Fold">

`["Fold", f, initial, xs]`, `["Fold", f, xs]`.

```json example
["Fold", "Add", 0, ["List", 1, 2, 3, 4]]
// ➔ 10

["Fold", "Add", ["Sqrt", 2], ["List"]]
// ➔ ["Sqrt", 2]
```

</MathJson>

### groupBy

`(xs: collection<T>, key: (T) any -> unknown) -> dictionary<list> where T`

- `xs` — The collection to group. Sample: `[1, 2, 3, 4, 5]`.
- `key` — The function whose value names the group of an element; the keys of the dictionary are its values as strings. Sample: `x => x % 2`.

Partition the collection into a dictionary of lists based on the key returned by the function.

```epsil
groupBy(["apple", "fig", "pear", "kiwi"], length)
// ➔ {"3": ["fig"], "4": ["pear","kiwi"], "5": ["apple"]}
```

The keys of a dictionary are strings, so the key that the function returns
is converted to a string.

```epsil
groupBy([1, 2, 3, 4], isEven)
// ➔ {"False": [1,3], "True": [2,4]}
```

<MathJson name="GroupBy">

`["GroupBy", xs, key]`.

```json example
["GroupBy", ["List", 1, 2, 3, 4], ["IsEven", "_"]]
// ➔ {"dict": {"False": [1, 3], "True": [2, 4]}}
```

</MathJson>

### imaginaryNumbers

constant `set<imaginary>`

The set of all imaginary numbers.

```epsil
3i in imaginaryNumbers
// ➔ true
```

<MathJson name="ImaginaryNumbers" latex={["\\imaginaryI\\R"]} />

### indexOf

`(xs: indexed_collection<any>, element: any) -> integer`

- `xs` — The list or string to search; the elements of a string are its characters. Sample: `[10, 20, 30]`.
- `element` — The value to find, compared structurally. Sample: `20`.

Return the 1-based index of the first occurrence of value in collection, or 0 if not found. The comparison is structural, so an absent value is found where the same marker sits: `indexOf([1, NaN], NaN)` is 2. Stays unevaluated when the collection cannot be searched (a symbol with no value, an unbounded source with no match).

```epsil
indexOf([10, 20, 30], 20)
// ➔ 2
```

`indexOf` searches for one element, so in a list of lists the value is a
whole row. To search for a run of several consecutive elements, a sublist or
a substring, use [`rangeOf`](#rangeof).

```epsil
[indexOf([5, 2, 10, 2], 2), indexOf([5, 2, 10, 2], 42)]
// ➔ [2,0]
indexOf([[1, 2], [3, 4]], [3, 4])
// ➔ 2
```

<MathJson name="IndexOf">

`["IndexOf", xs, value]`.

```json example
["IndexOf", ["List", 5, 2, 10, 2], 2]
// ➔ 2
```

</MathJson>

### indexWhere

`(xs: indexed_collection<T>, predicate: (T) any -> boolean) -> integer where T`

- `xs` — The collection to search. Sample: `[1, 4, 9, 16]`.
- `predicate` — The test applied to each element, in order. Sample: `x => x > 5`.

Return the 1-based index of the first element satisfying the predicate, or 0 if not found. Stays unevaluated when the collection cannot be searched (a symbol with no value, an unbounded source with no match).

```epsil
indexWhere([1, 4, 9, 16], x => x > 5)
// ➔ 3
```

```epsil
[indexWhere([5, 2, 10, 18], _ > 9), indexWhere([5, 2, 10, 18], _ > 99)]
// ➔ [3,0]
```

<MathJson name="IndexWhere">

`["IndexWhere", xs, predicate]`.

```json example
["IndexWhere", ["List", 5, 2, 10, 18], ["Greater", "_", 9]]
// ➔ 3
```

</MathJson>

### insert

`(xs: indexed_collection<T>, index: integer, element: T) -> list<T> where T: any`

- `xs` — The collection; a string gives a list of its characters. Sample: `[1, 2, 4]`.
- `index` — The 1-based position of the inserted element, from 1 to n + 1; a negative index counts from the end, -1 appending. Sample: `3`.
- `element` — The value to insert. Sample: `3`.

Return a copy of the indexed collection with `element` inserted before the 1-based `index`.

`index` may range from 1 to n+1 (n+1 appends). A negative index counts from the end, with -1 appending at the end (Elixir semantics).

An out-of-range, zero, or non-integer index leaves the expression unevaluated.

```epsil
insert([1, 2, 4], 3, 3)
// ➔ [1,2,3,4]
```

The element at the index and the elements after it move one position to the
right; the index `n + 1` appends. A negative index counts from the end:
`-1` appends, and `-2` inserts before the last element.

```epsil
[insert([1, 2, 3], 2, 99), insert([1, 2, 3], 4, 99)]
// ➔ [[1,99,2,3],[1,2,3,99]]
[insert([1, 2, 3], -1, 99), insert([1, 2, 3], -2, 99)]
// ➔ [[1,2,3,99],[1,2,99,3]]
```

The collection is not changed. An index out of range, or a symbol, leaves
the call unevaluated.

```epsil
insert([1, 2, 3], 9, 99)
// ➔ Insert([1,2,3], 9, 99)
```

<MathJson name="Insert">

`["Insert", xs, index, value]`.

```json example
["Insert", ["List", 1, 2, 3], 2, 99]
// ➔ ["List", 1, 99, 2, 3]
```

</MathJson>

### integers

constant `set<integer>`

The set of all finite integers.

```epsil
-7 in integers
// ➔ true
```

<MathJson name="Integers" latex={["\\mathbb{Z}"]} />

### intersection

`(any+) -> set`

- arguments 1, … — A set or another finite collection, whose duplicate elements count once. Sample: `Set(1, 2, 3)`.

Return the intersection of one or more collections as a set.

```epsil
intersection(set(1, 2, 3), set(2, 3, 4))
// ➔ Set(2, 3)
```

<MathJson name="Intersection" latex={["\\cap"]} />

### interval

`(start: number, end: number) -> set<real>`

- `start` — The lower endpoint, included unless it is wrapped in `Open`; it may be `-oo`. Sample: `0`.
- `end` — The upper endpoint, included unless it is wrapped in `Open`; it may be `+oo`. Sample: `1`.

A set of real numbers between two endpoints. The endpoints may or may not be included.

```epsil
0.5 in interval(0, 1)
// ➔ true
```

An interval is a set of real numbers. Each bound is included unless it is
wrapped in `Open`. `Closed` marks an included bound explicitly. An infinite
bound is never included: `+oo` is not a real number. The integers between two
bounds are a range instead, written `a..b`.

```epsil
[0 in interval(0, 1), 1.5 in interval(1, 2), 1.5 in 1..2]
// ➔ [true,true,false]
[0 in interval(Open(0), 1), 1 in interval(0, Open(1))]
// ➔ [false,false]
[5 in interval(0, oo), oo in interval(0, oo)]
// ➔ [true,false]
type(interval(0, 1))
// ➔ TypeFrom("set<real>")
```

An interval cannot be enumerated. A quantifier over one is not decided by
trying its elements: see
[Quantifier evaluation](/reference/logic/#quantifier-evaluation).

<MathJson name="Interval">

`["Interval", a, b]`, with `["Open", a]` or `["Closed", a]` for a bound:
`["Interval", ["Open", 0], 1]` is the interval from 0 to 1 without 0. In
LaTeX, `[a, b]` is closed, `(a, b)` and `]a, b[` are open, and `[a, b)` and
`(a, b]` are half-open. See the notation table of the
[Sets](/compute-engine/reference/sets/) reference.

</MathJson>

### isEmpty

`(collection<any>) -> boolean`

- argument 1 — The collection or string to test. Sample: `[1, 2, 3]`.

Return True if the collection is empty, False otherwise.

```epsil
isEmpty([])
// ➔ true
```

A symbol that is not known to be a collection leaves the answer open. A
string is a collection of characters.

```epsil
[isEmpty([5, 2, 10, 18]), isEmpty("Hello"), isEmpty("")]
// ➔ [false,false,true]
isEmpty(x)
// ➔ IsEmpty(x)
```

<MathJson name="IsEmpty">

`["IsEmpty", xs]`.

```json example
["IsEmpty", ["List"]]
// ➔ "True"
```

</MathJson>

### iterate

`(f: function, initial: any?) -> list`

- `f` — The function that computes each element from its 1-based index and the previous element, or from the previous element alone when it takes one argument. Sample: `x => 2x`.
- `initial` — The value before the first element, `Nothing` by default. Sample: `1`.

Produce an infinite sequence by repeatedly applying a function to the previous value, starting with an initial value.

The function is invoked as `f(index, acc)`: `index` is the 1-based position of the element being produced, and `acc` is the previous element — the `initial` value when producing element 1. Element `k` is therefore `f(k, element(k-1))`.

A function whose type says it is UNARY is applied to the accumulator alone (`iterate(2 * _, 1)` produces `[2, 4, 8, 16, …]`); a statically-unknown arity keeps the two-argument form.

```epsil
take(iterate(x => 2x, 1), 5)
// ➔ [2,4,8,16,32]
```

The initial value is not an element of the collection: element 1 is the
function applied to it. With no initial value, it is `Nothing`. Use
[`take`](#take) to get a finite number of elements.

A function with two parameters receives the 1-based index and the previous
element; here the factorials. A function with one parameter, including the
`_` shorthand, receives the previous element only.

```epsil
take(iterate((n, acc) => n * acc, 1), 5)
// ➔ [1,2,6,24,120]
take(iterate(_ * 2, 1), 5)
// ➔ [2,4,8,16,32]
take(iterate(x => [x]), 2)
// ➔ [[nothing],[[nothing]]]
```

<MathJson name="Iterate">

`["Iterate", f]`, `["Iterate", f, initial]`.

```json example
["Take", ["Iterate", ["Add", "_", 2], 7], 5]
// ➔ ["List", 9, 11, 13, 15, 17]

["Take", ["Iterate", ["Function", ["Multiply", "n", "acc"], "n", "acc"], 1], 5]
// ➔ ["List", 1, 2, 6, 24, 120]
```

</MathJson>

### join

`((T+) -> T where T: string) & (((collection<any> | tuple)*) -> collection) & (((character | collection<any> | tuple)*) -> collection)`

- arguments 1, … — A collection or string whose elements are spliced into the result (strings alone give their concatenation), or another value, such as a tuple, added as one element. Sample: `"ab"`.

Join the elements of some collections into a flat collection.

A tuple operand is appended as a single element, not spliced.

An operand typed as a tuple only because a coordinate is not known yet, such as `pointList(pointX(p), 0, pointY(p))` with `p` not declared, is read by its value: a list of points is spliced.

A scalar operand is appended as a single element too: `join([1, 2], 3)` is `[1, 2, 3]`.

When every operand is a string, the result is their concatenation as a string: `join` is the variadic string concatenation.

```epsil
join([1, 2], [3, 4])
// ➔ [1,2,3,4]
```

```epsil
join("ab", "cd")
// ➔ "abcd"
```

Collections are immutable: `join` returns a new collection and does not
change its arguments.

When the arguments are of different kinds, the result is a list of the
elements of the first collection followed by those of the next ones. When
any argument is a set, the result is a set, and an element that occurs more
than once is kept once.

```epsil
join([5, 2, 10, 18], [1, 2, 3])
// ➔ [5,2,10,18,1,2,3]
[join(set(1, 2), set(2, 3)), join(set(1, 2), [2, 3])]
// ➔ [Set(1, 2, 3),Set(1, 2, 3)]
```

The kind of the result depends on the arguments, not on the context. When
one argument is not a string, a string argument contributes its characters.

```epsil
join("ab", characters("cd"))
// ➔ ["a","b","c","d"]
```

To join the elements of one collection of strings into a string, with an
optional separator, use [`stringJoin`](/reference/core/#stringjoin).

When every argument is a string, the result is their concatenation, a
string. The result is segmented again, so it can have fewer characters than
the arguments together (see
[The re-segmentation caveat](/reference/core/#the-re-segmentation-caveat)).

```epsil
join("ab", "cd", "ef")
// ➔ "abcdef"
[join("e", "\u{301}"), length(join("e", "\u{301}"))]
// ➔ ["é",1]
```

String interpolation also concatenates a few strings: `"{a}{b}"`. It
converts each value to text, where `join` concatenates strings only and
reads any other argument as a collection or an element.

```epsil
join("ab", 1)
// ➔ ["a","b",1]
```

<MathJson name="Join">

`["Join", xs, ys, …]`.

```json example
["Join", ["List", 5, 2, 10, 18], ["List", 1, 2, 3]]
// ➔ ["List", 5, 2, 10, 18, 1, 2, 3]

["Join", ["Set", 1, 2], ["List", 2, 3]]
// ➔ ["Set", 1, 2, 3]

["Join", {str: "ab"}, {str: "cd"}]
// ➔ "abcd"
```

```json example
["Join", {str: "ab"}, {str: "cd"}, {str: "ef"}]
// ➔ "abcdef"

["Join", {str: "ab"}, ["Characters", {str: "cd"}]]
// ➔ ["List", ["CharacterFrom", "'a'"], ["CharacterFrom", "'b'"], ["CharacterFrom", "'c'"], ["CharacterFrom", "'d'"]]
```

</MathJson>

### KeyValuePair

`(key: string, value: T) -> tuple<string, T> where T`

A key/value pair

```epsil
Dictionary(KeyValuePair("a", 1), KeyValuePair("b", 2))
// ➔ {"a": 1, "b": 2}
```

### keys

`(dictionary<any>) -> list<string>`

- argument 1 — The dictionary whose keys are listed. Sample: `{"a": 1, "b": 2}`.

Return a list of the keys of a dictionary.

```epsil
keys({"a": 1, "b": 2})
// ➔ ["a","b"]
```

The keys are in the iteration order of the dictionary, which is the order of
the entries.

```epsil
keys({"b": 1, "a": 2})
// ➔ ["b","a"]
```

<MathJson name="Keys">

`["Keys", dictionary]`.

```json example
["Keys", ["Dictionary", ["KeyValuePair", "'a'", 1], ["KeyValuePair", "'b'", 2]]]
// ➔ ["List", "'a'", "'b'"]
```

</MathJson>

### last

`(xs: indexed_collection<any> | tuple, default: any?) -> any`

- `xs` — The collection or string. Sample: `[7, 8, 9]`.
- `default` — The value returned when the collection is empty; without it, an empty collection gives the absent value of its elements, `NaN` for numbers and `Missing` otherwise. Sample: `0`.

The last element of an indexed collection or tuple.

The call stays unevaluated while the source could still resolve to an indexed collection or tuple.

```epsil
last([7, 8, 9])
// ➔ 9
```

`last(xs)` is `xs[-1]`. With a second argument, that argument is the value
when the collection is empty.

```epsil
last([], 0)
// ➔ 0
```

<MathJson name="Last">

`["Last", xs]`, `["Last", xs, default]`.

```json example
["Last", ["List", 5, 2, 10, 18]]
// ➔ 18
```

</MathJson>

### length

`(any) -> infinity | integer`

- argument 1 — The collection or string to measure. Sample: `[5, 6, 7]`.

Number of elements in a collection. Returns +oo for an infinite collection (an unbounded Range, `integers`, `repeat(5)`, an interval), as `count` does, an `incompatible-type` error for an operand that is decidably not a collection, `missing` for an absent operand, and stays unevaluated for a collection whose size is not known (a `filter` over an infinite source).

```epsil
length([5, 6, 7])
// ➔ 3
```

```epsil
length("hello")
// ➔ 5
```

An unbounded collection has an infinite length, which is why the result type
is `infinity | integer`: the type `integer` is finite. A symbol with no
value stays unevaluated, and a value that is not a collection is an error.

```epsil
length(1..oo)
// ➔ +oo
length(x)
// ➔ Length(x)
length(5)
// ➔ error: Expected `collection`, got `5` at `5`
```

The length of `Missing` is `Missing`. A list that holds `Missing` keeps its
length.

```epsil
length(Missing)
// ➔ missing
length([1, Missing])
// ➔ 2
```

For a collection, `length` and [`count`](#count) give the same result.

<MathJson name="Length">

`["Length", xs]`.

```json example
["Length", ["List", 5, 2, 10, 18]]
// ➔ 4
```

</MathJson>

### linspace

`(start: number, end: number?, count: number?) -> list<number>`

- `start` — The first value; when it is the only argument, it is the last value and the sequence starts at 1. Sample: `0`.
- `end` — The last value. Sample: `1`.
- `count` — The number of values, 50 by default; 1 gives the start alone, and 0 or less an empty list. Sample: `5`.

A sequence of evenly spaced numbers between a start and end value, both endpoints included.

```epsil
linspace(0, 1, 5)
// ➔ [0,0.25,0.5,0.75,1]
```

The name is short for "linearly spaced", after the
[MATLAB function](https://mathworks.com/help/matlab/ref/linspace.html). It is
like `Range`, but the third argument is the number of elements instead of the
step. With no count, there are 50 elements. With one argument, the argument
is the upper bound and the lower bound is 1. The bounds can be descending.

```epsil
count(linspace(3, 10))
// ➔ 50
take(linspace(2), 3)
// ➔ [1,1.0204081632653061,1.0408163265306123]
linspace(10, 1, 10)
// ➔ [10,9,8,7,6,5,4,3,2,1]
```

When a bound is an infinity or `NaN`, the samples cannot be computed and the
collection has no value: a read such as `sum`, `count`, `max`, an index or
`Element` stays unevaluated. With a count of 0 there are no samples, and the
collection is empty whatever the bounds.

```epsil
count(linspace(0, oo, 3))
// ➔ Count(Linspace(0, +oo, 3))
count(linspace(0, oo, 0))
// ➔ 0
```

Compiled code gives `NaN` for a collection that has no value.

<MathJson name="Linspace">

`["Linspace", upper]`, `["Linspace", lower, upper]`,
`["Linspace", lower, upper, count]`.

```json example
["Linspace", 1, 10, 5]
// ➔ ["List", 1, 3.25, 5.5, 7.75, 10]

["Count", ["Linspace", 0, "PositiveInfinity", 0]]
// ➔ 0
```

</MathJson>

### List

`(any*) -> list`

An ordered collection of elements (a list).

```epsil
List(1, 2, 3)
// ➔ [1,2,3]
```

A list is an **indexed** collection: its elements are in order, and an element
may be repeated. The type of a list is `list<T>`, where `T` is the type of its
elements; `list` is short for `list<any>`.

A **vector** is a list of numbers, and a **matrix** is a list of rows, each
row a list of numbers. See the [Linear Algebra](/reference/linear-algebra/)
library for the operations on vectors, matrices and tensors.

```epsil
[[1, 2, 3], [4, 5, 6]]
// ➔ [[1,2,3],[4,5,6]]
```

#### Spread

`...xs` in a list literal splices the elements of the collection `xs` into the
list. An element that is not spread is kept as written, also when it is a
collection.

```epsil
let xs = [1, 2]; [...take(xs, 1), 9, ...drop(xs, 1)]
// ➔ [1,9,2]
let xs = [1, 2]; [...xs, 1..3]
// ➔ [1,2,1..3]
```

A string is an indexed collection of characters, so it spreads into its
characters. A tuple is a unit and does not spread: convert it with
[`listFrom`](/reference/collections/#listfrom) first. A scalar spreads as
itself.

```epsil
[..."ab", "c"]
// ➔ ["a","b","c"]
[...(1, 2)]
// ➔ error: Spread tuple at `(1, 2)`
[...5, 6]
// ➔ [5,6]
```

The list becomes a plain list when every spread operand is a finite
collection and the total number of elements is within the materialization
cap. An infinite operand keeps the list lazy:

```epsil
[...(1..oo)]
// ➔ [1,2,3,4,5,...]
take([...(1..oo)], 3)
// ➔ [1,2,3]
```

A set literal accepts spread elements the same way, and removes duplicates. A
dictionary literal merges spread dictionaries; on a key that occurs twice, the
later entry wins.

```epsil
set(1, ...[2, 2, 3])
// ➔ Set(1, 2, 3)
let d = {"a": 1, "b": 2}; {...d, "a": 5}
// ➔ {"a": 5, "b": 2}
```

<MathJson name="List" latex={["[","]"]}>

`["List", ...elements]`. A matrix is a `List` of rows:
`["List", ["List", 1, 2, 3], ["List", 4, 5, 6], ["List", 7, 8, 9]]`.

A `["Spread", xs]` element splices `xs` at canonicalization. A literal list
splices immediately; a symbolic or lazy operand lowers to the equivalent
`ListJoin` expression (a lone spread `["List", ["Spread", "xs"]]` is
`["ListJoin", "xs"]`). When the literal is evaluated, the `ListJoin` becomes a
`List` once every spread operand is a finite collection and the total number
of elements is within `ce.maxCollectionSize`.

```json example
["List", ["Spread", ["List", 1, 2]], 3]
// ➔ ["List", 1, 2, 3]

["List", ["Spread", ["Range", 1, "PositiveInfinity"]]]
// ➔ ["ListJoin", ["Range", 1, "PositiveInfinity"]]
```

In LaTeX, a list is `\lbrack 42, 3.14, x, y \rbrack`, and an element
`Nothing` is `\mathrm{Nothing}`. A list of lists can also be written with a
`;` separator, `\lbrack 1, 2, 3 ; 4, 5, 6 \rbrack`, and a matrix with an
environment such as `\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}`. The
`Delimiter` function changes the delimiters and separator used to serialize a
list: `["Delimiter", xs, "<;>"]` serializes `["List", 5, 2, 10, 18]` as
`\langle5;2;10;18\rangle`.

</MathJson>

### listFrom

`(value*) -> list`

- arguments 1, … — A collection whose elements are added to the list in order, or another value that is added as one element. Sample: `[1, 2]`.

Create a list from the elements of a collection.

```epsil
listFrom(set(1, 2), 3..4)
// ➔ [1,2,3,4]
```

Materializing a collection evaluates all its elements and stores them, so
the collection must be finite; over an infinite collection, `listFrom` stays
unevaluated. A string is a collection of characters.

```epsil
listFrom(1..3)
// ➔ [1,2,3]
listFrom("abc")
// ➔ ["a","b","c"]
listFrom(1..oo)
// ➔ ListFrom(1..oo)
```

<MathJson name="ListFrom">

`["ListFrom", xs]`.

```json example
["ListFrom", ["Range", 1, 3]]
// ➔ ["List", 1, 2, 3]
```

</MathJson>

### ListJoin

`(((collection<any> | tuple)*) -> list) & (((character | collection<any> | tuple)*) -> list)`

Join the elements of some collections into a list.

This is the canonical form of a list literal with a spread: `[...a, 0]` is `ListJoin(a, [0])`.

The result is a list whatever the kind of the operands: the elements of a set operand are included in the iteration order of the set, without deduplication.

A tuple operand is included as a single element, and so is a scalar operand.

```epsil
ListJoin(set(3, 1), [0])
// ➔ [1,3,0]
```

### map

`(mapping: (T) any -> U, collection<T>+) -> indexed_collection where T, U`

- `mapping` — The function applied to each element, with one argument per collection. Sample: `x => x^2`.
- arguments 2, … — A collection; with several, the result has the length of the shortest. Sample: `[1, 2, 3]`.

Return the collection where each element has been transformed by the mapping function.

With a single collection, equivalent to `[f(x) for x in xs]`. With multiple collections, combines them element-wise (like `zipWith`): `Map(f, xs, ys) = [f(x1, y1), f(x2, y2), …]`, with the length of the shortest input.

With multiple collections, a set, a dictionary or a record has no positions to pair, and it is an `incompatible-type` error, as for `zip`. Over a single set or dictionary, `map` gives a collection of the results.

The mapping function is the first argument, because `map` takes any number of collections after it. Most other operations that take a function, such as `filter`, `flatMap` and `reduce`, take one collection and put it first: `filter(xs, p)`. `map(xs, f)` is an `incompatible-type` error.

```epsil
map(x => x^2, [1, 2, 3])
// ➔ [1,4,9]
```

The function is the first argument, followed by one or more collections.
With several collections, the function receives one element of each, and the
result has the length of the shortest collection.

```epsil
map(_ * 2, [5, 2, 10, 18])
// ➔ [10,4,20,36]
map((x, y) => x + y, [1, 2, 3], [10, 20])
// ➔ [11,22]
```

#### The number of arguments of a callback

The number of collections is the number of arguments the function receives.
A function literal, or a function with a known signature, whose number of
parameters cannot match it is a `callback-arity` error before evaluation.

```epsil
map((p, q) => p + q, [1, 2, 3])
// ➔ error: Map calls its callback with 1 argument (each element of the collection); `(p, q) => p + q` declares 2 parameters
```

The same rule holds for every function that takes a callback:

- `filter`, `any`, `all`, `count`, `takeWhile`, `flatMap` and their kin
  pass one argument, the element.
- `reduce`, `fold` and `scan` pass two, the accumulator and the element.
- `tabulate` passes one index per dimension.
- `sort` and `ordering` accept a key (one argument) or a comparator (two),
  and `iterate` accepts `f(previous)` or `f(index, previous)`.

A function with no parameter, such as `() => 42`, is a constant and is
accepted at any number of arguments. To take a pair apart, use a tuple
parameter, `((p, q)) => …`, which is one parameter.

```epsil
map(() => 42, [1, 2])
// ➔ [42,42]
map(((p, q)) => p + q, [(1, 2), (3, 4)])
// ➔ [3,7]
```

#### Elements the function cannot accept

An element that the function cannot accept is kept as an error cell, and the
other elements are mapped. The `epsil` command line reports a result that
holds an error cell as a runtime error, so the example reads the cells one by
one.

```epsil
let L = map(sqrt, [16, "banana"])
[L[1], isError(L[2])]
// ➔ [4,true]
```

An absent element (`Missing`) gives `Missing` under a numeric function, and
an `incompatible-type` error cell under a text function such as
`toUpperCase`. A function with a parameter declared as a number or a point
gives `Missing` for an absent element, without running its body.

```epsil
map(x => sqrt(x), [16, Missing, 81])
// ➔ [4,missing,9]
map((x: integer) => x > 0, [1, Missing])
// ➔ [true,missing]
```

<MathJson name="Map">

`["Map", f, xs]`, `["Map", f, xs, ys, …]`. A tuple parameter is
`["Function", body, ["Tuple", "p", "q"]]`.

```json example
["Map", ["Function", ["Add", "x", 1], "x"], ["List", 5, 2, 10, 18]]
// ➔ ["List", 6, 3, 11, 19]

["Map",
  ["Function", ["Add", "x", "y"], "x", "y"],
  ["List", 1, 2, 3],
  ["List", 10, 20, 30]]
// ➔ ["List", 11, 22, 33]

["Map", ["Function", ["Add", "p", "q"], "p", "q"], ["List", 1, 2, 3]]
// ➔ ["Error", ["ErrorCode", "'callback-arity'", ...]]

["Map", "ToUpperCase", ["List", "'a'", "Missing"]]
// ➔ ["List", "'A'", ["Error", ["ErrorCode", "'incompatible-type'", ...], "Missing"]]
```

</MathJson>

### matrixSpace

MathJSON `MatrixSpace` · `(set<number>, integer<1..>, integer<1..>) -> set`

- argument 1 — The set of the entries. Sample: `realNumbers`.
- argument 2 — The number of rows. Sample: `2`.
- argument 3 — The number of columns. Sample: `3`.

The set of the matrices with `m` rows and `n` columns whose entries are elements of a number set.

`matrixSpace(realNumbers, m, n)` is ℝ^&#123;m×n&#125;, written `\mathbb{R}^{m\times n}`.

A dimension is a positive integer or a symbol. `Element(A, matrixSpace(F, m, n))` is `True` for a matrix of that shape whose entries are in `F`, and `False` for a matrix of another shape, or with an entry that is not in `F`. A symbol is decided from its type when the type settles the answer.

```epsil
matrixSpace(realNumbers, 2, 3)
// ➔ MatrixSpace(realNumbers, 2, 3)
```

```epsil
Element([[1, 2], [3, 4]], matrixSpace(realNumbers, 2, 2))
// ➔ true
```

### maxBy

`(xs: collection<T>, key: (T) any -> unknown) -> value where T`

- `xs` — The collection to search; the call stays unevaluated when it is empty or infinite. Sample: `["pear", "fig", "apple"]`.
- `key` — The function of one element whose largest value selects the element; the first such element wins a tie. Sample: `x => length(x)`.

Return the element of the collection that maximizes the given key function.

```epsil
maxBy(["pear", "fig", "apple"], length)
// ➔ "apple"
```

The result is an element, not its key. On a tie, the first element wins.
`maxBy` stays unevaluated on an empty or infinite collection, or when a
comparison of keys cannot be decided.

```epsil
[maxBy([-3, 1, -2], abs), maxBy([2, -2, 1], abs)]
// ➔ [-3,2]
maxBy([a, b], abs)
// ➔ MaxBy([a,b], abs)
```

<MathJson name="MaxBy">

`["MaxBy", xs, key]`.

```json example
["MaxBy", ["List", -3, 1, -2], ["Function", ["Abs", "x"], "x"]]
// ➔ -3
```

</MathJson>

### MemberCall

`(receiver: any, member: string, arguments: any*) -> unknown`

Call the member `name` of a value with the value as its first argument: `c.area(2)` in Epsil.

A parse-level node. Canonicalization rewrites it to `apply(field(c, "area"), 2)` when the receiver's type declares a field `area` (a stored function is called), or to the bare protocol call `area(c, 2)` when `area` is a protocol function member; a canonical expression never contains it.

### minBy

`(xs: collection<T>, key: (T) any -> unknown) -> value where T`

- `xs` — The collection to search; the call stays unevaluated when it is empty or infinite. Sample: `["pear", "fig", "apple"]`.
- `key` — The function of one element whose smallest value selects the element; the first such element wins a tie. Sample: `x => length(x)`.

Return the element of the collection that minimizes the given key function.

```epsil
minBy(["pear", "fig", "apple"], length)
// ➔ "fig"
```

The result is an element, not its key. On a tie, the first element wins.
`minBy` stays unevaluated on an empty or infinite collection, or when a
comparison of keys cannot be decided.

```epsil
minBy([-3, 1, -2], abs)
// ➔ 1
```

<MathJson name="MinBy">

`["MinBy", xs, key]`.

```json example
["MinBy", ["List", -3, 1, -2], ["Function", ["Abs", "x"], "x"]]
// ➔ 1
```

</MathJson>

### most

`((T) -> T where T: string) & ((indexed_collection<T>) -> list<T> where T: any)`

- argument 1 — The collection; an empty collection gives an empty result, and a string gives a string. Sample: `[7, 8, 9]`.

Return the collection without the last element.

If the collection has only one element, return an empty collection.

```epsil
most([7, 8, 9])
// ➔ [7,8]
```

`most(xs)` is `drop(xs, -1)`. Of a string, it is a string.

```epsil
most("hello")
// ➔ "hell"
```

<MathJson name="Most">

`["Most", xs]`.

```json example
["Most", ["List", 5, 2, 10, 18]]
// ➔ ["List", 5, 2, 10]
```

</MathJson>

### negativeIntegers

constant `set<integer>`

The set of all negative integers.

```epsil
-3 in negativeIntegers
// ➔ true
```

<MathJson name="NegativeIntegers" latex={["\\mathbb{Z}_{<0}"]} />

### negativeNumbers

constant `set<real>`

The set of all negative real numbers.

```epsil
-0.5 in negativeNumbers
// ➔ true
```

<MathJson name="NegativeNumbers" latex={["\\mathbb{R}_{<0}"]} />

### nonNegativeIntegers

constant `set<integer>`

The set of all non-negative integers.

```epsil
0 in nonNegativeIntegers
// ➔ true
```

<MathJson name="NonNegativeIntegers" latex={["\\mathbb{N}"]} />

### nonNegativeNumbers

constant `set<real>`

The set of all non-negative real numbers.

```epsil
0 in nonNegativeNumbers
// ➔ true
```

<MathJson name="NonNegativeNumbers" latex={["\\mathbb{R}_{\\geq0}"]} />

### nonPositiveIntegers

constant `set<integer>`

The set of all non-positive integers.

```epsil
0 in nonPositiveIntegers
// ➔ true
```

<MathJson name="NonPositiveIntegers" latex={["\\mathbb{Z}_{\\le0}"]} />

### nonPositiveNumbers

constant `set<real>`

The set of all non-positive real numbers.

```epsil
0 in nonPositiveNumbers
// ➔ true
```

<MathJson name="NonPositiveNumbers" latex={["\\mathbb{R}_{\\le0}"]} />

### NotElement

`(any, any) -> boolean`

Test whether a value is not an element of a collection.

```epsil
4 not in set(1, 2, 3)
// ➔ true
```

<MathJson name="NotElement" latex={["\\notin"]} />

### NotSubset

`(lhs: any, rhs: any) -> boolean`

Test whether the first collection is not a strict subset of the second.

```epsil
NotSubset(set(1, 4), set(1, 2, 3))
// ➔ true
```

<MathJson name="NotSubset" latex={["\\nsubset"]} />

### NotSuperset

`(lhs: any, rhs: any) -> boolean`

Test whether the first collection is not a strict superset of the second.

```epsil
NotSuperset(set(1, 2), set(1, 2, 3))
// ➔ true
```

<MathJson name="NotSuperset" latex={["\\nsupset"]} />

### NotSupersetEqual

`(lhs: any, rhs: any) -> boolean`

Test whether the first collection is not a superset (possibly equal) of the second.

```epsil
NotSupersetEqual(set(1, 2), set(1, 2, 3))
// ➔ true
```

### numbers

MathJSON `Numbers` · constant `set<number>`

The set of all numbers.

```epsil
2 + 3i in numbers
// ➔ true
```

### open

MathJSON `Open` · `(number) -> number`

- argument 1 — The endpoint to exclude. Sample: `0`.

Open(x): the endpoint x of an Interval, marked as excluded. A marker with no value of its own.

```epsil
0 in interval(open(0), 1)
// ➔ false
```

### ordering

`((xs: indexed_collection<T>, order: (((T) any -> unknown) | ((any, any) any -> boolean | number))?) -> list<integer> where T: any) & ((xs: indexed_collection<T>, order: expression<By>) -> list<integer> where T: any)`

- `xs` — The collection to sort. Sample: `[30, 10, 20]`.
- `order` — An ordering built with `by`, a key function of one element, or a comparison of two elements (true or a negative number when the first comes first). The default is ascending order. Sample: `x => -x`.

Return the one-based positions in sorted order. A reusable ordering from `by` preserves input order for ties.

```epsil
ordering([30, 10, 20])
// ➔ [2,3,1]
```

The optional function is a key or a comparator, as for [`sort`](#sort).
Indexing the collection with its ordering gives the sorted collection: an
index can be a list of indexes.

```epsil
ordering(["pear", "fig", "apple"], length)
// ➔ [2,1,3]
[5, 2, 10, 18][ordering([5, 2, 10, 18])]
// ➔ [2,5,10,18]
```

<MathJson name="Ordering">

`["Ordering", xs]`, `["Ordering", xs, order]`.

```json example
["Ordering", ["List", 5, 2, 10, 18]]
// ➔ ["List", 2, 1, 3, 4]

["At", ["List", 5, 2, 10, 18], ["Ordering", ["List", 5, 2, 10, 18]]]
// ➔ ["List", 2, 5, 10, 18]
```

</MathJson>

### Pair

`(first: T, second: U) -> tuple<T, U> where T, U`

A tuple of two elements

```epsil
Pair(1, 2)
// ➔ (1, 2)
```

### partition

`(xs: indexed_collection<T>, count: ((T) any -> boolean) | integer, step: integer?) -> list<list<T>> where T: any`

- `xs` — The collection or string to split. Sample: `[1, 2, 3, 4, 5]`.
- `count` — The number of elements of each chunk, at least 1; or a predicate that splits the elements into those that pass it and those that do not. Sample: `2`.
- `step` — The distance between the starts of two windows of `count` elements, at least 1; only complete windows are kept. Sample: `1`.

Partition a collection into consecutive chunks each of size `count`; the trailing chunk may be shorter when `count` does not divide the length.

With a third argument `step`, produce sliding windows of length `count` whose starts are `step` apart, keeping only complete windows.

With a predicate function instead of an integer, split into two groups: elements for which the predicate is true, and those for which it is false.

Asymmetry: with no `step`, the trailing partial chunk is included; with an explicit `step`, only complete windows are returned.

See `chunk` for splitting into a given number of nearly-equal groups.

```epsil
partition([1, 2, 3, 4, 5], 2)
// ➔ [[1,2],[3,4],[5]]
```

```epsil
partition([1, 2, 3, 4, 5], x => x % 2 == 0)
// ➔ [[2,4],[1,3,5]]
```

To split a collection into a given number of groups, use [`chunk`](#chunk).

```epsil
partition([1, 2, 3, 4, 5], 2, 1)
// ➔ [[1,2],[2,3],[3,4],[4,5]]
```

From a string, each part (a chunk, a window or a group) is a string, so the
result is a `list<string>`.

```epsil
[partition("abcd", 2), partition("abcde", 2, 2)]
// ➔ [["ab","cd"],["ab","cd"]]
```

<MathJson name="Partition">

`["Partition", xs, size]`, `["Partition", xs, size, step]`,
`["Partition", xs, predicate]`.

```json example
["Partition", ["List", 1, 2, 3, 4, 5], 2]
// ➔ ["List", ["List", 1, 2], ["List", 3, 4], ["List", 5]]

["Partition", ["List", 1, 2, 3, 4, 5, 6], ["IsEven", "_"]]
// ➔ ["List", ["List", 2, 4, 6], ["List", 1, 3, 5]]
```

</MathJson>

### pointList

`(any+) -> any`

- arguments 1, … — A component of the points: a collection gives one coordinate per point, a single value the same coordinate for every point. Sample: `[1, 2, 3]`.

A list of points: zips list components into a List of point-tuples (Desmos point-list idiom); the plain tuple of the components when no component is a list.

```epsil
pointList([1, 2, 3], [4, 5, 6])
// ➔ [(1, 4),(2, 5),(3, 6)]
```

<MathJson name="PointList" latex={["\\operatorname{PointList}"]} />

### pointX

MathJSON `PointX` · `(xs: collection<any> | tuple) -> any`

- `xs` — A point, or a collection of points whose x-coordinates are listed. Sample: `(3, 4)`.

The x-coordinate of a point, broadcasting over a list of points.

```epsil
pointX((3, 4))
// ➔ 3
```

```epsil
pointX([(1, 2), (3, 4)])
// ➔ [1,3]
```

### pointY

MathJSON `PointY` · `(xs: collection<any> | tuple) -> any`

- `xs` — A point, or a collection of points whose y-coordinates are listed. Sample: `(3, 4)`.

The y-coordinate of a point, broadcasting over a list of points.

```epsil
pointY((3, 4))
// ➔ 4
```

### pointZ

MathJSON `PointZ` · `(xs: collection<any> | tuple) -> any`

- `xs` — A point of at least three coordinates, or a collection of such points whose z-coordinates are listed. Sample: `(3, 4, 5)`.

The z-coordinate of a point, broadcasting over a list of points.

```epsil
pointZ((3, 4, 5))
// ➔ 5
```

### position

`(xs: indexed_collection<T>, predicate: (T) any -> boolean) -> list<integer> where T: any`

- `xs` — The collection to search. Sample: `[1, 4, 9, 16]`.
- `predicate` — The test applied to each element; the 1-based index of each element that passes it is in the result. Sample: `x => x > 5`.

Return a list of indexes of elements in the collection satisfying the predicate.

```epsil
position([1, 4, 9, 16], x => x > 5)
// ➔ [3,4]
```

<MathJson name="Position">

`["Position", xs, predicate]`.

```json example
["Position", ["List", 5, 2, 10, 18], ["Greater", "_", 5]]
// ➔ ["List", 3, 4]
```

</MathJson>

### positiveIntegers

constant `set<integer>`

The set of all positive integers.

```epsil
0 in positiveIntegers
// ➔ false
```

<MathJson name="PositiveIntegers" latex={["\\mathbb{N}^*"]} />

### positiveNumbers

constant `set<real>`

The set of all positive real numbers.

```epsil
0 in positiveNumbers
// ➔ false
```

<MathJson name="PositiveNumbers" latex={["\\mathbb{R}_{>0}"]} />

### primes

constant `set<integer>`

The set of all prime numbers.

```epsil
filter(1..30, x => x in primes)
// ➔ [2,3,5,7,11,13,17,19,23,29]
```

<MathJson name="Primes" latex={["\\mathbb{P}"]} />

### quotientRing

MathJSON `QuotientRing` · `(set<any>, any) -> set`

- argument 1 — The ring; only `Integers` gives a finite collection, another ring stays inert. Sample: `integers`.
- argument 2 — The generator of the ideal, the modulus `n` for `Integers`. Sample: `5`.

The quotient of a ring by the ideal generated by the second argument.

`quotientRing(integers, n)` is ℤ/nℤ, the integers modulo `n`.

For an integer literal `n` ≥ 1 it is a finite collection with `n` elements, and `count` answers. A symbolic modulus, or a base other than `integers`, stays inert.

The elements of ℤ/nℤ are `residueClass(0, n)` … `residueClass(n - 1, n)`, which it lists, and the element type is `value`. `Element(residueClass(k, n), ℤ/nℤ)` is `True`. An integer is not an element: `Element(7, ℤ/5ℤ)` is `False`, because 7 is a representative of a class, not the class.

```epsil
quotientRing(integers, 5)
// ➔ QuotientRing(integers, 5)
```

### randomShuffle

`((T) random -> T where T: string) & ((indexed_collection<T>) random -> list<T> where T: any)`

- argument 1 — The collection or string to shuffle. Sample: `"abcd"`.

Randomize the order of the elements in the collection. Shuffling a string yields a string. Wrap the call in `WithRandomSeed(seed, ...)` to make it deterministic.

```epsil
randomShuffle([1, 2, 3, 4])
```

There is no seed argument: wrap the call in
[`withRandomSeed`](/reference/core/#withrandomseed) to get the same
permutation on every evaluation.

```epsil
withRandomSeed(42, randomShuffle([5, 2, 10, 18]))
// ➔ [5,18,2,10]
```

A permutation needs every element, so the collection is materialized. A
collection of more than 1,000,000 elements is refused with an `out-of-range`
error.

```epsil
randomShuffle(1..2000000)
// ➔ error: Out of range: a collection of at most 1000000 elements, 2000000
```

A permutation of a string is a string, built from the characters of the
source, as for `reverse` and `take`. The same holds for
[`randomSample`](/reference/statistics/#randomsample).

```epsil
randomShuffle("abcdef")
```

<MathJson name="RandomShuffle">

`["RandomShuffle", xs]`. The old name `Shuffle` is no longer defined.

```json example
["WithRandomSeed", 42, ["RandomShuffle", ["List", 5, 2, 10, 18]]]
// ➔ the same permutation on every evaluation
```

</MathJson>

### Range

`(number, number?, step: number?) -> list<number>`

A sequence of numbers from a start to an end value with an optional step.

```epsil
1..5
// ➔ [1,2,3,4,5]
```

```epsil
Range(1, 10, 3)
// ➔ [1,4,7,10]
```

`a..b` is `Range(a, b, 1)`: it counts up, and it is empty when `a` is
greater than `b`, so a loop over `1..n` runs zero times when `n` is 0. With
one argument, `Range` takes the argument as the upper bound and 1 as the
lower bound. With no step, the step of `Range` is 1, or -1 when the lower
bound is greater than the upper bound. A step of the wrong sign gives an
empty range.

```epsil
Range(7)
// ➔ [1,2,3,4,5,6,7]
5..2
// ➔ []
Range(5, 2)
// ➔ [5,4,3,2]
Range(10, 1, -3)
// ➔ [10,7,4,1]
Range(5, 2, 1)
// ➔ []
```

#### Element type

The type of the elements follows the step. With no step or an integer step,
the range is a `list<integer>`. A step that is not an integer, or that is a
constant expression such as `pi/4`, gives a `list<real>`, and a step that is a
symbol with no value gives a `list<number>`.

```epsil
type(Range(0, 1, 0.25))
// ➔ TypeFrom("list<real>")
type(Range(0, 1, s))
// ➔ TypeFrom("list<number>")
```

An exact rational bound or step gives exact elements. A float bound or step,
or a constant expression as the step, gives floats, and `N` of the range gives
floats.

```epsil
Range(0, 1, 1/3)
// ➔ [0,1/3,2/3,1]
sum(Range(0, 1, 1/3))
// ➔ 2
Range(0, 1, pi/4)
// ➔ [0,0.7853981633974483]
N(Range(0, 1, 1/3))
// ➔ [0,0.3333333333333333,0.6666666666666666,1]
```

#### Index spans

A range whose bounds are integers, at least 1, ascending, one apart, is a
contiguous run of valid 1-based indexes: its type is the narrower `range`, an
**index span**. Every other range keeps the `list` types above.

```epsil
[type(2..5), type(Range(7))]
// ➔ [TypeFrom("range"),TypeFrom("range")]
type(Range(1, 10, 2))
// ➔ TypeFrom("list<integer>")
type(Range(5, 2))
// ➔ TypeFrom("list<integer>")
type(Range(0, 5))
// ➔ TypeFrom("list<integer>")
```

A `range` is still an `indexed_collection<integer>`, so a function that
accepts a list of integers accepts it. A function that reads an index span,
such as [`slice`](#slice), can require a `range`, and so reject a descending
or stepped range.

A `range` is an index span. It is not a mathematical interval, which is
[`interval`](/reference/collections/#interval), and not the statistical range
of a data set, which is `max(xs) - min(xs)`.

#### Infinite ranges

The upper bound can be `oo`: the range is then a lazy, unbounded collection.
Its elements are integers, but its type is not `range`, because an index span
is a finite run of positions. `length` gives its extent.

```epsil
type(1..oo)
// ➔ TypeFrom("list<integer>")
length(1..oo)
// ➔ +oo
take(1..oo, 3)
// ➔ [1,2,3]
```

<MathJson name="Range" latex={[".."]}>

`["Range", upper]`, `["Range", lower, upper]`, `["Range", lower, upper, step]`.

```json example
["Range", 3, 9]
// ➔ ["List", 3, 4, 5, 6, 7, 8, 9]

["Range", 1, 10, 2]
// ➔ ["List", 1, 3, 5, 7, 9]

["Range", 0, 1, ["Rational", 1, 3]]
// ➔ ["List", 0, ["Rational", 1, 3], ["Rational", 2, 3], 1]
```

In LaTeX, a range is `\operatorname{range}(…)`, the infix `..`, or an
ellipsis inside a list literal: `[1...9]` (the endpoints only),
`[1, 3, ..., 9]` (the step is inferred from the first two samples, here 2) or
`[0, 0.1, 0.2, ..., 1]` (an inferred float step). The ellipsis is `...`,
`\ldots` or `\dots`. Every sample before the ellipsis must agree with the
inferred step, within `ce.tolerance`; `[0, 0.1, 0.5, \ldots, 1]` is a parse
error. Outside a list literal, an ellipsis parses as the
`ContinuationPlaceholder` symbol.

</MathJson>

### rangeOf

`(xs: indexed_collection<T>, needle: indexed_collection<T>, from: integer?) -> missing | range where T`

- `xs` — The collection to search. Sample: `[10, 20, 30, 40]`.
- `needle` — The run of consecutive elements to find. Sample: `[30, 40]`.
- `from` — The 1-based index where the search starts, 1 by default. Sample: `2`.

Return the 1-based inclusive index span of the first occurrence of `needle` as a contiguous subsequence of the indexed collection, or `missing` when it does not occur.

The search starts at index `from` (1 by default) and the span is always expressed in the original collection's indices, so `rangeOf(xs, needle, last(r) + 1)` finds the next non-overlapping occurrence and the loop ends at `missing`.

On a string the needle is matched character by character, so a match never begins or ends inside a grapheme cluster.

```epsil
rangeOf([10, 20, 30, 40], [30, 40])
// ➔ [3,4]
```

The span is a 1-based inclusive range of indexes. Printed by itself, it shows
each of its indexes; inside a list, it shows as a `Range`.

```epsil
rangeOf([9, 7, 5, 3], [7, 5])
// ➔ [2,3]
[rangeOf("hello world", "o w"), rangeOf("hello", "e")]
// ➔ [Range(5, 7),Range(2, 2)]
rangeOf([9, 7, 5, 3], [7, 3])
// ➔ missing
```

`rangeOf` and its three companions [`containsSequence`](#containssequence),
[`startsWith`](#startswith) and [`endsWith`](#endswith) read their second
argument as a sequence of elements. This is what separates them from
[`contains`](#contains) and [`indexOf`](#indexof):

| Question | Function |
| :--- | :--- |
| Is `v` one of the elements? | `contains(xs, v)` |
| At what index is the element `v`? | `indexOf(xs, v)` |
| Do these elements occur consecutively? | `containsSequence(xs, needle)` |
| At what indexes? | `rangeOf(xs, needle)` |

With nested lists, one function for both questions could not tell
`indexOf([[1, 2], [3, 4]], [3, 4])`, the element equal to `[3, 4]`, from the
subsequence 3 then 4.

#### Searching from an index

The optional third argument is the index where the search starts, 1 by
default. The span is always in the indexes of the whole collection, so the
next match that does not overlap starts at `last(r) + 1` (or `first(r) + 1`
to allow overlaps), and a loop that runs until `Missing` finds all of them.

```epsil
let xs = [1, 2, 1, 2, 1]
let r = rangeOf(xs, [1, 2])
rangeOf(xs, [1, 2], last(r) + 1)
// ➔ [3,4]
```

| Case | Result |
| :--- | :--- |
| The needle does not occur | `Missing` |
| The start index is past the end | `Missing`, never an error: a match at the very end can produce `length(xs) + 1` |
| The start index is less than 1, or not an integer | An error |
| The needle is empty | An error: an empty span cannot be written (`1..0` is the descending range from 1 to 0) |
| The collection or the needle is infinite, or of unknown length | Unevaluated: the search would not end when the needle does not occur |

```epsil
rangeOf([9, 7, 5, 3], [3], 5)
// ➔ missing
rangeOf([9, 7, 5, 3], [7], 0)
// ➔ error: Out of range: an index of 1 or more, 0
rangeOf([9, 7, 5, 3], [])
// ➔ error: Out of range: a non-empty needle, []
rangeOf(1..oo, [7, 5])
// ➔ RangeOf(1..oo, [7,5])
```

#### With slice

When the needle is found, `slice(xs, rangeOf(xs, needle))` has the elements
of the needle. [`slice`](#slice) gives `Missing` for the `Missing` of a
failed search, so the two compose without a test in between. Test the result
with [`isMissing`](/reference/core/#ismissing) or replace it with
[`Coalesce`](/reference/core/#coalesce).

```epsil
slice([9, 7, 5, 3], rangeOf([9, 7, 5, 3], [7, 5]))
// ➔ [7,5]
slice([9, 7, 5, 3], rangeOf([9, 7, 5, 3], [1]))
// ➔ missing
```

On a string the elements are characters, so the search is character by
character and the span is in character indexes. The
[strings reference](/compute-engine/reference/strings/#rangeof) describes
how this case treats grapheme clusters.

```epsil
rangeOf("hello", "ll")
// ➔ [3,4]
```

On a string, the comparison is between whole characters, so a needle never
matches across the boundary of a grapheme cluster (see
[Searching for a substring](/reference/core/#searching-for-a-substring)).
The span prints as the list of its indexes.

```epsil
rangeOf("hello world", "o w")
// ➔ [5,6,7]
slice("hello world", rangeOf("hello world", "o w"))
// ➔ "o w"
rangeOf("abcabc", "bc", 4)
// ➔ [5,6]
rangeOf("abcabc", "bc", 6)
// ➔ missing
```

The needle can be a collection of another kind than the subject: a string
searched with a list of characters gives a span in the character indexes of
the string.

```epsil
rangeOf("abc", characters("bc"))
// ➔ [2,3]
slice("abc", rangeOf("abc", characters("bc")))
// ➔ "bc"
```

When the needle is found, `slice(xs, rangeOf(xs, needle))` has the elements
of the needle, in order. It is not `== needle` in every case: `slice` keeps
the kind of `xs`, so with a string subject and a list of characters as the
needle, one side is a string and the other a list, which are never equal.
When the needle and the subject are of the same kind, they are equal.

<MathJson name="RangeOf">

`["RangeOf", xs, needle]`, `["RangeOf", xs, needle, from]`. The span is a
`Range`.

```json example
["RangeOf", ["List", 9, 7, 5, 3], ["List", 7, 5]]
// ➔ ["Range", 2, 3]

["Slice", ["List", 9, 7, 5, 3], ["RangeOf", ["List", 9, 7, 5, 3], ["List", 7, 5]]]
// ➔ ["List", 7, 5]
```

```json example
["RangeOf", {str: "hello world"}, {str: "o w"}]
// ➔ ["Range", 5, 7]

["RangeOf", {str: "abc"}, {str: "z"}]
// ➔ "Missing"
```

</MathJson>

### rationalNumbers

constant `set<rational>`

The set of all finite rational numbers.

```epsil
sqrt(2) in rationalNumbers
// ➔ false
```

<MathJson name="RationalNumbers" latex={["\\mathbb{Q}"]} />

### realNumbers

constant `set<real>`

The set of all finite real numbers.

```epsil
i in realNumbers
// ➔ false
```

<MathJson name="RealNumbers" latex={["\\mathbb{R}"]} />

### reduce

`(xs: collection<T>, reducer: (unknown, T) any -> unknown, initial: value?) -> value where T`

- `xs` — The collection to fold; an empty one gives `initial`, or `Nothing` without it. Sample: `[1, 2, 3, 4]`.
- `reducer` — The function of the accumulated value and the next element that gives the new accumulated value. Sample: `(a, b) => a * b`.
- `initial` — The accumulated value before the first element; without it, the first element. Sample: `1`.

Reduce (fold) a collection to a single value by repeatedly applying a binary function, with an optional initial value.

```epsil
reduce([1, 2, 3, 4], (a, b) => a * b)
// ➔ 24
```

`reduce` is a left fold: the function is applied to the first two elements,
then to that result and the next element, and so on. With an initial value,
the first step applies it to the initial value and the first element.

The initial value is evaluated once, at the first step or when the
collection is empty, and the function receives its value, not the expression
as written. Without an initial value, an empty collection gives `Nothing`.

```epsil
reduce([1, 2, 3], (a, b) => a - b, 10)
// ➔ 4
reduce([], (a, b) => a + b, 1 + 4 % 3)
// ➔ 2
reduce([], (a, b) => a + b) == Nothing
// ➔ true
```

The name of a function of two arguments can stand for the function.

```epsil
reduce([5, 2, 10, 18], max)
// ➔ 18
```

[`fold`](#fold) is the same fold with the function first. See also
[`fixedPoint`](/reference/control-structures/#fixedpoint), which iterates
without a collection.

<MathJson name="Reduce">

`["Reduce", xs, f]`, `["Reduce", xs, f, initial]`. The name of an operator,
such as `"Add"`, stands for the function of two arguments.

```json example
["Reduce", ["List", 5, 2, 10, 18], "Add"]
// ➔ 35

["Reduce", ["List", 5, 2, 10, 18], ["Function", ["Add", "_1", "_2"]]]
// ➔ 35

["Reduce", ["List"], "Add", ["Add", 1, ["Mod", 4, 3]]]
// ➔ 2
```

</MathJson>

### repeat

`(value: any, count: integer?) -> list`

- `value` — The value to repeat; a value that is not pure is evaluated again for each element. Sample: `0`.
- `count` — The number of copies, 0 or less for an empty list; without it the sequence is infinite. Sample: `3`.

Produce a sequence by repeating a single value. With 1 argument, returns an infinite sequence; with 2 arguments (value, count), returns a finite list of `count` copies. A value that is not pure (`random()`) is evaluated once per element, in order, and each read of an element of a lazy `repeat` evaluates it again.

```epsil
repeat(0, 3)
// ➔ [0,0,0]
```

The result has the type `list<T>`, where `T` is the type of the value.
For a pure `x`, `repeat(x)` is `cycle([x])`; see [`cycle`](#cycle).
A value that is not pure, such as `random()`, is evaluated once per element,
in order: `repeat(random(), 3)` is three different numbers. A pure value is
evaluated once.

```epsil
type(repeat(False, 3))
// ➔ TypeFrom("list<boolean>")
repeat(1)
// ➔ [1,1,1,1,1,...]
take(repeat(7), 3) == take(cycle([7]), 3)
// ➔ true
```

<MathJson name="Repeat">

`["Repeat", value]`, `["Repeat", value, count]`.

```json example
["Repeat", 42, 5]
// ➔ ["List", 42, 42, 42, 42, 42]
```

</MathJson>

### replaceAt

`((xs: indexed_collection<T>, index: integer, element: T) -> list<T> where T: any) & ((xs: indexed_collection<any>, index: integer, integer, any+) -> list<any>) & ((xs: dictionary<any>, key: string, element: any) -> dictionary<any>) & ((xs: list<any>, index: function | list<any> | set, any+) -> list<any>) & ((xs: list<any>, index: integer, function | list<any> | set, any+) -> list<any>)`

- `xs` — The collection; a string gives a list of its characters. A dictionary or a record gives a dictionary. Sample: `[1, 2, 3]`.
- `index` — The 1-based position of the element to replace; a negative index counts from the end. With more positions, the position in the outermost level. Sample: `2`.
- `element` — The new element. Sample: `20`.
- `key` — The key of the entry to write in a dictionary or a record; an entry is added when there is none. Sample: `"b"`.

Return a copy of the indexed collection with the element at the 1-based `index` replaced by `element`.

On a list or matrix, a list of positions, a mask, a set or a predicate can select multiple elements. Supply a scalar or match the shape at every retained level. Repeated or absent destinations are errors.

A negative index counts from the end. An out-of-range, zero, or non-integer index leaves the expression unevaluated.

With more than one position, as `At` takes them, the last operand is the value, and each position selects one level of a nested collection (e.g., a matrix).

On a dictionary or a record, `replaceAt(d, key, value)` returns a copy with the entry `key -> value`: the entry is added when `d` has no entry of the string `key`, and its value is replaced otherwise; `d` does not change.

```epsil
replaceAt([1, 2, 3], 2, 20)
// ➔ [1,20,3]
```

```epsil
replaceAt([[1, 2], [3, 4]], 2, 1, 9)
// ➔ [[1,2],[9,4]]
```

```epsil
replaceAt({a: 1}, "b", 2)
// ➔ {"a": 1, "b": 2}
```

The collection is not changed. An index out of range, or a symbol, at any
level, leaves the call unevaluated. More positions than the collection has
levels is an error.

```epsil
replaceAt([[1, 2], [3, 4]], -1, -1, 9)
// ➔ [[1,2],[3,9]]
replaceAt([[1, 2], [3, 4]], 5, 1, 9)
// ➔ ReplaceAt([[1,2],[3,4]], 5, 1, 9)
replaceAt([1, 2, 3], 1, 1, 9)
// ➔ error: Expected `indexed_collection<integer>`, got `1` at `1`
```

A replacement does not change the length of a list. When the value fits the
element type, the result has the type of the collection, so a `vector<3>`
stays a `vector<3>`. Otherwise the element type widens to include the value,
and the result type has no length.

```epsil
type(replaceAt([1, 2, 3], 2, 9))
// ➔ TypeFrom("vector<integer^3>")
type(replaceAt([1, 2, 3], 2, "a"))
// ➔ TypeFrom("list<integer | string>")
```

The form with more than one position compiles to JavaScript only, and only
when the type of the collection shows a list at each level it writes: a
`list<list<number>>` or a `matrix` compiles, and a `list<any>`, or a list
that can hold a string or `Missing` as a row, does not. See
[Compiling expressions](/compute-engine/guides/compiling/).

<MathJson name="ReplaceAt">

`["ReplaceAt", xs, index, value]`, `["ReplaceAt", xs, i, j, …, value]`.

```json example
["ReplaceAt", ["List", 1, 2, 3], 2, 99]
// ➔ ["List", 1, 99, 3]

["ReplaceAt", ["List", ["List", 1, 2], ["List", 3, 4]], 2, 1, 9]
// ➔ ["List", ["List", 1, 2], ["List", 9, 4]]
```

</MathJson>

### residueClass

`(k: any, n: any) -> residue`

- `k` — The representative of the class, an exact integer or a rational whose denominator is a unit mod `n`. Sample: `7`.
- `n` — The modulus, an exact integer literal ≥ 1. Sample: `5`.

An element of ℤ/nℤ: the class of the integer `k` modulo `n`.

The canonical form reduces `k` into 0…n−1, so `residueClass(7, 5)` is `residueClass(2, 5)`, and two classes are equal when their canonical forms are. `n` must be an exact integer literal ≥ 1, and `k` an exact integer (or a rational with a denominator that is a unit mod `n`); any other call stays inert, a float `k` or `n` included.

Sums, differences, products and integer powers of classes of one modulus are classes. An exact integer or rational next to a class is read in its ring: `residueClass(5, 7) + 3` is `residueClass(1, 7)`. A float is not. Arithmetic on classes of different moduli stays unevaluated. The inverse, a division and a negative power need a unit: when `gcd(k, n) ≠ 1` they stay unevaluated.

Classes are not ordered, and `Mod` is not this: `Mod(7, 5)` is the integer remainder 2. The elements of `quotientRing(integers, n)` are the classes `residueClass(0, n)` … `residueClass(n - 1, n)`.

LaTeX: `\overline{k}_{n}`, for integer literals `k` and `n ≥ 1`.

```epsil
residueClass(7, 5)
// ➔ ResidueClass(2, 5)
```

```epsil
residueClass(5, 7) + residueClass(4, 7)
// ➔ ResidueClass(2, 7)
```

```epsil
1 / residueClass(3, 7)
// ➔ ResidueClass(5, 7)
```

The canonical form reduces `k` into `[0, n)`. A rational `k` whose
denominator is coprime to `n` is read as `u · v⁻¹` in the ring. A float, a
symbolic `k` or `n`, or a modulus less than 1 stays inert.

```epsil
[residueClass(7, 5), residueClass(-1, 7)]
// ➔ [ResidueClass(2, 5),ResidueClass(6, 7)]
residueClass(1/3, 7)
// ➔ ResidueClass(5, 7)
[residueClass(2.5, 5), residueClass(x, 5)]
// ➔ [ResidueClass(2.5, 5),ResidueClass(x, 5)]
```

Two classes with the same modulus and the same reduced `k` are equal.
Classes are not ordered.

```epsil
residueClass(7, 5) == residueClass(2, 5)
// ➔ true
residueClass(1, 3) < residueClass(2, 3)
// ➔ ResidueClass(1, 3) < ResidueClass(2, 3)
```

#### Arithmetic

Sums, differences, products and integer powers of classes with one modulus
are classes. An exact integer, or a rational whose denominator is coprime to
the modulus, is read in the ring. An inverse, a quotient or a negative power
needs `gcd(k, n) = 1`; otherwise the expression stays symbolic.

```epsil
residueClass(5, 7) + residueClass(4, 7)
// ➔ ResidueClass(2, 7)
residueClass(5, 7) + 3
// ➔ ResidueClass(1, 7)
residueClass(3, 7)^100
// ➔ ResidueClass(4, 7)
1 / residueClass(3, 7)
// ➔ ResidueClass(5, 7)
1 / residueClass(2, 4)
// ➔ 1 / ResidueClass(2, 4)
```

A class of another modulus, a float or an infinity is never combined with a
class: the expression stays symbolic. The rules of the numbers do not apply
to a class: `c / c` is not cancelled to 1 when `c` has no inverse.

```epsil
residueClass(1, 5) + residueClass(1, 7)
// ➔ ResidueClass(1, 5) + ResidueClass(1, 7)
residueClass(3, 7) * 1.5
// ➔ 1.5 * ResidueClass(3, 7)
let c = residueClass(2, 4)
c / c
// ➔ ResidueClass(2, 4) / ResidueClass(2, 4)
```

`solve`, `D` and `integrate` stay symbolic for an expression that holds a
class.

```epsil
D(residueClass(3, 7) * x, x)
// ➔ D(x * ResidueClass(3, 7), x)
```

The ring itself, `quotientRing(Integers, n)`, is the finite collection of
its `n` classes; see
[`quotientRing`](/reference/collections/#quotientring). `a % n` is the
integer remainder, not a class: `7 % 3` is 1.

```epsil
[k for k in quotientRing(Integers, 3)]
// ➔ [ResidueClass(0, 3),ResidueClass(1, 3),ResidueClass(2, 3)]
```

<MathJson name="ResidueClass">

`["ResidueClass", k, n]`. In LaTeX, a class is written `\overline{k}_{n}`
with integer literals `k` and `n`, and it serializes back the same way. A
bare `\overline{7}` is `["Conjugate", 7]`, and `\overline{z}_1` is
`["Subscript", ["Conjugate", "z"], 1]`. The ring is written
`\mathbb{Z}/n\mathbb{Z}` or `\mathbb{Z}_n`.

```json example
["ResidueClass", 7, 5]
// ➔ ["ResidueClass", 2, 5]

["ResidueClass", -1, 7]
// ➔ ["ResidueClass", 6, 7]

["ResidueClass", ["Rational", 1, 3], 7]
// ➔ ["ResidueClass", 5, 7]

["Equal", ["ResidueClass", 7, 5], ["ResidueClass", 2, 5]]
// ➔ "True"

["Add", ["ResidueClass", 5, 7], ["ResidueClass", 4, 7]]
// ➔ ["ResidueClass", 2, 7]

["Divide", 1, ["ResidueClass", 2, 4]]
// ➔ ["Divide", 1, ["ResidueClass", 2, 4]]

["Mod", 7, 3]
// ➔ 1
```

</MathJson>

### rest

`((T) -> T where T: string) & ((indexed_collection<T>) -> list<T> where T: any)`

- argument 1 — The collection or string; an empty one gives an empty result. Sample: `"abc"`.

Return the collection without the first element.

If the collection has only one element, return an empty collection.

```epsil
rest([7, 8, 9])
// ➔ [8,9]
```

`rest(xs)` is `drop(xs, 1)`. Of a string, it is a string.

```epsil
rest("hello")
// ➔ "ello"
take(rest(1..oo), 3)
// ➔ [2,3,4]
```

<MathJson name="Rest">

`["Rest", xs]`.

```json example
["Rest", ["List", 5, 2, 10, 18]]
// ➔ ["List", 2, 10, 18]
```

</MathJson>

### reverse

`((T) -> T where T: string) & ((T) -> T where T: list) & ((indexed_collection<T>) -> list<T> where T: any) & ((O) -> O where O: expression<By>)`

- argument 1 — The ordering or sequence to reverse. A string gives its characters in reverse order. Sample: `[1, 2, 3]`.

Reverse a sequence, or reverse an ordering while preserving ties and keeping absent values last.

```epsil
reverse([1, 2, 3])
// ➔ [3,2,1]
```

A list keeps its type, its shape included: a `vector<3>` reversed is a
`vector<3>`. A string gives a string. A range gives a `list` of the same
elements: a reversed range is descending, which the `range` type excludes. A
tuple is not a collection and is refused: convert it with
[`listFrom`](#listfrom) first.

```epsil
[reverse("abc"), reverse(listFrom((1, "a", 2))), reverse(1..4)]
// ➔ ["cba",[2,"a",1],[4,3,2,1]]
type(reverse([1, 2, 3]))
// ➔ TypeFrom("vector<integer^3>")
```

`reverse` is lazy: the reversed collection is not built until its elements
are read.

<MathJson name="Reverse">

`["Reverse", xs]`.

```json example
["Reverse", ["List", 5, 2, 10, 18]]
// ➔ ["List", 18, 10, 2, 5]
```

</MathJson>

### rotateLeft

`((xs: T, n: integer?) -> T where T: string) & ((xs: T, n: integer?) -> T where T: list) & ((xs: indexed_collection<T>, n: integer?) -> list<T> where T: any)`

- `xs` — The collection to rotate; a string gives a string. Sample: `[1, 2, 3, 4]`.
- `n` — The number of positions, 1 by default; a negative `n` rotates to the right, and `n` is taken modulo the length. Sample: `2`.

Rotate the elements of the collection to the left by n positions.

```epsil
rotateLeft([1, 2, 3, 4])
// ➔ [2,3,4,1]
```

The second argument is the number of positions, 1 by default. A string gives
a string.

```epsil
[rotateLeft([5, 2, 10, 18], 2), rotateLeft("abcd", 1)]
// ➔ [[10,18,5,2],"bcda"]
```

<MathJson name="RotateLeft">

`["RotateLeft", xs]`, `["RotateLeft", xs, count]`.

```json example
["RotateLeft", ["List", 5, 2, 10, 18], 2]
// ➔ ["List", 10, 18, 5, 2]
```

</MathJson>

### rotateRight

`((xs: T, n: integer?) -> T where T: string) & ((xs: T, n: integer?) -> T where T: list) & ((xs: indexed_collection<T>, n: integer?) -> list<T> where T: any)`

- `xs` — The collection to rotate; a string gives a string. Sample: `[1, 2, 3, 4]`.
- `n` — The number of positions, 1 by default; a negative `n` rotates to the left, and `n` is taken modulo the length. Sample: `2`.

Rotate the elements of the collection to the right by n positions.

```epsil
rotateRight([1, 2, 3, 4])
// ➔ [4,1,2,3]
```

The second argument is the number of positions, 1 by default. A string gives
a string.

```epsil
rotateRight([5, 2, 10, 18], 1)
// ➔ [18,5,2,10]
```

<MathJson name="RotateRight">

`["RotateRight", xs]`, `["RotateRight", xs, count]`.

```json example
["RotateRight", ["List", 5, 2, 10, 18], 1]
// ➔ ["List", 18, 5, 2, 10]
```

</MathJson>

### scan

`(xs: indexed_collection<T>, reducer: (unknown, T) any -> unknown, initial: value?) -> indexed_collection where T`

- `xs` — The collection to scan, in its order; an empty collection gives an empty result. Sample: `[1, 2, 3, 4]`.
- `reducer` — A function of the running result and the next element that returns the new running result. Sample: `(acc, x) => acc + x`.
- `initial` — The value the running result starts from; without it, the first element of the result is the first element of the collection. Sample: `0`.

Return the cumulative fold of a collection: a same-length collection whose k-th element is the running result of applying a binary function left to right (optionally seeded by an initial value).

```epsil
scan([1, 2, 3, 4], (a, b) => a + b)
// ➔ [1,3,6,10]
```

Unlike [`reduce`](#reduce), which returns only the final value, `scan`
returns every intermediate value: its `n`-th element is the fold of the
first `n` elements. With an initial value, the first element is
`f(initial, x1)`.

```epsil
scan([3, 1, 4, 1, 5], max)
// ➔ [3,3,4,4,5]
scan([1, 2, 3, 4], (a, b) => a + b, 100)
// ➔ [101,103,106,110]
```

`scan` is lazy: the elements are computed when they are read.

<MathJson name="Scan">

`["Scan", xs, f]`, `["Scan", xs, f, initial]`.

```json example
["Scan", ["List", 1, 2, 3, 4], "Add"]
// ➔ ["List", 1, 3, 6, 10]
```

</MathJson>

### second

`(xs: indexed_collection<any> | tuple) -> any`

- `xs` — The collection; one with fewer than two elements gives `Missing`, or `NaN` when its elements are numbers. Sample: `[7, 8, 9]`.

The second element of an indexed collection or tuple.

The call stays unevaluated while the source could still resolve to an indexed collection or tuple.

```epsil
second([7, 8, 9])
// ➔ 8
```

`second(xs)` is `xs[2]`.

```epsil
second((x, y))
// ➔ y
```

<MathJson name="Second">

`["Second", xs]`.

```json example
["Second", ["Tuple", "x", "y"]]
// ➔ "y"
```

</MathJson>

### set

`(any*) -> set`

An unordered collection of distinct elements (a set).

```epsil
set(3, 1, 2, 1)
// ➔ Set(1, 2, 3)
```

A set is a **non-indexed** collection of distinct elements. The type of a set
is `set<T>`; `set` is short for `set<any>`. A repeated element is kept once:
two elements are the same when `IsSame` says they are.

```epsil
set(12, 15, 17, 12, 15)
// ➔ Set(12, 15, 17)
```

The elements of a set have no order. An enumeration returns them in an
arbitrary order, and two enumerations may return them in different orders.
The elements of a set are counted in constant time.

`...xs` in a set literal splices the elements of `xs`, with the same rules as
in a [list literal](#list): a string spreads into its characters, and a tuple
does not spread.

```epsil
set(...set(1, 2), 3)
// ➔ Set(1, 2, 3)
```

<MathJson name="Set" latex={["{","}"]}>

`["Set", ...elements]`.

```json example
["Set", 12, 15, 17, 12, 15]
// ➔ ["Set", 12, 15, 17]

["Set", 1, ["Spread", ["List", 2, 2, 3]]]
// ➔ ["Set", 1, 2, 3]
```

In LaTeX, `\lbrace 12, 15, 17 \rbrace`.

</MathJson>

### setFrom

`(value*) -> set`

- arguments 1, … — A collection whose elements go into the set, or a value that is not a collection, which goes into the set as an element. Sample: `[1, 2, 2, 3]`.

Create a set from the elements of a collection.

```epsil
setFrom([1, 2, 2, 3])
// ➔ Set(1, 2, 3)
```

The collection must be finite. An element that occurs more than once is
kept once.

```epsil
setFrom(1..3)
// ➔ Set(1, 2, 3)
```

<MathJson name="SetFrom">

`["SetFrom", xs]`.

```json example
["SetFrom", ["Range", 1, 3]]
// ➔ ["Set", 1, 2, 3]
```

</MathJson>

### setMinus

`(set<any>, value*) -> set`

- argument 1 — The set to remove elements from. Sample: `Set(1, 2, 3, 4)`.
- arguments 2, … — A value to remove, or a collection whose elements are removed; a string is removed as one value. Sample: `2`.

Return the set difference between the first set and subsequent values.

```epsil
setMinus(set(1, 2, 3, 4), 2, 4)
// ➔ Set(1, 3)
```

<MathJson name="SetMinus" latex={["\\setminus"]} />

### Single

`(value: T) -> tuple<T> where T`

A tuple with a single element

```epsil
Single(5)
// ➔ (5)
```

### slice

`((value: T, span: range) -> T where T: string) & ((value: T, start: number, end: number) -> T where T: string) & ((value: indexed_collection<T>, span: range) -> list<T> where T: any) & ((value: indexed_collection<T>, start: number, end: number) -> list<T> where T: any)`

- `value` — The collection to slice; a string gives a string. Sample: `[10, 20, 30, 40, 50]`.
- `span` — An ascending range of 1-based indices; the indices past the end are left out. Sample: `2..4`.
- `start` — The 1-based index of the first element; a negative index counts from the end (`-1` is the last element), and 0 or an index before the first element is the first element. Sample: `2`.
- `end` — The 1-based index of the last element, included; a negative index counts from the end, an index past the end is the end, and an `end` before `start` (0 included) gives an empty result. Sample: `4`.

Return a contiguous run of elements from an indexed collection.

Given `start` and `end` (1-based, inclusive), a negative index is counted from the end. The result is the part of `start` to `end` that is in the collection: a `start` of 0 or before the first element is the first element, and an `end` of 0 or before the first element gives an empty result.

Given a `range` (an ascending index span such as `2..4`), returns the elements at those indices: `slice(xs, r)` is `slice(xs, first(r), last(r))`.

```epsil
slice([10, 20, 30, 40, 50], 2, 4)
// ➔ [20,30,40]
```

`slice` is lazy. A `start` past the end, or after `end`, gives an empty
result. Of a string, the result is a string.

```epsil
slice([5, 2, 10, 18], -3, -1)
// ➔ [2,10,18]
slice([5, 2, 10, 18], 5, 9)
// ➔ []
slice("hello", 2, 4)
// ➔ "ell"
```

#### With a range

`slice(xs, r)` is `slice(xs, first(r), last(r))`, with the same clamping. The
range must be a [`range`](#range): an ascending, finite span of 1-based
indexes with step 1. A descending or stepped range is not a `range`, and the
expression stays unevaluated: read as bounds it would contradict its own
elements, since `slice(xs, 3, 2)` is empty while `Range(3, 2)` is `[3, 2]`. To
gather elements at any indexes, in any order, index with a list of indexes
(see [`At`](#at)).

```epsil
slice([5, 2, 10, 18], 3..9)
// ➔ [10,18]
let xs = [5, 2, 10, 18]; slice(xs, Range(3, 2))
// ➔ Slice([5,2,10,18], Range(3, 2))
```

An absent span gives `Missing`, as every function of `Missing` does. A span
from [`rangeOf`](/reference/collections/#rangeof), which is `Missing` when
the needle is absent, can therefore be sliced with no test in between:

```epsil
slice([9, 7, 5, 3], rangeOf([9, 7, 5, 3], [7, 5]))
// ➔ [7,5]
slice([9, 7, 5, 3], rangeOf([9, 7, 5, 3], [1, 2]))
// ➔ missing
```

<MathJson name="Slice">

`["Slice", xs, start, end]`, `["Slice", xs, span]`.

```json example
["Slice", ["List", 5, 2, 10, 18], 2, 3]
// ➔ ["List", 2, 10]

["Slice", ["List", 5, 2, 10, 18], ["Range", 2, 3]]
// ➔ ["List", 2, 10]
```

</MathJson>

### sort

`((T, order: (((character) any -> unknown) | ((character, character) any -> boolean | number))?) -> T where T: string) & ((indexed_collection<T>, order: (((T) any -> unknown) | ((any, any) any -> boolean | number))?) -> list<T> where T: any) & ((T, order: expression<By>) -> T where T: string) & ((indexed_collection<T>, order: expression<By>) -> list<T> where T: any)`

- argument 1 — The collection to sort; a string gives the string of its characters in order. Sample: `[3, 1, 2]`.
- `order` — An ordering built with `by`, a key function of one element, or a comparison of two elements that returns `True` or a negative number when the first goes first. The default is ascending order, with tuples ordered by their first components that differ. Sample: `x => -x`.

Sort the collection by a key, a comparison function or a reusable ordering from `by`.

```epsil
sort([3, 1, 2])
// ➔ [1,2,3]
```

```epsil
sort(["pear", "fig", "apple"], length)
// ➔ ["fig","pear","apple"]
```

The collection must be indexed: a set has no positions to permute, and
sorting one is an `incompatible-type` error. A string sorts its characters
and gives a string.

```epsil
sort("dcba")
// ➔ "abcd"
sort(set(3, 1, 2))
// ➔ error: Expected `indexed_collection`, got `set<integer>`
```

#### The order function

The optional function is read by its number of parameters.

A **comparator** of two parameters, `(a, b) => …`, returns a negative number
when `a` comes before `b`, zero when they are equivalent, and a positive
number otherwise. It can also return a boolean: `True` means that `a` comes
first, which is what a body such as `a > b` gives.

```epsil
sort([3, 1, 2], (a, b) => b - a)
// ➔ [3,2,1]
sort([1, 2, 3], (a, b) => a > b)
// ➔ [3,2,1]
```

A **key function** of one parameter sorts the elements in ascending order of
their key. The sort is stable: elements with equal keys keep their order.

```epsil
sort([-3, 1, -2, 3, 2], abs)
// ➔ [1,-2,2,-3,3]
```

<MathJson name="Sort">

`["Sort", xs]`, `["Sort", xs, order]`.

```json example
["Sort", ["List", 18, 5, 2, 10]]
// ➔ ["List", 2, 5, 10, 18]

["Sort", ["List", 3, 1, 2], ["Function", ["Subtract", "b", "a"], "a", "b"]]
// ➔ ["List", 3, 2, 1]

["Sort", ["List", -3, 1, -2], ["Abs", "_"]]
// ➔ ["List", 1, -2, -3]
```

</MathJson>

### startsWith

`(xs: indexed_collection<T>, prefix: indexed_collection<T>) -> boolean where T`

- `xs` — The collection or string whose start is tested. Sample: `[1, 2, 3]`.
- `prefix` — The elements the collection must begin with, in order; an empty prefix matches every collection. Sample: `[1, 2]`.

Return `True` when the indexed collection begins with `prefix` as a contiguous subsequence.

On a string the prefix is matched character by character, so a prefix that would end inside a grapheme cluster does not match. An empty prefix matches everything.

```epsil
startsWith([1, 2, 3], [1, 2])
// ➔ true
```

An empty prefix is `True`. Over an infinite collection, `startsWith` stays
unevaluated.

```epsil
startsWith("hello", "he")
// ➔ true
startsWith(1..oo, [1, 2])
// ➔ StartsWith(1..oo, [1,2])
```

A prefix that would end inside a grapheme cluster does not match: the first
and only character of `"👨‍👩‍👧"` is the whole family, not `👨`.

```epsil
startsWith("👨‍👩‍👧", "👨")
// ➔ false
startsWith("hello", "")
// ➔ true
```

<MathJson name="StartsWith">

`["StartsWith", xs, prefix]`.

```json example
["StartsWith", ["List", 1, 2, 3], ["List", 1, 2]]
// ➔ "True"
```

```json example
["StartsWith", {str: "hello"}, {str: "he"}]
// ➔ "True"
```

</MathJson>

### subset

`(any, any*) -> boolean`

- argument 1 — The collection tested as a strict subset. Sample: `Set(1, 2)`.
- arguments 2, … — A collection that strictly contains the collection before it; with more than two arguments, each argument is tested against the next. Sample: `Set(1, 2, 3)`.

Test whether the first collection is a strict subset of the second.

```epsil
subset(set(1, 2), set(1, 2, 3))
// ➔ true
```

<MathJson name="Subset" latex={["\\subset"]} />

### subsetEqual

`(any, any*) -> boolean`

- argument 1 — The collection tested as a subset. Sample: `Set(1, 2)`.
- arguments 2, … — A collection that contains the collection before it; with more than two arguments, each argument is tested against the next. Sample: `Set(1, 2, 3)`.

Test whether the first collection is a subset (possibly equal) of the second.

```epsil
subsetEqual(set(1, 2, 3), set(1, 2, 3))
// ➔ true
```

<MathJson name="SubsetEqual" latex={["\\subseteq"]} />

### superset

`(any, any*) -> boolean`

- argument 1 — The collection tested as a strict superset. Sample: `Set(1, 2, 3)`.
- arguments 2, … — A collection that the collection before it strictly contains; with more than two arguments, each argument is tested against the next. Sample: `Set(1, 2)`.

Test whether the first collection is a strict superset of the second.

```epsil
superset(set(1, 2, 3), set(1, 2))
// ➔ true
```

<MathJson name="Superset" latex={["\\supset"]} />

### supersetEqual

`(any, any*) -> boolean`

- argument 1 — The collection tested as a superset. Sample: `Set(1, 2, 3)`.
- arguments 2, … — A collection that the collection before it contains; with more than two arguments, each argument is tested against the next. Sample: `Set(1, 2)`.

Test whether the first collection is a superset (possibly equal) of the second.

```epsil
supersetEqual(set(1, 2), set(1, 2))
// ➔ true
```

<MathJson name="SupersetEqual" latex={["\\supseteq"]} />

### swap

MathJSON `Swap` · `(array, array) state -> nothing`

- argument 1 — The first array. Sample: `arrayFrom([1, 2])`.
- argument 2 — The second array, of the same cell type. Sample: `arrayFrom([3, 4, 5])`.

Exchange the cells and the counts of two arrays of one cell type, in constant time, with no cell copied.

Neither array changes identity: every name, field and tuple that holds an array still holds it, with the cells of the other. The value is `nothing`.

```epsil
swap(arrayFrom([1, 2]), arrayFrom([3, 4, 5]))
```

### symmetricDifference

`(set<any>, set<any>) -> set`

- argument 1 — The first set. Sample: `Set(1, 2, 3)`.
- argument 2 — The second set; the order of the two sets does not change the result. Sample: `Set(2, 3, 4)`.

Return the symmetric difference of two sets (elements in either set but not both).

```epsil
symmetricDifference(set(1, 2, 3), set(2, 3, 4))
// ➔ Set(1, 4)
```

<MathJson name="SymmetricDifference" latex={["\\triangle"]} />

### table

`(function, integer+) -> collection`

- argument 1 — The function of the indices, or an expression in the index variables of the iterator specs. Sample: `i => i^2`.
- arguments 2, … — The size of one dimension, or an iterator: `i in xs`, `(i, n)`, `(i, lo, hi)` or `(i, lo, hi, step)`. Sample: `5`.

Return the list of the values of a function at each index of the given dimensions, as `tabulate` (the preferred name) does.

It also takes iterators: an index over a collection, `table(i^2, i in 1..n)`, or an iterator tuple, `table(i^2, (i, n))` (`i` from 1 to `n`), `table(i^2, (i, 1, n))` or `table(i, (i, lo, hi, step))`. Several iterators give a nested list, the first iterator outermost.

```epsil
table(i^2, i in 1..5)
// ➔ [1,4,9,16,25]
```

```epsil
table(i * j, i in 1..2, j in 1..3)
// ➔ [[1,2,3],[2,4,6]]
```

Each iterator spec names an index and its bounds, and the body is evaluated
once for each value of the index. A spec is written with parentheses:
`(k, 1, 5)`. A fourth element is a step.

```epsil
table(k^2, (k, 1, 5))
// ➔ [1,4,9,16,25]
table(k, (k, 1, 10, 4))
// ➔ [1,5,9]
```

Several specs iterate as nested loops, the first spec outermost, and give a
nested list:

```epsil
table(i * j, (i, 1, 2), (j, 1, 3))
// ➔ [[1,2,3],[2,4,6]]
```

With a function and no iterator spec, `table` is
[`tabulate`](#tabulate):

```epsil
table(i => i^2, 5)
// ➔ [1,4,9,16,25]
```

The other functions that take a spec read it the same way, step included.
`integrate` has no step: a spec of four elements is an error.

```epsil
sum(k, (k, 1, 10, 2))
// ➔ 25
integrate(x, (x, 0, 1, 2))
// ➔ error: Incompatible type: tuple<symbol, any, any>
```

<MathJson name="Table">

`["Table", f, d1, d2, ...]`, `["Table", body, spec1, ...specs]`. A spec is a
`Tuple` or a `Set`: `["Tuple", "k", 1, 5]` or `["Set", "k", 1, 5]`.

```json example
["Table", ["Square", "k"], ["Tuple", "k", 1, 5]]
// ➔ ["List", 1, 4, 9, 16, 25]

["Table", ["Multiply", "i", "j"], ["Tuple", "i", 1, 2], ["Tuple", "j", 1, 3]]
// ➔ ["List", ["List", 1, 2, 3], ["List", 2, 4, 6]]
```

</MathJson>

### tabulate

`(generator: function, integer+) -> list`

- `generator` — The function, called with one 1-based index for each dimension. Sample: `i => i^2`.
- arguments 2, … — The size of one dimension, one argument for each dimension; a size less than 1 gives no element in that dimension. Sample: `3`.

Create a collection by applying a function to each index in the specified dimensions.

```epsil
tabulate((i, j) => i * j, 2, 3)
// ➔ [[1,2,3],[2,4,6]]
```

Indexes start at 1. The function receives one index for each dimension, and
with several dimensions the result is a nested list. Any number of dimensions
is accepted, and a dimension of 0 gives an empty list.

```epsil
tabulate(i => i^2, 5)
// ➔ [1,4,9,16,25]
tabulate(Add, 2, 2, 3)
// ➔ [[[3,4,5],[4,5,6]],[[4,5,6],[5,6,7]]]
tabulate((i, j) => i + j, 2, 0)
// ➔ [[],[]]
```

To give every element the same value, use
[`fill`](/reference/linear-algebra/#fill).

<MathJson name="Tabulate">

`["Tabulate", f, d1, d2, ...]`.

```json example
["Tabulate", ["Function", ["Square", "i"], "i"], 5]
// ➔ ["List", 1, 4, 9, 16, 25]

["Tabulate", ["Function", ["Add", "i", "j"], "i", "j"], 2, 3]
// ➔ ["List", ["List", 2, 3, 4], ["List", 3, 4, 5]]
```

</MathJson>

### take

`((xs: T, count: number) -> T where T: string) & ((xs: indexed_collection<T>, count: number) -> list<T> where T: any)`

Return the first `n` elements of an indexed collection.

A negative `n` counts from the end: `take(xs, -n)` is the last `n` elements.

A count past the length is clamped: the result is the whole collection.

```epsil
take([1, 2, 3, 4, 5], 2)
// ➔ [1,2]
```

```epsil
take([1, 2, 3, 4, 5], -2)
// ➔ [4,5]
```

`take` is lazy. A count of 0 gives the empty collection, and a count past the
length, in either direction, gives the whole collection. Of a string, the
result is a string.

```epsil
take([5, 2, 10, 18], -10)
// ➔ [5,2,10,18]
take("hello", -2)
// ➔ "lo"
```

A negative count needs the length of the collection. When the length is not
known or is infinite, the expression stays unevaluated.

```epsil
take(1..oo, -2)
// ➔ Take(1..oo, -2)
```

See [`drop`](#drop) for the elements after the first `n`.

<MathJson name="Take">

`["Take", xs, n]`.

```json example
["Take", ["List", 5, 2, 10, 18], -2]
// ➔ ["List", 10, 18]

["Take", "'hello'", -2]
// ➔ "'lo'"
```

</MathJson>

### takeWhile

`(xs: indexed_collection<T>, predicate: (T) any -> boolean) -> indexed_collection where T`

- `xs` — The collection whose leading elements are taken; a string gives a string. Sample: `[1, 2, 3, 10, 4]`.
- `predicate` — A function of one element that returns `True` for an element to keep. Sample: `x => x < 5`.

Return the leading elements of the collection for which the predicate returns True, stopping at the first element that does not.

```epsil
takeWhile([1, 2, 3, 10, 4], x => x < 5)
// ➔ [1,2,3]
```

`takeWhile` is lazy and stops at the first element that fails the predicate,
which is not included. It therefore works on an infinite collection.

```epsil
takeWhile(1..oo, x => x < 4)
// ➔ [1,2,3]
```

See [`dropWhile`](#dropwhile) for the elements that remain.

<MathJson name="TakeWhile">

`["TakeWhile", xs, predicate]`.

```json example
["TakeWhile", ["List", 1, 2, 3, 10, 1], ["Function", ["Less", "x", 5], "x"]]
// ➔ ["List", 1, 2, 3]
```

</MathJson>

### tally

`(collection<T>) -> tuple<list<T>, list<integer>> where T`

- argument 1 — The collection whose elements are counted; equal elements are counted together. Sample: `["a", "b", "a"]`.

Return a tuple with the unique elements of the collection and their respective counts.

```epsil
tally(["a", "b", "a", "c", "a"])
// ➔ (["a","b","c"], [3,1,1])
```

The first list holds each distinct element once, in the order of its first
occurrence; the second list holds the number of occurrences of each.

```epsil
tally([5, 2, 10, 18, 5, 2, 5])
// ➔ ([5,2,10,18], [3,2,1,1])
```

<MathJson name="Tally">

`["Tally", xs]`.

```json example
["Tally", ["List", 5, 2, 10, 18, 5, 2, 5]]
// ➔ ["Tuple", ["List", 5, 2, 10, 18], ["List", 3, 2, 1, 1]]
```

</MathJson>

### third

`(xs: indexed_collection<any> | tuple) -> any`

- `xs` — The collection; one with fewer than three elements gives `Missing`, or `NaN` when its elements are numbers. Sample: `[7, 8, 9]`.

The third element of an indexed collection or tuple.

The call stays unevaluated while the source could still resolve to an indexed collection or tuple.

```epsil
third([7, 8, 9])
// ➔ 9
```

`third(xs)` is `xs[3]`.

<MathJson name="Third">

`["Third", xs]`.

```json example
["Third", ["List", 5, 2, 10, 18]]
// ➔ 10
```

</MathJson>

### Triple

`(first: T, second: U, third: V) -> tuple<T, U, V> where T, U, V`

A tuple of three elements

```epsil
Triple(1, 2, 3)
// ➔ (1, 2, 3)
```

### Tuple

`(any*) -> tuple`

A fixed number of heterogeneous elements. Nothing retains its slot, and a tuple whose coordinates are all Missing remains a tuple.

```epsil
(1, "a", True)
// ➔ (1, "a", true)
```

### tupleFrom

`(value*) -> tuple`

- arguments 1, … — A collection whose elements go into the tuple in order, or a value that is not a collection, which goes into the tuple as an element. Sample: `[1, 2, 3]`.

Create a tuple from the elements of a collection.

```epsil
tupleFrom([1, 2, 3])
// ➔ (1, 2, 3)
```

The collection must be finite.

```epsil
tupleFrom(1..3)
// ➔ (1, 2, 3)
```

<MathJson name="TupleFrom">

`["TupleFrom", xs]`.

```json example
["TupleFrom", ["Range", 1, 3]]
// ➔ ["Tuple", 1, 2, 3]
```

</MathJson>

### union

`(any+) -> set`

- arguments 1, … — A collection whose elements go into the union; an element in several collections appears once. Sample: `Set(1, 2)`.

Return the union of two or more collections as a set.

```epsil
union(set(1, 2), set(2, 3))
// ➔ Set(1, 2, 3)
```

<MathJson name="Union" latex={["\\cup"]} />

### unique

`((xs: T) -> T where T: string) & ((xs: T, test: (character, character) any -> boolean) -> T where T: string) & ((xs: collection<T>) -> list<T> where T: any) & ((xs: collection<T>, test: (T, T) any -> boolean) -> list<T> where T: any)`

- `xs` — The collection; the first occurrence of each element is kept, and a string gives a string. Sample: `[1, 2, 1, 3]`.
- `test` — A function of two elements that returns `True` when they count as the same; by default, two elements are the same when they are equal. Sample: `(a, b) => abs(a) == abs(b)`.

Return a list of the unique elements of the collection.

```epsil
unique([1, 2, 1, 3, 2])
// ➔ [1,2,3]
```

The elements keep the order of their first occurrence: `unique(xs)` is
`first(tally(xs))`.

```epsil
unique([5, 2, 10, 18, 5, 2, 5])
// ➔ [5,2,10,18]
```

With a test of two arguments, an element is kept unless the test holds
between an element kept before it and it. A string, with or without a test,
gives a string.

```epsil
unique([1, 2, 3, 4], (a, b) => a % 2 == b % 2)
// ➔ [1,2]
unique("abcab")
// ➔ "abc"
```

<MathJson name="Unique">

`["Unique", xs]`, `["Unique", xs, test]`.

```json example
["Unique", ["List", 5, 2, 10, 18, 5, 2, 5]]
// ➔ ["List", 5, 2, 10, 18]
```

</MathJson>

### values

`(dictionary<any>) -> list`

- argument 1 — The dictionary whose values are listed, in the order of its entries. Sample: `{"a": 1, "b": 2}`.

Return a list of the values of a dictionary.

```epsil
values({"a": 1, "b": 2})
// ➔ [1,2]
```

The values are in the iteration order of the dictionary, the order of the
[`keys`](#keys).

<MathJson name="Values">

`["Values", dictionary]`.

```json example
["Values", ["Dictionary", ["KeyValuePair", "'a'", 1], ["KeyValuePair", "'b'", 2]]]
// ➔ ["List", 1, 2]
```

</MathJson>

### vectorSpace

MathJSON `VectorSpace` · `(set<number>, integer<1..>) -> set`

- argument 1 — The set of the entries. Sample: `realNumbers`.
- argument 2 — The number of entries. Sample: `3`.

The set of the vectors with `n` entries that are elements of a number set.

`vectorSpace(realNumbers, n)` is ℝ^n, written `\mathbb{R}^n`.

The dimension is a positive integer or a symbol. `Element(v, vectorSpace(F, n))` is `True` for a list or a tuple of `n` entries in `F`: the point `(1, 2)` is an element of ℝ^2. It is `False` for another length, a matrix, or an entry that is not in `F`. A symbol is decided from its type when the type settles the answer.

```epsil
vectorSpace(realNumbers, 3)
// ➔ VectorSpace(realNumbers, 3)
```

```epsil
Element([1, 2, 3], vectorSpace(realNumbers, 3))
// ➔ true
```

### zip

`(indexed_collection<any>+) -> list`

- arguments 1, … — A collection, one for each coordinate of the tuples; the shortest collection sets the length of the result. Sample: `[1, 2, 3]`.

Combine multiple collections element-wise into a list of tuples. The result has the length of the shortest input. Nothing retains its coordinate and source position; a row whose coordinates are all Missing remains a tuple.

```epsil
zip([1, 2, 3], ["a", "b", "c"])
// ➔ [(1, "a"),(2, "b"),(3, "c")]
```

The `n`-th tuple holds the `n`-th element of each collection. The result has
the length of the shortest collection. Its type is
`list<tuple<T1, …, Tn>>`, where each `Ti` is the element type of a
collection (`unknown` for a collection with no element type).

```epsil
zip([1, 2], ["a", "b"], [True, False, True])
// ➔ [(1, "a", true),(2, "b", false)]
type(zip([1, 2], ["a", "b"]))
// ➔ TypeFrom("list<tuple<integer, string>>")
```

<MathJson name="Zip">

`["Zip", xs, ys, …]`.

```json example
["Zip", ["List", 1, 2, 3], ["List", 4, 5, 6]]
// ➔ ["List", ["Tuple", 1, 4], ["Tuple", 2, 5], ["Tuple", 3, 6]]
```

</MathJson>
