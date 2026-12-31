import { useState } from "react";
import styles from "./styles.module.css";

// Match the article's 200-step bound. The chart stays usable while the
// reader is offline or the engine is still downloading.
function hailstone(start) {
  const path = [start];
  let n = start;
  while (n !== 1 && path.length <= 200) {
    n = n % 2 === 0 ? n / 2 : 3 * n + 1;
    path.push(n);
  }
  return path;
}

export default function CollatzPath() {
  const [start, setStart] = useState(27);
  const path = hailstone(start);
  const steps = path.length - 1;
  const peak = Math.max(...path);
  const peakStep = path.indexOf(peak);
  const x = (step) => 68 + (500 * step) / steps;
  const y = (value) => 236 - (210 * value) / peak;
  const stepLabel = steps === 1 ? "step" : "steps";

  return (
    <figure className={styles.figure}>
      <label className={styles.control}>
        Start at {start}
        <input
          type="range"
          min="2"
          max="100"
          value={start}
          onChange={(e) => setStart(e.target.valueAsNumber)}
        />
      </label>
      <div className={styles.presets}>
        {[26, 27, 28, 54].map((n) => (
          <button
            type="button"
            key={n}
            aria-pressed={start === n}
            onClick={() => setStart(n)}
          >
            {n}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 600 280" aria-hidden="true">
        <path d="M68 26V236H568" fill="none" stroke="currentColor" opacity=".5" />
        <path d="M68 26H568" stroke="currentColor" opacity=".3" strokeDasharray="5 5" />
        <g fill="currentColor" fontSize="21">
          <text x="58" y="33" textAnchor="end">{peak}</text>
          <text x="68" y="266" textAnchor="middle">0</text>
          <text x="318" y="266" textAnchor="middle">Step</text>
          <text x="568" y="266" textAnchor="middle">{steps}</text>
        </g>
        <polyline
          points={path.map((n, i) => `${x(i)},${y(n)}`).join(" ")}
          fill="none"
          stroke="var(--ifm-color-primary)"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <circle cx={x(peakStep)} cy={y(peak)} r="6" fill="currentColor" />
      </svg>
      <figcaption aria-live="polite">
        From {start} to {path.at(-1)} in {steps} {stepLabel}. Peak of{" "}
        {peak.toLocaleString("en-US")} at step {peakStep}.
      </figcaption>
    </figure>
  );
}
