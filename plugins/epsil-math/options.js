// The options of the two typesetters, static.js and render.js.
export const FONT = "Latin Modern Math";

// The size of the math relative to the text around it. Digits and capitals are
// then about as tall as those of Inter; Tycho's default, 1.21, is for the
// smaller letters of a font such as Times.
export const SCALE = 1.1;

// An inline formula narrower than this stays on one line, in em of the text.
export const MIN_BREAK_WIDTH = 10;

// The same in a table, where a wide formula makes its column wide.
export const MIN_BREAK_WIDTH_IN_TABLE = 4;
