// This plugin loads the scripts required by the code-playground component
// and the mathlive component.
// It is executed once per document load, not once per page.
// Docusaurus is a SPA, so the documents is not reloaded when navigating
// between pages.

// epsil.dev registers its local module in plugins/epsil-workbench/client.js.
// Its math is typeset by Tycho (plugins/epsil-math), so only mathlive.io loads
// MathLive: the first library that registers <math-field> keeps it.
const cdnEngine = "https://esm.run/@cortex-js/compute-engine";
const cdnMathLive = "https://cdn.jsdelivr.net/npm/mathlive";
const loadScripts = (modules, scripts) => `
(function() {
window.moduleMap = {
  ...window.moduleMap,
  ...${JSON.stringify(modules)},
};
function hash(str, seed = 0) {
  let h1 = 0xdeadbeef ^ seed;
  let h2 = 0x41c6ce57 ^ seed;
  for (let i = 0; i < str.length; i++) {
    const ch = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507);
  h1 ^= Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507);
  h2 ^= Math.imul(h1 ^ (h1 >>> 13), 3266489909);

  return 4294967296 * (2097151 & h2) + (h1 >>> 0);
}
function loadScripts(scripts, onload) {
  scripts.forEach((src, index) => {
    const isModule = src.endsWith("@module");
    src = src.replace("@module", "");
    const id = 'script' + hash(src).toString(36);
    if (document.getElementById(id)) return;

    const script = document.createElement("script");
    if (isModule) script.type = "module";

    script.id = id;
    script.src = src;

    script.async = false;

    // Are we the last script?
    if (onload && index === scripts.length - 1) script.onload = onload;

    document.head.appendChild(script);
  });
}
loadScripts([
  "https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.16/codemirror.min.js",
  "https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.16/mode/javascript/javascript.min.js",
  "https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.16/mode/xml/xml.min.js",
  ...${JSON.stringify(scripts)},
  "https://cdn.jsdelivr.net/npm/@ui-js/code-playground@1.13.2/dist/code-playground.min.js@module",
  ]
);
})();
`;

// The Compute Engine is published as ES modules only (no UMD build), so it
// cannot be loaded by a classic <script>: that fails with "Cannot use import
// statement outside a module". Import it from the URL the playground's
// moduleMap uses, so the page holds one copy, and expose it as a global for
// the components that read `window.ComputeEngine` (DocMetadata).
const loadComputeEngine = `
import * as ComputeEngine from "${cdnEngine}";
window.ComputeEngine = ComputeEngine;
`;

export default function (context, options) {
  const local = context.siteConfig.customFields?.computeEngineVersion;
  const modules = local
    ? {}
    : { mathlive: "https://esm.run/mathlive", "compute-engine": cdnEngine, "@cortex-js/compute-engine": cdnEngine };
  return {
    name: "load-scripts",
    injectHtmlTags(page) {
      // @todo: ideally it would be nice to only load the code-playground
      // scripts when the page actually uses the code-playground component
      // but I can't figure out how to do that.
      return {
        headTags: [
          {
            tagName: "link",
            attributes: {
              rel: "stylesheet",
              src: "https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.11/codemirror.min.css",
            },
          },
          {
            tagName: "script",
            innerHTML: loadScripts(modules, local ? [] : [cdnMathLive]),
          },
          // epsil.dev can show its pinned version without fetching CE.
          ...(local
            ? []
            : [
                {
                  tagName: "script",
                  attributes: { type: "module" },
                  innerHTML: loadComputeEngine,
                },
              ]),
        ],
      };
    },
  };
}

export function validateOptions({ options, validate }) {
  return options;
}
