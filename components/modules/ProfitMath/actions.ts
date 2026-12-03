"use server";

import { captureLead, HighLevelNotConfiguredError } from "@/lib/server/highlevel";
import { EMAIL_RE, field, isBot } from "@/lib/server/validate";

export type EstimateState = { status: "idle" | "success" | "error"; message: string };

/** "Email me this estimate": saves the visitor as a HighLevel lead tagged
 *  `website-estimate`, with the breakdown they built as a note, so the team
 *  (or a HighLevel workflow on that tag) can send it on. */
export async function requestEstimate(_prev: EstimateState, fd: FormData): Promise<EstimateState> {
  if (isBot(fd)) return { status: "success", message: "Got it." };

  const email = field(fd, "email", 200);
  const summary = field(fd, "summary", 1000);
  if (!EMAIL_RE.test(email)) return { status: "error", message: "Enter a valid work email." };

  try {
    await captureLead({
      email,
      source: "growx.studio profit calculator",
      tags: ["website-estimate"],
      note: `Profit calculator estimate:\n${summary}`,
    });
  } catch (err) {
    if (err instanceof HighLevelNotConfiguredError) {
      return { status: "error", message: "This isn't connected yet. Email hi@growx.studio and we'll send it over." };
    }
    console.error("estimate: HighLevel capture failed", err);
    return { status: "error", message: "Something went wrong. Email hi@growx.studio and we'll send it over." };
  }
  return { status: "success", message: `Got it. We'll email this breakdown to ${email} within one business day.` };
}
