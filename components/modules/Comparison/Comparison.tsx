import type { ReactNode } from "react";
import { Check, X } from "lucide-react";
import ScrollFadeIn from "@/components/elements/ScrollFadeIn";
import ModuleTitle from "@/components/elements/ModuleTitle";
import { getComparison } from "@/lib/content";

function Cell({
  value,
  accent = false,
}: {
  value: boolean | string;
  accent?: boolean;
}) {
  if (typeof value === "boolean") {
    return value ? (
      <span
        className={`inline-flex h-7 w-7 items-center justify-center rounded-full ${
          accent
            ? "border-2 border-[#03101d] bg-ghl-green text-[#03101d]"
            : "bg-white/10 text-white/60"
        }`}
      >
        <Check size={14} strokeWidth={accent ? 3.5 : 2.5} />
      </span>
    ) : (
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-red-500/15 text-red-300">
        <X size={14} strokeWidth={2} />
      </span>
    );
  }
  return (
    <span className={accent ? "font-semibold text-ghl-yellow" : "text-white/65"}>
      {value}
    </span>
  );
}

export default async function Comparison({ moduleTitle, title }: { moduleTitle?: string; title?: ReactNode }) {
  const data = await getComparison();

  return (
    <section
      id={`gw-${data.id}`}
      data-band="dark"
      data-nav-theme="dark"
      className="relative isolate overflow-hidden bg-surface"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-size-[48px_48px] mask-[radial-gradient(ellipse_80%_70%_at_50%_30%,#000_20%,transparent_85%)]" />

      <div className="container-1200 relative gw-section">
        {title}
        {moduleTitle && <ModuleTitle id="gw-comparison-module-title">{moduleTitle}</ModuleTitle>}
        <ScrollFadeIn delay={0.3}>
          {/* Dark table */}
          <div className={`${title || moduleTitle ? "mt-0" : "mt-16"} overflow-hidden rounded-xl border-2 border-white/20 bg-[#04162b] shadow-[0_24px_60px_rgba(0,0,0,0.35)]`}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-sm">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="w-[24%] px-5 py-5 text-left font-heading text-xs font-semibold uppercase tracking-[0.14em] text-white/55">
                      Feature
                    </th>
                    <th className="w-[16%] border-x border-brand/25 bg-brand/10 px-5 py-5 text-center">
                      <span className="inline-flex -rotate-2 items-center rounded-full border-2 border-[#03101d] bg-ghl-yellow px-3 py-1 font-heading text-xs font-bold text-[#03101d]">
                        growX
                      </span>
                    </th>
                    <th className="w-[15%] px-5 py-5 text-center font-heading text-xs font-semibold uppercase tracking-[0.14em] text-white/55">
                      In-House Hire
                    </th>
                    <th className="w-[15%] px-5 py-5 text-center font-heading text-xs font-semibold uppercase tracking-[0.14em] text-white/55">
                      Traditional Agency
                    </th>
                    <th className="w-[15%] px-5 py-5 text-center font-heading text-xs font-semibold uppercase tracking-[0.14em] text-white/55">
                      Upwork / Fiverr
                    </th>
                    <th className="w-[15%] px-5 py-5 text-center font-heading text-xs font-semibold uppercase tracking-[0.14em] text-white/55">
                      DIY with AI tools
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {data.rows.map((row, idx) => (
                    <tr
                      key={idx}
                      className="border-b border-white/[0.06] last:border-0 transition-colors hover:bg-white/[0.03]"
                    >
                      <td className="px-5 py-4 font-medium text-white/85">
                        {row.feature}
                      </td>
                      <td className="border-x border-brand/15 bg-brand/[0.06] px-5 py-4 text-center">
                        <Cell value={row.scalify} accent />
                      </td>
                      <td className="px-5 py-4 text-center">
                        <Cell value={row.inHouse} />
                      </td>
                      <td className="px-5 py-4 text-center">
                        <Cell value={row.traditional} />
                      </td>
                      <td className="px-5 py-4 text-center">
                        <Cell value={row.marketplace} />
                      </td>
                      <td className="px-5 py-4 text-center">
                        <Cell value={row.diyAi} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </ScrollFadeIn>

        <ScrollFadeIn delay={0.5}>
          <div className="mx-auto mt-10 max-w-2xl rounded-xl border-2 border-[#03101d] bg-white p-8 text-center shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
            <p className="inline-block -rotate-2 rounded-full bg-ghl-yellow px-3 py-1 font-heading text-xs font-bold text-[#03101d]">The verdict</p>
            <p className="mt-4 font-heading text-lg font-semibold text-[#03101d] sm:text-xl">
              growX is the production department behind your agency, without the payroll, the vendors, or the overhead.
            </p>
            {/* Peak persuasion should end in an action, not a dead stop. */}
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-5">
              <a
                href="#onboard-free"
                className="cta-attention inline-flex items-center gap-2 rounded-full bg-gradient-brand px-7 py-3 font-heading text-sm font-semibold text-white transition-[filter] hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-text"
              >
                Join free
              </a>
              <a
                href="#book"
                className="font-heading text-sm font-semibold text-[#03101d]/75 underline-offset-4 hover:text-[#03101d] hover:underline"
              >
                Book a 30-min call
              </a>
            </div>
          </div>
        </ScrollFadeIn>
      </div>
    </section>
  );
}
