// With npm run start:epsil running, or pass the URL of a local static build.
// Block external requests to ensure that the editor and engine are self-hosted.
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const fromTycho = createRequire(
  new URL("../../tycho/package.json", import.meta.url),
);
const { chromium } = fromTycho("playwright");
const base = new URL(process.argv[2] ?? "http://localhost:3001");
const browser = await chromium.launch();
try {
  const context = await browser.newContext({ baseURL: base.origin });
  context.setDefaultTimeout(10000);
  await context.route("**/*", (route) =>
    new URL(route.request().url()).origin === base.origin
      ? route.continue()
      : route.abort(),
  );
  const errors = [];
  context.on("weberror", (event) => errors.push(event.error().message));
  const page = await context.newPage();
  const click = (name) =>
    page.getByRole("button", { name, exact: true }).click();
  const line = (n) =>
    page
      .locator(".cm-lineNumbers")
      .getByText(String(n), { exact: true })
      .click();
  const visible = (text) =>
    page.getByText(text, { exact: true }).first().waitFor();

  await page.goto("/playground/");
  await click("Run");
  await visible("55");
  await line(1);
  await page.locator(".gp-epsil-breakpoint--inactive").waitFor();
  await line(1);
  await line(6);
  await click("Debug");
  await visible("Paused on line 6");
  await click("Step into");
  await visible("Paused on line 2");
  await page.locator("dt").getByText("x", { exact: true }).waitFor();
  await click(/Program.*Line 6/);
  await page.locator("dt").getByText("n", { exact: true }).waitFor();
  await click("Step out");
  await visible("Paused on line 6");
  await click("Step over");
  await visible("Continue");
  await click("Stop");
  await visible("Stopped");
  await click("Run");
  await visible("55");
  await page.locator(".cm-content").fill("sqr");
  await page.keyboard.press("End");
  await page.keyboard.press("Control+Space");
  const menu = page.locator(".gp-epsil-completions");
  await menu.getByText("sqrt", { exact: true }).first().waitFor();
  assert(
    await menu.evaluate(
      (el) => !!getComputedStyle(el).getPropertyValue("--gp-epsil-popup-bg"),
    ),
  );

  // Use the draft, including characters that would otherwise break the URL.
  await page.goto("/getting-started/");
  const source = "// a + b & c # Ω\nlet a = 21\nprint(a)\na * 2";
  await page.getByLabel("Epsil source code").first().fill(source);
  const [tab] = await Promise.all([
    context.waitForEvent("page"),
    page
      .getByRole("link", { name: /Open in playground/ })
      .first()
      .click(),
  ]);
  await tab.setViewportSize({ width: 390, height: 810 });
  await tab.getByText("Ready", { exact: true }).waitFor();
  const editor = tab.locator(".cm-content");
  assert.equal(await editor.innerText(), source);
  await tab.getByRole("button", { name: "Debug", exact: true }).click();
  await tab.getByText("Paused on line 2").waitFor();
  assert(
    await tab.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  );
  await tab.getByRole("button", { name: "Continue", exact: true }).click();
  await tab.getByText("42", { exact: true }).first().waitFor();
  await tab.getByText("21", { exact: true }).first().waitFor();
  await editor.fill("let x = )");
  await tab.getByRole("button", { name: "Run", exact: true }).click();
  await tab.getByText("Failed", { exact: true }).waitFor();
  assert.deepEqual(errors, []);
  console.log("Epsil playground checks passed.");
} finally {
  await browser.close();
}
