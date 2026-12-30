import type { Metadata } from "next";
import type { ReactNode } from "react";
import { PageShell } from "@/components/layout/PageShell";
import "@/styles/base.css";
import "@/styles/mocks.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://thesailpilot.com"),
  title: { default: "Sailpilot", template: "%s | Sailpilot" },
  openGraph: { siteName: "Sailpilot", type: "website" },
};

/** Marks the document as script-enabled before first paint, so reveals can start hidden. */
const JS_FLAG = `document.documentElement.classList.add("js")`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: JS_FLAG }} />
      </head>
      <body>
        <PageShell>{children}</PageShell>
      </body>
    </html>
  );
}
