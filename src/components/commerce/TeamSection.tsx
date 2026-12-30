import { Reveal } from "@/components/ui/Reveal";
import { Ticks } from "@/components/ui/Ticks";
import { TeamPanels } from "./TeamPanels";

export function TeamSection() {
  return (
    <section className="section team dark" id="team" aria-labelledby="teamTitle">
      <div className="wrap team__in">
        <Reveal className="head" style={{ margin: 0 }}>
          <p className="way">Your crew</p>
          <h2 id="teamTitle">Give each person only the keys they need</h2>
          <p className="lead">Staff accounts, roles with permissions, an activity log and a switch that closes the storefront while you work on it.</p>
          <Ticks items={[
            ["Dashboard and reports", "Revenue, profit, orders, stock and customers by date range"],
            ["Customer records", "Orders, wishlist and loyalty on one page"],
            ["Support tickets", "Raise an issue with Sailpilot from inside the admin"],
          ]} />
        </Reveal>
        <Reveal className="team__panels" delay={2}><TeamPanels /></Reveal>
      </div>
    </section>
  );
}
