import { taka } from "@/lib/format";
import { Barcode } from "./Barcode";

export type ReceiptLine = { name: string; price: number; qty: number };

/** The thermal receipt. */
export function Receipt({
  shop = "Meghna Traders", number = "INV-A-1042", lines, vat = 0, method = "Cash", given,
}: { shop?: string; number?: string; lines: ReceiptLine[]; vat?: number; method?: string; given?: number }) {
  const sub = lines.reduce((s, l) => s + l.qty * l.price, 0);
  const tax = (sub * vat) / 100;
  const total = Math.round(sub + tax);
  return (
    <div className="receipt">
      <b>{shop}</b><span>Motijheel, Dhaka</span><hr />
      <p><span>{number}</span><span>01-12-26</span></p><hr />
      {lines.map((l, i) => (
        <div className="receipt__line" key={i}>
          <span>{l.name}</span>
          <p><span>{l.qty} × {l.price}</span><span>{taka(l.qty * l.price)}</span></p>
        </div>
      ))}
      <hr />
      <p><span>Subtotal</span><span>{taka(sub)}</span></p>
      {vat > 0 && <p><span>VAT {vat}%</span><span>{taka(tax)}</span></p>}
      <p className="receipt__total"><span>Total</span><span>{taka(total)}</span></p>
      <p><span>{method}</span><span>{taka(given || total)}</span></p>
      {given !== undefined && given > total && <p><span>Change</span><span>{taka(given - total)}</span></p>}
      <hr />
      <Barcode text={number} />
      <span>Thank you</span><span>Powered by Sailpilot</span>
    </div>
  );
}
