// The sticky header is 41px tall (h-10 + 1px border, see Header.tsx).
// Change it here and every full-screen section follows.
export const HEADER_HEIGHT = 41;

// One screen minus the header. `svh` is the small viewport height, so on phones
// it stays the same when the browser address bar slides in and out.
// `scroll-mt` keeps anchors like /#usr from hiding under the sticky header.
export const screenClass =
  "min-h-[calc(100svh-41px)] scroll-mt-[41px] snap-start";
