// Keep drafts in the fragment. A shared link carries only the program and
// line numbers, never a command to execute it or any runtime state.
export function playgroundHash(
  code: string,
  breakpoints: number[] = [],
): string {
  const params = new URLSearchParams({ code });
  if (breakpoints.length) params.set("breakpoints", breakpoints.join(","));
  return "#" + params.toString();
}

export function playgroundLink(
  code: string,
  breakpoints: number[] = [],
): string {
  return "/playground/" + playgroundHash(code, breakpoints);
}

export function readPlaygroundLink(hash: string) {
  const params = new URLSearchParams(hash.slice(1));
  const source = params.get("code");
  if (source === null) return null;
  const count = source.split("\n").length;
  const lines = (params.get("breakpoints") ?? "")
    .split(",")
    .filter((s) => /^\d+$/.test(s))
    .map(Number)
    .filter((line) => line > 0 && line <= count);
  return { source, breakpoints: [...new Set(lines)] };
}
