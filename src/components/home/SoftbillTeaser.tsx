import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { Tilt } from "@/components/ui/Tilt";
import { AiDemo, AiSay, AiSheet, AiTabs } from "@/components/mocks/AiDemo";

export function SoftbillTeaser() {
  return (
    <section className="section tb" aria-labelledby="tbTitle">
      <AiDemo className="wrap tb__in" id="ai">
        <Reveal className="tb__text">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="tb__logo" src="/img/softbill-wordmark.png" alt="SoftBill" width={200} height={85} />
          <h2 id="tbTitle">Say the sale in your own words</h2>
          <p className="lead">Type or speak one sentence in Bangla, Banglish or English. SoftBill finds the customer and products and lays out the invoice for you to check. It can do this offline.</p>
          <AiSay live="off" />
          <AiTabs />
          <Link className="btn" href="/softbill">See all of SoftBill <Icon name="arrow" /></Link>
        </Reveal>
        <Reveal className="tb__paper" delay={2} data-tilt-zone="">
          <Tilt max={5}><AiSheet /></Tilt>
        </Reveal>
      </AiDemo>
    </section>
  );
}
