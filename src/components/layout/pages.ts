import { LINKS } from "@/lib/links";

export type PageId = "home" | "commerce" | "softbill";

export const PAGES: { id: PageId; href: string; label: string; color: string }[] = [
  { id: "home", href: "/", label: "Company", color: "#c4441d" },
  { id: "commerce", href: "/commerce", label: "Commerce", color: "#1e6be6" },
  { id: "softbill", href: "/softbill", label: "SoftBill", color: "#d9c900" },
];

export const pageFor = (pathname: string): PageId =>
  pathname.startsWith("/commerce") ? "commerce" : pathname.startsWith("/softbill") ? "softbill" : "home";

type Cta = { href: string; label: string; className: string };
/** The two buttons in the header, per page: [quiet, loud]. */
export const HEADER_CTA: Record<PageId, [Cta, Cta]> = {
  home: [
    { href: LINKS.merchantSignIn, label: "Sign in", className: "btn--ghost" },
    { href: "#choose", label: "Pick a product", className: "" },
  ],
  commerce: [
    { href: LINKS.merchantSignIn, label: "Sign in", className: "btn--ghost" },
    { href: LINKS.createStore, label: "Create your store", className: "btn--sea" },
  ],
  softbill: [
    { href: "#desktop", label: "Windows app", className: "btn--ghost" },
    { href: LINKS.softbill, label: "Open SoftBill", className: "" },
  ],
};
