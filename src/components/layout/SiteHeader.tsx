"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { watchScroll } from "@/lib/motion";
import { Icon } from "@/components/ui/Icon";
import { Brand } from "./Brand";
import { HEADER_CTA, PAGES, pageFor } from "./pages";

export function SiteHeader() {
  const page = pageFor(usePathname());
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [quiet, loud] = HEADER_CTA[page];

  useEffect(() => watchScroll(() => setSolid(scrollY > 8)), []);
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, []);
  useEffect(() => setOpen(false), [page]);

  return (
    <header className={`nav${solid ? " is-solid" : ""}${open ? " is-open" : ""}`}>
      <div className="wrap nav__in">
        <Brand />
        <nav className="nav__links" aria-label="Products" id="navlinks" onClick={() => setOpen(false)}>
          {PAGES.map((p) => (
            <Link key={p.id} href={p.href} aria-current={p.id === page ? "page" : undefined}>
              <span className="dot" style={{ "--c": p.color } as React.CSSProperties} />
              {p.label}
            </Link>
          ))}
        </nav>
        <div className="nav__cta">
          <CtaLink cta={quiet} />
          <CtaLink cta={loud} />
          <button className="nav__menu" aria-label="Menu" aria-expanded={open} aria-controls="navlinks" onClick={() => setOpen((o) => !o)}>
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>
    </header>
  );
}

function CtaLink({ cta }: { cta: { href: string; label: string; className: string } }) {
  const cls = `btn btn--sm ${cta.className}`.trim();
  return <a className={cls} href={cta.href}>{cta.label}</a>;
}
