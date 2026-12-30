import type { CSSProperties } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";

const REPORTS = ["Sales summary", "Sales by product", "Sales by category", "Sales by customer", "Invoice register", "Gross and net profit", "Income and expenses", "Customer due ageing", "Supplier due ageing", "Cash and bank summary", "VAT on sales", "Stock valuation", "Stock movement", "Low stock", "Slow-moving stock", "Collection summary", "Purchase summary", "Expenses by category"];
const ACCOUNTS: [label: string, amount: string, color: string][] = [["Cash drawer", "৳42,800", "#0f3d2e"], ["Bank", "৳3,18,450", "#14213d"], ["bKash", "৳26,120", "#a3154f"], ["Nagad", "৳9,340", "#a8420f"]];
const MOVES: [why: string, item: string, qty: string][] = [["Received", "A4 paper", "+40"], ["Sale", "A4 paper", "−6"], ["Customer return", "Stapler", "+1"], ["Damaged", "Gel pens", "−3"], ["Count", "Box file", "+2"]];
const SPEND: [label: string, h: number][] = [["Salary", 1], ["Rent", 0.62], ["Utility", 0.34], ["Travel", 0.26], ["Supply", 0.18]];

export function Books() {
  return (
    <section className="section books" id="books" aria-labelledby="booksTitle">
      <div className="wrap">
        <SectionHead way="The whole hisab" id="booksTitle" title="Behind every bill, the books keep up" lead="A finalised invoice takes stock off the shelf and money recorded on it lands in the right account." />
        <div className="ledger">
          <Reveal as="article" className="vault">
            <div className="vault__stack">
              {ACCOUNTS.map(([l, a, c]) => <p key={l} style={{ "--c": c } as CSSProperties}><span>{l}</span><b>{a}</b></p>)}
            </div>
            <div><h3>Cash and bank</h3><p>Balances for cash, bank, bKash, Nagad and Rocket, worked out from what you record, with transfers between them.</p></div>
          </Reveal>
          <Reveal as="article" className="shelfbook" delay={1}>
            <table>
              <caption className="sr">Sample stock movements</caption>
              <tbody>{MOVES.map(([why, item, q]) => <tr key={why}><td>{why}</td><td>{item}</td><td className={q.startsWith("+") ? "mv-in" : "mv-out"}>{q}</td></tr>)}</tbody>
            </table>
            <div><h3>Stock ledger</h3><p>Every movement with a reason, reorder levels, and one-step reordering into a purchase.</p></div>
          </Reveal>
          <Reveal as="article" className="spend" delay={2}>
            <div className="spend__bars" role="img" aria-label="Sample spending by category: salaries highest, then rent, utilities, transport and supplies">
              {SPEND.map(([l, h]) => <span key={l} style={{ "--h": h } as CSSProperties}><b>{l}</b></span>)}
            </div>
            <div><h3>Expenses</h3><p>Categories with monthly budgets, recurring costs, receipt photos and CSV export.</p></div>
          </Reveal>
          <Reveal as="article" className="slip">
            <div className="slip__paper">
              <b>Payslip, November</b>
              <p><span>Basic</span><span>৳18,000</span></p>
              <p><span>Allowances</span><span>৳6,500</span></p>
              <p><span>Provident fund</span><span>− ৳900</span></p>
              <p className="t"><span>Net pay</span><span>৳23,600</span></p>
            </div>
            <div><h3>Payroll</h3><p>Salary structures, a monthly pay run, printable payslips.</p></div>
          </Reveal>
          <Reveal as="article" className="buy" delay={1}>
            <ol><li className="done">Ordered</li><li className="done">Received</li><li>Paid</li></ol>
            <div><h3>Purchases and suppliers</h3><p>Receive line by line, track what you still owe and print a supplier statement.</p></div>
          </Reveal>
        </div>
        <Reveal className="reports">
          <h3>18 reports, each with dates, print and CSV</h3>
          <ul>{REPORTS.map((r) => <li key={r}>{r}</li>)}</ul>
          <p className="note">Profit figures are management estimates. VAT is calculated from the rates you enter.</p>
        </Reveal>
      </div>
    </section>
  );
}
