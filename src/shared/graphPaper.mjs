// Graph Paper accepts a percent-encoded plot document in /new's fragment.
// This keeps a visitor's formula out of query strings and server logs.
export function graphPaperUrl(doc, campaign) {
  const json = JSON.stringify(doc);
  if (new TextEncoder().encode(json).length > 65_536) return null;
  const query = new URLSearchParams(campaign);
  return `https://graph-paper.io/new?${query}#json=${encodeURIComponent(json)}`;
}
