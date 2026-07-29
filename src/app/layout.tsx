import type { Metadata } from "next";
import { EB_Garamond, Playfair_Display } from "next/font/google";

import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

import "./globals.css";

/**
 * Masthead and headlines. A high-contrast Didone in the tradition of engraved
 * magazine nameplates, not a condensed poster grotesque.
 */
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  style: ["normal", "italic"],
});

/**
 * Running text, captions, and small caps. A Renaissance old-style face cut
 * from the Garamond tradition, which is what a printed book actually uses.
 */
const garamond = EB_Garamond({
  subsets: ["latin"],
  variable: "--font-text",
  display: "swap",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  // NOTE: siteConfig.url is a placeholder domain. Update it to the real
  // production URL once the Vercel project (or a custom domain) is live,
  // so social previews and canonical links resolve correctly.
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary",
    title: siteConfig.title,
    description: siteConfig.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang={siteConfig.locale}
      // Tells Next's router the smooth scroll below is intentional, so route
      // transitions don't fight it. See globals.css for the actual rule.
      data-scroll-behavior="smooth"
      className={cn("h-full antialiased", playfair.variable, garamond.variable)}
    >
      <head>
        {/* Scroll reveals are server-rendered hidden. Without JS they would
            never un-hide, so force their final state when scripts are off. */}
        <noscript>
          <style>{`.reveal-root,.reveal-mask>*{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
