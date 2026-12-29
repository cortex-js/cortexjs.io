import { useState } from "react";
import styles from "./styles.module.css";

// polynomialFit(times, heights, degree) returns the coefficients in
// ascending order. Use the exact fits to display the original example
// without requiring a download of the engine.
const heights = [1, 8, 11, 8, 1];
const x = (t) => 64 + t * 122;
const y = (h) => 280 - 20 * h;

export default function CurveFit() {
  const [degree, setDegree] = useState(2);
  const fit = (t) => degree === 1 ? 29 / 5 : 33 / 35 + 68 / 7 * t - 17 / 7 * t * t;
  const points = Array.from({ length: 101 }, (_, i) => {
    const t = i / 25;
    return `${x(t)},${y(fit(t))}`;
  });
  return (
    <figure className={styles.figure}>
      <div className={styles.buttons} role="group" aria-label="Fit the original five readings">
        {["Straight line", "Quadratic"].map((label, i) => (
          <button
            type="button"
            key={label}
            aria-pressed={degree === i + 1}
            onClick={() => setDegree(i + 1)}
          >
            {label}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 600 345" aria-hidden="true" fill="currentColor" fontSize="20">
        <text x="64" y="24">Height (m)</text>
        {[0, 3, 6, 9, 12].map((h) => (
          <g key={h}>
            <line x1={x(0)} x2={x(4)} y1={y(h)} y2={y(h)} stroke="currentColor" opacity=".2" />
            <text x="50" y={y(h) + 7} textAnchor="end">{h}</text>
          </g>
        ))}
        <polyline points={points.join(" ")} stroke="var(--ifm-color-primary)" fill="none" strokeWidth="4" />
        {heights.map((height, t) => (
          <g key={t}>
            <line x1={x(t)} x2={x(t)} y1={y(height)} y2={y(fit(t))}
              stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
            <circle cx={x(t)} cy={y(height)} r="6" />
            <text x={x(t)} y="306" textAnchor="middle">{t}</text>
          </g>
        ))}
        <text x={x(2)} y="337" textAnchor="middle">Time (s)</text>
      </svg>
      <figcaption aria-live="polite">
        {degree === 1
          ? "The best straight line is flat at 5.8 m. It misses the rise and fall."
          : "The quadratic peaks at 10.66 m after 2 seconds, close to the measured 11 m."}
      </figcaption>
    </figure>
  );
}
