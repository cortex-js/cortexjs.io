import React, { useState } from "react";
import { playgroundLink } from "../EpsilPlayground/links";
import { modes, stages } from "./stages.mjs";
import styles from "./styles.module.css";

export default function PipelineDiagram() {
  const [mode, setMode] = useState("Filter");
  const [count, setCount] = useState(4);
  const [step, setStep] = useState(1);
  const [singlePass, setSinglePass] = useState(false);
  const rows = stages(mode, count, singlePass);
  const program = rows.map((row) => row.code).join(" ");
  return (
    <figure className={styles.figure} aria-label="Pipeline explorer">
      <div className={styles.modes} role="group" aria-label="Comparison">
        {modes.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={mode === name}
            onClick={() => {
              setMode(name);
              setStep(1);
            }}
          >
            {name}
          </button>
        ))}
      </div>
      {mode === "Substitute" && (
        <div className={styles.passes} role="group" aria-label="Apply the rules">
          {["One pass", "Two passes"].map((label, i) => (
            <button
              type="button"
              key={label}
              aria-pressed={singlePass === (i === 0)}
              onClick={() => {
                setSinglePass(i === 0);
                setStep(i + 1);
              }}
            >
              {label}
            </button>
          ))}
        </div>
      )}
      {mode === "Lazy" && (
        <label className={styles.slider}>
          Primes to take
          <input
            type="range"
            min="1"
            max="4"
            value={count}
            onChange={(e) => {
              setCount(Number(e.target.value));
              setStep(2);
            }}
          />
          <output>{count}</output>
        </label>
      )}
      <div className={styles.flow} role="group" aria-label="Inspect a stage">
        {rows.map(({ title, code, cells, labels }, i) => (
          <button
            key={title}
            className={labels ? styles.row + " " + styles.branch : styles.row}
            type="button"
            aria-pressed={i === step}
            onClick={() => setStep(i)}
          >
            <span className={styles.stage}>
              <strong>{title}</strong>
              <code>{code}</code>
            </span>
            <span className={styles.cells}>
              {labels && (
                <svg
                  className={styles.fork}
                  aria-hidden="true"
                  viewBox="0 0 300 36"
                  preserveAspectRatio="none"
                >
                  <path d="M150 0V32 M50 32V16H250V32 M46 26L50 32L54 26 M146 26L150 32L154 26 M246 26L250 32L254 26" />
                </svg>
              )}
              {cells.map((value, j) => (
                <span
                  className={value === null ? styles.gap : styles.cell}
                  key={j}
                  aria-label={value === null ? "removed" : undefined}
                >
                  {labels && <span className={styles.functionName}>{labels[j]}</span>}
                  {value === null
                    ? "–"
                    : value === true
                      ? "T"
                      : value === false
                        ? "F"
                        : value}
                </span>
              ))}
              {mode === "Lazy" && i < 2 && <span className={styles.more}>…</span>}
            </span>
          </button>
        ))}
      </div>
      <figcaption className={styles.caption} aria-live="polite">
        <strong>{rows[step].title}</strong> · {rows[step].description}
      </figcaption>
      <div className={styles.footer}>
        <button type="button" disabled={step === 0} onClick={() => setStep(step - 1)}>
          ← Back
        </button>
        <button type="button" onClick={() => setStep((step + 1) % rows.length)}>
          {step === rows.length - 1 ? "Start over" : "Next →"}
        </button>
        <a href={playgroundLink(program)} target="_blank" rel="noopener noreferrer">
          Open in playground ↗
        </a>
      </div>
    </figure>
  );
}
