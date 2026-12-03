export type NewsletterState = {
  status: "idle" | "success" | "error";
  message: string;
};

export const INITIAL_NEWSLETTER_STATE: NewsletterState = {
  status: "idle",
  message: "",
};
