"use server";

import { captureLead, HighLevelNotConfiguredError } from "@/lib/server/highlevel";
import { EMAIL_RE, field, isBot } from "@/lib/server/validate";

export type ContactState = {
  status: "idle" | "success" | "error";
  message: string;
  fieldErrors?: Partial<Record<"name" | "email" | "message", string>>;
};

const FALLBACK = "Email hi@growx.studio and a human will reply within 4 business hours.";

export async function submitContact(_prev: ContactState, fd: FormData): Promise<ContactState> {
  // Bots get a quiet success so they learn nothing.
  if (isBot(fd)) return { status: "success", message: "Thanks. We'll be in touch within 4 business hours." };

  const name = field(fd, "name", 120);
  const email = field(fd, "email", 200);
  const company = field(fd, "company", 160);
  const phone = field(fd, "phone", 40);
  const need = field(fd, "need", 80);
  const message = field(fd, "message", 4000);

  const fieldErrors: ContactState["fieldErrors"] = {};
  if (!name) fieldErrors.name = "Tell us your name.";
  if (!EMAIL_RE.test(email)) fieldErrors.email = "Enter a valid work email.";
  if (message.length < 10) fieldErrors.message = "A sentence or two about what you need helps us reply properly.";
  if (Object.keys(fieldErrors).length) {
    return { status: "error", message: "Check the highlighted fields.", fieldErrors };
  }

  try {
    await captureLead({
      name,
      email,
      companyName: company || undefined,
      phone: phone || undefined,
      source: "growx.studio contact form",
      tags: ["website-contact", ...(need ? [`interest:${need}`] : [])],
      note: [`Interested in: ${need || "not specified"}`, "", message].join("\n"),
    });
  } catch (err) {
    if (err instanceof HighLevelNotConfiguredError) {
      return { status: "error", message: `The form isn't connected yet. ${FALLBACK}` };
    }
    console.error("contact form: HighLevel capture failed", err);
    return { status: "error", message: `Something went wrong sending that. ${FALLBACK}` };
  }

  return { status: "success", message: "Got it. A human from the growX team will reply within 4 business hours." };
}
