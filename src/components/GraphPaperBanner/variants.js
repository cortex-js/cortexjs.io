import { demos } from "./interactive";
import sunflowerPoster from "./media/sunflower.webp";
import sunflowerFilm from "./media/sunflower.mp4";
import mandelbrotSetPoster from "./media/mandelbrot-set.webp";
import mandelbrotSetFilm from "./media/mandelbrot-set.mp4";
import mandelbrotColoringsPoster from "./media/mandelbrot-colorings.webp";
import mandelbrotColoringsFilm from "./media/mandelbrot-colorings.mp4";
import fourierHarmonicsPoster from "./media/fourier-harmonics.webp";
import fourierHarmonicsFilm from "./media/fourier-harmonics.mp4";
import seashellPoster from "./media/seashell.webp";
import seashellFilm from "./media/seashell.mp4";
import dampedOscillationPoster from "./media/damped-oscillation.webp";
import dampedOscillationFilm from "./media/damped-oscillation.mp4";

// Each pair shares its destination, artwork and call to action.
// Keep IDs in sync with the Graph Paper Worker's BANNER_VARIANTS.
const sunflower = {
  slug: "sunflower",
  poster: sunflowerPoster,
  film: sunflowerFilm,
  action: "Explore the graph",
};

const mandelbrotSet = {
  slug: "mandelbrot-set",
  poster: mandelbrotSetPoster,
  film: mandelbrotSetFilm,
  action: "Explore the fractal",
};

const mandelbrotColorings = {
  slug: "mandelbrot-colorings",
  poster: mandelbrotColoringsPoster,
  film: mandelbrotColoringsFilm,
  action: "Compare colors",
};

const fourierHarmonics = {
  slug: "fourier-harmonics",
  poster: fourierHarmonicsPoster,
  film: fourierHarmonicsFilm,
  action: "Build a wave",
};

const seashell = {
  slug: "seashell",
  poster: seashellPoster,
  film: seashellFilm,
  action: "Rotate the shell",
};

const dampedOscillation = {
  slug: "damped-oscillation",
  poster: dampedOscillationPoster,
  film: dampedOscillationFilm,
  action: "Try the graph",
};

export const variants = [
  {
    ...sunflower,
    id: "sunflower-spirals",
    title: "Why do sunflowers spiral?",
    detail: "Change the angle between seeds and watch the pattern shift.",
  },
  {
    ...sunflower,
    id: "sunflower-angle",
    title: "What can half a degree do?",
    detail: "Nudge the golden angle and watch gaps open between the seeds.",
  },
  {
    ...mandelbrotSet,
    id: "mandelbrot-set-zoom",
    title: "Zoom into the Mandelbrot set",
    detail: "Follow the edge of the fractal to find tiny copies of the whole.",
  },
  {
    ...mandelbrotSet,
    id: "mandelbrot-set-rule",
    title: "How far can one rule go?",
    detail: "Repeat z² + c, then zoom in to see the Mandelbrot set unfold.",
  },
  {
    ...mandelbrotColorings,
    id: "mandelbrot-colorings-palette",
    title: "One fractal, eight palettes",
    detail: "Switch color formulas to reveal new patterns along the same edge.",
  },
  {
    ...mandelbrotColorings,
    id: "mandelbrot-colorings-mirror",
    title: "What do the colors mean?",
    detail: "Compare smooth shading and bands side by side on the Mandelbrot set.",
  },
  {
    ...fourierHarmonics,
    id: "fourier-harmonics-square",
    title: "Can a wave have corners?",
    detail: "Add sine waves one by one and watch a square wave take shape.",
  },
  {
    ...fourierHarmonics,
    id: "fourier-harmonics-series",
    title: "See a Fourier series in action",
    detail: "Move the slider to add terms. Look for the ripples near each jump.",
  },
  {
    ...seashell,
    id: "seashell-nature",
    title: "How does a shell grow?",
    detail: "Wind back the spiral to see a seashell at an earlier stage.",
  },
  {
    ...seashell,
    id: "seashell-surface",
    title: "Plot equations in 3D",
    detail: "Turn a spiral surface in space and see how it forms a shell.",
  },
  {
    ...dampedOscillation,
    id: "damped-oscillation-solve",
    title: "Solve equations visually",
    detail: "Find the roots of a damped wave where it crosses the x-axis.",
  },
  {
    ...dampedOscillation,
    id: "damped-oscillation-slider",
    title: "What changes as a wave fades?",
    detail: "Increase the damping. Do the peaks and the zeros both move?",
  },
];

// Keep each live version alongside the original for a direct comparison.
for (const original of variants.filter((v) => demos[v.id])) {
  variants.push({ ...original, id: original.id + "-live", demo: demos[original.id] });
}
variants.push({
  id: "derivative-tangent-live",
  title: "Where is the slope zero?",
  detail: "Drag the point along the curve until the tangent is horizontal.",
  demo: demos.tangent,
});

export function chooseVariant() {
  const key = "graph-paper-banner-v1";
  const preview = new URLSearchParams(window.location.search).get("gp-banner");
  const forced = variants.find((v) => v.id === preview);
  if (forced) return { variant: forced, track: false };

  let variant = variants[Math.floor(Math.random() * variants.length)];
  try {
    const saved = sessionStorage.getItem(key);
    variant = variants.find((v) => v.id === saved) ?? variant;
    sessionStorage.setItem(key, variant.id);
  } catch {
    // Storage is optional. Keep the choice for this mount.
  }
  return {
    variant,
    track: !navigator.webdriver && navigator.doNotTrack !== "1" && !navigator.globalPrivacyControl &&
      ["https://epsil.dev", "https://mathlive.io"].includes(window.location.origin),
  };
}
