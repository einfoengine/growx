"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Calendar } from "lucide-react";

/** Phone-only action bar: appears once the hero is behind the visitor and
 *  steps aside when the closing CTA banner or the footer is on screen. Leaves
 *  the bottom-right corner free for the chat launcher. */
export default function MobileStickyCta() {
  const [pastHero, setPastHero] = useState(false);
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.9);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const seen = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) seen.add(e.target);
        else seen.delete(e.target);
      }
      setBlocked(seen.size > 0);
    });
    document.querySelectorAll("#gw-mod-cta-banner, footer").forEach((el) => io.observe(el));

    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  const shown = pastHero && !blocked;

  return (
    <div
      data-cta-zone="mobile-sticky-bar"
      aria-hidden={!shown}
      inert={!shown}
      className={`fixed bottom-3 left-3 right-22 z-40 flex items-center gap-2 rounded-full border-2 border-[#03101d] bg-white p-1.5 shadow-[0_14px_34px_rgba(3,16,29,0.28)] transition-[transform,opacity] duration-300 lg:hidden ${
        shown ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-[150%] opacity-0"
      }`}
    >
      <a
        href="#onboard-free"
        className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-gradient-brand px-4 py-2.5 font-heading text-sm font-semibold text-white"
      >
        Join free
        <ArrowRight size={15} aria-hidden="true" />
      </a>
      <a
        href="#book"
        className="flex items-center justify-center gap-1.5 rounded-full px-3 py-2.5 font-heading text-sm font-semibold text-[#03101d]"
      >
        <Calendar size={15} aria-hidden="true" />
        Book a call
      </a>
    </div>
  );
}
