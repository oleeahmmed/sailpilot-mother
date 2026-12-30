"use client";

import { useEffect, useRef, type ReactNode, type Ref } from "react";
import { drawSeaChart, type ChartOptions } from "@/lib/chart";

const fill = { position: "absolute", inset: 0, width: "100%", height: "100%" } as const;

/**
 * Procedural sea chart behind its children. Pass a module-level `options`
 * object so the chart is drawn once and redrawn only when the box resizes.
 */
export function SeaChart({ options, className, children, ref }: { options: ChartOptions; className?: string; children?: ReactNode; ref?: Ref<HTMLDivElement> }) {
  const host = useRef<HTMLDivElement | null>(null);
  const setHost = (el: HTMLDivElement | null) => {
    host.current = el;
    if (typeof ref === "function") ref(el);
    else if (ref) ref.current = el;
  };
  const base = useRef<HTMLCanvasElement>(null);
  const live = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!host.current || !base.current || !live.current) return;
    return drawSeaChart(host.current, base.current, live.current, options);
  }, [options]);

  return (
    <div ref={setHost} className={className}>
      <canvas ref={base} aria-hidden="true" style={fill} />
      <canvas ref={live} aria-hidden="true" style={fill} />
      {children}
    </div>
  );
}
