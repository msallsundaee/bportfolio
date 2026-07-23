import type { Metadata } from "next";

import { SiteShell } from "@/components/layout/site-shell";
import { ContactColophon } from "@/features/contact/components/contact-colophon";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch for commissions and collaborations.",
};

export default function ContactPage() {
  return (
    <SiteShell>
      <main>
        <ContactColophon />
      </main>
    </SiteShell>
  );
}
