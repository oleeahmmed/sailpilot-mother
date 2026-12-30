import type { CSSProperties } from "react";
import { money } from "@/lib/format";

export type InvoiceLine = { name: string; price: number; qty: number; note?: string; fresh?: boolean };

export type InvoiceData = {
  title?: string;
  noLabel?: string;
  number?: string;
  date?: string;
  dueLabel?: string;
  due?: string;
  company?: string;
  tagline?: string;
  customer?: string;
  phone?: string;
  lines?: InvoiceLine[];
  discount?: number;
  vat?: number;
  paid?: number;
  /** Watermark. Defaults to DUE, PARTIALLY PAID or PAID from the money received. */
  stamp?: string;
  minRows?: number;
};

/** The A4 sheet. All names and numbers are sample data. */
export function Invoice({
  title = "INVOICE", noLabel = "Invoice No", number = "INV-A-1042", date = "01 Dec 2026", dueLabel = "Due Date", due = "16 Dec 2026",
  company = "Meghna Traders", tagline = "Stationery and office supply", customer = "Rahim Traders", phone = "01700-000000",
  lines = [], discount = 0, vat = 0, paid = 0, stamp, minRows = 3, style,
}: InvoiceData & { style?: CSSProperties }) {
  const sub = lines.reduce((s, l) => s + l.qty * l.price, 0);
  const disc = (sub * discount) / 100;
  const tax = ((sub - disc) * vat) / 100;
  const total = sub - disc + tax;
  const state = stamp !== undefined ? stamp : paid <= 0 ? "DUE" : paid >= total ? "PAID" : "PARTIALLY PAID";
  const blanks = Math.max(0, minRows - lines.length);

  return (
    <div
      className="sheet"
      role="img"
      aria-label={`Sample ${title.toLowerCase()} made in SoftBill for ${customer || "a customer"}`}
      style={style}
    >
      <div className="inv" aria-hidden="true">
        <div className="inv__head">
          <span className="inv__mono">{company.split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>
          <div><b>{company}</b><small>{tagline}</small></div>
        </div>
        <div className="inv__title">
          <div>
            <strong>{title}</strong>
            <dl><dt>{noLabel}</dt><dd>{number}</dd><dt>Date</dt><dd>{date}</dd><dt>{dueLabel}</dt><dd>{due}</dd></dl>
          </div>
          <div className="inv__to">
            <span>{title === "QUOTATION" ? "Quote To" : "Invoice To"}</span>
            <b>{customer || "\u00a0"}</b>
            <small>{customer ? phone : ""}</small>
          </div>
        </div>
        <table className="inv__table">
          <thead><tr><th>Item description</th><th>Price</th><th>Qty</th><th>Total</th></tr></thead>
          <tbody>
            {lines.map((l, i) => (
              <tr key={i} className={`inv__row${l.fresh ? " is-fresh" : ""}`}>
                <td>{l.name}{l.note && <small>{l.note}</small>}</td>
                <td>{money(l.price)}</td><td>{l.qty}</td><td>{money(l.qty * l.price)}</td>
              </tr>
            ))}
            {Array.from({ length: blanks }, (_, i) => <tr key={`b${i}`} className="inv__blank"><td /><td /><td /><td /></tr>)}
          </tbody>
        </table>
        <div className="inv__foot">
          <div className="inv__pay">
            <span>Payment method</span><p>bKash 01700-000000 (Merchant)<br />Nagad 01800-000000</p>
            <span>Terms</span><p>Payment is due within 15 days</p>
          </div>
          <div className="inv__totals">
            <p><span>Sub total</span><b>{money(sub)}</b></p>
            {discount > 0 && <p><span>Discount {discount}%</span><b>− {money(disc)}</b></p>}
            {vat > 0 && <p><span>VAT {vat}%</span><b>{money(tax)}</b></p>}
            <p className="inv__total"><span>TOTAL</span><b>{money(total)}</b></p>
            <p><span>Amount paid</span><b>{money(Math.min(paid, total))}</b></p>
            <p className="inv__due"><span>Balance due</span><b>{money(Math.max(0, total - paid))}</b></p>
          </div>
        </div>
        {state && <div className="inv__stamp" data-state={state} key={state}>{state}</div>}
        <div className="inv__by">Powered by Sailpilot</div>
      </div>
    </div>
  );
}
