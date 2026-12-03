"use client";

import Image from "next/image";
import { useMemo, useRef } from "react";
import HeroGlobe from "./HeroGlobe";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

/** Seeded PRNG (mulberry32) so the star field is identical on server and
 *  client — Math.random() in render would be a hydration mismatch. */
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Star = {
  left: number; // %
  top: number; // %
  size: number; // px
  delay: number; // s
  duration: number; // s
  blue: boolean;
};

function makeStars(count: number): Star[] {
  const rand = mulberry32(20260722);
  return Array.from({ length: count }, () => ({
    left: rand() * 100,
    // Keep the field in the upper ~70% — the sky — clear of the feather/video.
    top: rand() * 70,
    size: 1 + rand() * 1.6,
    delay: rand() * 4,
    duration: 2.4 + rand() * 3,
    blue: rand() < 0.18,
  }));
}

/** Cinematic hero backdrop: robots building glowing product panels toward a
 *  rocket launch city — the "we build the path that scales your agency" idea
 *  made literal.
 *
 *  Source is /hero-dark.png rendered through next/image, so it's auto-optimized
 *  (WebP/AVIF, responsive sizes) AND reflects the file whenever it's replaced —
 *  no manual re-export step. On the dark site it is held at 12% and masked off
 *  the left: the ground is meant to read black, and the left belongs to
 *  <HeroGlobe>. The light site still shows its scene at full strength.
 *
 *  Layout: the layer overhangs the section (see Parallax) and object-cover scales
 *  the image to cover it, so there's never a gap. For that to be full-width with
 *  no side cropping, the source should be TALLER than the section (a square-ish
 *  ~1:1 or portrait ~4:5 crop) — cover then fills by width and trims a little off
 *  top/bottom instead of the sides.
 *
 *  Parallax: the image layer is overscaled (120% tall, pulled up 10%) and drifts
 *  down as the hero scrolls away, so the scene moves against the copy. The
 *  overscale is what makes it gap-free — translating an inset-0 layer would slide
 *  the section's flat ground into view at the top edge, since object-cover clips
 *  the picture to the box and the clip travels with it. With a ~1:1 source, cover
 *  still fills the taller box by WIDTH on any hero wider than ~1.28:1, so on
 *  desktop the extra height costs no side crop; narrower viewports trim a few
 *  percent more off the sides, which the composition has room for.
 *  A layered scrim keeps the copy legible; film grain adds texture. Decorative. */
export default function HeroScene({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  // Percentages resolve against the LAYER's own height (120% of the section), so
  // the scene travels from -6% to +8.4% of the section as the hero scrolls away.
  // The range stays inside the 10% overhang at each edge, so no gap can open.
  const y = useTransform(scrollYProgress, [0, 1], ["-5%", "7%"]);

  const stars = useMemo(() => makeStars(70), []);

  return (
    <div
      ref={ref}
      id="gw-hero-scene"
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {/* Fills the section via cover, with 10% of overhang above and below for
          the parallax to travel in. With a taller-than-section source this still
          fills by width (no side crop) and trims off top/bottom.
          Theme pair: the dark scene renders by default, the white scene in
          [data-theme="light"]. The inactive one is display:none AND lazy, so
          browsers don't fetch it until the theme actually shows it. */}
      <motion.div
        style={{ y: reduceMotion ? 0 : y }}
        className="absolute inset-x-0 -top-[10%] h-[120%]"
      >
        <Image
          src="/hero-dark.png"
          alt=""
          fill
          priority
          quality={90}
          sizes="100vw"
          // Held to a whisper so the hero ground reads as true black (the brief
          // is a black page, like the reference site) while the scene still
          // gives the black some depth instead of being a flat fill. Masked
          // away on the left: the source has a planet PAINTED into that edge,
          // and two planets — one lit from the left with a hard terminator, one
          // a uniformly lit dot matrix — in the same corner read as a mistake.
          className="object-cover object-center opacity-[0.12] mask-[linear-gradient(to_right,transparent_0%,transparent_24%,#000_50%)] light:hidden"
        />
        <Image
          src="/hero-white.png"
          alt=""
          fill
          loading="lazy"
          quality={90}
          sizes="100vw"
          className="hidden object-cover object-center light:block"
        />
      </motion.div>

      {/* Scrim: a soft radial behind the copy for text contrast, plus a light
          top-to-bottom wash. Kept light since the image is already dark — so the
          robots, glowing panels, and rocket read through — while the top
          (headline) and bottom (video) stay legible. Theme pair: white-based
          scrim over the light scene keeps dark text legible the same way. */}
      <div
        className="absolute inset-0 light:hidden bg-[radial-gradient(66%_56%_at_50%_36%,rgba(10,10,10,0.5)_0%,rgba(10,10,10,0.2)_56%,transparent_82%),linear-gradient(to_bottom,rgba(10,10,10,0.48)_0%,rgba(10,10,10,0.1)_28%,rgba(10,10,10,0.14)_58%,rgba(10,10,10,0.82)_100%)]"
      />
      <div
        className="hidden light:block absolute inset-0 bg-[radial-gradient(66%_56%_at_50%_36%,rgba(255,255,255,0.55)_0%,rgba(255,255,255,0.25)_56%,transparent_82%),linear-gradient(to_bottom,rgba(255,255,255,0.6)_0%,rgba(255,255,255,0.15)_28%,rgba(255,255,255,0.2)_58%,rgba(255,255,255,0.9)_100%)]"
      />

      {/* The globe. Anchored so roughly a quarter of it hangs off the left
          edge — the same framing the painted planet had, which keeps the
          centred headline clear while the sphere still reads whole. Sits after
          the scrim so nothing dims it, and before the feather so it dissolves
          into the section floor like everything else. */}
      <HeroGlobe className="left-[-8rem] top-[34%] h-[26rem] w-[26rem] -translate-y-1/2 sm:left-[-12rem] sm:h-[38rem] sm:w-[38rem] lg:left-[-17rem] lg:h-[46rem] lg:w-[46rem]" />

      {/* Dark theme only: twinkling stars over the darkened sky. Positions are
          seeded (SSR-stable); per-star delay/duration desynchronize the field. */}
      <div className="absolute inset-0 light:hidden">
        {stars.map((s, i) => (
          <span
            key={i}
            className="animate-star-twinkle absolute rounded-full"
            style={{
              left: `${s.left}%`,
              top: `${s.top}%`,
              width: s.size,
              height: s.size,
              backgroundColor: s.blue ? "#4fa8fa" : "#e5e7eb",
              animationDelay: `${s.delay}s`,
              animationDuration: `${s.duration}s`,
            }}
          />
        ))}
      </div>

      {/* Bottom feather: the image dissolves fully into the section background
          at its lower edge (white in the light theme, near-black in dark), so
          the hero never ends on a hard image line. */}
      <div className="absolute inset-x-0 bottom-0 h-56 light:hidden bg-linear-to-b from-transparent to-[#0a0a0a]" />
      <div className="hidden light:block absolute inset-x-0 bottom-0 h-56 bg-linear-to-b from-transparent to-white" />

      {/* Film grain. */}
      <div className="absolute inset-0 bg-film-grain opacity-30" />
    </div>
  );
}
