"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { pageFor } from "./pages";

/** Header, page and footer, tagged with the page so its colours can be scoped. */
export function PageShell({ children }: { children: ReactNode }) {
  const page = pageFor(usePathname());
  return (
    <div data-page={page} className="site">
      <a className="skip" href="#main">Skip to content</a>
      <SiteHeader />
      {children}
      <SiteFooter />
    </div>
  );
}
