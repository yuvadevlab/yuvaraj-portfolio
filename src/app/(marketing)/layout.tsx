/**
 * @file layout.tsx
 * @description Marketing route-group shell wrapping pages with sticky header and footer.
 */

import type { ReactNode } from "react";
import { SiteFooter } from "@/features/layout/components/SiteFooter";
import { SiteHeader } from "@/features/layout/components/SiteHeader";

export default function MarketingLayout({ children }: { children: ReactNode }) {
  return (
    <div className="pf-shell">
      <SiteHeader />
      <main className="pf-main">{children}</main>
      <SiteFooter />
    </div>
  );
}
