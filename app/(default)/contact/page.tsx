import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarDays, Mail } from "lucide-react";
import { getSite } from "@/lib/content";
import Eyebrow from "@/components/elements/Eyebrow";
import InnerHeroBackdrop from "@/components/modules/Hero/InnerHeroBackdrop";
import { accentTile } from "@/lib/ui/accents";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Talk to the growX team about white-label fulfillment for your agency. Send the form or email us and a human replies within 4 business hours.",
};

export default async function ContactRoute() {
  const site = await getSite();

  const side = [
    {
      id: "contact-side-email",
      icon: Mail,
      title: "Email us",
      body: "Goes straight to a human, not a queue.",
      label: site.email,
      href: `mailto:${site.email}`,
      external: true,
    },
    {
      id: "contact-side-call",
      icon: CalendarDays,
      title: "Rather talk it through?",
      body: "Book a 30-minute partner call with the founding team.",
      label: "Pick a time",
      href: "/become-a-partner#gw-mod-book",
      external: false,
    },
  ];

  return (
    <>
      <section id="gw-contact-hero" className="relative isolate overflow-hidden bg-background text-foreground">
        <InnerHeroBackdrop />
        <div className="container-1200 pt-28 pb-16 text-center sm:pt-32 sm:pb-20">
          <div className="mx-auto max-w-2xl">
            <Eyebrow text="Contact" />
            <h1 className="mt-6 font-heading text-4xl leading-[1.22] font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              Let&apos;s talk about your <span className="sticker-highlight">fulfillment.</span>
            </h1>
            <p className="mt-6 text-base text-muted sm:text-lg">
              Tell us what you sell and where delivery is hurting. We&apos;ll come
              back to you within 4 business hours with a straight answer on
              whether we&apos;re a fit.
            </p>
          </div>
        </div>
      </section>

      <section id="gw-contact" className="bg-surface text-foreground">
        <div className="container-1200 gw-section">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
            <div id="contact-form" className="card-ink scroll-mt-28 p-6 sm:p-9">
              <h2 className="font-heading text-2xl font-bold tracking-tight">Send us a message</h2>
              <p className="mt-1.5 mb-7 text-sm text-muted">Three required fields. Takes about a minute.</p>
              <ContactForm />
            </div>

            <aside className="flex flex-col gap-5">
              {side.map((item, i) => {
                const inner = (
                  <>
                    <span className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${accentTile(i + 1)}`}>
                      <item.icon size={20} aria-hidden="true" />
                    </span>
                    <span className="mt-4 block font-heading text-lg font-bold">{item.title}</span>
                    <span className="mt-1 block text-sm text-muted">{item.body}</span>
                    <span className="mt-4 inline-flex items-center gap-2 font-heading text-sm font-semibold text-brand-text">
                      {item.label}
                      <ArrowRight size={15} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </>
                );
                const cls =
                  "card-ink group block p-6 transition-[transform,box-shadow] duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_var(--ink)]";
                return item.external ? (
                  <a key={item.id} id={item.id} href={item.href} className={cls}>
                    {inner}
                  </a>
                ) : (
                  <Link key={item.id} id={item.id} href={item.href} className={cls}>
                    {inner}
                  </Link>
                );
              })}

              <div className="rounded-xl border-2 border-dashed border-ink/25 p-6">
                <p className="font-heading text-xs font-semibold tracking-[0.16em] text-muted uppercase">Follow along</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {site.social.map((s) => (
                    <li key={s.id}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex rounded-full border-2 border-ink bg-background px-3 py-1 font-heading text-xs font-semibold transition-colors hover:bg-ghl-yellow hover:text-[#03101d]"
                      >
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
