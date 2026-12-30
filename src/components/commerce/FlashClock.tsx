"use client";

import { useEffect, useRef, useState } from "react";
import { inView, prefersReduced } from "@/lib/motion";

const pad = (n: number) => String(Math.floor(n)).padStart(2, "0");

/** A countdown that only ticks while it is on screen. */
export function FlashClock() {
  const el = useRef<HTMLDivElement>(null);
  const [left, setLeft] = useState(5 * 3600 + 42 * 60 + 18);

  useEffect(() => {
    if (!el.current || prefersReduced()) return;
    let tick = 0;
    const off = inView(
      el.current,
      () => {
        clearInterval(tick);
        tick = window.setInterval(
          () => setLeft((l) => (l > 0 ? l - 1 : 6 * 3600)),
          1000,
        );
      },
      () => clearInterval(tick),
    );
    return () => {
      off();
      clearInterval(tick);
    };
  }, []);

  return (
    <div className="flash__clock num" ref={el}>
      <span>
        <b>{pad(left / 3600)}</b>hours
      </span>
      <span>
        <b>{pad((left / 60) % 60)}</b>min
      </span>
      <span>
        <b>{pad(left % 60)}</b>sec
      </span>
    </div>
  );
}
