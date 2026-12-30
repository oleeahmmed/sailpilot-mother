"use client";

import { useEffect, useRef, useState } from "react";
import { taka } from "@/lib/format";
import { PRODUCTS, type Product } from "@/lib/products";
import { prefersReduced } from "@/lib/motion";
import { AnimatedTaka } from "@/components/ui/AnimatedTaka";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { Segmented } from "@/components/ui/Segmented";
import { ProductImg } from "@/components/mocks/ProductImg";
import { Receipt, type ReceiptLine } from "@/components/mocks/Receipt";

const ITEMS: Product[] = [...PRODUCTS, { id: "dates2", name: "Ajwa dates 1 kg", price: 1400, img: "ajwa-dates.jpg" }];
const byId = (id: string) => ITEMS.find((p) => p.id === id)!;

type Cart = [id: string, qty: number][];
type Printed = { number: string; lines: ReceiptLine[] };

/** A working till: tap products, change the discount, place the sale and a receipt prints. */
export function PointOfSale() {
  const [cart, setCart] = useState<Cart>([["dates", 1], ["turmeric", 2]]);
  const [fresh, setFresh] = useState<string | null>("turmeric");
  const [pops, setPops] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [printed, setPrinted] = useState<Printed | null>(null);
  const saleNo = useRef(301);
  const lines = useRef<HTMLUListElement>(null);
  const paper = useRef<HTMLDivElement>(null);

  const sub = cart.reduce((s, [id, q]) => s + byId(id).price * q, 0);
  const off = Math.round((sub * discount) / 100);
  const vat = Math.round((sub - off) * 0.05);
  const total = sub - off + vat;

  const add = (id: string, d = 1) => {
    setCart((cur) => {
      const has = cur.find(([i]) => i === id);
      const q = (has?.[1] ?? 0) + d;
      if (q <= 0) return cur.filter(([i]) => i !== id);
      return has ? cur.map(([i, n]) => (i === id ? [i, q] : [i, n])) : [...cur, [id, q]];
    });
    if (d > 0) { setFresh(id); setPops((n) => n + 1); }
  };

  useEffect(() => {
    if (fresh && lines.current) lines.current.scrollTop = cart.findIndex(([i]) => i === fresh) * 44;
  }, [cart, fresh]);

  const place = () => {
    if (!cart.length) return;
    const sold: ReceiptLine[] = cart.map(([id, qty]) => ({ name: byId(id).name, price: byId(id).price, qty }));
    if (off) sold.push({ name: `Discount ${discount}%`, price: -off, qty: 1 });
    setPrinted({ number: `POS-${++saleNo.current}`, lines: sold });
    setCart([]); setFresh(null);
    if (innerWidth < 1100) paper.current?.scrollIntoView({ behavior: prefersReduced() ? "auto" : "smooth", block: "nearest" });
  };

  return (
    <section className="section pos" id="pos" aria-labelledby="posTitle">
      <div className="wrap">
        <SectionHead
          split way="At the counter" id="posTitle" title="Ring up a sale. Go on, tap the shelf"
          lead="Scan or tap, add a member by phone, apply a discount or coupon and print. Each product variant gets its own tile, and receipts go to a USB thermal printer or an A4 slip."
        />
        <Reveal className="till">
          <div className="till__shelf">
            {ITEMS.map((p) => {
              const q = cart.find(([i]) => i === p.id)?.[1];
              return (
                <button key={p.id} type="button" onClick={() => add(p.id)}>
                  <ProductImg product={p} />
                  <span>{p.name}<small>{taka(p.price)}</small></span>
                  {q && <em key={fresh === p.id ? pops : "n"}>{q}</em>}
                </button>
              );
            })}
          </div>
          <div className="till__cart">
            <header><b>Current sale</b><button type="button" className="till__clear" onClick={() => { setCart([]); setFresh(null); }}>Clear</button></header>
            <ul ref={lines} aria-live="polite">
              {cart.length ? cart.map(([id, q]) => {
                const p = byId(id);
                return (
                  <li key={id} className={id === fresh ? "is-new" : ""}>
                    <span>{p.name}</span>
                    <span className="qty">
                      <button type="button" aria-label={`One less ${p.name}`} onClick={() => add(id, -1)}>−</button>
                      <b>{q}</b>
                      <button type="button" aria-label={`One more ${p.name}`} onClick={() => add(id, 1)}>+</button>
                    </span>
                    <b className="num">{taka(p.price * q)}</b>
                  </li>
                );
              }) : <li className="empty">Tap a product to start a sale</li>}
            </ul>
            <div className="till__sum">
              <Segmented
                label="Discount" value={String(discount)} onChange={(v) => setDiscount(Number(v))}
                options={[{ value: "0", label: "No discount" }, { value: "5", label: "5%" }, { value: "10", label: "10%" }]}
              />
              <p><span>Subtotal</span><span>{taka(sub)}</span></p>
              <p><span>Discount</span><span>− {taka(off)}</span></p>
              <p><span>VAT 5%</span><span>{taka(vat)}</span></p>
              <p className="till__total"><span>Total</span><AnimatedTaka value={total} /></p>
              <button type="button" className="btn btn--sea" disabled={!cart.length} onClick={place}>Place order and print</button>
            </div>
          </div>
          <div className="till__printer" aria-live="polite">
            <div className="till__slot" />
            <div className="till__paper" ref={paper}>
              {printed
                ? <div className="print" key={printed.number}><Receipt shop="Nodi Pantry" number={printed.number} lines={printed.lines} vat={5} /></div>
                : <p className="idle">Your receipt prints here</p>}
            </div>
          </div>
        </Reveal>
        <p className="note" style={{ marginTop: 16 }}>A working demonstration with sample products. Nothing is saved or sent.</p>
      </div>
    </section>
  );
}
