"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

/** Picks a route's own closing banner, falling back to the site-wide one. */
export default function CtaBannerSwitch({
  fallback,
  byPath,
}: {
  fallback: ReactNode;
  byPath: Record<string, ReactNode>;
}) {
  const pathname = usePathname();
  return <>{byPath[pathname] ?? fallback}</>;
}
