import { useEffect, useRef } from "react";
import styles from "./styles.module.css";

const range = (x, y) => ({ x: { range: x }, y: { range: y } });

export const demos = {
  tangent: {
    label: "Point x", min: -2, max: 2, step: 0.05, initial: 0.5, name: "a",
    series: [
      { type: "line", fn: "x^3-3x" },
      { type: "line", fn: "(3a^2-3)(x-a)+a^3-3a" },
      { type: "scatter", fn: "(a,a^3-3a)" },
    ],
    domain: range([-2.5, 2.5], [-4, 4]),
    draw(ctx, a) {
      const f = (x) => x ** 3 - 3 * x;
      ctx.strokeStyle = "#73defb";
      ctx.lineWidth = 6;
      ctx.beginPath();
      for (let i = 0; i <= 400; i++) ctx.lineTo(i, 200 - 50 * f((i - 200) / 80));
      ctx.stroke();
      const tangent = (x) => f(a) + (3 * a * a - 3) * (x - a);
      ctx.strokeStyle = ctx.fillStyle = "#ffd475";
      ctx.beginPath();
      ctx.moveTo(0, 200 - 50 * tangent(-2.5));
      ctx.lineTo(400, 200 - 50 * tangent(2.5));
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(200 + 80 * a, 200 - 50 * f(a), 13, 0, Math.PI * 2);
      ctx.fill();
    },
  },
  "sunflower-spirals": {
    label: "Seed angle", min: 135, max: 140, step: 0.001, initial: 137.508, unit: "°",
    name: "a",
    series: [{
      type: "scatter",
      fn: "\\left[\\left(\\sqrt{n}\\cos(n a^\\circ),\\sqrt{n}\\sin(n a^\\circ)\\right)\\operatorname{for} n=\\left[1...500\\right]\\right]",
      color: "#d08a12",
    }],
    domain: { ...range([-26, 26], [-26, 26]), aspect: "equal" },
    draw(ctx, angle) {
      for (let i = 1; i <= 500; i++) {
        const r = 8.5 * Math.sqrt(i);
        const t = angle * i * Math.PI / 180;
        ctx.fillStyle = "hsl(" + (27 + r / 9) + " 95% 64%)";
        ctx.beginPath();
        ctx.arc(200 + r * Math.cos(t), 200 - r * Math.sin(t), 6, 0, 2 * Math.PI);
        ctx.fill();
      }
    },
  },
  "fourier-harmonics-square": {
    label: "Terms", min: 1, max: 20, step: 1, initial: 4, name: "n",
    series: [{ type: "line", fn: "\\frac{4}{\\pi}\\sum_{k=1}^{\\lfloor n\\rfloor}\\frac{\\sin((2k-1)x)}{2k-1}" }],
    domain: range([-6.4, 6.4], [-2, 2]),
    draw(ctx, terms) {
      drawWave(ctx, (x) => {
        let sum = 0;
        for (let i = 1; i < 2 * terms; i += 2) sum += Math.sin(i * x) / i;
        return sum * 4 / Math.PI;
      });
    },
  },
  "damped-oscillation-slider": {
    label: "Damping", min: 0.05, max: 0.6, step: 0.01, initial: 0.15, name: "c",
    series: [{ type: "line", fn: "\\exp(-c |x|)\\sin(1.5x)" }],
    domain: range([-6.4, 6.4], [-1.5, 1.5]),
    draw(ctx, damping) {
      drawWave(ctx, (x) => Math.exp(-damping * Math.abs(x)) * Math.sin(1.5 * x));
    },
  },
  "mandelbrot-set-zoom": {
    label: "Zoom", min: 1, max: 80, step: 1, initial: 1, unit: "×",
    series: [{ type: "heatmap", fn: "\\operatorname{Mandelbrot}(x + y\\imaginaryI, 128)", color: "turbo-reversed", zRange: [0, 1] }],
    draw(ctx, zoom) {
      const pixels = ctx.createImageData(400, 400);
      const { x, y } = fractalDomain(zoom);
      for (let i = 0; i < 160000; i++) {
        const a = x.range[0] + (i % 400) * 3.2 / (400 * zoom);
        const b = y.range[1] - Math.floor(i / 400) * 3.2 / (400 * zoom);
        let u = 0, v = 0, n = 0;
        while (u * u + v * v <= 4 && n < 128) {
          const next = u * u - v * v + a;
          v = 2 * u * v + b;
          u = next;
          n++;
        }
        if (n === 128) continue;
        const t = Math.log(n) * 2;
        pixels.data[4 * i] = 150 + 105 * Math.cos(t + 1);
        pixels.data[4 * i + 1] = 115 + 105 * Math.sin(t + 2);
        pixels.data[4 * i + 2] = 150 + 105 * Math.sin(t);
        pixels.data[4 * i + 3] = Math.min(255, n * 44);
      }
      ctx.putImageData(pixels, 0, 0);
    },
  },
};

function fractalDomain(zoom) {
  const r = 1.6 / zoom;
  const y = 0.1318 * (1 - 1 / zoom);
  return { ...range([-0.7436 - r, -0.7436 + r], [y - r, y + r]), aspect: "equal" };
}

function drawWave(ctx, f) {
  ctx.strokeStyle = "#7185a1";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 200);
  ctx.lineTo(400, 200);
  ctx.stroke();
  ctx.strokeStyle = "#73defb";
  ctx.lineWidth = 5;
  ctx.beginPath();
  for (let i = 0; i <= 400; i++) ctx.lineTo(i, 200 - 115 * f((i - 200) * 0.032));
  ctx.stroke();
}

export function plotDocument(demo, value) {
  const { name, min, max, step, series } = demo;
  return {
    series,
    domain: demo.domain ?? fractalDomain(value),
    variables: name ? [{
      name, value: String(value),
      domain: { type: "range", min: String(min), max: String(max), step: String(step) },
    }] : [],
  };
}

export function InteractivePreview({ demo, value, onChange }) {
  const canvas = useRef(null);
  function move(event) {
    const rect = canvas.current.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 5;
    onChange(Math.min(2, Math.max(-2, Math.round(x * 20) / 20)));
  }
  const drag = demo === demos.tangent ? {
    style: { touchAction: "pan-y", cursor: "ew-resize" },
    onPointerDown(event) {
      event.currentTarget.setPointerCapture(event.pointerId);
      move(event);
    },
    onPointerMove(event) {
      if (event.currentTarget.hasPointerCapture(event.pointerId)) move(event);
    },
  } : {};
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const ctx = canvas.current.getContext("2d");
      ctx.clearRect(0, 0, 400, 400);
      demo.draw(ctx, value);
    });
    return () => cancelAnimationFrame(frame);
  }, [demo, value]);
  return (
    <label className={styles.interactive}>
      <canvas ref={canvas} width="400" height="400" aria-hidden="true" {...drag} />
      <span>{demo.label} <b>{value}{demo.unit}</b></span>
      <input type="range" min={demo.min} max={demo.max} step={demo.step}
        value={value} aria-label={demo.label} aria-valuetext={String(value) + (demo.unit || "")}
        onChange={(event) => onChange(event.target.valueAsNumber)} />
    </label>
  );
}
