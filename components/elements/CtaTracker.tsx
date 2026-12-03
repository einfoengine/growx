"use client";

import { useEffect } from "react";
import { ctaEventFor, track } from "@/lib/analytics";

/** Reports every main call-to-action click (join, book, pricing, contact) with
 *  the section it came from, so each section's pull can be measured. */
export default function CtaTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.("a");
      if (!link || link.origin !== window.location.origin) return;
      const event = ctaEventFor(link.hash || link.pathname);
      if (!event) return;
      const where = link.closest("section[id], header[id], footer[id], [data-cta-zone]");
      track(event, {
        cta_label: link.textContent?.trim().slice(0, 60),
        cta_location: where?.getAttribute("data-cta-zone") ?? where?.id ?? "unknown",
        page: window.location.pathname,
      });
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
