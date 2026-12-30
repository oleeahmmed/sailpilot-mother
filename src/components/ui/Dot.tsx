import type { CSSProperties } from "react";

/** The small coloured dot that marks a product. */
export function Dot({ color }: { color: string }) {
  return <span className="dot" style={{ "--c": color } as CSSProperties} />;
}

export const COLORS = { commerce: "#1e6be6", softbill: "#d9c900", company: "#c4441d" } as const;
