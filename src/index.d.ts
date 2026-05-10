/**
 * Chain information for a segment that belongs to a chained set of commands.
 */
export interface SegmentChain {
  /** Index of the first character of the chained set of segments. */
  start: number;
  /** Index of the first character after the chained set of segments. */
  end: number;
}

/**
 * A parsed SVG path segment.
 *
 * You can use `d.substring(segment.start, segment.end)` to get the raw string
 * representation of the segment, and `d.substring(segment.chain.start, segment.chain.end)`
 * to get the raw string of the chained set (if `chain` is present).
 */
export interface Segment {
  /** Index of the first character of the segment in the original path string. */
  start: number;
  /** Index of the first character after the segment in the original path string. */
  end: number;
  /**
   * Parameters of the segment.
   * The first element is always the command letter (e.g. `"M"`, `"l"`, `"z"`),
   * followed by the numeric parameters for that command.
   */
  params: [command: string, ...numbers: number[]];
  /**
   * If present, indicates that this segment is part of a chained set of segments
   * (e.g. `M5 6 7 8` is a chain of two `M` commands).
   */
  chain?: SegmentChain;
}

/**
 * Parse an SVG path data string into an array of segments.
 *
 * **Note:** This parser does not perform validation on the input data.
 * Ensure your paths contain only ASCII characters supported by the
 * [SVG 1.1 specification](https://www.w3.org/TR/SVG11/paths.html).
 *
 * @param d - The SVG path data string (e.g. `"M5 6 7 8l3 4z"`).
 * @returns An array of parsed {@link Segment} objects.
 *
 * @example
 * ```js
 * const parsePath = require("svg-path-segments");
 * const segments = parsePath("M5 6 7 8l3 4z");
 * // [
 * //   { start: 0, end: 4, params: ["M", 5, 6], chain: { start: 0, end: 8 } },
 * //   { start: 5, end: 8, params: ["M", 7, 8], chain: { start: 0, end: 8 } },
 * //   { start: 8, end: 12, params: ["l", 3, 4] },
 * //   { start: 12, end: 13, params: ["z"] },
 * // ]
 * ```
 */
declare function svgPathParse(d: string): Segment[];

export default svgPathParse;
