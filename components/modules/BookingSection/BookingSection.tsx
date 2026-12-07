"use client";

import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { GHL_BOOKING_URL, GHL_EMBED_SCRIPT } from "@/lib/config/conversion";
import ScrollFadeIn from "@/components/elements/ScrollFadeIn";
import ModuleTitle from "@/components/elements/ModuleTitle";
import WaveStripes from "@/components/elements/WaveStripes";

const POINTS = [
  "A 30-minute call with our founding team",
  "We pinpoint where fulfillment is capping your growth",
  "A straight answer on whether we're a fit",
  "No pitch deck, and no commitment to book",
];

/** Closing conversion section: the live HighLevel partnership-call calendar,
 *  framed with the pitch on the left. The iframe + GHL script only load once
 *  the section nears the viewport, so it never weighs down the initial page.
 *  The booking modal still handles every other "Book a call" CTA. */
export default function BookingSection({
  title,
  moduleTitle,
}: { title?: ReactNode; moduleTitle?: string } = {}) {
  const sentinelRef = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);

  // Latch to loaded the first time the calendar nears the viewport. setState
  // fires from the observer callback, not synchronously in the effect body.
  useEffect(() => {
    if (loaded) return;
    const el = sentinelRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoaded(true);
          io.disconnect();
        }
      },
      { rootMargin: "500px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [loaded]);

  useEffect(() => {
    if (!loaded) return;
    if (document.querySelector(`script[src="${GHL_EMBED_SCRIPT}"]`)) return;
    const s = document.createElement("script");
    s.src = GHL_EMBED_SCRIPT;
    s.async = true;
    document.body.appendChild(s);
  }, [loaded]);

  return (
    <section
      id="gw-mod-book"
      data-band="dark"
      data-nav-theme="dark"
      className="relative isolate overflow-hidden bg-[radial-gradient(ellipse_90%_70%_at_50%_0%,#123fbf_0%,#06205e_45%,#03101d_100%)] text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-size-[56px_56px] mask-[radial-gradient(ellipse_70%_60%_at_50%_20%,#000,transparent_85%)]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 right-[10%] -z-10 h-72 w-72 rounded-full bg-ghl-yellow/30 blur-[110px]" />
      <WaveStripes className="absolute -left-8 bottom-0 -z-10 hidden h-32 w-72 -scale-x-100 md:block" />

      <div className="container-1200 gw-section">
        {title}
        {moduleTitle && <ModuleTitle id="gw-booking-section-module-title">{moduleTitle}</ModuleTitle>}
        <ScrollFadeIn delay={0.1}>
          <ul className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-3">
            {POINTS.map((point) => (
              <li
                key={point}
                className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 py-1.5 pr-4 pl-1.5 text-sm font-medium text-white"
              >
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 border-[#03101d] bg-ghl-green">
                  <Check size={12} strokeWidth={3.5} className="text-[#03101d]" aria-hidden="true" />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </ScrollFadeIn>

        {/* The live calendar, in a white poster frame (no colour inversion). */}
        <div
          ref={sentinelRef}
          className="relative mx-auto mt-10 max-w-4xl overflow-hidden rounded-xl border-2 border-[#03101d] bg-white shadow-[10px_10px_0_rgba(3,16,29,0.55)] sm:mt-12"
        >
          <div className="flex items-center gap-2 border-b-2 border-[#03101d] bg-[#f4f8fd] px-4 py-2.5">
            <span aria-hidden="true" className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-brand" />
              <span className="h-2.5 w-2.5 rounded-full bg-ghl-yellow" />
              <span className="h-2.5 w-2.5 rounded-full bg-ghl-green" />
            </span>
            <span className="font-heading text-xs font-semibold text-[#07223d]">growX partnership call · 30 min</span>
          </div>
          {/* GHL's embed script keeps the iframe hidden until the calendar is
              ready, so the loader sits underneath and holds the frame height. */}
          <div className="relative min-h-168 bg-white">
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 p-8">
              <div aria-hidden="true" className="w-full max-w-sm">
                <div className="mx-auto h-4 w-32 animate-pulse rounded bg-[#e5e9ef] motion-reduce:animate-none" />
                <div className="mt-5 grid grid-cols-7 gap-2">
                  {Array.from({ length: 35 }, (_, i) => (
                    <span key={i} className="aspect-square animate-pulse rounded-md bg-[#eef1f5] motion-reduce:animate-none" />
                  ))}
                </div>
              </div>
              <p role="status" className="text-center text-sm font-medium text-[#4b5563]">
                Loading the calendar…{" "}
                <a href={GHL_BOOKING_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#03101d] underline underline-offset-4">
                  Open it in a new tab
                </a>
              </p>
            </div>
            {loaded && (
              <iframe
                src={GHL_BOOKING_URL}
                title="growX Partnership Call booking calendar"
                id="gw-home-booking-calendar"
                className="relative z-10 h-168 w-full border-0 bg-white"
                scrolling="auto"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
