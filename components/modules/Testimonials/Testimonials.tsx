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
 *  TODO(content): the entries in data/modules/testimonials.json are DEMO
 *  placeholders (names, companies, metrics). Replace with real partner
 *  quotes before launch — nothing else needs changing. */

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
}: { moduleTitle?: string; title?: ReactNode } = {}) {
  const data = await getTestimonials();

  return (
    <section
      id={`gw-${data.id}`}
      className="relative isolate overflow-hidden border-b border-border bg-background text-foreground"
    >
      <TeamCelebration />
      <div className="container-1200 gw-section">
        {title}
        {moduleTitle && (
          <ModuleTitle id="gw-testimonials-module-title">{moduleTitle}</ModuleTitle>
        )}
        <ScrollFadeIn delay={0.2}>
          <div className={title || moduleTitle ? "mt-0" : "mt-14"}>
            <TestimonialsSlider testimonials={data.testimonials} />
          </div>
        </ScrollFadeIn>

        {/* Fact band under the slider: opinions above, checkable facts below. */}
        <ScrollFadeIn delay={0.3}>
          <ul className="mx-auto mt-14 grid max-w-4xl gap-4 sm:grid-cols-3">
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
        </ScrollFadeIn>
      </div>
    </section>
  );
}
