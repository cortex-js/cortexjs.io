import { useEffect, useState } from "react";
import { pipelineStages } from "./examples.mjs";
import ExampleActions from "./ExampleActions";
import styles from "./styles.module.css";

const [input, filter, square, sum] = pipelineStages;
const last = pipelineStages.length - 1;
const program = pipelineStages.map(({ code }) => code).join("\n");

export default function PipelineTrace() {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const current = pipelineStages[step];

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      setStep(step + 1);
      if (step + 1 === last) setPlaying(false);
    }, step === 0 ? 850 : 1600);
    return () => window.clearTimeout(timer);
  }, [playing, step]);

  function select(index) {
    setPlaying(false);
    setStep(index);
  }

  function togglePlayback() {
    if (step === last) setStep(0);
    setPlaying(!playing);
  }

  const playLabel = step === last ? "Replay trace" : "Trace the pipeline";
  const paused = step > 0 && step < last;

  return (
    <figure className={styles.lab} aria-label="Trace the even-number pipeline">
      <div className={styles.sourcePanel}>
        <div className={styles.lines} role="group" aria-label="Select a line of Epsil">
          {pipelineStages.map(({ code, label }, i) => (
            <button type="button" key={label} className={styles.line}
              aria-pressed={step === i} onClick={() => select(i)}>
              <span className={styles.expression}>{code}</span>
              <span className={styles.lineLabel}>{label}</span>
            </button>
          ))}
        </div>
        <ExampleActions code={program}>
          <button type="button" className={styles.transport} onClick={togglePlayback}>
            <span aria-hidden="true">{playing ? "Ⅱ" : "▶"}</span>
            {playing ? "Pause trace" : paused ? "Continue trace" : playLabel}
          </button>
        </ExampleActions>
      </div>
      <div className={styles.paper}>
        <div className={styles.plotTitle}>{current.caption}</div>
        <div className={styles.tiles} aria-hidden="true">
          {input.values.map((n, i) => {
            const evenIndex = filter.values.indexOf(n);
            const filtered = evenIndex < 0 && step > 0;
            const compact = step > 0 && evenIndex >= 0;
            const column = compact ? evenIndex : i % 5;
            const x = step === last ? 50 : column * 20 + 10;
            const y = compact ? 50 : i < 5 ? 25 : 75;
            return (
              <div key={n} className={styles.tile} data-hidden={filtered || step === last}
                style={{ left: `${x}%`, top: `${y}%` }}>
                <div className={styles.faces} data-squared={step >= 2 && evenIndex >= 0}>
                  <span className={styles.front}>{n}</span>
                  <span className={styles.back}>{square.values[evenIndex]}</span>
                </div>
              </div>
            );
          })}
          <div className={styles.total} data-visible={step === last}>
            <strong>{sum.values[0]}</strong>
            <span>{square.values.join(" + ")}</span>
          </div>
        </div>
        <div className={styles.plotFoot}>
          {step === last
            ? <a href="/pipelines/">Explore the pipeline tracer <span aria-hidden="true">→</span></a>
            : <span>{current.values.length} values</span>}
        </div>
      </div>
      <figcaption className={styles.srOnly} aria-live="polite" aria-atomic="true">
        {current.label}. {current.values.join(", ")}.
      </figcaption>
    </figure>
  );
}
