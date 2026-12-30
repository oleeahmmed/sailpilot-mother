import type { ReactNode } from "react";
import type { ChartOptions } from "@/lib/chart";
import { Reveal } from "./Reveal";
import { SeaChart } from "./SeaChart";

/** The dark closing band: a night chart with one line and the calls to action. */
export function Nightfall({ chart, way, title, children }: { chart: ChartOptions; way: string; title: string; children: ReactNode }) {
  return (
    <section className="nightfall dark">
      <SeaChart className="nightfall__sea" options={chart} />
      <div className="wrap section close__in">
        <Reveal className="head" style={{ margin: 0 }}><p className="way">{way}</p><h2>{title}</h2></Reveal>
        <Reveal className="actions" delay={2}>{children}</Reveal>
      </div>
    </section>
  );
}
