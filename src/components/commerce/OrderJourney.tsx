"use client";

import { useEffect, useRef, useState } from "react";
import { through } from "@/lib/motion";
import { Icon } from "@/components/ui/Icon";
import { Barcode } from "@/components/mocks/Barcode";

const LEGS: [title: string, text: string][] = [
  ["The shopper checks out", "Cash on delivery or SSLCommerz, with coupons and loyalty points. There is also a chat-style checkout that asks one question at a time."],
  ["You check the phone number", "See how that buyer’s past parcels went before you pay to ship this one."],
  ["Post it to a courier", "Send the order to Steadfast or Pathao from the order screen and print the invoice."],
  ["Everyone can follow it", "Shoppers track the order on your store. Returns link back to the order if something comes home."],
];

/** Follow one order: as each step scrolls to the middle, its card comes to the front of the deck. */
export function OrderJourney() {
  const section = useRef<HTMLElement>(null);
  const legs = useRef<(HTMLLIElement | null)[]>([]);
  const [leg, setLeg] = useState(0);

  useEffect(() => {
    if (!section.current) return;
    return through(section.current, () => {
      const mid = innerWidth > 960 ? innerHeight * 0.55 : innerHeight * 0.8;
      let best = 0, d = Infinity;
      legs.current.forEach((l, i) => {
        if (!l) return;
        const r = l.getBoundingClientRect(), gap = Math.abs((r.top + r.bottom) / 2 - mid);
        if (gap < d) { d = gap; best = i; }
      });
      setLeg(best);
    });
  }, []);

  const card = (i: number) => `card card--${["checkout", "risk", "post", "track"][i]}${i === leg ? " is-live" : ""}${i < leg ? " is-past" : ""}`;

  return (
    <section className="journey dark" id="orders" aria-labelledby="ordersTitle" ref={section}>
      <div className="wrap journey__in">
        <div className="journey__text">
          <div className="head"><p className="way">From cart to doorstep</p><h2 id="ordersTitle">Follow one order all the way</h2></div>
          <ol className="legs">
            {LEGS.map(([title, text], i) => (
              <li key={title} className={`leg${i === leg ? " is-live" : ""}`} ref={(el) => { legs.current[i] = el; }}>
                <h3>{title}</h3><p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="journey__stage" aria-hidden="true">
          <div className="journey__sticky">
            <div className="deck">
              <article className={card(0)}>
                <div className="phone">
                  <div className="chat">
                    <header><b>Nodi Pantry</b><small>Chat checkout</small></header>
                    <p className="bot">Where should we deliver?</p><p className="me">House 12, Road 5, Mirpur 10</p>
                    <p className="bot">How would you like to pay?</p><p className="me">Cash on Delivery</p>
                    <p className="bot">Total <b>৳1,310</b>. Shall I place the order?</p><span className="chat__go">Place order</span>
                  </div>
                </div>
              </article>
              <article className={card(1)}>
                <div className="panel">
                  <header><b>Delivery history</b><span className="mono">01700-000000</span></header>
                  <div className="gauge">
                    <svg viewBox="0 0 200 112"><path d="M16 100a84 84 0 01168 0" className="gauge__bg" /><path d="M16 100a84 84 0 01168 0" className="gauge__fg" pathLength={100} /></svg>
                    <p><b>92%</b><span>of parcels received</span></p>
                  </div>
                  <dl><div><dt>Sent</dt><dd>25</dd></div><div><dt>Received</dt><dd>23</dd></div><div><dt>Returned</dt><dd>2</dd></div></dl>
                  <p className="panel__verdict"><Icon name="shield" />Low risk</p>
                </div>
              </article>
              <article className={card(2)}>
                <div className="panel panel--slip">
                  <header><b>Order #1048</b><span className="mono">Ready to ship</span></header>
                  <div className="slip__to"><b>Sadia Rahman</b><span>House 12, Road 5, Mirpur 10, Dhaka</span></div>
                  <div><Barcode text="ORD-1048" /></div>
                  <div className="slip__pick"><span className="on">Steadfast</span><span>Pathao</span></div>
                  <p className="slip__cod"><span>Collect on delivery</span><b>৳1,310</b></p>
                  <span className="slip__go"><Icon name="truck" />Post to courier</span>
                </div>
              </article>
              <article className={card(3)}>
                <div className="panel">
                  <header><b>Track order</b><span className="mono">#1048</span></header>
                  <svg className="map" viewBox="0 0 320 150">
                    <path className="map__water" d="M0 96c60-30 90 24 150 4s80-62 170-40v90H0z" />
                    <path className="map__route" d="M34 112C90 40 150 132 196 82s70-40 90-48" />
                    <circle cx="34" cy="112" r="7" /><circle cx="286" cy="34" r="7" className="map__end" />
                    <text x="22" y="138">Your shop</text><text x="238" y="22">Mirpur 10</text>
                  </svg>
                  <ol className="timeline">
                    <li className="done">Order placed<small>10:30</small></li>
                    <li className="done">Confirmed<small>10:48</small></li>
                    <li className="done">With courier<small>12:20</small></li>
                    <li>Delivered<small>Expected tomorrow</small></li>
                  </ol>
                </div>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
