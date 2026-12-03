"use client";

import type React from "react";
import { useEffect, useRef, useState } from "react";

/** Dark token overrides - scoped to the header so its token-based children
 *  (links, borders, CTA, dropdown) flip to the navy treatment automatically. */
const DARK_TOKENS = {
  "--background": "#04162b",
  "--foreground": "#f5f7fa",
  "--muted": "#a3b1c4",
  "--border": "rgba(255,255,255,0.16)",
  "--surface": "#07223d",
} as React.CSSProperties;

/** Explicit light tokens, so the bar reads light over a white band even when
 *  the page itself is in the dark theme. */
const LIGHT_TOKENS = {
  "--background": "#ffffff",
  "--foreground": "#07223d",
  "--muted": "#4b5563",
  "--border": "#e5e7eb",
  "--surface": "#f4f8fd",
} as React.CSSProperties;

/** Anything painted dark under the bar: navy bands, legacy black bands that
 *  are not repainted light, and the footer. */
const DARK_BELOW =
  '[data-band="dark"], section[data-nav-theme="dark"]:not([data-dark-surface]), footer';

/** In the dark theme only the white bands sit under the bar as light. */
const LIGHT_BELOW = '[data-band="light"]';

/** True when what sits directly beneath the bar's bottom edge matches. */
function below(header: HTMLElement, selector: string) {
  const y = header.getBoundingClientRect().bottom + 1;
  return document
    .elementsFromPoint(window.innerWidth / 2, y)
    .some((el) => !header.contains(el) && el.closest(selector) !== null);
}

function darkBelow(header: HTMLElement) {
  return document.documentElement.dataset.theme === "dark"
    ? !below(header, LIGHT_BELOW)
    : below(header, DARK_BELOW);
}

/** Fixed top bar that turns navy while a dark section sits beneath it. */
export default function HeaderShell({ children }: { children: React.ReactNode }) {
  const headerRef = useRef<HTMLElement>(null);
  const [dark, setDark] = useState(false);
  const [animate, setAnimate] = useState(false);
  // Condensed state: once the page scrolls, the bar narrows from the section
  // container's outer box to its padded content width.
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let raf = 0;
    const compute = () => {
      if (headerRef.current) setDark(darkBelow(headerRef.current));
      // Hysteresis: engage past 32px, release under 8px. A single threshold
      // made the bar's width toggle back and forth when the page idled right
      // at the boundary (or shifted a pixel from late-loading content).
      setScrolled((prev) => (prev ? window.scrollY > 8 : window.scrollY > 32));
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(compute);
    };

    compute();
    // Enable color transitions only after the first (instant) measurement,
    // so the bar doesn't visibly fade from light → dark on initial load.
    raf = requestAnimationFrame(() => setAnimate(true));

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("growx-themechange", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("growx-themechange", onScroll);
    };
  }, []);

  return (
    <header
      ref={headerRef}
      id="gw-header-shell"
      suppressHydrationWarning
      data-theme={dark ? "dark" : "light"}
      style={dark ? DARK_TOKENS : LIGHT_TOKENS}
      // Fixed, not sticky: the bar occupies zero flow space, so the page
      // (and the hero's dark background) starts at the very top of the
      // viewport with no background strip above it.
      // 5px frame gap from the viewport top and sides, matching the framed
      // section cards below.
      className="group/nav fixed inset-x-0 top-[5px] z-50 px-[5px]"
    >
      {/* Header row: logo at the left, menu centered, CTA at the right. At
          the top of the page the bar is fully transparent and spans the
          section container's outer box; once scrolled it condenses to the
          container's padded content width AND gains the glass pill treatment
          so it stays legible over passing content. */}
      {/* transform-gpu + backface-hidden promote the pill to its own
          compositor layer so the backdrop-blur samples a stable buffer while
          content (incl. the parallax hero scene) repaints behind it — without
          this the blur shimmers/flickers on scroll. */}
      <div
        className={`mx-auto transform-gpu rounded-2xl [backface-visibility:hidden] ${
          scrolled
            ? "max-w-[calc(var(--container-max)-4rem)] border border-border/60 bg-background/65 shadow-lg shadow-black/5 backdrop-blur-xl"
            : "max-w-(--container-max) border border-transparent"
        } ${
          animate
            ? "transition-[max-width,background-color,border-color,box-shadow] duration-300 ease-out"
            : ""
        }`}
      >
        {children}
      </div>
    </header>
  );
}
