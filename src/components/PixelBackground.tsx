"use client";

import { useEffect, useRef } from "react";

// Pixel Square Ripples background.
// Pixel "drops" expand into crisp square rings on a grid.
// Each ring steps through a few discrete brightness levels as it grows and fades.
// Every time a ripple restarts, it pops out at a new random spot.

// ---------- tuning: change these to adjust the look ----------
const RIPPLE_COUNT = 10; // how many ripples are on screen (they start evenly staggered in time)
const CELL = 10; // grid cell size in px (smaller = finer pixels)
const SQUARE_GAP = 2; // gap in px between neighbouring squares (0 = solid blocks)
const LOOP_SECONDS = 5; // how long one ripple takes to grow and fade (bigger = slower)
const MAX_RADIUS = 30; // how many cells a ripple grows before it restarts
const RING_LEVELS = [0.85, 0.5, 0.3, 0.16]; // brightness of the leading ring, then the rings behind it
const FADE_OUT = 2; // how much a ripple dims by the end of its growth (0 = no fade, 1 = fades away)
const STEP_FPS = 60; // how many times per second the rings step forward (lower = choppier, more retro)

// Random positions stay inside this margin (as a fraction of the canvas), so ripples don't start on the very edge
const EDGE_MARGIN = 0.02;
// New ripples try to stay at least this far (fraction of the canvas) from other active ripples
const MIN_DISTANCE = 0.6;
const PLACEMENT_TRIES = 12; // how many random spots to try before settling for the best one

// Clear zone behind the CTA content (badge, wordmark, text and buttons),
// so the ripples are never visible through the content.
// The content marks itself with data-cta-content in Cta.tsx; the canvas measures it.
const CLEAR_PADDING = 20; // extra fully clear space (px) around the content
const FEATHER = 56; // width (px) of the soft fade from clear back to full brightness
// ------------------------------------------------------------

// One ripple slot: where it is (fractions of the canvas) and which cycle it is on
type Ripple = { x: number; y: number; cycle: number };

// A random fraction between EDGE_MARGIN and 1 - EDGE_MARGIN
const randomFraction = () => EDGE_MARGIN + Math.random() * (1 - 2 * EDGE_MARGIN);

const PixelBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let dpr = 1;
    let frame = 0;
    // The clear zone, in canvas pixels: fully clear inside, fading out across FEATHER
    let clearZone: { left: number; top: number; right: number; bottom: number } | null = null;
    let lastDraw = 0;
    let startTime = 0;

    // Read the current theme's accent colour, so theme switches recolour the ripples
    const readAccent = () =>
      getComputedStyle(document.body).getPropertyValue("--color-accent").trim() || "#c3e88d";
    let accent = readAccent();

    // Pick a new random spot for ripple `index`, trying to keep away from the other ripples
    const ripples: Ripple[] = [];
    const placeRipple = (index: number) => {
      let best = { x: randomFraction(), y: randomFraction() };
      let bestGap = -1;
      for (let attempt = 0; attempt < PLACEMENT_TRIES; attempt++) {
        const x = randomFraction();
        const y = randomFraction();
        // don't start a ripple behind the CTA content
        if (visibility(x * width, y * height) < 1) continue;
        // distance to the nearest other ripple
        let gap = Infinity;
        ripples.forEach((other, i) => {
          if (i === index) return;
          gap = Math.min(gap, Math.hypot(other.x - x, other.y - y));
        });
        if (gap >= MIN_DISTANCE) return { x, y };
        if (gap > bestGap) {
          bestGap = gap;
          best = { x, y };
        }
      }
      return best; // nothing far enough found, use the most spread-out try
    };

    // Size the canvas to its own container (the CTA section)
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      cols = Math.ceil(width / CELL);
      rows = Math.ceil(height / CELL);
      measureClearZone();
    };

    // Find the CTA content inside the same section and store its box, padded
    const measureClearZone = () => {
      const content = canvas.parentElement?.querySelector<HTMLElement>("[data-cta-content]");
      if (!content) {
        clearZone = null;
        return;
      }
      const canvasBox = canvas.getBoundingClientRect();
      // The wrapper is full width, so measure the visible pieces instead:
      // the badge and buttons (links), the wordmark (svg), the name and the bio.
      const pieces = content.querySelectorAll("a, svg, h1, p");
      let left = Infinity, top = Infinity, right = -Infinity, bottom = -Infinity;
      pieces.forEach((piece) => {
        const box = piece.getBoundingClientRect();
        left = Math.min(left, box.left);
        top = Math.min(top, box.top);
        right = Math.max(right, box.right);
        bottom = Math.max(bottom, box.bottom);
      });
      if (!Number.isFinite(left)) return;
      clearZone = {
        left: left - canvasBox.left - CLEAR_PADDING,
        top: top - canvasBox.top - CLEAR_PADDING,
        right: right - canvasBox.left + CLEAR_PADDING,
        bottom: bottom - canvasBox.top + CLEAR_PADDING,
      };
    };

    // How visible a pixel at (x, y) is: 0 inside the clear zone, rising smoothly to 1 across the feather
    const visibility = (x: number, y: number) => {
      if (!clearZone) return 1;
      const dx = Math.max(clearZone.left - x, 0, x - clearZone.right);
      const dy = Math.max(clearZone.top - y, 0, y - clearZone.bottom);
      const distance = Math.hypot(dx, dy);
      const t = Math.min(1, distance / FEATHER);
      return t * t * (3 - 2 * t); // smoothstep
    };

    // elapsed: seconds since the animation started
    const draw = (elapsed: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = accent;

      // For every cell, remember the brightest ring that covers it
      const brightness = new Float32Array(cols * rows);

      ripples.forEach((ripple, index) => {
        // Stagger: ripple i starts i / RIPPLE_COUNT of a cycle later
        const progress = elapsed / LOOP_SECONDS + index / RIPPLE_COUNT;
        const cycle = Math.floor(progress);
        const t = progress - cycle; // 0..1 position within this ripple's cycle

        // A new cycle means the ripple restarts: give it a fresh random spot
        if (cycle !== ripple.cycle) {
          ripple.cycle = cycle;
          const spot = placeRipple(index);
          ripple.x = spot.x;
          ripple.y = spot.y;
        }

        // Snap the ripple to a grid cell
        const cx = Math.round((ripple.x * width) / CELL - 0.5);
        const cy = Math.round((ripple.y * height) / CELL - 0.5);
        const radius = Math.floor(t * (MAX_RADIUS + 1)); // grows 0 .. MAX_RADIUS in steps

        // Draw the leading ring and up to 3 rings behind it
        for (let age = 0; age < RING_LEVELS.length; age++) {
          const r = radius - age;
          if (r < 0) break;
          const level = RING_LEVELS[age] * (1 - FADE_OUT * t);

          // Walk the outline of the square whose cells are exactly r steps away (Chebyshev distance)
          const light = (col: number, row: number) => {
            if (col < 0 || row < 0 || col >= cols || row >= rows) return;
            const i = row * cols + col;
            if (level > brightness[i]) brightness[i] = level;
          };
          if (r === 0) {
            light(cx, cy);
            continue;
          }
          for (let i = -r; i <= r; i++) {
            light(cx + i, cy - r); // top edge
            light(cx + i, cy + r); // bottom edge
            light(cx - r, cy + i); // left edge
            light(cx + r, cy + i); // right edge
          }
        }
      });

      // Paint the squares
      const size = CELL - SQUARE_GAP;
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const level = brightness[row * cols + col];
          if (level <= 0) continue;
          // Fade the square out as it gets closer to the CTA content, and skip it when fully clear
          const alpha = level * visibility((col + 0.5) * CELL, (row + 0.5) * CELL);
          if (alpha < 0.01) continue;
          ctx.globalAlpha = alpha;
          ctx.fillRect(col * CELL, row * CELL, size, size);
        }
      }
      ctx.globalAlpha = 1;
    };

    const elapsedAt = (time: number) => (time - startTime) / 1000;

    // Step the animation forward at STEP_FPS
    const loop = (time: number) => {
      frame = requestAnimationFrame(loop);
      if (time - lastDraw < 1000 / STEP_FPS) return;
      lastDraw = time;
      draw(elapsedAt(time));
    };

    const redraw = () => {
      resize();
      // With reduced motion the ripples never restart, so the still frame stays put
      draw(reducedMotion ? 0 : elapsedAt(lastDraw || startTime));
    };

    // Redraw in the new accent colour when the theme or accent changes
    const observer = new MutationObserver(() => {
      accent = readAccent();
      draw(reducedMotion ? 0 : elapsedAt(lastDraw || startTime));
    });
    // next-themes puts the theme class on <html>; the accent may be set on either
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "style", "data-theme"],
    });
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ["class", "style", "data-theme"],
    });

    // Create the ripple slots with random starting positions
    for (let i = 0; i < RIPPLE_COUNT; i++) {
      ripples.push({ ...placeRipple(i), cycle: 0 });
    }

    resize();
    startTime = performance.now();
    draw(0); // reduced motion: one still frame of the ripples at their starting spots
    if (!reducedMotion) frame = requestAnimationFrame(loop);

    // Redraw whenever the CTA section changes size
    const resizeObserver = new ResizeObserver(redraw);
    resizeObserver.observe(canvas);
    // the content can change size too (fonts loading, screen rotation)
    const content = canvas.parentElement?.querySelector<HTMLElement>("[data-cta-content]");
    if (content) resizeObserver.observe(content);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
    />
  );
};

export default PixelBackground;
