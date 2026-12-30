"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { prefersReduced, spring } from "@/lib/motion";

/**
 * Pointer tilt for the physical objects (paper, phone, cards). It tilts toward
 * the pointer while the pointer is inside the nearest `[data-tilt-zone]` ancestor.
 */
export function Tilt({ max = 6, className, children }: { max?: number; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReduced() || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let rx = 0, ry = 0;
    const paint = () => { el.style.transform = `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg)`; };
    const sx = spring(0, (v) => { rx = v; paint(); });
    const sy = spring(0, (v) => { ry = v; paint(); });
    const zone = el.closest<HTMLElement>("[data-tilt-zone]") || el;
    const move = (e: PointerEvent) => {
      const r = zone.getBoundingClientRect();
      sy.to(((e.clientX - r.left) / r.width - 0.5) * max);
      sx.to(-((e.clientY - r.top) / r.height - 0.5) * max);
    };
    const leave = () => { sx.to(0); sy.to(0); };
    zone.addEventListener("pointermove", move);
    zone.addEventListener("pointerleave", leave);
    return () => {
      zone.removeEventListener("pointermove", move);
      zone.removeEventListener("pointerleave", leave);
      sx.stop(); sy.stop();
    };
  }, [max]);

  return <div ref={ref} className={className} data-tilt={max}>{children}</div>;
}
