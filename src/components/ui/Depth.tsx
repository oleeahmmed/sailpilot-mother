"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { prefersReduced, through } from "@/lib/motion";

/** Gentle depth: the element drifts against the scroll by up to `amount` pixels. */
export function Depth({ amount, className, children, ...rest }: { amount: number; className?: string; children?: ReactNode; [attr: string]: unknown }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !el.parentElement || prefersReduced()) return;
    const off = through(el.parentElement, (p) => { el.style.translate = `0 ${((0.5 - p) * amount).toFixed(1)}px`; });
    return () => { off(); el.style.translate = ""; };
  }, [amount]);
  return <div ref={ref} className={className} {...rest}>{children}</div>;
}
