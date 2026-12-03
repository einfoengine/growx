// Deliberately loose — catches typos without rejecting valid addresses.
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Trimmed, length-capped string field from a form submission. */
export function field(fd: FormData, name: string, max = 500): string {
  return String(fd.get(name) ?? "").trim().slice(0, max);
}

/** Honeypot: real visitors never see or fill the `website` field. */
export function isBot(fd: FormData): boolean {
  return field(fd, "website") !== "";
}
