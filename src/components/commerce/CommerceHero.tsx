"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { ChartOptions } from "@/lib/chart";
import { clamp } from "@/lib/format";
import { LINKS } from "@/lib/links";
import { inView, prefersReduced } from "@/lib/motion";
import { Depth } from "@/components/ui/Depth";
import { Icon, type IconName } from "@/components/ui/Icon";
import { SeaChart } from "@/components/ui/SeaChart";
import { Tilt } from "@/components/ui/Tilt";
import { Storefront } from "@/components/mocks/Storefront";

const CHART: ChartOptions = {
  seed: 7,
  islands: () => [{ x: 0.9, y: 0.4, r: 0.2 }],
  calm: (u) => clamp((0.6 - u) / 0.3) * 0.7,
};

/* Live activity beside the store: the newest card pushes the others up. */
const FEED: [IconName, string, string, string][] = [
  ["cart", "#175ccc", "New order, ৳1,310", "Cash on delivery, Mirpur"],
  ["check", "#137a4b", "Counter sale, ৳840", "Paid in cash, receipt printed"],
  ["truck", "#c4441d", "Parcel posted", "Order #1047 is with the courier"],
  ["box", "#7a5200", "Low stock", "Mixed nuts 400 g, 3 left"],
  ["heart", "#8e2f52", "New review", "Five stars on Ajwa dates"],
];

function useFeed(stage: React.RefObject<HTMLElement | null>) {
  const [ids, setIds] = useState<number[]>([]);
  useEffect(() => {
    let n = 0,
      timer = 0;
    const push = () => setIds((cur) => [...cur, n++].slice(-4));
    push();
    const first = setTimeout(push, 500);
    const off =
      stage.current && !prefersReduced()
        ? inView(
            stage.current,
            () => {
              clearInterval(timer);
              timer = window.setInterval(push, 2800);
            },
            () => clearInterval(timer),
          )
        : undefined;
    return () => {
      clearTimeout(first);
      clearInterval(timer);
      off?.();
    };
  }, [stage]);
  return ids;
}

export function CommerceHero() {
  const stage = useRef<HTMLDivElement>(null);
  const ids = useFeed(stage);

  return (
    <section className="chero">
      <SeaChart className="chero__sea" options={CHART} />
      <div className="wrap chero__top">
        <div>
          <p className="way fade">Sailpilot Commerce</p>
          <h1 className="lift">
            <span>
              <span style={{ "--d": 1 } as CSSProperties}>
                One shop, online
              </span>
            </span>
            <span>
              <span style={{ "--d": 2 } as CSSProperties}>
                and over the counter
              </span>
            </span>
          </h1>
        </div>
        <div className="chero__side fade" style={{ "--d": 4 } as CSSProperties}>
          <p className="lead">
            Open an online store, ring up walk-in sales and run orders, stock
            and delivery from the same admin and the same catalog.
          </p>
          <div className="actions">
            <a className="btn btn--sea" href={LINKS.createStore}>
              Create your store <Icon name="arrow" />
            </a>
            <a className="btn btn--ghost" href="#pos">
              Try the point of sale
            </a>
          </div>
        </div>
      </div>
      <div className="wrap chero__stage" data-tilt-zone ref={stage}>
        <div className="chero__win">
          <Tilt max={3}>
            <div className="win">
              <div className="win__bar">
                <i />
                <i />
                <i />
                <span>nodipantry.thesailpilot.com</span>
              </div>
              <Storefront count={4} />
            </div>
          </Tilt>
        </div>
        <Depth className="chero__phone" amount={110}>
          <Tilt max={10}>
            <div className="phone">
              <Storefront phone count={4} title="Pantry, packed fresh" />
            </div>
          </Tilt>
        </Depth>
        <Depth className="chero__feed" amount={190} aria-hidden="true">
          {ids.map((id, i) => {
            const [icon, color, title, sub] = FEED[id % FEED.length];
            return (
              <div className="chip-card" data-n={ids.length - 1 - i} key={id}>
                <div className="chip-card__row">
                  <span
                    className="chip-card__ico"
                    style={{ "--c": color } as CSSProperties}
                  >
                    <Icon name={icon} />
                  </span>
                  <div>
                    <b>{title}</b>
                    <br />
                    <small>{sub}</small>
                  </div>
                </div>
              </div>
            );
          })}
        </Depth>
      </div>
    </section>
  );
}
