"use client";

import { useEffect, useRef, useState } from "react";
import { taka } from "@/lib/format";
import { once } from "@/lib/motion";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { Ticks } from "@/components/ui/Ticks";
import { Tilt } from "@/components/ui/Tilt";
import { QrCode } from "@/components/mocks/QrCode";
import { Receipt, type ReceiptLine } from "@/components/mocks/Receipt";

/* The same "qty*code" shorthand the app reads. */
const STOCK: Record<string, [name: string, price: number]> = {
  R5: ["Miniket rice 5 kg", 420], OIL: ["Mustard oil 1 L", 310], PEN: ["Ball pen", 6], A4: ["A4 paper, ream", 520], TEA: ["Tea 400 g", 245],
};

function parse(s: string) {
  const t = s.trim().toUpperCase();
  let m = t.match(/^(\d+(?:\.\d+)?)\s*[*X×]\s*(.+)$/);
  if (m) return { qty: +m[1], term: m[2].trim() };
  m = t.match(/^(.+?)\s*[*×]\s*(\d+(?:\.\d+)?)$/);
  if (m) return { qty: +m[2], term: m[1].trim() };
  return { qty: 1, term: t };
}

type Sale = [code: string, qty: number][];
const INITIAL: Sale = [["R5", 3], ["OIL", 2], ["PEN", 10]];
const soldLines = (sale: Sale): (ReceiptLine & { code: string })[] => sale.map(([code, qty]) => ({ code, name: STOCK[code][0], price: STOCK[code][1], qty }));

/** Scan or type a short code, watch the sale build, print the receipt, pay by QR. */
export function Counter() {
  const [sale, setSale] = useState<Sale>(INITIAL);
  const [fresh, setFresh] = useState<string | null>(null);
  const [miss, setMiss] = useState("");
  const [input, setInput] = useState("2*TEA");
  const [printed, setPrinted] = useState<{ number: string; lines: ReceiptLine[] } | null>(null);
  const recNo = useRef(1042);
  const saleRef = useRef(sale);
  saleRef.current = sale;
  const roll = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);

  const scan = (raw: string) => {
    const { qty, term } = parse(raw);
    if (!term || !qty) return;
    if (!STOCK[term]) { setMiss(term); return; }
    setMiss("");
    setSale((cur) => (cur.some(([c]) => c === term) ? cur.map(([c, q]) => (c === term ? [c, q + qty] : [c, q])) : [...cur, [term, qty]]));
    setFresh(term);
  };

  const print = () => {
    const lines = soldLines(saleRef.current);
    if (!lines.length) return;
    setPrinted({ number: `INV-A-${recNo.current++}`, lines });
  };
  useEffect(() => (roll.current ? once(roll.current, print, 0.2) : undefined), []);

  useEffect(() => { if (list.current) list.current.scrollTop = 0; }, [sale, miss]);

  const lines = soldLines(sale).reverse().sort((a, b) => Number(b.code === fresh) - Number(a.code === fresh));
  const total = lines.reduce((s, l) => s + l.price * l.qty, 0);

  return (
    <section className="section counter dark" id="counter" aria-labelledby="counterTitle">
      <div className="wrap">
        <SectionHead
          split way="A queue at the counter" id="counterTitle" title="Three of that, one of this, printed"
          lead="Use a USB or Bluetooth barcode scanner, or type a short code with a quantity. Print a 58 or 80 mm receipt or a full A4 invoice, with your bKash, Nagad or Rocket number on it."
        />
        <Reveal className="bench">
          <div className="scanbox">
            <form onSubmit={(e) => { e.preventDefault(); scan(input); setInput(""); field.current?.focus({ preventScroll: true }); }}>
              <label htmlFor="scan">Scan or type</label>
              <div>
                <input id="scan" ref={field} value={input} onChange={(e) => setInput(e.target.value)} autoComplete="off" spellCheck={false} />
                <button className="btn btn--bill" type="submit">Add</button>
              </div>
            </form>
            <div className="codes" role="group" aria-label="Sample short codes">
              {Object.entries(STOCK).map(([c, [n]]) => <button key={c} type="button" onClick={() => scan(c)}><b>{c}</b>{n}</button>)}
            </div>
            <ul ref={list} aria-live="polite">
              {miss && <li className="miss">No product with the code “{miss}”. Try one above</li>}
              {lines.map((l) => (
                <li key={l.code} className={l.code === fresh ? "is-new" : ""}>
                  <span>{l.qty} × {l.name}</span><b className="num">{taka(l.price * l.qty)}</b>
                </li>
              ))}
            </ul>
            <p className="scanbox__total"><span>Total</span><b className="num">{taka(total)}</b></p>
            <button type="button" className="btn btn--foam" disabled={!sale.length} onClick={print}><Icon name="print" />Print receipt</button>
          </div>
          <div className="printer">
            <div className="printer__body"><span /></div>
            <div className="printer__paper" ref={roll}>
              {printed && <div className="print" key={printed.number}><Receipt number={printed.number} lines={printed.lines} /></div>}
            </div>
          </div>
          <div className="wallet" data-tilt-zone>
            <Tilt className="wallet__card" max={12}>
              <b>Pay with bKash</b>
              <div className="wallet__qr"><QrCode text="Sample bKash number 01700-000000" /></div>
              <span className="num">01700-000000</span>
              <small>Merchant, sample number</small>
            </Tilt>
            <Ticks items={[["Returns and exchanges", "Goods go back to stock, money is refunded or kept as credit"], ["Part payments", "Record each one with its date, method and reference"]]} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
