// One authored solution feeds the inline checker, offline guide and engine tests.
export function parseExercise(body) {
  const match = body
    .replace(/\r\n?/g, "\n")
    .trim()
    .match(/^([\s\S]+?)\n\/\/ Hint: ([^\n]+)\n\/\/ Solution\n([\s\S]+)$/);
  if (!match || match.slice(1).some((part) => !part.trim()))
    throw new Error(
      "An epsil-exercise needs starter code, // Hint: … and // Solution followed by code",
    );
  const [, source, hint, solution] = match;
  return { source: source.trimEnd(), hint: hint.trim(), solution };
}
