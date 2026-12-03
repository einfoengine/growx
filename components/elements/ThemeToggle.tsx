"use client";

import { Moon, Sun } from "lucide-react";

const STORAGE_KEY = "growx-theme";
/** Fired on window after a switch, so the header can re-read its surroundings. */
export const THEME_EVENT = "growx-themechange";

/** Light/dark switch. Stateless: the icon follows <html data-theme> through CSS,
 *  so the server render and the bootstrapped theme never disagree. */
export default function ThemeToggle({ className = "" }: { className?: string }) {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* private mode: the switch still applies for this visit */
    }
    window.dispatchEvent(new CustomEvent(THEME_EVENT, { detail: next }));
  };

  return (
    <button
      id="el-theme-toggle"
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark theme"
      title="Switch theme"
      className={`relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-foreground/20 bg-background/50 text-foreground/80 backdrop-blur-md transition-colors hover:border-foreground/35 hover:bg-background/80 hover:text-foreground ${className}`}
    >
      <Moon size={18} aria-hidden="true" className="[html[data-theme=dark]_&]:hidden" />
      <Sun size={18} aria-hidden="true" className="hidden [html[data-theme=dark]_&]:block" />
    </button>
  );
}
