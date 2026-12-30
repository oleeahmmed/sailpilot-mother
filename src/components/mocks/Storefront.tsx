import type { CSSProperties } from "react";
import { taka } from "@/lib/format";
import { PRODUCTS } from "@/lib/products";
import { Icon } from "@/components/ui/Icon";
import { ProductImg } from "./ProductImg";

type Props = {
  name?: string;
  count?: number;
  phone?: boolean;
  title?: string;
  dark?: boolean;
  /** Theme custom properties (--s-primary and friends). */
  style?: CSSProperties;
};

/** A sample online store, built in HTML so it stays sharp and can be themed. */
export function Storefront({ name = "Nodi Pantry", count = 4, phone = false, title = "Pantry staples, packed this week", dark = false, style }: Props) {
  return (
    <div
      className={`store${phone ? " store--phone" : ""}${dark ? " is-dark" : ""}`}
      role="img"
      aria-label={`Sample online store “${name}” with products priced in taka`}
      style={style}
    >
      <div className="store__in" aria-hidden="true">
        <div className="store__bar">
          <b className="store__name">{name}</b>
          {!phone && <span className="store__search"><Icon name="search" />Search products</span>}
          <span className="store__icons"><Icon name="heart" /><i className="store__cart"><Icon name="cart" /><em>2</em></i></span>
        </div>
        <div className="store__cats">
          <span className="on">All</span><span>Dry food</span><span>Spices</span><span>Staples</span>{!phone && <span>Offers</span>}
        </div>
        <div className="store__hero">
          <div><strong>{title}</strong><span className="store__btn">Shop now</span></div>
          <ProductImg product={PRODUCTS[5]} />
        </div>
        <div className="store__grid">
          {PRODUCTS.slice(0, count).map((p) => (
            <div className="store__item" key={p.id}>
              <ProductImg product={p} />
              <span>{p.name}</span>
              <div><b>{taka(p.price)}</b><i>+</i></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
