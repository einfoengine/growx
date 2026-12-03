import { Check, ArrowRight } from "lucide-react";
import type { AboutContent } from "@/lib/content";
import SectionHeader from "@/components/elements/SectionHeader";
import Button from "@/components/elements/Button";
import { accentTile } from "@/lib/ui/accents";
import InnerHeroBackdrop from "@/components/modules/Hero/InnerHeroBackdrop";
import SisterBrands from "@/components/modules/SisterBrands/SisterBrands";

type Props = { data: AboutContent };

export default function AboutPage({ data }: Props) {
  const missionParagraphs = data.mission.body.split("\n\n");
  const approachParagraphs = data.approach.body.split("\n\n");

  return (
    <>
      {/* ── Hero (dark, blue-lit — same family as the home hero) ────── */}
      <section
        id="gw-about-hero"
        className="relative isolate overflow-hidden bg-background text-foreground"
      >
        <InnerHeroBackdrop />
        <div className="container-1200 pb-14 pt-24 sm:pb-16 sm:pt-28 lg:pb-18 lg:pt-30">
          <SectionHeader
            eyebrow={data.hero.eyebrow}
            headlineText={data.hero.headline}
            as="h1"
            headlineClassName="mt-5 max-w-3xl font-heading text-4xl font-bold leading-[1.2] tracking-tight text-balance sm:text-5xl lg:text-6xl"
            sub={data.hero.sub}
            subClassName="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
          />
          <div className="mt-8 flex flex-wrap gap-3">
            <Button label="Become a partner" href="/become-a-partner" icon={<ArrowRight size={15} />} />
            <Button label="See our work" href="/#work" variant="secondary" />
          </div>
        </div>
      </section>

      {/* ── Stats Bar ────────────────────────────────────────── */}
      <section id="gw-about-stats" className="border-b border-border bg-surface">
        <div className="container-1200 py-12">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {data.stats.map((s, i) => (
              <li key={s.id} className="card-ink flex items-center gap-4 p-4">
                <span
                  className={`inline-flex h-14 min-w-16 shrink-0 items-center justify-center rounded-xl px-3 font-heading text-2xl font-extrabold tracking-tight ${accentTile(i)}`}
                >
                  {s.value}
                </span>
                <span className="font-heading text-sm leading-snug font-semibold text-foreground">{s.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Mission ──────────────────────────────────────────── */}
      <section id="gw-about-mission" className="bg-background">
        <div className="container-1200 py-20 sm:py-24 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20 lg:items-start">
            <SectionHeader
              eyebrow={data.mission.eyebrow}
              headlineText={data.mission.headline}
              headlineClassName="mt-5 font-heading text-3xl font-bold leading-[1.28] tracking-tight text-balance sm:text-4xl md:text-5xl"
              className="lg:sticky lg:top-28"
            />
            <div className="space-y-5">
              {missionParagraphs.map((p, i) => (
                <p key={i} className="text-base leading-relaxed text-muted">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── What makes us different ──────────────────────────── */}
      <section
        id="gw-about-values"
        data-band="dark"
        data-nav-theme="dark"
        className="bg-[radial-gradient(ellipse_90%_70%_at_50%_0%,#123fbf_0%,#06205e_45%,#03101d_100%)] text-white"
      >
        <div className="container-1200 py-20 sm:py-24 lg:py-28">
          <SectionHeader
            eyebrow="Why us"
            headlineText="What makes us different"
            headlineClassName="mt-5 font-heading text-3xl font-bold leading-[1.28] tracking-tight text-balance text-white sm:text-4xl md:text-5xl"
            sub="Six reasons agencies choose a partner over a patchwork of freelancers and vendors."
            subClassName="mt-3 text-base text-white/75"
            className="max-w-xl"
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {data.values.map((v, i) => (
              <div key={v.id} className="card-ink card-lift flex flex-col gap-4 p-8 text-foreground">
                <span
                  className={`inline-flex h-12 w-14 items-center justify-center rounded-xl font-heading text-xl font-extrabold ${accentTile(i)}`}
                >
                  0{i + 1}
                </span>
                <h3 className="font-heading text-lg font-bold tracking-tight text-foreground">
                  {v.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How We Work ──────────────────────────────────────── */}
      <section id="gw-about-approach" className="bg-surface">
        <div className="container-1200 py-20 sm:py-24 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20 lg:items-start">
            <div className="lg:sticky lg:top-28">
              <SectionHeader
                eyebrow={data.approach.eyebrow}
                headlineText={data.approach.headline}
                headlineClassName="mt-5 font-heading text-3xl font-bold leading-[1.28] tracking-tight text-balance sm:text-4xl md:text-5xl"
              />
              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {data.approach.pillars.map((p) => (
                  <div key={p.id} className="flex items-center gap-2.5">
                    <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${accentTile(1)}`}>
                      <Check size={12} />
                    </span>
                    <span className="text-sm font-heading font-semibold text-foreground">{p.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-5">
              {approachParagraphs.map((p, i) => (
                <p key={i} className="text-base leading-relaxed text-muted">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Lineage: the sister brands behind the same team ── */}
      <SisterBrands />

      {/* ── CTA ──────────────────────────────────────────────── */}
      <section id="gw-about-cta" className="relative overflow-hidden bg-background">
        <div className="container-1200 py-20 sm:py-24">
          <div className="card-ink relative isolate overflow-hidden px-6 py-14 text-center sm:px-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-64 w-96 -translate-x-1/2 rounded-full bg-ghl-yellow/60 blur-[80px] dark:bg-brand/35"
            />
            <SectionHeader
              eyebrow="Ready to scale"
              headlineText="Become a growX partner."
              headlineClassName="mt-5 font-heading text-3xl font-bold leading-[1.28] tracking-tight text-balance sm:text-4xl md:text-5xl"
              sub="Start free in minutes. Full portal access, the entire catalog, and 100% white-label delivery from day one. No commitment, no card."
              subClassName="mx-auto mt-5 max-w-xl text-base text-muted"
              align="center"
            />
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button label="Become a partner" href="/become-a-partner" icon={<ArrowRight size={15} />} className="cta-attention" />
              <Button label="Book a discovery call" href="#book" variant="secondary" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
