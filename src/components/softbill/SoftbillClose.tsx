import Link from "next/link";
import { LINKS } from "@/lib/links";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";

export function SoftbillClose() {
  return (
    <section className="bclose">
      <div className="wrap section close__in">
        <Reveal className="head" style={{ margin: 0 }}><p className="way">Next bill</p><h2>Make it with one sentence</h2></Reveal>
        <Reveal className="actions" delay={2}>
          <a className="btn" href={LINKS.softbill}>Open SoftBill <Icon name="arrow" /></a>
          <Link className="btn btn--ghost" href="/commerce">Selling online too? See Commerce</Link>
        </Reveal>
      </div>
    </section>
  );
}
