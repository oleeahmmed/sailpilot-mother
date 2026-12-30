import Link from "next/link";
import { LINKS } from "@/lib/links";
import { Brand } from "./Brand";

export function SiteFooter() {
  return (
    <footer className="foot dark">
      <div className="wrap">
        <div className="foot__grid">
          <div>
            <Brand />
            <p>Software for shops in Bangladesh: an online store with a counter, and billing that keeps working offline.</p>
          </div>
          <div>
            <h4>Commerce</h4>
            <ul>
              <li><Link href="/commerce#themes">Store themes</Link></li>
              <li><Link href="/commerce#orders">Orders and courier</Link></li>
              <li><Link href="/commerce#pos">Point of sale</Link></li>
              <li><a href={LINKS.createStore}>Create your store</a></li>
            </ul>
          </div>
          <div>
            <h4>SoftBill</h4>
            <ul>
              <li><Link href="/softbill#studio">Invoice design</Link></li>
              <li><Link href="/softbill#dues">Due collection</Link></li>
              <li><Link href="/softbill#offline">Offline and sync</Link></li>
              <li><a href={LINKS.softbill}>Open SoftBill</a></li>
            </ul>
          </div>
          <div>
            <h4>Talk to us</h4>
            <ul>
              <li><a href={`mailto:${LINKS.email}`}>{LINKS.email}</a></li>
              <li><a href={LINKS.merchantSignIn}>Merchant sign in</a></li>
            </ul>
          </div>
        </div>
        <div className="foot__base">
          <span>© {new Date().getFullYear()} Sailpilot</span>
          <span>Screens on this site are illustrations with sample data</span>
        </div>
      </div>
    </footer>
  );
}
