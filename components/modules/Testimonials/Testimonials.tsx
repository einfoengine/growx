import type { ReactNode } from "react";
import ModuleTitle from "@/components/elements/ModuleTitle";
import ScrollFadeIn from "@/components/elements/ScrollFadeIn";
import TestimonialsSlider from "./TestimonialsSlider";
import TeamCelebration from "./TeamCelebration";
import { getTestimonials } from "@/lib/content";
import { accentTile } from "@/lib/ui/accents";

/** Social proof between the pain (FulfillmentReasons) and the mechanics
 *  (HowItWorks): an auto-advancing slider of partner voices, one at a time,
 *  over a band of verifiable company facts that anchor the quotes.
 *
 *  Only entries with `verified: true` in data/modules/testimonials.json are
 *  shown. Until a real partner quote is verified, the section swaps to
 *  `fallbackTitle` and leads with checkable facts instead of invented voices. */

// Verifiable company facts (not testimonials): claims a skeptic can check,
// real today, anchoring the quotes above them.
const FACTS = [
  { value: "2019", label: "Fulfilling agency work since" },
  { value: "100%", label: "White-label, every deliverable" },
  { value: "4", label: "Markets: US, CA, UK, AU" },
];

export default async function Testimonials({
  moduleTitle,
  title,
  fallbackTitle,
}: { moduleTitle?: string; title?: ReactNode; fallbackTitle?: ReactNode } = {}) {
  const data = await getTestimonials();
  const quotes = data.testimonials.filter((t) => t.verified);
  const hasQuotes = quotes.length > 0;
  const heading = hasQuotes ? title : (fallbackTitle ?? title);

  return (
    <section
      id={`gw-${data.id}`}
      className="relative isolate overflow-hidden border-b border-border bg-background text-foreground"
    >
      <TeamCelebration />
      <div className="container-1200 gw-section">
        {heading}
        {moduleTitle && (
          <ModuleTitle id="gw-testimonials-module-title">{moduleTitle}</ModuleTitle>
        )}
        {hasQuotes && (
          <ScrollFadeIn delay={0.2}>
            <div className={heading || moduleTitle ? "mt-0" : "mt-14"}>
              <TestimonialsSlider testimonials={quotes} />
            </div>
          </ScrollFadeIn>
        )}

        {/* Fact band under the slider: opinions above, checkable facts below. */}
        <ScrollFadeIn delay={0.3}>
          <ul className={`mx-auto grid max-w-4xl gap-4 sm:grid-cols-3 ${hasQuotes ? "mt-14" : "mt-0"}`}>
            {FACTS.map((f, i) => (
              <li key={f.label} className="card-ink flex items-center gap-4 p-4">
                <span
                  className={`inline-flex h-14 min-w-16 shrink-0 items-center justify-center rounded-xl px-3 font-heading text-2xl font-extrabold tracking-tight ${accentTile(i)}`}
                >
                  {f.value}
                </span>
                <span className="font-heading text-sm leading-snug font-semibold text-foreground">{f.label}</span>
              </li>
            ))}
          </ul>
          <p className="mx-auto mt-6 max-w-2xl text-center text-sm text-muted">
            The same in-house team behind{" "}
            <span className="font-semibold text-foreground">GHL Video</span> and{" "}
            <span className="font-semibold text-foreground">socialX</span>, now under one roof.
          </p>
        </ScrollFadeIn>
      </div>
    </section>
  );
}
