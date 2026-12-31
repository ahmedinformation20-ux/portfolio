/**
 * The A and the I of Ahmed Ibrahim on a 47 by 18 grid. Every edge is straight or at 45 degrees, so
 * each grid cell is either a full block or a half one. y points up.
 */
export type Point = [number, number];

/** One ring of a letter. The first is the outline; the others are taken out of it. */
export type Letter = Point[][];

const AOutline: Point[] = [[0, 0], [18, 18], [22, 18], [40, 0]];
/** The space between the legs, under the crossbar. It reaches the baseline, so the A has two feet. */
const AUnder: Point[] = [[4, 0], [9, 5], [31, 5], [36, 0]];
/** The counter above the crossbar. */
const ACounter: Point[] = [[13, 9], [27, 9], [20, 16]];
const IBar: Point[] = [[43, 0], [43, 18], [47, 18], [47, 0]];

export const A: Letter = [AOutline, AUnder, ACounter];
export const I: Letter = [IBar];

/** Every letter of the mark, left to right. The header, the opening and the icon all read this. */
export const letters: Letter[] = [A, I];

export const COLS = 47;
export const ROWS = 18;

/** The rings as one path, in the SVG's y-down coordinates. Fill it with the even-odd rule, or the counters fill in. */
export const markPath = letters
  .flat()
  .map((ring) => "M" + ring.map(([x, y]) => `${x} ${ROWS - y}`).join("L") + "Z")
  .join("");
