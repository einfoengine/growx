"use client";

import { useSyncExternalStore } from "react";
import { NEW_YEAR_OFFER, offerActive } from "@/lib/config/pricing";

const DAY = 86_400_000;
const noop = () => () => {};

/** Whether the New Year offer is live on the visitor's clock, plus whole days
 *  left. The prerendered HTML carries the build-time answer; the client
 *  corrects it on hydration, so an expired offer never shows after Jan 31
 *  even if the page was built before then. */
export function useNewYearOffer(serverActive: boolean) {
  const active = useSyncExternalStore(noop, () => offerActive(), () => serverActive);
  const daysLeft = useSyncExternalStore(
    noop,
    () => Math.max(0, Math.ceil((NEW_YEAR_OFFER.endsAt - Date.now()) / DAY)),
    () => null,
  );
  return { active, daysLeft };
}
