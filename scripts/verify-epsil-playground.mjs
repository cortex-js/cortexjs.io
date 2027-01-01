// With npm run start:epsil running, or pass the URL of a local static build.
// Block external requests to ensure that the editor and engine are self-hosted.
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import pkg from "../package.json" with { type: "json" };

const version = pkg.dependencies["@cortex-js/compute-engine"];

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
  const engines = new Set();
  context.on("request", (request) => {
    const url = new URL(request.url());
    if (url.pathname.startsWith("/assets/epsil/engine-")) engines.add(url.href);
    if (url.origin !== base.origin && url.pathname.includes("compute-engine"))
      errors.push("Unexpected external engine " + url.href);
  });
  context.on("weberror", (event) => errors.push(event.error().message));
  const page = await context.newPage();
  // Capture the link without changing the developer's clipboard.
  await page.addInitScript(() => {
    // Stand in for the blocked CodeMirror script and the browser WebMCP API.
    window.CodeMirror = {};
    window.tools = {};
    Object.defineProperty(navigator, "modelContext", {
      value: {
        registerTool(tool) {
          window.tools[tool.name] = tool;
        },
      },
    });
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: async (url) => {
          window.copiedLink = url;
        },
      },
    });
  });
  const click = (name) =>
    page.getByRole("button", { name, exact: true }).click();
  const line = (n) =>
    page
      .locator(".cm-lineNumbers")
      .getByText(String(n), { exact: true })
      .click();
  const visible = (text) =>
    page.getByText(text, { exact: true }).first().waitFor();

  // Registering WebMCP and displaying the footer should not fetch CE.
  await page.goto("/examples/");
  await page.getByText(version, { exact: true }).first().waitFor();
  const topicIndex = page.locator("article table").first();
  assert.equal(await topicIndex.locator('a[href^="/exercises/#"]').count(), 9);
  await page.setViewportSize({ width: 320, height: 810 });
  assert.ok(await topicIndex.evaluate((table) => table.scrollWidth <= table.clientWidth));
  const title = await page.locator(".navbar__title").first().boundingBox();
  const search = await page.getByLabel("Search the documentation").first().boundingBox();
  assert.ok(title.x + title.width <= search.x, "Search covers the site title");
  await page.setViewportSize({ width: 1280, height: 900 });
  await topicIndex.locator('a[href="/exercises/#light"]').click();
  await page.waitForURL("**/exercises/#light");
  await page.locator("article #light").waitFor();
  assert.equal(engines.size, 0);

  // Reading a preview or using an article's figures should not fetch the engine.
  // Editing an example must clear its server-rendered answer.
  await page.goto("/");
  await visible("Expected result");
  assert.equal(await page.locator("main pre").first().textContent(), "2 * pi * r");
  assert.equal(engines.size, 0);
  for (const [slug, count] of [
    ["pocket-reference", 3],
    ["common-mistakes", 7],
    ["pipelines", 24],
    ["cookbook", 19],
    ["why-epsil", 8],
    ["pendulum-wave", 6],
    ["collatz-conjecture", 4],
  ]) {
    await page.goto(`/${slug}/`);
    await page.locator('html[data-has-hydrated="true"]').waitFor();
    const article = page.locator("article");
    const previews = article.getByText("Expected result", { exact: true });
    assert.equal(await previews.count(), count);
    assert.equal(await article.locator("textarea").count(), count);
    if (slug === "pipelines") {
      const figure = article.getByRole("figure", { name: "Pipeline explorer" });
      const mode = (name) => figure.getByRole("button", { name, exact: true }).click();
      await mode("Next →");
      await figure.getByText(/Each remaining number/).waitFor();
      await mode("Map");
      await figure.getByText(/eight positions/).waitFor();
      await mode("Broadcast");
      await figure.getByText(/same 10/).waitFor();
      await mode("Lazy");
      await figure.getByRole("slider").press("ArrowLeft");
      await figure.getByText(/last requested prime is 5/).waitFor();
      const path = await figure.getByRole("link").getAttribute("href");
      assert.equal(new URLSearchParams(path.split("#")[1]).get("code"),
        "1..oo |> isPrime |> take(_, 3) |> sum");
      await mode("Branch");
      await figure.getByText(/Each function sees the whole list/).waitFor();
      await mode("Substitute");
      await mode("One pass");
      await figure.getByText(/Only the original y/).waitFor();
      await mode("Two passes");
      await figure.getByText(/Both become 2/).waitFor();
    }
    if (slug === "cookbook") {
      const recipeIds = await article.locator("h3[id]").evaluateAll(
        (headings) => headings.map((heading) => heading.id),
      );
      assert.equal(recipeIds.length, count);
      const links = await article.locator(".markdown ul").first()
        .locator("a").evaluateAll((anchors) => anchors.map((a) => a.hash.slice(1)));
      for (const id of recipeIds) assert.ok(links.includes(id), id);
      await article.locator('a[href="#twin-primes"]').first().click();
      await page.waitForURL("**/cookbook/#twin-primes");
      await article.locator("#twin-primes").waitFor();
      const figure = article.locator("figure");
      await figure.getByRole("button", { name: "Straight line" }).click();
      await figure.getByText(/flat at 5.8 m/).waitFor();
      await figure.getByRole("button", { name: "Quadratic" }).click();
      await figure.getByText(/peaks at 10.66 m/).waitFor();
    }
    if (slug === "why-epsil") {
      const links = await article.locator(".markdown ul").first()
        .locator("li a").evaluateAll((items) => items.map((a) => a.hash.slice(1)));
      assert.equal(links.length, 9);
      const headings = await article.locator("h2[id]")
        .evaluateAll((items) => items.slice(0, 9).map((h) => h.id));
      assert.deepEqual(links, headings);
    }
    if (slug === "collatz-conjecture") {
      await article.getByRole("button", { name: "54", exact: true }).click();
      await article.getByText(/From 54 to 1 in 112 steps/).waitFor();
    }
    assert.equal(engines.size, 0);
  }
  const draft = page.getByLabel("Epsil source code").first();
  const draftBox = draft.locator("../..");
  await draft.fill("6 * 7");
  assert.equal(await draftBox.locator("pre").count(), 0);
  await draft.press("Control+Enter");
  await draftBox.locator("pre").first().getByText("42", { exact: true }).waitFor();
  assert.equal(engines.size, 1);
  await draftBox.getByRole("button", { name: "Reset" }).click();
  await draftBox.getByText("Expected result").waitFor();
  // The session persists through edits, but Reset must discard its bindings.
  await draft.fill("let temporary = 41\ntemporary");
  await draft.press("Control+Enter");
  await draftBox.locator("pre").first().getByText("41", { exact: true }).waitFor();
  await draft.fill("temporary + 1");
  await draft.press("Control+Enter");
  await draftBox.locator("pre").first().getByText("42", { exact: true }).waitFor();
  await draftBox.getByRole("button", { name: "Reset" }).click();
  await draft.fill("temporary");
  await draft.press("Control+Enter");
  await draftBox.locator("pre").first().getByText("temporary", { exact: true }).waitFor();
  await page.evaluate(() => {
    navigator.clipboard.writeText = async () => { throw new Error("Clipboard blocked"); };
  });
  await draftBox.getByRole("button", { name: "Share", exact: true }).click();
  const manual = draftBox.getByLabel("Copy this playground link");
  assert.equal(await manual.inputValue(), new URL("/playground/#code=temporary", base).href);
  await draft.fill("7");
  assert.equal(await manual.count(), 0);

  await page.goto("/exercises/");
  await page.locator('html[data-has-hydrated="true"]').waitFor();
  const exercises = page.getByLabel("Epsil source code");
  assert.equal(await exercises.count(), 9);
  for (const input of await exercises.all()) {
    const box = input.locator("../..");
    const starter = await input.inputValue();
    const check = () => box.getByRole("button", { name: "Check", exact: true }).click();
    await check();
    await box.getByText(/Try again\./).waitFor();
    await box.getByText("Hint", { exact: true }).click();
    await box.getByText("One solution", { exact: true }).click();
    await box.getByRole("button", { name: "Load solution" }).click();
    await check();
    await box.getByText(/Correct!/).waitFor();
    await box.getByRole("button", { name: "Reset" }).click();
    assert.equal(await box.locator("details[open]").count(), 0);
    assert.equal(await input.inputValue(), starter);
    assert.equal(await box.getByRole("status").textContent(), "");
  }
  await exercises.first().fill("2/4");
  await exercises.first().press("Control+Enter");
  await page.getByText(/Correct!/).waitFor();

  await page.goto("/playground/");
  await visible(`Compute Engine ${version}`);
  const program = page.locator(".cm-content");
  await visible("Ready");
  // A short program still fills the viewport below the site navigation.
  const workspace = await page.locator("main").boundingBox();
  const viewport = page.viewportSize();
  assert.equal(workspace.x, 0);
  assert.equal(workspace.width, viewport.width);
  assert.ok(Math.abs(workspace.y + workspace.height - viewport.height) <= 1);
  assert.equal(await page.getByRole("contentinfo").count(), 0);
  const divider = page.getByRole("separator", { name: "Epsil source" });
  const sourcePane = page.locator("#playground-source");
  const initialWidth = (await sourcePane.boundingBox()).width;
  await divider.press("ArrowLeft");
  assert.equal(await divider.getAttribute("aria-valuenow"), "60");
  assert.ok((await sourcePane.boundingBox()).width < initialWidth);
  const handle = await divider.boundingBox();
  await page.mouse.move(handle.x + handle.width / 2, handle.y + handle.height / 2);
  await page.mouse.down();
  await page.mouse.move(1, handle.y + handle.height / 2);
  await page.mouse.up();
  assert.equal(await divider.getAttribute("aria-valuenow"), "25");
  await divider.dblclick();
  assert.equal((await sourcePane.boundingBox()).width, initialWidth);
  const original = await program.innerText();
  await click("Run");
  await visible("55");
  assert.equal(engines.size, 1);
  const [engineUrl] = engines;
  await line(1);
  await page.locator(".gp-epsil-breakpoint--inactive").waitFor();
  await line(1);
  await line(6);
  await click("Debug");
  await visible("Paused on line 6");
  await page
    .getByRole("button", { name: "Step into" })
    .locator("svg")
    .waitFor();
  await click("Copy link");
  await visible("Copied");
  const shared = await page.evaluate(() => window.copiedLink);
  assert.equal(new URL(shared).search, "");
  assert.equal(
    new URLSearchParams(new URL(shared).hash.slice(1)).get("breakpoints"),
    "6",
  );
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

  // A reload flushes pending edits, even before the autosave timer runs.
  const custom = "// Saved Ω & + #\nlet saved = 21\nsaved * 2";
  await program.fill(custom);
  await line(2);
  await page.reload();
  await visible("Ready");
  assert.equal(await program.innerText(), custom);
  await page.locator(".gp-epsil-breakpoint:visible").waitFor();
  await click("Debug");
  await visible("Paused on line 2");
  await click("Stop");

  await page.goto(shared);
  await visible("Ready");
  assert.equal(await program.innerText(), original);
  await page.locator(".gp-epsil-breakpoint:visible").waitFor();
  await click("Debug");
  await visible("Paused on line 6");
  await click("Stop");

  // Opening or debugging a shared example leaves the local draft intact.
  await page.goto("/playground/");
  await visible("Ready");
  assert.equal(await program.innerText(), custom);
  page.once("dialog", (d) => d.dismiss());
  await click("Reset");
  assert.equal(await program.innerText(), custom);
  page.once("dialog", (d) => d.accept());
  await click("Reset");
  await visible("Ready");
  assert.equal(await program.innerText(), original);
  await page.reload();
  await visible("Ready");
  assert.equal(await program.innerText(), original);
  assert.equal(await page.locator(".gp-epsil-breakpoint:visible").count(), 0);
  await page.goto("/playground/#code=");
  await visible("Ready");
  await program.locator(".cm-placeholder").waitFor();
  page.once("dialog", (d) => d.accept());
  await click("Reset");
  await page.waitForURL("**/playground/");
  await visible("Ready");
  assert.equal(await program.innerText(), original);

  await page.goto("/examples/");
  const example = page.locator(".theme-code-block.language-epsil").first();
  await example.hover();
  await example.getByRole("button", { name: "Copy code to clipboard" }).click();
  const copiedCode = await page.evaluate(() => window.copiedLink);
  const [staticTab] = await Promise.all([
    context.waitForEvent("page"),
    example.getByRole("link", { name: /Open in playground/ }).click(),
  ]);
  await staticTab.getByText("Ready", { exact: true }).waitFor();
  assert.equal(await staticTab.locator(".cm-content").innerText(), copiedCode);
  await staticTab.getByRole("button", { name: "Run", exact: true }).click();
  await staticTab.locator("aside summary").click();
  await staticTab
    .locator("aside details")
    .getByText("2318", { exact: true })
    .waitFor();
  await staticTab.close();

  await page.goto("/control-flow/");
  const diagnostic = page
    .locator(".theme-code-block")
    .filter({ hasText: "and the error incompatible-type" });
  await diagnostic
    .first()
    .getByRole("button", { name: "Copy code to clipboard" })
    .waitFor();
  assert.equal(
    await diagnostic.getByRole("link", { name: /Open in playground/ }).count(),
    0,
  );

  // The JavaScript guides still need the CE module and its free functions.
  await page.goto("/compute-engine/");
  await page.waitForFunction(() => window.ce && window.evaluate);
  assert.equal(
    await page.evaluate(() => window.ce.parse("6 \\times 7").evaluate().json),
    42,
  );
  assert.equal(
    await page.evaluate(() => window.ComputeEngine.version),
    version,
  );
  assert.equal(
    await page.evaluate(() => window.moduleMap["compute-engine"]),
    new URL(engineUrl).pathname,
  );

  await page.goto("/introduction/");
  await page.getByLabel("Epsil source code").first().locator("../..")
    .locator("pre").first().getByText("3 * sqrt(2)", { exact: true }).waitFor();
  await page.goto("/getting-started/");
  const field = page.getByLabel("Epsil source code").first();
  await page.getByText(version, { exact: true }).first().waitFor();
  // Wait for the automatic first run before editing.
  const output = field.locator("../..").locator("pre").first();
  await output.getByText("[1, 4, 9, 16, 25]", { exact: true }).waitFor();
  await field.fill("6 * 7");
  assert.equal(await output.count(), 0);
  await field.press("Control+Enter");
  await output.getByText("42", { exact: true }).first().waitFor();
  const results = await page.evaluate(async () => {
    const tools = window.tools;
    return {
      run: await tools.evaluate_epsil.execute({ code: "6 * 7" }),
      check: await tools.check_epsil.execute({ code: "let x = )" }),
      format: await tools.format_epsil.execute({ code: "6*7" }),
      fix: await tools.fix_epsil.execute({ code: "6*7" }),
    };
  });
  assert.deepEqual(results.run, { value: "42", mathJson: 42, diagnostics: [] });
  assert.equal(results.check.ok, false);
  assert.equal(results.format.ok, true);
  assert.equal(results.fix.ok, true);
  assert.deepEqual([...engines], [engineUrl]);

  // Use the draft, including characters that would otherwise break the URL.
  const source = "// a + b & c # Ω\nlet a = 21\nprint(a)\na * 2";
  await field.fill(source);
  const controls = field.locator("../..");
  await controls.getByRole("button", { name: "Copy", exact: true }).click();
  assert.equal(await page.evaluate(() => window.copiedLink), source);
  await controls.getByRole("button", { name: "Share", exact: true }).click();
  const inlineLink = await page.evaluate(() => window.copiedLink);
  assert.equal(inlineLink, new URL(await controls.getByRole("link").getAttribute("href"), base).href);
  assert.equal(new URLSearchParams(new URL(inlineLink).hash.slice(1)).get("code"), source);
  const [tab] = await Promise.all([
    context.waitForEvent("page"),
    page
      .getByRole("link", { name: "Open in playground ↗", exact: true })
      .first()
      .click(),
  ]);
  await tab.setViewportSize({ width: 390, height: 810 });
  await tab.getByText("Ready", { exact: true }).waitFor();
  const editor = tab.locator(".cm-content");
  const rowDivider = tab.getByRole("separator", { name: "Epsil source" });
  assert.equal(await rowDivider.getAttribute("aria-orientation"), "horizontal");
  const stackedSource = tab.locator("#playground-source");
  const initialHeight = (await stackedSource.boundingBox()).height;
  await rowDivider.press("ArrowDown");
  assert.equal(await rowDivider.getAttribute("aria-valuenow"), "65");
  assert.ok((await stackedSource.boundingBox()).height > initialHeight);
  await rowDivider.press("Enter");
  assert.equal(await rowDivider.getAttribute("aria-valuenow"), "60");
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
  await tab.getByText("Saved locally").waitFor();
  await tab.getByText(`Compute Engine ${version}`).waitFor();
  await tab.goto("/playground/");
  await tab.getByText("Ready", { exact: true }).waitFor();
  assert.equal(await editor.innerText(), "let x = )");

  // Storage may be disabled by the visitor's browser.
  await tab.addInitScript(() => {
    Object.defineProperty(window, "localStorage", {
      get() { throw new DOMException("Disabled", "SecurityError"); },
    });
  });
  await tab.reload();
  await tab.getByText("Ready", { exact: true }).waitFor();
  assert.equal(await editor.innerText(), original);
  await editor.fill("7 * 8");
  await tab.getByText("Local saving unavailable").waitFor();
  await tab.getByRole("button", { name: "Run", exact: true }).click();
  await tab.getByText("56", { exact: true }).first().waitFor();
  assert.deepEqual(errors, []);
  console.log("Epsil playground checks passed.");
} finally {
  await browser.close();
}
