"use client";

import { useEffect, useRef } from "react";

type Rgb = [number, number, number];
type Segment = { text: string; weight: number; mark: boolean };

const SEGMENTS: Segment[] = [
  { text: "grow", weight: 500, mark: false },
  { text: "x", weight: 700, mark: true },
  { text: ".studio", weight: 500, mark: false },
];

const WHITE: Rgb = [255, 255, 255];
const MARK_FROM: Rgb = [55, 202, 55];
const MARK_TO: Rgb = [35, 143, 35];
const HOT: Rgb = [127, 240, 255];
const HOT_MARK: Rgb = [170, 255, 170];
const HEAT_STEPS = 8;

const GRID_BG = {
  backgroundImage:
    "linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)",
  backgroundSize: "40px 40px",
};

const mix = (a: Rgb, b: Rgb, t: number) =>
  `rgb(${Math.round(a[0] + (b[0] - a[0]) * t)} ${Math.round(a[1] + (b[1] - a[1]) * t)} ${Math.round(a[2] + (b[2] - a[2]) * t)})`;

/** "growx.studio" rendered as a dot matrix; dots scatter from the pointer and
 *  spring back, heating towards cyan while displaced. */
function DotWordmark() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!wrap || !canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const heatPlain = Array.from({ length: HEAT_STEPS }, (_, i) => mix(WHITE, HOT, (i + 1) / HEAT_STEPS));
    const heatMark = Array.from({ length: HEAT_STEPS }, (_, i) => mix(MARK_FROM, HOT_MARK, (i + 1) / HEAT_STEPS));

    let count = 0;
    let homeX = new Float32Array(0);
    let homeY = new Float32Array(0);
    let posX = new Float32Array(0);
    let posY = new Float32Array(0);
    let velX = new Float32Array(0);
    let velY = new Float32Array(0);
    let isMark = new Uint8Array(0);
    let width = 0;
    let height = 0;
    let radius = 110;
    let dot = 2;
    let markFill: CanvasGradient | null = null;
    const pointer = { x: -1e5, y: -1e5 };
    let frame = 0;
    let visible = false;
    let settled = true;
    let disposed = false;
    let resizeTimer = 0;

    const layout = () => {
      const style = getComputedStyle(wrap);
      const fontSize = parseFloat(style.fontSize);
      if (!fontSize) return;
      const family = style.fontFamily;
      const probe = document.createElement("canvas").getContext("2d");
      if (!probe) return;

      const setFont = (c: CanvasRenderingContext2D, weight: number, size: number) => {
        c.font = `${weight} ${size}px ${family}`;
        if ("letterSpacing" in c) c.letterSpacing = `${-0.04 * size}px`;
      };

      const metrics = SEGMENTS.map((s) => {
        setFont(probe, s.weight, 100);
        return probe.measureText(s.text);
      });
      const offsets: number[] = [];
      let run = 0;
      metrics.forEach((m, i) => {
        offsets.push(run + m.actualBoundingBoxLeft);
        run += m.actualBoundingBoxLeft + m.actualBoundingBoxRight + (i < metrics.length - 1 ? 2 : 0);
      });

      const scale = fontSize / 100;
      width = Math.ceil(run * scale);
      const ascent = Math.max(...metrics.map((m) => m.actualBoundingBoxAscent)) * scale;
      height = Math.ceil(ascent + Math.max(...metrics.map((m) => m.actualBoundingBoxDescent)) * scale) + 2;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      radius = Math.max(40, 0.5 * fontSize);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const masks = SEGMENTS.map((s, i) => {
        const off = document.createElement("canvas");
        off.width = width;
        off.height = height;
        const oc = off.getContext("2d", { willReadFrequently: true });
        if (!oc) return new Uint8ClampedArray(0);
        setFont(oc, s.weight, 100 * scale);
        oc.textBaseline = "alphabetic";
        oc.fillText(s.text, offsets[i] * scale, ascent + 1);
        return oc.getImageData(0, 0, width, height).data;
      });

      const step = fontSize < 90 ? 2 : fontSize < 160 ? 3 : 4;
      dot = 0.58 * step;
      const xs: number[] = [];
      const ys: number[] = [];
      const marks: number[] = [];
      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          const alpha = (y * width + x) * 4 + 3;
          const seg = masks.findIndex((m) => m[alpha] > 128);
          if (seg >= 0) {
            xs.push(x);
            ys.push(y);
            marks.push(SEGMENTS[seg].mark ? 1 : 0);
          }
        }
      }
      count = xs.length;
      homeX = Float32Array.from(xs);
      homeY = Float32Array.from(ys);
      posX = Float32Array.from(xs);
      posY = Float32Array.from(ys);
      velX = new Float32Array(count);
      velY = new Float32Array(count);
      isMark = Uint8Array.from(marks);

      const mi = SEGMENTS.findIndex((s) => s.mark);
      const x0 = offsets[mi] * scale;
      const x1 = x0 + (metrics[mi].actualBoundingBoxLeft + metrics[mi].actualBoundingBoxRight) * scale;
      markFill = ctx.createLinearGradient(x0, 0, x1, height);
      markFill.addColorStop(0, `rgb(${MARK_FROM.join(" ")})`);
      markFill.addColorStop(1, `rgb(${MARK_TO.join(" ")})`);
    };

    const draw = () => {
      frame = 0;
      ctx.clearRect(0, 0, width, height);
      const rect = canvas.getBoundingClientRect();
      const px = pointer.x - rect.left;
      const py = pointer.y - rect.top;
      let moving = false;
      const heat = new Uint8Array(count);

      for (let i = 0; i < count; i++) {
        if (!reduced) {
          const dx = posX[i] - px;
          const dy = posY[i] - py;
          const dist = Math.hypot(dx, dy) || 1;
          if (dist < radius) {
            const f = 1 - dist / radius;
            const nx = dx / dist;
            const ny = dy / dist;
            velX[i] += (2.4 * nx - 1.6 * ny) * f;
            velY[i] += (2.4 * ny + 1.6 * nx) * f;
          }
          velX[i] = (velX[i] + (homeX[i] - posX[i]) * 0.065) * 0.82;
          velY[i] = (velY[i] + (homeY[i] - posY[i]) * 0.065) * 0.82;
          posX[i] += velX[i];
          posY[i] += velY[i];
        }
        const off = Math.hypot(posX[i] - homeX[i], posY[i] - homeY[i]);
        if (off > 0.3) moving = true;
        heat[i] = off < 0.9 ? 0 : Math.min(HEAT_STEPS, Math.ceil((off / 18) * HEAT_STEPS));
      }

      ctx.fillStyle = "rgba(255, 255, 255, 0.92)";
      for (let i = 0; i < count; i++) if (heat[i] === 0 && isMark[i] === 0) ctx.fillRect(posX[i], posY[i], dot, dot);
      if (markFill) ctx.fillStyle = markFill;
      for (let i = 0; i < count; i++) if (heat[i] === 0 && isMark[i] === 1) ctx.fillRect(posX[i], posY[i], dot, dot);
      for (let h = 1; h <= HEAT_STEPS; h++) {
        const grow = (h / HEAT_STEPS) * 1.2;
        for (let m = 0; m < 2; m++) {
          ctx.fillStyle = (m === 0 ? heatPlain : heatMark)[h - 1];
          for (let i = 0; i < count; i++) {
            if (heat[i] === h && isMark[i] === m) ctx.fillRect(posX[i], posY[i], dot + grow, dot + grow);
          }
        }
      }

      settled = !moving;
      const near = px > -radius && py > -radius && px < width + radius && py < height + radius;
      if (visible && !reduced && (moving || near)) frame = requestAnimationFrame(draw);
    };

    const schedule = () => {
      if (!frame && visible) frame = requestAnimationFrame(draw);
    };
    const onPointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      if (!visible) return;
      const r = canvas.getBoundingClientRect();
      const pad = radius + 10;
      const inside =
        e.clientX > r.left - pad && e.clientX < r.right + pad && e.clientY > r.top - pad && e.clientY < r.bottom + pad;
      if (inside || !settled) schedule();
    };
    const onPointerLeave = () => {
      pointer.x = pointer.y = -1e5;
      schedule();
    };
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        cancelAnimationFrame(frame);
        frame = 0;
        layout();
        draw();
      }, 150);
    };

    if (!reduced) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onPointerLeave);
      window.addEventListener("scroll", schedule, { passive: true });
    }
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    io.observe(wrap);
    window.addEventListener("resize", onResize);
    document.fonts.ready.then(() => {
      if (disposed) return;
      layout();
      draw();
    });

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      window.clearTimeout(resizeTimer);
      io.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="relative z-10 flex justify-center font-wordmark text-[clamp(40px,13.5vw,200px)] leading-none"
    >
      <canvas ref={canvasRef} className="block" />
    </div>
  );
}

/** Fixed layer revealed beneath the footer. Publishes --footer-reveal-h so the
 *  footer's bottom margin uncovers the wordmark with its top 15% tucked under. */
export default function FooterReveal({ id, tagline }: { id: string; tagline: string }) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = section?.querySelector("canvas");
    if (!section || !canvas) return;
    const root = document.documentElement;
    const measure = () => {
      const s = section.getBoundingClientRect();
      const c = canvas.getBoundingClientRect();
      if (!c.height) return;
      root.style.setProperty("--footer-reveal-h", `${Math.round(s.bottom - c.top - 0.15 * c.height)}px`);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(canvas);
    ro.observe(section);
    return () => {
      ro.disconnect();
      root.style.removeProperty("--footer-reveal-h");
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id={id}
      aria-hidden="true"
      className="pointer-events-none fixed right-0 bottom-0 left-0 -z-50 flex h-70 flex-col items-center justify-center overflow-hidden border-t border-white/5 bg-[#03101d] pt-25 md:h-95 md:pt-30"
    >
      <div className="absolute inset-0 opacity-20" style={GRID_BG} />
      <div
        className="absolute h-75 w-150 rounded-full opacity-[0.22] blur-[100px]"
        style={{ background: "radial-gradient(circle, #37ca37 0%, transparent 70%)" }}
      />
      <DotWordmark />
      <div className="relative z-10 mt-4 font-heading text-[10px] font-bold tracking-[3px] text-white/20 uppercase md:text-xs">
        {tagline}
      </div>
    </section>
  );
}
