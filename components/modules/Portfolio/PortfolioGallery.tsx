"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Clock, MoveHorizontal, Pause, Play, X } from "lucide-react";
import type { PortfolioContent, PortfolioItem } from "@/lib/content";
import { accentTile } from "@/lib/ui/accents";
import { usePrefersReducedMotion } from "@/lib/hooks/useActiveWhenVisible";

type Props = {
  categories: PortfolioContent["categories"];
  items: PortfolioItem[];
  /** Hide the category filter pills (single-category embeds). */
  hideFilters?: boolean;
  /** Kept for API compatibility; tiles always open the in-page case study. */
  linkItems?: boolean;
  /** Step titles for the closing "how your project runs" slide. */
  steps?: string[];
};

const ALL = "all";

function categoryIndex(categories: PortfolioContent["categories"], key: string) {
  return Math.max(0, categories.findIndex((c) => c.key === key));
}

function WorkTile({
  item,
  tone,
  clone,
  onOpen,
}: {
  item: PortfolioItem;
  tone: number;
  clone: boolean;
  onOpen: () => void;
}) {
  return (
    <button
      type="button"
      tabIndex={clone ? -1 : undefined}
      onClick={onOpen}
      aria-label={`Open case study: ${item.title}`}
      className="card-ink group flex h-full w-full flex-col overflow-hidden text-left transition-[transform,box-shadow] duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
    >
      <div className="flex items-center gap-1.5 border-b-2 border-ink bg-surface px-3 py-2">
        <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-brand" />
        <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-ghl-yellow" />
        <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-ghl-green" />
        <span className={`ml-auto rounded-full px-2.5 py-0.5 font-heading text-[11px] font-bold ${accentTile(tone)}`}>
          {item.tag}
        </span>
      </div>
      <div className="relative aspect-4/3 w-full flex-1 overflow-hidden bg-surface">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={item.image}
          alt={item.title}
          loading="lazy"
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
        />
      </div>
      <div className="flex items-center gap-3 border-t-2 border-ink p-4">
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-heading text-lg font-bold tracking-tight text-foreground">
            {item.title}
          </h3>
          <p className="flex min-w-0 items-center gap-2 text-sm text-muted">
            <span className="truncate">{item.client}</span>
            {item.duration && (
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-ink/20 px-2 py-0.5 text-[11px] font-semibold text-foreground/80">
                <Clock size={11} aria-hidden="true" />
                {item.duration}
              </span>
            )}
          </p>
        </div>
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 border-ink text-foreground transition-colors group-hover:bg-ghl-yellow group-hover:text-[#03101d]">
          <ArrowUpRight size={16} aria-hidden="true" />
        </span>
      </div>
    </button>
  );
}

function NextProjectTile({ steps, clone }: { steps: string[]; clone: boolean }) {
  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-xl border-2 border-[#03101d] bg-[radial-gradient(ellipse_90%_80%_at_50%_0%,#123fbf_0%,#06205e_55%,#03101d_100%)] p-6 text-white dark:border-white/20">
      <span aria-hidden="true" className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-ghl-yellow/40 blur-[60px]" />
      <span className="relative inline-flex w-fit -rotate-2 rounded-full border-2 border-[#03101d] bg-ghl-yellow px-3 py-1 font-heading text-xs font-bold text-[#03101d]">
        Your brand here
      </span>
      <p className="relative mt-4 font-heading text-2xl leading-tight font-bold text-balance">Your client&apos;s project, next?</p>
      {steps.length > 0 && (
        <ol className="relative mt-5 space-y-2.5">
          {steps.map((step, i) => (
            <li key={step} className="flex items-center gap-3 text-sm text-white/85">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 border-[#03101d] bg-white font-heading text-[11px] font-bold text-[#03101d]">
                {i + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>
      )}
      <div className="relative mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-6">
        <Link
          href="#onboard-free"
          tabIndex={clone ? -1 : undefined}
          className="group inline-flex items-center gap-2 rounded-full border-2 border-[#03101d] bg-ghl-yellow px-5 py-2.5 font-heading text-sm font-semibold text-[#03101d] transition-[filter] hover:brightness-105"
        >
          Join free
          <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
        </Link>
        <Link href="#book" tabIndex={clone ? -1 : undefined} draggable={false} className="font-heading text-sm font-semibold text-white/85 underline-offset-4 hover:text-white hover:underline">
          Book a call
        </Link>
      </div>
    </div>
  );
}

function CaseStudy({ item, onClose }: { item: PortfolioItem; onClose: () => void }) {
  const media = item.media?.filter((m) => m.type === "image").length
    ? item.media.filter((m) => m.type === "image")
    : [{ type: "image" as const, src: item.image, alt: item.title }];
  const [idx, setIdx] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setIdx((i) => (i + 1) % media.length);
      if (e.key === "ArrowLeft") setIdx((i) => (i - 1 + media.length) % media.length);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [media.length, onClose]);

  const current = media[idx];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="gw-case-study-title"
      className="fixed inset-0 z-[90] flex items-center justify-center bg-[#03101d]/75 p-3 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="card-ink relative grid max-h-full w-full max-w-5xl overflow-y-auto lg:grid-cols-[1.45fr_1fr] lg:overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close case study"
          className="absolute top-3 right-3 z-10 grid h-9 w-9 place-items-center rounded-full border-2 border-ink bg-background text-foreground transition-colors hover:bg-ghl-yellow hover:text-[#03101d]"
        >
          <X size={16} aria-hidden="true" />
        </button>

        <div className="flex flex-col border-b-2 border-ink bg-surface lg:border-r-2 lg:border-b-0">
          <div className="relative aspect-4/3 w-full overflow-hidden lg:aspect-auto lg:flex-1">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={current.src} alt={current.alt ?? item.title} className="absolute inset-0 h-full w-full object-cover object-top" />
            {media.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => setIdx((i) => (i - 1 + media.length) % media.length)}
                  aria-label="Previous image"
                  className="absolute top-1/2 left-3 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border-2 border-[#03101d] bg-white text-[#03101d] hover:bg-ghl-yellow"
                >
                  <ChevronLeft size={18} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setIdx((i) => (i + 1) % media.length)}
                  aria-label="Next image"
                  className="absolute top-1/2 right-3 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border-2 border-[#03101d] bg-white text-[#03101d] hover:bg-ghl-yellow"
                >
                  <ChevronRight size={18} aria-hidden="true" />
                </button>
              </>
            )}
          </div>
          {media.length > 1 && (
            <div className="flex gap-2 border-t-2 border-ink p-3">
              {media.map((m, i) => (
                <button
                  key={`${m.src}-${i}`}
                  type="button"
                  onClick={() => setIdx(i)}
                  aria-label={`View image ${i + 1}`}
                  aria-current={i === idx}
                  className={`relative h-14 w-20 overflow-hidden rounded-md border-2 transition-colors ${i === idx ? "border-brand" : "border-transparent hover:border-ink"}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={m.src} alt="" className="h-full w-full object-cover object-top" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col gap-5 p-6 sm:p-8 lg:max-h-[85vh] lg:overflow-y-auto">
          <div>
            <span className="inline-flex rounded-full border-2 border-[#03101d] bg-ghl-yellow px-3 py-0.5 font-heading text-xs font-bold text-[#03101d]">
              {item.tag}
            </span>
            <h3 id="gw-case-study-title" className="mt-3 font-heading text-2xl font-bold tracking-tight text-foreground">
              {item.title}
            </h3>
            <p className="mt-1 text-sm text-muted">{item.client}</p>
          </div>
          {item.problem && (
            <div>
              <p className="font-heading text-xs font-semibold tracking-[0.16em] text-muted uppercase">The brief</p>
              <p className="mt-1.5 text-sm leading-relaxed text-foreground/85">{item.problem}</p>
            </div>
          )}
          {item.description && (
            <div>
              <p className="font-heading text-xs font-semibold tracking-[0.16em] text-muted uppercase">What we shipped</p>
              <p className="mt-1.5 text-sm leading-relaxed text-foreground/85">{item.description}</p>
            </div>
          )}
          {(item.technologies?.length || item.duration) && (
            <div className="flex flex-wrap items-center gap-2">
              {item.technologies?.map((t) => (
                <span key={t} className="rounded-full border-2 border-ink px-2.5 py-0.5 font-heading text-xs font-semibold text-foreground">
                  {t}
                </span>
              ))}
              {item.duration && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-ghl-green px-2.5 py-0.5 font-heading text-xs font-bold text-[#03101d]">
                  <Clock size={12} aria-hidden="true" />
                  {item.duration}
                </span>
              )}
            </div>
          )}
          <p className="mt-auto rounded-lg border-2 border-dashed border-ink/30 p-3 text-xs leading-relaxed text-muted">
            Delivered white-label: the partner agency presented this work under its own brand.
          </p>
        </div>
      </div>
    </div>
  );
}

const SLIDE = "w-[78vw] max-w-95 shrink-0 sm:w-85 lg:w-95";
/** Cruise speed in px/s; a drag flings faster, then eases back to this. */
const CRUISE = 42;
/** Slides per loop copy, so one copy is always wider than the viewport. */
const MIN_SLIDES = 6;

type Slide = { key: string; clone: boolean; item?: PortfolioItem };

/** "Our work" marquee: category pills over an endless, auto-scrolling rail of
 *  browser-framed project cards plus a closing "how your project runs" card.
 *  Grab and throw the rail to steer it either way; clicking a card opens its
 *  in-page case study, and the rail holds still while the study is open. */
export default function PortfolioGallery({ categories, items, hideFilters = false, steps = [] }: Props) {
  const [active, setActive] = useState<string>(ALL);
  const [open, setOpen] = useState<PortfolioItem | null>(null);
  const [userPaused, setUserPaused] = useState(false);
  const close = useCallback(() => setOpen(null), []);
  const reduce = usePrefersReducedMotion();

  const viewportRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLUListElement>(null);
  const motionState = useRef({
    offset: 0,
    dir: -1,
    speed: CRUISE,
    width: 0,
    hover: false,
    focus: false,
    halt: false,
    onScreen: true,
    drag: null as null | { startX: number; lastX: number; lastT: number; v: number; moved: number },
    swallowClick: false,
  });

  const filters = useMemo(
    () => [
      { key: ALL, label: "All work" },
      ...categories.filter((c) => items.some((i) => i.category === c.key)).map((c) => ({ key: c.key, label: c.label })),
    ],
    [categories, items],
  );

  const slides = useMemo(() => {
    const list = active === ALL ? items : items.filter((i) => i.category === active);
    const sorted = [...list].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
    const base: Omit<Slide, "key" | "clone">[] = sorted.map((item) => ({ item }));
    if (active === ALL) base.push({});
    const out: Slide[] = [];
    for (let rep = 0; base.length > 0 && (rep === 0 || out.length < MIN_SLIDES); rep++) {
      base.forEach((b, i) => out.push({ ...b, key: `${b.item?.id ?? "next"}-${rep}-${i}`, clone: rep > 0 }));
    }
    return out;
  }, [active, items]);

  useEffect(() => {
    motionState.current.halt = Boolean(open) || userPaused || reduce;
  }, [open, userPaused, reduce]);

  useEffect(() => {
    const m = motionState.current;
    m.offset = 0;
    const copy = copyRef.current;
    const view = viewportRef.current;
    if (!copy || !view) return;
    const ro = new ResizeObserver(() => (m.width = copy.offsetWidth));
    ro.observe(copy);
    const io = new IntersectionObserver(([e]) => (m.onScreen = e.isIntersecting));
    io.observe(view);

    let raf = 0;
    let last = 0;
    const tick = (t: number) => {
      const dt = last ? Math.min(64, t - last) : 0;
      last = t;
      if (m.onScreen && m.width > 0) {
        if (!m.drag) {
          const target = m.halt || m.focus ? 0 : m.hover ? CRUISE * 0.3 : CRUISE;
          m.speed += (target - m.speed) * Math.min(1, dt / 350);
          m.offset += m.dir * m.speed * (dt / 1000);
        }
        m.offset %= m.width;
        if (m.offset > 0) m.offset -= m.width;
        if (railRef.current) railRef.current.style.transform = `translate3d(${m.offset}px,0,0)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [active]);

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const m = motionState.current;
    m.drag = { startX: e.clientX, lastX: e.clientX, lastT: e.timeStamp, v: 0, moved: 0 };

    const move = (ev: PointerEvent) => {
      const d = m.drag;
      if (!d) return;
      const dx = ev.clientX - d.lastX;
      const dt = Math.max(1, ev.timeStamp - d.lastT);
      d.v = d.v * 0.6 + (dx / dt) * 0.4;
      d.moved += Math.abs(dx);
      d.lastX = ev.clientX;
      d.lastT = ev.timeStamp;
      m.offset += dx;
    };
    const up = (ev: PointerEvent) => {
      const d = m.drag;
      m.drag = null;
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      if (!d || d.moved < 6) return;
      m.swallowClick = true;
      setTimeout(() => (m.swallowClick = false), 0);
      const travel = ev.clientX - d.startX;
      if (Math.abs(travel) > 12) m.dir = travel > 0 ? 1 : -1;
      if (ev.timeStamp - d.lastT < 120) m.speed = Math.min(2400, Math.max(CRUISE, Math.abs(d.v) * 1000));
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
  };

  const copies = [0, 1];

  return (
    <div id="gw-portfolio-gallery">
      <div
        role="tablist"
        aria-label="Filter work by category"
        className={`flex flex-wrap items-center justify-center gap-2.5 ${hideFilters ? "hidden" : ""}`}
      >
        {filters.map((f) => {
          const isActive = f.key === active;
          return (
            <button
              key={f.key}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(f.key)}
              className={`rounded-full border-2 px-5 py-2 font-heading text-sm font-semibold transition-colors ${
                isActive
                  ? "border-[#03101d] bg-ghl-yellow text-[#03101d]"
                  : "border-ink/25 text-foreground/75 hover:border-ink hover:text-foreground"
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      <div
        ref={viewportRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Our work"
        onPointerDown={onPointerDown}
        onPointerEnter={(e) => e.pointerType === "mouse" && (motionState.current.hover = true)}
        onPointerLeave={() => (motionState.current.hover = false)}
        onFocus={(e) => (motionState.current.focus = e.target.matches(":focus-visible"))}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) motionState.current.focus = false;
        }}
        onClickCapture={(e) => {
          if (motionState.current.swallowClick) {
            e.preventDefault();
            e.stopPropagation();
          }
        }}
        onDragStart={(e) => e.preventDefault()}
        className="relative left-1/2 mt-10 w-screen -translate-x-1/2 cursor-grab touch-pan-y overflow-hidden select-none active:cursor-grabbing mask-[linear-gradient(to_right,transparent,#000_5%,#000_95%,transparent)]"
      >
        <div ref={railRef} key={active} className="flex w-max pt-2 pb-10 will-change-transform">
          {copies.map((copy) => (
            <ul
              key={copy}
              ref={copy === 0 ? copyRef : undefined}
              aria-hidden={copy > 0 || undefined}
              className="flex shrink-0 gap-5 pr-5"
            >
              {slides.map((slide, i) => {
                const clone = copy > 0 || slide.clone;
                return (
                  <li
                    key={`${copy}-${slide.key}`}
                    className={SLIDE}
                    aria-roledescription={clone ? undefined : "slide"}
                    aria-hidden={clone || undefined}
                    aria-label={clone ? undefined : `${i + 1} of ${slides.filter((x) => !x.clone).length}`}
                  >
                    {slide.item ? (
                      <WorkTile
                        item={slide.item}
                        tone={categoryIndex(categories, slide.item.category)}
                        clone={clone}
                        onOpen={() => setOpen(slide.item!)}
                      />
                    ) : (
                      <NextProjectTile steps={steps} clone={clone} />
                    )}
                  </li>
                );
              })}
            </ul>
          ))}
        </div>
      </div>

      <div className="-mt-4 flex items-center justify-between gap-4">
        <p className="inline-flex items-center gap-2 text-sm text-muted">
          <MoveHorizontal size={16} aria-hidden="true" />
          {reduce ? "Drag to browse" : "Drag either way to steer"}
          <span className="hidden sm:inline">· click a project for the case study</span>
        </p>
        {!reduce && (
          <button
            type="button"
            onClick={() => setUserPaused((p) => !p)}
            aria-pressed={userPaused}
            aria-label={userPaused ? "Play work carousel" : "Pause work carousel"}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-ink bg-background text-foreground transition-colors hover:bg-ghl-yellow hover:text-[#03101d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            {userPaused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
          </button>
        )}
      </div>

      {open && <CaseStudy key={open.id} item={open} onClose={close} />}
    </div>
  );
}
