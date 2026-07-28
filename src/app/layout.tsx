import type { Metadata } from "next";
import { Anton, JetBrains_Mono, Newsreader } from "next/font/google";

import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

import "./globals.css";

/** Masthead and display headlines. Condensed, heavy, poster-scale. */
const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

/** Running text. A serif drawn for news reading, not for wedding invitations. */
const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-text",
  display: "swap",
  style: ["normal", "italic"],
});

/** Folios, slugs, bylines, and every piece of metadata. */
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang={siteConfig.locale}
      className={cn(
        "h-full antialiased",
        anton.variable,
        newsreader.variable,
        jetbrainsMono.variable,
      )}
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
