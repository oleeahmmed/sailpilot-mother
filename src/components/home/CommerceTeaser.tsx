import Link from "next/link";
import { taka } from "@/lib/format";
import { PRODUCTS } from "@/lib/products";
import { Depth } from "@/components/ui/Depth";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { Ticks } from "@/components/ui/Ticks";
import { ProductImg } from "@/components/mocks/ProductImg";
import { Storefront } from "@/components/mocks/Storefront";

const TILES = [0, 3, 2, 1, 4, 6].map((i) => PRODUCTS[i]);

export function CommerceTeaser() {
  return (
    <section className="section tc dark" aria-labelledby="tcTitle">
      <div className="wrap">
        <Reveal className="head head--split">
          <div className="head" style={{ margin: 0 }}><p className="way">Harbour 01, Commerce</p><h2 id="tcTitle">An online store that shares its shelves with your counter</h2></div>
          <p className="lead">One catalog feeds your storefront and your point of sale, with orders, stock, couriers and marketing managed from one admin.</p>
        </Reveal>
        <div className="tc__stage" data-tilt-zone>
          <Depth className="tc__store" amount={40}>
            <div className="win">
              <div className="win__bar"><i /><i /><i /><span>nodipantry.thesailpilot.com</span></div>
              <Storefront count={4} />
            </div>
          </Depth>
          <Depth className="tc__pos" amount={130}>
            <div className="mini-pos" role="img" aria-label="Sample point of sale cart">
              <header><b>Point of sale</b><span className="mono">Counter 1</span></header>
              <div className="mini-pos__tiles">
                {TILES.map((p) => <figure key={p.id}><ProductImg product={p} /><figcaption>{taka(p.price)}</figcaption></figure>)}
              </div>
              <footer>
                <p><span>VAT 5%</span><span>৳55</span></p>
                <p className="mini-pos__total"><span>Total</span><b>৳1,155</b></p>
                <span className="mini-pos__go">Place order</span>
              </footer>
            </div>
          </Depth>
        </div>
        <Reveal className="tc__facts">
          <Ticks items={[["12 store themes", "Each with light and dark colours"], ["Steadfast and Pathao", "Post parcels from the order"]]} />
          <Ticks items={[["Barcode point of sale", "Thermal and A4 slips"], ["Coupons, loyalty, flash sales", "Plus newsletter and search settings"]]} />
          <div className="tc__cta"><Link className="btn btn--foam" href="/commerce">See all of Commerce <Icon name="arrow" /></Link></div>
        </Reveal>
      </div>
    </section>
  );
}
