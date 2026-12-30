"use client";

import { useState, type CSSProperties } from "react";
import { taka } from "@/lib/format";
import { Reveal } from "@/components/ui/Reveal";
import { Segmented } from "@/components/ui/Segmented";
import { Tilt } from "@/components/ui/Tilt";
import { Invoice, type InvoiceLine } from "@/components/mocks/Invoice";

const LINES: InvoiceLine[] = [
  { name: "Office chair", note: "1 year warranty", price: 6500, qty: 2 },
  { name: "Study desk", price: 8200, qty: 1 },
  { name: "Delivery", price: 600, qty: 1 },
];
const PALETTE = [["Sky", "#1d97d4", "#14213d"], ["Forest", "#1f8a5b", "#10362a"], ["Brick", "#c4441d", "#3a1d14"], ["Plum", "#a1285c", "#34132a"], ["Amber", "#c98a00", "#2b2410"], ["Graphite", "#59636e", "#1c2126"], ["Teal", "#0b7b8e", "#0b2d36"]];
const DOCS = {
  INVOICE: ["Invoice No", "INV-A-1042", "Due Date"],
  QUOTATION: ["Quote No", "QUO-A-0118", "Valid Until"],
  PROFORMA: ["Proforma No", "PRO-A-0042", "Valid Until"],
  RECEIPT: ["Receipt No", "REC-A-0310", "Due Date"],
} as const;
type Doc = keyof typeof DOCS;

const TOTAL = Math.round(LINES.reduce((s, l) => s + l.price * l.qty, 0) * 1.05);

/** Pick a document type, a colour and how much was paid; the sheet and its watermark follow. */
export function InvoiceStudio() {
  const [doc, setDoc] = useState<Doc>("INVOICE");
  const [color, setColor] = useState(0);
  const [pct, setPct] = useState(60);

  const quote = doc === "QUOTATION";
  const paid = pct === 100 ? TOTAL : Math.round((TOTAL * pct) / 100);
  const [noLabel, number, dueLabel] = DOCS[doc];
  const [, a, b] = PALETTE[color];

  return (
    <section className="section design" id="studio" aria-labelledby="studioTitle">
      <div className="wrap design__in">
        <Reveal className="design__controls">
          <div className="head" style={{ margin: 0 }}>
            <p className="way">The paper you hand over</p>
            <h2 id="studioTitle">Make the bill look like your shop</h2>
            <p className="lead">Edit straight on the sheet. Choose from 8 headers, 7 footers, 6 total box styles and 28 colour palettes, add your logo, and print or save as PDF.</p>
          </div>
          <fieldset>
            <legend>Document</legend>
            <Segmented
              label="Document" value={doc} onChange={setDoc}
              options={(Object.keys(DOCS) as Doc[]).map((k) => ({ value: k, label: k[0] + k.slice(1).toLowerCase() }))}
            />
          </fieldset>
          <fieldset>
            <legend>Colour</legend>
            <div className="swatches" role="group" aria-label="Colour">
              {PALETTE.map(([n, x, y], i) => (
                <button key={n} type="button" aria-label={n} title={n} aria-pressed={i === color} style={{ "--a": x, "--b": y } as CSSProperties} onClick={() => setColor(i)} />
              ))}
            </div>
          </fieldset>
          <fieldset className="pay-field" hidden={quote}>
            <legend>Money received</legend>
            <input className="pay-range" type="range" min={0} max={100} step={5} value={pct} aria-label="Amount received" onChange={(e) => setPct(Number(e.target.value))} />
            <div className="pay__row">
              <output className="num">{taka(paid)}</output>
              <Segmented
                label="Quick amounts" value={[0, 50, 100].includes(pct) ? String(pct) : null} onChange={(v) => setPct(Number(v))}
                options={[{ value: "0", label: "None" }, { value: "50", label: "Half" }, { value: "100", label: "Full" }]}
              />
            </div>
            <p className="note">The status and watermark follow the money</p>
          </fieldset>
        </Reveal>
        <Reveal className="design__paper" delay={2} data-tilt-zone="">
          <Tilt max={4}>
            <Invoice
              title={doc} noLabel={noLabel} number={number} dueLabel={dueLabel}
              company="Padma Furniture" tagline="Made to order in Dhaka" customer="Karim Enterprise"
              lines={LINES} vat={5} paid={quote ? 0 : paid} stamp={quote ? "QUOTATION" : undefined}
              style={{ "--i-a": a, "--i-b": b } as CSSProperties}
            />
          </Tilt>
        </Reveal>
      </div>
    </section>
  );
}
