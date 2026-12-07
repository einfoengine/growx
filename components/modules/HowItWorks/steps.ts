/** The five-step "how it works" story, shared by the home-page HowItWorks
 *  timeline and the hero's HowItWorksModal so the two can never drift. Mirrors
 *  the journey on /process (data/pages/process.json). */
export type HowItWorksStep = { n: string; title: string; desc: string };

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    n: "01",
    title: "We make you attractive",
    desc: "A free audit of your own website, profiles and proof, then optional fixes so prospects trust you before they book.",
  },
  {
    n: "02",
    title: "Organize orders in your dashboard",
    desc: "Set up on a 30-minute call. Every client order, brief, deadline and destination kept in one place.",
  },
  {
    n: "03",
    title: "We follow it and deliver",
    desc: "Add an order and that is the instruction. Fixed scope, fixed price, no calls or chasing in between.",
  },
  {
    n: "04",
    title: "Do a pre-ship review",
    desc: "Nothing reaches your client until you approve it. Ask for changes in one place if anything's off.",
  },
  {
    n: "05",
    title: "We deliver where you want",
    desc: "Into your client's HighLevel, website or ad accounts, or as files. Your brand on everything, no growX anywhere.",
  },
];
