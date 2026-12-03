"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { accentTile } from "@/lib/ui/accents";
import type { Testimonial } from "@/lib/content";

const AUTOPLAY_MS = 6000;

function initials(name: string) {
  return name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");
}

/** Auto-advancing testimonial slider: one partner at a time on a dark card,
 *  metric-led with avatar and attribution. Advances every 6s, pauses on
 *  hover/focus, and (per reduced-motion) never auto-advances — arrows and dots
 *  always work. */
export default function TestimonialsSlider({
  testimonials,
}: {
  testimonials: Testimonial[];
}) {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const count = testimonials.length;

  const go = (next: number, d: number) => {
    setDir(d);
    setIndex((next + count) % count);
  };

  // Autoplay, gated on pause and reduced-motion. Re-armed whenever the visible
  // index changes so a manual click resets the dwell. Advances inline (not via
  // `go`) to keep the effect's deps self-contained.
  useEffect(() => {
    if (paused || reduceMotion || count < 2) return;
    const id = setTimeout(() => {
      setDir(1);
      setIndex((i) => (i + 1) % count);
    }, AUTOPLAY_MS);
    return () => clearTimeout(id);
  }, [index, paused, reduceMotion, count]);

  const t = testimonials[index];

  const variants = {
    enter: (d: number) => ({ opacity: 0, x: d * 60 }),
    center: { opacity: 1, x: 0 },
    exit: (d: number) => ({ opacity: 0, x: d * -60 }),
  };

  return (
    <div
      id="gw-testimonials-slider"
      className="relative mx-auto max-w-4xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Partner testimonials"
    >
      {/* Fixed-height stage so the surrounding layout never jumps between
          quotes of different lengths. */}
      <div className="relative min-h-85 sm:min-h-75">
        <AnimatePresence mode="wait" custom={dir} initial={false}>
          <motion.figure
            key={t.id}
            custom={dir}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="card-ink relative flex h-full flex-col p-8 text-foreground shadow-[0_18px_44px_rgba(3,16,29,0.12)] sm:p-12"
          >
            {/* Speech-bubble tail, echoing the hero's bubble. */}
            <span
              aria-hidden="true"
              className="absolute -bottom-3 left-14 h-6 w-6 rotate-45 border-r-2 border-b-2 border-ink bg-background"
            />
            <span className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${accentTile(index)}`}>
              <Quote size={20} aria-hidden="true" />
            </span>

            <div className="mt-6 flex flex-wrap items-end gap-x-4 gap-y-2">
              <span className="sticker-highlight inline-block -rotate-1 font-heading text-5xl leading-tight font-extrabold tracking-tight sm:text-6xl">
                {t.metric}
              </span>
              <span className="pb-1 text-sm font-medium text-muted">
                {t.metricLabel}
              </span>
            </div>

            <blockquote className="mt-6 flex-1 text-lg leading-relaxed text-foreground/85 sm:text-xl">
              {t.quote}
            </blockquote>

            <figcaption className="mt-8 flex items-center gap-3 border-t-2 border-ink/10 pt-6">
              <span
                aria-hidden="true"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-brand font-heading text-sm font-bold text-white ring-2 ring-ink"
              >
                {initials(t.name)}
              </span>
              <div>
                <div className="font-heading text-sm font-semibold text-foreground">
                  {t.name}
                </div>
                <div className="text-xs text-muted">
                  {t.title}, {t.company}
                </div>
              </div>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>

      {/* Controls: arrows + dots. */}
      <div className="mt-6 flex items-center justify-center gap-5">
        <button
          type="button"
          onClick={() => go(index - 1, -1)}
          aria-label="Previous testimonial"
          className="grid h-11 w-11 place-items-center rounded-full border-2 border-ink bg-background text-foreground transition-colors hover:bg-ghl-yellow hover:text-[#03101d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          <ArrowLeft size={16} aria-hidden="true" />
        </button>

        <div className="flex items-center gap-2">
          {testimonials.map((item, i) => (
            <button
              key={item.id}
              type="button"
              onClick={() => go(i, i > index ? 1 : -1)}
              aria-label={`Go to testimonial ${i + 1}`}
              aria-current={i === index}
              className={`h-2 rounded-full transition-all ${
                i === index
                  ? "w-6 bg-gradient-brand"
                  : "w-2 bg-foreground/20 hover:bg-foreground/40"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => go(index + 1, 1)}
          aria-label="Next testimonial"
          className="grid h-11 w-11 place-items-center rounded-full border-2 border-ink bg-background text-foreground transition-colors hover:bg-ghl-yellow hover:text-[#03101d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          <ArrowRight size={16} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
