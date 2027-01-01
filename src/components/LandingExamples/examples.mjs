// Keep intermediate values available before hydration or an engine download.
// verify:snippets evaluates each displayed prefix and each slider setting.
const inputs = Array.from({ length: 10 }, (_, i) => i + 1);
const evens = inputs.filter((value) => value % 2 === 0);
const squares = evens.map((value) => value ** 2);

export const pipelineStages = [
  { label: "Input", code: "1..10", caption: "The input range", values: inputs },
  { label: "Filter", code: "|> isEven", caption: "Keep the even numbers", values: evens },
  { label: "Square", code: "|> _^2", caption: "Square each number", values: squares },
  { label: "Sum", code: "|> sum", caption: "Add the five squares", values: [squares.reduce((a, b) => a + b)] },
];

export const initialLengthUncertainty = 0.1;
export const maxLengthUncertainty = 0.3;
export const uncertaintyStep = 0.01;

export function areaMeasurement(lengthUncertainty) {
  const code = `let L = measurement(10 m, ${lengthUncertainty})
let W = measurement(250 cm, 2)
L * W |> m^2 |> N`;

  // W is 2.5 ± 0.02 m. For independent errors in a product, combine
  // W × σL and L × σW in quadrature.
  const areaUncertainty = Math.hypot(2.5 * lengthUncertainty, 10 * 0.02);
  return { code, areaUncertainty, formatted: areaUncertainty.toFixed(2) };
}
