// Show a bounded illustration without loading the engine on page view.
// Each row retains the original input columns. Nulls are gaps, not Epsil values.
export const modes = ["Filter", "Map", "Broadcast", "Lazy", "Branch", "Substitute"];
const primes = [2, 3, 5, 7];

export function stages(mode, count = 4, singlePass = false) {
  if (mode === "Branch") {
    const readings = [18, 12, 15];
    return [
      {
        title: "Input",
        code: "[18, 12, 15]",
        cells: readings,
        description: "All three readings go to each function. The input is evaluated once.",
      },
      {
        title: "Branch",
        code: "|> (min, mean, max)",
        labels: ["min", "mean", "max"],
        cells: [
          Math.min(...readings),
          readings.reduce((a, b) => a + b) / readings.length,
          Math.max(...readings),
        ],
        description:
          "Each function sees the whole list. The three answers form a tuple in the order of the functions.",
      },
    ];
  }
  if (mode === "Substitute") {
    const input = {
      title: "Input",
      code: "[x, y]",
      cells: ["x", "y"],
      description:
        "Start with two names. The first rule replaces x with y. The second replaces y with 2.",
    };
    if (singlePass)
      return [
        input,
        {
          title: "One pass",
          code: "|> [x -> y, y -> 2]",
          cells: ["y", 2],
          description:
            "The rules visit the original names once. Only the original y becomes 2.",
        },
      ];
    return [
      input,
      {
        title: "First pass",
        code: "|> x -> y",
        cells: ["y", "y"],
        description: "Replace x with y. Both positions now contain y.",
      },
      {
        title: "Second pass",
        code: "|> y -> 2",
        cells: [2, 2],
        description:
          "The second stage sees both occurrences of y, including the one just created. Both become 2.",
      },
    ];
  }
  const lazy = mode === "Lazy";
  const end = lazy ? primes[count - 1] : 8;
  const input = Array.from({ length: end }, (_, i) => i + 1);
  const rows = [
    {
      title: "Input",
      code: lazy ? "1..oo" : "1..8",
      cells: input,
      description: lazy
        ? "The range has no last number. Only the prefix needed for the requested primes is shown."
        : "The range includes both ends. Follow each number down its column.",
    },
  ];
  if (mode === "Map") {
    rows.push({
      title: "Map",
      code: "|> map(isPrime)",
      cells: input.map((n) => primes.includes(n)),
      description:
        "Each number becomes a verdict. T means True and F means False. All eight positions survive.",
    });
    return rows;
  }

  const filtered = input.map((n) => (primes.includes(n) ? n : null));
  let values;
  if (mode === "Broadcast") {
    values = input.map((n) => n + 10);
    rows.push({
      title: "Broadcast",
      code: "|> _ + 10",
      cells: values,
      description:
        "The same 10 is added to every number. The result has the same length as the input.",
    });
  } else {
    rows.push({
      title: "Filter",
      code: "|> isPrime",
      cells: filtered,
      description:
        "Keep the primes in their original order. A dash marks a rejected input and takes up no space in the result.",
    });
    if (lazy) {
      values = filtered;
      rows.push({
        title: "Limit",
        code: "|> take(_, " + count + ")",
        cells: values,
        description:
          "The last requested prime is " + end + ". No number beyond " + end + " is needed.",
      });
    } else {
      values = filtered.map((n) => (n === null ? null : n ** 2));
      rows.push({
        title: "Square",
        code: "|> _^2",
        cells: values,
        description:
          "Each remaining number becomes its square. The underscore stands for one prime at a time.",
      });
    }
  }
  const terms = values.filter((n) => n !== null);
  const total = terms.reduce((sum, n) => sum + n, 0);
  rows.push({
    title: "Reduce",
    code: "|> sum",
    cells: [total],
    description:
      "The entire collection becomes one number. " + terms.join(" + ") + " = " + total + ".",
  });
  return rows;
}
