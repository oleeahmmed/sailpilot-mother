"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { ChartOptions, Point } from "@/lib/chart";
import { clamp } from "@/lib/format";
import { prefersReduced } from "@/lib/motion";
import { Icon } from "@/components/ui/Icon";
import { SeaChart } from "@/components/ui/SeaChart";
import { Tilt } from "@/components/ui/Tilt";
import { Invoice } from "@/components/mocks/Invoice";
import { Storefront } from "@/components/mocks/Storefront";

/* The course runs under the two product objects; harbour flags sit on its waypoints. */
const route = (W: number): Point[] => W > 960
  ? [[-0.02, 0.9], [0.18, 0.88], [0.38, 0.94], [0.565, 0.865], [0.7, 0.945], [0.835, 0.885], [1.03, 0.93]]
  : [[-0.02, 0.9], [0.14, 0.945], [0.3, 0.905], [0.5, 0.95], [0.66, 0.925], [0.8, 0.955], [1.03, 0.915]];

const CHART: ChartOptions = {
  seed: 23,
  compass: [0.5, 0.17],
  calm: (u, v, W) => (W > 960 ? clamp((0.56 - u) / 0.2) * 0.92 : clamp((0.62 - v) / 0.2) * 0.9),
  islands: (W) => W > 960
    ? [{ x: 0.63, y: 0.46, r: 0.22 }, { x: 0.86, y: 0.52, r: 0.26 }, { x: 0.565, y: 0.9, r: 0.075 }, { x: 0.84, y: 0.92, r: 0.085 }, { x: 0.99, y: 0.08, r: 0.16 }]
    : [{ x: 0.3, y: 0.78, r: 0.4 }, { x: 0.78, y: 0.8, r: 0.45 }],
  route: (W) => route(W),
};

const LINES = [
  { name: "A4 paper, ream", price: 520, qty: 6 },
  { name: "Gel pens, box", price: 240, qty: 4 },
  { name: "Box file", price: 135, qty: 5 },
];

export function HomeHero() {
  const sea = useRef<HTMLDivElement>(null);
  const [flags, setFlags] = useState<CSSProperties[] | null>(null);

  useEffect(() => {
    const place = () => {
      if (!sea.current) return;
      const w = sea.current.getBoundingClientRect().width, pts = route(w);
      const at = w > 960 ? [pts[3], pts[5]] : [pts[1], pts[4]];
      setFlags(at.map(([x, y]) => ({ left: `${x * 100}%`, top: `calc(${y * 100}% - 40px)` })));
    };
    const t = setTimeout(place, prefersReduced() ? 0 : 1600);
    addEventListener("resize", place);
    return () => { clearTimeout(t); removeEventListener("resize", place); };
  }, []);

  const harbours = [
    { cls: "harbour--a", href: "/commerce", n: "01", name: "Commerce" },
    { cls: "harbour--b", href: "/softbill", n: "02", name: "SoftBill" },
  ];

  return (
    <section className="hero">
      <SeaChart ref={sea} className="hero__sea" options={CHART}>
        {harbours.map((h, i) => (
          <Link key={h.name} className={`harbour ${h.cls}${flags ? " is-set" : ""}`} href={h.href} style={flags?.[i]}>
            <span className="mono">Harbour {h.n}</span><b>{h.name}</b>
          </Link>
        ))}
      </SeaChart>
      <div className="wrap hero__in">
        <div className="hero__text">
          <p className="way fade">Made for shops in Bangladesh</p>
          <h1 className="lift">
            <span><span style={{ "--d": 1 } as CSSProperties}>Keep your</span></span>
            <span><span style={{ "--d": 2 } as CSSProperties}>shop on</span></span>
            <span><span style={{ "--d": 3 } as CSSProperties}>course</span></span>
          </h1>
          <p className="lead fade" style={{ "--d": 4 } as CSSProperties}>Sailpilot builds two products. Commerce puts your shop online and runs the counter. SoftBill writes the bills, tracks who owes you and works without internet.</p>
          <div className="actions fade" style={{ "--d": 5 } as CSSProperties}>
            <Link className="btn btn--sea" href="/commerce">Explore Commerce <Icon name="arrow" /></Link>
            <Link className="btn btn--bill" href="/softbill">Explore SoftBill <Icon name="arrow" /></Link>
          </div>
        </div>
        <div className="hero__objects" data-tilt-zone>
          <Link className="hero__phone" href="/commerce" aria-label="Commerce">
            <Tilt max={9}><div className="phone"><Storefront phone count={4} title="Pantry, packed fresh" /></div></Tilt>
          </Link>
          <Link className="hero__sheet" href="/softbill" aria-label="SoftBill">
            <Tilt max={9}><Invoice customer="Rahim Traders" vat={5} paid={3000} lines={LINES} /></Tilt>
          </Link>
          <div className="hero__toast hero__toast--order chip-card">
            <div className="chip-card__row"><span className="chip-card__ico"><Icon name="cart" /></span><div><b>New order, ৳1,310</b><br /><small>Cash on delivery, Mirpur</small></div></div>
          </div>
          <div className="hero__toast hero__toast--paid chip-card">
            <div className="chip-card__row"><span className="chip-card__ico" style={{ "--c": "var(--pos)" } as CSSProperties}><Icon name="check" /></span><div><b>৳3,000 received</b><br /><small>bKash, balance ৳2,000</small></div></div>
          </div>
        </div>
      </div>
    </section>
  );
}
