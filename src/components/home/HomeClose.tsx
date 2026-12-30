"use client";

import type { ChartOptions } from "@/lib/chart";
import { clamp } from "@/lib/format";
import { LINKS } from "@/lib/links";
import { Nightfall } from "@/components/ui/Nightfall";

const NIGHT: ChartOptions = {
  theme: "night", seed: 41,
  islands: () => [{ x: 0.62, y: 0.22, r: 0.14 }, { x: 0.93, y: 0.35, r: 0.17 }],
  calm: (u) => clamp((0.75 - u) / 0.4) * 0.5,
  route: () => [[-0.02, 0.86], [0.25, 0.93], [0.5, 0.8], [0.75, 0.9], [1.03, 0.76]],
};

export function HomeClose() {
  return (
    <Nightfall chart={NIGHT} way="Set sail" title="Start with the part of your shop that hurts most today">
      <a className="btn btn--sea" href={LINKS.createStore}>Create your store</a>
      <a className="btn btn--bill" href={LINKS.softbill}>Open SoftBill</a>
    </Nightfall>
  );
}
