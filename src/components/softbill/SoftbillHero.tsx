import type { CSSProperties } from "react";
import { LINKS } from "@/lib/links";
import { Icon } from "@/components/ui/Icon";
import { Tilt } from "@/components/ui/Tilt";
import { AiDemo, AiSay, AiSheet, AiTabs } from "@/components/mocks/AiDemo";

const d = (n: number) => ({ "--d": n }) as CSSProperties;

export function SoftbillHero() {
  return (
    <AiDemo as="section" className="bhero" id="ai">
      <div className="bhero__rule" aria-hidden="true" />
      <div className="wrap bhero__in">
        <div className="bhero__text">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="bhero__logo fade" src="/img/softbill-wordmark.png" alt="SoftBill" width={190} height={80} />
          <h1 className="lift">
            <span><span style={d(1)}>Say the sale.</span></span>
            <span><span style={d(2)}>Get the invoice.</span></span>
          </h1>
          <p className="lead fade" style={d(4)}>Type or speak one sentence in Bangla, Banglish or English. SoftBill finds your customer and products and fills the bill. Nothing is saved until you apply it.</p>
          <div className="fade bhero__demo" style={d(5)}><AiSay /><AiTabs /></div>
          <div className="actions fade" style={d(6)}>
            <a className="btn" href={LINKS.softbill}>Open SoftBill <Icon name="arrow" /></a>
            <a className="btn btn--ghost" href="#studio">Design your invoice</a>
          </div>
        </div>
        <div className="bhero__stage fade" style={d(3)} data-tilt-zone>
          <div className="bhero__sheet"><Tilt max={6}><AiSheet /></Tilt></div>
        </div>
      </div>
    </AiDemo>
  );
}
