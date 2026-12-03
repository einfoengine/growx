type Params = Record<string, string | number | undefined>;

type TrackWindow = Window & {
  gtag?: (...args: unknown[]) => void;
  fbq?: (...args: unknown[]) => void;
};

/** Meta standard events for the conversions we care about; anything else is
 *  sent as a custom event. */
const META_EVENT: Record<string, string> = {
  sign_up: "CompleteRegistration",
  generate_lead: "Lead",
  book_call_click: "Schedule",
};

/** Sends one conversion event to GA4 and the Meta pixel. Both only exist after
 *  the visitor accepts cookies (see components/elements/Analytics), so this is
 *  a silent no-op until then. */
export function track(event: string, params: Params = {}) {
  if (typeof window === "undefined") return;
  const w = window as TrackWindow;
  w.gtag?.("event", event, params);
  if (w.fbq) {
    const meta = META_EVENT[event];
    if (meta) w.fbq("track", meta, params);
    else w.fbq("trackCustom", event, params);
  }
}

/** Classifies a clicked same-site link (its hash, else its path) into a CTA
 *  event, or null when it isn't one. */
export function ctaEventFor(href: string): string | null {
  if (href.startsWith("#onboard-")) return "join_click";
  if (href === "#book") return "book_call_click";
  if (href.startsWith("/pricing")) return "pricing_click";
  if (href.startsWith("/become-a-partner")) return "partner_page_click";
  if (href.startsWith("/contact")) return "contact_click";
  return null;
}
