import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { Tilt } from "@/components/ui/Tilt";
import { FlashClock } from "./FlashClock";

/** The marketing tools, each drawn as the thing it produces. */
export function GrowShelf() {
  return (
    <section className="section grow" id="grow" aria-labelledby="growTitle">
      <div className="wrap">
        <SectionHead
          split way="Bring them back" id="growTitle" title="Reasons to visit your shop again"
          lead="The selling tools live next to your products, so an offer is a few fields and not another subscription somewhere else."
        />
        <div className="shelf-g">
          <Reveal as="article" className="flash">
            <div><h3>Flash sale</h3><p>A timed offer with its own shelf on the home page.</p></div>
            <FlashClock />
          </Reveal>
          <Reveal as="article" className="coupon" delay={1}>
            <p><b>15%</b><span>off dry food</span></p>
            <div><span className="mono">Coupon code</span><strong>NODI15</strong></div>
            <h3>Coupons</h3>
          </Reveal>
          <Reveal as="article" className="loyal" delay={2} data-tilt-zone="">
            <Tilt className="loyal__card" max={14}>
              <span>Nodi Pantry rewards</span><b className="num">480</b><small>points, worth ৳48 on the next order</small>
            </Tilt>
            <div><h3>Loyalty points</h3><p>You set how points are earned and what they are worth.</p></div>
          </Reveal>
          <Reveal as="article" className="post">
            <div className="post__card">
              <header><i /><span><b>Nodi Pantry</b><small>Just now</small></span></header>
              <p>New in: whole cumin, 100 g, ৳120</p>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/img/cumin.jpg" alt="A bowl of whole cumin" loading="lazy" />
            </div>
            <div><h3>Facebook auto-post</h3><p>Share a new product to your page as you add it.</p></div>
          </Reveal>
          <Reveal as="article" className="seo" delay={1}>
            <div className="seo__card"><span>nodipantry.thesailpilot.com › product</span><b>Ajwa dates 500 g | Nodi Pantry</b><p>Soft Ajwa dates, packed fresh. ৳750 with delivery across Bangladesh.</p></div>
            <div><h3>Search settings</h3><p>Titles, descriptions, sitemap, robots rules and Google Analytics.</p></div>
          </Reveal>
          <Reveal as="article" className="mail" delay={2}>
            <div className="mail__stack"><span /><span /><span><b>This week at Nodi Pantry</b><small>To your newsletter list</small></span></div>
            <div><h3>Newsletter, SMS and chat</h3><p>Email your subscribers, send order texts and answer shoppers from the admin.</p></div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
