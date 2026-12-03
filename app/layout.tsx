import type { Metadata } from "next";
import { Inter, Poppins, Geist_Mono, Space_Grotesk } from "next/font/google";
import { getSite } from "@/lib/content";
import MotionProvider from "@/components/elements/MotionProvider";
import Analytics from "@/components/elements/Analytics";
import ChatWidget from "@/components/elements/ChatWidget";
import ThemeScript from "@/components/elements/ThemeScript";
import "./globals.css";

// HighLevel-family type: Poppins for headings and labels, Inter for body.
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

// Footer reveal wordmark only (dot-matrix canvas reads the computed family).
const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "700"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return {
    metadataBase: new URL(site.url),
    title: {
      default: `${site.name} | ${site.tagline}`,
      template: `%s | ${site.name}`,
    },
    description: site.description,
    icons: {
      icon: "/assets/growX-favicon.svg",
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      // Light by default; ThemeScript swaps in the saved or system choice
      // before paint.
      data-theme="light"
      className={`${poppins.variable} ${inter.variable} ${geistMono.variable} ${spaceGrotesk.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body
        className="min-h-full flex flex-col"
        suppressHydrationWarning
      >
        <ThemeScript />
        {/* Skip link — must stay the first focusable thing in the body so the
            first Tab on any page offers a jump past the logo + nav + dropdowns
            + CTA straight to <main id="main"> (WCAG 2.4.1). Visually hidden
            until focused. */}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-200 focus:rounded-lg focus:bg-foreground focus:px-4 focus:py-2 focus:text-background"
        >
          Skip to main content
        </a>

        <MotionProvider>{children}</MotionProvider>
        {/* Consent-gated GA4 + Meta pixel; inert until env IDs are set. */}
        <Analytics />
        {/* HighLevel chat widget (floating support bubble), lazy-loaded. */}
        <ChatWidget />
      </body>
    </html>
  );
}
