"use client";

import { useEffect, useRef } from "react";
import { taka } from "@/lib/format";
import { spring, type Spring } from "@/lib/motion";

/** An amount that counts to its new value instead of jumping. */
export function AnimatedTaka({ value, className }: { value: number; className?: string }) {
  const el = useRef<HTMLElement>(null);
  const sp = useRef<Spring | null>(null);

  useEffect(() => {
    sp.current = spring(0, (v) => { if (el.current) el.current.textContent = taka(v); }, { response: 0.35 });
    return () => sp.current?.stop();
  }, []);
  useEffect(() => { sp.current?.to(value); }, [value]);

  return <b ref={el} className={className}>{taka(0)}</b>;
}
