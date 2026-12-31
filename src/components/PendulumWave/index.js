import { useEffect, useState } from "react";
import styles from "./styles.module.css";

// Top view, with the same small linear displacement at release for every bob.
const trips = Array.from({ length: 15 }, (_, i) => 52 + i);
const duration = 60;

export default function PendulumWave() {
  const [seconds, setSeconds] = useState(0);
  const [start, setStart] = useState(null);
  const playing = start !== null;

  useEffect(() => {
    if (start === null) return;
    let frame;
    function tick(now) {
      const time = Math.max(0, (now - start) / 1000);
      setSeconds(Math.min(time, duration));
      if (time >= duration) setStart(null);
      else frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [start]);

  function seek(time) {
    setStart(null);
    setSeconds(time);
  }

  return (
    <figure className={styles.wave}>
      <svg
        viewBox="0 0 600 176"
        role="img"
        aria-label="Top view of fifteen pendulums ordered by round trips per minute, from 52 to 66"
      >
        {trips.map((n, i) => {
          const phase = (2 * Math.PI * n * seconds) / duration;
          return (
            <g key={n} transform={`translate(${20 + i * 40}, 72)`}>
              <line y1="-56" y2="56" stroke="currentColor" opacity="0.2" />
              <circle cy={-56 * Math.cos(phase)} r="10" />
              <text y="93" textAnchor="middle" fill="currentColor" fontSize="19">
                {n}
              </text>
            </g>
          );
        })}
      </svg>
      <div className={styles.controls}>
        <button
          type="button"
          onClick={() => {
            const offset = seconds === duration ? 0 : seconds;
            setStart(playing ? null : performance.now() - offset * 1000);
          }}
        >
          {playing ? "Pause" : seconds === duration ? "Replay" : "Play"}
        </button>
        <input
          type="range"
          min="0"
          max={duration}
          step="0.1"
          value={seconds}
          aria-label="Elapsed time in seconds"
          onChange={(event) => seek(event.target.valueAsNumber)}
        />
        <span>{seconds.toFixed(1)} s</span>
        <button type="button" onClick={() => seek(30)}>
          30 s
        </button>
        <button type="button" onClick={() => seek(duration)}>
          60 s
        </button>
      </div>
      <figcaption>Round trips per minute for each pendulum</figcaption>
    </figure>
  );
}
