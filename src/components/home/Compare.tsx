import Link from "next/link";
import { COLORS, Dot } from "@/components/ui/Dot";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";

type Cell = [yes: boolean, text: string];
const Y = (t: string): Cell => [true, t];
const N: Cell = [false, "No"];

const ROWS: [need: string, commerce: Cell, softbill: Cell][] = [
  ["Sell from your own website", Y("Storefront, cart and checkout"), N],
  ["Sell at the counter", Y("Point of sale"), Y("Barcode billing and receipts")],
  ["Keep working without internet", N, Y("Yes, syncs later")],
  ["Deliver by courier", Y("Steadfast and Pathao"), N],
  ["Collect payment", Y("Cash on delivery, SSLCommerz"), Y("Record cash, bank, bKash, Nagad, Rocket")],
  ["Follow customer dues", N, Y("Ageing, statements, reminders")],
  ["Run accounts", Y("Sales and profit reports"), Y("Purchases, expenses, payroll, cash and bank")],
  ["Win repeat buyers", Y("Coupons, loyalty, newsletter"), N],
  ["Where it runs", Y("In the web browser"), Y("Windows app or browser")],
];

const cell = ([yes, text]: Cell, i: number) => (
  <td key={i} {...(yes ? { "data-y": "" } : { "data-n": "" })}>{text}</td>
);

export function Compare() {
  return (
    <section className="section choose" id="choose" aria-labelledby="chooseTitle">
      <div className="wrap">
        <SectionHead
          way="Pick your heading" id="chooseTitle" title="Which one does your shop need?"
          lead="Commerce is for selling online as well as in person. SoftBill is for billing, dues and accounts, with or without a connection."
        />
        <Reveal className="compare">
          <table>
            <thead>
              <tr>
                <th scope="col"><span className="sr">Need</span></th>
                <th scope="col"><Dot color={COLORS.commerce} />Commerce</th>
                <th scope="col"><Dot color={COLORS.softbill} />SoftBill</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map(([need, c, s]) => <tr key={need}><th scope="row">{need}</th>{cell(c, 0)}{cell(s, 1)}</tr>)}
            </tbody>
            <tfoot>
              <tr>
                <td />
                <td><Link className="btn btn--sea btn--sm" href="/commerce">Explore Commerce</Link></td>
                <td><Link className="btn btn--bill btn--sm" href="/softbill">Explore SoftBill</Link></td>
              </tr>
            </tfoot>
          </table>
        </Reveal>
      </div>
    </section>
  );
}
