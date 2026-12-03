"use client";

import { useEffect, useRef } from "react";
import { GLOBE_LAND_MASK, GLOBE_POINT_COUNT } from "./globe-land";

/** A real, rotating dot-matrix Earth for the hero's left edge.
 *
 *  WHY this exists: the planet used to be painted into /hero-dark.png, so it
 *  could never move. A blurred glow spinning near it reads as nothing at all —
 *  the eye needs an edge to track. This draws the globe for real, so the
 *  rotation is legible.
 *
 *  How it reads as a sphere rather than a spinning disc:
 *   - points are spread by the golden angle, so density is even everywhere
 *     instead of bunching at the poles the way a lat/lon grid does;
 *   - the back hemisphere is culled, which is what actually produces a
 *     silhouette and makes continents disappear round the limb;
 *   - dot size and alpha fall off with depth, so the surface curves away.
 *
 *  Ocean dots are drawn dim under the bright land dots on purpose: for roughly
 *  a third of every turn the camera faces the empty Pacific, and a land-only
 *  globe visibly blinks out of existence at that moment.
 *
 *  Canvas rather than CSS/SVG: back-face culling and per-dot depth cueing are
 *  the whole illusion, and neither can be expressed as a CSS animation. Cost is
 *  one rAF frame of ~7k multiply-adds plus a dozen batched fills. */

/** Golden angle — the increment that makes a Fibonacci spiral even. */
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));

/** Axial tilt, radians. Earth's own 23.4 degrees reads as a mistake at hero
 *  scale (the north pole crowds the limb), so this is pulled back a little. */
const TILT = (18 * Math.PI) / 180;

/** Seconds per full rotation. Slow enough to feel planetary, fast enough that
 *  a visitor sees movement within a second or two of arriving. */
const SECONDS_PER_TURN = 42;

/** Depth is quantised into this many bands so every dot in a band shares one
 *  fillStyle — 2 colours x 7 bands = 14 fills per frame instead of ~3,600
 *  state changes. */
const DEPTH_BANDS = 7;

type Sphere = {
  /** Unit-sphere coordinates, flattened as x,y,z triples. */
  xyz: Float32Array;
  /** 1 where the point is on land. */
  land: Uint8Array;
};

/** Decode the packed mask and lay out the point spiral. Pure function of the
 *  constants, so the server and the client always agree. */
function buildSphere(): Sphere {
  const n = GLOBE_POINT_COUNT;
  const xyz = new Float32Array(n * 3);
  const land = new Uint8Array(n);

  const bytes = atob(GLOBE_LAND_MASK);
  for (let i = 0; i < n; i++) {
    land[i] = (bytes.charCodeAt(i >> 3) >> (7 - (i & 7))) & 1;
  }

  for (let i = 0; i < n; i++) {
    // y walks the poles linearly; the matching radius keeps every point on the
    // unit sphere, which is what makes the spacing even.
    const y = 1 - (i / (n - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = GOLDEN_ANGLE * i;
    xyz[i * 3] = Math.cos(theta) * r;
    xyz[i * 3 + 1] = y;
    xyz[i * 3 + 2] = Math.sin(theta) * r;
  }

  return { xyz, land };
}

/** Dot inks per theme. Land carries the brand; ocean is a whisper that exists
 *  only to hold the sphere's shape. */
const INK = {
  // Mint rather than the raw brand green: #188bf6 at 2px on pure black reads as
  // a dim smudge, and the continents have to be the first thing the eye lands on.
  dark: { land: "79, 168, 250", ocean: "125, 211, 200", landMax: 1, oceanMax: 0.2 },
  light: { land: "21, 94, 239", ocean: "15, 23, 42", landMax: 0.9, oceanMax: 0.16 },
};

export default function HeroGlobe({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const { xyz, land } = buildSphere();
    const n = GLOBE_POINT_COUNT;

    // Reused across frames so a 60fps loop allocates nothing.
    const bandX: Float32Array[] = [];
    const bandY: Float32Array[] = [];
    const bandR: Float32Array[] = [];
    const bandCount = new Int32Array(DEPTH_BANDS * 2);
    for (let b = 0; b < DEPTH_BANDS * 2; b++) {
      bandX.push(new Float32Array(n));
      bandY.push(new Float32Array(n));
      bandR.push(new Float32Array(n));
    }

    let ink = INK.dark;
    const readTheme = () => {
      ink = document.documentElement.dataset.theme === "light" ? INK.light : INK.dark;
    };
    readTheme();

    let width = 0;
    let height = 0;
    let radius = 0;
    let dotScale = 1;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      // Cap DPR at 2: a 3x buffer triples fill cost for no visible gain on dots
      // this small.
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Leave a margin so the atmospheric rim behind the canvas isn't clipped.
      radius = (Math.min(width, height) / 2) * 0.94;
      // Dots grow with the globe so the matrix looks the same at every size.
      dotScale = radius / 300;
    };

    const draw = (rotation: number) => {
      ctx.clearRect(0, 0, width, height);
      if (!radius) return;

      const cx = width / 2;
      const cy = height / 2;
      const cosR = Math.cos(rotation);
      const sinR = Math.sin(rotation);
      const cosT = Math.cos(TILT);
      const sinT = Math.sin(TILT);

      bandCount.fill(0);

      for (let i = 0; i < n; i++) {
        const x0 = xyz[i * 3];
        const y0 = xyz[i * 3 + 1];
        const z0 = xyz[i * 3 + 2];

        // Spin about the polar axis, then tip the axis toward the viewer.
        const x = x0 * cosR + z0 * sinR;
        const zr = z0 * cosR - x0 * sinR;
        const y = y0 * cosT - zr * sinT;
        const z = y0 * sinT + zr * cosT;

        // The far hemisphere is behind the sphere's own body.
        if (z <= 0.02) continue;

        // z doubles as the depth cue: 1 at the sub-viewer point, 0 at the limb.
        let band = (z * DEPTH_BANDS) | 0;
        if (band >= DEPTH_BANDS) band = DEPTH_BANDS - 1;
        const slot = land[i] ? band + DEPTH_BANDS : band;
        const k = bandCount[slot]++;

        bandX[slot][k] = cx + x * radius;
        bandY[slot][k] = cy - y * radius;
        // Land sits fractionally proud of the ocean so continents read first.
        bandR[slot][k] = (land[i] ? 1.5 : 0.85) * dotScale * (0.6 + z * 0.4);
      }

      for (let slot = 0; slot < DEPTH_BANDS * 2; slot++) {
        const count = bandCount[slot];
        if (!count) continue;
        const isLand = slot >= DEPTH_BANDS;
        const band = isLand ? slot - DEPTH_BANDS : slot;
        // Mid-band depth, eased so the limb fades rather than cutting off.
        const depth = (band + 0.5) / DEPTH_BANDS;
        const max = isLand ? ink.landMax : ink.oceanMax;
        const alpha = max * (isLand ? 0.4 + 0.6 * depth : 0.25 + 0.75 * depth * depth);

        ctx.fillStyle = `rgba(${isLand ? ink.land : ink.ocean}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        const xs = bandX[slot];
        const ys = bandY[slot];
        const rs = bandR[slot];
        for (let k = 0; k < count; k++) {
          const r = rs[k];
          // Squares, not arcs: at 1-3px the shapes are indistinguishable and
          // rect() is several times cheaper than arc() across thousands of dots.
          ctx.rect(xs[k] - r, ys[k] - r, r * 2, r * 2);
        }
        ctx.fill();
      }
    };

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    let start = 0;

    const frame = (now: number) => {
      if (!start) start = now;
      const turns = (now - start) / 1000 / SECONDS_PER_TURN;
      draw(turns * Math.PI * 2);
      raf = requestAnimationFrame(frame);
    };

    const stop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    const run = () => {
      stop();
      resize();
      if (reduceMotion.matches) {
        // Still a globe, just not a moving one — parked where the Atlantic and
        // both flanking continents are in view.
        start = 0;
        draw(-0.5);
        return;
      }
      raf = requestAnimationFrame(frame);
    };

    run();

    const observer = new ResizeObserver(() => {
      resize();
      if (reduceMotion.matches) draw(-0.5);
    });
    observer.observe(canvas);

    const themeWatcher = new MutationObserver(() => {
      readTheme();
      if (reduceMotion.matches) draw(-0.5);
    });
    themeWatcher.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    reduceMotion.addEventListener("change", run);

    // Pause off-screen: the hero scrolls away and there is no reason to keep
    // painting a globe nobody can see.
    const visibility = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!raf && !reduceMotion.matches) {
            start = 0;
            raf = requestAnimationFrame(frame);
          }
        } else {
          stop();
        }
      },
      { threshold: 0 }
    );
    visibility.observe(canvas);

    return () => {
      stop();
      observer.disconnect();
      themeWatcher.disconnect();
      visibility.disconnect();
      reduceMotion.removeEventListener("change", run);
    };
  }, []);

  return (
    <div
      id="gw-hero-globe"
      aria-hidden="true"
      className={`pointer-events-none absolute ${className}`}
    >
      {/* Atmospheric rim behind the dots: a brand halo hugging the silhouette,
          so the sphere sits in space instead of floating as loose confetti. */}
      <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_50%,transparent_58%,rgba(24,139,246,0.16)_72%,rgba(24,139,246,0.05)_82%,transparent_92%)]" />
      {/* Inner shading: the limb darkens, which is the cheapest possible read
          of a lit sphere. */}
      <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_34%_32%,rgba(24,139,246,0.10)_0%,transparent_46%)]" />
      <canvas ref={canvasRef} className="relative h-full w-full" />
    </div>
  );
}
