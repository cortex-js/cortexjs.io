import { useState } from "react";
import styles from "./styles.module.css";

// One full turn lays down exactly one circumference along the tangent.
const RADIUS = 49;
const LENGTH = 2 * Math.PI * RADIUS;

export default function CircleIntro({ source, result, editorId }) {
  const [take, setTake] = useState(0);
  const [area, derivative] = source.split("\n");

  return (
    <figure className={styles.film} aria-label="From area to circumference">
      <div key={take} className={styles.scene} style={{ "--travel": `${LENGTH}px` }}>
        <svg
          className={styles.drawing}
          viewBox="0 0 460 196"
          role="img"
          aria-label="A circle of radius r rolls one turn, tracing a line of length 2πr."
        >
          <g transform="translate(59 96)">
            <g className={styles.camera}>
              <path className={styles.trail} d={`M0 ${RADIUS} h${LENGTH}`} pathLength="1" />
              <g className={styles.wheel}>
                <circle className={styles.paperDisc} r={RADIUS - 4} />
                <circle className={styles.rim} r={RADIUS - 2} strokeWidth="4" />
                <circle className={styles.inkCircle} r={RADIUS - 4} pathLength="1" />
                <g className={styles.spoke}>
                  <path d={`M0 0 h${RADIUS}`} stroke="currentColor" />
                  <text x="20" y="-6" className={styles.radius}>r</text>
                  <circle r="2.8" fill="currentColor" />
                </g>
                <g transform="rotate(90)">
                  <circle className={styles.edge} r={RADIUS} pathLength="1" />
                </g>
              </g>
              <g className={styles.measure}>
                <path
                  d={`M0 ${RADIUS - 6} v12 M${LENGTH} ${RADIUS - 6} v12`}
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <text x={LENGTH / 2} y="26" textAnchor="middle">2πr</text>
              </g>
            </g>
          </g>
        </svg>
        <div className={styles.program}>
          <code>{area}</code>
          <code className={styles.answer}>{derivative} <span>→ {result}</span></code>
        </div>
      </div>
      <figcaption className={styles.controls}>
        <a href={`#${editorId}`}>Try this example <span aria-hidden="true">↗</span></a>
        <button
          type="button"
          aria-label="Replay circle animation"
          title="Replay circle animation"
          onClick={() => setTake((previous) => previous + 1)}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 10a8 8 0 1 1 .5 6 M4 4v6h6" />
          </svg>
        </button>
      </figcaption>
    </figure>
  );
}
