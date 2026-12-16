import clsx from "clsx";

type LogoProps = { className?: string };

const TILE: [number, number, number, number][] = [
  [1, 0, 16, 18],
  [0, 1, 18, 16],
];

const MARK: [number, number, number, number][] = [
  // d: open bowl
  [2, 7, 2, 8], [2, 7, 3, 2], [2, 13, 3, 2],
  // d: core
  [5, 10, 2, 2],
  // d: stem with a bottom serif
  [8, 3, 2, 12], [7, 13, 3, 2],
  // L: stem and foot
  [12, 3, 2, 12], [12, 13, 4, 2],
];

const toPath = (rects: [number, number, number, number][]) =>
  rects.map(([x, y, w, h]) => `M${x} ${y}h${w}v${h}h-${w}z`).join("");

const TILE_PATH = toPath(TILE);
const MARK_PATH = toPath(MARK);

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
