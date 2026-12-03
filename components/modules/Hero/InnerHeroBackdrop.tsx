import WaveStripes from "@/components/elements/WaveStripes";

/** Shared backdrop for inner-page heroes: the home hero's poster atmosphere
 *  (cream-to-white ground, yellow sun, faint ink grid, striped corner blobs)
 *  at a quieter scale. Drop inside a `relative isolate overflow-hidden`
 *  section; every layer is decorative and click-through. */
export default function InnerHeroBackdrop() {
  return (
    <div id="gw-inner-hero-backdrop" aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#fbfdf2_0%,#ffffff_75%)] dark:bg-[radial-gradient(ellipse_90%_80%_at_50%_0%,#123fbf_0%,#06205e_50%,#03101d_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(3,16,29,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(3,16,29,0.05)_1px,transparent_1px)] bg-size-[48px_48px] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] mask-[radial-gradient(ellipse_70%_70%_at_50%_35%,#000,transparent_85%)]" />
      <div className="absolute -top-28 right-[8%] h-80 w-80 rounded-full bg-ghl-yellow/45 blur-[110px] dark:bg-ghl-yellow/30" />
      <div className="absolute -bottom-32 left-[6%] h-72 w-72 rounded-full bg-brand/20 blur-[120px]" />
      <WaveStripes className="absolute -right-8 bottom-0 hidden h-28 w-64 md:block" />
      <WaveStripes className="absolute -left-8 bottom-0 hidden h-20 w-48 -scale-x-100 md:block" />
    </div>
  );
}
