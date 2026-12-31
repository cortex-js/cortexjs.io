---
title: Linear Algebra
description: Create vectors and matrices from LaTeX or JavaScript, inspect tensor shapes and perform linear algebra operations.
slug: /compute-engine/guides/linear-algebra/
---

This guide covers working with vectors, matrices, and tensors in the Compute
Engine. You'll learn how to create, manipulate, and perform operations on
multidimensional arrays.

## Quick Start: Basic Operations

If you're just getting started, here are the most common operations:

### Vector Addition

Add vectors element-wise using LaTeX parentheses notation:

```js example
const ce = new ComputeEngine();

// Parse and evaluate vector addition
ce.parse('(1,2,3) + (3,5,6)').evaluate();
// → [4,7,9]

// Or using the Add function directly
ce.expr(['Add', ['List', 1, 2, 3], ['List', 3, 5, 6]]).evaluate();
// → [5,7,9]
```

### Matrix Addition

Matrices are added element-wise:

```js example
const m1 = ce.expr(['List', ['List', 1, 2], ['List', 3, 4]]);
const m2 = ce.expr(['List', ['List', 5, 6], ['List', 7, 8]]);
m1.add(m2).evaluate();
// → [[6,8],[10,12]]
```

### Scalar Multiplication

Multiply a scalar with a vector or matrix:

```js example
ce.parse('2(1,2,3)').evaluate();
// → [2,4,6]
```

### Matrix vs Element-wise Multiplication

**Important distinction:**
- `Multiply` / `*` / `\cdot` / `\times` — and writing two matrices next to each
  other — perform **matrix multiplication** (the linear-algebraic product),
  consistent with `*` being scalar multiplication.
- Use `\odot` (`HadamardProduct`) for **element-wise** (Hadamard) multiplication.

```js example
// Matrix multiplication (row-column dot products)
ce.expr(['Multiply',
  ['List', ['List', 1, 2], ['List', 3, 4]],
  ['List', ['List', 5, 6], ['List', 7, 8]]
]).evaluate();
// → [[19,22],[43,50]]

// Same as writing the matrices next to each other in LaTeX
ce.parse('\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}\\begin{pmatrix}5&6\\\\7&8\\end{pmatrix}').evaluate();
// → [[19,22],[43,50]]

// Element-wise (Hadamard) multiplication
ce.parse('\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix} \\odot \\begin{pmatrix}5&6\\\\7&8\\end{pmatrix}').evaluate();
// → [[5,12],[21,32]]  (each element multiplied independently)
```

Matrix multiplication is **not commutative** — operand order is preserved, and a
`vector·vector` product reduces to the dot product. For detailed information,
see the [Matrix Multiplication](#matrix-multiplication) section below.

The order is preserved when the engine knows that an operand is a matrix: a
matrix literal, a symbol declared as a matrix, or a symbol that holds a matrix
when the expression is created. A symbol with no type is read as a number,
and a product of numbers is put in a standard order. So declare the symbols of
a matrix expression, or use `MatrixMultiply`, when the expression is created
before the symbols get their values:

```js example
const A = ['List', ['List', 1, 2], ['List', 3, 4]];
const B = ['List', ['List', 0, 1], ['List', 1, 0]];

// `p` and `q` have no type: the product is ordered as a product of numbers
const e = ce.expr(['Multiply', 'q', 'p']);
e.json;
// → ["Multiply", "p", "q"]
ce.assign('p', ce.expr(A));
ce.assign('q', ce.expr(B));
e.evaluate();
// → [[2,1],[4,3]]  (this is p·q; q·p is [[3,4],[1,2]])

// Declared as matrices: the order is kept
ce.declare('r', 'matrix');
ce.declare('s', 'matrix');
ce.expr(['Multiply', 's', 'r']).json;
// → ["Multiply", "s", "r"]

// `MatrixMultiply` keeps the order of symbols with no type
ce.expr(['MatrixMultiply', 'q', 'p']).evaluate();
// → [[3,4],[1,2]]
```

Function parameters without annotations can receive matrices. The engine
keeps the order of their factors, including for parameters declared `any`.
For example, `(A, B) ↦ A * B - B * A` gives the matrix commutator even
without type annotations. Declare scalar parameters when you want to
simplify a product using commutativity before calling the function.

```js example
const A = ['List', ['List', 1, 2], ['List', 3, 4]];
const B = ['List', ['List', 0, 1], ['List', 1, 0]];

const commutator = ce.parse('(A, B) \\mapsto A B - B A');
ce.expr(['Apply', commutator, A, B]).evaluate();
// → [[-1,-3],[3,1]]

ce.declare('comm', '(matrix, matrix) -> matrix');
ce.assign('comm', ce.parse('(A, B) \\mapsto A B - B A'));
ce.expr(['comm', A, B]).evaluate();
// → [[-1,-3],[3,1]]

// `\det(A)` makes A and B matrices
const g = ce.parse('(A, B) \\mapsto (A B - B A, \\det(A), \\det(B))');
ce.expr(['Apply', g, A, B]).evaluate();
// → ([[-1,-3],[3,1]], -2, -1)
```

## LaTeX Matrix Notation

The Compute Engine supports standard LaTeX matrix environments. Here's a quick
reference:

### Matrix Environments

| LaTeX Environment | Delimiters | Example |
|-------------------|------------|---------|
| `matrix` | None | $\begin{matrix} a & b \\ c & d \end{matrix}$ |
| `pmatrix` | Parentheses ( ) | $\begin{pmatrix} a & b \\ c & d \end{pmatrix}$ |
| `bmatrix` | Brackets [ ] | $\begin{bmatrix} a & b \\ c & d \end{bmatrix}$ |
| `vmatrix` | Vertical bars \| \| | $\begin{vmatrix} a & b \\ c & d \end{vmatrix}$ (determinant) |
| `Vmatrix` | Double bars ‖ ‖ | $\begin{Vmatrix} a & b \\ c & d \end{Vmatrix}$ (norm) |

```js example
const ce = new ComputeEngine();

// All these create the same 2×2 matrix internally
ce.parse('\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}');
ce.parse('\\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}');
ce.parse('\\begin{matrix} 1 & 2 \\\\ 3 & 4 \\end{matrix}');
// → ["List", ["List", 1, 2], ["List", 3, 4]]

// vmatrix is parsed as a determinant
ce.parse('\\begin{vmatrix} 1 & 2 \\\\ 3 & 4 \\end{vmatrix}');
// → ["Determinant", ["List", ["List", 1, 2], ["List", 3, 4]]]
```

### LaTeX Syntax Rules

- Use `&` to separate columns
- Use `\\` to separate rows
- Spaces are optional but improve readability
- An empty entry is `Nothing`, also at the end of a row:
  `\begin{bmatrix} 1 & \\ 3 & 4 \end{bmatrix}` has the rows `[1, Nothing]` and
  `[3, 4]`. A `&` after the last column that has an entry adds no column

```latex
% Row vector (1×3)
\begin{bmatrix} 1 & 2 & 3 \end{bmatrix}

% Column vector (3×1)
\begin{pmatrix} 1 \\ 2 \\ 3 \end{pmatrix}

% 2×3 matrix
\begin{bmatrix}
  1 & 2 & 3 \\
  4 & 5 & 6
\end{bmatrix}

% Symbolic matrix
\begin{pmatrix}
  a & b \\
  c & d
\end{pmatrix}
```

### Common Operations in LaTeX

```js example
// Transpose using superscript T
ce.parse('A^T');
// → ["Transpose", "A"]

ce.parse('\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}^T');
// → ["Transpose", ["List", ["List", 1, 2], ["List", 3, 4]]]

// Determinant using vertical bars
ce.parse('\\begin{vmatrix} a & b \\\\ c & d \\end{vmatrix}');
// → ["Determinant", ["List", ["List", "a", "b"], ["List", "c", "d"]]]

// Determinant using \det command
ce.parse('\\det\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}');
// → ["Determinant", ["List", ["List", 1, 2], ["List", 3, 4]]]

// Inverse using superscript -1, for a symbol declared as a matrix
ce.declare('A', 'matrix');
ce.parse('A^{-1}');
// → ["Inverse", "A"]
// (for an undeclared symbol, A^{-1} is ["Divide", 1, "A"], the reciprocal)

ce.parse('\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}^{-1}');
// → ["Inverse", ["List", ["List", 1, 2], ["List", 3, 4]]]

// Integer power: the matrix power (A·A·…), not element-wise
ce.parse('\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}^2').evaluate();
// → [[7,10],[15,22]]  (A·A, the matrix product)

// Trace using \operatorname
ce.parse('\\operatorname{tr}\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}');
// → ["Trace", ["List", ["List", 1, 2], ["List", 3, 4]]]
```

## Creating Vectors and Matrices

### Vectors

A vector is a one-dimensional array represented as a `List`:

```js example
const ce = new ComputeEngine();

// Row vector
const v = ce.expr(['List', 1, 2, 3]);
console.log(v.toString());  // → [1, 2, 3]

// Parse from LaTeX
ce.parse('\\begin{bmatrix} 1 & 2 & 3 \\end{bmatrix}');
// → ["List", 1, 2, 3]
```

For column vectors, use `Vector`:

```js example
// Column vector
ce.expr(['Vector', 1, 2, 3]);
// Internally becomes: ["Matrix", ["List", ["List", 1], ["List", 2], ["List", 3]]]

// Parse from LaTeX
ce.parse('\\begin{pmatrix} 1 \\\\ 2 \\\\ 3 \\end{pmatrix}');
```

### Matrices

A matrix is a two-dimensional array represented as a nested `List`:

```js example
// 2×3 matrix
const M = ce.expr(['List',
  ['List', 1, 2, 3],
  ['List', 4, 5, 6]
]);
console.log(M.toString());  // → [[1, 2, 3], [4, 5, 6]]

// Parse from LaTeX
ce.parse('\\begin{pmatrix} 1 & 2 & 3 \\\\ 4 & 5 & 6 \\end{pmatrix}');
```

**Matrices of symbols.** A cell can be a symbol with no value. A symbol
with no type, or a symbol whose type is a number type, is read as a number
cell, so the list is a matrix and the matrix operations apply to it:

```js example
const S = ce.expr(['List', ['List', 'a', 'b'], ['List', 'c', 'd']]);
S.type.toString();                            // → matrix<2x2>
ce.expr(['Trace', S]).evaluate().toString();  // → a + d
```

A symbol whose type can hold a list (a `matrix`, a `tensor`, `number | tensor`)
can be a matrix itself. Then the list can be a block matrix, so it is not
typed as a matrix, and `Trace`, `Determinant` and `Inverse` of it stay
unevaluated. A symbol gets such a type when it is declared with it. In an
expression, the operand of a matrix operation has such a type:
`Determinant(a)` gives `a` the type `matrix`, and `Trace(a)` gives it the
type `number | tensor` (`Trace` also accepts a scalar and a tensor of any
rank). That type belongs to the expression; `ce.infer()` declares it:

```js example
const det = ce.expr(['Determinant', 'a']);
det.op1.type.toString();        // → matrix
ce.expr(['List', ['List', 'a', 'b'], ['List', 'c', 'd']]).type.toString();
// → matrix<2x2>: `a` is not declared

ce.infer([det]);                // declares a: matrix
ce.expr(['List', ['List', 'a', 'b'], ['List', 'c', 'd']]).type.toString();
// → list<list<unknown>>
```

To use a symbol both as a matrix and as a cell of a matrix, give the two uses
different names.

### Tensors

Higher-dimensional arrays (tensors) use deeper nesting:

```js example
// 2×2×2 tensor
const T = ce.expr(['List',
  ['List', ['List', 1, 2], ['List', 3, 4]],
  ['List', ['List', 5, 6], ['List', 7, 8]]
]);
```

## Understanding Shape and Rank

### Shape

The **shape** of an array is a tuple of dimensions along each axis:

```js example
// Scalar: empty shape
ce.expr(['Shape', 5]).evaluate();  // → ()

// Vector: single dimension
ce.expr(['Shape', ['List', 1, 2, 3]]).evaluate();  // → (3)

// 2×3 Matrix
ce.expr(['Shape', ['List',
  ['List', 1, 2, 3],
  ['List', 4, 5, 6]
]]).evaluate();  // → (2, 3)

// 2×3×4 Tensor
ce.expr(['Shape', ['List',
  ['List', ['List', 1, 2, 3, 4], ['List', 5, 6, 7, 8], ['List', 9, 10, 11, 12]],
  ['List', ['List', 13, 14, 15, 16], ['List', 17, 18, 19, 20], ['List', 21, 22, 23, 24]]
]]).evaluate();  // → (2, 3, 4)

// Ragged list: the axes that the items have in common
ce.expr(['Shape', ['List',
  ['List', 5, 2, 10, 18],
  ['List', 1, 2, 3]
]]).evaluate();  // → (2)
```

### Rank

The **rank** is the number of dimensions (length of the shape):

```js example
ce.expr(['Rank', 5]).evaluate();                  // → 0 (scalar)
ce.expr(['Rank', ['List', 1, 2, 3]]).evaluate();  // → 1 (vector)
ce.expr(['Rank', ['List', ['List', 1, 2], ['List', 3, 4]]]).evaluate();  // → 2 (matrix)
```

## Transforming Arrays

### Flatten

`Flatten` converts any array to a 1D list in row-major order:

```js example
// Flatten a matrix
ce.expr(['Flatten', ['List',
  ['List', 1, 2, 3],
  ['List', 4, 5, 6]
]]).evaluate();
// → [1, 2, 3, 4, 5, 6]

// Flatten a scalar (returns single-element list)
ce.expr(['Flatten', 42]).evaluate();
// → [42]
```

### Reshape

`Reshape` changes the dimensions of an array. Elements are taken in row-major
order and cycle if needed (APL-style):

```js example
// Reshape a vector to a matrix
ce.expr(['Reshape', ['List', 1, 2, 3, 4, 5, 6], ['Tuple', 2, 3]]).evaluate();
// → [[1, 2, 3], [4, 5, 6]]

// Reshape with cycling (7 elements → 9 needed for 3×3)
ce.expr(['Reshape', ['List', 1, 2, 3, 4, 5, 6, 7], ['Tuple', 3, 3]]).evaluate();
// → [[1, 2, 3], [4, 5, 6], [7, 1, 2]]

// Create a matrix filled with a single value
ce.expr(['Reshape', 0, ['Tuple', 3, 3]]).evaluate();
// → [[0, 0, 0], [0, 0, 0], [0, 0, 0]]

// Reshape to scalar (takes first element)
ce.expr(['Reshape', ['List', 5, 10, 15], ['Tuple']]).evaluate();
// → 5
```

### Transpose

For a declared list of fixed-width rows, the default transpose uses that width
as its row count. If `P` has type `list<list<real^2>>`, both `Transpose(P)` and
`ConjugateTranspose(P)` have type `matrix<real^(2x?)>`. The result has two rows
whose length depends on the number of rows in `P`.

For matrices and higher-rank tensors, `Transpose` and `ConjugateTranspose`
wait for the values of both explicit axes. Axes are integers counted from 1.
`Transpose` preserves Boolean cells, so transposing `[[True, False]]` gives
`[[True], [False]]`.

`Transpose` swaps rows and columns (or specified axes):

```js example
ce.expr(['Transpose', ['List',
  ['List', 1, 2, 3],
  ['List', 4, 5, 6]
]]).evaluate();
// → [[1, 4], [2, 5], [3, 6]]

// Transpose of a scalar is itself
ce.expr(['Transpose', 42]).evaluate();
// → 42
```

**LaTeX:** Use superscript `T` for transpose:

```js example
ce.parse('\\begin{pmatrix} 1 & 2 & 3 \\\\ 4 & 5 & 6 \\end{pmatrix}^T').evaluate();
// → [[1, 4], [2, 5], [3, 6]]

// Or with a named matrix
ce.parse('A^T');  // → ["Transpose", "A"]
```

### Conjugate Transpose

For complex matrices, `ConjugateTranspose` transposes and conjugates each element.
Passing the same axis twice preserves the shape and still conjugates each cell.
For example, `ConjugateTranspose([[1 + 2i, 3]], 1, 1)` gives `[[1 - 2i, 3]]`.

```js example
ce.expr(['ConjugateTranspose', ['List',
  ['List', ['Complex', 1, 2], ['Complex', 3, 4]],
  ['List', ['Complex', 5, 6], ['Complex', 7, 8]]
]]).evaluate();
// → [[(1 - 2i), (5 - 6i)], [(3 - 4i), (7 - 8i)]]
```

**LaTeX:** Use superscript `*`, `†` (dagger), or `H` (Hermitian):

```js example
ce.parse('A^*');   // → ["ConjugateTranspose", "A"]
ce.parse('A^\\dagger');  // → ["ConjugateTranspose", "A"]
```

## Working with Diagonals

The `Diagonal` function has bidirectional behavior:

### Extract Diagonal from Matrix

```js example
ce.expr(['Diagonal', ['List',
  ['List', 1, 2, 3],
  ['List', 4, 5, 6],
  ['List', 7, 8, 9]
]]).evaluate();
// → [1, 5, 9]
```

### Create Diagonal Matrix from Vector

```js example
ce.expr(['Diagonal', ['List', 1, 2, 3]]).evaluate();
// → [[1, 0, 0], [0, 2, 0], [0, 0, 3]]

// Create an identity matrix
ce.expr(['Diagonal', ['List', 1, 1, 1]]).evaluate();
// → [[1, 0, 0], [0, 1, 0], [0, 0, 1]]
```

## Matrix Computations

A determinant, inverse, trace, or matrix rank returns the original error
when a matrix cell has failed. A transpose moves the failed cell with its
row and column. An element-wise product keeps the error in that cell and
computes the other products.

### Determinant

The determinant is defined for square matrices:

```js example
ce.expr(['Determinant', ['List',
  ['List', 1, 2],
  ['List', 3, 4]
]]).evaluate();
// → -2

// Symbolic determinant
ce.expr(['Determinant', ['List',
  ['List', 'a', 'b'],
  ['List', 'c', 'd']
]]).evaluate();
// → a*d - b*c

// An element can apply a function that is not declared
ce.expr(['Determinant', ['List',
  ['List', ['f', 't'], 'b'],
  ['List', 'c', 'd']
]]).evaluate();
// → d*f(t) - b*c
```

**LaTeX:** Use `vmatrix` environment or `\det` command:

```js example
// Using vmatrix (vertical bars denote determinant)
ce.parse('\\begin{vmatrix} 1 & 2 \\\\ 3 & 4 \\end{vmatrix}').evaluate();
// → -2

// Using \det command
ce.parse('\\det\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}').evaluate();
// → a*d - b*c

// Symbolic determinant
ce.parse('\\det(A)');  // → ["Determinant", "A"]
```

A matrix with a float entry is a float matrix: the determinant, and each entry
of a matrix result, is then a float, also where the value is an integer.
`ce.expr(['Determinant', ['List', ['List', 1.5, 0], ['List', 0, 2]]]).evaluate()`
is the float `3.0`, not the exact `3`, and
`Transpose([[2.0, 1.5], [3, 4]])` is `[[2.0, 3.0], [1.5, 4.0]]`. A matrix of
exact entries gives exact results.

### Trace

The trace is the sum of diagonal elements:

```js example
ce.expr(['Trace', ['List',
  ['List', 1, 2, 3],
  ['List', 4, 5, 6],
  ['List', 7, 8, 9]
]]).evaluate();
// → 15  (1 + 5 + 9)

// Symbolic trace
ce.expr(['Trace', ['List',
  ['List', 'a', 'b'],
  ['List', 'c', 'd']
]]).evaluate();
// → a + d
```

**LaTeX:** Use `\operatorname{tr}` or `\mathrm{tr}`:

```js example
ce.parse('\\operatorname{tr}\\begin{pmatrix} 1 & 2 & 3 \\\\ 4 & 5 & 6 \\\\ 7 & 8 & 9 \\end{pmatrix}').evaluate();
// → 15

ce.parse('\\operatorname{tr}(A)');  // → ["Trace", "A"]
```

### Inverse

For a singular matrix of real numbers, `Inverse` gives the `singular-matrix`
error, and so do `LinearSolve` and a negative `MatrixPower`. A singular matrix
with a complex entry or a radical entry leaves `Inverse` unevaluated.

```js example
ce.expr(['Inverse', ['List',
  ['List', 1, 2],
  ['List', 2, 4]
]]).evaluate();
// → Error("singular-matrix", "[[1,2],[2,4]]")
```

```js example
ce.expr(['Inverse', ['List',
  ['List', 1, 2],
  ['List', 3, 4]
]]).evaluate();
// → [[-2, 1], [1.5, -0.5]]
```

**LaTeX:** Use superscript `-1`:

```js example
ce.parse('\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}^{-1}').evaluate();
// → [[-2, 1], [1.5, -0.5]]

ce.parse('A^{-1}');  // → ["Inverse", "A"]
```

For a scalar reciprocal, divide 1 by the scalar.

```js example
ce.expr(['Divide', 1, 4]).N();
// → 0.25
```

### Norm

The `Norm` function computes various norms for vectors and matrices.

**Vector Norms:**

```js example
// L2 norm (Euclidean, default): √(|3|² + |4|²) = 5
ce.expr(['Norm', ['List', 3, 4]]).evaluate();
// → 5

// L1 norm: |3| + |-4| = 7
ce.expr(['Norm', ['List', 3, -4], 1]).evaluate();
// → 7

// L-infinity norm: max(|3|, |-4|) = 4
ce.expr(['Norm', ['List', 3, -4], 'Infinity']).evaluate();
// → 4

// General Lp norm: (|3|³ + |4|³)^(1/3)
ce.expr(['Norm', ['List', 3, 4], 3]).evaluate();
// → ≈4.498
```

**Matrix Norms:**

```js example
// Frobenius norm (default): √(1² + 2² + 3² + 4²) = √30
ce.expr(['Norm', ['List', ['List', 1, 2], ['List', 3, 4]]]).evaluate();
// → √30 ≈ 5.477

// L1 norm: max column sum = max(4, 6) = 6
ce.expr(['Norm', ['List', ['List', 1, 2], ['List', 3, 4]], 1]).evaluate();
// → 6

// L-infinity norm: max row sum = max(3, 7) = 7
ce.expr(['Norm', ['List', ['List', 1, 2], ['List', 3, 4]], 'Infinity']).evaluate();
// → 7
```

**Scalar:** The norm of a scalar is its absolute value.

```js example
ce.expr(['Norm', -5]).evaluate();
// → 5
```

## Eigenvalues and Eigenvectors

Eigenvalues and eigenvectors are fundamental concepts in linear algebra, used
in applications ranging from principal component analysis to solving differential
equations.

### Computing Eigenvalues

The `Eigenvalues` function returns the eigenvalues of a square matrix:

```js example
// Diagonal matrix: eigenvalues are the diagonal elements
ce.expr(['Eigenvalues', ['List',
  ['List', 2, 0],
  ['List', 0, 3]
]]).evaluate();
// → [2, 3]

// General 2×2 matrix
ce.expr(['Eigenvalues', ['List',
  ['List', 4, 2],
  ['List', 1, 3]
]]).evaluate();
// → [5, 2]

// 3×3 matrix
ce.expr(['Eigenvalues', ['List',
  ['List', 1, 2, 0],
  ['List', 0, 3, 0],
  ['List', 2, -4, 2]
]]).evaluate();
// → [3, 2, 1]
```

### Computing Eigenvectors

The `Eigenvectors` function returns the eigenvectors corresponding to each
eigenvalue:

```js example
// Eigenvectors of a diagonal matrix are the standard basis vectors
ce.expr(['Eigenvectors', ['List',
  ['List', 2, 0],
  ['List', 0, 3]
]]).evaluate();
// → [[1, 0], [0, 1]]

// General matrix eigenvectors
ce.expr(['Eigenvectors', ['List',
  ['List', 4, 2],
  ['List', 1, 3]
]]).evaluate();
// → [[0.894, 0.447], [-0.707, 0.707]]
```

### Getting Both at Once

Use `Eigen` to compute both eigenvalues and eigenvectors in a single operation:

```js example
const result = ce.expr(['Eigen', ['List',
  ['List', 2, 0],
  ['List', 0, 3]
]]).evaluate();
// → Dictionary with 'Eigenvalues' and 'Eigenvectors' keys

// Access the components
ce.expr(['At', result, 'Eigenvalues']).evaluate();
// → [2, 3]

ce.expr(['At', result, 'Eigenvectors']).evaluate();
// → [[1, 0], [0, 1]]
```

### Practical Example: Diagonalization

A matrix A can be diagonalized as A = PDP⁻¹ where D is a diagonal matrix of
eigenvalues and P is the matrix of eigenvectors:

```js example
const A = ['List',
  ['List', 4, 2],
  ['List', 1, 3]
];

// Get eigenvalues and eigenvectors
const eigenvalues = ce.expr(['Eigenvalues', A]).evaluate();
// → [5, 2]

const eigenvectors = ce.expr(['Eigenvectors', A]).evaluate();
// → [[0.894, 0.447], [-0.707, 0.707]]

// The eigenvalues form the diagonal of D
const D = ce.expr(['Diagonal', eigenvalues]).evaluate();
// → [[5, 0], [0, 2]]
```

## Matrix Decompositions

Matrix decompositions factor a matrix into products of simpler matrices. They are
fundamental tools for solving linear systems, computing eigenvalues, and performing
numerical computations efficiently.

### LU Decomposition

LU decomposition factors a matrix A into a lower triangular matrix L and an upper
triangular matrix U, with a permutation matrix P for numerical stability:

```js example
import { isFunction } from '@cortex-js/compute-engine';

// LU decomposition returns [P, L, U] where PA = LU
const result = ce.expr(['LUDecomposition', ['List',
  ['List', 2, 3, 1],
  ['List', 4, 7, 5],
  ['List', 6, 18, 10]
]]).evaluate();

// Extract components
if (isFunction(result)) {
  const [P, L, U] = result.ops;
  // P: permutation matrix
  // L: lower triangular with 1s on diagonal
  // U: upper triangular
}
```

**Use Cases:**
- Solving systems of linear equations (Ax = b)
- Computing matrix determinants efficiently
- Matrix inversion

### QR Decomposition

QR decomposition factors a matrix A into an orthogonal matrix Q and an upper
triangular matrix R:

```js example
import { isFunction } from '@cortex-js/compute-engine';

// QR decomposition returns [Q, R] where A = QR
const result = ce.expr(['QRDecomposition', ['List',
  ['List', 1, 2],
  ['List', 3, 4],
  ['List', 5, 6]
]]).evaluate();

if (isFunction(result)) {
  const [Q, R] = result.ops;
  // Q: orthogonal matrix (Q^T × Q = I)
  // R: upper triangular matrix
}
```

**Use Cases:**
- Solving least squares problems
- Computing eigenvalues (QR algorithm)
- Orthogonalization of vectors

### Cholesky Decomposition

Cholesky decomposition factors a symmetric positive-definite matrix A into
the product of a lower triangular matrix L and its transpose:

```js example
// Cholesky decomposition returns L where A = L × L^T
const L = ce.expr(['CholeskyDecomposition', ['List',
  ['List', 4, 2],
  ['List', 2, 5]
]]).evaluate();
// → [[2, 0], [1, 2]]

// Verify: L × L^T = A
ce.expr(['MatrixMultiply', L, ['Transpose', L]]).evaluate();
// → [[4, 2], [2, 5]]
```

**Requirements:** The input matrix must be symmetric and positive-definite.
The function returns an error for matrices that don't meet these criteria.

**Use Cases:**
- Efficient solving of symmetric positive-definite systems
- Monte Carlo simulations
- Kalman filters

### Singular Value Decomposition (SVD)

SVD factors any matrix A into three matrices: U (left singular vectors),
Σ (diagonal matrix of singular values), and V (right singular vectors):

```js example
import { isFunction } from '@cortex-js/compute-engine';

// SVD returns [U, Σ, V] where A = U × Σ × V^T
const result = ce.expr(['SVD', ['List',
  ['List', 1, 2],
  ['List', 3, 4],
  ['List', 5, 6]
]]).evaluate();

if (isFunction(result)) {
  const [U, Sigma, V] = result.ops;
  // U: m×m orthogonal matrix
  // Σ: m×n diagonal matrix of singular values
  // V: n×n orthogonal matrix
}
```

**Use Cases:**
- Principal Component Analysis (PCA)
- Image compression
- Pseudoinverse computation
- Dimensionality reduction
- Solving ill-conditioned linear systems

### Practical Example: Solving Linear Systems with LU

Using LU decomposition to solve Ax = b is more efficient than computing A⁻¹
directly, especially when solving multiple systems with the same matrix A:

```js example
import { isFunction } from '@cortex-js/compute-engine';

const A = ['List',
  ['List', 2, 1, 1],
  ['List', 4, 3, 3],
  ['List', 8, 7, 9]
];
const b = ['List', 4, 10, 24];

// Get LU decomposition
const luResult = ce.expr(['LUDecomposition', A]).evaluate();
if (isFunction(luResult)) {
  const [P, L, U] = luResult.ops;

  // The solution process:
  // 1. Solve Ly = Pb for y (forward substitution)
  // 2. Solve Ux = y for x (back substitution)
  // This is implemented internally when using Inverse
}
```

## Matrix Multiplication

Use `MatrixMultiply` to perform matrix multiplication. The `*`, `\cdot` and
`\times` operators, and writing two matrices next to each other, also compute the
matrix product for tensor operands and reuse the same implementation — so
`A * B`, `A \cdot B`, `AB`, and `MatrixMultiply(A, B)` are equivalent. The
function supports multiple combinations of operands:

### Matrix × Matrix

```js example
// 2×3 matrix times 3×2 matrix → 2×2 matrix
ce.expr(['MatrixMultiply',
  ['List', ['List', 1, 2, 3], ['List', 4, 5, 6]],
  ['List', ['List', 7, 8], ['List', 9, 10], ['List', 11, 12]]
]).evaluate();
// → [[58, 64], [139, 154]]

// Symbolic matrix multiplication
ce.expr(['MatrixMultiply',
  ['List', ['List', 'a', 'b'], ['List', 'c', 'd']],
  ['List', ['List', 'e', 'f'], ['List', 'g', 'h']]
]).evaluate();
// → [[a*e + b*g, a*f + b*h], [c*e + d*g, c*f + d*h]]
```

### Matrix × Vector

When multiplying a matrix by a vector, the vector is treated as a column vector:

```js example
// 2×3 matrix times 3-vector → 2-vector
ce.expr(['MatrixMultiply',
  ['List', ['List', 1, 2, 3], ['List', 4, 5, 6]],
  ['List', 1, 2, 3]
]).evaluate();
// → [14, 32]
```

### Vector × Matrix

When a vector multiplies a matrix, it's treated as a row vector:

```js example
// 2-vector times 2×3 matrix → 3-vector
ce.expr(['MatrixMultiply',
  ['List', 1, 2],
  ['List', ['List', 1, 2, 3], ['List', 4, 5, 6]]
]).evaluate();
// → [9, 12, 15]
```

### Dot Product (Vector × Vector)

Multiplying two vectors of the same length computes their dot product:

```js example
ce.expr(['MatrixMultiply',
  ['List', 1, 2, 3],
  ['List', 4, 5, 6]
]).evaluate();
// → 32  (1*4 + 2*5 + 3*6)
```

### Dimension Validation

`MatrixMultiply` validates that dimensions are compatible and returns an error
if they don't match:

```js example
// 2×2 matrix times 3-vector: incompatible (2 ≠ 3)
ce.expr(['MatrixMultiply',
  ['List', ['List', 1, 2], ['List', 3, 4]],
  ['List', 1, 2, 3]
]).evaluate();
// → Error("incompatible-dimensions", "2 vs 3")
```

### LaTeX Serialization

`MatrixMultiply` expressions serialize using the `\cdot` notation:

```js example
const A = ['Matrix', ['List', ['List', 1, 2], ['List', 3, 4]]];
const B = ['Matrix', ['List', ['List', 5, 6], ['List', 7, 8]]];
ce.expr(['MatrixMultiply', A, B]).latex;
// → "\begin{pmatrix}1 & 2\\ 3 & 4\end{pmatrix} \cdot \begin{pmatrix}5 & 6\\ 7 & 8\end{pmatrix}"
```

## Matrix Power

Raising a square matrix to an exact integer power `A^n` computes the **matrix power**
(repeated matrix product), consistent with `*` being the matrix product:

```js example
// A^2 = A · A
ce.parse('\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}^2').evaluate();
// → [[7,10],[15,22]]

// A^0 is the identity matrix
ce.expr(['Power', ['List', ['List', 1, 2], ['List', 3, 4]], 0]).evaluate();
// → [[1,0],[0,1]]

// A^{-1} is the inverse, A^{-n} = (A^n)^{-1}
ce.expr(['Power', ['List', ['List', 1, 2], ['List', 3, 4]], -1]).evaluate();
// → [[-2,1],[1.5,-0.5]]
```

`A^n` (an exact integer power) routes to `MatrixPower`. An approximate
exponent applies to each entry separately. For a matrix power a non-square base returns an
`expected-square-matrix` error. For an element-wise power of the entries, map
`Power` over the matrix.

The same reading applies to a symbol whose value is a square matrix of
numbers, also when the power was built before the value was assigned: the
`Power` evaluation reads an integer exponent over such a value as
`MatrixPower`.

```js example
const e = ce.parse('B^2');
ce.assign('B', ce.box(['List', ['List', 1, 2], ['List', 3, 4]]));
e.evaluate();
// → [[7,10],[15,22]]  (the matrix power, as for B^2 parsed after the assignment)
```

The exception is `B^{-1}` built before the assignment: with `B` undeclared,
it canonicalizes to `Divide(1, B)`, so it evaluates to the element-wise
reciprocal `[[1, 1/2], [1/3, 1/4]]`, not the inverse. Declare `B` as a
`matrix` first, or parse `B^{-1}` after the assignment, to get `Inverse(B)`.

The same exception applies to an undeclared function call of unknown
type. The engine writes `g(x)^{-1}` as `1/g(x)`. If the function might
return a matrix, declare its result before boxing the expression. Even
`ce.declare('g', '(any) -> any')` keeps the power until the result is known.

A **non-integer** exponent is element-wise: `[[1, 2], [3, 4]]^{1/2}` is
`[[1, √2], [√3, 2]]`, the square root of each entry, not the matrix square
root. This is the reading Mathematica gives `M^(1/2)` too. There is no
operator for the matrix square root or for a matrix function of a non-integer
exponent.

A **symbolic** exponent that is not known to be an integer or a non-integer
keeps the power as it is, and the power evaluates when the exponent gets a
value. An exponent declared `integer` gives `MatrixPower`:

```js example
const e = ce.parse('\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}^n');
e.evaluate();
// → [[1,2],[3,4]]^n

ce.declare('k', 'integer');
ce.parse('\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}^k').evaluate();
// → MatrixPower([[1,2],[3,4]], k)

ce.declare('n', 'integer');
ce.assign('n', 2);
e.evaluate();
// → [[7,10],[15,22]]
```

A symbol declared `any` can hold a number or a list, and a list of rows with
such a cell is a matrix only when the cell is a number. Its product with a
matrix or a vector, and its integer power, stay as they are until the symbol
has a value:

```js example
ce.declare('w', 'any');
const e = ce.expr(['Power', ['List', ['List', 'w', 1], ['List', 2, 3]], 2]);
e.evaluate();
// → [[w,1],[2,3]]^2

ce.assign('w', 7);
e.evaluate();
// → [[51,10],[20,11]]
```

An element-wise operation on such a symbol and a list, a range or a variable
that holds a list also stays as it is, because the elements are paired when the
symbol is a list:

```js example
ce.declare('a', 'any');
const s = ce.expr(['Add', 'a', ['List', 5, 6]]).evaluate();
// → a + [5,6]

ce.assign('a', ['List', 7, 1]);
s.evaluate();
// → [12,7]

ce.assign('a', 2);
s.evaluate();
// → [7,8]
```

A product with a part of a list that has no value yet, such as `Take(v, 2)` or
`Range(1, n)`, also stays as it is:

```js example
ce.declare('v', 'list<number>');
const p = ce.expr(['Multiply',
  ['List', ['List', 5, 1], ['List', 2, 3]], ['Take', 'v', 2]]);
p.evaluate();
// → [[5,1],[2,3]] * Take(v, 2)

ce.assign('v', ce.expr(['List', 3, 4, 9]));
p.evaluate();
// → [19,18]
```

`simplify()` follows the same reading. For `A` declared a `matrix`,
`ce.parse('A A').simplify()` is `MatrixPower(A, 2)`, and
`\sqrt{A}\sqrt{A}` is `MatrixPower(\sqrt{A}, 2)`. The same-base rules for
numbers do not apply to a matrix: `e^A e^B` is not combined into `e^{A+B}`
(`Exp` of a matrix is element-wise, see below), and `A^a / A^b` is left as it
is.

A parameter of a function with no declared type can receive a row, so
`simplify()` keeps the product of a list of such parameters. Declare the
parameters as numbers to get the computed product:

```js example
const m = ['List', ['List', 5, 1], ['List', 2, 3]];
const product = ['Multiply', ['List', 'x', 'y'], m];

const f = ce.expr(['Function', product, 'x', 'y']);
f.simplify();
// → (x, y) => [x,y] * [[5,1],[2,3]]

ce.expr(['Apply', f, ['List', 7, 1], ['List', 2, 3]]).evaluate();
// → [[37,10],[16,11]]

ce.expr(['Function', product, ['Typed', 'x', "'number'"], ['Typed', 'y', "'number'"]]).simplify();
// → (x, y) => [5x + 2y,x + 3y]
```

The product of such a parameter and a list also stays as it is, because the
parameter can receive a number or a list:

```js example
const scale = ce.expr(['Function', ['Multiply', 'x', ['List', 5, 6]], 'x']);
scale.simplify();
// → (x) => x * [5,6]

ce.expr(['Apply', scale, ['List', 7, 1]]).evaluate();
// → [35,6]

ce.expr(['Apply', scale, 7]).evaluate();
// → [35,42]
```

:::warning[Exp of a matrix is element-wise]
`Exp` applied to a matrix broadcasts **element-wise**: `["Exp", M]` computes
$e^{m_{ij}}$ entry by entry — it is **not** the matrix exponential $e^M$,
which is `MatrixExp` (see [Matrix Exponential](#matrix-exponential)). The
same holds for other scalar functions (`Sin`, `Ln`, …): applied to a matrix,
they all map over the entries.
:::

## Matrix Exponential

`MatrixExp` is the matrix exponential $e^A = \sum_k A^k/k!$ of a square
matrix. The solution of the linear system `x' = A x` with `x(0) = x0` is
`MatrixExp(t·A)·x0`.

```js example
ce.expr(['MatrixExp', ['List', ['List', 0, 1], ['List', -1, 0]]]).evaluate();
// → [[cos(1),sin(1)],[-sin(1),cos(1)]]

ce.expr(['MatrixExp', ['Multiply', 't', ['List', ['List', 0, 1], ['List', -1, 0]]]]).evaluate();
// → [[cos(t),sin(t)],[-sin(t),cos(t)]]

ce.expr(['MatrixExp', ['List', ['List', 1, 2, 0], ['List', 0, 1, 1], ['List', 1, 0, 1]]]).evaluate();
// → MatrixExp([[1,2,0],[0,1,1],[1,0,1]])

ce.expr(['MatrixExp', ['List', ['List', 1, 2, 0], ['List', 0, 1, 1], ['List', 1, 0, 1]]]).N();
// → [[3.6395373547052547,5.8939373607358645,2.8094316549509672],[1.4047158274754838,3.6395373547052547,2.9469686803679322],[2.9469686803679327,2.8094316549509677,3.639537354705255]]
```

`evaluate()` gives an exact value for a diagonal matrix, a triangular matrix
with equal diagonal entries, and, for a matrix of rational numbers (or an
expression times one, such as $tA$), for a 2×2 matrix, a triangular matrix
with distinct diagonal entries, and a nilpotent matrix plus a multiple of the
identity. Any other matrix of exact numbers stays unevaluated, and `.N()`
computes its value in machine precision by scaling and squaring with a Padé
approximant. A matrix that is not square gives an `expected-square-matrix`
error. The JavaScript compiler uses the machine-precision algorithm for square
matrices of fixed or run-time size. The [Epsil reference](/reference/linear-algebra/#matrixexp) has more
examples.

## Hadamard (Element-wise) Product

The `\odot` operator (`HadamardProduct`) multiplies two same-shape tensors entry
by entry — distinct from the matrix product computed by `*`:

```js example
ce.parse('[1,2,3] \\odot [4,5,6]').evaluate();
// → [4,10,18]

ce.parse('\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix} \\odot \\begin{pmatrix}5&6\\\\7&8\\end{pmatrix}').evaluate();
// → [[5,12],[21,32]]
```

Operands of incompatible shape return an `incompatible-dimensions` error.

## Matrix Subtraction

Matrices subtract element-wise, including products of matrices — for example the
commutator `AB − BA`:

```js example
ce.parse('\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}\\begin{pmatrix}5&6\\\\7&8\\end{pmatrix} - \\begin{pmatrix}5&6\\\\7&8\\end{pmatrix}\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}').evaluate();
// → [[-4,-12],[12,4]]
```

## Matrix Addition and Scalar Broadcasting

The `Add` function supports element-wise addition of matrices and vectors,
as well as scalar broadcasting.

### Matrix + Matrix

Add two matrices of the same shape element-wise:

```js example
// 2×2 matrix + 2×2 matrix
ce.expr(['Add',
  ['List', ['List', 1, 2], ['List', 3, 4]],
  ['List', ['List', 5, 6], ['List', 7, 8]]
]).evaluate();
// → [[6, 8], [10, 12]]

// Symbolic matrix addition
ce.expr(['Add',
  ['List', ['List', 'a', 'b'], ['List', 'c', 'd']],
  ['List', ['List', 1, 2], ['List', 3, 4]]
]).evaluate();
// → [[a + 1, b + 2], [c + 3, d + 4]]
```

### Scalar + Matrix

Add a scalar to every element of a matrix:

```js example
// Scalar + 2×2 matrix
ce.expr(['Add', 10, ['List', ['List', 1, 2], ['List', 3, 4]]]).evaluate();
// → [[11, 12], [13, 14]]

// Multiple operands: scalar + matrix + matrix
ce.expr(['Add',
  ['List', ['List', 1, 2], ['List', 3, 4]],
  10,
  ['List', ['List', 5, 6], ['List', 7, 8]]
]).evaluate();
// → [[16, 18], [20, 22]]
```

### Vector Addition

Vectors also support element-wise addition and scalar broadcasting:

```js example
// Vector + vector
ce.expr(['Add', ['List', 1, 2, 3], ['List', 4, 5, 6]]).evaluate();
// → [5, 7, 9]

// Scalar + vector
ce.expr(['Add', ['List', 7, 11], 3]).evaluate();
// → [10, 14]
```

### Dimension Validation

`Add` validates that all matrices have compatible dimensions:

```js example
// 2×3 matrix + 2×2 matrix: incompatible shapes
ce.expr(['Add',
  ['List', ['List', 1, 2, 3], ['List', 4, 5, 6]],
  ['List', ['List', 1, 2], ['List', 3, 4]]
]).evaluate();
// → Error("incompatible-dimensions", "2x2 vs 2x3")
```

When the types of the operands state their shapes (list literals, or symbols
declared as `list<real^2>` or `matrix<real^(2x3)>`), the sum is this error as
soon as it is built, before it is evaluated, and its type is `error`.

## Accessing Elements

Use `At` to access elements by index (1-based):

```js example
const M = ['List',
  ['List', 1, 2, 3],
  ['List', 4, 5, 6]
];

// Access element at row 2, column 3
ce.expr(['At', M, 2, 3]).evaluate();
// → 6

// Negative indices count from the end
ce.expr(['At', M, -1, -1]).evaluate();
// → 6 (last row, last column)
```

As a collection, a matrix is a collection of its **rows**: `At` with a
single index returns a row, and collection operations such as `Count`,
`First`, `Take` and `Drop` operate row by row.

```js example
ce.expr(['At', M, 2]).evaluate();
// → [4, 5, 6] (second row)

ce.expr(['Count', M]).evaluate();
// → 2 (number of rows)
```

To operate on the scalar entries instead, flatten the matrix first:
`['Count', ['Flatten', M]]` is 6.

An index that is a list or a range selects several rows, and the indices
after it read each selected row. So a range of rows followed by a column
number is a column:

```js example
ce.expr(['At', M, ['Range', 1, 2], 3]).evaluate();
// → [3, 6] (column 3)

ce.expr(['At', M, ['List', 2, 1], ['List', 1, 3]]).evaluate();
// → [[4, 6], [1, 3]] (rows 2 and 1, columns 1 and 3)
```

## Practical Examples

### Creating Special Matrices

```js example
// Identity matrix (3×3)
ce.expr(['IdentityMatrix', 3]).evaluate();
// → [[1, 0, 0], [0, 1, 0], [0, 0, 1]]

// Zero matrix (3×3) - square
ce.expr(['ZeroMatrix', 3]).evaluate();
// → [[0, 0, 0], [0, 0, 0], [0, 0, 0]]

// Zero matrix (2×4) - rectangular
ce.expr(['ZeroMatrix', 2, 4]).evaluate();
// → [[0, 0, 0, 0], [0, 0, 0, 0]]

// Ones matrix (2×3)
ce.expr(['OnesMatrix', 2, 3]).evaluate();
// → [[1, 1, 1], [1, 1, 1]]

// Matrix filled with a specific value using Reshape
ce.expr(['Reshape', 7, ['Tuple', 2, 4]]).evaluate();
// → [[7, 7, 7, 7], [7, 7, 7, 7]]

// Diagonal matrix from vector
ce.expr(['Diagonal', ['List', 1, 2, 3]]).evaluate();
// → [[1, 0, 0], [0, 2, 0], [0, 0, 3]]
```

### Matrix Properties

```js example
const M = ['List',
  ['List', 'a', 'b'],
  ['List', 'c', 'd']
];

// Check if square: compare shape dimensions
const shape = ce.expr(['Shape', M]).evaluate();
// → (2, 2) - equal dimensions means square
```

### Solving Linear Systems

The most direct way to solve systems of linear equations is using the `solve()`
method on a system parsed from LaTeX `\begin{cases}` notation:

```js example
// Solve the system: x + y = 70, 2x - 4y = 80
const system = ce.parse('\\begin{cases}x+y=70\\\\2x-4y=80\\end{cases}');
const result = system.solve(['x', 'y']);

console.log(result.x.json);  // 60
console.log(result.y.json);  // 10
```

The `solve()` method returns an object mapping variable names to their solutions,
or an empty array if the system is inconsistent. An under-determined system
returns a parametric solution (see below).

```js example
// 3x3 system: x + y + z = 6, 2x + y - z = 1, x - y + 2z = 5
const system3 = ce.parse('\\begin{cases}x+y+z=6\\\\2x+y-z=1\\\\x-y+2z=5\\end{cases}');
const result3 = system3.solve(['x', 'y', 'z']);
// → { x: 1, y: 2, z: 3 }

// Inconsistent system returns an empty array
const bad = ce.parse('\\begin{cases}x+y=1\\\\x+y=2\\end{cases}');
bad.solve(['x', 'y']);  // → []
```

An inconsistent system with a non-rational coefficient or a parameter, such as
`x + y = a, x + y = a + 1`, returns `null`.

#### Exact Rational Arithmetic

The linear system solver uses exact rational arithmetic throughout the Gaussian
elimination process. When a system has fractional coefficients, the solution
preserves exact rational results rather than introducing floating-point errors:

```js example
// System with fractional coefficients
const frac = ce.parse('\\begin{cases}x+y=1\\\\x-y=\\frac{1}{2}\\end{cases}');
const result = frac.solve(['x', 'y']);

console.log(result.x.json);  // ["Rational", 3, 4]  (exact 3/4)
console.log(result.y.json);  // ["Rational", 1, 4]  (exact 1/4)

// More complex fractional system
const frac2 = ce.parse('\\begin{cases}\\frac{x}{3}+\\frac{y}{2}=1\\\\\\frac{x}{4}+\\frac{y}{5}=1\\end{cases}');
const result2 = frac2.solve(['x', 'y']);
// → { x: 36/7, y: -10/7 }
```

This is particularly useful for educational applications where exact fractions
are preferred over decimal approximations.

#### Matrix Method

Alternatively, you can solve Ax = b by multiplying both sides by A⁻¹:

```js example
// Solve: x + 2y = 5, 3x + 4y = 11
// Matrix form: [[1, 2], [3, 4]] * [x, y]ᵀ = [5, 11]ᵀ

const A = ['List', ['List', 1, 2], ['List', 3, 4]];
const b = ['List', 5, 11];

// x = A⁻¹ * b
const A_inv = ce.expr(['Inverse', A]).evaluate();
// → [[-2, 1], [1.5, -0.5]]

const solution = ce.expr(['MatrixMultiply', A_inv, b]).evaluate();
// → [1, 2]
// Solution: x = 1, y = 2
```

#### Non-linear Polynomial Systems

The `solve()` method also handles non-linear polynomial systems. For 2
equations in 2 variables, two patterns are tried first:

**Product + Sum Pattern**: Systems where one equation is a product `xy = p` and
another is a sum `x + y = s`:

```js example
// xy = 6, x + y = 5
// x and y are roots of t² - 5t + 6 = 0
const e = ce.parse('\\begin{cases}xy=6\\\\x+y=5\\end{cases}');
const result = e.solve(['x', 'y']);
// → [{ x: 2, y: 3 }, { x: 3, y: 2 }]
```

**Substitution Method**: When one equation is linear in one variable:

```js example
// From x + y = 5: y = 5 - x
// Substitute into x² + y = 7: x² + (5-x) = 7 → x² - x - 2 = 0
const e = ce.parse('\\begin{cases}x+y=5\\\\x^2+y=7\\end{cases}');
const result = e.solve(['x', 'y']);
// → [{ x: 2, y: 3 }, { x: -1, y: 6 }]
```

**Gröbner Basis**: Other systems whose equations are polynomials with rational
coefficients in the unknowns, in any number of unknowns, are solved with a
Gröbner basis when they have finitely many solutions and the values of each
unknown are roots that the univariate solver gives exactly:

```js example
// The elementary symmetric functions of 1, 2 and 3
const e = ce.parse('\\begin{cases}x+y+z=6\\\\xy+yz+zx=11\\\\xyz=6\\end{cases}');
const result = e.solve(['x', 'y', 'z']);
// → [{ x: 1, y: 2, z: 3 }, { x: 1, y: 3, z: 2 }, { x: 2, y: 1, z: 3 },
//    { x: 2, y: 3, z: 1 }, { x: 3, y: 1, z: 2 }, { x: 3, y: 2, z: 1 }]

// Two ellipses
const conics = ce.parse('\\begin{cases}x^2+y^2=1\\\\4x^2+y^2=2\\end{cases}');
conics.solve(['x', 'y']);
// → x = ±√3/3, y = ±√6/3 (four solutions)
```

A system with no solution returns an empty array:

```js example
ce.parse('\\begin{cases}x^2+y^2=1\\\\x^2+y^2=4\\end{cases}').solve(['x', 'y']);
// → []
```

Each solution is checked in the original equations. The result is `null` when
the system has infinitely many solutions, when an equation has a parameter or
a floating-point coefficient, when the univariate solver gives the values of an
unknown only as floating-point numbers, or when the computation is too large.

Non-linear systems return an array of solution objects (since there may be
multiple solutions), unlike linear systems which return a single object.
Only real solutions are returned; complex solutions are filtered out. A system
whose solutions are all complex, such as `x² + y² = -1, x = y`, returns an
empty array. When the unknowns are declared `complex`, the complex solutions
are returned: `x² + y² = -2, x = y` gives `x = y = -i` and `x = y = i`.

#### Linear Inequality Systems

The `solve()` method also handles systems of linear inequalities in 2 variables.
Instead of finding a single point, it returns the vertices of the feasible region
(a convex polygon):

```js example
// Triangle region: x >= 0, y >= 0, x + y <= 10
const e = ce.parse('\\begin{cases}x\\geq 0\\\\y\\geq 0\\\\x+y\\leq 10\\end{cases}');
const result = e.solve(['x', 'y']);
// → [{ x: 0, y: 0 }, { x: 10, y: 0 }, { x: 0, y: 10 }]

// Square region: 0 <= x <= 5, 0 <= y <= 5
const square = ce.parse('\\begin{cases}x\\geq 0\\\\x\\leq 5\\\\y\\geq 0\\\\y\\leq 5\\end{cases}');
const vertices = square.solve(['x', 'y']);
// → [{ x: 0, y: 0 }, { x: 5, y: 0 }, { x: 5, y: 5 }, { x: 0, y: 5 }]

// Pentagon with multiple constraints
const pentagon = ce.parse('\\begin{cases}x\\geq 0\\\\y\\geq 0\\\\x\\leq 4\\\\y\\leq 4\\\\x+y\\leq 6\\end{cases}');
const pentagonVertices = pentagon.solve(['x', 'y']);
// → [{ x: 0, y: 0 }, { x: 4, y: 0 }, { x: 4, y: 2 }, { x: 2, y: 4 }, { x: 0, y: 4 }]
```

The solver supports all inequality operators: `<`, `<=`, `>`, `>=`. Vertices are
returned in counterclockwise convex hull order. Returns `null` if the system has
no feasible region (infeasible) or contains non-linear constraints.

**Note:** Currently only 2-variable systems are supported. The solver finds the
vertices of the feasible region by computing all pairwise intersections of
constraint boundaries and filtering to those that satisfy all constraints.

#### Under-determined Systems (Parametric Solutions)

When a linear system has fewer equations than variables (under-determined), it has
infinitely many solutions. Instead of returning `null`, the `solve()` method
returns parametric solutions where free variables appear as themselves:

```js example
// Single equation with two variables
const e = ce.parse('\\begin{cases}x+y=5\\end{cases}');
const result = e.solve(['x', 'y']);
console.log(result.x.latex);  // "5 - y"
console.log(result.y.latex);  // "y"
// Here y is a free variable, and x is expressed in terms of y

// Two equations with three variables
const e2 = ce.parse('\\begin{cases}x+y+z=6\\\\x-y=2\\end{cases}');
const result2 = e2.solve(['x', 'y', 'z']);
console.log(result2.x.latex);  // "4 - z/2"
console.log(result2.y.latex);  // "2 - z/2"
console.log(result2.z.latex);  // "z"
// Here z is free, and x, y are expressed in terms of z

// Three equations with four variables
const e3 = ce.parse('\\begin{cases}a+b+c+d=10\\\\a-b=2\\\\c+d=4\\end{cases}');
const result3 = e3.solve(['a', 'b', 'c', 'd']);
// → { a: 4, b: 2, c: 4 - d, d: d }
```

The solver uses Gaussian elimination to identify which variables are "pivot"
variables (determined by the equations) and which are "free" variables (can take
any value). Inconsistent systems return an empty array.

## Performance Considerations

Tensors are stored internally in an optimized format:

- **Memory efficient**: Uses flat arrays with stride calculations
- **O(1) reshaping**: `Reshape` and `Transpose` often just change metadata
- **Lazy evaluation**: Operations are computed on demand

For large matrices, avoid creating intermediate results when possible:

```js example
// Instead of multiple reshape operations, compute the final shape first
const data = ['Range', 1, 24];
ce.expr(['Reshape', data, ['Tuple', 2, 3, 4]]).evaluate();
```

## Error Handling

Operations that require specific matrix properties return errors when those
properties aren't met:

```js example
// Determinant requires a square matrix
ce.expr(['Determinant', ['List', 1, 2, 3]]).evaluate();
// → Error("expected-square-matrix", "[1, 2, 3]")

// Inverse requires a square matrix
ce.expr(['Inverse', ['List',
  ['List', 1, 2, 3],
  ['List', 4, 5, 6]
]]).evaluate();
// → Error("expected-square-matrix", "[[1, 2, 3], [4, 5, 6]]")
```

## Serializing to LaTeX

After performing computations, you can convert results back to LaTeX for display:

```js example
const ce = new ComputeEngine();

// Create and evaluate a matrix operation
const M = ce.parse('\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}');
const inv = ce.expr(['Inverse', M]).evaluate();

// Convert back to LaTeX
console.log(inv.latex);
// → "\begin{pmatrix}-2 & 1\\ \frac{3}{2} & -\frac{1}{2}\end{pmatrix}"

// Transpose example
const T = ce.expr(['Transpose', M]).evaluate();
console.log(T.latex);
// → "\begin{pmatrix}1 & 3\\ 2 & 4\end{pmatrix}"

// Determinant (returns a scalar)
const det = ce.parse('\\begin{vmatrix} a & b \\\\ c & d \\end{vmatrix}').evaluate();
console.log(det.latex);
// → "ad - bc"
```

### Controlling Matrix Delimiters

By default, matrices serialize with parentheses (`pmatrix`). The delimiter style
is preserved from the original parse when possible.

## See Also

- [Linear Algebra Reference](/compute-engine/reference/linear-algebra/) - Complete
  list of linear algebra functions
- [Collections Reference](/compute-engine/reference/collections/) - Working with
  lists and other collections
