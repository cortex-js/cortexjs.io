// Regenerate the static sharing card with the browser used for site checks.
// Run from the repository root with node scripts/render-epsil-card.mjs.
import { createRequire } from "node:module";
import { mkdir, readFile } from "node:fs/promises";

const { chromium } = createRequire(new URL("../../tycho/package.json", import.meta.url))("playwright");
const logo = await readFile("static/img/logo.svg", "base64");

// A family of Lissajous curves. Vary the relative phase of the two
// oscillations so the closely spaced paths describe a ribbon.
function curve(phase) {
  const points = [];
  for (let i = 0; i <= 1200; i++) {
    const t = i * Math.PI / 600;
    const x = 245 * Math.sin(3 * t + phase);
    const y = 231 * Math.sin(2 * t);
    points.push(x.toFixed(2) + "," + y.toFixed(2));
  }
  return '<polyline points="' + points.join(" ") + '"/>';
}

const html = `<!doctype html>
<style>
  body { margin:0; background:#f7faff; font-family:Arial,sans-serif; color:#112b48 }
  main { position:absolute; top:139px; left:84px }
  h1 { display:flex; align-items:center; gap:26px; margin:0; font-size:132px; letter-spacing:-7px }
  img { width:112px }
  p { font-size:45px; letter-spacing:-1.6px; line-height:1.2; margin:32px 0 44px }
  footer { color:#0063aa; font-size:30px; font-weight:bold; letter-spacing:-0.5px }
  .grid { position:absolute; inset:0; mask-image:linear-gradient(90deg,transparent 25%,black 92%);
    background:linear-gradient(#0b61a71a 1px,transparent 1px),
               linear-gradient(90deg,#0b61a71a 1px,transparent 1px);
    background-size:35px 35px }
</style>
<div class="grid"></div>
<svg width="1200" height="630" viewBox="0 0 1200 630" fill="none">
  <defs>
    <linearGradient id="ink" x1="0" x2="1" y1="1" y2="0">
      <stop stop-color="#0087a4"/><stop offset=".43" stop-color="#0056b4"/>
      <stop offset=".72" stop-color="#6635a0"/><stop offset="1" stop-color="#d62254"/>
    </linearGradient>
  </defs>
  <g transform="translate(875 315)" stroke="url(#ink)" stroke-width="2">
    ${Array.from({ length: 19 }, (_, i) => curve(0.20 + i * .024)).join("")}
  </g>
</svg>
<main>
  <h1><img src="data:image/svg+xml;base64,${logo}">Epsil</h1>
  <p>A programming language<br>for scientific computing</p>
  <footer>epsil.dev</footer>
</main>`;

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.setContent(html);
  await page.locator("img").evaluate((image) => image.decode());
  await mkdir("static-epsil/img", { recursive: true });
  await page.screenshot({ path: "static-epsil/img/epsil-card.png" });
} finally {
  await browser.close();
}
