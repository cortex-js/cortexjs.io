// Cloudflare Pages Function for epsil.dev: Markdown content negotiation.
//
// `wrangler pages deploy build-epsil` (scripts/deploy-epsil.sh) uploads this
// `functions/` directory with the site, because wrangler reads it from the
// directory it runs in. mathlive.io is served by GitHub Pages and ignores it.
//
// The build publishes a Markdown copy of every page next to its HTML
// (`/syntax/` → `/syntax.md`, written by plugins/llms-txt). A request that
// prefers `text/markdown` over `text/html` gets that copy, at the page's own
// URL; `/` gets `/llms.txt`, the Markdown index of the site. Every other
// request gets the HTML, as before. Both carry `Vary: Accept`, so a cache
// keeps the two representations apart.
//
// Each request this function sees counts as a Workers request.
// static-epsil/_routes.json keeps the static files out of it, so only page
// requests do.

export async function onRequest(context) {
  const { request, env, next } = context;
  const url = new URL(request.url);
  // A Location without a fragment preserves bookmarks such as #lazy.
  if (/^\/visual-pipelines(?:\/?|\.md|\/index\.html)$/.test(url.pathname)) {
    url.pathname = url.pathname.endsWith('.md') ? '/pipelines.md' : '/pipelines/';
    return Response.redirect(url.href, 301);
  }

  const markdownPath =
    request.method === 'GET' || request.method === 'HEAD'
      ? markdownPathFor(url.pathname)
      : null;

  if (markdownPath && prefersMarkdown(request.headers.get('Accept'))) {
    const md = await env.ASSETS.fetch(new URL(markdownPath, request.url));
    // A page without a Markdown copy (or a redirect stub) falls through to
    // the HTML response.
    if (md.status === 200) {
      const text = await md.text();
      const headers = new Headers(md.headers);
      headers.set('Content-Type', 'text/markdown; charset=utf-8');
      headers.append('Vary', 'Accept');
      // An estimate: about 4 characters per token for English prose.
      headers.set('x-markdown-tokens', String(Math.ceil(text.length / 4)));
      headers.delete('Content-Length');
      headers.delete('ETag');
      return new Response(request.method === 'HEAD' ? null : text, {
        status: 200,
        headers,
      });
    }
  }

  const response = await next();
  // Responses from `next()` can have immutable headers; copy before editing.
  const withVary = new Response(response.body, response);
  withVary.headers.append('Vary', 'Accept');
  return withVary;
}

/** The Markdown copy of the page at `pathname`, or null if it has none. */
function markdownPathFor(pathname) {
  if (pathname === '/' || pathname === '/index.html') return '/llms.txt';
  // A file with an extension (`.md`, `.txt`, `.xml`, `.png`…) is served as is.
  if (/\.[a-z0-9]+$/i.test(pathname)) return null;
  const trimmed = pathname.replace(/\/+$/, '');
  return trimmed ? `${trimmed}.md` : null;
}

/**
 * True when the Accept header ranks text/markdown above zero and at least as
 * high as text/html. Browsers never list text/markdown, so they get HTML.
 */
function prefersMarkdown(accept) {
  if (!accept) return false;
  let markdown = 0;
  let html = 0;
  for (const part of accept.split(',')) {
    const [type, ...params] = part.trim().toLowerCase().split(';');
    const qParam = params.map((p) => p.trim()).find((p) => p.startsWith('q='));
    const q = qParam ? Number.parseFloat(qParam.slice(2)) : 1;
    if (Number.isNaN(q)) continue;
    if (type.trim() === 'text/markdown') markdown = Math.max(markdown, q);
    else if (type.trim() === 'text/html') html = Math.max(html, q);
  }
  return markdown > 0 && markdown >= html;
}
