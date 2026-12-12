"use client";

import { useEffect, useRef } from "react";

// Pixel Square Ripples background.
// Pixel "drops" expand into crisp square rings on a grid, stepping through
// a few brightness levels as they grow and fade. Each restart picks a new spot.

// ---------- tuning ----------
const RIPPLE_COUNT = 10;
const CELL = 10;
const SQUARE_GAP = 2;
const LOOP_SECONDS = 5;
const MAX_RADIUS = 30;
const RING_LEVELS = [0.85, 0.5, 0.3, 0.16];
const FADE_OUT = 2;
const STEP_FPS = 60;

const EDGE_MARGIN = 0.02;
const MIN_DISTANCE = 0.6;
const PLACEMENT_TRIES = 12;

// Clear zone behind the CTA content (marked with data-cta-content)
const CLEAR_PADDING = 20;
const FEATHER = 56;
// ----------------------------

type Ripple = { x: number; y: number; cycle: number };

const randomFraction = () => EDGE_MARGIN + Math.random() * (1 - 2 * EDGE_MARGIN);
const smoothstep = (t: number) => t * t * (3 - 2 * t);

const PixelBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const squareSize = CELL - SQUARE_GAP;
    const attrOptions = { attributes: true, attributeFilter: ["class", "style", "data-theme"] };

    let width = 0, height = 0, cols = 0, rows = 0, dpr = 1;
    let visibility = new Float32Array(0); // per cell: 0 = behind CTA content, 1 = fully visible
    let brightness = new Float32Array(0); // per cell: brightest ring covering it this frame (visibility pre-folded)

    // Dirty-list double buffer — only the cells actually lit are tracked,
    // so draw() touches O(lit_cells) ≈ 4k instead of O(cols*rows) ≈ 20k per frame.
    let litCol = new Uint16Array(0);
    let litRow = new Uint16Array(0);
    let litCount = 0;
    let prevCol = new Uint16Array(0);
    let prevRow = new Uint16Array(0);
    let prevCount = 0;

    let frame = 0;
    let lastStep = -1;
    let elapsed = 0; // seconds, quantised to STEP_FPS
    const startTime = performance.now();
    const ripples: Ripple[] = [];

    const readAccent = () =>
      getComputedStyle(document.body).getPropertyValue("--color-accent").trim() || "#c3e88d";
    let accent = readAccent();

    // Grid cell under a point given as fractions of the canvas
    const cellOf = (fx: number, fy: number) => ({
      col: Math.min(cols - 1, Math.max(0, Math.round((fx * width) / CELL - 0.5))),
      row: Math.min(rows - 1, Math.max(0, Math.round((fy * height) / CELL - 0.5))),
    });

    // Pick a new spot for ripple `index`, away from the CTA and the other ripples
    const placeRipple = (index: number) => {
      let best = { x: randomFraction(), y: randomFraction() };
      let bestGap = -1;
      for (let attempt = 0; attempt < PLACEMENT_TRIES; attempt++) {
        const x = randomFraction();
        const y = randomFraction();
        const { col, row } = cellOf(x, y);
        if (visibility[row * cols + col] < 1) continue;
        let gap = Infinity;
        for (let i = 0; i < ripples.length; i++) {
          if (i !== index) gap = Math.min(gap, Math.hypot(ripples[i].x - x, ripples[i].y - y));
        }
        if (gap >= MIN_DISTANCE) return { x, y };
        if (gap > bestGap) {
          bestGap = gap;
          best = { x, y };
        }
      }
      return best;
    };

    // Per-cell visibility: 0 inside the padded CTA box, smoothly rising to 1 across FEATHER
    const buildVisibility = () => {
      visibility.fill(1);
      const content = canvas.parentElement?.querySelector<HTMLElement>("[data-cta-content]");
      if (!content) return;

      const canvasBox = canvas.getBoundingClientRect();
      let left = Infinity, top = Infinity, right = -Infinity, bottom = -Infinity;
      content.querySelectorAll("a, svg, h1, p").forEach((el) => {
        const box = el.getBoundingClientRect();
        left = Math.min(left, box.left);
        top = Math.min(top, box.top);
        right = Math.max(right, box.right);
        bottom = Math.max(bottom, box.bottom);
      });
      if (!Number.isFinite(left)) return;

      left += -canvasBox.left - CLEAR_PADDING;
      right += -canvasBox.left + CLEAR_PADDING;
      top += -canvasBox.top - CLEAR_PADDING;
      bottom += -canvasBox.top + CLEAR_PADDING;

      for (let row = 0; row < rows; row++) {
        const y = (row + 0.5) * CELL;
        const dy = Math.max(top - y, 0, y - bottom);
        for (let col = 0; col < cols; col++) {
          const x = (col + 0.5) * CELL;
          const dx = Math.max(left - x, 0, x - right);
          visibility[row * cols + col] = smoothstep(Math.min(1, Math.hypot(dx, dy) / FEATHER));
        }
      }
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      cols = Math.ceil(width / CELL);
      rows = Math.ceil(height / CELL);
      const maxCells = cols * rows;
      visibility = new Float32Array(maxCells);
      brightness = new Float32Array(maxCells);
      litCol = new Uint16Array(maxCells);
      litRow = new Uint16Array(maxCells);
      prevCol = new Uint16Array(maxCells);
      prevRow = new Uint16Array(maxCells);
      litCount = 0;
      prevCount = 0;
      buildVisibility();
    };

    // Fold visibility at write time — the render loop reads brightness directly with no multiply.
    // Tracks newly lit cells in the dirty list so the render loop skips unlit cells entirely.
    const light = (col: number, row: number, level: number) => {
      if (col < 0 || row < 0 || col >= cols || row >= rows) return;
      const i = row * cols + col;
      const eff = level * visibility[i];
      if (eff < 0.01) return;
      if (eff > brightness[i]) {
        if (brightness[i] < 0.005) {
          // First time this cell is lit this frame — add to dirty list
          litCol[litCount] = col;
          litRow[litCount] = row;
          litCount++;
        }
        brightness[i] = eff;
      }
    };

    // Pre-clip ring iterations to canvas bounds so off-canvas cells never reach light().
    // Corners are covered by the top/bottom rows; side columns skip them (jLo = -r+1).
    const lightRing = (cx: number, cy: number, r: number, level: number) => {
      if (r === 0) { light(cx, cy, level); return; }

      const iLo = Math.max(-r, -cx);
      const iHi = Math.min(r, cols - 1 - cx);
      const rTop = cy - r;
      const rBot = cy + r;

      if (rTop >= 0 && rTop < rows)
        for (let i = iLo; i <= iHi; i++) light(cx + i, rTop, level);
      if (rBot >= 0 && rBot < rows)
        for (let i = iLo; i <= iHi; i++) light(cx + i, rBot, level);

      const jLo = Math.max(-r + 1, -cy);
      const jHi = Math.min(r - 1, rows - 1 - cy);
      const cLeft = cx - r;
      const cRight = cx + r;

      if (cLeft >= 0 && cLeft < cols)
        for (let j = jLo; j <= jHi; j++) light(cLeft, cy + j, level);
      if (cRight >= 0 && cRight < cols)
        for (let j = jLo; j <= jHi; j++) light(cRight, cy + j, level);
    };

    const draw = (time: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = accent;

      // Reset brightness only for cells that were lit last frame, not the whole array
      for (let k = 0; k < prevCount; k++) {
        brightness[prevRow[k] * cols + prevCol[k]] = 0;
      }
      litCount = 0;

      ripples.forEach((ripple, index) => {
        const progress = time / LOOP_SECONDS + index / RIPPLE_COUNT;
        const cycle = Math.floor(progress);
        const t = progress - cycle;

        if (cycle !== ripple.cycle) {
          ripple.cycle = cycle;
          Object.assign(ripple, placeRipple(index));
        }

        const { col: cx, row: cy } = cellOf(ripple.x, ripple.y);
        const radius = Math.floor(t * (MAX_RADIUS + 1));

        for (let age = 0; age < RING_LEVELS.length; age++) {
          const r = radius - age;
          const level = RING_LEVELS[age] * (1 - FADE_OUT * t);
          if (r < 0 || level <= 0) break; // older rings are only dimmer
          lightRing(cx, cy, r, level);
        }
      });

      // Render only the cells in the dirty list — skip the full cols*rows scan
      for (let k = 0; k < litCount; k++) {
        const col = litCol[k];
        const row = litRow[k];
        ctx.globalAlpha = brightness[row * cols + col];
        ctx.fillRect(col * CELL, row * CELL, squareSize, squareSize);
      }
      ctx.globalAlpha = 1;

      // Swap dirty-list buffers: prev ← current, current ← (now-empty) prev
      const tc = prevCol; prevCol = litCol; litCol = tc;
      const tr = prevRow; prevRow = litRow; litRow = tr;
      prevCount = litCount;
    };

    // Advance only when the quantised step changes (steady STEP_FPS, no jitter skips)
    const loop = (now: number) => {
      frame = requestAnimationFrame(loop);
      const step = Math.floor((Math.max(0, now - startTime) / 1000) * STEP_FPS);
      if (step === lastStep) return;
      lastStep = step;
      elapsed = step / STEP_FPS;
      draw(elapsed);
    };

    // Setup: size first, so placement can see the canvas and the clear zone
    resize();
    for (let i = 0; i < RIPPLE_COUNT; i++) {
      ripples.push({ ...placeRipple(i), cycle: 0 });
    }
    draw(0);

    // Recolour when the theme changes (the loop picks it up; reduced motion needs a manual redraw)
    const themeObserver = new MutationObserver(() => {
      accent = readAccent();
      if (reducedMotion) draw(0);
    });
    themeObserver.observe(document.documentElement, attrOptions);
    themeObserver.observe(document.body, attrOptions);

    // Re-measure when the section or the content changes size
    const resizeObserver = new ResizeObserver(() => {
      resize();
      draw(reducedMotion ? 0 : elapsed);
    });
    resizeObserver.observe(canvas);
    const content = canvas.parentElement?.querySelector<HTMLElement>("[data-cta-content]");
    if (content) resizeObserver.observe(content);

    // Only animate while visible
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting && !reducedMotion) frame = requestAnimationFrame(loop);
    });
    visibilityObserver.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      themeObserver.disconnect();
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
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