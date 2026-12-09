// WebMCP tools of epsil.dev: the site's actions, offered to an AI agent that
// works in the visitor's browser (https://webmachinelearning.github.io/webmcp/).
//
// A client module of the epsil.dev build only (`clientModules` in
// docusaurus.epsil.config.ts). It registers its tools once, when the page
// loads, and only in a browser that has the API: the spec puts it on
// `document.modelContext`, Chrome's early preview on `navigator.modelContext`,
// and the module registers on each of them that exists. Elsewhere it does
// nothing.
//
// Every tool runs in the visitor's browser. The documentation tools read the
// files the build writes (`/search/symbols.json`, `/pagefind/`, the `.md`
// copy of each page). The Epsil tools load the engine from the same URL as
// the playground, at their first call, so a page load costs nothing more.

import ExecutionEnvironment from '@docusaurus/ExecutionEnvironment';

import { prepareSymbols, rankSymbols } from '../../plugins/epsil-search/theme/SearchBar/rank';

const EPSIL_MODULE_URL = 'https://esm.run/@cortex-js/compute-engine/epsil';

/** The deadline of one `evaluate_epsil` or `check_epsil` call, as in `epsil mcp`. */
const TIME_LIMIT_MS = 10_000;

/** The largest program the Epsil tools accept, in characters. */
const MAX_SOURCE_LENGTH = 100_000;

// The engine and Pagefind are files fetched at run time, not modules of the
// bundle: a plain `import()` would make webpack try to bundle them.
const importAtRuntime = new Function('url', 'return import(url)');

let epsilPromise;
function loadEpsil() {
  epsilPromise ??= importAtRuntime(EPSIL_MODULE_URL).catch((err) => {
    epsilPromise = undefined;
    throw err;
  });
  return epsilPromise;
}

let symbolsPromise;
function loadSymbols() {
  symbolsPromise ??= fetch('/search/symbols.json')
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`symbols.json: ${r.status}`))))
    .then(prepareSymbols)
    .catch((err) => {
      symbolsPromise = undefined;
      throw err;
    });
  return symbolsPromise;
}

let pagefindPromise;
function loadPagefind() {
  pagefindPromise ??= importAtRuntime('/pagefind/pagefind.js')
    .then(async (pf) => {
      await pf.options({ ranking: { metaWeights: { title: 5, page: 2 } } });
      await pf.init();
      return pf;
    })
    .catch((err) => {
      pagefindPromise = undefined;
      throw err;
    });
  return pagefindPromise;
}

/** A path of this site, from a path or a URL of epsil.dev; throws otherwise. */
function sitePath(pathOrUrl) {
  const url = new URL(pathOrUrl, window.location.origin);
  if (url.origin !== window.location.origin) {
    throw new Error(`Not a page of this site: ${pathOrUrl}`);
  }
  return url;
}

/** The URL of the Markdown copy of the page at `url` (`/` → `/llms.txt`). */
function markdownUrlOf(url) {
  const path = url.pathname.replace(/\/+$/, '');
  if (path === '' || path === '/index.html') return '/llms.txt';
  if (path.endsWith('.md') || path.endsWith('.txt')) return path;
  return `${path}.md`;
}

async function fetchText(path) {
  const response = await fetch(path, { headers: { Accept: 'text/markdown' } });
  if (!response.ok) throw new Error(`${path}: ${response.status} ${response.statusText}`);
  return response.text();
}

/**
 * The section of a reference page that documents `name`: from its `### name`
 * heading to the next heading of the same or a higher level.
 */
function sectionOf(markdown, names) {
  const lines = markdown.split('\n');
  const start = lines.findIndex((line) => {
    const m = /^###\s+(.+?)\s*$/.exec(line);
    return m && names.includes(m[1].replace(/`/g, ''));
  });
  if (start < 0) return undefined;
  let end = start + 1;
  while (end < lines.length && !/^#{1,3}\s/.test(lines[end])) end += 1;
  return lines.slice(start, end).join('\n').trim();
}

function checkSource(code) {
  if (typeof code !== 'string' || code.trim() === '') throw new Error('`code` is empty.');
  if (code.length > MAX_SOURCE_LENGTH) {
    throw new Error(`\`code\` is longer than ${MAX_SOURCE_LENGTH} characters.`);
  }
}

/** The 1-based line and column of a character offset of `source`. */
function lineColumn(source, offset) {
  const before = source.slice(0, Math.max(0, Math.min(offset, source.length)));
  const lines = before.split(/\r\n|[\n\r\u2028\u2029]/);
  return { line: lines.length, column: (lines.at(-1)?.length ?? 0) + 1 };
}

/**
 * The diagnostics of `source` as JSON, in the shape of the `epsil` command
 * line and its MCP server (`diagnosticToJson`, compute-engine
 * src/cli/format.ts): `fixits` replace `start`..`end` of the source with
 * `value`; `notes` give context, such as the signature of a called function.
 */
function diagnosticsOf(epsil, diagnostics, source) {
  return (diagnostics ?? []).map((d) => {
    const [code, ...args] = Array.isArray(d.message) ? d.message : [d.message];
    const result = {
      severity: d.severity,
      code: String(code),
      args: args.map(String),
      message: epsil.epsilDiagnosticMessage(d),
      start: d.range[0],
      end: d.range[1],
      ...lineColumn(source, d.range[2] ?? d.range[0]),
    };
    if (d.fixits?.length) {
      result.fixits = d.fixits.map(([start, end, value]) => ({ start, end, value }));
    }
    if (d.notes?.length) {
      result.notes = d.notes.map((note) =>
        note.range === undefined
          ? { message: note.message }
          : { message: note.message, start: note.range[0], end: note.range[1], ...lineColumn(source, note.range[0]) }
      );
    }
    return result;
  });
}

/** The result of `formatEpsil` or `fixEpsil`, as the MCP server gives it. */
function rewriteResult(epsil, result, source) {
  if (!result.ok) return { ok: false, diagnostics: diagnosticsOf(epsil, result.diagnostics, source) };
  return {
    ok: true,
    text: result.text,
    changed: result.changed,
    ...('fixes' in result ? { fixes: result.fixes } : {}),
    ...(result.warnings ? { warnings: diagnosticsOf(epsil, result.warnings, source) } : {}),
  };
}

const MARGIN_SCHEMA = {
  type: 'integer',
  minimum: 1,
  description: 'The column that a line should not pass (default 80).',
};

function checkMargin(margin) {
  if (margin !== undefined && !(Number.isSafeInteger(margin) && margin >= 1)) {
    throw new Error('`margin` must be a positive integer (columns).');
  }
}

const TOOLS = [
  {
    name: 'search_docs',
    title: 'Search the Epsil documentation',
    description:
      'Search the Epsil and Compute Engine documentation of epsil.dev. Returns the matching library functions and operators first, then the matching sections of the guides, each with its URL. Read a result with get_page_markdown, or a library function with lookup_symbol.',
    inputSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: 'Words to search for, a function name (`solve`), an operator (`|>`) or a keyword (`type alias`).',
        },
        limit: {
          type: 'integer',
          minimum: 1,
          maximum: 20,
          description: 'The largest number of documentation sections to return (default 8).',
        },
      },
      required: ['query'],
    },
    annotations: { readOnlyHint: true },
    async execute({ query, limit = 8 }) {
      if (typeof query !== 'string' || query.trim() === '') throw new Error('`query` is empty.');
      const [symbols, pf] = await Promise.all([loadSymbols(), loadPagefind()]);
      const definitions = rankSymbols(symbols, query, 6).map((e) => ({
        kind: e.kind,
        title: e.title,
        ...(e.subtitle ? { subtitle: e.subtitle } : {}),
        ...(e.summary ? { summary: e.summary } : {}),
        url: e.url,
      }));
      const search = await pf.search(query);
      const shown = new Set(definitions.map((d) => d.url));
      const data = await Promise.all(
        search.results.slice(0, Math.min(20, Math.max(1, limit)) + shown.size).map((r) => r.data())
      );
      const sections = data
        .map((d) => ({
          title: d.meta?.title ?? d.url,
          url: d.url,
          // Pagefind's excerpt is escaped HTML with <mark> around the matches.
          excerpt: new DOMParser().parseFromString(d.excerpt ?? '', 'text/html').body.textContent ?? '',
        }))
        .filter((s) => !shown.has(s.url))
        .slice(0, limit);
      return { definitions, sections };
    },
  },
  {
    name: 'lookup_symbol',
    title: 'Look up an Epsil library function',
    description:
      'Return the reference documentation of one function, operator or constant of the Epsil standard library, as Markdown, with its signature and examples. Accepts the Epsil name (`solve`) or the MathJSON name (`Solve`).',
    inputSchema: {
      type: 'object',
      properties: {
        name: { type: 'string', description: 'The Epsil or MathJSON name of the symbol.' },
      },
      required: ['name'],
    },
    annotations: { readOnlyHint: true },
    async execute({ name }) {
      if (typeof name !== 'string' || name.trim() === '') throw new Error('`name` is empty.');
      const wanted = name.trim().replace(/\(\)$/, '');
      const { symbols } = await loadSymbols();
      const symbol =
        symbols.find((s) => s.epsil === wanted || s.id === wanted) ??
        symbols.find((s) => s._names.includes(wanted.toLowerCase()));
      if (!symbol) {
        return { found: false, message: `No library symbol is named \`${wanted}\`. Try search_docs.` };
      }
      const url = sitePath(symbol.url);
      const markdown = await fetchText(markdownUrlOf(url));
      const section = sectionOf(markdown, [symbol.epsil, symbol.id].filter(Boolean));
      return {
        found: true,
        name: symbol.epsil ?? symbol.id,
        mathJson: symbol.id,
        library: symbol.library,
        url: url.href,
        documentation: section ?? symbol.summary ?? '',
      };
    },
  },
  {
    name: 'get_page_markdown',
    title: 'Read a documentation page',
    description:
      'Return a page of epsil.dev as Markdown. Without `path`, returns the page shown in the browser. `/` returns the index of the whole site (llms.txt).',
    inputSchema: {
      type: 'object',
      properties: {
        path: {
          type: 'string',
          description: 'A path or URL of epsil.dev, for example `/syntax/` or `/compute-engine/guides/evaluate/`.',
        },
      },
    },
    annotations: { readOnlyHint: true },
    async execute({ path } = {}) {
      const url = sitePath(path ?? window.location.pathname);
      return { url: url.href, markdown: await fetchText(markdownUrlOf(url)) };
    },
  },
  {
    name: 'open_page',
    title: 'Open a documentation page',
    description: 'Show a page of epsil.dev in the browser, for example a result of search_docs.',
    inputSchema: {
      type: 'object',
      properties: {
        path: { type: 'string', description: 'A path or URL of epsil.dev, with an optional `#anchor`.' },
      },
      required: ['path'],
    },
    async execute({ path }) {
      const url = sitePath(path);
      window.location.assign(url.href);
      return { opened: url.href };
    },
  },
  {
    name: 'check_epsil',
    title: 'Check an Epsil program',
    description:
      'Parse an Epsil program and report its syntax and static type errors, without running it. Each diagnostic has a severity, a code, a message, its range (`start`, `end`) and `line`/`column`; some have `fixits` (replace `start`..`end` of the source with `value`) and `notes`. To rewrite the program in the Epsil style, use format_epsil; to also replace MathJSON spellings with Epsil idioms, use fix_epsil.',
    inputSchema: {
      type: 'object',
      properties: {
        code: { type: 'string', description: 'The source of an Epsil program.' },
      },
      required: ['code'],
    },
    annotations: { readOnlyHint: true },
    async execute({ code }) {
      checkSource(code);
      const epsil = await loadEpsil();
      const ce = new epsil.ComputeEngine();
      const { diagnostics } = ce.withTimeLimit(TIME_LIMIT_MS, () =>
        epsil.checkEpsil(ce, code, { parseLatex: (latex) => ce.parse(latex).json })
      );
      return {
        ok: !diagnostics.some((d) => d.severity === 'error'),
        diagnostics: diagnosticsOf(epsil, diagnostics, code),
      };
    },
  },
  {
    name: 'format_epsil',
    title: 'Format an Epsil program',
    description:
      'Write an Epsil program in the Epsil style (2-space indent, lines within 80 columns, spaced operators except ^ and ..). Only whitespace, line breaks, trailing commas and the ; between statements change; comments are kept. Returns the formatted `text`, and `changed`: false when the source was already formatted. A program with a syntax error is not formatted: the result has `ok`: false and the diagnostics.',
    inputSchema: {
      type: 'object',
      properties: {
        code: { type: 'string', description: 'The source of an Epsil program.' },
        margin: MARGIN_SCHEMA,
      },
      required: ['code'],
    },
    annotations: { readOnlyHint: true },
    async execute({ code, margin }) {
      checkSource(code);
      checkMargin(margin);
      const epsil = await loadEpsil();
      return rewriteResult(epsil, epsil.formatEpsil(code, { margin }), code);
    },
  },
  {
    name: 'fix_epsil',
    title: 'Make an Epsil program idiomatic',
    description:
      'Rewrite each call of an Epsil program written in its MathJSON spelling to its Epsil spelling ("And(p, Not(q))" becomes "p && !q", "Mod(a, b)" becomes "a % b", "Length(xs)" becomes "length(xs)") when the program keeps the same meaning, then format it like format_epsil. Returns the `text`, `changed`, and `fixes`, the number of calls rewritten. A program with a syntax error is not fixed: the result has `ok`: false and the diagnostics.',
    inputSchema: {
      type: 'object',
      properties: {
        code: { type: 'string', description: 'The source of an Epsil program.' },
        margin: MARGIN_SCHEMA,
        loops: {
          type: 'boolean',
          description:
            'Also write a loop that builds a list or counts as the expression it stands for: "let out = []" followed by "for x in xs { out = append(out, x^2) }" becomes "let out = [x^2 for x in xs]" (default false).',
        },
        pipes: {
          type: 'boolean',
          description:
            'Also write a chain of three or more nested calls as a pipeline: "sum(map(f, integerDigits(n)))" becomes "integerDigits(n) |> map(f, _) |> sum" (default false).',
        },
      },
      required: ['code'],
    },
    annotations: { readOnlyHint: true },
    async execute({ code, margin, loops, pipes }) {
      checkSource(code);
      checkMargin(margin);
      const epsil = await loadEpsil();
      const ce = new epsil.ComputeEngine();
      const result = ce.withTimeLimit(TIME_LIMIT_MS, () =>
        epsil.fixEpsil(code, { margin, ce, loops: loops === true, pipes: pipes === true })
      );
      return rewriteResult(epsil, result, code);
    },
  },
  {
    name: 'evaluate_epsil',
    title: 'Run an Epsil program',
    description:
      'Run a complete Epsil program in the browser and return the value of its last statement as Epsil source and as MathJSON, with its diagnostics. Each call starts a fresh session: definitions do not carry over, so the program must be self-contained. Runs for at most 10 seconds.',
    inputSchema: {
      type: 'object',
      properties: {
        code: { type: 'string', description: 'The source of an Epsil program.' },
      },
      required: ['code'],
    },
    annotations: { readOnlyHint: true },
    async execute({ code }) {
      checkSource(code);
      const epsil = await loadEpsil();
      const ce = new epsil.ComputeEngine();
      const { value, diagnostics } = ce.withTimeLimit(TIME_LIMIT_MS, () =>
        epsil.executeEpsil(ce, code, { parseLatex: (latex) => ce.parse(latex).json })
      );
      const json = value?.json;
      let source;
      try {
        if (json !== undefined) source = epsil.serializeEpsil(json);
      } catch {
        source = undefined;
      }
      return {
        ...(source !== undefined ? { value: source } : {}),
        mathJson: json,
        diagnostics: diagnosticsOf(epsil, diagnostics, code),
      };
    },
  },
];

function registerTools() {
  const contexts = new Set([document.modelContext, navigator.modelContext].filter(Boolean));
  for (const context of contexts) {
    if (typeof context.registerTool !== 'function') continue;
    // The tools live as long as the page, so nothing aborts this controller;
    // aborting it would withdraw all of them.
    const controller = new AbortController();
    for (const tool of TOOLS) {
      try {
        // The spec's registerTool returns a promise; an early preview returned
        // nothing. A refused registration is reported, not thrown.
        Promise.resolve(context.registerTool(tool, { signal: controller.signal })).catch((err) =>
          console.warn(`WebMCP: the tool ${tool.name} was not registered.`, err)
        );
      } catch (err) {
        console.warn(`WebMCP: the tool ${tool.name} was not registered.`, err);
      }
    }
  }
}

if (ExecutionEnvironment.canUseDOM) registerTools();
