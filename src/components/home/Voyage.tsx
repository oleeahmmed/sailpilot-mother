"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { clamp } from "@/lib/format";
import { PRODUCTS } from "@/lib/products";
import { pinned } from "@/lib/motion";
import { Icon } from "@/components/ui/Icon";
import { COLORS, Dot } from "@/components/ui/Dot";
import { Barcode } from "@/components/mocks/Barcode";
import { ProductImg } from "@/components/mocks/ProductImg";

type Stop = { product: "softbill" | "commerce"; time: string; title: string; text: string; href: string; art: ReactNode };

const STOPS: Stop[] = [
  {
    product: "softbill", time: "09:00", title: "Open the counter", href: "/softbill#counter",
    text: "Scan a barcode or type a short code with a quantity. The receipt prints on a 58 or 80 mm printer.",
    art: (
      <div className="art-scan">
        <div className="art-scan__field"><span className="mono">3*R5</span><i /></div>
        <div className="art-scan__code"><Barcode text="RICE-5KG" /></div>
        <div className="art-scan__line"><span>Miniket rice 5 kg<small>3 × ৳420</small></span><b>৳1,260</b></div>
      </div>
    ),
  },
  {
    product: "commerce", time: "10:30", title: "An order arrives online", href: "/commerce#orders",
    text: "A shopper checks out on your store, paying cash on delivery or through SSLCommerz. You get the order with its items and address.",
    art: (
      <div className="art-order">
        <div className="art-order__top"><b>Order #1048</b><span>Pending</span></div>
        <div className="art-order__items">{PRODUCTS.slice(0, 3).map((p) => <ProductImg key={p.id} product={p} alt={p.name} />)}</div>
        <div className="art-order__sum"><span>Cash on delivery</span><b>৳1,310</b></div>
      </div>
    ),
  },
  {
    product: "commerce", time: "12:15", title: "Check the buyer, send the parcel", href: "/commerce#orders",
    text: "Look up the phone number’s delivery history, then post the order to Steadfast or Pathao from the same screen.",
    art: (
      <div className="art-fraud">
        <div className="art-fraud__ring" style={{ "--v": 92 } as CSSProperties}><b>92%</b><small>delivered</small></div>
        <div><b>Low risk</b><p>23 of 25 past parcels received</p><span className="art-fraud__btn"><Icon name="truck" />Post to courier</span></div>
      </div>
    ),
  },
  {
    product: "softbill", time: "16:00", title: "Ask for what is owed", href: "/softbill#dues",
    text: "See dues by age, print a statement in Bangla or English, and remind customers by WhatsApp or SMS.",
    art: (
      <div className="art-chat">
        <p lang="bn">প্রিয় রহিম ট্রেডার্স, আপনার বকেয়া ৳২,০০০। বিল INV-A-1042। অনুগ্রহ করে পরিশোধ করবেন।<small>16:02 ✓✓</small></p>
        <span className="mono">Reminder sent on WhatsApp</span>
      </div>
    ),
  },
  {
    product: "softbill", time: "21:00", title: "Close the day", href: "/softbill#books",
    text: "Sales, money received by method, payments out and what the drawer should hold, on one printable sheet.",
    art: (
      <div className="art-close">
        <b>Day closing</b><span className="mono">01 Dec 2026</span>
        <p><span>Sales</span><b>৳48,260</b></p>
        <p><span>Cash received</span><b>৳31,400</b></p>
        <p><span>bKash and Nagad</span><b>৳9,850</b></p>
        <p><span>Paid out</span><b>− ৳6,200</b></p>
        <p className="art-close__t"><span>Cash drawer should gain</span><b>৳25,200</b></p>
      </div>
    ),
  },
];

/** One trading day: the section pins and the five stops slide past along the course. */
export function Voyage() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const course = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(0);

  useEffect(() => {
    const sec = section.current, tr = track.current, co = course.current;
    if (!sec || !tr || !co) return;
    const flat = matchMedia("(max-width: 760px), (max-height: 620px), (prefers-reduced-motion: reduce)");
    const stops = Array.from(tr.children) as HTMLElement[];
    return pinned(sec, (p) => {
      if (flat.matches) { tr.style.transform = ""; return; }
      const eased = clamp((p - 0.06) / 0.86);
      /* travel until the last stop reaches the middle of the screen */
      const last = stops[stops.length - 1];
      const dist = Math.max(0, last.offsetLeft + last.offsetWidth - innerWidth + Math.max(32, (innerWidth - last.offsetWidth) / 3));
      tr.style.transform = `translate3d(${-eased * dist}px,0,0)`;
      co.style.setProperty("--p", eased.toFixed(4));
      setLive(Math.round(eased * (stops.length - 1)));
    });
  }, []);

  return (
    <section className="voyage" id="day" aria-labelledby="dayTitle" ref={section}>
      <div className="voyage__pin">
        <div className="wrap voyage__head">
          <p className="way">One trading day</p>
          <h2 id="dayTitle">From opening the shutter to closing the books</h2>
        </div>
        <div className="voyage__view">
          <ol className="voyage__track" ref={track}>
            {STOPS.map((s, i) => (
              <li key={s.time} className={`stop${i === live ? " is-live" : ""}`} data-p={s.product}>
                <div className="stop__art">{s.art}</div>
                <div className="stop__text">
                  <time className="mono">{s.time}</time>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <Link href={s.href}><Dot color={COLORS[s.product]} />{s.product === "commerce" ? "Commerce" : "SoftBill"}</Link>
                </div>
              </li>
            ))}
          </ol>
          <div className="voyage__course" aria-hidden="true" ref={course}>
            <i />
            <span>
              <svg viewBox="-20 -36 42 50"><path d="M1-32Q18-18 17-2H1Z" fill="#fff" stroke="#0b1d2c" strokeWidth="1.6" /><path d="M-2-26Q-14-14-17-2H-2Z" fill="#c4441d" /><path d="M-18 2H20Q12 12-10 11Z" fill="#0b1d2c" /></svg>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
