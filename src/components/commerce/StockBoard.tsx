"use client";

import { useState, type CSSProperties } from "react";
import { cleanCode } from "@/lib/barcode";
import { Reveal } from "@/components/ui/Reveal";
import { Barcode } from "@/components/mocks/Barcode";

const PLACES: { name: string; x: string; y: string; facts: [string, string][] }[] = [
  { name: "Main warehouse", x: "18%", y: "25%", facts: [["Products held", "184"], ["Stock value", "৳6,42,500"], ["Low stock", "7"]] },
  { name: "Dhanmondi branch", x: "63%", y: "37%", facts: [["Products held", "96"], ["Sold this month", "৳2,18,400"], ["Low stock", "3"]] },
  { name: "Uttara branch", x: "48%", y: "80%", facts: [["Products held", "71"], ["Sold this month", "৳1,54,900"], ["Low stock", "5"]] },
  { name: "Honey vendor", x: "84%", y: "22%", facts: [["Products supplied", "6"], ["Sales this month", "৳84,200"], ["Gross profit", "৳19,300"]] },
];

/** A barcode label you can type into, and a map of the places stock sits. */
export function StockBoard() {
  const [sku, setSku] = useState("HONEY-500");
  const [place, setPlace] = useState(0);
  const code = cleanCode(sku) || "SKU";

  return (
    <div className="stock__grid">
      <Reveal className="label-maker">
        <div className="label-maker__sheet">
          <div className="tag">
            <b>Sundarban honey</b>
            <div><Barcode text={code} /></div>
            <p><span className="mono">{code}</span><b>৳650</b></p>
          </div>
        </div>
        <form className="label-maker__form" onSubmit={(e) => e.preventDefault()}>
          <label>Product code<input value={sku} onChange={(e) => setSku(e.target.value)} maxLength={14} autoComplete="off" spellCheck={false} /></label>
          <p>Type a code to draw its barcode. In the admin you generate, print and scan labels, and import or export products in bulk.</p>
        </form>
      </Reveal>
      <Reveal className="places" delay={2}>
        <div className="places__map">
          <svg viewBox="0 0 520 330" preserveAspectRatio="none" aria-hidden="true">
            <path d="M96 82C190 40 250 150 330 122M96 82C110 180 190 250 250 262M330 122C400 190 330 250 250 262M330 122C380 70 420 70 440 78" className="places__lines" />
          </svg>
          {PLACES.map((p, i) => (
            <button key={p.name} type="button" style={{ "--x": p.x, "--y": p.y } as CSSProperties} aria-pressed={i === place} onClick={() => setPlace(i)}>{p.name}</button>
          ))}
        </div>
        <div className="places__info" aria-live="polite">
          {PLACES[place].facts.map(([k, v]) => <div key={k}><small>{k}</small><b>{v}</b></div>)}
        </div>
      </Reveal>
    </div>
  );
}
