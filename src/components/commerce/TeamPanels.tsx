"use client";

import { useEffect, useRef, useState } from "react";
import { once } from "@/lib/motion";
import { PRODUCTS } from "@/lib/products";
import { Segmented } from "@/components/ui/Segmented";
import { ProductImg } from "@/components/mocks/ProductImg";

const PERMS = ["Dashboard and reports", "Orders", "Point of sale", "Returns", "Products", "Inventory", "Coupons and marketing", "Staff and roles", "Settings", "Billing"];
const ROLES = { owner: PERMS, cashier: ["Orders", "Point of sale", "Returns"], stock: ["Products", "Inventory"] };
type Role = keyof typeof ROLES;
type Status = "live" | "soon" | "fix";

function Screen({ status }: { status: Status }) {
  if (status === "live") {
    return (
      <>
        <div className="shelfrow">{PRODUCTS.slice(0, 4).map((p) => <ProductImg key={p.id} product={p} />)}</div>
        <b>Open for orders</b><span>Shoppers see your full store</span>
      </>
    );
  }
  if (status === "soon") {
    return (
      <>
        <b>Opening soon</b>
        <div className="count"><i>06 d</i><i>14 h</i><i>22 m</i></div>
        <span>Your title, message, picture and countdown</span>
      </>
    );
  }
  return (
    <>
      <b>Back shortly</b>
      <div className="bar"><i /></div>
      <span>The admin keeps working while the storefront is closed</span>
    </>
  );
}

/** What each role can open, and what a closed storefront shows. */
export function TeamPanels() {
  const [role, setRole] = useState<Role | null>(null);
  const [status, setStatus] = useState<Status>("live");
  const perms = useRef<HTMLUListElement>(null);

  /* the owner's keys switch on the first time the list scrolls into view */
  useEffect(() => (perms.current ? once(perms.current, () => setRole((r) => r ?? "owner")) : undefined), []);

  return (
    <>
      <div className="keys">
        <div className="keys__head">
          <b>Roles</b>
          <Segmented<Role>
            label="Example role" value={role ?? "owner"} onChange={setRole}
            options={[{ value: "owner", label: "Owner" }, { value: "cashier", label: "Cashier" }, { value: "stock", label: "Stock staff" }]}
          />
        </div>
        <ul ref={perms}>
          {PERMS.map((p, i) => {
            const on = role !== null && ROLES[role].includes(p);
            return (
              <li key={p} className={on ? "on" : undefined} style={{ transitionDelay: `${i * 24}ms` }}>
                {p}<i /><span className="sr">{role === null ? "" : on ? "allowed" : "not allowed"}</span>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="mode">
        <div className="keys__head">
          <b>Store status</b>
          <Segmented<Status>
            label="Store status" value={status} onChange={setStatus}
            options={[{ value: "live", label: "Live" }, { value: "soon", label: "Coming soon" }, { value: "fix", label: "Maintenance" }]}
          />
        </div>
        <div className="mode__screen" aria-live="polite"><Screen status={status} /></div>
      </div>
    </>
  );
}
