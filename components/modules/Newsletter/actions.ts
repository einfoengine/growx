"use server";

import { captureLead, HighLevelNotConfiguredError } from "@/lib/server/highlevel";
import { EMAIL_RE, isBot } from "@/lib/server/validate";
import type { NewsletterState } from "./state";


/**
 * Server Action behind every playbook/newsletter form. The subscriber is saved
 * as a HighLevel contact tagged `playbooks-request`; a HighLevel workflow on
 * that tag sends the playbooks and the list emails.
 */
export async function subscribeToNewsletter(
  _prevState: NewsletterState,
  formData: FormData,
): Promise<NewsletterState> {
  const email = String(formData.get("email") ?? "").trim();

  if (isBot(formData)) return { status: "success", message: "You're in." };
  if (!email) return { status: "error", message: "Enter your email to get the playbooks." };
  if (!EMAIL_RE.test(email)) return { status: "error", message: "That doesn't look like a valid email." };

  try {
    await captureLead({
      email,
      source: "growx.studio playbooks signup",
      tags: ["playbooks-request", "newsletter"],
    });
  } catch (err) {
    if (err instanceof HighLevelNotConfiguredError) {
      return {
        status: "error",
        message: "Signup isn't connected yet. Email hi@growx.studio and we'll send the playbooks.",
      };
    }
    console.error("newsletter: HighLevel capture failed", err);
    return { status: "error", message: "Something went wrong. Please try again in a moment." };
  }

  return { status: "success", message: `You're in. The playbooks are on their way to ${email}.` };
}
