"use server";

import { captureLead, HighLevelNotConfiguredError } from "@/lib/server/highlevel";
import { EMAIL_RE, field, isBot } from "@/lib/server/validate";

export type OnboardingResult = { ok: boolean; error?: string };

/** Saves a "Join" intake as a HighLevel lead tagged with the chosen plan. The
 *  modal moves on to scheduling either way; a failure only means the team
 *  hears about the visitor through the booking or the email fallback. */
export async function submitOnboarding(fd: FormData): Promise<OnboardingResult> {
  if (isBot(fd)) return { ok: true };

  const name = field(fd, "name", 120);
  const email = field(fd, "email", 200);
  const company = field(fd, "company", 160);
  const phone = field(fd, "phone", 40);
  const handoff = field(fd, "handoff", 2000);
  const plan = field(fd, "plan", 40).toLowerCase() || "free";
  const context = field(fd, "context", 4000);
  const billing = field(fd, "billing", 20);
  const offer = field(fd, "offer", 40);

  if (!name || !EMAIL_RE.test(email) || !company) {
    return { ok: false, error: "Add your name, a valid work email and your agency name." };
  }

  try {
    await captureLead({
      name,
      email,
      companyName: company,
      phone: phone || undefined,
      source: "growx.studio join form",
      tags: ["website-signup", `plan:${plan}`, ...(billing ? [`billing:${billing}`] : []), ...(offer ? [offer] : [])],
      note: [
        `Plan: ${plan}${billing ? ` (${billing})` : ""}`,
        offer && `Offer: ${offer}`,
        handoff && `Wants to hand off: ${handoff}`,
        context && `Order draft: ${context}`,
      ]
        .filter(Boolean)
        .join("\n"),
    });
  } catch (err) {
    if (!(err instanceof HighLevelNotConfiguredError)) console.error("join form: HighLevel capture failed", err);
    return { ok: false };
  }
  return { ok: true };
}
