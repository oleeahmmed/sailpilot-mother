"use client";

import { createElement, useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from "react";

type Props = {
  as?: ElementType;
  className?: string;
  /** Stagger step, 0 to 6; becomes the --d custom property. */
  delay?: number;
  style?: CSSProperties;
  children?: ReactNode;
  [attr: string]: unknown;
};

/** Fades and lifts its content in the first time it scrolls into view. */
export function Reveal({ as = "div", className = "", delay, style, children, ...rest }: Props) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { setShown(true); io.disconnect(); }
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const vars = delay ? ({ "--d": delay, ...style } as CSSProperties) : style;
  return createElement(as, { ...rest, ref, className: `rise${shown ? " in" : ""} ${className}`.trim(), style: vars }, children);
}
