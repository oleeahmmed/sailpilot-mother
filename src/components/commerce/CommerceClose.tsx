"use client";

import Link from "next/link";
import type { ChartOptions } from "@/lib/chart";
import { clamp } from "@/lib/format";
import { LINKS } from "@/lib/links";
import { Icon } from "@/components/ui/Icon";
import { Nightfall } from "@/components/ui/Nightfall";

const NIGHT: ChartOptions = {
  theme: "night",
  seed: 57,
  islands: () => [{ x: 0.92, y: 0.2, r: 0.18 }],
  calm: (u) => clamp((0.7 - u) / 0.4) * 0.5,
  route: () => [
    [-0.02, 0.9],
    [0.28, 0.8],
    [0.52, 0.93],
    [0.76, 0.78],
    [1.03, 0.82],
  ],
};

export function CommerceClose() {
  return (
    <Nightfall
      chart={NIGHT}
      way="Cast off"
      title="Your first product can be on sale today"
    >
      <a className="btn btn--sea" href={LINKS.createStore}>
        Create your store <Icon name="arrow" />
      </a>
      <Link className="btn btn--ghost" href="/softbill">
        Billing only? See SoftBill
      </Link>
    </Nightfall>
  );
}
