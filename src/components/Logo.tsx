import clsx from "clsx";

type LogoProps = { className?: string };

// The [■][ mark cut out of a solid accent tile whose corner pixels are
// notched away, drawn on an 18×18 pixel grid. Render it at a multiple of
// 18px (18, 36, 54…) so every block lands on whole screen pixels.
// Each entry is one rectangle: [x, y, width, height].

// Tile: two overlapping bars that leave each 1×1 corner empty.
const TILE: [number, number, number, number][] = [
  [1, 0, 16, 18],
  [0, 1, 18, 16],
];

// Mark: a short "[", the square core, a tall "]", then a tall "[" the same
// height as the "]".
const MARK: [number, number, number, number][] = [
  // short [
  [3, 8, 1, 6], [3, 8, 2, 1], [3, 13, 2, 1],
  // core
  [6, 10, 2, 2],
  // tall ]
  [10, 4, 1, 10], [9, 4, 2, 1], [9, 13, 2, 1],
  // tall [
  [13, 4, 1, 10], [13, 4, 2, 1], [13, 13, 2, 1],
];

// One path per colour instead of many <rect>s, so touching shapes never
// show anti-aliased seams between them.
const toPath = (rects: [number, number, number, number][]) =>
  rects.map(([x, y, w, h]) => `M${x} ${y}h${w}v${h}h-${w}z`).join("");

const TILE_PATH = toPath(TILE);
const MARK_PATH = toPath(MARK);

// The tile uses the accent and the mark uses the page background, so it
// follows the active theme and accent.
const Logo = ({ className }: LogoProps) => (
  <svg
    viewBox="0 0 18 18"
    shapeRendering="crispEdges"
    aria-hidden="true"
    className={clsx("block", className)}
  >
    <path d={TILE_PATH} className="fill-accent" />
    <path d={MARK_PATH} className="fill-surface-base" />
  </svg>
);

export default Logo;
