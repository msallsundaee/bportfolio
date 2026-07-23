import type { Metadata } from "next";

import { SiteShell } from "@/components/layout/site-shell";
import { ToolboxCatalog } from "@/features/toolbox/components/toolbox-catalog";

export const metadata: Metadata = {
  title: "Toolbox",
  description: "Skills and tools organized as a catalog index.",
};

export default function ToolboxPage() {
  return (
    <SiteShell>
      <main>
        <ToolboxCatalog />
      </main>
    </SiteShell>
  );
}
